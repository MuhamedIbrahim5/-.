// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Chat Widget
const chatToggle = document.querySelector('.chat-toggle');
const chatBox = document.querySelector('.chat-box');
const chatClose = document.querySelector('.chat-close');
const chatSend = document.getElementById('chatSend');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');

if (chatToggle) {
    chatToggle.addEventListener('click', () => {
        chatBox.classList.toggle('active');
    });
}

if (chatClose) {
    chatClose.addEventListener('click', () => {
        chatBox.classList.remove('active');
    });
}

// Chat Send Message
function sendChatMessage() {
    const message = chatInput.value.trim();
    if (message) {
        // Add user message
        const userMsg = document.createElement('div');
        userMsg.className = 'chat-message user';
        userMsg.innerHTML = `<p>${message}</p>`;
        chatMessages.appendChild(userMsg);
        
        chatInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Simulate bot response
        setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'chat-message bot';
            botMsg.innerHTML = `<p>شكراً لتواصلك معنا. سيقوم أحد أعضاء فريقنا بالرد عليك قريباً.</p>`;
            chatMessages.appendChild(botMsg);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
    }
}

if (chatSend) {
    chatSend.addEventListener('click', sendChatMessage);
}

if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendChatMessage();
        }
    });
}

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            department: document.getElementById('department').value,
            message: document.getElementById('message').value
        };
        
        // Simulate form submission
        formMessage.textContent = 'جاري إرسال الرسالة...';
        formMessage.className = 'form-message';
        formMessage.style.display = 'block';
        
        setTimeout(() => {
            formMessage.textContent = 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.';
            formMessage.className = 'form-message success';
            contactForm.reset();
            
            // Route to appropriate team member based on department
            console.log('Routing to department:', formData.department);
            
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }, 1500);
    });
}

// Interactive Map with Leaflet
if (document.getElementById('map')) {
    // Initialize map centered on Riyadh
    const map = L.map('map').setView([24.7136, 46.6753], 11);
    
    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Sample locations (replace with actual coordinates)
    const locations = [
        {
            name: 'مركز مستقبل أفضل الرئيسي',
            coords: [24.7136, 46.6753],
            type: 'main'
        },
        {
            name: 'منزل الرعاية - الشمال',
            coords: [24.7500, 46.6900],
            type: 'home'
        },
        {
            name: 'منزل الرعاية - الجنوب',
            coords: [24.6800, 46.6600],
            type: 'home'
        },
        {
            name: 'مركز التوعية - الشرق',
            coords: [24.7200, 46.7200],
            type: 'outreach'
        }
    ];
    
    // Add markers
    locations.forEach(location => {
        const icon = L.divIcon({
            className: 'custom-marker',
            html: `<i class="fas fa-map-marker-alt" style="color: ${location.type === 'main' ? '#FF6B6B' : '#4ECDC4'}; font-size: 2rem;"></i>`,
            iconSize: [30, 30]
        });
        
        L.marker(location.coords, { icon: icon })
            .addTo(map)
            .bindPopup(`<strong>${location.name}</strong>`);
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .service-card, .mv-card').forEach(el => {
    observer.observe(el);
});
