/* Site settings. After deployment, put each sister site's address in "url". */
window.APP = {
  name: 'Imam & Duat Hierarchy',
  key: 'idh',
  sisters: [
    { name: 'Ziyarat Planner', port: 8090, url: 'https://ziyarat-planner.pages.dev/' },
    { name: 'Miqaat Calendar', port: 8091, url: 'https://miqaat-calendar.pages.dev/' }
  ]
};
