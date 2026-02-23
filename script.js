const container = document.getElementById("container");
const button = document.getElementById("gridBtn");

// Create Grid Function
function createGrid(size) {
    container.innerHTML = "";

    const squareSize = 600 / size;

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");

        square.style.width = squareSize + "px";
        square.style.height = squareSize + "px";

        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = getRandomColor();
        });

        container.appendChild(square);
    }
}

// Random Color Function
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

// Button Event
button.addEventListener("click", () => {
    let size = prompt("Enter grid size (max 100):");

    if (size === null) return;

    size = parseInt(size);

    if (isNaN(size) || size <= 0) {
        alert("Please enter a valid number!");
        return;
    }

    if (size > 100) size = 100;

    createGrid(size);
});

// Default Grid
createGrid(16);