// DOM Ready - Exécuté lorsque le DOM est complètement chargé
document.addEventListener('DOMContentLoaded', function() {
    // ========== VARIABLES GLOBALES ==========
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeMenuBtn = document.querySelector('.close-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
    const navbar = document.querySelector('.navbar');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const inquiryForm = document.getElementById('inquiryForm');
    const newsletterForm = document.querySelector('.newsletter-form');
    const currentYearElement = document.querySelector('#currentYear');
    
    // ========== MENU MOBILE ==========
    // Ouvrir le menu mobile
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Fermer le menu mobile
    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Fermer le menu mobile en cliquant sur un lien
    if (mobileNavLinks.length > 0) {
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }
    
    // ========== NAVBAR SCROLL EFFECT ==========
    window.addEventListener('scroll', function() {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
    
    // ========== FILTRAGE DU PORTFOLIO ==========
    if (filterButtons.length > 0 && portfolioItems.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Supprimer la classe active de tous les boutons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Ajouter la classe active au bouton cliqué
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Filtrer les éléments du portfolio
                portfolioItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        // Afficher l'élément avec animation
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 100);
                    } else {
                        // Masquer l'élément avec animation
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
    
    // ========== FORMULAIRE DE CONTACT ==========
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Empêcher l'envoi du formulaire
            
            // Obtenir les données du formulaire
            const nameInput = this.querySelector('input[type="text"]');
            const emailInput = this.querySelector('input[type="email"]');
            const phoneInput = this.querySelector('input[type="tel"]');
            const projectType = this.querySelector('select');
            const messageInput = this.querySelector('textarea');
            
            const name = nameInput ? nameInput.value : '';
            
            // Validation basique
            if (!name) {
                alert('Veuillez entrer votre nom.');
                return;
            }
            
            if (!emailInput || !emailInput.value) {
                alert('Veuillez entrer votre adresse email.');
                return;
            }
            
            // Simuler l'envoi du formulaire
            console.log('=== DEMANDE DE CONTACT ===');
            console.log('Nom:', name);
            console.log('Email:', emailInput ? emailInput.value : '');
            console.log('Téléphone:', phoneInput ? phoneInput.value : '');
            console.log('Type de projet:', projectType ? projectType.value : '');
            console.log('Message:', messageInput ? messageInput.value : '');
            console.log('==========================');
            
            // Message de confirmation
            alert(`Merci ${name} ! Votre demande a été soumise. Nous vous contacterons dans les 24 heures.`);
            
            // Réinitialiser le formulaire
            this.reset();
            
            // Réinitialiser la sélection du type de projet
            if (projectType) {
                projectType.selectedIndex = 0;
            }
        });
    }
    
    // ========== NEWSLETTER ==========
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Empêcher l'envoi du formulaire
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput ? emailInput.value : '';
            
            // Validation
            if (!email) {
                alert('Veuillez entrer votre adresse email.');
                return;
            }
            
            // Validation simple de l'email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Veuillez entrer une adresse email valide.');
                return;
            }
            
            // Simuler l'envoi de la newsletter
            console.log('=== INSCRIPTION NEWSLETTER ===');
            console.log('Email:', email);
            console.log('Date:', new Date().toLocaleString());
            console.log('==============================');
            
            // Message de confirmation
            alert(`Merci de vous être abonné avec ${email} ! Vous recevrez bientôt nos conseils design.`);
            
            // Réinitialiser le champ
            emailInput.value = '';
        });
    }
    
    // ========== SCROLL LISSE POUR LES LIENS D'ANCRAGE ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignorer si c'est juste "#" ou un lien vide
            if (href === '#' || !href) return;
            
            e.preventDefault();
            
            const targetElement = document.querySelector(href);
            if (targetElement && navbar) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                // Scroll lisse vers la cible
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========== METTRE À JOUR L'ANNÉE DANS LE FOOTER ==========
    if (currentYearElement) {
        const currentYear = new Date().getFullYear();
        currentYearElement.textContent = currentYear;
    }
    
    // ========== INITIALISATION DU FILTRE PORTFOLIO ==========
    if (filterButtons.length > 0) {
        const defaultFilterBtn = document.querySelector('.filter-btn.active');
        if (defaultFilterBtn) {
            // Déclencher le clic sur le filtre actif par défaut
            setTimeout(() => {
                defaultFilterBtn.click();
            }, 100);
        }
    }
    
    // ========== SURBRILLANCE DES LIENS DE NAVIGATION ==========
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a, .mobile-nav a');
    
    function highlightNavLink() {
        if (sections.length === 0 || navLinks.length === 0 || !navbar) return;
        
        let current = '';
        const navbarHeight = navbar.offsetHeight;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Vérifier si la section est dans la vue
            if (window.scrollY >= (sectionTop - navbarHeight - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        // Mettre à jour les liens de navigation
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);
    
    // ========== ANIMATION AU DÉFILEMENT ==========
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .portfolio-item, .luxury-item, .about-content > div');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initialiser les animations
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .luxury-item, .about-content > div');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Écouter le défilement pour les animations
    window.addEventListener('scroll', animateOnScroll);
    
    // Déclencher les animations au chargement initial
    setTimeout(() => {
        animateOnScroll();
    }, 300);
    
    // ========== GALERIE LUXE - LIGHTBOX (Fonctionnalité avancée) ==========
    const luxuryImages = document.querySelectorAll('.luxury-image');
    
    if (luxuryImages.length > 0) {
        // Créer la lightbox
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img class="lightbox-img" src="" alt="">
                <div class="lightbox-caption"></div>
                <div class="lightbox-nav">
                    <button class="lightbox-prev">❮</button>
                    <button class="lightbox-next">❯</button>
                </div>
            </div>
        `;
        document.body.appendChild(lightbox);
        
        // Variables pour la lightbox
        const lightboxImg = lightbox.querySelector('.lightbox-img');
        const lightboxCaption = lightbox.querySelector('.lightbox-caption');
        const lightboxClose = lightbox.querySelector('.lightbox-close');
        const lightboxPrev = lightbox.querySelector('.lightbox-prev');
        const lightboxNext = lightbox.querySelector('.lightbox-next');
        let currentImageIndex = 0;
        const luxuryItemsArray = Array.from(document.querySelectorAll('.luxury-item'));
        
        // Ouvrir la lightbox
        luxuryImages.forEach((image, index) => {
            image.style.cursor = 'pointer';
            image.addEventListener('click', () => {
                openLightbox(index);
            });
        });
        
        // Ouvrir la lightbox à un index spécifique
        function openLightbox(index) {
            currentImageIndex = index;
            updateLightbox();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        
        // Mettre à jour le contenu de la lightbox
        function updateLightbox() {
            const currentItem = luxuryItemsArray[currentImageIndex];
            if (currentItem) {
                const imageDiv = currentItem.querySelector('.luxury-image');
                const title = currentItem.querySelector('h4').textContent;
                const description = currentItem.querySelector('p').textContent;
                const price = currentItem.querySelector('.luxury-price').textContent;
                
                // Récupérer l'URL de l'image de fond
                const backgroundImage = window.getComputedStyle(imageDiv).backgroundImage;
                const imageUrl = backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/i, '$1');
                
                lightboxImg.src = imageUrl;
                lightboxCaption.innerHTML = `<h3>${title}</h3><p>${description}</p><p class="lightbox-price">${price}</p>`;
            }
        }
        
        // Fermer la lightbox
        lightboxClose.addEventListener('click', () => {
            closeLightbox();
        });
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Navigation dans la lightbox
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateLightbox(-1);
        });
        
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateLightbox(1);
        });
        
        // Navigation avec les touches du clavier
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                navigateLightbox(-1);
            } else if (e.key === 'ArrowRight') {
                navigateLightbox(1);
            }
        });
        
        // Fonctions helper pour la lightbox
        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
        
        function navigateLightbox(direction) {
            currentImageIndex += direction;
            
            // Boucler les images
            if (currentImageIndex < 0) {
                currentImageIndex = luxuryItemsArray.length - 1;
            } else if (currentImageIndex >= luxuryItemsArray.length) {
                currentImageIndex = 0;
            }
            
            updateLightbox();
        }
        
        // Ajouter des styles pour la lightbox
        const lightboxStyles = document.createElement('style');
        lightboxStyles.textContent = `
            .lightbox {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.3s ease, visibility 0.3s ease;
            }
            
            .lightbox.active {
                opacity: 1;
                visibility: visible;
            }
            
            .lightbox-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
                background-color: white;
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            }
            
            .lightbox-img {
                max-width: 100%;
                max-height: 70vh;
                display: block;
                margin: 0 auto;
            }
            
            .lightbox-caption {
                padding: 20px;
                background-color: white;
                text-align: center;
            }
            
            .lightbox-caption h3 {
                margin-bottom: 10px;
                color: #2C2C2C;
            }
            
            .lightbox-caption p {
                margin-bottom: 10px;
                color: #666;
            }
            
            .lightbox-price {
                font-weight: bold;
                color: #8B7355;
                font-size: 1.1rem;
            }
            
            .lightbox-close {
                position: absolute;
                top: 15px;
                right: 20px;
                font-size: 30px;
                color: white;
                cursor: pointer;
                background-color: rgba(0, 0, 0, 0.5);
                width: 40px;
                height: 40px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background-color 0.3s ease;
                z-index: 10;
            }
            
            .lightbox-close:hover {
                background-color: rgba(0, 0, 0, 0.8);
            }
            
            .lightbox-nav {
                position: absolute;
                top: 50%;
                width: 100%;
                display: flex;
                justify-content: space-between;
                transform: translateY(-50%);
                padding: 0 20px;
            }
            
            .lightbox-prev,
            .lightbox-next {
                background-color: rgba(0, 0, 0, 0.5);
                color: white;
                border: none;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                font-size: 20px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background-color 0.3s ease;
            }
            
            .lightbox-prev:hover,
            .lightbox-next:hover {
                background-color: rgba(0, 0, 0, 0.8);
            }
            
            @media (max-width: 768px) {
                .lightbox-content {
                    max-width: 95%;
                    max-height: 95%;
                }
                
                .lightbox-nav {
                    padding: 0 10px;
                }
                
                .lightbox-prev,
                .lightbox-next {
                    width: 40px;
                    height: 40px;
                    font-size: 16px;
                }
            }
        `;
        document.head.appendChild(lightboxStyles);
    }
    
    // ========== COMPTEUR STATISTIQUES ANIMÉ ==========
    const statNumbers = document.querySelectorAll('.stat h3');
    
    if (statNumbers.length > 0) {
        function animateCounter(element, target) {
            let current = 0;
            const increment = target / 100; // Animer en 100 étapes
            const duration = 1500; // 1.5 secondes
            const stepTime = duration / 100;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    element.textContent = target + (element.textContent.includes('+') ? '+' : '');
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
                }
            }, stepTime);
        }
        
        // Observer pour déclencher l'animation quand la section est visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(stat => {
                        const target = parseInt(stat.textContent);
                        if (!isNaN(target)) {
                            animateCounter(stat, target);
                        }
                    });
                    observer.disconnect(); // Ne déclencher qu'une fois
                }
            });
        }, { threshold: 0.5 });
        
        const heroStats = document.querySelector('.hero-stats');
        if (heroStats) {
            observer.observe(heroStats);
        }
    }
    
    // ========== VALIDATION EN TEMPS RÉEL DES FORMULAIRES ==========
    function setupRealTimeValidation(form) {
        if (!form) return;
        
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Validation sur la perte de focus
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            // Validation en temps réel pour les emails
            if (input.type === 'email') {
                input.addEventListener('input', function() {
                    validateEmail(this);
                });
            }
        });
        
        // Fonction de validation générique
        function validateField(field) {
            const value = field.value.trim();
            
            if (field.hasAttribute('required') && !value) {
                showError(field, 'Ce champ est obligatoire.');
                return false;
            }
            
            // Effacer les erreurs précédentes
            hideError(field);
            return true;
        }
        
        // Fonction de validation d'email
        function validateEmail(field) {
            const value = field.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (value && !emailRegex.test(value)) {
                showError(field, 'Veuillez entrer une adresse email valide.');
                return false;
            }
            
            hideError(field);
            return true;
        }
        
        // Afficher une erreur
        function showError(field, message) {
            // Effacer les erreurs précédentes
            hideError(field);
            
            // Créer l'élément d'erreur
            const error = document.createElement('div');
            error.className = 'error-message';
            error.textContent = message;
            error.style.color = '#e74c3c';
            error.style.fontSize = '0.85rem';
            error.style.marginTop = '5px';
            
            // Insérer après le champ
            field.parentNode.appendChild(error);
            
            // Ajouter une classe d'erreur au champ
            field.style.borderColor = '#e74c3c';
        }
        
        // Cacher une erreur
        function hideError(field) {
            // Supprimer les messages d'erreur existants
            const existingError = field.parentNode.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }
            
            // Réinitialiser la bordure
            field.style.borderColor = '';
        }
    }
    
    // Appliquer la validation en temps réel aux formulaires
    if (inquiryForm) {
        setupRealTimeValidation(inquiryForm);
    }
    
    if (newsletterForm) {
        setupRealTimeValidation(newsletterForm);
    }
    
    // ========== LOGS DE DÉBOGAGE ==========
    console.log('Elifya Interiors - Script chargé avec succès');
    console.log('Fonctionnalités activées:');
    console.log('- Menu mobile responsive');
    console.log('- Filtrage du portfolio');
    console.log('- Lightbox pour les images de luxe');
    console.log('- Validation des formulaires');
    console.log('- Animations au défilement');
    console.log('- Compteurs animés');
    
    // ========== FONCTION POUR AJOUTER UNE DATE DE DERNIÈRE MISE À JOUR ==========
    function addLastUpdateDate() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        const formattedDate = now.toLocaleDateString('fr-FR', options);
        
        console.log(`Page visitée le: ${formattedDate}`);
        
        // Optionnel: ajouter dans le footer
        const footerBottom = document.querySelector('.footer-bottom p');
        if (footerBottom) {
            const updateText = document.createElement('span');
            updateText.style.display = 'block';
            updateText.style.marginTop = '10px';
            updateText.style.fontSize = '0.8rem';
            updateText.style.opacity = '0.7';
            updateText.textContent = `Dernière visite: ${formattedDate}`;
            footerBottom.appendChild(updateText);
        }
    }
    
    // Appeler la fonction (optionnel)
    // addLastUpdateDate();
});