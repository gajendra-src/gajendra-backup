// Renders a body HTML fragment downloaded from landmarkworldwide.com after
// being normalized by /tmp/lwclone/process.py. Mirrors the wiring used by
// the homepage and Forum static clones: cloned site CSS, Alpine shims for
// stripped Kentico globals, Alpine core + persist, and an optional Vimeo
// hero bootstrap for pages that ship the `<div id="video" data-vimeo-id>`
// placeholder.
//
// One component, used by every cloned URL — keeps the per-page route files
// trivial.

import Script from "next/script";

export function ClonedPage({ bodyHtml }: { bodyHtml: string }) {
  return (
    <>
      <link rel="stylesheet" href="/lwclone/style.min.css" />
      <link rel="stylesheet" href="/lwclone/landmarkStyles.css" />

      <script
        dangerouslySetInnerHTML={{
          __html: `
window.phoneAreaFlagSelector = {
  options: {
    US: { name: 'United States',   value: '+1',   flag: '🇺🇸' },
    GB: { name: 'United Kingdom',  value: '+44',  flag: '🇬🇧' },
    DE: { name: 'Germany',         value: '+49',  flag: '🇩🇪' },
    FR: { name: 'France',          value: '+33',  flag: '🇫🇷' },
    CA: { name: 'Canada',          value: '+1',   flag: '🇨🇦' },
    AU: { name: 'Australia',       value: '+61',  flag: '🇦🇺' },
    BR: { name: 'Brazil',          value: '+55',  flag: '🇧🇷' },
    IN: { name: 'India',           value: '+91',  flag: '🇮🇳' },
    JP: { name: 'Japan',           value: '+81',  flag: '🇯🇵' },
    KR: { name: 'South Korea',     value: '+82',  flag: '🇰🇷' },
    MX: { name: 'Mexico',          value: '+52',  flag: '🇲🇽' },
    IT: { name: 'Italy',           value: '+39',  flag: '🇮🇹' },
    NL: { name: 'Netherlands',     value: '+31',  flag: '🇳🇱' },
    ZA: { name: 'South Africa',    value: '+27',  flag: '🇿🇦' },
    SE: { name: 'Sweden',          value: '+46',  flag: '🇸🇪' },
    DK: { name: 'Denmark',         value: '+45',  flag: '🇩🇰' },
    NZ: { name: 'New Zealand',     value: '+64',  flag: '🇳🇿' },
    SG: { name: 'Singapore',       value: '+65',  flag: '🇸🇬' },
    HK: { name: 'Hong Kong',       value: '+852', flag: '🇭🇰' },
    TH: { name: 'Thailand',        value: '+66',  flag: '🇹🇭' },
    TR: { name: 'Turkey',          value: '+90',  flag: '🇹🇷' },
    KE: { name: 'Kenya',           value: '+254', flag: '🇰🇪' },
    CO: { name: 'Colombia',        value: '+57',  flag: '🇨🇴' }
  },
  selectedKey: 'US',
  optionsOpen: false,
  dropdownDirection: 'bottom',
  conditionalMaxHeight: 300,
  toggleOptions: function() { this.optionsOpen = !this.optionsOpen; },
  closeOptions: function() { this.optionsOpen = false; },
  selectCountry: function(key) { this.selectedKey = key; this.optionsOpen = false; }
};
window.dropdownDirection = 'bottom';
window.init = function() {};
window.conditionalMaxHeight = function() { return 'none'; };
window.renderedLoginPanel = function() {};
window.setBannersAndHeaderHeight = function() {};
window.loadComponents = function() {
  return {
    largeViewport: typeof window !== 'undefined' ? window.innerWidth > 1023 : true,
    open: false, optionsOpen: false, isOpen: false,
    isLanguageOpen: false, loaded: false, openBanner: false
  };
};
window.companyContactFormContainer = { close: function() {}, showModal: function() {} };

// Vimeo modal video (used by the Forum + any page with a poster + play overlay)
window.video = function() {
  return {
    init: function() {},
    loadVideo: function(id) {
      var holder = document.getElementById('videoPlayer');
      if (!holder) return;
      holder.innerHTML =
        '<iframe src="https://player.vimeo.com/video/' + id +
        '&autoplay=1" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen ' +
        'style="width:100%;aspect-ratio:16/9;display:block;"></iframe>';
    },
    stop: function() {
      var holder = document.getElementById('videoPlayer');
      if (holder) holder.innerHTML = '';
    }
  };
};

// Hero background video (homepage). Init the <div id="video" data-vimeo-id>
// placeholder into an autoplay/muted/loop Vimeo iframe.
document.addEventListener('DOMContentLoaded', function() {
  var el = document.getElementById('video');
  if (!el || !el.dataset.vimeoId) return;
  var id = el.dataset.vimeoId;
  var params = 'background=1&autoplay=1&muted=1&loop=1&controls=0&autopause=0';
  el.innerHTML =
    '<iframe src="https://player.vimeo.com/video/' + id + '?' + params +
    '" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen ' +
    'style="position:absolute;top:50%;left:50%;width:177.78vh;height:56.25vw;min-width:100%;min-height:100%;transform:translate(-50%,-50%);border:0;pointer-events:none;"></iframe>';
  el.style.position = 'absolute';
  el.style.inset = '0';
  el.style.overflow = 'hidden';
});
          `,
        }}
      />

      <Script
        src="https://cdn.jsdelivr.net/npm/@alpinejs/persist@3.x.x/dist/cdn.min.js"
        strategy="afterInteractive"
        defer
      />
      <Script
        src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"
        strategy="afterInteractive"
        defer
      />

      <div
        id="lwclone-root"
        x-data="loadComponents()"
        x-init="window.addEventListener('resize', () => { largeViewport = window.innerWidth > 1023 })"
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />
    </>
  );
}
