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
 * Turns [data-gear] elements into GEAR 3D viewers (mod_gear/embed), when they scroll into view.
 *
 * @module     filter_gear/viewer
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {mount, libraryUrl} from 'mod_gear/embed';
import {getStrings} from 'core/str';

const LIBRARY_FILE = /^[a-z0-9_]+\.glb$/;
const MODEL_FILE = /\.(glb|gltf)$/i;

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
 * Height in pixels of an element: data-height between 200 and 800, default 360.
 *
 * @param {Element} element
 * @returns {number}
 */
const heightOf = (element) => {
    const value = parseInt(element.getAttribute('data-height'), 10);
    return Math.min(800, Math.max(200, Number.isNaN(value) ? 360 : value));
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
 * Start the viewer of one element.
 *
 * @param {Element} element
 * @param {Object} strings Texts
 */
const start = async(element, strings) => {
    const url = resolveSource(element.getAttribute('data-gear'));
    element.style.height = heightOf(element) + 'px';
    if (!url) {
        status(element, strings.source);
        return;
    }
    const loadingBox = status(element, strings.loading);
    try {
        const title = element.getAttribute('data-title') || '';
        const label = (title ? strings.label.replace('{a}', title) : strings.label.replace('{a}', '')).trim();
        await mount(element, {
            url,
            clip: element.getAttribute('data-clip') || '',
            autorotate: element.getAttribute('data-autorotate') === '1',
            label,
        });
        loadingBox.remove();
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
 * Find the embeds that are not started yet and start each one when it comes into view.
 *
 * @param {Object} strings Texts
 * @param {IntersectionObserver|null} observer
 */
const scan = (strings, observer) => {
    document.querySelectorAll('[data-gear]:not([data-gear-state])').forEach((element) => {
        element.setAttribute('data-gear-state', 'waiting');
        element.classList.add('gear-embed');
        if (!observer) {
            element.setAttribute('data-gear-state', 'started');
            start(element, strings);
            return;
        }
        observer.observe(element);
    });
};

let state = null;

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
 */
export const init = async() => {
    if (state) {
        if (state.ready) {
            scan(state.strings, state.observer);
        }
        return;
    }
    state = {ready: false, strings: null, observer: null};
    const [source, loading, error, hint, label] = await getStrings([
        {key: 'error_source', component: 'filter_gear'},
        {key: 'loading', component: 'filter_gear'},
        {key: 'error_load', component: 'filter_gear'},
        {key: 'hint', component: 'filter_gear'},
        {key: 'viewerlabel', component: 'filter_gear', param: '{a}'},
    ]);
    const strings = {source, loading, error, hint, label};
    let observer = null;
    if (window.IntersectionObserver) {
        observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && entry.target.getAttribute('data-gear-state') === 'waiting') {
                    entry.target.setAttribute('data-gear-state', 'started');
                    observer.unobserve(entry.target);
                    start(entry.target, strings);
                }
            });
        }, {rootMargin: '200px'});
    }
    state.strings = strings;
    state.observer = observer;
    state.ready = true;
    scan(strings, observer);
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
                scan(strings, observer);
            }, 150);
        }).observe(document.body, {childList: true, subtree: true});
    }
};
