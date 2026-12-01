(async function() {
    try {
        // 1. Check if user is "Pro" or has an active subscription
        const r = await fetch("/api/session");
        if (r.ok) {
            const u = await r.json();
            const activeSub = !u.expirationTime || new Date(u.expirationTime).getTime() > Date.now();
            if ((u.attributes?.pro === true || u.attributes?.pro === "true") && activeSub) {
                return; // User is Pro, exit and show no ads
            }
        }

        // Wait for the Traccar UI to fully render
        setTimeout(() => {
            // 2. Load Adsterra Social Bar
            const sb = document.createElement("script");
            sb.setAttribute("data-cfasync", "false");
            sb.src = "https://czernik.org/14/27c419339c841fcf2ae038498c7e78e0";
            document.body.appendChild(sb);

            // 3. Native Banner Logic (1-hour pause)
            const k = "trakl_nb_pause";
            const cd = 3600000; // 1 hour in milliseconds (changed from 2 hours)
            const last = parseInt(localStorage.getItem(k) || "0", 10);

            if (Date.now() - last >= cd) {
                // Create wrapper
                const wrap = document.createElement("div");
                wrap.id = "trakl-ad-wrap";
                wrap.style.cssText = "position:fixed;bottom:80px;left:12px;z-index:9998;max-width:320px;display:flex;flex-direction:column;align-items:flex-start;gap:6px;";
                
                // Create Unlock Button
                const btn = document.createElement("a");
                btn.href = "https://budgetezy.org/4/733680da1e67ae9d8d0703bfa4db5e02"; 
                btn.target = "_blank";
                btn.rel = "noopener noreferrer";
                btn.textContent = "⏰ Remove Banner Ads (1h)"; // Changed text to 1h
                btn.style.cssText = "background:#1565c0;color:#fff;padding:8px 14px;border-radius:18px;font:600 12px sans-serif;text-decoration:none;box-shadow:0 2px 6px rgba(0,0,0,0.35);cursor:pointer;";
                
                // Create Native Banner Container (Made bigger)
                const box = document.createElement("div");
                box.id = "container-62102acca93982c9d4b88790af8be275";
                box.style.cssText = "background:rgba(20,20,20,0.9);backdrop-filter:blur(4px);border-radius:10px;padding:6px;width:100%;min-height:250px;box-shadow:0 2px 8px rgba(0,0,0,0.5);display:flex;justify-content:center;align-items:center;";
                
                wrap.appendChild(btn);
                wrap.appendChild(box);
                document.body.appendChild(wrap);

                // Load Adsterra Native Banner Script
                const nb = document.createElement("script");
                nb.async = true;
                nb.setAttribute("fetchpriority", "high");
                nb.setAttribute("data-cfasync", "false");
                nb.src = "https://czernik.org/21/62102acca93982c9d4b88790af8be275";
                document.body.appendChild(nb);

                // Button Click Handler (Pause Ads)
                btn.onclick = function() {
                    localStorage.setItem(k, Date.now().toString());
                    wrap.remove();
                    
                    // Show Success Toast Message
                    const t = document.createElement("div");
                    t.textContent = "✅ Thank you! Banner ads paused for 1 hour.";
                    
                    // Positioned low on the screen, above the nav bar, so it doesn't block the map
                    t.style.cssText = "position:fixed;bottom:60px;left:50%;transform:translateX(-50%);z-index:10000;background:#1b5e20;color:#fff;padding:12px 20px;border-radius:24px;font:600 13px sans-serif;box-shadow:0 4px 12px rgba(0,0,0,0.6);text-align:center;width:90%;max-width:350px;";
                    
                    document.body.appendChild(t);
                    
                    // Stay for 30 seconds
                    setTimeout(() => t.remove(), 30000);
                };
            }
        }, 1000); 
    } catch(e) {
        console.error("Trakl Ad Script Error:", e);
    }
})();
