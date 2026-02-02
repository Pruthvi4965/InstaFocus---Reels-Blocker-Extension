# InstaFocus - Reels Blocker

InstaFocus is a lightweight **Microsoft Edge extension** designed to help you regain control over your time by stripping away the most addictive features of Instagram. It automatically detects and blocks access to Reels and the Explore page, replacing them with a clean focus screen that directs you back to your home feed.

![InstaFocus Main Interface](img/main.png)

---

## 🔗 Live Link
**Download it on the [Microsoft Edge Addons Store](https://microsoftedge.microsoft.com/addons/detail/instafocus-reels-blocke/klejigiklbjipidgjgicohiaifonnfjc)**

---

## 🚀 Features

* **Reels Blocking**: Automatically intercepts attempts to view Instagram Reels and redirects your focus.
* **Explore Page Restriction**: Blocks the Explore feed to prevent endless scrolling through suggested content.
* **Focus Screen**: Replaces distracting pages with a minimalist, dark-themed "Focus Mode" overlay.
* **Loop Prevention**: Includes logic to ensure the blocker doesn't interfere with itself.
* **Seamless Integration**: Runs automatically in the background as you browse.

### Screenshots
| Sidebar View | Focus Mode |
| :---: | :---: |
| ![Sidebar](img/sideBar.png) | ![Focus Mode](img/image1.png) |

---

## 🛠️ Installation

1. **Download/Clone** this repository to your local machine.
2. Open **Microsoft Edge** and navigate to `edge://extensions/`.
3. Enable **Developer mode** using the toggle in the bottom left corner.
4. Click **Load unpacked** and select the project folder.

---

## 📁 Technical Overview

The extension utilizes the **Manifest V3** API, ensuring compatibility with modern Microsoft Edge standards:

* **content.js**: Uses a `MutationObserver` to monitor changes in the DOM and detect navigation to Reels or Explore pages instantly.
* **manifest.json**: Defines permissions and targets `www.instagram.com`.

---

## 💼 Professional Experience

* Built a Microsoft Edge extension to block Instagram Reels and infinite scrolling features for improved productivity.
* Utilized `MutationObserver` for real-time DOM manipulation and dynamic content filtering.
* Implemented custom URL interception logic to enforce focus screens on specific routes.