/* ============================================
   CONECTA 60+ - Landing Page Script
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // MENU MOBILE TOGGLE
    // ============================================
    const menuToggle = document.querySelector('.navbar-toggle');
    const navMenu = document.querySelector('.navbar-menu');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            // Atualiza o ícone do botão
            const icon = menuToggle.querySelector('span');
            if (navMenu.classList.contains('active')) {
                icon.textContent = '✕';
            } else {
                icon.textContent = '☰';
            }
        });

        // Fecha menu ao clicar em um link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const icon = menuToggle.querySelector('span');
                icon.textContent = '☰';
            });
        });
    }

    // ============================================
    // MODAL - "QUERO PARTICIPAR"
    // ============================================
    const modal = document.getElementById('participarModal');
    const participarBtns = document.querySelectorAll('[data-modal="participar"]');
    const closeBtn = document.querySelector('.modal-close');

    if (participarBtns.length > 0) {
        participarBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                openModal(modal);
                // Foca no primeiro campo do formulário para acessibilidade
                const firstInput = modal.querySelector('input[type="text"]');
                if (firstInput) {
                    setTimeout(() => firstInput.focus(), 100);
                }
            });
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            closeModal(modal);
        });
    }

    // Fecha modal ao clicar fora dele
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal(modal);
            }
        });

        // Fecha modal com tecla ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                closeModal(modal);
            }
        });
    }

    // ============================================
    // FORMULÁRIOS - VALIDAÇÃO E SUBMIT
    // ============================================
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmit(this);
        });
    });

    // ============================================
    // SMOOTH SCROLL
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // ============================================
    // LAZY LOADING - IMAGENS
    // ============================================
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // ============================================
    // ANIMAÇÕES AO SCROLL
    // ============================================
    if ('IntersectionObserver' in window) {
        const elementsToAnimate = document.querySelectorAll('.benefit-card, .feature-item, .testimonial-card, .stat-item');
        
        const elementObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    elementObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elementsToAnimate.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            elementObserver.observe(element);
        });
    }

    // ============================================
    // CONTADOR ANIMADO
    // ============================================
    function animateCounter(element, target, duration = 2000) {
        let current = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + '+';
            }
        }, 16);
    }

    if ('IntersectionObserver' in window) {
        const statNumbers = document.querySelectorAll('.stat-number');
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const number = parseInt(entry.target.textContent);
                    if (!isNaN(number)) {
                        animateCounter(entry.target, number);
                    }
                    counterObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        statNumbers.forEach(stat => counterObserver.observe(stat));
    }

    // ============================================
    // VALIDAÇÃO DE FORMULÁRIO
    // ============================================
    const formInputs = document.querySelectorAll('input[type="email"], input[type="tel"]');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });

    // ============================================
    // INDICADOR DE SCROLL
    // ============================================
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.pointerEvents = 'none';
            } else {
                scrollIndicator.style.opacity = '1';
                scrollIndicator.style.pointerEvents = 'auto';
            }
        });
    }
});

/* ============================================
   FUNÇÕES AUXILIARES
   ============================================ */

function openModal(modal) {
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        // Para acessibilidade
        modal.setAttribute('aria-hidden', 'false');
    }
}

function closeModal(modal) {
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        modal.setAttribute('aria-hidden', 'true');
    }
}

function handleFormSubmit(form) {
    // Validação básica
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });

    if (!isValid) {
        showMessage(form, 'Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }

    // Simula envio do formulário
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;

    // Simula envio (em produção, seria um fetch real)
    setTimeout(() => {
        showMessage(form, 'Obrigado! Seus dados foram recebidos. Entraremos em contato em breve.', 'success');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;

        // Fecha modal se for o formulário de participação
        const modal = document.getElementById('participarModal');
        if (modal && form.closest('.modal-content')) {
            setTimeout(() => {
                closeModal(modal);
            }, 2000);
        }
    }, 1500);
}

function validateField(field) {
    const value = field.value.trim();

    // Validação obrigatória
    if (field.hasAttribute('required') && !value) {
        setFieldError(field, 'Este campo é obrigatório');
        return false;
    }

    // Validação de email
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            setFieldError(field, 'Digite um email válido');
            return false;
        }
    }

    // Validação de telefone
    if (field.type === 'tel' && value) {
        const phoneRegex = /^\(\d{2}\)\s?\d{4,5}-\d{4}$/;
        if (!phoneRegex.test(value)) {
            setFieldError(field, 'Digite um telefone válido (11) 9xxxx-xxxx');
            return false;
        }
    }

    // Validação de data
    if (field.type === 'date' && value) {
        const birthDate = new Date(value);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        
        if (age < 60) {
            setFieldError(field, 'O Conecta 60+ é para pessoas com 60 anos ou mais');
            return false;
        }
    }

    // Se passou em todas validações
    clearFieldError(field);
    return true;
}

function setFieldError(field, message) {
    field.classList.add('error');
    
    let errorEl = field.nextElementSibling;
    if (!errorEl || !errorEl.classList.contains('error-message')) {
        errorEl = document.createElement('small');
        errorEl.className = 'error-message';
        field.parentNode.insertBefore(errorEl, field.nextSibling);
    }
    errorEl.textContent = message;
}

function clearFieldError(field) {
    field.classList.remove('error');
    const errorEl = field.nextElementSibling;
    if (errorEl && errorEl.classList.contains('error-message')) {
        errorEl.remove();
    }
}

function showMessage(form, message, type = 'info') {
    // Remove mensagem anterior se existir
    const existingMessage = form.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const messageEl = document.createElement('div');
    messageEl.className = `form-message form-message-${type}`;
    messageEl.textContent = message;
    messageEl.setAttribute('role', 'alert');
    
    form.insertBefore(messageEl, form.firstChild);

    // Auto remove após 5 segundos
    setTimeout(() => {
        if (messageEl.parentNode) {
            messageEl.remove();
        }
    }, 5000);
}

/* ============================================
   MASCARA DE ENTRADA (OPCIONAL)
   ============================================ */

function maskPhone(input) {
    input.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length <= 2) {
            value = value;
        } else if (value.length <= 6) {
            value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
        } else if (value.length <= 10) {
            value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
        } else {
            value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
        }
        
        e.target.value = value;
    });
}

// Aplicar máscara para campos de telefone
document.querySelectorAll('input[type="tel"]').forEach(input => {
    maskPhone(input);
});

/* ============================================
   SCROLL SUAVE PARA TOPO
   ============================================ */

function createScrollToTopButton() {
    const button = document.createElement('button');
    button.className = 'scroll-to-top';
    button.textContent = '↑';
    button.setAttribute('aria-label', 'Voltar ao topo');
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary-dark);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.5rem;
        cursor: pointer;
        display: none;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(26, 90, 159, 0.3);
    `;

    document.body.appendChild(button);

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            button.style.display = 'flex';
            button.style.alignItems = 'center';
            button.style.justifyContent = 'center';
        } else {
            button.style.display = 'none';
        }
    });

    button.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    button.addEventListener('mouseover', function() {
        this.style.transform = 'scale(1.1)';
    });

    button.addEventListener('mouseout', function() {
        this.style.transform = 'scale(1)';
    });
}

// Cria botão de scroll to top quando o página carregar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createScrollToTopButton);
} else {
    createScrollToTopButton();
}

/* ============================================
   ANALYTICS E TRACKING (OPCIONAL)
   ============================================ */

function trackEvent(eventName, eventData = {}) {
    console.log(`Event: ${eventName}`, eventData);
    // Aqui você poderia integrar com Google Analytics, Mixpanel, etc.
}

// Rastrear cliques em CTAs
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('click', function() {
        trackEvent('button_click', {
            text: this.textContent,
            class: this.className
        });
    });
});
