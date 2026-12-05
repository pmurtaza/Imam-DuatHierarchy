/* Imam & Duat Hierarchy — Anbiya, Panjatan, Imams and the ranks of dawat.
   Compiled from commonly cited sources; verify before relying on any date.
   Duat Mutlaqin are in duat.js and the hudud in hudud.js (generated files). */
window.ID_DATA = {
  /* The six Nutaqa (Ulul Azm Anbiya), each with his Wasi. */
  ANBIYA: [
    { id: 'adam', no: 1, name: 'Adam Safiyullah AS', title: 'Safiyullah', wasi: 'Sheeth (Hibatullah) AS' },
    { id: 'nuh', no: 2, name: 'Nuh Najiyullah AS', title: 'Najiyullah', wasi: 'Sam AS' },
    { id: 'ibrahim', no: 3, name: 'Ibrahim Khalilullah AS', title: 'Khalilullah', wasi: 'Ismail AS' },
    { id: 'musa', no: 4, name: 'Musa Kalimullah AS', title: 'Kalimullah', wasi: 'Harun AS, then Yusha bin Nun AS' },
    { id: 'isa', no: 5, name: 'Isa Ruhullah AS', title: 'Ruhullah', wasi: 'Shamoun as-Safa AS' },
    { id: 'mohammed', no: 6, name: 'Mohammed Rasulullah SAW', title: 'Habibullah, Khatim ul-Anbiya', wasi: 'Maulana Ali bin Abi Talib SA' }
  ],
  PANJATAN: [
    { id: 'rasulullah', no: 1, name: 'Mohammed Rasulullah SAW', title: 'Khatim ul-Anbiya', resting: 'Madina Munawwara' },
    { id: 'ali', no: 2, name: 'Maulana Ali bin Abi Talib SA', title: 'Amirul Mumineen, Wasi of Rasulullah', resting: 'Najaf, Iraq' },
    { id: 'fatema', no: 3, name: 'Maulatena Fatema tuz-Zahra SA', title: 'Sayyidatu Nisa il-Alameen', resting: 'Madina Munawwara' },
    { id: 'hasan', no: 4, name: 'Imam Hasan al-Mujtaba SA', title: '1st Imam', resting: 'Jannatul Baqi, Madina Munawwara' },
    { id: 'husain', no: 5, name: 'Imam Husain Sayyid ush-Shohada SA', title: '2nd Imam', resting: 'Karbala, Iraq' }
  ],
  IMAM_PERIODS: [
    { id: 'madina', name: 'Imams of the first period', range: [1, 7] },
    { id: 'satr1', name: 'Satr — the Imams Masturin', range: [8, 10] },
    { id: 'zuhoor', name: 'Zuhoor — the Fatimi Imams', range: [11, 20] },
    { id: 'satr2', name: 'Satr — Imam Tayyeb and his progeny', range: [21, 21] }
  ],
  IMAMS: [
    { no: 1, name: 'Imam Hasan al-Mujtaba SA', father: 'Maulana Ali SA', wafat: '50 H', resting: 'Jannatul Baqi, Madina Munawwara' },
    { no: 2, name: 'Imam Husain Sayyid ush-Shohada SA', father: 'Maulana Ali SA', wafat: '10 Moharram 61 H', resting: 'Karbala, Iraq' },
    { no: 3, name: 'Imam Ali Zainul Abedin SA', father: 'Imam Husain SA', wafat: '94 H', resting: 'Jannatul Baqi, Madina Munawwara' },
    { no: 4, name: 'Imam Mohammed al-Baqir SA', father: 'Imam Ali Zainul Abedin SA', wafat: '114 H', resting: 'Jannatul Baqi, Madina Munawwara' },
    { no: 5, name: 'Imam Jafar us-Sadiq SA', father: 'Imam Mohammed al-Baqir SA', wafat: '148 H', resting: 'Jannatul Baqi, Madina Munawwara' },
    { no: 6, name: 'Imam Ismail al-Mubarak SA', father: 'Imam Jafar us-Sadiq SA' },
    { no: 7, name: 'Imam Mohammed bin Ismail ash-Shakir SA', father: 'Imam Ismail SA' },
    { no: 8, name: 'Imam Abdullah al-Mastur SA', aka: 'Wafi Ahmed', father: 'Imam Mohammed bin Ismail SA', resting: 'Salamiyah, Syria' },
    { no: 9, name: 'Imam Ahmed al-Mastur SA', aka: 'Taqi Mohammed', father: 'Imam Abdullah SA', resting: 'Salamiyah, Syria' },
    { no: 10, name: 'Imam Husain al-Mastur SA', aka: 'Raziyuddin Abdullah', father: 'Imam Ahmed SA', resting: 'Askar Mukram' },
    { no: 11, name: 'Imam Abdullah al-Mahdi billah SA', father: 'Imam Husain al-Mastur SA', reign: '297–322 H', ce: '909–934', capital: 'Raqqada, then Mahdiyah', wafat: '322 H',
      resting: 'Mahdiyah; later taken to al-Qahera by Imam Moiz' },
    { no: 12, name: 'Imam Mohammed al-Qaim bi-Amrillah SA', father: 'Imam al-Mahdi SA', reign: '322–334 H', ce: '934–946', capital: 'Mahdiyah', wafat: '334 H',
      resting: 'Mahdiyah; later taken to al-Qahera by Imam Moiz' },
    { no: 13, name: 'Imam Ismail al-Mansur billah SA', father: 'Imam al-Qaim SA', reign: '334–341 H', ce: '946–953', capital: 'Mansuriyah', wafat: '341 H',
      resting: 'Mahdiyah; later taken to al-Qahera by Imam Moiz' },
    { no: 14, name: 'Imam Maad al-Moiz li-Dinillah SA', father: 'Imam al-Mansur SA', reign: '341–365 H', ce: '953–975', capital: 'Mansuriyah, then al-Qahera (from 362 H)', wafat: '365 H',
      resting: 'Al-Qahera, Misr' },
    { no: 15, name: 'Imam Nizar al-Aziz billah SA', father: 'Imam al-Moiz SA', reign: '365–386 H', ce: '975–996', capital: 'Al-Qahera', wafat: '386 H', resting: 'Al-Qahera, Misr' },
    { no: 16, name: 'Imam Mansur al-Hakim bi-Amrillah SA', father: 'Imam al-Aziz SA', reign: '386–411 H', ce: '996–1021', capital: 'Al-Qahera', wafat: '411 H' },
    { no: 17, name: 'Imam Ali az-Zahir li-Izaz Dinillah SA', father: 'Imam al-Hakim SA', reign: '411–427 H', ce: '1021–1036', capital: 'Al-Qahera', wafat: '427 H', resting: 'Al-Qahera, Misr' },
    { no: 18, name: 'Imam Maad al-Mustansir billah SA', father: 'Imam az-Zahir SA', reign: '427–487 H', ce: '1036–1094', capital: 'Al-Qahera', wafat: '487 H', resting: 'Al-Qahera, Misr' },
    { no: 19, name: 'Imam Ahmed al-Mustali billah SA', father: 'Imam al-Mustansir SA', reign: '487–495 H', ce: '1094–1101', capital: 'Al-Qahera', wafat: '495 H', resting: 'Al-Qahera, Misr' },
    { no: 20, name: 'Imam Mansur al-Amir bi-Ahkamillah SA', father: 'Imam al-Mustali SA', reign: '495–524 H', ce: '1101–1130', capital: 'Al-Qahera', wafat: '524 H', resting: 'Al-Qahera, Misr' },
    { no: 21, name: 'Imam Abul Qasim at-Tayyeb SA', father: 'Imam al-Amir SA', note: 'Milad 4 Rabi ul-Akhar 524 H. In satr; the Imamat continues in his progeny, and the Dai al-Mutlaq serves on the Imam\'s behalf.' }
  ],
  /* Ranks of dawat, highest first. */
  RANKS: [
    { name: 'Natiq (Nabi)', note: 'The six Ulul Azm Anbiya, from Adam AS to Mohammed Rasulullah SAW.' },
    { name: 'Wasi (Asas)', note: 'The successor of each Natiq; for Rasulullah SAW, Maulana Ali SA.' },
    { name: 'Imam', note: 'From Imam Hasan SA to Imam Tayyeb SA and his progeny.' },
    { name: 'Bab ul-Abwab', note: 'The highest hadd under the Imam in the period of zuhoor.' },
    { name: 'Hujjat', note: 'The Imam\'s representative over a jazira; in Yemen, Maulatena Hurratul Malika RA.' },
    { name: 'Dai al-Balagh', note: 'Conveys the dawat on behalf of the Hujjat.' },
    { name: 'Dai al-Mutlaq', note: 'Holds full authority in the Imam\'s satr; 53 Duat from Syedna Zoeb bin Musa RA.' },
    { name: 'Mazoon', note: 'Second to the Dai al-Mutlaq.' },
    { name: 'Mukasir', note: 'Third in rank, after the Mazoon.' }
  ]
};
