(async function() {
    try {
        // 1. Check user session
        let isPro = false;
        let isLoggedIn = false;
        const r = await fetch("/api/session");
        
        if (r.ok) {
            const u = await r.json();
            // If the session has an email, they are logged in
            if (u.email) {
                isLoggedIn = true;
                const activeSub = !u.expirationTime || new Date(u.expirationTime).getTime() > Date.now();
                if ((u.attributes?.pro === true || u.attributes?.pro === "true") && activeSub) {
                    isPro = true;
                }
            }
        }

        // If user is Pro, exit completely (no ads anywhere)
        if (isPro) return;

        // Wait for the Traccar UI to fully render
        setTimeout(() => {
            // 2. Load Adsterra Social Bar (Shows for everyone unless Pro)
            const sb = document.createElement("script");
            sb.setAttribute("data-cfasync", "false");
            sb.src = "https://czernik.org/14/27c419339c841fcf2ae038498c7e78e0";
            document.body.appendChild(sb);

            // 3. Native Banner & Reward Button (Only shows if logged in)
            if (isLoggedIn) {
                const k = "trakl_nb_pause";
                const cd = 3600000; // 1 hour in milliseconds
                const last = parseInt(localStorage.getItem(k) || "0", 10);

                if (Date.now() - last >= cd) {
                    // Create wrapper
                    const wrap = document.createElement("div");
                    wrap.id = "trakl-ad-wrap";
                    wrap.style.cssText = "position:fixed;bottom:74px;left:12px;z-index:9998;max-width:270px;display:flex;flex-direction:column;align-items:flex-start;gap:6px;";
                    
                    // Create Unlock Button
                    const btn = document.createElement("a");
                    btn.href = "https://budgetezy.org/4/733680da1e67ae9d8d0703bfa4db5e02"; 
                    btn.target = "_blank";
                    btn.rel = "noopener noreferrer";
                    btn.textContent = "⏰ Remove Banner Ads (1h)"; 
                    btn.style.cssText = "background:#1565c0;color:#fff;padding:6px 12px;border-radius:18px;font:600 11px sans-serif;text-decoration:none;box-shadow:0 2px 6px rgba(0,0,0,0.35);cursor:pointer;";
                    
                    // Create Native Banner Container (Original Size)
                    const box = document.createElement("div");
                    box.id = "container-62102acca93982c9d4b88790af8be275";
                    box.style.cssText = "background:rgba(20,20,20,0.78);backdrop-filter:blur(4px);border-radius:10px;padding:4px;max-height:110px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.3);";
                    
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
                        
                        // Positioned low on the screen, above the nav bar
                        t.style.cssText = "position:fixed;bottom:60px;left:50%;transform:translateX(-50%);z-index:10000;background:#1b5e20;color:#fff;padding:12px 20px;border-radius:24px;font:600 13px sans-serif;box-shadow:0 4px 12px rgba(0,0,0,0.6);text-align:center;width:90%;max-width:350px;";
                        
                        document.body.appendChild(t);
                        
                        // Stay for exactly 1 minute (60,000 milliseconds)
                        setTimeout(() => t.remove(), 60000);
                    };
                }
            }
        }, 1000); 
    } catch(e) {
        console.error("Trakl Ad Script Error:", e);
    }
})();
