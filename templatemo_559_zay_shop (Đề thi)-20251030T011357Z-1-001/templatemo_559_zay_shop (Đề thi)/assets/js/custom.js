document.addEventListener("DOMContentLoaded", function() {
    const toggleBtn = document.getElementById("toggleBtn");
    const items = document.querySelector(".items");

    toggleBtn.addEventListener("click", function() {
        if (!items.classList.contains("hidden")) {
            // an
            items.classList.add("hidden");
            setTimeout(() => {
                items.style.display = "none";
            }, 500); 
        } else {
            // ihien
            items.style.display = "flex";
            setTimeout(() => {
                items.classList.remove("hidden");
            }, 50);
        }
    });
});



