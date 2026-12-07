
/* =========================================================
   SHAGHAYEGH SHOJAEI | ENGINEERING PORTFOLIO
   Main JavaScript File
   ========================================================= */

'use strict';

// Run scripts after the HTML document has loaded.
document.addEventListener('DOMContentLoaded', () => {
    initMobileNavigation();
    initThemeToggle();
    initProjectFilters();
    initProjectDetails();
    initSkillFilters();
});


/* =========================================================
   1. MOBILE NAVIGATION
   ========================================================= */

function initMobileNavigation() {
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (!menuToggle || !mainNav) return;

    const mobileBreakpoint = window.matchMedia('(max-width: 760px)');

    function setMenuState(isOpen) {
        menuToggle.setAttribute('aria-expanded', String(isOpen));

        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );

        mainNav.classList.toggle('is-open', isOpen);
    }

    // Open and close the mobile menu.
    menuToggle.addEventListener('click', () => {
        const isOpen =
            menuToggle.getAttribute('aria-expanded') === 'true';

        setMenuState(!isOpen);
    });

    // Close menu after clicking a navigation link.
    mainNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            setMenuState(false);
        });
    });

    // Close menu with Escape key.
    document.addEventListener('keydown', (event) => {
        if (
            event.key === 'Escape' &&
            menuToggle.getAttribute('aria-expanded') === 'true'
        ) {
            setMenuState(false);
            menuToggle.focus();
        }
    });

    // Close menu when clicking outside the header.
    document.addEventListener('click', (event) => {
        if (
            mobileBreakpoint.matches &&
            menuToggle.getAttribute('aria-expanded') === 'true' &&
            !event.target.closest('.site-header')
        ) {
            setMenuState(false);
        }
    });

    // Reset navigation when switching to desktop layout.
    mobileBreakpoint.addEventListener('change', (event) => {
        if (!event.matches) {
            setMenuState(false);
        }
    });

    setMenuState(false);
}


/* =========================================================
   2. LIGHT / DARK THEME
   ========================================================= */

function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');

    if (!themeToggle) return;

    const themeIcon = themeToggle.querySelector('span');
    const storageKey = 'portfolio-theme';

    const systemPrefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
    );

    // Read the saved theme safely.
    function readSavedTheme() {
        try {
            const savedTheme = localStorage.getItem(storageKey);

            return savedTheme === 'light' || savedTheme === 'dark'
                ? savedTheme
                : null;

        } catch (error) {
            return null;
        }
    }

    // Apply the selected theme.
    function applyTheme(theme, savePreference = false) {
        const isDark = theme === 'dark';

        document.body.classList.toggle('dark-mode', isDark);

        themeToggle.setAttribute(
            'aria-pressed',
            String(isDark)
        );

        themeToggle.setAttribute(
            'aria-label',
            isDark ? 'Switch to light mode' : 'Switch to dark mode'
        );

        if (themeIcon) {
            themeIcon.textContent = isDark ? '☀' : '☾';
        }

        // Save the user's preference.
        if (savePreference) {
            try {
                localStorage.setItem(storageKey, theme);
            } catch (error) {
                // Theme still works even if storage is unavailable.
            }
        }
    }

    // Choose saved theme or follow system preference.
    const savedTheme = readSavedTheme();

    const initialTheme =
        savedTheme ||
        (systemPrefersDark.matches ? 'dark' : 'light');

    applyTheme(initialTheme);

    // Toggle theme when button is clicked.
    themeToggle.addEventListener('click', () => {
        const isCurrentlyDark =
            document.body.classList.contains('dark-mode');

        applyTheme(
            isCurrentlyDark ? 'light' : 'dark',
            true
        );
    });

    // Follow system preference until the user chooses manually.
    systemPrefersDark.addEventListener('change', (event) => {
        if (!readSavedTheme()) {
            applyTheme(event.matches ? 'dark' : 'light');
        }
    });
}


/* =========================================================
   3. PROJECT FILTERS
   ========================================================= */

function initProjectFilters() {
    const filterButtons = document.querySelectorAll(
        '.filter-buttons [data-filter]'
    );

    const projectContainer = document.getElementById(
        'projects-container'
    );

    if (!filterButtons.length || !projectContainer) return;

    const projectCards = projectContainer.querySelectorAll(
        '.project-card[data-category]'
    );

    if (!projectCards.length) return;

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const selectedFilter = button.dataset.filter;

            // Update active filter button.
            filterButtons.forEach((filterButton) => {
                const isActive = filterButton === button;

                filterButton.classList.toggle('active', isActive);

                filterButton.setAttribute(
                    'aria-pressed',
                    String(isActive)
                );
            });

            // Show or hide projects based on category.
            projectCards.forEach((card) => {
                const categories = card.dataset.category.split(/\s+/);

                const shouldShow =
                    selectedFilter === 'all' ||
                    categories.includes(selectedFilter);

                card.hidden = !shouldShow;
            });
        });
    });
}


/* =========================================================
   4. EXPANDABLE PROJECT DESCRIPTIONS
   ========================================================= */

function initProjectDetails() {
    const detailButtons = document.querySelectorAll(
        '.project-card .details-button'
    );

    if (!detailButtons.length) return;

    detailButtons.forEach((button, index) => {
        const projectCard = button.closest('.project-card');

        const description = projectCard?.querySelector(
            '.project-description'
        );

        if (!description) return;

        // Give each description a unique ID.
        if (!description.id) {
            description.id = `project-description-${index + 1}`;
        }

        // Connect button and description for accessibility.
        button.setAttribute('aria-controls', description.id);
        button.setAttribute('aria-expanded', 'false');

        button.textContent = 'Read details';

        // Expand or collapse project description.
        button.addEventListener('click', () => {
            const isExpanded =
                button.getAttribute('aria-expanded') === 'true';

            const nextExpandedState = !isExpanded;

            description.classList.toggle(
                'expanded',
                nextExpandedState
            );

            button.setAttribute(
                'aria-expanded',
                String(nextExpandedState)
            );

            button.textContent = nextExpandedState
                ? 'Show less'
                : 'Read details';
        });
    });
}


/* =========================================================
   5. SKILL CATEGORY FILTERS
   ========================================================= */

function initSkillFilters() {
    const skillFilterButtons = document.querySelectorAll(
        '.skill-filters [data-skill]'
    );

    const skillGroups = document.querySelectorAll(
        '.skill-group[data-category]'
    );

    if (!skillFilterButtons.length || !skillGroups.length) return;

    skillFilterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const selectedSkill = button.dataset.skill;

            // Update active skill filter.
            skillFilterButtons.forEach((filterButton) => {
                const isActive = filterButton === button;

                filterButton.classList.toggle('active', isActive);

                filterButton.setAttribute(
                    'aria-pressed',
                    String(isActive)
                );
            });

            // Show or hide skill categories.
            skillGroups.forEach((group) => {
                const shouldShow =
                    selectedSkill === 'all' ||
                    group.dataset.category === selectedSkill;

                group.hidden = !shouldShow;
            });
        });
    });
}
