/* Petites décos de Noël : une guirlande sous l'en-tête et un bonnet sur le logo.
   S'affichent toutes seules du 1er décembre au 6 janvier (ou avec ?noel=1 pour tester). */
(function () {
  var d = new Date(), m = d.getMonth(), j = d.getDate();
  if (!(m === 11 || (m === 0 && j <= 6) || /[?&]noel=1/.test(location.search))) return;
  var css = ""
    + ".noel-guirlande{position:absolute;left:0;right:0;bottom:-11px;height:16px;pointer-events:none;z-index:2;overflow:hidden}"
    + ".noel-guirlande svg{display:block;width:100%;height:16px}"
    + ".noel-guirlande .b{animation:noelBrille 2.4s ease-in-out infinite}"
    + ".noel-guirlande .b:nth-child(3n){animation-delay:.8s}.noel-guirlande .b:nth-child(3n+1){animation-delay:1.6s}"
    + "@keyframes noelBrille{0%,100%{opacity:1}50%{opacity:.45}}"
    + "@media (prefers-reduced-motion:reduce){.noel-guirlande .b{animation:none}}"
    + ".logo{position:relative}"
    + ".noel-bonnet{position:absolute;left:-7px;top:-9px;width:26px;height:22px;transform:rotate(-24deg);pointer-events:none}"
    + ".noel-voeux{font-size:13px;font-weight:700;color:#14551f;background:#fff4d6;border-radius:999px;padding:4px 12px;white-space:nowrap}"
    + "@media (max-width:980px){.noel-voeux{display:none}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  function poser() {
    var h = document.querySelector(".header"); if (!h || h.querySelector(".noel-guirlande")) return;
    if (getComputedStyle(h).position === "static") h.style.position = "relative";
    var cols = ["#e63946", "#fbbb10", "#218034", "#2b6cd6"], n = 40, s = '<svg viewBox="0 0 1000 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 3 Q12.5 10 25 3 T50 3 T75 3 T100 3 T125 3 T150 3 T175 3 T200 3 T225 3 T250 3 T275 3 T300 3 T325 3 T350 3 T375 3 T400 3 T425 3 T450 3 T475 3 T500 3 T525 3 T550 3 T575 3 T600 3 T625 3 T650 3 T675 3 T700 3 T725 3 T750 3 T775 3 T800 3 T825 3 T850 3 T875 3 T900 3 T925 3 T950 3 T975 3 T1000 3" fill="none" stroke="#2d3b30" stroke-width="1.2" opacity=".55"/><g>';
    for (var i = 0; i < n; i++) s += '<ellipse class="b" cx="' + (12.5 + i * 25) + '" cy="10.5" rx="3.2" ry="4.6" fill="' + cols[i % 4] + '"/>';
    s += "</g></svg>";
    var g = document.createElement("div"); g.className = "noel-guirlande"; g.innerHTML = s; h.appendChild(g);
    var logo = h.querySelector(".logo");
    if (logo) { var b = document.createElement("span"); b.className = "noel-bonnet"; b.setAttribute("aria-hidden", "true");
      b.innerHTML = '<svg viewBox="0 0 26 22"><path d="M3 17 C6 7 13 1 22 4 C18 6 17 10 19 15 Z" fill="#d62839"/><rect x="1" y="15.5" width="20" height="5" rx="2.5" fill="#fff" stroke="#e5e5e5" stroke-width=".6"/><circle cx="22.5" cy="4.5" r="3" fill="#fff" stroke="#e5e5e5" stroke-width=".6"/></svg>';
      logo.appendChild(b); }
    var act = h.querySelector(".header__actions");
    if (act && !act.querySelector(".noel-voeux")) { var v = document.createElement("span"); v.className = "noel-voeux"; v.textContent = "🎄 Joyeuses fêtes !"; act.insertBefore(v, act.firstChild); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", poser); else poser();
})();
