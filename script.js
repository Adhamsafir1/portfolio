const name = "Adham Safir";
const nameContainer = document.querySelector(".name");

name.split("").forEach((letter, index) => {
    const span = document.createElement("span");
    span.textContent = letter;
    span.style.animationDelay = `${index * 0.1}s`;
    nameContainer.appendChild(span);
});

const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
});

function showImage(src) {
    const modal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    modalImage.src = src; // Set the image source
    modal.classList.add("active"); // Show the modal
}

function hideImage() {
    const modal = document.getElementById("imageModal");
    modal.classList.remove("active"); // Hide the modal
}

// Function to add glow effect
function addGlowEffect(event) {
    event.target.classList.add('glow');
}

// Function to remove glow effect
function removeGlowEffect(event) {
    event.target.classList.remove('glow');
}

// Function to show certificate in modal
function showCertificate(event) {
    const modal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    modalImage.src = event.target.src; // Set the image source
    modal.classList.add("active"); // Show the modal
}

// Add event listeners to all div elements with a white background
const whiteBackgroundElements = document.querySelectorAll('div[style*="background-color: white"], div[style*="background: white"]');
whiteBackgroundElements.forEach(div => {
    div.addEventListener('mouseover', addGlowEffect);
    div.addEventListener('mouseout', removeGlowEffect);
});

// Add event listeners to certificate items
const certificateItems = document.querySelectorAll('.certificate-item img');
certificateItems.forEach(item => {
    item.addEventListener('click', showCertificate);
});
