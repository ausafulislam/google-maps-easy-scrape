<p align="center">
  <img src="map.png" alt="Google Maps Easy Scrape logo" width="110">
</p>

<h1 align="center">Google Maps Easy Scrape</h1>

<p align="center">
  Turn a Google Maps search into a clean table and a CSV file, in one click.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-2.0-blue" alt="Version 2.0">
  <img src="https://img.shields.io/badge/Chrome-114%2B-4285F4?logo=googlechrome&logoColor=white" alt="Chrome 114 or newer">
  <img src="https://img.shields.io/badge/Manifest-V3-brightgreen" alt="Manifest V3">
</p>

<p align="center">
  <img src="demo.png" alt="Google Maps Easy Scrape side panel showing scraped results next to Google Maps" width="800">
</p>

---

## 🗺️ What it does

You search for businesses on Google Maps, for example "salon Korangi". The extension collects the details of every result and shows them in a table next to the map:

- name, rating and number of reviews
- phone number
- type of business
- address
- website
- a link back to the place on Google Maps

You can filter the table, then download it as a CSV file that opens in Excel or Google Sheets.

## ✨ What is new in version 2.0

- **Side panel.** The extension now lives in Chrome's side panel instead of a small popup. It stays open while you click around, so a run is no longer lost when you click somewhere else.
- **Much faster.** Details are read in the background instead of opening each place one by one.
- **Progress bar and Stop button.** You can see how far it is, and stop at any time without losing what it already found.
- **Results are saved.** Close the panel, come back later, and your last results are still there.
- **No double entries.** The same business can no longer appear twice.
- **Website Type column.** Facebook, Instagram, TikTok and similar links are marked "Social" so you can tell them apart from real company websites.
- **Filters.** Show only places with a phone number, only places with a real website, or only places with a minimum rating or number of reviews.
- **Automatic file names.** The downloaded file is named for you from your search and today's date.

## 📥 Install

You need Chrome version 114 or newer. To check, type `chrome://version` in the address bar.

1. Put all the files from this folder together in one folder on your computer.
2. Open Chrome and go to `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and choose your folder.
5. Click the puzzle-piece icon in the Chrome toolbar and pin **Google Maps Easy Scrape**.

**Updating from an older version?** Replace the old files with the new ones, then click the small reload arrow on the extension's card in `chrome://extensions`. The old `popup.html` and `popup.js` files are no longer used, and you can delete them.

## 🚀 How to use

1. Go to [Google Maps](https://www.google.com/maps) and search for what you want, for example "dentists in Lahore".
2. Click the extension icon. The side panel opens.
3. Click **Scrape Google Maps**.
4. Wait while it loads the whole list and reads the details. The bar shows the progress. Keep the Maps tab in front during the first part, while the list is loading.
5. Use the filters if you want to narrow things down.
6. Click **Download as CSV**. The file name is made for you from your search, the number of rows and today's date, for example `salon-korangi_97-results_2026-12-16.csv`. If you would rather use your own name, type it in the box first.

The table scrolls sideways and up and down, so you can see every column.

## 📋 The columns

| Column | What it shows |
| --- | --- |
| Title | The business name |
| Rating | Star rating |
| Reviews | Number of reviews |
| Phone | Exactly as Google shows it |
| Industry | Type of business, such as "Beauty salon" |
| Address | The full address |
| Website | The website Google lists for the business |
| Website Type | "Social" for Facebook, Instagram, TikTok and similar. "Website" for anything else. Empty if there is no website. |
| Google Maps Link | Opens the place on Google Maps |

## 🔎 Filters

- **Has phone:** hides places with no phone number.
- **Has real website (not social):** hides places with no website, or with only a social media page.
- **Min rating** and **Min reviews:** hide places below the number you type.

The line under the filters, such as "Showing 42 of 97", tells you how many rows match. The CSV file contains only the rows you can see.

## 💡 Good to know

- **About 120 results per search.** Google Maps does not give more than that for a single search. To cover a bigger area, run several searches, for example one for each neighbourhood, and download each one.
- **Closing the side panel stops a run.** What was already found is saved, and it comes back the next time you open the panel.
- **Phone numbers are not changed.** They appear exactly as Google lists them, with or without a country code.
- **Some places have no phone or website.** Many small businesses do not list them on Google. In that case the cell is simply empty.
- **Works best with Google Maps in English.** Parts of the page are read by their English labels.
- **If Excel changes a phone number**, for example drops the first zero, open the file through Data, then From Text/CSV, and set the Phone column to Text.

## 🛠️ If something looks wrong

- **The Scrape button is grey.** Make sure the current tab is a Google Maps search results page, not a single place.
- **"No results were visible".** If a place's details are open, click the Back arrow in Maps and try again.
- **Phone or website columns are suddenly empty for most places.** Google may have changed something on its side. Tell the person who maintains the extension.
- **"Google is slowing requests down".** Wait a few minutes and try again. If it keeps happening, open `sidepanel.js` and lower the number next to `CONCURRENCY` at the top.

## 📁 Files in this folder

| File | What it is |
| --- | --- |
| `manifest.json` | The extension's settings |
| `background.js` | Makes the toolbar icon open the side panel |
| `sidepanel.html` | The look of the side panel |
| `sidepanel.js` | Does the work: loading the list, reading the details, saving, filtering |
| `logic.js` | Small helpers for filters, website labels, duplicates and the CSV file |
| `map.png` | The extension's icon |
| `demo.png` | The screenshot shown at the top of this page (only used by this README, not by the extension) |

## ⚖️ Please use responsibly

Collecting data from Google Maps may go against Google's terms of service. Phone numbers and names of individuals can count as personal data, and many countries have rules about contacting people for marketing. You are responsible for how you use what you collect.

## 🙌 Credits

Made by Ausaf. You can find me on [LinkedIn](https://www.linkedin.com/in/ausafulislam).