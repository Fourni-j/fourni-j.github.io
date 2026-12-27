/* The landing page follows the scroll, forwards and backwards: the dial fills up,
   the route rises and goes into the phone. Nothing here holds the scroll back: the
   scenes are position: sticky, and this only draws where the page is.
   Without this script, or with reduced motion (no .fs-live), everything is finished. */
(function () {
    const root = document.documentElement;
    const clamp = (value) => Math.min(Math.max(value, 0), 1);
    const smooth = (value) => { const x = clamp(value); return x * x * (3 - 2 * x); };
    const mix = (from, to, share) => from + (to - from) * share;
    const span = (value, from, to) => clamp((value - from) / (to - from));
    const isLive = () => root.classList.contains('fs-live');

    /* What's pinned depends on the width: the whole row on a computer, only the picture on a phone. */
    const pinned = (elements) => elements.find((element) => getComputedStyle(element).position === 'sticky');
    /* Scroll position where a pinned element lets go. */
    const release = (pin) => {
        const box = pin.parentElement.getBoundingClientRect();
        return box.bottom + window.scrollY - pin.offsetHeight - parseFloat(getComputedStyle(pin).top);
    };

    /* Each scene says where it should be, from 0 to 1, and is drawn on its way there. */
    const scenes = [];
    let frame = 0, last = 0;
    function step(now) {
        const share = 1 - Math.exp(-Math.min(now - last, 60) / 70);
        last = now;
        let isMoving = false;
        scenes.forEach((scene) => { if (scene.advance(share)) isMoving = true; });
        frame = isMoving ? requestAnimationFrame(step) : 0;
    }
    function wake() {
        if (frame) return;
        last = performance.now() - 16;
        frame = requestAnimationFrame(step);
    }
    /* A scene with a single place that eases to where the scroll is. */
    function follow(target, draw) {
        let place = null;
        scenes.push({
            advance(share) {
                const goal = isLive() ? target() : 1;
                if (place === null) place = goal;
                if (goal === null) return false;
                const isThere = Math.abs(goal - place) < .0005;
                place = isThere ? goal : mix(place, goal, share);
                draw(place);
                return !isThere;
            }
        });
    }

    dial();
    relief();
    entrances();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    new MutationObserver(wake).observe(root, { attributeFilter: ['class'] });
    wake();

    /* A quarter of the year on arrival, then a week after the other, with the figure adding up. */
    function dial() {
        const dial = document.querySelector('[data-hero-dial]');
        if (!dial) return;
        const hero = dial.closest('.fs-hero');
        const lines = Array.from(dial.querySelectorAll('line'));
        const months = Array.from(dial.querySelectorAll('text'));
        const tiles = Array.from(hero.querySelectorAll('.fs-tile'));
        const name = dial.querySelector('.fs-dial-name');
        const number = dial.querySelector('.fs-dial-number');
        const note = dial.querySelector('.fs-dial-note');
        const noteText = note.textContent;
        const pins = [hero.querySelector('.fs-wrap'), hero.querySelector('.fs-dial-scene')];
        const start = .25, wave = 2.5;
        const shown = lines.map(() => 0);
        let metric, isFirst = true;

        const pick = (tile) => {
            const value = tile.querySelector('strong').firstChild.textContent;
            const rays = tile.dataset.rays.split(' ').map(Number);
            metric = {
                rays, value,
                sum: rays.reduce((sum, ray) => sum + ray, 0),
                total: Number(value.replace(/\D/g, '')),
                separator: (value.match(/\D/) || [''])[0]
            };
            number.lastElementChild.textContent = tile.querySelector('small').textContent.trim();
            number.classList.toggle('is-long', value.length > 6);
        };
        const write = (amount) => String(Math.round(amount)).replace(/\B(?=(\d{3})+$)/g, metric.separator);

        scenes.push({
            advance(share) {
                const pin = isLive() && pinned(pins);
                const place = pin ? mix(start, 1, clamp(window.scrollY / (release(pin) * .94))) : 1;
                let isMoving = false, done = 0;
                lines.forEach((line, index) => {
                    const ray = metric.rays[index];
                    const goal = ray * smooth((place * (lines.length + wave) - index) / wave);
                    const isThere = isFirst || Math.abs(goal - shown[index]) < .002;
                    shown[index] = isThere ? goal : mix(shown[index], goal, share);
                    if (!isThere) isMoving = true;
                    done += shown[index];
                    // Same as fitnessstats-dial.html: from 7 to 54 long, and a grey stub for nothing.
                    line.setAttribute('y2', (72 - 47 * shown[index]).toFixed(1));
                    line.classList.toggle('is-empty', shown[index] < .004);
                });
                const isDone = place === 1 && !isMoving;
                number.firstChild.textContent = isDone ? metric.value : write(Math.min(done / metric.sum, 1) * metric.total);
                note.textContent = isDone ? noteText : noteText.replace(/\d+/, (count) => Math.round(count * place));
                months.forEach((month, index) => month.classList.toggle('is-ahead', place * 12 < index + .2));
                if (isFirst) dial.classList.add('is-ready');
                isFirst = false;
                return isMoving;
            }
        });

        tiles.forEach((tile) => tile.addEventListener('click', () => {
            if (tile.getAttribute('aria-pressed') === 'true') return;
            tiles.forEach((other) => other.setAttribute('aria-pressed', String(other === tile)));
            hero.dataset.metric = dial.dataset.tint = tile.dataset.tint;
            name.textContent = tile.querySelector('span').textContent;
            pick(tile);
            wake();
        }));
        pick(tiles[0]);
    }

    /* The route of the capture, drawn the way the app does (WorkoutRelief.swift): flat, then standing up
       at its own altitudes, then in the phone, on the very pixels where the capture has it. */
    function relief() {
        const section = document.querySelector('.fs-section--workout');
        const scene = section && section.querySelector('.fs-relief-scene');
        if (!scene) return;
        const phone = scene.querySelector('.fs-phone');
        const others = section.querySelector('.fs-pair > .fs-phone');
        const copy = section.querySelector('.fs-copy');
        const video = phone.querySelector('video');
        const pins = [section.querySelector('.fs-split'), scene];
        const canvas = document.createElement('canvas');
        canvas.className = 'fs-relief-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        const context = canvas.getContext('2d');
        const cover = document.createElement('div');
        cover.className = 'fs-relief-cover';
        phone.append(cover);
        scene.append(canvas);

        // East, north and height, in thousandths: a made-up hike, from the app's own demo data.
        const flat = [910,406,310,882,414,367,859,413,421,858,384,470,854,363,512,861,358,544,861,335,567,854,307,580,844,279,585,845,254,582,847,230,574,862,204,564,877,179,554,892,154,546,906,128,542,910,101,543,901,73,550,892,45,562,886,16,579,885,-13,599,883,-42,619,882,-72,639,879,-101,656,876,-130,667,873,-159,672,869,-188,669,857,-215,660,841,-239,644,825,-264,623,819,-292,599,818,-322,576,823,-351,555,827,-380,539,822,-408,530,812,-435,531,801,-463,542,791,-490,563,780,-518,593,769,-545,632,748,-561,677,720,-569,725,691,-576,774,663,-583,820,635,-590,861,615,-603,896,619,-617,921,627,-645,937,635,-673,945,643,-701,944,629,-710,937,601,-702,925,573,-691,911,547,-678,897,521,-665,885,496,-655,877,474,-660,873,456,-683,874,430,-697,879,405,-712,887,379,-725,896,358,-730,904,332,-731,909,304,-727,908,274,-727,900,245,-727,883,217,-731,858,200,-754,823,182,-778,781,164,-801,732,146,-824,680,127,-847,627,99,-851,576,70,-852,530,41,-854,491,28,-875,462,24,-904,442,17,-933,433,1,-957,434,2,-983,444,-14,-998,460,-41,-987,480,-69,-976,502,-96,-967,522,-124,-957,539,-152,-947,550,-179,-937,555,-207,-927,552,-232,-914,543,-252,-892,528,-270,-869,509,-289,-847,488,-308,-824,467,-327,-802,449,-346,-779,434,-361,-761,425,-380,-739,422,-399,-717,424,-418,-694,432,-437,-672,443,-456,-650,455,-475,-627,466,-494,-605,473,-513,-583,475,-532,-560,469,-551,-538,453,-570,-515,428,-594,-503,394,-601,-477,352,-620,-455,303,-639,-433,251,-638,-411,197,-620,-389,146,-603,-365,99,-591,-338,60,-589,-309,29,-590,-280,9,-592,-250,0,-594,-221,1,-597,-192,10,-600,-163,26,-603,-133,47,-604,-104,70,-606,-75,92,-590,-59,112,-571,-60,128,-579,-36,139,-581,-7,145,-561,12,146,-564,39,144,-568,68,140,-577,95,137,-598,115,136,-620,135,140,-641,155,150,-655,174,168,-669,200,193,-654,224,225,-636,247,264,-622,273,306,-616,297,350,-634,320,392,-653,342,431,-667,366,464,-663,395,488,-670,423,502,-678,451,506,-685,480,500,-694,508,484,-701,535,461,-709,563,434,-718,591,404,-721,620,375,-702,641,349,-685,666,329,-669,690,317,-652,714,313,-632,736,317,-616,760,330,-605,786,350,-587,810,375,-567,823,403,-540,813,431,-512,804,457,-484,795,480,-458,788,498,-429,787,510,-400,785,517,-370,783,520,-341,782,521,-312,780,520,-284,777,521,-258,779,525,-228,777,535,-199,775,552,-170,774,577,-140,773,610,-111,773,651,-82,773,699,-52,771,750,-23,766,802,-12,741,854,4,716,900,23,694,940,36,672,971,55,659,991,74,651,1000,86,643,998,115,638,985,138,621,964,154,602,937,181,591,906,205,577,875,214,554,845,237,551,820,266,549,799,294,553,785,324,555,778,349,549,776,372,534,778,401,532,783,430,528,788,456,527,792,477,506,792,498,520,786,523,522,775,551,512,757,578,501,733,604,488,705,630,475,674,656,460,643,682,452,614,704,447,589,730,432,572,754,418,562,781,414,563,808,424,572,833,440,591,858,427,617,882,416,650,910,406,681];
        const points = [];
        for (let index = 0; index < flat.length; index += 3) points.push([flat[index] / 1000, flat[index + 1] / 1000, flat[index + 2] / 1000]);
        // Where the app's screen has it, in its own 402 points of width.
        const screen = { width: 402, x: 201, y: 266.2, scale: 169, angle: 1.222, tilt: .5, rise: .1417, base: .05 };

        const colours = Array.from({ length: 25 }, (_, step) => {
            const height = step / 24;
            const [from, to, share] = height < .5
                ? [[51, 115, 255], [30, 230, 240], height * 2]
                : [[30, 230, 240], [255, 255, 255], (height - .5) * 1.5];
            return from.map((value, index) => Math.round(mix(value, to[index], share))).join(' ');
        });
        const colour = (height, tint) => tint >= 1 ? colours[Math.round(height * 24)]
            : colours[Math.round(height * 24)].split(' ').map((value, index) => Math.round(mix([30, 230, 240][index], value, tint))).join(' ');

        let isVisible = false, hasPlayed = false;
        new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            if (!isVisible && !video.paused) video.pause();
            wake();
        }).observe(section);

        follow(() => {
            const pin = pinned(pins);
            if (!pin) return 1;
            const end = release(pin), top = parseFloat(getComputedStyle(pin).top);
            const start = pin.parentElement.getBoundingClientRect().top + window.scrollY - top - window.innerHeight * .45;
            return clamp((window.scrollY - start) / (end - start) * 1.04);
        }, (place) => {
            const isDone = place >= .97;
            const arrival = isDone ? 1 : smooth(span(place, .72, .86));
            phone.style.opacity = arrival;
            phone.style.transform = isDone ? '' : `translateY(${mix(9, 0, arrival)}%)`;
            cover.style.opacity = 1 - span(place, .86, .92);
            canvas.style.opacity = 1 - span(place, .92, .97);
            canvas.style.display = isDone ? 'none' : '';
            const second = smooth(span(place, .84, .97));
            others.style.opacity = getComputedStyle(scene).position === 'sticky' ? '' : second;
            if (!isDone && isVisible) paint(place);
            // The capture takes over, playing once.
            if (place >= .995 && isLive() && isVisible && !hasPlayed) {
                hasPlayed = true;
                video.play().catch(() => {});
            } else if (place < .9 && !video.paused) {
                video.pause();
                hasPlayed = false;
            }
            if (place > .3 && isLive() && isVisible) video.preload = 'auto';
        });

        function paint(place) {
            const pin = pinned(pins);
            if (!pin) return;
            const width = root.clientWidth, height = pin.offsetHeight;
            const from = scene.getBoundingClientRect(), box = pin.getBoundingClientRect();
            const left = -from.left, top = box.top - from.top;
            const density = Math.min(window.devicePixelRatio || 1, 2);
            if (canvas.width !== Math.round(width * density) || canvas.height !== Math.round(height * density)) {
                canvas.width = Math.round(width * density);
                canvas.height = Math.round(height * density);
            }
            Object.assign(canvas.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });
            context.setTransform(density, 0, 0, density, 0, 0);
            context.clearRect(0, 0, width, height);

            // Large, in the room next to the text; then in the phone. offsetLeft ignores the phone's own move.
            const side = pin === scene ? 0 : copy.getBoundingClientRect().right + 16;
            const header = parseFloat(getComputedStyle(pin).paddingTop);
            const large = Math.min((width - side) / 2 - 26, (height - header) / 2 - 30, 400);
            const unit = phone.clientWidth / screen.width;
            const drawn = smooth(span(place, 0, .4)) * .97 + span(place, 0, .4) * .03;
            const tip = smooth(span(place, .38, .62)), move = smooth(span(place, .64, .86));
            const view = {
                x: mix((side + width) / 2, phone.offsetLeft + phone.clientLeft + screen.x * unit - left, move),
                y: mix((header + height) / 2 + large * .2 * tip, phone.offsetTop + phone.clientTop + screen.y * unit - top, move),
                scale: mix(large, screen.scale * unit, move),
                angle: mix(mix(0, screen.angle + .5, tip), screen.angle, move),
                tilt: mix(1, screen.tilt, tip),
                rise: mix(.42 * tip, screen.rise, move),
                base: screen.base * tip
            };
            const cos = Math.cos(view.angle), sin = Math.sin(view.angle);
            const ground = points.map(([x, y]) => [view.x + (x * cos - y * sin) * view.scale, view.y - (x * sin + y * cos) * view.tilt * view.scale]);
            // It comes back 20 m above where it left, which only shows when it's this large: brought down until it moves.
            const heights = points.map(([, , rise], index) => mix(rise, points[0][2], (1 - move) * smooth((index - points.length + 22) / 21)));
            const peak = heights.map((rise, index) => [ground[index][0], ground[index][1] - (view.base + view.rise * rise) * view.scale]);
            const line = mix(5, 3.5 * unit, move);
            context.lineCap = context.lineJoin = 'round';

            if (tip === 0) { drawWay(peak, drawn, line); } else { drawWalls(ground, peak, heights, tip, line, density); }
            drawDot(peak[0], mix(9, 9 * unit, move), '#000');
            if (drawn < 1) drawDot(along(peak, drawn), 9, 'rgb(30 230 240)');

            // The ground, lit from below.
            context.save();
            context.globalCompositeOperation = 'destination-over';
            context.translate(view.x, view.y);
            context.scale(1, view.tilt);
            const reach = view.scale * 1.12, glow = context.createRadialGradient(0, 0, 0, 0, 0, reach);
            glow.addColorStop(0, `rgb(40 92 170 / ${.42 * (1 - move)})`);
            glow.addColorStop(1, 'rgb(40 92 170 / 0)');
            context.fillStyle = glow;
            context.fillRect(-reach, -reach, reach * 2, reach * 2);
            context.restore();
        }

        function along(way, share) {
            const place = share * (way.length - 1), index = Math.min(Math.floor(place), way.length - 2);
            return [0, 1].map((axis) => mix(way[index][axis], way[index + 1][axis], place - index));
        }

        function drawWay(way, share, line) {
            context.beginPath();
            way.slice(0, Math.floor(share * (way.length - 1)) + 1).forEach(([x, y]) => context.lineTo(x, y));
            context.lineTo(...along(way, share));
            context.strokeStyle = 'rgb(30 230 240 / .2)';
            context.lineWidth = line * 2.8;
            context.stroke();
            context.strokeStyle = 'rgb(30 230 240)';
            context.lineWidth = line;
            context.stroke();
        }

        /* From the back to the front, each wall in place of what's behind it. */
        function drawWalls(ground, peak, heights, tint, line, density) {
            const order = ground.map((_, index) => index).slice(1)
                .sort((a, b) => ground[a - 1][1] + ground[a][1] - ground[b - 1][1] - ground[b][1]);
            order.forEach((index) => {
                const [x1, y1] = ground[index - 1], [x2, y2] = ground[index];
                const [, top1] = peak[index - 1], [, top2] = peak[index];
                const height = heights[index];
                // On whole pixels, or the edges would show as stripes.
                const start = Math.floor(Math.min(x1, x2) * density) / density, end = Math.ceil(Math.max(x1, x2) * density) / density;
                const [near, far] = x1 < x2 ? [start, end] : [end, start];
                const facing = Math.abs(x2 - x1) / Math.max(Math.hypot(x2 - x1, y2 - y1), .01);
                const wall = colour(Math.min(height, .6), tint);
                context.beginPath();
                context.moveTo(near, y1); context.lineTo(near, top1);
                context.lineTo(far, top2); context.lineTo(far, y2);
                context.closePath();
                context.globalCompositeOperation = 'destination-out';
                context.fillStyle = '#000';
                context.fill();
                context.globalCompositeOperation = 'source-over';
                const shade = context.createLinearGradient(0, Math.min(top1, top2), 0, Math.max(y1, y2) + .01);
                shade.addColorStop(0, `rgb(${wall} / ${.3 + .2 * facing + .15 * height})`);
                shade.addColorStop(1, `rgb(${wall} / .06)`);
                context.fillStyle = shade;
                context.fill();
                context.beginPath();
                context.moveTo(x1, top1); context.lineTo(x2, top2);
                context.strokeStyle = `rgb(${colour(height, tint)})`;
                context.lineWidth = line;
                context.stroke();
            });
        }

        function drawDot([x, y], radius, middle) {
            context.beginPath(); context.arc(x, y, radius, 0, Math.PI * 2); context.fillStyle = '#fff'; context.fill();
            context.beginPath(); context.arc(x, y, radius * .56, 0, Math.PI * 2); context.fillStyle = middle; context.fill();
        }
    }

    /* The Recap's pages fan out, the images to post come up one after the other. */
    function entrances() {
        document.querySelectorAll('.fs-section--recap .fs-phones, .fs-section--share .fs-shares').forEach((row) => follow(
            () => clamp((window.innerHeight * .98 - row.getBoundingClientRect().top) / (window.innerHeight * .62)),
            (place) => row.style.setProperty('--in', smooth(place).toFixed(4))
        ));
    }
})();

/* On a phone the years are swiped: start on the latest, the one before on its left. */
document.querySelectorAll('.fs-years').forEach((years) => { years.scrollLeft = years.scrollWidth; });
