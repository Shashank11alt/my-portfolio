// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Real-time contact form functionality
document.addEventListener('DOMContentLoaded', function() {
    // Update current time
    function updateCurrentTime() {
        const now = new Date();
        const options = { 
            timeZone: 'Asia/Kolkata', // Indian timezone
            hour12: true, 
            hour: 'numeric', 
            minute: 'numeric',
            second: 'numeric'
        };
        const timeString = now.toLocaleTimeString('en-IN', options);
        document.getElementById('currentTime').textContent = timeString;
        
        // Update response time based on current hour
        const hour = now.getHours();
        let responseTime = '1-2 hours';
        if (hour >= 22 || hour < 8) {
            responseTime = 'Tomorrow morning';
        } else if (hour >= 18) {
            responseTime = 'Tomorrow';
        }
        document.getElementById('responseTime').textContent = responseTime;
    }
    
    updateCurrentTime();
    setInterval(updateCurrentTime, 1000);
    
    // Form elements
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const submitBtn = document.getElementById('submitBtn');
    const sendStatus = document.getElementById('sendStatus');
    const statusMessage = document.getElementById('statusMessage');
    const progressBar = document.getElementById('progressBar');
    const progressFill = document.querySelector('.progress-fill');
    
    // Character counters
    const nameCharCount = document.getElementById('nameCharCount');
    const subjectCharCount = document.getElementById('subjectCharCount');
    const messageCharCount = document.getElementById('messageCharCount');
    const emailValidation = document.getElementById('emailValidation');
    const messagePreview = document.getElementById('previewText');
    
    // Real-time character counting
    function updateCharCount(element, counter, max) {
        const count = element.value.length;
        counter.textContent = `${count}/${max}`;
        
        // Change color if approaching limit
        if (count > max * 0.8) {
            counter.style.color = '#ef4444';
        } else if (count > max * 0.5) {
            counter.style.color = '#f59e0b';
        } else {
            counter.style.color = 'var(--gray-color)';
        }
    }
    
    // Real-time email validation
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Real-time message preview
    function updateMessagePreview() {
        const name = nameInput.value || 'Your Name';
        const subject = subjectInput.value || 'Your Subject';
        const message = messageInput.value || 'Your message will appear here...';
        
        messagePreview.textContent = `From: ${name}\nSubject: ${subject}\n\n${message}`;
    }
    
    // Event listeners for real-time updates
    nameInput.addEventListener('input', () => {
        updateCharCount(nameInput, nameCharCount, 50);
        updateMessagePreview();
        nameInput.classList.add('real-time-input');
        setTimeout(() => nameInput.classList.remove('real-time-input'), 500);
    });
    
    emailInput.addEventListener('input', () => {
        const isValid = validateEmail(emailInput.value);
        if (emailInput.value === '') {
            emailValidation.textContent = 'Valid email required';
            emailValidation.style.color = 'var(--gray-color)';
        } else if (isValid) {
            emailValidation.textContent = '✓ Valid email';
            emailValidation.style.color = '#10b981';
        } else {
            emailValidation.textContent = '✗ Invalid email format';
            emailValidation.style.color = '#ef4444';
        }
        emailInput.classList.add('real-time-input');
        setTimeout(() => emailInput.classList.remove('real-time-input'), 500);
    });
    
    subjectInput.addEventListener('input', () => {
        updateCharCount(subjectInput, subjectCharCount, 100);
        updateMessagePreview();
        subjectInput.classList.add('real-time-input');
        setTimeout(() => subjectInput.classList.remove('real-time-input'), 500);
    });
    
    messageInput.addEventListener('input', () => {
        updateCharCount(messageInput, messageCharCount, 1000);
        updateMessagePreview();
        messageInput.classList.add('real-time-input');
        setTimeout(() => messageInput.classList.remove('real-time-input'), 500);
    });
    
    // Initialize character counts
    updateCharCount(nameInput, nameCharCount, 50);
    updateCharCount(subjectInput, subjectCharCount, 100);
    updateCharCount(messageInput, messageCharCount, 1000);
    updateMessagePreview();
    
    // Form submission with EmailJS integration
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validate form
        if (!nameInput.value.trim() || !emailInput.value.trim() || 
            !subjectInput.value.trim() || !messageInput.value.trim()) {
            showStatus('Please fill in all fields', 'error');
            return;
        }
        
        if (!validateEmail(emailInput.value)) {
            showStatus('Please enter a valid email address', 'error');
            return;
        }
        
        // Show sending status
        showStatus('Sending your message...', 'sending');
        progressFill.style.width = '30%';
        
        // Simulate sending process
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        // Using EmailJS for email sending (You need to set this up)
        try {
            // Update progress
            setTimeout(() => { progressFill.style.width = '60%'; }, 500);
            setTimeout(() => { progressFill.style.width = '90%'; }, 1000);
            
            // For demo purposes, we'll simulate sending
            // In production, you would use EmailJS or your own backend
            
            // EmailJS configuration (You need to sign up at https://www.emailjs.com/)
            // Uncomment and configure this section with your EmailJS credentials
            
            /*
            emailjs.init("YOUR_PUBLIC_KEY");
            
            const templateParams = {
                from_name: nameInput.value,
                from_email: emailInput.value,
                subject: subjectInput.value,
                message: messageInput.value,
                to_email: "shashank@example.com",
                reply_to: emailInput.value
            };
            
            const response = await emailjs.send(
                "YOUR_SERVICE_ID",
                "YOUR_TEMPLATE_ID",
                templateParams
            );
            */
            
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            progressFill.style.width = '100%';
            
            // Show success message
            showStatus('Message sent successfully! I\'ll get back to you soon.', 'success');
            
            // Reset form
            setTimeout(() => {
                contactForm.reset();
                updateCharCount(nameInput, nameCharCount, 50);
                updateCharCount(subjectInput, subjectCharCount, 100);
                updateCharCount(messageInput, messageCharCount, 1000);
                emailValidation.textContent = 'Valid email required';
                emailValidation.style.color = 'var(--gray-color)';
                updateMessagePreview();
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                
                // Hide status after 5 seconds
                setTimeout(() => {
                    sendStatus.style.display = 'none';
                }, 5000);
            }, 2000);
            
        } catch (error) {
            // Show error message
            showStatus('Failed to send message. Please try again or contact me directly via email.', 'error');
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            
            console.error('Error sending message:', error);
        }
    });
    
    // Function to show status messages
    function showStatus(message, type) {
        sendStatus.style.display = 'block';
        statusMessage.textContent = message;
        statusMessage.className = 'status-message';
        
        switch(type) {
            case 'success':
                statusMessage.classList.add('status-success');
                break;
            case 'error':
                statusMessage.classList.add('status-error');
                break;
            case 'sending':
                statusMessage.classList.add('status-sending');
                break;
        }
    }
    
    // Add active class to navbar on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});