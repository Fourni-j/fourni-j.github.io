/* The header floats as a pill once the page has moved. */
const header = document.querySelector('.fs-header');
const refreshHeader = () => header.classList.toggle('modern-header-scrolled', window.scrollY > 20);
header.classList.add('is-following');
window.addEventListener('scroll', refreshHeader, { passive: true });
refreshHeader();

/* The captures that play: one button over the image, back to the image at the
   end. Without JavaScript, the browser's own controls stay. */
document.querySelectorAll('.fs-phone video').forEach((video) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'fs-play';
    const refresh = () => {
        button.setAttribute('aria-label', video.paused ? video.dataset.play : video.dataset.pause);
        button.classList.toggle('is-playing', !video.paused);
    };
    video.controls = false;
    // Safari shows what's behind the video between its poster and its first frame.
    video.parentElement.style.background = `url("${video.poster}") center / cover no-repeat #000`;
    video.after(button);
    button.addEventListener('click', () => {
        if (video.paused) video.play(); else video.pause();
    });
    video.addEventListener('play', refresh);
    video.addEventListener('pause', refresh);
    video.addEventListener('ended', () => { video.load(); refresh(); });
    refresh();
});
