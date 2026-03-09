// Expand map to fullscreen and make title overlay adjust on scroll
window.addEventListener('scroll', function () {
	const title = document.getElementById('map-title');
	if (!title) return;
	if (window.scrollY > 30) {
		title.classList.add('scrolled');
	} else {
		title.classList.remove('scrolled');
	}
});