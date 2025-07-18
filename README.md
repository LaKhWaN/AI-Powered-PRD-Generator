# AI PRD Generator 🚀

A Smart AI-powered Product Requirements Document (PRD) Generator with a modern, ChatGPT-like interface that helps product managers and teams create professional PRDs quickly and efficiently.

## ✨ Features

- **AI Chat Interface**: Modern, intuitive design similar to ChatGPT and other AI tools
- **Simple Input**: Just describe your product idea in natural language
- **Three PRD Sizes**: Choose from Small, Medium, or Large PRDs based on your project complexity
- **Latest AI Model**: Uses Google's newest Gemini 2.0 Flash model for enhanced performance
- **Export Options**: Download as PDF or Markdown format
- **User History**: Local storage for your generated PRDs - view, edit, or delete previous documents
- **Global Statistics**: Real-time metrics showing total PRDs generated and platform usage
- **SEO Optimized**: Built for search engine visibility and ranking
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Easy Deployment**: Ready for one-click deployment to Vercel

## 🎯 PRD Types

### Small PRD

- **Perfect for**: MVPs, feature additions, simple projects
- **Sections**: 5-10 essential sections
- **Content**: Basic requirements, quick generation
- **Word Count**: ~1,500 words

### Medium PRD

- **Perfect for**: Product launches, major features
- **Sections**: 10-15 detailed sections
- **Content**: User stories, acceptance criteria, detailed requirements
- **Word Count**: 2,000-3,000 words

### Large PRD

- **Perfect for**: Enterprise products, complex systems
- **Sections**: 15+ comprehensive sections
- **Content**: In-depth analysis, technical specs, risk assessment
- **Word Count**: 3,000-5,000 words

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: Google Gemini 2.0 Flash (REST API)
- **Icons**: Lucide React
- **PDF Generation**: Browser Print API
- **Deployment**: Vercel

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Google Gemini API key

### Local Development

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd ai-prd-generator
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in your project root:

   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=your_actual_gemini_api_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Getting Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Click "Get API key"
3. Create a new project or select an existing one
4. Generate an API key
5. Copy the key and add it to your `.env.local` file

**Note**: The application now uses the latest Gemini 2.0 Flash model via REST API for improved performance and reliability.

## 📱 Deployment to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/ai-prd-generator)

### Manual Deployment

1. **Install Vercel CLI**

   ```bash
   npm i -g vercel
   ```

2. **Deploy**

   ```bash
   vercel
   ```

3. **Set Environment Variables**
   In your Vercel dashboard, add:
   - `NEXT_PUBLIC_GEMINI_API_KEY`: Your Gemini API key
   - `NEXT_PUBLIC_APP_URL`: Your deployed URL (e.g., https://your-app.vercel.app)

## 🎨 User Interface

The interface features a modern, ChatGPT-style design:

### Main Components

- **Header**: Clean header with branding and "Powered by AI" indicator
- **Central Textarea**: Large input area for describing product ideas
- **Size Selection**: Three buttons below textarea for choosing PRD complexity
- **Generate Button**: Prominent call-to-action button
- **Example Ideas**: Clickable examples to help users get started
- **Footer**: Simple footer with links and attribution

### User Flow

1. User sees a large textarea with helpful placeholder text
2. User describes their product idea in natural language
3. User selects PRD size (Small, Medium, or Large)
4. User clicks "Generate PRD" button
5. AI generates comprehensive PRD based on input
6. User can view, edit, copy, or export the result

## 🤖 AI Integration

The application uses Google's latest **Gemini 2.0 Flash** model through the REST API:

- **Model**: `gemini-2.0-flash`
- **API Endpoint**: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`
- **Configuration**: Optimized temperature (0.7), topK (40), topP (0.95), and max tokens (8192)
- **Error Handling**: Comprehensive error handling with detailed error messages

### API Features

- **No SDK Dependencies**: Uses native fetch API for better performance
- **Modern Authentication**: Uses `X-goog-api-key` header authentication
- **Enhanced Generation**: Configurable parameters for better output quality
- **Robust Error Handling**: Detailed error messages for debugging

## 🎨 Customization

### Branding

- Update colors in `tailwind.config.js`
- Modify the header branding in `src/components/Header.tsx`
- Update the site metadata and SEO information in `src/app/layout.tsx`

### AI Prompts

- Customize PRD generation prompts in `src/lib/gemini.ts`
- Adjust the sections and structure for each PRD size
- Modify the intelligence extraction logic

### Styling

- All styles are in `src/app/globals.css` and use Tailwind classes
- Component styles are defined using Tailwind's utility classes
- The interface uses a clean, modern design with proper spacing and typography

## 📊 SEO Features

- **Meta Tags**: Comprehensive Open Graph and Twitter Card support
- **Structured Data**: JSON-LD schema markup for better search visibility
- **Sitemap**: Auto-generated XML sitemap
- **Robots.txt**: Proper crawler instructions
- **Performance**: Optimized for Core Web Vitals
- **Mobile-First**: Responsive design for all devices

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Usage Guide

1. **Describe Your Product**: Use the large textarea to describe your product idea in natural language
2. **Select PRD Size**: Choose Small, Medium, or Large based on your project complexity
3. **Generate PRD**: Click the "Generate PRD" button and wait for AI processing
4. **Review & Export**: Review the generated PRD and export as PDF or Markdown
5. **Edit if Needed**: Use the edit button to modify your input and regenerate

### Example Inputs

The interface includes helpful examples:

- **Hydration Tracker App**: Mobile app for tracking water intake
- **AI Project Manager**: Smart project management for remote teams

## 🚨 Troubleshooting

### Common Issues

1. **"Gemini API key not configured"**

   - Make sure your `.env.local` file exists
   - Verify the API key is correct and not expired

2. **"Failed to generate PRD"**

   - Check your internet connection
   - Verify your API key has sufficient quota
   - Try again in a few minutes (rate limiting)

3. **Empty or malformed response**
   - The input might be too short or unclear
   - Try providing more detailed product description

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-username/ai-prd-generator/issues) page
2. Create a new issue if your problem isn't already reported
3. Provide detailed information about your setup and the issue

## 🙏 Acknowledgments

- Google Gemini 2.0 Flash for AI capabilities
- Vercel for hosting platform
- Next.js team for the amazing framework
- Tailwind CSS for styling utilities
- ChatGPT and modern AI interfaces for design inspiration

---

**Built with ❤️ for Product Managers and Teams**

_Experience the future of PRD generation with our modern, AI-powered interface using Google's latest Gemini 2.0 Flash model._
