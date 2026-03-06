// Mobile Menu Toggle
document.querySelector('.menu-toggle').addEventListener('click', function() {
    document.querySelector('.nav-menu').classList.toggle('active');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            document.querySelector('.nav-menu').classList.remove('active');
        }
    });
});

// Active Navigation Highlight
window.addEventListener('scroll', function() {
    let sections = document.querySelectorAll('section');
    let navLinks = document.querySelectorAll('.nav-menu a');
    
    sections.forEach(section => {
        let top = section.offsetTop - 100;
        let bottom = top + section.offsetHeight;
        let scroll = window.scrollY;
        
        if (scroll >= top && scroll < bottom) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + section.getAttribute('id')) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Document Requirements Database
const documentDB = {
    admission: {
        title: "Admission Form Documents",
        docs: [
            "10th & 12th Mark Sheets (Original + 2 Xerox)",
            "School Leaving Certificate",
            "Aadhar Card (Student & Parents)",
            "Passport Size Photos (6 copies)",
            "Caste Certificate (if applicable)",
            "Income Certificate",
            "Domicile Certificate",
            "Migration Certificate",
            "Character Certificate"
        ]
    },
    banking: {
        title: "Bank Account Documents",
        docs: [
            "Aadhar Card",
            "PAN Card",
            "Passport Size Photos (2)",
            "Voter ID or Driving License",
            "Proof of Address (Latest Bill)",
            "Initial Deposit (as per scheme)"
        ]
    },
    govtids: {
        title: "Government ID Documents",
        docs: [
            "Aadhar Card",
            "Birth Certificate",
            "Residence Proof",
            "Passport Photos (4)",
            "Ration Card (if available)",
            "Mobile Number (Linked with Aadhar)"
        ]
    },
    property: {
        title: "Property Card Documents",
        docs: [
            "Previous 7/12 Extract",
            "Property Owner's Aadhar Card",
            "Sale Deed / Title Deed",
            "Latest Tax Receipt",
            "Survey Number Details",
            "Mutation Documents",
            "Affidavit (if required)"
        ]
    },
    business: {
        title: "Business License Documents",
        docs: [
            "PAN Card of Business/Individual",
            "Aadhar Card of Owner",
            "Business Address Proof",
            "Bank Statement (3 months)",
            "Passport Photos",
            "Rent Agreement (if rented)",
            "GST Registration (if applicable)"
        ]
    },
    health: {
        title: "Health Scheme Documents",
        docs: [
            "Aadhar Card of All Family Members",
            "Ration Card",
            "Income Certificate",
            "BPL Certificate (if applicable)",
            "Mobile Number",
            "Bank Account Details",
            "Passport Photos (2 per member)"
        ]
    }
};

// Show Documents Function
function showDocs(service) {
    const modal = document.getElementById('docModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    if (documentDB[service]) {
        modalTitle.textContent = documentDB[service].title;
        let html = '<ul>';
        documentDB[service].docs.forEach(doc => {
            html += `<li><i class="fas fa-check-circle" style="color: #ff6b6b; margin-right: 10px;"></i>${doc}</li>`;
        });
        html += '</ul>';
        modalBody.innerHTML = html;
    } else {
        modalTitle.textContent = 'Documents Required';
        modalBody.innerHTML = '<p>Please contact our office for specific document requirements.</p>';
    }
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    document.getElementById('docModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('docModal');
    if (event.target == modal) {
        closeModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Form Submission
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Show success message (you can replace with actual API call)
    alert('Thank you for contacting us! We will get back to you soon.');
    this.reset();
});

// Newsletter Form
document.querySelector('.newsletter-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    alert('Thank you for subscribing to our newsletter!');
    this.reset();
});

// Counter Animation for Stats
function animateCounter() {
    const stats = document.querySelectorAll('.stat-item h3');
    
    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.ceil(current) + '+';
                setTimeout(updateCounter, 30);
            } else {
                stat.textContent = target + '+';
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when hero section is in view
const heroSection = document.querySelector('.hero');
let animated = false;

window.addEventListener('scroll', function() {
    if (!animated && heroSection.getBoundingClientRect().top < window.innerHeight) {
        animateCounter();
        animated = true;
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Tooltip for scheme tags
document.querySelectorAll('.scheme-tag').forEach(tag => {
    tag.addEventListener('click', function() {
        const scheme = this.textContent;
        showDocs('health'); // Show general health docs for schemes
    });
});

// Phone number click to call
document.querySelectorAll('.contact-info i.fa-phone, .contact-card p').forEach(phone => {
    phone.addEventListener('click', function() {
        const number = this.textContent.replace(/\D/g, '');
        if (number) {
            window.location.href = `tel:+91${number}`;
        }
    });
});

// WhatsApp integration
document.querySelector('.social-links a[href="#"]').addEventListener('click', function(e) {
    e.preventDefault();
    window.open('https://wa.me/919130003502?text=Hello%20Samta%20Online%20Services,%20I%20need%20assistance%20with...', '_blank');
});
