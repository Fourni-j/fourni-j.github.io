/* The landing page's dial: lights up ray by ray once, like the app when it opens,
   then shows the metric whose tile is pressed. Without this script it's complete and still. */
(function () {
    const dial = document.querySelector('[data-hero-dial]');
    if (!dial) return;
    const hero = dial.closest('.fs-hero');
    const lines = Array.from(dial.querySelectorAll('line'));
    const tiles = Array.from(hero.querySelectorAll('.fs-tile'));
    const name = dial.querySelector('.fs-dial-name');
    const number = dial.querySelector('.fs-dial-number');
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    // Same as fitnessstats-dial.html: from 7 to 54 long, and a grey stub for nothing.
    const length = (ray) => 7 + 47 * ray;
    const draw = (line, value) => line.setAttribute('y2', (79 - value).toFixed(1));

    function lightUp(rays) {
        cancelAnimationFrame(frame);
        lines.forEach((line, index) => {
            const isEmpty = !rays[index];
            if (isEmpty) { line.setAttribute('stroke', '#fff'); line.setAttribute('stroke-opacity', '.2'); }
            else { line.removeAttribute('stroke-opacity'); }
        });
        if (isStill) { lines.forEach((line, index) => draw(line, length(rays[index]))); return; }
        const start = performance.now();
        (function step(now) {
            const time = now - start;
            lines.forEach((line, index) => {
                const progress = Math.min(Math.max((time - index * 14) / 320, 0), 1);
                draw(line, length(rays[index]) * (1 - Math.pow(1 - progress, 3)));
            });
            if (time < lines.length * 14 + 320) frame = requestAnimationFrame(step);
        })(start);
    }

    const raysOf = (tile) => tile.dataset.rays.split(' ').map(Number);

    tiles.forEach((tile) => tile.addEventListener('click', () => {
        if (tile.getAttribute('aria-pressed') === 'true') return;
        tiles.forEach((other) => other.setAttribute('aria-pressed', String(other === tile)));
        hero.dataset.metric = dial.dataset.tint = tile.dataset.tint;
        name.textContent = tile.querySelector('span').textContent;
        number.innerHTML = tile.querySelector('strong').innerHTML;
        number.classList.toggle('is-long', number.textContent.length > 8);
        lightUp(raysOf(tile));
    }));

    lightUp(raysOf(tiles[0]));
})();

/* On a phone the years are swiped: start on the latest, the one before on its left. */
document.querySelectorAll('.fs-years').forEach((years) => { years.scrollLeft = years.scrollWidth; });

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
    video.after(button);
    button.addEventListener('click', () => {
        if (video.paused) video.play(); else video.pause();
    });
    video.addEventListener('play', refresh);
    video.addEventListener('pause', refresh);
    video.addEventListener('ended', () => { video.load(); refresh(); });
    refresh();
});
