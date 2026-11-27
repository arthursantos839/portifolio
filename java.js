
const loader = document.getElementById("loader");
const trail = document.querySelector(".fire-trail");
const sword = document.querySelector(".fire-sword");
const percentage = document.querySelector(".loading-percent");

if (loader && trail && sword && percentage) {

    let progress = 0;
    let finished = false;

    function updateLoading() {
        trail.style.width = progress + "%";
        sword.style.left = progress + "%";
        percentage.textContent = Math.floor(progress) + "%";
    }

    const timer = setInterval(() => {
        if (progress < 90) {
            progress += 1;
            updateLoading();
        }
    }, 50);

    function finishLoading() {
        if (finished) return;
        finished = true;

        clearInterval(timer);

        const finishTimer = setInterval(() => {
            progress = Math.min(progress + 2, 100);
            updateLoading();

            if (progress >= 100) {
                clearInterval(finishTimer);

                setTimeout(() => {
                    loader.classList.add("is-hidden");
                }, 400);
            }
        }, 30);
    }

    if (document.readyState === "complete") {
        finishLoading();
    } else {
        window.addEventListener("load", finishLoading, {
            once: true
        });
    }
}
