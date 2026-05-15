// JavaScript Document

/*

TemplateMo 597 Neural Glass

https://templatemo.com/tm-597-neural-glass

*/

// Mobile menu functionality
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

mobileMenuToggle.addEventListener("click", () => {
  mobileMenuToggle.classList.toggle("active");
  mobileNav.classList.toggle("active");
});

// Close mobile menu when clicking on links
document.querySelectorAll(".mobile-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuToggle.classList.remove("active");
    mobileNav.classList.remove("active");
  });
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!mobileMenuToggle.contains(e.target) && !mobileNav.contains(e.target)) {
    mobileMenuToggle.classList.remove("active");
    mobileNav.classList.remove("active");
  }
});

// Enhanced smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");

    // Skip if href is just "#"
    if (targetId === "#") return;

    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Enhanced header functionality
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  const scrolled = window.pageYOffset;

  if (scrolled > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Active menu item highlighting
function updateActiveMenuItem() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a, .mobile-nav a");

  let currentSection = "";
  const scrollPos = window.pageYOffset + 100;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveMenuItem);
window.addEventListener("load", updateActiveMenuItem);

// Parallax effect for geometric shapes
window.addEventListener("scroll", () => {
  const shapes = document.querySelectorAll(".shape");
  const scrolled = window.pageYOffset;

  shapes.forEach((shape, index) => {
    const speed = (index + 1) * 0.3;
    shape.style.transform = `translateY(${scrolled * speed}px) rotate(${
      scrolled * 0.1
    }deg)`;
  });
});

// Neural lines pulse effect
const neuralLines = document.querySelectorAll(".neural-line");
setInterval(() => {
  neuralLines.forEach((line, index) => {
    setTimeout(() => {
      line.style.opacity = "1";
      line.style.transform = "scaleX(1.2)";
      setTimeout(() => {
        line.style.opacity = "0.2";
        line.style.transform = "scaleX(0.5)";
      }, 200);
    }, index * 300);
  });
}, 2000);

// Enhanced particle generation
function createQuantumParticle() {
  const particle = document.createElement("div");
  particle.style.position = "fixed";
  particle.style.width = Math.random() * 4 + 1 + "px";
  particle.style.height = particle.style.width;
  particle.style.background = ["#00ffff", "#ff0080", "#8000ff"][
    Math.floor(Math.random() * 3)
  ];
  particle.style.borderRadius = "50%";
  particle.style.left = Math.random() * 100 + "%";
  particle.style.top = "100vh";
  particle.style.pointerEvents = "none";
  particle.style.zIndex = "-1";
  particle.style.boxShadow = `0 0 10px ${particle.style.background}`;

  document.body.appendChild(particle);

  const duration = Math.random() * 3000 + 2000;
  const drift = (Math.random() - 0.5) * 200;

  particle.animate(
    [
      { transform: "translateY(0px) translateX(0px)", opacity: 0 },
      { transform: `translateY(-100vh) translateX(${drift}px)`, opacity: 1 },
    ],
    {
      duration: duration,
      easing: "ease-out",
    }
  ).onfinish = () => particle.remove();
}

// Contact form submission with EmailJS
document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const submitBtn = this.querySelector(".submit-btn");
    const formMessage = document.getElementById("form-message");

    // Save original button text
    const originalText = submitBtn.innerHTML;

    // Show loading state
    submitBtn.innerHTML = "SENDING...";
    submitBtn.style.background = "linear-gradient(45deg, #8000ff, #00ffff)";
    submitBtn.disabled = true;

    // Hide any previous messages
    formMessage.style.display = "none";

    // Send email using EmailJS
    emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this).then(
      function () {
        // Success
        submitBtn.innerHTML = "MESSAGE SENT! ✓";
        submitBtn.style.background = "linear-gradient(45deg, #00ff00, #00ffff)";

        formMessage.textContent =
          "Thank you! Your message has been sent successfully.";
        formMessage.style.backgroundColor = "rgba(0, 255, 0, 0.1)";
        formMessage.style.color = "#00ff00";
        formMessage.style.display = "block";

        // Reset form
        document.getElementById("contact-form").reset();

        // Reset button after 3 seconds
        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.style.background =
            "linear-gradient(45deg, #00ffff, #ff0080)";
          submitBtn.disabled = false;
          formMessage.style.display = "none";
        }, 3000);
      },
      function (error) {
        // Error
        submitBtn.innerHTML = "FAILED TO SEND";
        submitBtn.style.background = "linear-gradient(45deg, #ff0000, #ff0080)";

        formMessage.textContent =
          "Sorry, there was an error sending your message. Please try again.";
        formMessage.style.backgroundColor = "rgba(255, 0, 0, 0.1)";
        formMessage.style.color = "#ff0000";
        formMessage.style.display = "block";

        console.error("EmailJS Error:", error);

        // Reset button after 3 seconds
        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.style.background =
            "linear-gradient(45deg, #00ffff, #ff0080)";
          submitBtn.disabled = false;
        }, 3000);
      }
    );
  });

// Add CSS for form message
const style = document.createElement("style");
style.textContent = `
    .form-message {
        padding: 12px 20px;
        border-radius: 8px;
        font-size: 14px;
        text-align: center;
        margin-top: 20px;
        animation: fadeIn 0.5s ease;
        border: 1px solid;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// Generate quantum particles
setInterval(createQuantumParticle, 1500);

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe timeline items and hexagons
document.querySelectorAll(".timeline-content, .hexagon").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(50px)";
  el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
  observer.observe(el);
});

// Form submission effect
document.querySelector(".submit-btn").addEventListener("click", function (e) {
  e.preventDefault();
  this.innerHTML = "TRANSMITTING...";
  this.style.background = "linear-gradient(45deg, #8000ff, #00ffff)";

  setTimeout(() => {
    this.innerHTML = "TRANSMISSION COMPLETE";
    this.style.background = "linear-gradient(45deg, #00ff00, #00ffff)";

    setTimeout(() => {
      this.innerHTML = "TRANSMIT TO MATRIX";
      this.style.background = "linear-gradient(45deg, #00ffff, #ff0080)";
    }, 2000);
  }, 1500);
});
