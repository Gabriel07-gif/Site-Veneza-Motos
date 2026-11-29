/* Marca <html> antes do primeiro paint para a animação de entrada premium
   (ver ".entrance" em styles.css). Carregado de forma síncrona e cedo no
   <head> para não haver flash de conteúdo visível antes de ocultá-lo.
   Se este arquivo não carregar por qualquer motivo, a classe nunca é
   adicionada e todo o conteúdo ".entrance" permanece visível (opacity:1),
   o site continua 100% utilizável. */
(function () {
    var root = document.documentElement;
    var introSeen = false;

    try {
        introSeen = sessionStorage.getItem('veneza_intro_seen') === '1';
    } catch (e) {
        // Se o armazenamento estiver bloqueado, a navegação continua utilizável.
    }

    root.classList.add(introSeen ? 'intro-seen' : 'has-js-anim');
})();
