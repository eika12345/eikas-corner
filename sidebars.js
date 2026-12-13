(function () {
    var left = document.querySelector('.sidebar-left');
    var right = document.querySelector('.sidebar-right');
    if (!left || !right) return;

    function bounceText(el) {
        var text = el.textContent;
        el.setAttribute('aria-label', text);
        el.textContent = '';
        Array.from(text).forEach(function (ch, i) {
            var s = document.createElement('span');
            s.className = 'bounce-letter';
            s.setAttribute('aria-hidden', 'true');
            s.style.animationDelay = (i * 0.08) + 's';
            s.textContent = ch;
            el.appendChild(s);
        });
    }

    var song = document.createElement('div');
    song.className = 'song-box';
    song.innerHTML = `
        <p class="song-label">My favourite song rn 🎵</p>
        <p class="song-title">Wilma's Rainbow</p>
        <p class="song-artist">Helmet</p>
        <a href="songlog.html" class="song-log">!!music corner!!</a>
    `;

    var manga = document.createElement('div');
    manga.className = 'manga-box';
    manga.innerHTML = `
        <p class="manga-label">Manga reading(s)</p>
        <p class="manga-title">Hellsing</p>
        <p class="manga-author">Kouta Hirano</p>
        <a href="manga.html" class="manga-log">!!manga corner!!</a>
    `;

    left.appendChild(song);
    right.appendChild(manga);

    bounceText(song.querySelector('.song-log'));
    bounceText(manga.querySelector('.manga-log'));
})();

// keep the desktop sidebars just below the logo
(function () {
    var logo = document.querySelector('.logo');
    var sidebars = document.querySelectorAll('.sidebar');
    var desktop = window.matchMedia('(min-width: 751px)');
    if (!logo || !sidebars.length) return;

    function update() {
        var footer = document.querySelector('.footer') || document.querySelector('site-footer');
        var top = '', bottom = '';
        if (desktop.matches) {
            top = Math.max(0, logo.getBoundingClientRect().bottom + 1) + 'px';
            if (footer) {
                bottom = Math.max(0, window.innerHeight - footer.getBoundingClientRect().top) + 'px';
            }
        }
        sidebars.forEach(function (s) {
            s.style.top = top;
            s.style.bottom = bottom;
        });
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
})();
// christmas lights
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var colours = [
        '255, 70, 70',   // red
        '70, 220, 120',  // green
        '255, 215, 70',  // yellow
        '80, 160, 255'   // blue
    ];
    var minDelay = 2000;   // ms
    var maxDelay = 5000;   // ms

    var els = document.querySelectorAll('.vertical-separator');
    if (!els.length) return;

    function shuffle(a) {
        a = a.slice();
        for (var i = a.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
    }

    var lines = Array.prototype.map.call(els, function (el) {
        return { el: el, bulbs: shuffle(colours) };x
    });

    function paint(line, slot) {
        line.el.style.setProperty('--bulb-c' + (slot + 1), line.bulbs[slot]);
    }

    function countAll(colour) {
        var n = 0;
        lines.forEach(function (l) {
            l.bulbs.forEach(function (c) { if (c === colour) n++; });
        });
        return n;
    }

    function pick(line, slot) {
        var current = line.bulbs[slot];
        var prev = line.bulbs[(slot + 3) % 4];
        var next = line.bulbs[(slot + 1) % 4];

        var options = colours.filter(function (c) {
            return c !== current && c !== prev && c !== next;
        });
        if (!options.length) {
            options = colours.filter(function (c) { return c !== current; });
        }

        var least = Math.min.apply(null, options.map(countAll));
        options = options.filter(function (c) { return countAll(c) === least; });
        return options[Math.floor(Math.random() * options.length)];
    }

    function cycle(line, slot) {
        line.bulbs[slot] = pick(line, slot);
        paint(line, slot);
        setTimeout(function () { cycle(line, slot); },
            minDelay + Math.random() * (maxDelay - minDelay));
    }

    lines.forEach(function (line) {
        for (var slot = 0; slot < 4; slot++) {
            paint(line, slot);
            (function (slot) {
                setTimeout(function () { cycle(line, slot); },
                    Math.random() * maxDelay);
            })(slot);
        }
    });
})();