// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Turns [data-gear] elements into GEAR 3D viewers (mod_gear/embed), with lazy loading, WebGL pool recycling
 * and a compact control toolbar.
 *
 * @module     filter_gear/viewer
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {mount, libraryUrl} from 'mod_gear/embed';
import {getStrings} from 'core/str';

const LIBRARY_FILE = /^[a-z0-9_]+\.glb$/;
const MODEL_FILE = /\.(glb|gltf)$/i;
const HEX_COLOR = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

/**
 * Turn the data-gear value into a model URL, or null when the source is not allowed: only the library of mod_gear and
 * glTF files of this site.
 *
 * @param {string} source The data-gear attribute
 * @returns {string|null}
 */
export const resolveSource = (source) => {
    const value = (source || '').trim();
    if (value.startsWith('library:')) {
        const file = value.slice(8);
        return LIBRARY_FILE.test(file) ? libraryUrl(file) : null;
    }
    try {
        const base = new URL(M.cfg.wwwroot);
        const url = new URL(value, base);
        if (url.origin === base.origin && MODEL_FILE.test(url.pathname)) {
            return url.href;
        }
    } catch (e) {
        return null;
    }
    return null;
};

/**
 * Height in pixels of an element: data-height between 200 and 800, falling back to config default.
 *
 * @param {Element} element
 * @param {number} defaultHeight
 * @returns {number}
 */
const heightOf = (element, defaultHeight) => {
    const value = parseInt(element.getAttribute('data-height'), 10);
    return Math.min(800, Math.max(200, Number.isNaN(value) ? defaultHeight : value));
};

/**
 * Background hex color for an element.
 *
 * @param {Element} element
 * @param {string} defaultBg
 * @returns {string}
 */
const backgroundOf = (element, defaultBg) => {
    const raw = (element.getAttribute('data-bg') || '').trim();
    return HEX_COLOR.test(raw) ? raw : defaultBg;
};

/**
 * Show a short message in an element.
 *
 * @param {Element} element
 * @param {string} message
 * @returns {HTMLDivElement}
 */
const status = (element, message) => {
    element.textContent = '';
    const box = document.createElement('div');
    box.className = 'gear-embed-status';
    box.textContent = message;
    element.appendChild(box);
    return box;
};

/**
 * Create a compact toolbar button.
 *
 * @param {string} label Accessible label and tooltip
 * @param {string} text Button label text
 * @param {Function} onClick Click handler
 * @returns {HTMLButtonElement}
 */
const makeButton = (label, text, onClick) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gear-embed-btn';
    btn.setAttribute('aria-label', label);
    btn.title = label;
    btn.textContent = text;
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        onClick(btn);
    });
    return btn;
};

/**
 * Build the mini-toolbar for an active viewer.
 *
 * @param {Element} element Container
 * @param {Object} viewer Handle returned by mod_gear/embed
 * @param {Object} strings Localized strings
 * @param {string} initialClip Clip name requested by data-clip
 * @returns {HTMLDivElement}
 */
const buildToolbar = (element, viewer, strings, initialClip) => {
    const bar = document.createElement('div');
    bar.className = 'gear-embed-toolbar';

    const clips = viewer.clips ? viewer.clips() : [];
    if (clips.length > 0 && viewer.pauseAnimation && viewer.resumeAnimation) {
        const playBtn = makeButton(
            viewer.isPlaying() ? strings.pause : strings.play,
            viewer.isPlaying() ? '⏸' : '▶',
            (btn) => {
                if (viewer.isPlaying()) {
                    viewer.pauseAnimation();
                    btn.textContent = '▶';
                    btn.title = strings.play;
                    btn.setAttribute('aria-label', strings.play);
                } else {
                    viewer.resumeAnimation();
                    btn.textContent = '⏸';
                    btn.title = strings.pause;
                    btn.setAttribute('aria-label', strings.pause);
                }
            }
        );
        bar.appendChild(playBtn);

        if (clips.length > 1) {
            const select = document.createElement('select');
            select.className = 'gear-embed-clip';
            select.setAttribute('aria-label', strings.clipselect);
            clips.forEach((name) => {
                const opt = document.createElement('option');
                opt.value = name;
                opt.textContent = name;
                if (name === initialClip) {
                    opt.selected = true;
                }
                select.appendChild(opt);
            });
            select.addEventListener('change', () => {
                viewer.play(select.value);
                playBtn.textContent = '⏸';
                playBtn.title = strings.pause;
                playBtn.setAttribute('aria-label', strings.pause);
            });
            bar.appendChild(select);
        }
    }

    if (viewer.setAutorotate && viewer.getAutorotate) {
        const rotBtn = makeButton(strings.autorotate, '↻', (btn) => {
            const next = !viewer.getAutorotate();
            viewer.setAutorotate(next);
            btn.setAttribute('aria-pressed', next ? 'true' : 'false');
            btn.classList.toggle('is-active', next);
        });
        const active = viewer.getAutorotate();
        rotBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
        rotBtn.classList.toggle('is-active', active);
        bar.appendChild(rotBtn);
    }

    if (viewer.resetCamera) {
        bar.appendChild(makeButton(strings.resetview, '⌖', () => viewer.resetCamera()));
    }

    if (element.requestFullscreen) {
        bar.appendChild(makeButton(strings.fullscreen, '⛶', () => {
            if (document.fullscreenElement === element) {
                document.exitFullscreen();
            } else {
                element.requestFullscreen();
            }
        }));
    }

    return bar;
};

let state = null;

/**
 * Is the element on the screen or close to it (the same margin as the observer that starts the viewers)?
 *
 * @param {Element} element
 * @returns {boolean}
 */
const isNearScreen = (element) => {
    const rect = element.getBoundingClientRect();
    return rect.bottom >= -200 && rect.top <= window.innerHeight + 200;
};

/**
 * Destroy the oldest off-screen (or oldest overall) viewer when the WebGL pool reaches its limit. A viewer that is still
 * on the screen gets the load button instead of the observer, otherwise the two would keep replacing each other.
 *
 * @param {Object} poolState Shared filter state
 */
const evictIfNeeded = (poolState) => {
    while (poolState.active.length >= poolState.config.maxviewers) {
        let index = poolState.active.findIndex((entry) => !isNearScreen(entry.element));
        const offscreen = index !== -1;
        if (index === -1) {
            index = 0;
        }
        const [removed] = poolState.active.splice(index, 1);
        if (removed.viewer) {
            removed.viewer.destroy();
        }
        removed.element.textContent = '';
        removed.element.setAttribute('data-gear-state', 'waiting');
        if (offscreen && poolState.observer && !shouldClickToLoad(removed.element, poolState.config)) {
            poolState.observer.observe(removed.element);
        } else {
            showClickToLoad(removed.element, poolState);
        }
    }
};

/**
 * Whether an element should wait for an explicit user click before mounting WebGL.
 *
 * @param {Element} element
 * @param {Object} config
 * @returns {boolean}
 */
const shouldClickToLoad = (element, config) => (
    config.clicktoload || element.getAttribute('data-clicktoload') === '1'
);

/**
 * Render a click-to-load button overlay inside the embed box.
 *
 * @param {Element} element
 * @param {Object} poolState
 */
const showClickToLoad = (element, poolState) => {
    element.style.height = heightOf(element, poolState.config.defaultheight) + 'px';
    element.style.background = backgroundOf(element, poolState.config.defaultbg);
    element.textContent = '';
    const wrap = document.createElement('div');
    wrap.className = 'gear-embed-status gear-embed-interactive';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-primary btn-sm gear-embed-loadbtn';
    btn.textContent = poolState.strings.loadmodel;
    btn.addEventListener('click', () => {
        element.setAttribute('data-gear-state', 'started');
        start(element, poolState);
    });
    wrap.appendChild(btn);
    element.appendChild(wrap);
};

/**
 * Start the viewer of one element.
 *
 * @param {Element} element
 * @param {Object} poolState Shared filter state
 */
const start = async(element, poolState) => {
    const {strings, config} = poolState;
    const url = resolveSource(element.getAttribute('data-gear'));
    element.style.height = heightOf(element, config.defaultheight) + 'px';
    const bg = backgroundOf(element, config.defaultbg);
    element.style.background = bg;
    if (!url) {
        status(element, strings.source);
        return;
    }
    evictIfNeeded(poolState);
    const loadingBox = status(element, strings.loading);
    const initialClip = element.getAttribute('data-clip') || '';
    try {
        const title = element.getAttribute('data-title') || '';
        const label = (title ? strings.label.replace('{a}', title) : strings.label.replace('{a}', '')).trim();
        const viewer = await mount(element, {
            url,
            clip: initialClip,
            autorotate: element.getAttribute('data-autorotate') === '1',
            background: bg,
            camera: element.getAttribute('data-camera') || '',
            scrollZoom: !config.preventwheel,
            label,
            oncontextlost: () => {
                const idx = poolState.active.findIndex((item) => item.element === element);
                if (idx !== -1) {
                    poolState.active.splice(idx, 1);
                }
                showClickToLoad(element, poolState);
            },
        });
        loadingBox.remove();
        // Other viewers may have finished loading in the meantime.
        evictIfNeeded(poolState);
        poolState.active.push({element, viewer});
        element.appendChild(buildToolbar(element, viewer, strings, initialClip));
        const hint = document.createElement('div');
        hint.className = 'gear-embed-hint';
        hint.textContent = strings.hint;
        element.appendChild(hint);
    } catch (e) {
        window.console.error('filter_gear: model could not be loaded', e);
        status(element, strings.error);
    }
};

/**
 * Mount the optional Lab Tutor character (local_labtutor) beside an embedded GEAR 3D model.
 *
 * @param {Element} element
 * @param {?Object} tutor
 */
const addTutor = async(element, tutor) => {
    if (!tutor || element.closest('.que')) {
        return;
    }
    const before = element.previousElementSibling;
    const task = before && /^(P|H[1-6]|DIV)$/.test(before.tagName) && !before.querySelector('[data-gear]')
        ? before.textContent.trim().slice(0, 1500) : '';
    const model = (element.getAttribute('data-gear') || '').replace(/^library:/, '');
    try {
        const {mount: mountTutor} = await import('local_labtutor/avatar');
        await mountTutor(element, {
            contextid: tutor.contextid,
            kind: 'gear',
            name: tutor.name,
            ai: tutor.ai,
            openquiz: tutor.openquiz || '',
            speech: Boolean(tutor.speech),
            speechlang: tutor.speechlang || '',
            lang: () => model || '3D Model',
            getTask: () => task,
            getWork: () => `3D model: ${model}`,
            getProblem: () => '',
            getOutcome: () => '',
        });
    } catch (e) {
        // Optional companion plugin: without local_labtutor the 3D viewer works as before.
    }
};

/**
 * Find the embeds that are not started yet and start each one when it comes into view (or on click).
 *
 * @param {Object} poolState Shared filter state
 */
const scan = (poolState) => {
    document.querySelectorAll('[data-gear]:not([data-gear-state])').forEach((element) => {
        element.classList.add('gear-embed');
        addTutor(element, poolState.config.tutor);
        if (shouldClickToLoad(element, poolState.config)) {
            element.setAttribute('data-gear-state', 'waiting');
            showClickToLoad(element, poolState);
            return;
        }
        element.setAttribute('data-gear-state', 'waiting');
        if (!poolState.observer) {
            element.setAttribute('data-gear-state', 'started');
            start(element, poolState);
            return;
        }
        poolState.observer.observe(element);
    });
};

/**
 * Check whether any mutation record added an element node.
 *
 * @param {MutationRecord[]} mutations
 * @returns {boolean}
 */
const hasAddedElements = (mutations) => mutations.some((mutation) => {
    for (let i = 0; i < mutation.addedNodes.length; i++) {
        if (mutation.addedNodes[i].nodeType === 1) {
            return true;
        }
    }
    return false;
});

/**
 * Initialise the filter (singleton: safe to call multiple times on one page).
 *
 * @param {Object} [options] Optional config from text_filter::get_viewer_config()
 */
export const init = async(options = {}) => {
    if (state) {
        if (state.ready) {
            scan(state);
        }
        return;
    }
    const config = {
        defaultheight: options.defaultheight || 360,
        defaultbg: options.defaultbg || '#1a1a2e',
        maxviewers: options.maxviewers || 6,
        clicktoload: !!options.clicktoload,
        preventwheel: options.preventwheel !== undefined ? !!options.preventwheel : true,
        tutor: options.tutor || null,
    };
    state = {ready: false, config, strings: null, observer: null, active: []};
    const [
        source, loading, error, hint, label,
        play, pause, autorotate, resetview, fullscreen, clipselect, loadmodel,
    ] = await getStrings([
        {key: 'error_source', component: 'filter_gear'},
        {key: 'loading', component: 'filter_gear'},
        {key: 'error_load', component: 'filter_gear'},
        {key: 'hint', component: 'filter_gear'},
        {key: 'viewerlabel', component: 'filter_gear', param: '{a}'},
        {key: 'play', component: 'filter_gear'},
        {key: 'pause', component: 'filter_gear'},
        {key: 'autorotate', component: 'filter_gear'},
        {key: 'resetview', component: 'filter_gear'},
        {key: 'fullscreen', component: 'filter_gear'},
        {key: 'clipselect', component: 'filter_gear'},
        {key: 'loadmodel', component: 'filter_gear'},
    ]);
    state.strings = {
        source, loading, error, hint, label,
        play, pause, autorotate, resetview, fullscreen, clipselect, loadmodel,
    };
    if (window.IntersectionObserver) {
        state.observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && entry.target.getAttribute('data-gear-state') === 'waiting') {
                    entry.target.setAttribute('data-gear-state', 'started');
                    state.observer.unobserve(entry.target);
                    start(entry.target, state);
                }
            });
        }, {rootMargin: '200px'});
    }
    state.ready = true;
    scan(state);
    // Content added later (a dialog, a lazily loaded activity).
    if (window.MutationObserver) {
        let timer = null;
        new MutationObserver((mutations) => {
            if (!hasAddedElements(mutations)) {
                return;
            }
            if (timer) {
                window.clearTimeout(timer);
            }
            timer = window.setTimeout(() => {
                timer = null;
                scan(state);
            }, 150);
        }).observe(document.body, {childList: true, subtree: true});
    }
};
