// =========================
// DARK MODE
// =========================

const darkModeBtn = document.getElementById("darkModeBtn");

if (darkModeBtn) {
darkModeBtn.addEventListener("click", () => {
document.body.classList.toggle("dark");
});
}

// =========================
// IMAGE SLIDER
// =========================

const sliderImage = document.getElementById("slider-image");

if (sliderImage) {

```
const images = [
    "images/slider1.jpg",
    "images/slider2.jpg",
    "images/slider3.jpg"
];

let currentIndex = 0;

setInterval(() => {

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    sliderImage.src = images[currentIndex];

}, 3000);
```

}

// =========================
// BOOK SEARCH
// =========================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

```
searchInput.addEventListener("keyup", () => {

    const value =
        searchInput.value.toLowerCase();

    const books =
        document.querySelectorAll(".book");

    books.forEach(book => {

        const title =
            book.dataset.title.toLowerCase();

        if (title.includes(value)) {
            book.style.display = "block";
        }
        else {
            book.style.display = "none";
        }

    });

});
```

}

// =========================
// CATEGORY FILTER
// =========================

const filterButtons =
document.querySelectorAll(".filter-btn");

const categoryBooks =
document.querySelectorAll(".category-book");

if (filterButtons.length > 0) {

```
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter =
            button.dataset.filter;

        categoryBooks.forEach(book => {

            if (
                filter === "all" ||
                book.dataset.category === filter
            ) {

                book.style.display = "block";

            }
            else {

                book.style.display = "none";

            }

        });

    });

});
```

}

// =========================
// CONTACT FORM VALIDATION
// =========================

const contactForm =
document.getElementById("contactForm");

if (contactForm) {

```
contactForm.addEventListener("submit",
function (e) {

    e.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const subject =
        document.getElementById("subject").value.trim();

    const message =
        document.getElementById("message").value.trim();

    const successMessage =
        document.getElementById("successMessage");

    if (
        name === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ) {

        alert("Please fill in all fields.");

        return;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email.");

        return;
    }

    successMessage.textContent =
        "Message Sent Successfully!";

    contactForm.reset();

});
```

}
