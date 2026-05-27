const elementos = document.querySelectorAll('.animar');

window.addEventListener('scroll', () => {
    elementos.forEach(el => {
        const topo = el.getBoundingClientRect().top;
        if(topo < window.innerHeight - 100){
            el.classList.add('mostrar');
        }
    });
});