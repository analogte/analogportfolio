// ========================================
// Modal System
// Work detail modals with full case studies
// ========================================

// Work details data
const workDetails = {
    'book-1': {
        title: 'Digital Design Principles',
        category: 'Book',
        price: 45,
        image: 'resources/portfolio-books.png',
        description: {
            en: 'A comprehensive guide to modern digital design philosophy and practice. This book covers everything from fundamental principles to advanced techniques in digital design.',
            th: 'คู่มือที่ครอบคลุมเกี่ยวกับปรัชญาและการปฏิบัติการออกแบบดิจิทัลสมัยใหม่ หนังสือเล่มนี้ครอบคลุมทุกอย่างตั้งแต่หลักการพื้นฐานไปจนถึงเทคนิคขั้นสูงในการออกแบบดิจิทัล'
        },
        features: {
            en: ['300+ pages of content', 'Full-color illustrations', 'Case studies included', 'Digital PDF format'],
            th: ['เนื้อหา 300+ หน้า', 'ภาพประกอบสีสันสดใส', 'รวมกรณีศึกษา', 'รูปแบบ PDF ดิจิทัล']
        }
    },
    'book-2': {
        title: 'Creative Process Journal',
        category: 'Book',
        price: 35,
        image: 'resources/portfolio-books.png',
        description: {
            en: 'Documenting the journey from concept to creation. A personal exploration of the creative process with practical exercises.',
            th: 'บันทึกการเดินทางจากแนวคิดสู่การสร้างสรรค์ การสำรวจกระบวนการสร้างสรรค์ส่วนตัวพร้อมแบบฝึกหัดเชิงปฏิบัติ'
        },
        features: {
            en: ['Personal insights', 'Practical exercises', '200 pages', 'Hardcover edition'],
            th: ['ความรู้ส่วนตัว', 'แบบฝึกหัดเชิงปฏิบัติ', '200 หน้า', 'ฉบับปกแข็ง']
        }
    },
    'book-3': {
        title: 'Typography in Motion',
        category: 'Book',
        price: 55,
        image: 'resources/portfolio-books.png',
        description: {
            en: 'Exploring dynamic typography in digital media. Learn how to bring text to life through animation and interaction.',
            th: 'สำรวจการออกแบบตัวอักษรแบบไดนามิกในสื่อดิจิทัล เรียนรู้วิธีทำให้ข้อความมีชีวิตชีวาผ่านแอนิเมชันและการโต้ตอบ'
        },
        features: {
            en: ['Advanced techniques', 'Video tutorials', 'Source files included', '250 pages'],
            th: ['เทคนิคขั้นสูง', 'บทเรียนวิดีโอ', 'รวมไฟล์ต้นฉบับ', '250 หน้า']
        }
    },
    'web-1': {
        title: 'E-commerce Platform Design',
        category: 'Website',
        price: 299,
        image: 'resources/portfolio-websites.png',
        description: {
            en: 'Complete design system for modern e-commerce experiences. Includes all necessary components and templates.',
            th: 'ระบบการออกแบบที่สมบูรณ์สำหรับประสบการณ์อีคอมเมิร์ซสมัยใหม่ รวมส่วนประกอบและเทมเพลตที่จำเป็นทั้งหมด'
        },
        features: {
            en: ['Full Figma files', 'React components', 'Responsive design', 'Dark mode included'],
            th: ['ไฟล์ Figma ครบ', 'React components', 'การออกแบบที่ตอบสนอง', 'รวมโหมดมืด']
        }
    },
    'web-2': {
        title: 'Creative Agency Website',
        category: 'Website',
        price: 199,
        image: 'resources/portfolio-websites.png',
        description: {
            en: 'Full design and development package for creative agencies. Modern, clean, and conversion-focused.',
            th: 'แพ็กเกจการออกแบบและพัฒนาแบบครบวงจรสำหรับเอเจนซี่สร้างสรรค์ ทันสมัย สะอาด และเน้นการแปลง'
        },
        features: {
            en: ['HTML/CSS/JS', 'CMS integration ready', 'SEO optimized', 'Animation library'],
            th: ['HTML/CSS/JS', 'พร้อมรวม CMS', 'เพิ่มประสิทธิภาพ SEO', 'ไลบรารีแอนิเมชัน']
        }
    },
    'web-3': {
        title: 'Artist Portfolio Site',
        category: 'Website',
        price: 149,
        image: 'resources/portfolio-websites.png',
        description: {
            en: 'Showcase your creative work beautifully. Perfect template for artists, photographers, and designers.',
            th: 'แสดงผลงานสร้างสรรค์ของคุณอย่างสวยงาม เทมเพลตที่สมบูรณ์แบบสำหรับศิลปิน ช่างภาพ และนักออกแบบ'
        },
        features: {
            en: ['Portfolio grid', 'Lightbox gallery', 'Contact form', 'Mobile optimized'],
            th: ['ตารางพอร์ตโฟลิโอ', 'แกลเลอรี่ Lightbox', 'ฟอร์มติดต่อ', 'เพิ่มประสิทธิภาพมือถือ']
        }
    },
    'article-1': {
        title: 'Future of Creative Coding',
        category: 'Article',
        price: 15,
        image: 'resources/portfolio-articles.png',
        description: {
            en: 'Exploring the intersection of art, technology, and creative expression. A deep dive into modern creative coding practices.',
            th: 'สำรวจจุดบรรจบของศิลปะ เทคโนโลยี และการแสดงออกเชิงสร้างสรรค์ ดำดิ่งลึกสู่แนวปฏิบัติการเขียนโค้ดเชิงสร้างสรรค์สมัยใหม่'
        },
        features: {
            en: ['15-page article', 'Code examples', 'Expert insights', 'PDF format'],
            th: ['บทความ 15 หน้า', 'ตัวอย่างโค้ด', 'ความรู้จากผู้เชี่ยวชาญ', 'รูปแบบ PDF']
        }
    },
    'article-2': {
        title: 'Minimalism in Digital Design',
        category: 'Article',
        price: 12,
        image: 'resources/portfolio-articles.png',
        description: {
            en: 'The art of less in digital interfaces. Learn how to create impactful designs with minimal elements.',
            th: 'ศิลปะแห่งความเรียบง่ายในอินเทอร์เฟซดิจิทัล เรียนรู้วิธีสร้างการออกแบบที่มีผลกระทบด้วยองค์ประกอบที่เรียบง่าย'
        },
        features: {
            en: ['10-page guide', 'Case studies', 'Best practices', 'Instant download'],
            th: ['คู่มือ 10 หน้า', 'กรณีศึกษา', 'แนวปฏิบัติที่ดีที่สุด', 'ดาวน์โหลดทันที']
        }
    },
    'article-3': {
        title: 'Typography Trends 2024',
        category: 'Article',
        price: 18,
        image: 'resources/portfolio-articles.png',
        description: {
            en: 'What\'s next in type design and usage. Stay ahead with the latest typography trends and techniques.',
            th: 'อะไรคือสิ่งที่จะเกิดขึ้นต่อไปในการออกแบบและการใช้ตัวอักษร ติดตามเทรนด์และเทคนิคการออกแบบตัวอักษรล่าสุด'
        },
        features: {
            en: ['Trend analysis', 'Font recommendations', 'Usage examples', '20 pages'],
            th: ['การวิเคราะห์เทรนด์', 'คำแนะนำฟอนต์', 'ตัวอย่างการใช้งาน', '20 หน้า']
        }
    }
};

// Open modal
function openWorkModal(workId) {
    const work = workDetails[workId];
    if (!work) return;

    const lang = window.i18n ? window.i18n.getCurrentLang() : 'en';
    const modal = document.getElementById('work-modal');
    if (!modal) return;

    // Build modal content
    const modalBody = modal.querySelector('.modal-body');
    if (!modalBody) return;

    const featuresHTML = work.features[lang].map(feature =>
        `<li class="flex items-start">
            <svg class="w-5 h-5 text-green-600 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span>${feature}</span>
        </li>`
    ).join('');

    modalBody.innerHTML = `
        <img src="${work.image}" alt="${work.title}" class="w-full h-64 object-cover rounded-t-lg" loading="lazy">
        <div class="p-8">
            <div class="flex items-center justify-between mb-4">
                <span class="text-sm font-medium text-gray-500">${work.category}</span>
                <span class="text-3xl font-bold text-green-600">$${work.price}</span>
            </div>
            <h2 class="text-3xl font-bold mb-4">${work.title}</h2>
            <p class="text-gray-600 mb-6 text-lg leading-relaxed">${work.description[lang]}</p>

            <h3 class="text-xl font-bold mb-4">${lang === 'th' ? 'คุณสมบัติ' : 'Features'}</h3>
            <ul class="space-y-3 mb-8">
                ${featuresHTML}
            </ul>

            <div class="flex gap-4">
                <button onclick="window.modalModule.addToCartFromModal('${workId}')"
                        class="flex-1 bg-gray-900 text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors font-medium">
                    ${lang === 'th' ? 'เพิ่มลงตะกร้า' : 'Add to Cart'}
                </button>
                <button onclick="window.modalModule.close()"
                        class="px-8 py-4 border-2 border-gray-300 rounded-lg hover:border-gray-400 transition-colors font-medium">
                    ${lang === 'th' ? 'ปิด' : 'Close'}
                </button>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('work-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Add to cart from modal
function addToCartFromModal(workId) {
    const work = workDetails[workId];
    if (!work && window.cartModule) {
        window.cartModule.add({
            id: workId,
            name: work.title,
            price: work.price
        });

        closeModal();

        // Show feedback
        const lang = window.i18n ? window.i18n.getCurrentLang() : 'en';
        const message = lang === 'th' ? 'เพิ่มลงตะกร้าแล้ว!' : 'Added to cart!';

        // Simple toast notification (you can enhance this)
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 2000);
    }
}

// Initialize modals
function initModals() {
    // Add click listeners to "View Details" buttons
    document.querySelectorAll('[data-work-id]').forEach(btn => {
        btn.addEventListener('click', function() {
            const workId = this.getAttribute('data-work-id');
            openWorkModal(workId);
        });
    });

    // Close modal on overlay click
    const modal = document.getElementById('work-modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Close modal on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Export modal module
window.modalModule = {
    open: openWorkModal,
    close: closeModal,
    addToCartFromModal,
    init: initModals
};
