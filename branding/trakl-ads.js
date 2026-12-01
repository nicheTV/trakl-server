(async function() {
    try {
        // 1. Initial Check: Are they a Pro user?
        let isPro = false;
        const r = await fetch("/api/session");
        if (r.ok) {
            const u = await r.json();
            const activeSub = !u.expirationTime || new Date(u.expirationTime).getTime() > Date.now();
            if ((u.attributes?.pro === true || u.attributes?.pro === "true") && activeSub) {
                isPro = true;
            }
        }

        // If Pro, stop entirely. No ads, no observers, no background work.
        if (isPro) return;

        // 2. Load Adsterra Social Bar (Shows once for free users)
        const sb = document.createElement("script");
        sb.setAttribute("data-cfasync", "false");
        sb.src = "https://czernik.org/14/27c419339c841fcf2ae038498c7e78e0";
        document.body.appendChild(sb);

        // 3. Smart Screen Watcher (No server polling!)
        let bannerInjected = false;

        function checkScreenForBanner() {
            // Traccar's map screen has a bottom navigation bar with the class ".navigation"
            const isLoggedIn = document.querySelector('.navigation') !== null || document.querySelector('.map-container') !== null;

            // If they are on the map screen and the banner isn't there yet
            if (isLoggedIn && !bannerInjected) {
                const k = "trakl_nb_pause";
                const cd = 3600000; // 1 hour
                const last = parseInt(localStorage.getItem(k) || "0", 10);

                if (Date.now() - last >= cd) {
                    bannerInjected = true;
                    
                    const wrap = document.createElement("div");
                    wrap.id = "trakl-ad-wrap";
                    wrap.style.cssText = "position:fixed;bottom:74px;left:12px;z-index:9998;max-width:270px;display:flex;flex-direction:column;align-items:flex-start;gap:6px;";
                    
                    const btn = document.createElement("a");
                    btn.href = "https://budgetezy.org/4/733680da1e67ae9d8d0703bfa4db5e02"; 
                    btn.target = "_blank";
                    btn.rel = "noopener noreferrer";
                    btn.textContent = "⏰ Remove Banner Ads (1h)"; 
                    btn.style.cssText = "background:#1565c0;color:#fff;padding:6px 12px;border-radius:18px;font:600 11px sans-serif;text-decoration:none;box-shadow:0 2px 6px rgba(0,0,0,0.35);cursor:pointer;";
                    
                    const box = document.createElement("div");
                    box.id = "container-62102acca93982c9d4b88790af8be275";
                    box.style.cssText = "background:rgba(20,20,20,0.78);backdrop-filter:blur(4px);border-radius:10px;padding:4px;max-height:110px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.3);";
                    
                    wrap.appendChild(btn);
                    wrap.appendChild(box);
                    document.body.appendChild(wrap);

                    const nb = document.createElement("script");
                    nb.async = true;
                    nb.setAttribute("fetchpriority", "high");
                    nb.setAttribute("data-cfasync", "false");
                    nb.src = "https://czernik.org/21/62102acca93982c9d4b88790af8be275";
                    document.body.appendChild(nb);

                    btn.onclick = function() {
                        localStorage.setItem(k, Date.now().toString());
                        wrap.remove();
                        bannerInjected = false; // Reset so it can show again after 1 hour
                        
                        const t = document.createElement("div");
                        t.textContent = "✅ Thank you! Banner ads paused for 1 hour.";
                        t.style.cssText = "position:fixed;bottom:60px;left:50%;transform:translateX(-50%);z-index:10000;background:#1b5e20;color:#fff;padding:12px 20px;border-radius:24px;font:600 13px sans-serif;box-shadow:0 4px 12px rgba(0,0,0,0.6);text-align:center;width:90%;max-width:350px;";
                        document.body.appendChild(t);
                        setTimeout(() => t.remove(), 60000);
                    };
                }
            } 
            // If they log out, clean up the banner
            else if (!isLoggedIn && bannerInjected) {
                document.getElementById("trakl-ad-wrap")?.remove();
                bannerInjected = false;
            }
        }

        // Set up the watcher (It only triggers when the screen changes, zero network overhead)
        const observer = new MutationObserver(checkScreenForBanner);
        if (document.body) {
            observer.observe(document.body, { childList: true, subtree: true });
        }

        // Run it once on load just in case they are already logged in when the page refreshes
        setTimeout(checkScreenForBanner, 1000);

    } catch(e) {
        console.error("Trakl Ad Script Error:", e);
    }
})();
