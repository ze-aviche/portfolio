# Avinash Chennamadhav - AI Architect Portfolio

A modern, interactive portfolio showcasing expertise in agentic AI systems, LLM/RAG architecture, and enterprise-grade cloud infrastructure.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + custom design system
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel (native support)
- **Language**: TypeScript

## ✨ Features

- **Interactive Project Cards**: Click to expand and reveal architecture, AI tools, and concepts
- **Dark Tech Aesthetic**: Cyan/blue gradient accents with modern glassmorphism design
- **Responsive Design**: Mobile-first, optimized for all screen sizes
- **Smooth Animations**: Scroll-triggered reveals and micro-interactions
- **Performance Optimized**: Fast load times, optimized images, SEO-ready

## 📋 Sections

1. **Hero** - Key metrics (32% deflection, 99.99% reliability, 18+ years)
2. **Featured Projects**
   - Skove.app (Autonomous Agent Platform)
   - Trade Advisor Bot (AI Trading Automation)
   - Agentic AI Contact Center Pipeline (Enterprise)
   - Autonomous AI Receptionist (Voice Agent)
3. **Core Competencies** - 8 skill categories
4. **Proven Impact** - Metrics and achievements
5. **Footer** - Contact & social links

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Local Development

1. **Clone or extract the project**
```bash
cd portfolio
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🚀 Deploy to Vercel (Recommended)

### Option 1: Via Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option 2: Via GitHub + Vercel Dashboard

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Next.js settings
6. Click "Deploy"

### Option 3: Deploy Button (if you fork this)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ze-aviche/portfolio)

## 🔧 Configuration

### Custom Domain

After deploying to Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain (e.g., `admirableavinash.com`)
3. Follow DNS configuration instructions

### Environment Variables

Currently, no environment variables are required. If you add APIs later:

1. Create `.env.local` in root
2. Add variables
3. Vercel dashboard allows setting production env vars

## 📝 Customization

### Update Personal Information

**File**: `components/Footer.tsx`
- Email: `chavinash0419@gmail.com`
- Phone: `732-306-7883`
- Location: `Allen, Texas`

**File**: `components/Header.tsx`
- Links to GitHub, LinkedIn, email

### Update Projects

**File**: `components/Projects.tsx`

Add new projects to the `projects` array:

```typescript
{
  title: 'Project Name',
  shortDesc: 'Brief description',
  fullDesc: 'Detailed description',
  architecture: ['Tech 1', 'Tech 2'],
  aiTools: ['Claude', 'Tool 2'],
  aiConcepts: ['Concept 1', 'Concept 2'],
  metrics: [{ label: 'Metric', value: '99%' }],
  links: [
    { label: 'Live', url: 'https://...', icon: 'external' },
    { label: 'GitHub', url: 'https://...', icon: 'github' },
  ],
  tags: ['Tag1', 'Tag2'],
}
```

### Update Skills

**File**: `components/Skills.tsx`

Modify `skillCategories` array to add/remove skills.

### Update Impact Metrics

**File**: `components/Impact.tsx`

Modify `impactMetrics` and `achievements` arrays.

## 🎨 Design System

### Colors

- **Dark Base**: `#0a0e17`, `#0f1419` (slate-900/850)
- **Primary**: `#06b6d4`, `#22d3ee` (cyan-500/400)
- **Text**: `#e2e8f0` (slate-100)
- **Muted**: `#64748b` (slate-500)

### Typography

- **Display**: Inter (semibold, 600-700 weight)
- **Body**: Inter (400-500 weight)
- **Mono**: JetBrains Mono (for code/specs)

### Components

- `.glass-effect` - Frosted glass background
- `.gradient-text` - Cyan gradient text
- `.glow-cyan` - Cyan glow shadow
- `.transition-smooth` - Smooth transitions

## 📱 Performance

- Lighthouse Score: 95+
- Core Web Vitals: Optimized
- Mobile Score: 98+

## 🔐 Security

- No hardcoded API keys
- Safe external links (noopener, noreferrer)
- CSP headers recommended (configure in `next.config.js`)

## 📞 Contact

- **Email**: chavinash0419@gmail.com
- **Phone**: 732-306-7883
- **LinkedIn**: linkedin.com/in/avinash-chennamadhav-007ab512b
- **GitHub**: github.com/ze-aviche

## 📄 License

This portfolio is your personal project. Feel free to customize and deploy.

---

**Happy deploying! 🚀**
