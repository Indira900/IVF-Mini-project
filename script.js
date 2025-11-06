// IVF Journey Tracker - JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // FAQ Accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('i');

            // Toggle answer visibility
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
                icon.style.transform = 'rotate(0deg)';
            } else {
                answer.style.display = 'block';
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });

    // Password confirmation validation for registration
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            if (password !== confirmPassword) {
                e.preventDefault();
                alert('Passwords do not match. Please try again.');
                return false;
            }
        });
    }

    // Password confirmation validation for profile update
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            const newPassword = document.getElementById('new-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            if (newPassword && newPassword !== confirmPassword) {
                e.preventDefault();
                alert('New passwords do not match. Please try again.');
                return false;
            }
        });
    }

    // AI Prediction form handling
    const predictionForm = document.getElementById('prediction-form');
    if (predictionForm) {
        predictionForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const age = parseInt(document.getElementById('age').value);
            const cycles = parseInt(document.getElementById('cycles').value);
            const hormone = parseFloat(document.getElementById('hormone').value);
            const bmi = parseFloat(document.getElementById('bmi').value);

            // Simple prediction algorithm (for demo purposes)
            let successRate = 75; // Base success rate

            // Age factor
            if (age < 30) successRate += 10;
            else if (age > 40) successRate -= 15;
            else if (age > 35) successRate -= 5;

            // Previous cycles factor
            if (cycles === 0) successRate += 5;
            else if (cycles > 3) successRate -= 10;

            // Hormone levels factor
            if (hormone < 10) successRate += 5;
            else if (hormone > 15) successRate -= 10;

            // BMI factor
            if (bmi >= 18.5 && bmi <= 24.9) successRate += 5;
            else if (bmi < 18.5 || bmi > 30) successRate -= 5;

            // Ensure rate is between 10% and 95%
            successRate = Math.max(10, Math.min(95, successRate));

            // Display results
            document.getElementById('success-rate').textContent = Math.round(successRate) + '%';

            let recommendations = '';
            if (successRate > 70) {
                recommendations = 'Excellent prognosis! Continue with current treatment plan and maintain healthy lifestyle.';
            } else if (successRate > 50) {
                recommendations = 'Good prognosis. Consider lifestyle optimizations and discuss additional protocols with your doctor.';
            } else {
                recommendations = 'Consider consulting with a fertility specialist for additional testing and treatment options.';
            }

            document.getElementById('recommendations').textContent = recommendations;

            // Show results
            const resultDiv = document.getElementById('prediction-result');
            resultDiv.classList.add('show');

            // Scroll to results
            resultDiv.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add fade-in animation to cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe all cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        observer.observe(card);
    });

    // Mobile menu toggle (if needed in future)
    // This can be expanded if we add a mobile hamburger menu

    console.log('IVF Journey Tracker loaded successfully!');
});
