// Generate PDF from markdown using browser print functionality
export const generatePDF = async (
  markdown: string,
  filename: string = "PRD-Document.pdf"
) => {
  try {
    // Create a new window for printing
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      throw new Error("Popup blocked. Please allow popups for this site.");
    }

    // Convert markdown to HTML
    const htmlContent = markdown
      .replace(/^### (.*$)/gim, "<h3>$1</h3>")
      .replace(/^## (.*$)/gim, "<h2>$1</h2>")
      .replace(/^# (.*$)/gim, "<h1>$1</h1>")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/`(.*?)`/g, "<code>$1</code>")
      .replace(/^- (.*$)/gim, "<li>$1</li>")
      .replace(/^\* (.*$)/gim, "<li>$1</li>")
      .replace(/\n\n/g, "</p><p>")
      .replace(/^\|(.+)\|$/gm, (match) => {
        const cells = match.split("|").filter((cell) => cell.trim());
        return `<tr>${cells
          .map((cell) => `<td>${cell.trim()}</td>`)
          .join("")}</tr>`;
      })
      .replace(
        /\n\|/g,
        '<table border="1" style="border-collapse: collapse; width: 100%; margin: 10px 0;"><tr>'
      )
      .replace(/\|\n/g, "</tr></table>");

    // Create the HTML document
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Product Requirements Document</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              font-size: 12px;
              line-height: 1.5;
              color: #1f2937;
              margin: 40px;
              max-width: 800px;
            }
            h1 {
              font-size: 24px;
              font-weight: bold;
              margin-bottom: 20px;
              color: #1f2937;
              border-bottom: 2px solid #e5e7eb;
              padding-bottom: 10px;
            }
            h2 {
              font-size: 18px;
              font-weight: bold;
              margin-top: 20px;
              margin-bottom: 10px;
              color: #374151;
            }
            h3 {
              font-size: 16px;
              font-weight: bold;
              margin-top: 15px;
              margin-bottom: 8px;
              color: #4b5563;
            }
            p {
              margin-bottom: 10px;
            }
            li {
              margin-bottom: 5px;
            }
            code {
              background-color: #f3f4f6;
              padding: 2px 4px;
              border-radius: 4px;
              font-family: 'Courier New', monospace;
              font-size: 11px;
            }
            strong {
              font-weight: bold;
            }
            em {
              font-style: italic;
            }
            table {
              border-collapse: collapse;
              width: 100%;
              margin: 15px 0;
              font-size: 11px;
            }
            th, td {
              border: 1px solid #d1d5db;
              padding: 8px;
              text-align: left;
            }
            th {
              background-color: #f9fafb;
              font-weight: bold;
            }
            ul {
              margin: 10px 0;
              padding-left: 20px;
            }
            ol {
              margin: 10px 0;
              padding-left: 20px;
            }
            @media print {
              body {
                margin: 20px;
              }
            }
          </style>
        </head>
        <body>
          <h1>Product Requirements Document</h1>
          <div>${htmlContent}</div>
        </body>
      </html>
    `;

    // Write the HTML to the new window
    printWindow.document.write(html);
    printWindow.document.close();

    // Wait for content to load, then print
    printWindow.onload = () => {
      printWindow.print();
      // Close the window after printing
      setTimeout(() => {
        printWindow.close();
      }, 1000);
    };

    return true;
  } catch (error) {
    console.error("Error generating PDF:", error);
    return false;
  }
};
