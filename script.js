const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function getSavedTheme() {
    try {
        return window.localStorage.getItem('theme');
    } catch (e) {
        return null;
    }
}

function saveTheme(theme) {
    try {
        window.localStorage.setItem('theme', theme);
    } catch (e) {}
}

// Check saved theme in browser
if (getSavedTheme() === 'dark') {
    body.classList.add('dark-mode');
    if (themeIcon) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
}

// Toggle Dark / Light Mode
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            if (themeIcon) {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
            }
            saveTheme('dark');
        } else {
            if (themeIcon) {
                themeIcon.classList.replace('fa-sun', 'fa-moon');
            }
            saveTheme('light');
        }
    });
}

// Mobile Hamburger Menu Toggle
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Active Link Underline on Click
const navItems = document.querySelectorAll('.nav-links li a');

navItems.forEach((link) => {
    link.addEventListener('click', () => {
        navItems.forEach((item) => item.classList.remove('active'));
        link.classList.add('active');
        if (navLinks) {
            navLinks.classList.remove('active');
        }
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

if (channelModal) {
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

    if (channelModalClose) {
        channelModalClose.addEventListener('click', closeChannelModal);
    }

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
}
