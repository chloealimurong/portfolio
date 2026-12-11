/*
  Home page intro: your name and tagline appear one word at a time, each word
  arriving as a soft white glow that settles into one of your blues.

  Word-by-word glow adapted from "Parmenides" by Richard Whaling
  (https://openprocessing.org/@u523875/2690534), CC BY-NC-SA 3.0.
  Rewritten without p5.js; this adaptation is shared under the same license.
*/
(function () {
  'use strict';

  // Your color scheme (the darker end, so every word reads on the light-blue sky)
  var TEXT_COLORS = ['#1d91c0', '#225ea8', '#253494', '#081d58'];
  // Glow colors can include the lighter teal
  var GLOW_COLORS = ['#41b6c4', '#1d91c0', '#225ea8', '#7fcdbb'];

  var START_DELAY = 400;   // ms before the first word
  var NAME_GAP = 380;      // ms between words in your name
  var LINE_PAUSE = 500;    // pause between your name and the tagline
  var WORD_GAP = 170;      // ms between tagline words

  var targets = document.querySelectorAll('.hero h1, .hero p');
  if (!targets.length) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  var delay = START_DELAY;

  targets.forEach(function (el, lineIndex) {
    var isName = el.tagName === 'H1';
    var words = el.textContent.trim().split(/\s+/);

    // Keep the full sentence for screen readers; the animated words are decorative
    el.setAttribute('aria-label', el.textContent.trim());
    el.textContent = '';

    if (lineIndex > 0) delay += LINE_PAUSE;

    words.forEach(function (word, i) {
      var span = document.createElement('span');
      span.className = 'intro-word';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = word;
      // your name keeps one deep blue; tagline words each get a random blue
      span.style.setProperty('--word-color', isName ? '#081d58' : pick(TEXT_COLORS));
      span.style.setProperty('--glow-color', pick(GLOW_COLORS));
      span.style.animationDelay = (reduceMotion ? 0 : delay) + 'ms';
      el.appendChild(span);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      delay += isName ? NAME_GAP : WORD_GAP;
    });
  });

  document.documentElement.classList.add(reduceMotion ? 'intro-still' : 'intro-ready');
})();