// ============================================================
//  SLIDER DO PORTFÓLIO
// ============================================================

const btnNext = document.querySelector('.next');
const btnBack = document.querySelector('.back');
const container = document.querySelector('.container');
const list = document.querySelector('.container .list');
const thumb = document.querySelector('.container .thumb');

let isAnimating = false;

btnNext.addEventListener('click', () => moveItemsOnClick('next'));
btnBack.addEventListener('click', () => moveItemsOnClick('back'));

function moveItemsOnClick(type) {
    if (isAnimating) return;

    const listItems = Array.from(document.querySelectorAll('.list .list-item'));
    const thumbItems = Array.from(document.querySelectorAll('.thumb .thumb-item'));

    if (!listItems.length || !thumbItems.length) return;

    isAnimating = true;

    if (type === 'next') {
        list.appendChild(listItems[0]);
        thumb.appendChild(thumbItems[0]);
        container.classList.add('next');
    } else {
        list.prepend(listItems[listItems.length - 1]);
        thumb.prepend(thumbItems[thumbItems.length - 1]);
        container.classList.add('back');
    }

    window.setTimeout(() => {
        container.classList.remove('next');
        container.classList.remove('back');
        isAnimating = false;
        // Atualiza a visibilidade dos slides após a animação
        atualizarVisibilidadeSlides();
    }, 500);
}

// ============================================================
//  CONTROLE DE VISIBILIDADE DOS SLIDES "EM CONSTRUÇÃO"
//  (As thumbs NÃO são afetadas)
// ============================================================

function atualizarVisibilidadeSlides() {
    // Pega o slide que está ativo (o último da lista)
    const listItems = document.querySelectorAll('.list .list-item');
    const activeSlide = listItems[listItems.length - 1];

    // Verifica se o slide ativo é o Volmanday
    const isVolmandayActive = activeSlide && activeSlide.dataset.slide === 'volmanday';

    // Controla APENAS os slides "Em construção" (as thumbs não são afetadas)
    document.querySelectorAll('.list .list-item[data-slide="construcao"]').forEach(item => {
        if (isVolmandayActive) {
            item.style.display = 'none';
        } else {
            item.style.display = 'flex';
        }
    });
}

// ============================================================
//  FUNÇÃO DO PROJETO VOLMANDAY
// ============================================================

function openVolmanday() {
    window.open('volmanday-demo.html', '_self');
}

// ============================================================
//  SCROLL SUAVE PARA ÂNCORAS
// ============================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ============================================================
//  INICIALIZAR - EXECUTAR AO CARREGAR A PÁGINA
// ============================================================

document.addEventListener('DOMContentLoaded', function () {
    atualizarVisibilidadeSlides();
});