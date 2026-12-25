window.onerror = function (msg, url, line) {
    alert("JS Error: " + msg + " (Line " + line + ")");
};
document.body.style.borderTop = "8px solid red";

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

// Check saved theme in browser
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeIcon.classList.replace("fa-moon", "fa-sun");
}

// Toggle Dark / Light Mode
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

// Mobile Hamburger Menu Toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Active Link Underline on Click
const navItems = document.querySelectorAll('.nav-links li a');

navItems.forEach(link => {
    link.addEventListener('click', () => {
        // 1. Pehle sabhi links se 'active' class hatao
        navItems.forEach(item => item.classList.remove('active'));
        
        // 2. Jis link par click hua hai, sirf uspar 'active' class lagao
        link.classList.add('active');
        
        // 3. Mobile menu agar khula ho toh use band kar do
        navLinks.classList.remove('active');
    });
});


// Our Channels Read More Pop-up Modal
const channelModal = document.getElementById('channelModal');
const channelModalClose = document.getElementById('channelModalClose');
const modalChannelMedia = document.getElementById('modalChannelMedia');
const modalChannelTitle = document.getElementById('modalChannelTitle');
const modalChannelHandle = document.getElementById('modalChannelHandle');
const modalChannelDetails = document.getElementById('modalChannelDetails');
const modalChannelLink = document.getElementById('modalChannelLink');
const channelReadButtons = document.querySelectorAll('.channel-read-btn');

channelReadButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const { title, handle, logo, icon, details, link, linkLabel } = btn.dataset;

        modalChannelMedia.innerHTML = '';
        modalChannelMedia.classList.toggle('upcoming-avatar', !logo);

        if (logo) {
            const img = document.createElement('img');
            img.src = logo;
            img.alt = title;
            modalChannelMedia.appendChild(img);
        } else {
            const iconEl = document.createElement('i');
            iconEl.className = icon || 'fas fa-tv';
            modalChannelMedia.appendChild(iconEl);
        }

        modalChannelTitle.textContent = title;
        modalChannelHandle.textContent = handle;
        modalChannelDetails.textContent = details;
        if (link) {
            modalChannelLink.href = link;
            modalChannelLink.querySelector('span').textContent = linkLabel || 'Visit Channel';
            modalChannelLink.style.display = 'inline-flex';
        } else {
            modalChannelLink.style.display = 'none';
        }

        channelModal.classList.add('open');
        channelModal.setAttribute('aria-hidden', 'false');
    });
});

function closeChannelModal() {
    channelModal.classList.remove('open');
    channelModal.setAttribute('aria-hidden', 'true');
}

channelModalClose.addEventListener('click', closeChannelModal);
channelModal.addEventListener('click', (e) => {
    if (e.target === channelModal) {
        closeChannelModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && channelModal.classList.contains('open')) {
        closeChannelModal();
    }
});


