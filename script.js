const button = document.querySelector(".button");
button.addEventListener("mouseover", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    console.log(`X: ${x}, Y: ${y}`); // Debugging output
    button.style.setProperty("--posX", `${x}px`);
    button.style.setProperty("--posY", `${y}px`);
});

