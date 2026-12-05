// ==========================================
// 1. TELA INICIAL E CONTROLE DE MÚSICA
// ==========================================
const introScreen = document.getElementById('intro-screen');
const mainContent = document.getElementById('main-content');
const btnEnter = document.getElementById('btn-enter');
const bgMusic = document.getElementById('bg-music');
const btnMusicToggle = document.getElementById('btn-music-toggle');

btnEnter.addEventListener('click', () => {
    bgMusic.volume = 0.6;
    bgMusic.play().catch(err => console.log("Erro ao tocar áudio:", err));

    introScreen.style.opacity = '0';
    setTimeout(() => {
        introScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
    }, 600);
});

btnMusicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        btnMusicToggle.textContent = '🔊 Música tocando';
    } else {
        bgMusic.pause();
        btnMusicToggle.textContent = '🔇 Música pausada';
    }
});

// ==========================================
// 2. SLIDER DE FOTOS AUTOMÁTICO
// ==========================================
const track = document.getElementById('slider-track');
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('slider-dots');
const prevBtn = document.getElementById('prev-slide');
const nextBtn = document.getElementById('next-slide');

let currentIndex = 0;
let slideInterval;

slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentIndex].classList.add('active');
}

function goToSlide(index) {
    currentIndex = index;
    updateSlider();
    resetInterval();
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
}

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetInterval();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetInterval();
});

function startInterval() {
    slideInterval = setInterval(nextSlide, 4000);
}

function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
}

startInterval();

// ==========================================
// 3. CARTINHAS E MODAL
// ==========================================
const letterCards = document.querySelectorAll('.letter-card');
const modal = document.getElementById('letter-modal');
const closeModal = document.getElementById('close-modal');
const modalPhotoWrapper = document.querySelector('.modal-photo-wrapper');
const modalImg = document.getElementById('modal-img');
const modalSender = document.getElementById('modal-sender');
const modalMessage = document.getElementById('modal-message');

letterCards.forEach((card) => {
    card.addEventListener('click', () => {
        const sender = card.dataset.remetente || card.querySelector('h3').textContent;
        const foto = card.dataset.foto;
        const mensagem = card.dataset.mensagem || '';
        const posicao = card.dataset.posicao || '0px 0px';

        modalSender.textContent = sender;
        modalMessage.textContent = mensagem;
        modalImg.style.objectPosition = posicao;

        if (foto && foto.trim() !== '') {
            modalPhotoWrapper.classList.remove('hidden');
            modalImg.src = foto;
            modalImg.alt = `Foto de ${sender}`;
        } else {
            modalPhotoWrapper.classList.add('hidden');
            modalImg.removeAttribute('src');
        }

        modal.classList.remove('hidden');
    });
});

closeModal.addEventListener('click', () => modal.classList.add('hidden'));

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
    }
});

// ==========================================
// 4. SORTEADOR DE MOTIVOS
// ==========================================
const motivos = [
    "Por ser carismática.",
    "Engraçada.",
    "Inteligente.",
    "Carinhosa.",
    "Ela eh cunt.",
    "Alegre.",
    "Sua cara quando fica brava.",
    "Por tirar as risadas mais sinceras.",
    "Seu sorriso.",
    "Seu jeito de amar a cristo.",
    "Por fazer suas piadas bestas.",
    "Pelo  seu jeito acolhedora.",
    "Quando tenta ficar brava mas não consegue.",
    "Por ser uma fofucha.",
    "Uma boa amiga.",
    "O abraço dela eh reconfortante.",
    "Ela sabe sabe escuta.",
    "Ela sabe soltar o verba."
];

const reasonText = document.getElementById('reason-text');
const btnNewReason = document.getElementById('btn-new-reason');
let ultimoIndice = -1;

btnNewReason.addEventListener('click', () => {
    let novoIndice;

    // Garante que não repita o mesmo motivo duas vezes seguidas
    do {
        novoIndice = Math.floor(Math.random() * motivos.length);
    } while (novoIndice === ultimoIndice && motivos.length > 1);

    ultimoIndice = novoIndice;

    // Efeito rápido de transição no texto
    reasonText.style.opacity = '0';
    reasonText.style.transform = 'translateY(4px)';

    setTimeout(() => {
        reasonText.textContent = `"${motivos[novoIndice]}"`;
        reasonText.style.opacity = '1';
        reasonText.style.transform = 'translateY(0)';
    }, 180);
});