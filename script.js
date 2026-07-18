// Pop-up Modal Controls
const modal = document.getElementById('orderModal');
const pizzaSelect = document.getElementById('pizzaSelect');

function openOrderModal(pizzaName) {
    pizzaSelect.value = pizzaName;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; 
}

function closeOrderModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; 
}

window.onclick = function(event) {
    if (event.target === modal) {
        closeOrderModal();
    }
}

// SAFE & ROBUST SCROLL REVEAL (Checks if IntersectionObserver is supported)
document.addEventListener("DOMContentLoaded", function() {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            threshold: 0.1, // Trigger when 10% of the element is visible
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    observer.unobserve(entry.target); // Stop observing once revealed
                }
            });
        }, observerOptions);

        revealElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback: If browser is old, reveal everything instantly so screen is never blank!
        revealElements.forEach(element => {
            element.classList.add('reveal-active');
        });
    }
});

// Smooth Scroll with Slow Motion Effect
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetElement = document.querySelector(this.getAttribute('href'));
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Handle Order Form Submission
function handleOrderSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('userName').value;
    const selectedPizza = pizzaSelect.value;
    
    alert(`Grazie, ${name}! Your hot ${selectedPizza} from HA Pizza is on its way! 🚀🔥`);
    closeOrderModal();
    document.getElementById('orderForm').reset();
}