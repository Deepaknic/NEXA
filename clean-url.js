if (/\.html$/.test(location.pathname) && history.replaceState) {
  history.replaceState(null, '',
    location.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '') +
    location.search + location.hash);
}
