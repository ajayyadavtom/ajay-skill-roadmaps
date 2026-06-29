document.addEventListener("DOMContentLoaded", () => {
    
    /* =========================================
       1. Mouse Glow Effect for Roadmap Cards
       ========================================= */
    const cards = document.querySelectorAll(".roadmap-card");
    
    cards.forEach(card => {
        card.addEventListener("mousemove", e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Updates the CSS variables used in style.css for the glow position
            card.style.setProperty("--x", `${x}px`);
            card.style.setProperty("--y", `${y}px`);
        });
    });

    /* =========================================
       2. Scroll Reveal Animations
       ========================================= */
    // Select all main sections to animate in when scrolling
    const sections = document.querySelectorAll("section");
    
    // Add the base 'reveal' class to all sections dynamically
    sections.forEach(sec => sec.classList.add("reveal"));

    const observerOptions = {
        threshold: 0.15, // Triggers when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            // Add 'active' class to trigger CSS fade-in
            entry.target.classList.add("active");
            
            // If the stats section becomes visible, trigger the number counter
            if (entry.target.classList.contains("stats") && !entry.target.classList.contains("counted")) {
                animateStats();
                entry.target.classList.add("counted"); // Prevent re-animating
            }
            
            // Stop observing once revealed
            observer.unobserve(entry.target);
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    /* =========================================
       3. Animated Number Counters
       ========================================= */
    function animateStats() {
        const statCards = document.querySelectorAll(".stat-card h2");
        
        statCards.forEach(stat => {
            const originalText = stat.innerText;
            const targetValue = parseInt(originalText.replace(/\D/g, ""));
            
            // Skip non-numeric values like the infinity symbol
            if (isNaN(targetValue)) return;
            
            const hasPlus = originalText.includes("+");
            const hasPercent = originalText.includes("%");
            
            let current = 0;
            // Adjust speed by changing the divisor (higher = slower)
            const increment = Math.ceil(targetValue / 40); 
            
            stat.innerText = "0";
            
            const timer = setInterval(() => {
                current += increment;
                
                if (current >= targetValue) {
                    stat.innerText = originalText; // Set back to exact original string
                    clearInterval(timer);
                } else {
                    stat.innerText = current + (hasPlus ? "+" : "") + (hasPercent ? "%" : "");
                }
            }, 40);
        });
    }
});
