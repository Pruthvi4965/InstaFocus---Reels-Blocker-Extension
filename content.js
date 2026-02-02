// Function to block specific distracted routes
function enforceFocus() {
    const currentPath = window.location.pathname;

    // BLOCK REELS & EXPLORE URLS
    // We check if the URL contains restricted keywords
    if (currentPath.includes('/reels/') || currentPath.includes('/explore')) {
        
        // --- LOOP PREVENTION FIX ---
        // Check if the Focus Mode is already active. 
        // If we don't do this, the MutationObserver will see our own changes 
        // and loop infinitely, freezing the browser.
        if (document.getElementById('focus-mode-screen')) {
            return; 
        }

        if (document.body) {
            // We add an ID 'focus-mode-screen' 
            document.body.innerHTML = `
                <div id="focus-mode-screen" style="
                    display:flex; flex-direction:column; align-items:center; justify-content:center; 
                    height:100vh; background: #000; color: #fff; font-family: sans-serif;
                ">
                    <h1 style="font-size: 2rem; margin-bottom: 10px;">🚫 Focus Mode</h1>
                    <p style="color: #888;">This content is disabled.</p>
                    <div style="margin-top: 20px;">
                        <a href="/" style="color: #fff; text-decoration: none; border: 1px solid #333; padding: 10px 20px; border-radius: 8px;">Back to Home</a>
                    </div>
                </div>
            `;
        }
    }
}

// Function to start the observer safely
function startObserver() {
    if (!document.body) return;

    const observer = new MutationObserver(() => {
        enforceFocus();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// --- INITIALIZATION ---
if (document.body) {
    enforceFocus();
    startObserver();
} else {
    document.addEventListener('DOMContentLoaded', () => {
        enforceFocus();
        startObserver();
    });
}