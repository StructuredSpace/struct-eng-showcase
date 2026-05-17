(function () {
  const links = [
    { href: 'pages/01-what-we-do.html',             label: 'What We Do' },
    { href: 'pages/03-beams-and-trusses.html',      label: 'Calculators' },
    { href: 'pages/06-frontier-metamaterials.html', label: 'The Frontier' },
    { href: 'notebooks/',                            label: 'Notebooks' },
  ];

  const path = window.location.pathname;
  const inPages = path.includes('/pages/');
  const prefix = inPages ? '../' : '';

  const nav = document.createElement('nav');
  nav.innerHTML =
    `<a class="logo" href="${prefix}index.html">⬡ SE Showcase</a>` +
    `<a href="${prefix}index.html">Home</a>` +
    links.map(l => `<a href="${prefix}${l.href}">${l.label}</a>`).join('');

  nav.querySelectorAll('a').forEach(a => {
    if (a.href === window.location.href) a.classList.add('active');
  });

  document.body.prepend(nav);
})();
