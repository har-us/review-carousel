
const reviews = [
    {
        id: 1,
        name: "borjin huu",
        job: "web dev",
        text: "web dev",
        img: "./person_1.webp"
    },
    {
        id: 2,
        name: "chinba",
        job: "backend",
        text: "hacker",
        img: "./person_2.webp"
    },
    {
        id: 3,
        name: "ulzii",
        job: "hacker",
        text: "chebe",
        img: "./person_3.webp"
    }
];

const img = document.getElementById("person-img");
const author = document.getElementById("author");
const job = document.getElementById("job");
const info = document.getElementById("info");

const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const randomBtn = document.querySelector(".random-btn");

let currentItem = 0;

function showPerson(person) {
    const item = reviews[person];

    img.src = item.img;
    author.textContent = item.name;
    job.textContent = item.job;
    info.textContent = item.text;
}

// Next
nextBtn.addEventListener("click", function() {
    currentItem++;

    if (currentItem > reviews.length - 1) {
        currentItem = 0;
    }

    showPerson(currentItem);
});

// Previous
prevBtn.addEventListener("click", function() {
    currentItem--;

    if (currentItem < 0) {
        currentItem = reviews.length - 1;
    }

    showPerson(currentItem);
});

// Random
randomBtn.addEventListener("click", function() {
    let randomNumber;

    do {
        randomNumber = Math.floor(Math.random() * reviews.length);
    } while (randomNumber === currentItem);

    currentItem = randomNumber;
    showPerson(currentItem);
});

// Initial review
showPerson(currentItem);
