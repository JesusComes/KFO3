# KFO³ - Modern Orthodontics Website

A cutting-edge, modern website for KFO³ orthodontics practice in Bonn, built with Next.js, React, and Tailwind CSS.

## 🚀 Technologies

- **Next.js 14** - React framework with SSR and optimization
- **React 18** - Modern React with hooks and components
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Advanced animations and interactions
- **Heroicons** - Beautiful SVG icons

## 🎨 Features

### Modern Design System
- ✅ Responsive design for all devices
- ✅ Custom color palette preserving KFO³ brand identity
- ✅ Advanced animations and micro-interactions
- ✅ Glass morphism effects and gradients
- ✅ Professional typography (Inter & Poppins)

### Complete Page Structure
- ✅ **Homepage** - Hero, Services, About, Testimonials, Appointment Booking, Contact
- ✅ **Treatment Pages**:
  - Aligner-Therapie (Invisalign)
  - Feste Zahnspangen (Fixed Braces)
  - Lingualtechnik (Lingual Orthodontics)
  - Herausnehmbare Spangen (Removable Appliances)
- ✅ **Information Pages**:
  - Für Erwachsene (Adults)
  - Digitale KFO (Digital Orthodontics)
  - Praxis (Practice)
  - Kontakt (Contact)
- ✅ **Legal Pages**:
  - Impressum (Legal Notice)
  - Datenschutz (Privacy Policy)

### Advanced Functionality
- ✅ SEO-optimized with proper meta tags
- ✅ Interactive navigation with dropdowns
- ✅ Appointment booking section with form
- ✅ Contact forms with validation
- ✅ Scroll-triggered animations
- ✅ Mobile-responsive design

## 📂 Project Structure

```
kfo3_modern_website/
├── components/          # React components
│   ├── Layout.tsx      # Main layout wrapper
│   ├── Navbar.tsx      # Navigation component
│   ├── Hero.tsx        # Homepage hero section
│   ├── Services.tsx    # Services overview
│   ├── About.tsx       # About section
│   ├── Testimonials.tsx # Patient testimonials
│   ├── AppointmentBooking.tsx # Appointment booking form
│   ├── Contact.tsx     # Contact section
│   └── Footer.tsx      # Footer component
├── pages/              # Next.js pages
│   ├── index.tsx       # Homepage
│   ├── kontakt.tsx     # Contact page
│   ├── erwachsene.tsx  # Adults page
│   ├── digitale-kfo.tsx # Digital orthodontics
│   ├── praxis.tsx      # Practice information
│   ├── impressum.tsx   # Legal notice
│   ├── datenschutz.tsx # Privacy policy
│   └── behandlungen/   # Treatment pages
│       ├── aligner.tsx
│       ├── feste-zahnspangen.tsx
│       ├── lingualtechnik.tsx
│       └── herausnehmbare-spangen.tsx
├── styles/
│   └── globals.css     # Global styles and utilities
├── public/             # Static assets
├── tailwind.config.js  # Tailwind configuration
├── next.config.js      # Next.js configuration
└── package.json        # Dependencies and scripts
```

## 🛠️ Setup & Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Start production server:**
   ```bash
   npm start
   ```

## 🎯 Key Features Implemented

### 1. Appointment Booking System
- Interactive appointment booking form with id="termin"
- Multiple contact options (phone, email, online form)
- Office hours display
- Treatment type selection
- Date and time preferences

### 2. Modern Navigation
- Responsive navigation with smooth animations
- Dropdown menus for treatment options
- Mobile-optimized burger menu
- Active page highlighting

### 3. Content Management
- All original content preserved from kfo3.de
- Contact information and office hours
- Legal information (Impressum, Datenschutz)
- Treatment descriptions and benefits

### 4. Performance Optimization
- Next.js SSR for fast loading
- Optimized images and assets
- SEO-friendly URLs and meta tags
- Progressive enhancement

## 📱 Browser Support

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Configuration

### Custom Colors (Tailwind)
```javascript
colors: {
  primary: { /* Blue shades */ },
  accent: { /* Pink shades */ },
  kfo: {
    blue: '#0369a1',
    pink: '#ec4899',
    gray: '#475569',
    light: '#f1f5f9'
  }
}
```

### Fonts
- **Primary**: Inter (clean, modern sans-serif)
- **Display**: Poppins (headings and special text)

## 📧 Contact Information

**KFO³ - Dr. Jan Altrock**
- Address: Hausdorffstraße 185, 53129 Bonn-Kessenich
- Phone: 0228 550 7879
- Email: info@kfo3.de
- Website: kfo3.de

## 👨‍⚕️ About the Practice

KFO³ is a modern orthodontics practice in Bonn specializing in:
- Invisalign/Aligner therapy
- Fixed braces (metal and ceramic)
- Lingual orthodontics
- Functional jaw orthopedics
- Digital orthodontics with AI optimization

**Tagline**: "smart. ästhetisch. persönlich."

---

**Built with ❤️ for modern orthodontics**
