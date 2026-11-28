// The atlas's router and boot code. Views are hash routes (#/overview, #/people,
// #/economy, #/provinces, #/sources) so every section is reached by a link and the
// back button works, all from this one page with no network requests. The
// provinces module is imported lazily the first time its route is opened.

import { overviewView, peopleView, economyView, sourcesView, mountOverview, mountSources } from './views.js';

const viewBox = document.getElementById('view');
const navLinks = document.querySelectorAll('[data-route]');

const routes = {
  overview: { render: overviewView, mount: mountOverview },
  people: { render: peopleView, mount: null },
  economy: { render: economyView, mount: null },
  sources: { render: sourcesView, mount: mountSources },
};

let provincesModule = null;

async function show(route) {
  navLinks.forEach((a) => a.classList.toggle('is-on', a.dataset.route === route));
  if (route === 'provinces') {
    if (!provincesModule) provincesModule = await import('./views-provinces.js');
    viewBox.innerHTML = provincesModule.provincesView();
    provincesModule.mountProvinces();
    return;
  }
  const entry = routes[route] || routes.overview;
  viewBox.innerHTML = entry.render();
  if (entry.mount) entry.mount();
  window.scrollTo(0, 0);
}

function currentRoute() {
  const raw = (location.hash || '#/overview').replace('#/', '');
  return ['overview', 'people', 'economy', 'provinces', 'sources'].includes(raw) ? raw : 'overview';
}

window.addEventListener('hashchange', () => show(currentRoute()));
show(currentRoute());
