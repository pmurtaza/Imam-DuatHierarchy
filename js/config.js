/* Site settings. After deployment, put each sister site's address in "url". */
window.APP = {
  name: 'Imam & Duat Hierarchy',
  key: 'idh',
  sisters: [
    { name: 'Ziyarat Planner', port: 8090, url: 'https://ziyarat-planner.pages.dev/' },
    { name: 'Miqaat Calendar', port: 8091, url: 'https://miqaat-calendar.pages.dev/' }
  ]
};

/* Admin-edited data (js/live.js). The publishable key only: reading is public, writing needs an admin sign-in. */
window.LIVE_CFG = { url: 'https://ikzrpzhvxzkbfkpbfwak.supabase.co', key: 'sb_publishable_HVOzZzurESfRX68fr6vB0Q_jEpEWeiF' };

/* Google Analytics 4 Measurement ID ("G-XXXXXXXXXX"). Leave blank for no visitor counting. See js/analytics.js. */
window.GA_ID = '';
