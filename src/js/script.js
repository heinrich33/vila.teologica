document.addEventListener("DOMContentLoaded", () => {
    
    /* =====================================================
       TEMA (Light/Dark)
    ===================================================== */
    const themeToggle = document.getElementById("theme-toggle");
    const iconMoon = document.getElementById("icon-moon");
    const iconSun = document.getElementById("icon-sun");
  
    const savedTheme = localStorage.getItem("theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
  
    // Ajusta ícones iniciais
    if (savedTheme === "light") {
      if(iconSun) iconSun.style.display = "block";
      if(iconMoon) iconMoon.style.display = "none";
    }
  
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
    
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
    
        if (next === "light") {
          iconMoon.style.display = "none";
          iconSun.style.display = "block";
        } else {
          iconSun.style.display = "none";
          iconMoon.style.display = "block";
        }
      });
    }
  
    /* =====================================================
       MENU MOBILE (Correção de Navegação)
    ===================================================== */
    const navToggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("nav");
    const iconMenu = document.getElementById("icon-menu");
    const iconClose = document.getElementById("icon-close");
    // Seleciona todos os links dentro do menu
    const navLinks = document.querySelectorAll(".nav-list a");
  
    function toggleMenu() {
       if(!nav) return;
       nav.classList.toggle("open");
       const open = nav.classList.contains("open");
       
       if(iconMenu) iconMenu.style.display = open ? "none" : "block";
       if(iconClose) iconClose.style.display = open ? "block" : "none";
       
       // Bloqueia scroll do body quando menu está aberto (opcional, mas bom UX)
       document.body.style.overflow = open ? "hidden" : "";
    }

    if (navToggle) {
      navToggle.addEventListener("click", toggleMenu);
    }

    // FECHAR MENU AO CLICAR NO LINK (Correção solicitada)
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if(nav.classList.contains("open")) {
                toggleMenu();
            }
        });
    });
  
    /* =====================================================
       FOOTER — Ano automático
    ===================================================== */
    const yearSpan = document.getElementById("year");
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
  
    /* ============================
       PROFESSORES — CARROSSEL 3D
    =============================== */
    (function initProfessorsCarousel() {
      const container = document.getElementById("prof-image-container");
      const images = Array.from(document.querySelectorAll(".testimonial-image"));
  
      const nameEl = document.getElementById("prof-name");
      const roleEl = document.getElementById("prof-role");
      const bioEl = document.getElementById("prof-bio");
      const prevBtn = document.getElementById("prof-prev");
      const nextBtn = document.getElementById("prof-next");
      const saibaMais = document.getElementById("prof-saibamais");
  
      if (!container || images.length === 0) return;

      const listaNomes = [
        "Adriel Grando", "Arthur Souza", "Beatrice Oliveira", "Clara Oliveira", 
        "Daniel Câmara", "Davi Alves", "Ebert Richard", "Eric Vinícius", 
        "Fabricio Corrêa", "Gabriel Mota", "Johnny Sampaio", "Leandro Pereira", 
        "Leonardo Amaral", "Leonardo Rodrigues", "Luis Felipe (Pipe)", "Marcos Júnior", 
        "Mari Guzzoni", "Mariana Oliveira", "Mario Diniz", "Matheus Alves", 
        "Maurício Avoletta", "Renato Almeida", "Rivanda Castro", "Rodrigo Ruas", 
        "Ronaldo Martins", "Samuel Calixto", "Sheyla Bandeira", "Tiago Guedes"
      ];
  
      const professores = listaNomes.map(nome => ({
        name: nome,
        role: "Professor",
        bio: "Membro do corpo docente da Vila Teológica, dedicando-se ao ensino das Escrituras e à formação de líderes comunitários.",
        whatsapp: "https://wa.me/553197718576"
      }));
  
      let activeIndex = 0;
      let autoplay = setInterval(next, 4000); 
  
      function render() {
        images.forEach((img) => {
          const idx = Number(img.dataset.index);
          let offset = (idx - activeIndex);
          
          if (offset < -images.length / 2) offset += images.length;
          if (offset > images.length / 2) offset -= images.length;
  
          img.style.transition = "all 0.5s cubic-bezier(0.25, 1, 0.5, 1)";
  
          if (offset === 0) {
            img.style.zIndex = 50;
            img.style.opacity = "1";
            img.style.transform = "translateX(0) scale(1) rotateY(0deg)";
            img.style.filter = "brightness(100%)";
          } else if (Math.abs(offset) === 1) {
            img.style.zIndex = 40;
            img.style.opacity = "0.6";
            const tx = offset > 0 ? "50%" : "-50%"; 
            const rot = offset > 0 ? "-15deg" : "15deg";
            img.style.transform = `translateX(${tx}) scale(0.85) rotateY(${rot})`;
            img.style.filter = "brightness(60%)";
          } else {
            img.style.zIndex = 10;
            img.style.opacity = "0";
            img.style.transform = "translateX(0) scale(0.5)";
          }
        });
  
        const p = professores[activeIndex];
        if(p) {
            if(nameEl) nameEl.textContent = p.name;
            if(roleEl) roleEl.textContent = p.role;
            if(bioEl) {
                bioEl.style.opacity = 0;
                setTimeout(() => {
                    bioEl.textContent = p.bio;
                    bioEl.style.opacity = 1;
                }, 200);
            }
            if(saibaMais) saibaMais.href = p.whatsapp || "#";
        }
      }
  
      function next() {
        activeIndex = (activeIndex + 1) % images.length;
        render();
      }
  
      function prev() {
        activeIndex = (activeIndex - 1 + images.length) % images.length;
        render();
      }
  
      function resetAutoplay() {
        clearInterval(autoplay);
        autoplay = setInterval(next, 4000);
      }
      
      const sectionProf = document.getElementById("professores");
      if(sectionProf) {
          sectionProf.addEventListener("mouseenter", () => clearInterval(autoplay));
          sectionProf.addEventListener("mouseleave", () => resetAutoplay());
      }
  
      if(prevBtn) {
          prevBtn.addEventListener("click", () => {
            prev(); resetAutoplay();
          });
      }
  
      if(nextBtn) {
          nextBtn.addEventListener("click", () => {
            next(); resetAutoplay();
          });
      }
  
      window.addEventListener("resize", render);
      render();
    })();
});