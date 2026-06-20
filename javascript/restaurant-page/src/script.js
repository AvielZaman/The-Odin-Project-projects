import "./styles.css";
import createHome from "./pages/home.js";
import createMenu from "./pages/menu.js";
import createContact from "./pages/contact.js";


const content = document.getElementById('content');

function loadPage(page) {
    content.innerHTML = "";
    content.appendChild(page());
}

document.getElementById('home').addEventListener('click', () => loadPage(createHome));
document.getElementById('menu').addEventListener('click', () => loadPage(createMenu));
document.getElementById('contact').addEventListener('click', () => loadPage(createContact));

// first load the home page
loadPage(createHome);