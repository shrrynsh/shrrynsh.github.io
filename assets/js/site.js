/* Top bar: once the page has scrolled, it turns to silver glass (see
   #masthead.is-scrolled in site.css). On phones, where it takes more of the
   screen, it also slides out of view while the page is read downwards and
   comes back on any scroll up. */
(function () {
	var bar = document.getElementById("masthead");
	if (!bar) return;
	var lastY = window.scrollY;
	var queued = false;
	var phone = window.matchMedia("(max-width: 600px)");

	function update() {
		var y = window.scrollY;
		bar.classList.toggle("is-scrolled", y > 4);
		if (Math.abs(y - lastY) > 6) {
			var down = y > lastY;
			var past = y > bar.offsetHeight * 2;
			bar.classList.toggle("is-hidden", phone.matches && down && past && !bar.contains(document.activeElement));
			lastY = y;
		}
		queued = false;
	}

	window.addEventListener("scroll", function () {
		if (!queued) { queued = true; window.requestAnimationFrame(update); }
	}, { passive: true });
	bar.addEventListener("focusin", function () { bar.classList.remove("is-hidden"); });
	update();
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
