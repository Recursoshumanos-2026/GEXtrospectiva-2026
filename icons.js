/* Line icon shapes in the Lucide visual language; native CSS animations for the static site. */
const iconPaths={
heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
rocket:'<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2M12 15l-3-3a17 17 0 0 1 3-5c3-3 7-4 10-4 0 3-1 7-4 10a17 17 0 0 1-6 2ZM9 12H4l3-4 5-1M12 15v5l4-3 1-4"/><circle cx="16" cy="8" r="1.5"/>',
sparkles:'<path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3ZM5 3v4M3 5h4M20 17v4M18 19h4"/>',
rabbit:'<g class="rabbit-ears"><path d="M8.5 10C5 6 5 2 7 2s4 4 4 8M13 10c0-4 2-8 4-8s2 4-1.5 8"/></g><path d="M5 15c0-4 3-6 7-6s7 2 7 6-3 7-7 7-7-3-7-7Z"/><path d="M9 15h.01M15 15h.01M11 18l1 1 1-1M12 19v1"/>',
egg:'<path d="M12 2c4 0 8 7 8 12a8 8 0 1 1-16 0c0-5 4-12 8-12Z"/>',
flame:'<path d="M12 22c-4 0-7-3-7-7 0-3 2-5 4-8 0 3 1 4 2 4 1-5 3-7 5-9-1 6 4 8 4 13 0 4-4 7-8 7Z"/><path d="M12 22c-2 0-4-2-4-4 0-2 2-3 4-5 0 3 4 3 4 5a4 4 0 0 1-4 4Z"/>',
trophy:'<path d="M8 21h8M12 17v4M7 4h10v7a5 5 0 0 1-10 0V4ZM7 6H4v3a3 3 0 0 0 3 3M17 6h3v3a3 3 0 0 1-3 3"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-4M16 3a4 4 0 0 1 0 8"/><circle cx="9" cy="7" r="4"/>',
'map-pin':'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
activity:'<path d="M2 12h5l3-8 4 16 3-8h5"/>',
'heart-handshake':'<path d="m3 8 5-5 4 4 4-4 5 5c2 2 1 5-1 7l-7 7-7-7C3 12 1 10 3 8Z"/><path d="m8 10 4 4 3-3M9 18l3-3M14 18l3-3"/>',
baby:'<circle cx="12" cy="12" r="9"/><path d="M12 3c-1 2 0 4 2 4M9 13h.01M15 13h.01M9 16c1.5 2 4.5 2 6 0"/>',
smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c2 3 6 3 8 0M9 9h.01M15 9h.01"/>',
gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8H7a3 3 0 1 1 3-3c1 1 2 3 2 3Zm0 0h5a3 3 0 1 0-3-3c-1 1-2 3-2 3Z"/>',
cake:'<path d="M4 14h16v8H4v-8ZM7 14V9h10v5M9 9V6m6 3V6M9 3v1m6-1v1M4 18c2 2 4 2 6 0 2 2 4 2 6 0 2 2 3 1 4 0"/>',
tree:'<path d="m12 2-6 8h3l-5 7h16l-5-7h3L12 2ZM12 17v5M8 22h8"/>',
mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8"/>',
party:'<path d="M3 21 8 5l11 11-16 5ZM12 3l1 3M17 2v4M22 7l-4 2M20 13l2-1M6 13l5 5"/>',
music:'<path d="M9 18V5l12-2v13M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="16" rx="3" ry="2.5"/>',
volume:'<path d="M11 5 6 9H3v6h3l5 4V5ZM15 9a4 4 0 0 1 0 6M18 5a9 9 0 0 1 0 14"/>',
flag:'<path d="M4 22V3c5-4 10 4 16 0v12c-6 4-11-4-16 0"/>',
biceps:'<path d="M6 13c2-2 4-3 7-1l2-5-3-2 1-3 5 2 2 8c2 5-1 9-6 9H6a4 4 0 0 1-4-4c0-3 1-4 4-4Z"/>',
cat:'<path d="M3 11V3l6 5h6l6-5v8a9 9 0 0 1-18 0Zm6 2h.01m6 0h.01M11 16h2M8 18l4-2 4 2"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
chart:'<path d="M3 3v18h18M7 16l5-5 4 3 5-8"/>'
};
document.querySelectorAll('[data-icon]').forEach(el=>{const shape=iconPaths[el.dataset.icon]||iconPaths.sparkles;el.innerHTML='<svg class="animated-icon" viewBox="0 0 24 24" aria-hidden="true">'+shape+'</svg>'});
