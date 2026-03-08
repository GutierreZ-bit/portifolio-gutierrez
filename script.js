document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. LOGO HOME BUTTON (SCROLL TO TOP) ---
    const logoBtn = document.getElementById("logoBtn");
    logoBtn?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // --- 2. MENU MOBILE INTELIGENTE ---
    const menuBtn = document.getElementById("menuBtn");
    const menu = document.getElementById("menu");
    const menuLinks = document.querySelectorAll("#menu a");

    const toggleMenu = () => menu.classList.toggle("ativo");

    menuBtn?.addEventListener("click", (e) => {
        // only toggle if we're in the mobile breakpoint
        if (window.innerWidth <= 768) {
            e.stopPropagation(); // Impede o clique de propagar para o 'window'
            toggleMenu();
        }
    });

    // Fecha o menu ao clicar em qualquer link
    menuLinks.forEach(link => link.addEventListener("click", () => menu.classList.remove("ativo")));

    // Fecha o menu se clicar em qualquer lugar fora dele
    window.addEventListener("click", () => menu.classList.remove("ativo"));

    // se o usuário redimensionar para desktop, garante que o menu móvel esteja fechado
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            menu.classList.remove("ativo");
        }
    });


    // --- 3. WHATSAPP (Centralizado e Flexível) ---
    const CONFIG_WA = {
        numero: "5511976905426", // Removi o hífen para evitar erros de API
        mensagem: "Olá! Gostaria de solicitar um orçamento."
    };

    const abrirWhatsApp = () => {
        const url = `https://wa.me/${CONFIG_WA.numero}?text=${encodeURIComponent(CONFIG_WA.mensagem)}`;
        window.open(url, "_blank", "noopener,noreferrer");
    };

    // Seleciona todos os botões que devem abrir o zap (adicione a classe .btn-whatsapp no HTML)
    const botoesWhats = document.querySelectorAll(".btn-whatsapp, #whatsappBtn, #whatsappBtn2, #whatsappBtn3");
    botoesWhats.forEach(btn => btn.addEventListener("click", abrirWhatsApp));


    // --- 4. GALERIA DINÂMICA COM FILTROS E CATEGORIAS ---
    const portfolio = [
        {file: "img1.jpg", title: "Fachada Premium - Loja Centro", desc: "Fachada comercial em vidro adesivado com logos em alto relevo", category: "fachada"},
        {file: "img2.jpg", title: "Envelopamento Veicular Total", desc: "Wrap completo em veículo – Comunicação móvel de alta qualidade", category: "envelopamento"},
        {file: "img3.jpg", title: "Letreiro Luminoso LED", desc: "Letras em LED com estrutura em aço inox – Acabamento premium", category: "placas"}
    ];

    const galeriaContainer = document.getElementById("galeria");
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lbImg = lightbox?.querySelector('img');
    const lbClose = document.getElementById('lightboxClose');
    const lbTitle = document.getElementById('lightboxTitle');
    const lbDesc = document.getElementById('lightboxDesc');
    const lbCategory = document.getElementById('lightboxCategory');
    let currentFilter = 'todos';

    const renderGaleria = (filter = 'todos') => {
        galeriaContainer.innerHTML = '';
        const fragment = document.createDocumentFragment();
        const filtered = filter === 'todos' ? portfolio : portfolio.filter(item => item.category === filter);

        filtered.forEach(item => {
            const fig = document.createElement('figure');
            fig.setAttribute('data-category', item.category);

            const imgElement = document.createElement("img");
            imgElement.src = `imagens/${item.file}`;
            imgElement.alt = item.title;
            imgElement.loading = "lazy";
            imgElement.onerror = () => fig.style.display = 'none';

            const cap = document.createElement('figcaption');
            cap.innerHTML = `
                <div class="portfolio-item-title">${item.title}</div>
                <div class="portfolio-item-desc">${item.desc}</div>
                <span class="portfolio-category">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</span>
            `;

            fig.appendChild(imgElement);
            fig.appendChild(cap);
            fragment.appendChild(fig);

            // clique abre lightbox
            fig.addEventListener('click', () => {
                if (lbImg && lightbox) {
                    lbImg.src = imgElement.src;
                    lbImg.alt = imgElement.alt;
                    lbTitle.textContent = item.title;
                    lbDesc.textContent = item.desc;
                    lbCategory.textContent = item.category.charAt(0).toUpperCase() + item.category.slice(1);
                    lightbox.setAttribute('aria-hidden','false');
                }
            });
        });

        galeriaContainer.appendChild(fragment);
    };

    // inicializar galeria
    renderGaleria();

    // filtros de categoria
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderGaleria(currentFilter);
        });
    });

    // lightbox controladores
    lbClose?.addEventListener('click', () => {
        lightbox?.setAttribute('aria-hidden','true');
    });

    lightbox?.addEventListener('click', e => {
        if (e.target === lightbox) {
            lightbox.setAttribute('aria-hidden','true');
        }
    });

    // tecla ESC fecha lightbox
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && lightbox?.getAttribute('aria-hidden') === 'false') {
            lightbox.setAttribute('aria-hidden','true');
        }
    });

    // --- 5. BÔNUS: EFEITO DE REVELAÇÃO AO ROLAR (Scroll Reveal) ---
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    document.querySelectorAll(".card, .section h2, .galeria img").forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s ease-out";
        observer.observe(el);
    });

    // highlight nav link based on current section in viewport
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('#menu a');

    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            const id = entry.target.id;
            const link = document.querySelector(`#menu a[href="#${id}"]`);
            if (entry.isIntersecting) {
                navItems.forEach(i => i.classList.remove('active'));
                link?.classList.add('active');
            }
        });
    }, { threshold: 0.6 });

    sections.forEach(sec => sectionObserver.observe(sec));

    // add class to header on scroll for stronger background
    const headerEl = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) headerEl?.classList.add('scrolled');
        else headerEl?.classList.remove('scrolled');
    });

    // --- 6. MODAL CHAT FALE CONOSCO ---
    const faleConoscoBtn = document.getElementById('faleConoscoBtn');
    const chatModal = document.getElementById('chatModal');
    const chatClose = document.getElementById('chatClose');
    const btnEmail = document.getElementById('btnEmail');
    const btnWhatsApp = document.getElementById('btnWhatsApp');

    // Abrir modal
    faleConoscoBtn?.addEventListener('click', () => {
        chatModal?.setAttribute('aria-hidden', 'false');
    });

    // Fechar modal
    chatClose?.addEventListener('click', () => {
        chatModal?.setAttribute('aria-hidden', 'true');
    });

    // Fechar modal clicando fora
    chatModal?.addEventListener('click', (e) => {
        if (e.target === chatModal) {
            chatModal.setAttribute('aria-hidden', 'true');
        }
    });

    // ESC fecha modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && chatModal?.getAttribute('aria-hidden') === 'false') {
            chatModal.setAttribute('aria-hidden', 'true');
        }
    });

    // Botão Email
    btnEmail?.addEventListener('click', () => {
        const subject = encodeURIComponent('Contato - Solicitação de Orçamento');
        const body = encodeURIComponent('Olá!\n\nGostaria de solicitar um orçamento para serviços de comunicação visual.\n\nAtenciosamente,');
        window.location.href = `mailto:ronaldo@gutierrezcomunicacao.com.br?subject=${subject}&body=${body}`;
        chatModal?.setAttribute('aria-hidden', 'true');
    });

    // Botão WhatsApp
    btnWhatsApp?.addEventListener('click', () => {
        abrirWhatsApp();
        chatModal?.setAttribute('aria-hidden', 'true');
    });
});