# Analog Portfolio

## สรุปภาษาไทย (อัปเดต 4 ธ.ค. 2026)

- **คืออะไร:** เว็บพอร์ตโฟลิโอส่วนตัวแบบสองภาษา (อังกฤษ/ไทย) โชว์งานเขียน หนังสือ บทความ และงานออกแบบ
- **สถานะ:** **ยังไม่ยืนยันว่า deploy อยู่ที่ URL ใด** · โค้ดหยุดที่ พ.ย. 2025 · repo public
- **เทคโนโลยี:** HTML/CSS/JavaScript ล้วน (ไม่มี build step) · Tailwind CSS (ผ่าน CDN/ไฟล์) · ไลบรารีแอนิเมชัน · ระบบ i18n เก็บภาษาที่เลือกใน localStorage
- **รันในเครื่อง (ลองจริงแล้ว ผ่าน):**
  ```bash
  npm run dev      # = python3 -m http.server 8000  → http://localhost:8000
  npm run preview  # = python3 -m http.server 8080
  ```
  ไม่ต้องติดตั้ง dependency (ไม่มี `package-lock.json`, ไม่มี dependency จริง)
- **ไฟล์ลับที่ต้องมีแต่ไม่อยู่ใน git:** ไม่พบ
- **โครงสร้างหลัก:** `index.html`, `about.html`, `404.html`, `main.js` · `resources/` (รูป/ฟอนต์) · ไฟล์ออกแบบ `design.md`, `interaction.md`, `outline.md`

---

## เอกสารเดิม (ต้นฉบับ)

A modern, bilingual (EN/TH) creative portfolio website showcasing digital works, books, articles, and designs. Built with vanilla JavaScript, Tailwind CSS, and various animation libraries.

## ✨ Features

### 🌍 **Bilingual Support**
- Full English and Thai language support
- Easy language switching with localStorage persistence
- All content translated through i18n system

### 🎨 **Design & UI**
- Modern, clean design with custom color palette
- Responsive layout (mobile-first approach)
- Smooth animations using Anime.js
- Interactive particle background with p5.js
- Dark mode toggle with system persistence
- Lazy loading images for better performance

### 🛒 **E-commerce Features**
- Shopping cart with localStorage persistence
- Add/remove items with quantity management
- XSS-protected cart HTML rendering
- Cart sidebar with smooth animations

### 📱 **Navigation**
- Fully functional mobile menu
- Smooth scroll navigation
- Active link highlighting
- Accessible keyboard navigation

### 🔒 **Security & SEO**
- XSS input sanitization
- SRI (Subresource Integrity) hashes for CDN libraries
- Comprehensive SEO meta tags (Open Graph, Twitter Cards)
- Structured data for better search engine indexing
- robots.txt and sitemap ready

### ♿ **Accessibility**
- ARIA labels throughout
- Keyboard navigation support
- Focus visible states
- Reduced motion support
- Semantic HTML structure

## 📂 Project Structure

```
analogportfolio/
├── index.html              # Homepage
├── about.html              # About page
├── works.html              # Shop/works page
├── 404.html                # Error page
├── main.js                 # Main JavaScript logic
├── styles/
│   └── main.css            # Main stylesheet
├── scripts/
│   ├── i18n.js             # Internationalization system
│   ├── cart.js             # Shopping cart module
│   ├── utilities.js        # Utility functions
│   └── modals.js           # Modal system
├── resources/              # Images and assets
├── .gitignore
├── package.json
├── robots.txt
├── manifest.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+)
- Python 3 (for local server) or any static file server

### Installation

1. Clone the repository:
```bash
git clone https://github.com/analogte/analogportfolio.git
cd analogportfolio
```

2. Run a local server:
```bash
# Using Python 3
python3 -m http.server 8000

# Or using npm
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:8000
```

## 🎯 Usage

### Changing Language
Click the EN/TH buttons in the navigation bar to switch between English and Thai.

### Dark Mode
Click the dark mode toggle button in the navigation to switch themes.

### Adding Items to Cart
Browse works and click "Add to Cart" buttons. Cart persists across sessions.

### Customization

#### Colors
Edit CSS custom properties in `styles/main.css`:
```css
:root {
    --charcoal: #1a1a1a;
    --warm-white: #fafafa;
    --sage: #8b9a7a;
    /* ... more colors */
}
```

#### Translations
Add or modify translations in `scripts/i18n.js`:
```javascript
const translations = {
    en: { /* English translations */ },
    th: { /* Thai translations */ }
};
```

## 📚 Libraries Used

- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Anime.js](https://animejs.com/) - JavaScript animation library
- [Typed.js](https://github.com/mattboldt/typed.js/) - Typing animation library
- [Splitting.js](https://splitting.js.org/) - Text splitting for animations
- [p5.js](https://p5js.org/) - Creative coding library
- [Splide.js](https://splidejs.com/) - Carousel/slider library
- [ECharts](https://echarts.apache.org/) - Data visualization library

## 🔧 Development

### File Organization
- Keep all translations in `scripts/i18n.js`
- CSS goes in `styles/main.css`
- JavaScript modules in `scripts/` directory
- Images in `resources/` directory

### Best Practices
- Always use `data-i18n` attributes for translatable text
- Add `loading="lazy"` to images
- Use semantic HTML elements
- Include ARIA labels for better accessibility
- Test in both EN and TH languages

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 To-Do / Future Enhancements

- [ ] Add more work items with full case studies
- [ ] Implement actual payment gateway integration
- [ ] Add blog section
- [ ] Create admin panel for content management
- [ ] Add image optimization script
- [ ] Implement service worker for offline support
- [ ] Add unit tests
- [ ] Create build process with bundling

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Analog Portfolio**
- GitHub: [@analogte](https://github.com/analogte)

## 🙏 Acknowledgments

- Design inspiration from Kinfolk, Wired, and The Gentlewoman
- Thanks to all the open-source library maintainers

---

**Note:** This is a demonstration project. Replace placeholder content with your actual portfolio information before deploying to production.

## 📞 Support

For support, email your-email@example.com or open an issue in the GitHub repository.
