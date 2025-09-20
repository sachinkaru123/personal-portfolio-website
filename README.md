# Personal Portfolio Website

A modern, interactive personal portfolio built with Next.js, Redux Toolkit, and Three.js. Features a sophisticated dark theme, smooth animations, and an impressive 3D showcase section.

## 🚀 Features

- **Modern Tech Stack**: Next.js 15, React 18, Redux Toolkit, Three.js
- **Interactive 3D Showcase**: Powered by Three.js and React Three Fiber
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark/Light Theme**: Redux-managed theme system with persistence
- **Smooth Animations**: Framer Motion for elegant transitions
- **Contact Form**: Client-side validation with mock API endpoint
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation
- **Performance Optimized**: Lazy loading, code splitting, optimized images

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: JavaScript (JSX)
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS v4
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Fonts**: Geist Sans & Mono
- **Node.js**: v22+

## 📦 Installation

### Prerequisites

- Node.js v22 or higher
- npm or yarn

### Setup

1. **Clone the repository**
   \`\`\`bash
   git clone <your-repo-url>
   cd portfolio
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

\`\`\`
portfolio/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── contact/       # Contact form endpoint
│   ├── globals.css        # Global styles and theme
│   ├── layout.js          # Root layout
│   └── page.js            # Home page
├── components/            # React components
│   ├── layout/           # Layout components
│   │   └── Navigation.js # Main navigation
│   ├── providers/        # Context providers
│   │   ├── ReduxProvider.js
│   │   └── ThemeProvider.js
│   └── sections/         # Page sections
│       ├── Hero.js       # Hero section
│       ├── About.js      # About section
│       ├── Projects.js   # Projects showcase
│       ├── ThreeShowcase.js # 3D interactive section
│       ├── Contact.js    # Contact form
│       └── Footer.js     # Footer
├── redux/                # Redux store and slices
│   ├── store.js          # Store configuration
│   └── slices/
│       └── uiSlice.js    # UI state management
├── public/               # Static assets
│   └── *.png            # Placeholder images
└── package.json          # Dependencies and scripts
\`\`\`

## 🎨 Customization

### Personal Information

1. **Update personal details** in the following files:
   - `components/sections/Hero.js` - Name, role, tagline
   - `components/sections/About.js` - Bio, skills, experience
   - `components/sections/Contact.js` - Contact information
   - `components/sections/Footer.js` - Social links, contact details

2. **Replace placeholder images**:
   - Profile photo: `public/software-engineer-headshot.png`
   - Project images: `public/project-*.png`

3. **Update projects** in `components/sections/Projects.js`:
   - Add your actual projects with real URLs
   - Update technologies and descriptions

### Styling

1. **Theme colors**: Modify CSS variables in `app/globals.css`
2. **Typography**: Update font imports in `app/layout.js`
3. **Animations**: Customize Framer Motion settings in components

### Contact Form

1. **Email integration**: Update `app/api/contact/route.js`
2. **Add email service** (SendGrid, Nodemailer, etc.)
3. **Environment variables**: Add email service credentials

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with default settings

### Other Platforms

1. **Build the project**:
   \`\`\`bash
   npm run build
   \`\`\`

2. **Start production server**:
   \`\`\`bash
   npm start
   \`\`\`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔧 Environment Variables

Create a `.env.local` file for local development:

\`\`\`env
# Email service configuration (optional)
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASS=your-password

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your-google-analytics-id
\`\`\`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

If you have any questions or need help customizing the portfolio, feel free to reach out:

- Email: john.doe@example.com
- LinkedIn: [linkedin.com/in/johndoe](https://linkedin.com/in/johndoe)
- GitHub: [github.com/johndoe](https://github.com/johndoe)

---

**Built with ❤️ using Next.js, Three.js, and modern web technologies.**
