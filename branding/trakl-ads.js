(async function() {
    // Wait 1 second to make sure the page is drawn
    setTimeout(() => {
        
        // 1. Load Social Bar
        const sb = document.createElement("script");
        sb.setAttribute("data-cfasync", "false");
        sb.src = "https://czernik.org/14/27c419339c841fcf2ae038498c7e78e0";
        document.body.appendChild(sb);

        // 2. Create the Banner Wrapper
        const wrap = document.createElement("div");
        wrap.id = "trakl-ad-wrap";
        wrap.style.cssText = "position:fixed;bottom:74px;left:12px;z-index:9998;max-width:270px;display:flex;flex-direction:column;align-items:flex-start;gap:6px;";
        
        // 3. Create the Unlock Button
        const btn = document.createElement("a");
        btn.href = "https://budgetezy.org/4/733680da1e67ae9d8d0703bfa4db5e02"; 
        btn.target = "_blank";
        btn.rel = "noopener noreferrer";
        btn.textContent = "⏰ Remove Banner Ads (1h)"; 
        btn.style.cssText = "background:#1565c0;color:#fff;padding:6px 12px;border-radius:18px;font:600 11px sans-serif;text-decoration:none;box-shadow:0 2px 6px rgba(0,0,0,0.35);cursor:pointer;";
        
        // 4. Create the Native Banner Container
        const box = document.createElement("div");
        box.id = "container-62102acca93982c9d4b88790af8be275";
        box.style.cssText = "background:rgba(20,20,20,0.78);backdrop-filter:blur(4px);border-radius:10px;padding:4px;max-height:110px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.3);";
        
        // 5. Put it all together
        wrap.appendChild(btn);
        wrap.appendChild(box);
        document.body.appendChild(wrap);

        // 6. Load the Native Banner Script
        const nb = document.createElement("script");
        nb.async = true;
        nb.setAttribute("fetchpriority", "high");
        nb.setAttribute("data-cfasync", "false");
        nb.src = "https://czernik.org/21/62102acca93982c9d4b88790af8be275";
        document.body.appendChild(nb);

        // 7. The Button Click Logic (Just removes the ad for 1 hour)
        btn.onclick = function() {
            localStorage.setItem("trakl_nb_pause", Date.now().toString());
            wrap.remove();
            
            const t = document.createElement("div");
            t.textContent = "✅ Thank you! Banner ads paused for 1 hour.";
            t.style.cssText = "position:fixed;bottom:60px;left:50%;transform:translateX(-50%);z-index:10000;background:#1b5e20;color:#fff;padding:12px 20px;border-radius:24px;font:600 13px sans-serif;box-shadow:0 4px 12px rgba(0,0,0,0.6);text-align:center;width:90%;max-width:350px;";
            document.body.appendChild(t);
            setTimeout(() => t.remove(), 60000);
        };

    }, 1000);
})();
