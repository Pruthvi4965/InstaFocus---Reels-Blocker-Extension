# InstaFocus - Reels Blocker

InstaFocus is a lightweight **Microsoft Edge extension** designed to help you regain control over your time by stripping away the most addictive features of Instagram. It automatically detects and blocks access to Reels and the Explore page, replacing them with a clean focus screen that directs you back to your home feed.

---

##  Live Link
**Download it on the [Microsoft Edge Addons Store](https://microsoftedge.microsoft.com/addons/detail/instafocus-reels-blocke/klejigiklbjipidgjgicohiaifonnfjc)**

---

##  Features

* **Reels Blocking**: Automatically intercepts attempts to view Instagram Reels and redirects your focus.
* **Explore Page Restriction**: Blocks the Explore feed to prevent endless scrolling through suggested content.
* **Focus Screen**: Replaces distracting pages with a minimalist, dark-themed "Focus Mode" overlay.
* **Loop Prevention**: Includes logic to ensure the blocker doesn't interfere with itself, keeping your browser performance smooth.
* **Seamless Integration**: Runs automatically in the background as you browse Instagram on Microsoft Edge.

---

##  Installation

1. **Download/Clone** this repository to your local machine.
2. Open **Microsoft Edge** and navigate to `edge://extensions/`.
3. Enable **Developer mode** using the toggle in the bottom left corner.
4. Click **Load unpacked** and select the folder containing the project files (including `manifest.json`).
5. Pin **InstaFocus** to your toolbar for quick access.

---

##  Technical Overview

The extension utilizes the **Manifest V3** API, ensuring compatibility with modern Microsoft Edge standards:

### `manifest.json`
The configuration file that defines the extension's permissions, icons, and the content scripts that run on Instagram.

### `content.js`
The engine of the extension. It uses a `MutationObserver` to monitor changes in the DOM, allowing it to detect navigation to Reels or Explore pages instantly—even in Single Page Application (SPA) environments like Instagram.

### `styles.css`
Custom styling used to modify the appearance of the Instagram interface.

---

##  Project Details

* **Version**: 1.0.2
* **Platform**: Microsoft Edge Addons
* **Permissions**: Uses `activeTab` to manage current page interactions
* **Target**: Specifically designed for the Instagram web platform

---

##  Professional Experience

* Built a Microsoft Edge extension to block Instagram Reels and infinite scrolling features for improved productivity.
* Utilized `MutationObserver` for real-time DOM manipulation and dynamic content filtering.
* Implemented custom URL interception logic to enforce focus screens on specific routes.