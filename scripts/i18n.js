// ========================================
// Internationalization (i18n) System
// Supports: English (EN) and Thai (TH)
// ========================================

const translations = {
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.portfolio': 'Portfolio',
        'nav.shop': 'Shop Works',
        'nav.about': 'About',

        // Hero Section
        'hero.title.1': 'Creative Portfolio',
        'hero.title.2': 'Digital Works',
        'hero.title.3': 'Design Collection',
        'hero.title.4': 'Creative Expression',
        'hero.subtitle': 'Crafting digital experiences through thoughtful design, creative coding, and artistic expression. Explore my portfolio of books, articles, websites, and digital creations.',
        'hero.btn.portfolio': 'View Portfolio',
        'hero.btn.shop': 'Shop Works',

        // Featured Works
        'featured.title': 'Featured Works',
        'featured.subtitle': 'A curated selection of my most impactful creative projects, spanning digital design, written works, and artistic explorations.',
        'featured.book.title': 'Digital Design Principles',
        'featured.book.desc': 'A comprehensive guide to modern digital design philosophy and practice.',
        'featured.web.title': 'E-commerce Platform Design',
        'featured.web.desc': 'Complete design system for modern e-commerce experiences.',
        'featured.article.title': 'The Future of Creative Coding',
        'featured.article.desc': 'Exploring the intersection of art, technology, and creative expression.',

        // Portfolio Grid
        'portfolio.title': 'Complete Portfolio',
        'portfolio.subtitle': 'Explore my full collection of creative works, from published books to digital designs and written articles.',
        'portfolio.filter.all': 'All Works',
        'portfolio.filter.books': 'Books',
        'portfolio.filter.articles': 'Articles',
        'portfolio.filter.websites': 'Websites',
        'portfolio.filter.art': 'Digital Art',
        'portfolio.btn.viewall': 'View All Works & Shop',

        // Portfolio Items
        'item.book1.title': 'Creative Process Journal',
        'item.book1.desc': 'Documenting the journey from concept to creation.',
        'item.book2.title': 'Typography in Motion',
        'item.book2.desc': 'Exploring dynamic typography in digital media.',
        'item.article1.title': 'Minimalism in Digital Design',
        'item.article1.desc': 'The art of less in digital interfaces.',
        'item.article2.title': 'Typography Trends 2024',
        'item.article2.desc': 'What\'s next in type design and usage.',
        'item.web1.title': 'Creative Agency Website',
        'item.web1.desc': 'Full design and development package.',
        'item.web2.title': 'Artist Portfolio Site',
        'item.web2.desc': 'Showcase your creative work beautifully.',

        // About Section
        'about.title': 'About the Creator',
        'about.text': 'A passionate creative professional with over 8 years of experience in digital design, creative coding, and artistic expression. My work spans from published books to award-winning websites, always focusing on the intersection of aesthetics and functionality.',
        'about.stat1': 'Projects Completed',
        'about.stat2': 'Books Published',
        'about.stat3': 'Articles Written',
        'about.stat4': 'Client Satisfaction',
        'about.btn': 'Learn More About Me',

        // Cart
        'cart.title': 'Shopping Cart',
        'cart.empty': 'Your cart is empty',
        'cart.total': 'Total:',
        'cart.checkout': 'Proceed to Checkout',
        'cart.added': 'Added!',
        'cart.addtocart': 'Add to Cart',

        // Footer
        'footer.title': 'Let\'s Create Together',
        'footer.subtitle': 'Interested in collaborating or purchasing my works? I\'d love to hear from you and discuss your creative needs.',
        'footer.btn.contact': 'Get in Touch',
        'footer.btn.shop': 'Browse Shop',
        'footer.copyright': '© 2024 Creative Portfolio. All rights reserved. | Crafted with passion and precision.',

        // About Page
        'about.hero.greeting': 'Hello, I\'m',
        'about.hero.name': 'Creative Professional',
        'about.hero.intro': 'Welcome to my creative portfolio. I\'m a digital designer, creative coder, and content creator passionate about pushing the boundaries of digital expression.',
        'about.timeline.title': 'Professional Journey',
        'about.timeline.2024': '2024 - Present: Senior Creative Director',
        'about.timeline.2022': '2022 - 2024: Lead Designer & Developer',
        'about.timeline.2020': '2020 - 2022: Creative Technologist',
        'about.timeline.2018': '2018 - 2020: Digital Designer',
        'about.timeline.2016': '2016 - 2018: Junior Designer',
        'about.skills.title': 'Expertise & Skills',
        'about.contact.title': 'Get In Touch',
        'about.contact.subtitle': 'Have a project in mind? Let\'s collaborate and create something amazing together.',
        'about.form.name': 'Your Name',
        'about.form.email': 'Email Address',
        'about.form.message': 'Your Message',
        'about.form.submit': 'Send Message',
        'about.info.email': 'Email',
        'about.info.phone': 'Phone',
        'about.info.location': 'Location',
        'about.social': 'Follow Me',

        // Works Page
        'works.title': 'Shop All Works',
        'works.subtitle': 'Browse my complete collection of creative works. Each piece is available for purchase or licensing.',
        'works.search': 'Search works...',
        'works.filter.category': 'Category',
        'works.filter.all': 'All Categories',
        'works.filter.price': 'Price Range',
        'works.sort': 'Sort by',
        'works.sort.featured': 'Featured',
        'works.sort.price': 'Price: Low to High',
        'works.sort.name': 'Name: A to Z',
        'works.loadmore': 'Load More Works',
        'works.showing': 'Showing',
        'works.of': 'of',
        'works.results': 'results',

        // Common
        'btn.learnmore': 'Learn More',
        'btn.viewdetails': 'View Details',
        'btn.close': 'Close',
        'btn.back': 'Back',
        'loading': 'Loading...',
        'error': 'An error occurred. Please try again.',

        // Accessibility
        'aria.menu': 'Toggle menu',
        'aria.cart': 'Shopping cart',
        'aria.close': 'Close',
        'aria.theme': 'Toggle dark mode',
        'aria.lang': 'Change language',
    },

    th: {
        // Navigation
        'nav.home': 'หน้าแรก',
        'nav.portfolio': 'ผลงาน',
        'nav.shop': 'ร้านค้า',
        'nav.about': 'เกี่ยวกับ',

        // Hero Section
        'hero.title.1': 'พอร์ตโฟลิโอสร้างสรรค์',
        'hero.title.2': 'ผลงานดิจิทัล',
        'hero.title.3': 'คอลเลกชันดีไซน์',
        'hero.title.4': 'การแสดงออกเชิงสร้างสรรค์',
        'hero.subtitle': 'สร้างสรรค์ประสบการณ์ดิจิทัลผ่านการออกแบบที่ลงตัว โค้ดเชิงสร้างสรรค์ และการแสดงออกทางศิลปะ สำรวจพอร์ตโฟลิโอหนังสือ บทความ เว็บไซต์ และงานสร้างสรรค์ดิจิทัลของเรา',
        'hero.btn.portfolio': 'ดูผลงาน',
        'hero.btn.shop': 'เข้าสู่ร้านค้า',

        // Featured Works
        'featured.title': 'ผลงานเด่น',
        'featured.subtitle': 'ผลงานสร้างสรรค์ที่มีผลกระทบสูงสุดที่คัดสรรมาอย่างพิถีพิถัน ครอบคลุมการออกแบบดิจิทัล งานเขียน และการสำรวจทางศิลปะ',
        'featured.book.title': 'หลักการออกแบบดิจิทัล',
        'featured.book.desc': 'คู่มือที่ครอบคลุมเกี่ยวกับปรัชญาและการปฏิบัติการออกแบบดิจิทัลสมัยใหม่',
        'featured.web.title': 'การออกแบบแพลตฟอร์มอีคอมเมิร์ซ',
        'featured.web.desc': 'ระบบการออกแบบที่สมบูรณ์สำหรับประสบการณ์อีคอมเมิร์ซสมัยใหม่',
        'featured.article.title': 'อนาคตของการเขียนโค้ดเชิงสร้างสรรค์',
        'featured.article.desc': 'สำรวจจุดบรรจบของศิลปะ เทคโนโลยี และการแสดงออกเชิงสร้างสรรค์',

        // Portfolio Grid
        'portfolio.title': 'พอร์ตโฟลิโอทั้งหมด',
        'portfolio.subtitle': 'สำรวจคอลเลกชันผลงานสร้างสรรค์ทั้งหมด ตั้งแต่หนังสือที่ตีพิมพ์ ไปจนถึงการออกแบบดิจิทัลและบทความ',
        'portfolio.filter.all': 'ผลงานทั้งหมด',
        'portfolio.filter.books': 'หนังสือ',
        'portfolio.filter.articles': 'บทความ',
        'portfolio.filter.websites': 'เว็บไซต์',
        'portfolio.filter.art': 'ศิลปะดิจิทัล',
        'portfolio.btn.viewall': 'ดูผลงานทั้งหมดและเข้าสู่ร้านค้า',

        // Portfolio Items
        'item.book1.title': 'บันทึกกระบวนการสร้างสรรค์',
        'item.book1.desc': 'บันทึกการเดินทางจากแนวคิดสู่การสร้างสรรค์',
        'item.book2.title': 'การออกแบบตัวอักษรแบบไดนามิก',
        'item.book2.desc': 'สำรวจการออกแบบตัวอักษรแบบไดนามิกในสื่อดิจิทัล',
        'item.article1.title': 'มินิมอลลิสม์ในการออกแบบดิจิทัล',
        'item.article1.desc': 'ศิลปะแห่งความเรียบง่ายในอินเทอร์เฟซดิจิทัล',
        'item.article2.title': 'เทรนด์การออกแบบตัวอักษร 2024',
        'item.article2.desc': 'อะไรคือสิ่งที่จะเกิดขึ้นต่อไปในการออกแบบและการใช้ตัวอักษร',
        'item.web1.title': 'เว็บไซต์เอเจนซี่สร้างสรรค์',
        'item.web1.desc': 'แพ็กเกจการออกแบบและพัฒนาแบบครบวงจร',
        'item.web2.title': 'เว็บไซต์พอร์ตโฟลิโอศิลปิน',
        'item.web2.desc': 'แสดงผลงานสร้างสรรค์ของคุณอย่างสวยงาม',

        // About Section
        'about.title': 'เกี่ยวกับผู้สร้างสรรค์',
        'about.text': 'ผู้เชี่ยวชาญด้านสร้างสรรค์ที่มีความหลงใหลและมีประสบการณ์มากกว่า 8 ปีในการออกแบบดิจิทัล การเขียนโค้ดเชิงสร้างสรรค์ และการแสดงออกทางศิลปะ ผลงานครอบคลุมตั้งแต่หนังสือที่ตีพิมพ์ไปจนถึงเว็บไซต์ที่ได้รับรางวัล โดยมุ่งเน้นไปที่จุดบรรจบระหว่างสุนทรียศาสตร์และการใช้งานจริง',
        'about.stat1': 'โปรเจกต์ที่เสร็จสิ้น',
        'about.stat2': 'หนังสือที่ตีพิมพ์',
        'about.stat3': 'บทความที่เขียน',
        'about.stat4': 'ความพึงพอใจของลูกค้า',
        'about.btn': 'เรียนรู้เพิ่มเติมเกี่ยวกับเรา',

        // Cart
        'cart.title': 'ตะกร้าสินค้า',
        'cart.empty': 'ตะกร้าของคุณว่างเปล่า',
        'cart.total': 'ยอดรวม:',
        'cart.checkout': 'ดำเนินการชำระเงิน',
        'cart.added': 'เพิ่มแล้ว!',
        'cart.addtocart': 'เพิ่มลงตะกร้า',

        // Footer
        'footer.title': 'มาสร้างสรรค์ด้วยกัน',
        'footer.subtitle': 'สนใจความร่วมมือหรือซื้อผลงานของเรา? เรายินดีที่จะรับฟังความต้องการเชิงสร้างสรรค์ของคุณ',
        'footer.btn.contact': 'ติดต่อเรา',
        'footer.btn.shop': 'เข้าชมร้านค้า',
        'footer.copyright': '© 2024 พอร์ตโฟลิโอสร้างสรรค์ สงวนลิขสิทธิ์ | สร้างสรรค์ด้วยความหลงใหลและความพิถีพิถัน',

        // About Page
        'about.hero.greeting': 'สวัสดี ผม/ดิฉัน',
        'about.hero.name': 'ผู้เชี่ยวชาญด้านสร้างสรรค์',
        'about.hero.intro': 'ยินดีต้อนรับสู่พอร์ตโฟลิโอสร้างสรรค์ของผม/ดิฉัน เป็นนักออกแบบดิจิทัล นักเขียนโค้ดเชิงสร้างสรรค์ และผู้สร้างเนื้อหาที่หลงใหลในการผลักดันขอบเขตของการแสดงออกดิจิทัล',
        'about.timeline.title': 'เส้นทางการทำงาน',
        'about.timeline.2024': '2024 - ปัจจุบัน: ผู้อำนวยการสร้างสรรค์อาวุโส',
        'about.timeline.2022': '2022 - 2024: หัวหน้านักออกแบบและนักพัฒนา',
        'about.timeline.2020': '2020 - 2022: ผู้เชี่ยวชาญด้านเทคโนโลยีสร้างสรรค์',
        'about.timeline.2018': '2018 - 2020: นักออกแบบดิจิทัล',
        'about.timeline.2016': '2016 - 2018: นักออกแบบจูเนียร์',
        'about.skills.title': 'ความเชี่ยวชาญและทักษะ',
        'about.contact.title': 'ติดต่อเรา',
        'about.contact.subtitle': 'มีโปรเจกต์ในใจอยู่หรือไม่? มาร่วมงานกันและสร้างสรรค์สิ่งที่น่าทึ่งด้วยกัน',
        'about.form.name': 'ชื่อของคุณ',
        'about.form.email': 'อีเมล',
        'about.form.message': 'ข้อความของคุณ',
        'about.form.submit': 'ส่งข้อความ',
        'about.info.email': 'อีเมล',
        'about.info.phone': 'โทรศัพท์',
        'about.info.location': 'ที่อยู่',
        'about.social': 'ติดตามเรา',

        // Works Page
        'works.title': 'ร้านค้าผลงานทั้งหมด',
        'works.subtitle': 'เรียกดูคอลเลกชันผลงานสร้างสรรค์ทั้งหมดของเรา ทุกชิ้นงานสามารถซื้อหรือขอใบอนุญาตได้',
        'works.search': 'ค้นหาผลงาน...',
        'works.filter.category': 'หมวดหมู่',
        'works.filter.all': 'หมวดหมู่ทั้งหมด',
        'works.filter.price': 'ช่วงราคา',
        'works.sort': 'เรียงตาม',
        'works.sort.featured': 'แนะนำ',
        'works.sort.price': 'ราคา: ต่ำไปสูง',
        'works.sort.name': 'ชื่อ: A ถึง Z',
        'works.loadmore': 'โหลดผลงานเพิ่มเติม',
        'works.showing': 'แสดง',
        'works.of': 'จาก',
        'works.results': 'ผลลัพธ์',

        // Common
        'btn.learnmore': 'เรียนรู้เพิ่มเติม',
        'btn.viewdetails': 'ดูรายละเอียด',
        'btn.close': 'ปิด',
        'btn.back': 'ย้อนกลับ',
        'loading': 'กำลังโหลด...',
        'error': 'เกิดข้อผิดพลาด กรุณาลองอีกครั้ง',

        // Accessibility
        'aria.menu': 'สลับเมนู',
        'aria.cart': 'ตะกร้าสินค้า',
        'aria.close': 'ปิด',
        'aria.theme': 'สลับโหมดมืด',
        'aria.lang': 'เปลี่ยนภาษา',
    }
};

// Language state
let currentLang = localStorage.getItem('portfolio-lang') || 'en';

// Get translation
function t(key) {
    return translations[currentLang][key] || key;
}

// Set language
function setLanguage(lang) {
    if (!translations[lang]) {
        console.error(`Language ${lang} not supported`);
        return;
    }

    currentLang = lang;
    localStorage.setItem('portfolio-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'th' ? 'th' : 'en');
    updatePageTranslations();
    updateLanguageButtons();
}

// Update all text on page
function updatePageTranslations() {
    // Update elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = t(key);

        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = translation;
        } else {
            element.textContent = translation;
        }
    });

    // Update elements with data-i18n-html (for HTML content)
    document.querySelectorAll('[data-i18n-html]').forEach(element => {
        const key = element.getAttribute('data-i18n-html');
        element.innerHTML = t(key);
    });

    // Update ARIA labels
    document.querySelectorAll('[data-i18n-aria]').forEach(element => {
        const key = element.getAttribute('data-i18n-aria');
        element.setAttribute('aria-label', t(key));
    });
}

// Update language button states
function updateLanguageButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const lang = btn.getAttribute('data-lang');
        if (lang === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Initialize i18n on page load
function initI18n() {
    // Set initial language
    setLanguage(currentLang);

    // Add language switcher event listeners
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
}

// Export for global use
window.i18n = {
    t,
    setLanguage,
    getCurrentLang: () => currentLang,
    init: initI18n
};
