# Developer Portfolio Website

A modern, responsive personal portfolio website built with React, Vite, TailwindCSS, and Framer Motion.

## ✨ Features

- **Modern & Minimalist Design** - Clean, professional tech look
- **Dark/Light Mode Toggle** - Default dark mode with smooth transitions
- **Fully Responsive** - Optimized for desktop, tablet, and mobile
- **Smooth Animations** - Powered by Framer Motion
- **Glassmorphism Effects** - Modern UI cards with glass effect
- **Smooth Scrolling** - Navigation with smooth scroll behavior
- **SEO Friendly** - Optimized structure and semantic HTML

## 🛠️ Built With

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library

## 📂 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx      # Navigation bar with theme toggle
│   ├── Hero.jsx        # Hero section with intro
│   ├── About.jsx       # About me section
│   ├── Skills.jsx      # Skills showcase
│   ├── Projects.jsx    # Featured projects
│   ├── Contact.jsx     # Contact form and info
│   └── Footer.jsx      # Footer section
├── App.jsx            # Main app component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the files

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🎨 Customization

### Personal Information

Update the following files with your information:

1. **Navbar.jsx** - Change "YourName" to your actual name
2. **Hero.jsx** - Update name, title, bio, and social links
3. **About.jsx** - Modify the about section with your experience
4. **Skills.jsx** - Add/remove skills as needed
5. **Projects.jsx** - Replace with your actual projects
6. **Contact.jsx** - Update contact information and links
7. **Footer.jsx** - Update footer text

### Colors & Theme

Modify `tailwind.config.js` to customize colors:
```js
colors: {
  dark: {
    bg: '#0a0a0a',
    card: '#1a1a1a',
    // ... your colors
  }
}
```

### Fonts

The project uses Google Fonts (Poppins). To change:
1. Update the `<link>` in `index.html`
2. Modify `fontFamily` in `tailwind.config.js`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Contact

For any questions or suggestions, feel free to reach out!

---

Made with ❤️ by Your Name

