document.addEventListener("DOMContentLoaded", () => {
    const videos = document.querySelectorAll(".lazy-video");

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const video = entry.target;

            video.muted = true;
            video.playsInline = true;
            video.setAttribute("muted", "");
            video.setAttribute("playsinline", "");
            video.setAttribute("webkit-playsinline", "");

            video.querySelectorAll("source[data-src]").forEach(source => {
                source.src = source.dataset.src;
                source.removeAttribute("data-src");
            });

            video.load();

            const playVideo = () => {
                video.play().catch(() => {});
            };

            if (video.readyState >= 3) {
                playVideo();
            } else {
                video.addEventListener("canplay", playVideo, {
                    once: true
                });
            }

            observer.unobserve(video);
        });
    }, {
        rootMargin: "300px 0px",
        threshold: 0
    });

    videos.forEach(video => observer.observe(video));
});