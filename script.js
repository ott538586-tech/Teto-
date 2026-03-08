/**
 * تطبيق موقع رحالة السياحي
 * يعرض الوجهات السياحية ومعرض الصور مع تفاعلية كاملة
 */

// بيانات الوجهات السياحية (يمكن جلبها من API لاحقاً)
const destinationsData = [
    {
        id: 1,
        name: "سويسرا",
        location: "أوروبا",
        description: "بلد الجبال الخلابة والبحيرات الساحرة، مثالية لعشاق الطبيعة والمغامرات.",
        image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        rating: 4.8,
        category: "طبيعة"
    },
    {
        id: 2,
        name: "جزر المالديف",
        location: "المحيط الهندي",
        description: "جزر استوائية بمياه فيروزية وشواطئ رملية بيضاء، جنة عشاق البحر.",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        rating: 4.9,
        category: "شواطئ"
    },
    {
        id: 3,
        name: "باريس",
        location: "فرنسا",
        description: "مدينة النور والرومانسية، تضم معالم شهيرة مثل برج إيفل ومتحف اللوفر.",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        rating: 4.7,
        category: "مدن"
    },
    {
        id: 4,
        name: "جراند كانيون",
        location: "الولايات المتحدة",
        description: "وادٍ عظيم منحوت بفعل الطبيعة، يتميز بمناظره الخلابة وتكويناته الصخرية.",
        image: "https://images.unsplash.com/photo-1474049666047-2eb4a2a11aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        rating: 4.8,
        category: "طبيعة"
    },
    {
        id: 5,
        name: "بالي",
        location: "إندونيسيا",
        description: "جزيرة الآلهة، تجمع بين الثقافة الشرقية والطبيعة الخلابة والشواطئ الرائعة.",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        rating: 4.6,
        category: "شواطئ"
    },
    {
        id: 6,
        name: "كيوتو",
        location: "اليابان",
        description: "مدينة تقليدية تضم معابد تاريخية وحدائق يابانية ساحرة، خاصة في موسم أزهار الكرز.",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        rating: 4.7,
        category: "مدن"
    }
];

// بيانات معرض الصور
const galleryData = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        title: "جبال الألب",
        category: "جبال"
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        title: "بحيرة كومو",
        category: "طبيعة"
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        title: "البندقية",
        category: "مدن"
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        title: "شاطئ بوندي",
        category: "شواطئ"
    },
    {
        id: 5,
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        title: "جبال روكي",
        category: "جبال"
    },
    {
        id: 6,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        title: "شاطئ استوائي",
        category: "شواطئ"
    },
    {
        id: 7,
        image: "https://images.unsplash.com/photo-1545558014-238207be8578?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        title: "غابة الخيزران",
        category: "طبيعة"
    },
    {
        id: 8,
        image: "https://images.unsplash.com/photo-1512453979798-5c266f49af97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        title: "دبي",
        category: "مدن"
    }
];

// كلاس مدير الموقع
class TravelSite {
    constructor() {
        this.initElements();
        this.initEventListeners();
        this.loadDestinations();
        this.loadGallery();
        this.startStatsCounter();
    }

    initElements() {
        // عناصر التنقل
        this.hamburger = document.getElementById('hamburger');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-menu a');
        
        // عناصر الوجهات
        this.destinationsGrid = document.getElementById('destinationsGrid');
        
        // عناصر المعرض
        this.galleryGrid = document.getElementById('galleryGrid');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        
        // عناصر الإحصائيات
        this.statNumbers = document.querySelectorAll('.stat-number');
        
        // نموذج الاتصال
        this.contactForm = document.getElementById('contactForm');
    }

    initEventListeners() {
        // قائمة الهامبرغر
        this.hamburger.addEventListener('click', () => {
            this.hamburger.classList.toggle('active');
            this.navMenu.classList.toggle('active');
        });

        // إغلاق القائمة عند النقر على رابط
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.hamburger.classList.remove('active');
                this.navMenu.classList.remove('active');
            });
        });

        // تفعيل الرابط النشط عند التمرير
        window.addEventListener('scroll', this.handleActiveLink.bind(this));

        // أزرار فلتر المعرض
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.target.dataset.filter;
                this.filterGallery(filter);
                this.updateActiveFilter(e.target);
            });
        });

        // نموذج الاتصال
        if (this.contactForm) {
            this.contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('شكراً لتواصلك معنا! سنرد عليك في أقرب وقت.');
                this.contactForm.reset();
            });
        }
    }

    // تحميل بطاقات الوجهات
    loadDestinations() {
        if (!this.destinationsGrid) return;
        
        let html = '';
        destinationsData.forEach(dest => {
            html += `
                <div class="destination-card">
                    <div class="card-image">
                        <img src="${dest.image}" alt="${dest.name}" loading="lazy">
                        <div class="card-overlay">
                            <span>اكتشف المزيد</span>
                        </div>
                    </div>
                    <div class="card-content">
                        <h3>${dest.name}</h3>
                        <p>${dest.description}</p>
                        <div class="card-footer">
                            <span class="location">
                                <i class="fas fa-map-marker-alt"></i> ${dest.location}
                            </span>
                            <span class="rating">
                                <i class="fas fa-star"></i> ${dest.rating}
                            </span>
                        </div>
                    </div>
                </div>
            `;
        });
        this.destinationsGrid.innerHTML = html;
    }

    // تحميل معرض الصور
    loadGallery(filter = 'all') {
        if (!this.galleryGrid) return;
        
        const filteredData = filter === 'all' 
            ? galleryData 
            : galleryData.filter(item => item.category === filter);
        
        let html = '';
        filteredData.forEach(item => {
            html += `
                <div class="gallery-item" data-category="${item.category}">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <div class="gallery-caption">
                        <h3>${item.title}</h3>
                        <p>${item.category}</p>
                    </div>
                </div>
            `;
        });
        this.galleryGrid.innerHTML = html;
    }

    // تصفية المعرض
    filterGallery(filter) {
        this.loadGallery(filter);
    }

    // تحديث الزر النشط للفلتر
    updateActiveFilter(activeBtn) {
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
    }

    // تفعيل الرابط النشط حسب التمرير
    handleActiveLink() {
        const sections = document.querySelectorAll('section');
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // عداد الإحصائيات مع تأثير التزايد
    startStatsCounter() {
        const speed = 200; // سرعة التعداد
        
        const animateNumber = (element) => {
            const target = +element.dataset.target;
            const isFloat = target % 1 !== 0; // هل الرقم عشري؟
            let current = 0;
            
            const increment = isFloat ? target / 50 : Math.ceil(target / 50);
            
            const updateCounter = () => {
                if (isFloat) {
                    current = Math.min(current + increment, target);
                    element.textContent = current.toFixed(1);
                } else {
                    current += increment;
                    if (current < target) {
                        element.textContent = Math.ceil(current);
                    } else {
                        element.textContent = target;
                        clearInterval(timer);
                    }
                }
                
                if (current >= target) {
                    element.textContent = target;
                    clearInterval(timer);
                }
            };
            
            const timer = setInterval(updateCounter, speed / 50);
        };
        
        // مراقبة ظهور الإحصائيات في الشاشة
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    animateNumber(element);
                    observer.unobserve(element); // إيقاف المراقبة بعد التشغيل
                }
            });
        }, { threshold: 0.5 });
        
        this.statNumbers.forEach(stat => {
            observer.observe(stat);
        });
    }
}

// تهيئة الموقع عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    new TravelSite();
});