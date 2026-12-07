document.addEventListener("DOMContentLoaded", () => {
    const videos = document.querySelectorAll(".lazy-video");

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const video = entry.target;

            video.querySelectorAll("source[data-src]").forEach(source => {
                source.src = source.dataset.src;
                source.removeAttribute("data-src");
            });

            video.load();
            video.play().catch(() => {});

            observer.unobserve(video);
        });
    }, {
        rootMargin: "300px 0px",
        threshold: 0
    });

    videos.forEach(video => observer.observe(video));
});