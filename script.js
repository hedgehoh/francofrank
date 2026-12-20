/* Menu de navigation */
const links = document.querySelectorAll('.sidebar a[data-item]');
const pages = document.querySelectorAll('.page');

links.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        const key = link.dataset.item;
        const target = document.getElementById(key);
        if (!target) return;

        links.forEach((l) => l.classList.remove('active'));
        pages.forEach((p) => p.classList.remove('active'));
        link.classList.add('active');
        target.classList.add('active');
    });
});

/* Lightbox avec navigation */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const prevBtn = lightbox.querySelector('.lightbox-prev');
const nextBtn = lightbox.querySelector('.lightbox-next');

let currentImages = [];
let currentIndex = 0;

function showImage(index) {
    // Boucle : après la dernière image, on revient à la première
    currentIndex = (index + currentImages.length) % currentImages.length;
    const img = currentImages[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
}

// Clic sur une image : on ouvre la lightbox avec les images de la même page
document.querySelectorAll('.content-panel img').forEach((img) => {
    img.addEventListener('click', () => {
        const section = img.closest('.page');
        currentImages = Array.from(section.querySelectorAll('img'));
        showImage(currentImages.indexOf(img));
        lightbox.classList.toggle('single', currentImages.length < 2);
        lightbox.classList.add('open');
    });
});

// Flèches à l'écran
prevBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    showImage(currentIndex - 1);
});

nextBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    showImage(currentIndex + 1);
});

// Clic sur le fond ou l'image : on ferme (pas sur les flèches)
lightbox.addEventListener('click', (event) => {
    if (event.target.closest('button')) return;
    lightbox.classList.remove('open');
});

// Clavier : Échap pour fermer, flèches pour naviguer
document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('open')) return;

    if (event.key === 'Escape') lightbox.classList.remove('open');
    if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (event.key === 'ArrowRight') showImage(currentIndex + 1);
});

/* Boutons de langue pour le texte de Margerie */
document.querySelectorAll('.bilingual').forEach((block) => {
    const buttons = block.querySelectorAll('.lang-switch a');

    buttons.forEach((button) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            const choice = button.dataset.lang;

            block.classList.remove('show-en', 'show-fr');
            if (choice === 'en') block.classList.add('show-en');
            if (choice === 'fr') block.classList.add('show-fr');

            buttons.forEach((b) => b.classList.remove('active'));
            button.classList.add('active');
        });
    });
});

links.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        const key = link.dataset.item;
        const target = document.getElementById(key);
        if (!target) return;

        links.forEach((l) => l.classList.remove('active'));
        pages.forEach((p) => p.classList.remove('active'));
        link.classList.add('active');
        target.classList.add('active');

        // AJOUT : sur mobile, on descend jusqu'au contenu
        if (window.matchMedia('(max-width: 800px)').matches) {
            document.getElementById('content-panel').scrollIntoView({ behavior: 'smooth' });
        }
    });
});