/* Top bar: once the page has scrolled, it turns to silver glass (see
   #masthead.is-scrolled in site.css). On phones its links fold into a menu
   that the Menu button opens and closes. */
(function () {
	var bar = document.getElementById("masthead");
	if (!bar) return;
	var queued = false;

	function update() {
		bar.classList.toggle("is-scrolled", window.scrollY > 4);
		queued = false;
	}
	window.addEventListener("scroll", function () {
		if (!queued) { queued = true; window.requestAnimationFrame(update); }
	}, { passive: true });
	update();

	var button = bar.querySelector(".menu-toggle");
	if (!button) return;
	function setOpen(open) {
		bar.classList.toggle("menu-open", open);
		button.setAttribute("aria-expanded", open ? "true" : "false");
		button.textContent = open ? "Close" : "Menu";
	}
	button.addEventListener("click", function () { setOpen(!bar.classList.contains("menu-open")); });
	document.addEventListener("click", function (e) {
		if (bar.classList.contains("menu-open") && !bar.contains(e.target)) setOpen(false);
	});
	document.addEventListener("keydown", function (e) {
		if (e.key === "Escape" && bar.classList.contains("menu-open")) { setOpen(false); button.focus(); }
	});
	window.matchMedia("(max-width: 600px)").addEventListener("change", function () { setOpen(false); });
	window.addEventListener("pageshow", function () { setOpen(false); }); /* coming back to a cached page */
})();

/* Edges: when the page bounces past its top or bottom (macOS, iOS), the gap
   shows the colour behind the page. Keep it matched to whichever edge is
   nearer: the top bar's colour in the upper half, the footer's in the lower
   (html.near-end in site.css). On pages too short to scroll, follow the
   direction of the wheel. */
(function () {
	var root = document.documentElement;
	function edge() {
		var max = root.scrollHeight - window.innerHeight;
		if (max > 0) root.classList.toggle("near-end", window.scrollY > max / 2);
	}
	window.addEventListener("scroll", edge, { passive: true });
	window.addEventListener("resize", edge);
	window.addEventListener("wheel", function (e) {
		if (root.scrollHeight <= window.innerHeight + 1) root.classList.toggle("near-end", e.deltaY > 0);
	}, { passive: true });
	edge();
})();
