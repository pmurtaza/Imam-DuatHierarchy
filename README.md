# Imam & Duat Hierarchy

A free, installable (PWA) reference of the silsila: the Anbiya and their Awsiya, Panjatan Pak,
the 21 Imams (with the khilafat of the Fatimi Imams), the Hudud Kiram, and the 53 Duat
Mutlaqin with their Mazoon and Mukasir. Static site — plain HTML, CSS and JavaScript, no
build step, no server.

## Pages

| Route | What it shows |
| --- | --- |
| `#/` | The whole hierarchy from root to leaf, with search and Tree / List / Table / Bullets views |
| `#/s/anbiya`, `#/s/panjatan`, `#/s/imams`, `#/s/hudud`, `#/s/duat` | One section, same views |
| `#/ranks` | The ranks of dawat, highest first |

## Run locally

```
node serve.js
```

Then open http://127.0.0.1:8092.

## Data

- `js/data.js` — Anbiya, Panjatan, Imams, ranks (written by hand).
- `js/hudud.js` — Hudud Kiram.
- `js/duat.js` — the 53 Duat Mutlaqin.

**Everything here is compiled from public lists and must be checked against an authoritative source before it is published.**

### Reference links and the monthly check

Entries taken from an article carry its link in `ref` (shown as "Reference ↗" in every view). `node tools/check-sources.mjs` compares those articles with `tools/sources-snapshot.json` and lists what is new, changed or removed; add `--save` after the data has been updated. A scheduled task in the Claude desktop app runs this on the 1st of each month and leaves any update uncommitted for review.

### Entries where sources disagreed

- Dai 1 mukasir and Dai 5 mukasir come only from alavibohra.org (Wikipedia leaves them blank).
- Dai 2 first mazoon: Wikipedia list 'Husain bin Ali al-Waleed'; alavibohra.org and the Wikipedia article on the 5th Dai say 'Ali bin Husain bin al-Waleed'.
- Dai 7 resting: Wikipedia Sana'a; alavibohra.org Hamdan.
- Dai 13 resting: Wikipedia Hisn Af'ida; alavibohra.org Hisn Zimarmar.
- Dai 14 wafat: alavibohra.org 14 Rajab 755 (used; matches tenure arithmetic); Wikipedia article 24 Rajab 755.
- Dai 16 father: Wikipedia infobox 'Muhammad ibn Hatim'; article text and list say son of Ali bin Syedna Muhammad (used).
- Dai 22 resting: Wikipedia list Zabid; Wikipedia infobox and alavibohra.org Masar (used).
- Dai 23 father: Wikipedia list 'bin Syedna Hasan Badruddin II' (used); alavibohra.org 'bin Ali'.
- Dai 26 wafat year: 999 AH in article and blog; Wikipedia list table shows 997.
- Dai 27 first mazoon: Wikipedia 'Syedi Qazikhan Shujauddin bin Aminshah'; blog 'Syedi Kazi Aminshah'.
- Dai 30 wafat: Wikipedia 25 Rabi al-Akhar 1042 (used); blog gives the 31st Dai's accession as 25 Rabi al-Awwal 1042.
- Dai 31 wafat: blog 9 Shawwal 1054 (used, both posts); Wikipedia article '23 Jumadil Akhir 1054/56'.
- Dai 33 father: Wikipedia list and blog 'bin Syedi Ahmedji' (used); Wikipedia article infobox 'Malak Shah'.
- Dai 34 mukasir: Wikipedia 'Abdul Waheed'; blog 'Abdul Waleed'. Wikipedia text gives CE year of death as both 1674 and 1676.
- Dai 45 mukasir: Wikipedia 'Mohammed Badruddin' (used); blog 'Mohammad Burhanuddin'.
- Dai 52 wafat: Hijri day derived (17 Jan 2014, anchored on 4 Feb 2014 = 4 Rabi al-Akhar 1435 from Wikipedia); no source stated '16 Rabi al-Awwal' outright. Mazoon from blog and Wikipedia article text; Wikipedia list leaves it blank.
- Satr: Syedna Ali as-Sulayhi and Syedna Ahmed al-Mukarram wafat left null (Wikipedia gives conflicting CE years: 1066/1067 and 1086/1091/1098). Maulaya Abdullah wafat 536 AH converted from Wikipedia's '12 August 1141'; Yahya bin Lamak 520 AH from '1126'; Khattab 533 AH from '1138'. Maulaya Nuruddin urus: 15 Muharram per blog, 11 Jumada al-Ula per Wikipedia.

### Added 7 Dec 2026 (Aimmat Tahereen and Hudud Kiram articles) — check these

- Imam al-Amir SA: now 495–526 H, shahadat 4 Zilqad 526 H. Outside histories give 524 H (1130 CE); the earlier entry here said 524 H.
- Imam al-Aziz SA wafat: 12 Ramadan 386 H here; other sources give 28 Ramadan 386 H.
- Imam al-Hakim SA: milad 3 Rabi ul-Awwal 375 H here; other sources give 23 Rabi ul-Awwal. Named "Husain al-Hakim" in the article, "Mansur al-Hakim" elsewhere (both kept).
- Imam al-Mahdi SA: the article gives a Khilafat of 36 years; 297–322 H is 25 (left as it was).
- 8th Imam: the article gives the laqab al-Radi; the earlier entry "Wafi Ahmed" is kept, with a note.
- The "Ashab and Ahle Bayt" group lists only those who have an article; it is not a complete list. No wafat year is given where the article gave none.

## Sister sites

Ziyarat Planner and Miqaat Calendar. After deployment, put their addresses in `js/config.js` so the footer links work.

## Deployment (to do last)

Same as Ziyarat Planner: Cloudflare Pages, no build command, output directory `/`. Bump `VERSION` in `sw.js` on every release.
