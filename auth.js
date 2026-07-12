// Customer Authentication Module for Laxmi Hospitals
document.addEventListener('DOMContentLoaded', () => {
    // 1. Inject the Auth Modal HTML into the body
    const modalHTML = `
    <!-- Authentication Modal -->
    <div id="auth-modal" class="fixed inset-0 z-[100] bg-black/50 backdrop-blur-md hidden items-center justify-center p-4 transition-all duration-300">
        <div class="glass-panel w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-primary-container/20 bg-white/95 dark:bg-primary/95 text-on-surface dark:text-inverse-on-surface transform transition-transform duration-300 scale-95 opacity-0 relative p-8" id="auth-modal-content">
            <!-- Close button -->
            <button id="auth-modal-close" class="absolute top-4 right-4 p-2 text-primary dark:text-primary-fixed hover:bg-surface-variant dark:hover:bg-primary-container rounded-full transition-all" aria-label="Close Modal">
                <span class="material-symbols-outlined">close</span>
            </button>

            <!-- Tabs -->
            <div class="flex border-b border-outline-variant/30 mb-6">
                <button id="tab-login" type="button" class="w-1/2 pb-3 font-label-md text-label-md border-b-2 border-secondary text-primary dark:text-secondary-fixed font-bold">Sign In</button>
                <button id="tab-register" type="button" class="w-1/2 pb-3 font-label-md text-label-md border-b-2 border-transparent text-on-surface-variant dark:text-on-tertiary-container hover:text-primary transition-all">Sign Up</button>
            </div>

            <!-- Login Form -->
            <form id="login-form" class="space-y-4">
                <div class="flex flex-col gap-1.5">
                    <label class="font-label-md text-label-md text-on-surface-variant dark:text-on-tertiary-container">Email Address</label>
                    <input type="email" id="login-email" required class="bg-surface-container-low dark:bg-primary-container/50 border border-outline-variant/30 rounded-xl py-3 px-4 text-body-md focus:outline-none focus:ring-2 focus:ring-secondary dark:text-white" placeholder="name@example.com"/>
                </div>
                <div class="flex flex-col gap-1.5">
                    <label class="font-label-md text-label-md text-on-surface-variant dark:text-on-tertiary-container">Password</label>
                    <input type="password" id="login-password" required class="bg-surface-container-low dark:bg-primary-container/50 border border-outline-variant/30 rounded-xl py-3 px-4 text-body-md focus:outline-none focus:ring-2 focus:ring-secondary dark:text-white" placeholder="••••••••"/>
                </div>
                <div id="login-error" class="text-error text-caption hidden font-semibold"></div>
                <button type="submit" class="w-full bg-secondary text-on-secondary py-3 rounded-xl font-label-md text-center block hover:opacity-90 active:scale-95 transition-all mt-6">Sign In</button>
            </form>

            <!-- Register Form -->
            <form id="register-form" class="space-y-4 hidden">
                <div class="flex flex-col gap-1.5">
                    <label class="font-label-md text-label-md text-on-surface-variant dark:text-on-tertiary-container">Full Name</label>
                    <input type="text" id="register-name" required class="bg-surface-container-low dark:bg-primary-container/50 border border-outline-variant/30 rounded-xl py-3 px-4 text-body-md focus:outline-none focus:ring-2 focus:ring-secondary dark:text-white" placeholder="John Doe"/>
                </div>
                <div class="flex flex-col gap-1.5">
                    <label class="font-label-md text-label-md text-on-surface-variant dark:text-on-tertiary-container">Email Address</label>
                    <input type="email" id="register-email" required class="bg-surface-container-low dark:bg-primary-container/50 border border-outline-variant/30 rounded-xl py-3 px-4 text-body-md focus:outline-none focus:ring-2 focus:ring-secondary dark:text-white" placeholder="name@example.com"/>
                </div>
                <div class="flex flex-col gap-1.5">
                    <label class="font-label-md text-label-md text-on-surface-variant dark:text-on-tertiary-container">Phone Number</label>
                    <input type="tel" id="register-phone" required class="bg-surface-container-low dark:bg-primary-container/50 border border-outline-variant/30 rounded-xl py-3 px-4 text-body-md focus:outline-none focus:ring-2 focus:ring-secondary dark:text-white" placeholder="9876543210"/>
                </div>
                <div class="flex flex-col gap-1.5">
                    <label class="font-label-md text-label-md text-on-surface-variant dark:text-on-tertiary-container">Password</label>
                    <input type="password" id="register-password" required class="bg-surface-container-low dark:bg-primary-container/50 border border-outline-variant/30 rounded-xl py-3 px-4 text-body-md focus:outline-none focus:ring-2 focus:ring-secondary dark:text-white" placeholder="••••••••"/>
                </div>
                <div id="register-error" class="text-error text-caption hidden font-semibold"></div>
                <button type="submit" class="w-full bg-secondary text-on-secondary py-3 rounded-xl font-label-md text-center block hover:opacity-90 active:scale-95 transition-all mt-6">Create Account</button>
            </form>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const authModal = document.getElementById('auth-modal');
    const authModalContent = document.getElementById('auth-modal-content');
    const authModalClose = document.getElementById('auth-modal-close');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const loginError = document.getElementById('login-error');
    const registerError = document.getElementById('register-error');

    // 2. Open and Close Modal Functions
    window.openAuthModal = function() {
        // Close mobile drawer menu if open
        const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
        if (mobileMenuDrawer) {
            mobileMenuDrawer.classList.add('hidden');
            mobileMenuDrawer.classList.remove('flex');
        }

        authModal.classList.remove('hidden');
        authModal.classList.add('flex');
        setTimeout(() => {
            authModalContent.classList.remove('scale-95', 'opacity-0');
            authModalContent.classList.add('scale-100', 'opacity-100');
        }, 10);
    };

    window.closeAuthModal = function() {
        authModalContent.classList.remove('scale-100', 'opacity-100');
        authModalContent.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            authModal.classList.remove('flex');
            authModal.classList.add('hidden');
            // Reset forms and errors
            loginForm.reset();
            registerForm.reset();
            loginError.classList.add('hidden');
            registerError.classList.add('hidden');
        }, 300);
    };

    if (authModalClose) {
        authModalClose.addEventListener('click', closeAuthModal);
    }
    if (authModal) {
        authModal.addEventListener('click', (e) => {
            if (e.target === authModal) closeAuthModal();
        });
    }

    // 3. Tab switching inside Modal
    tabLogin.addEventListener('click', () => {
        tabLogin.className = "w-1/2 pb-3 font-label-md text-label-md border-b-2 border-secondary text-primary dark:text-secondary-fixed font-bold";
        tabRegister.className = "w-1/2 pb-3 font-label-md text-label-md border-b-2 border-transparent text-on-surface-variant dark:text-on-tertiary-container hover:text-primary transition-all";
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        registerError.classList.add('hidden');
    });

    tabRegister.addEventListener('click', () => {
        tabRegister.className = "w-1/2 pb-3 font-label-md text-label-md border-b-2 border-secondary text-primary dark:text-secondary-fixed font-bold";
        tabLogin.className = "w-1/2 pb-3 font-label-md text-label-md border-b-2 border-transparent text-on-surface-variant dark:text-on-tertiary-container hover:text-primary transition-all";
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
        loginError.classList.add('hidden');
    });

    // Helper: Initials generator
    function getInitials(name) {
        return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    }

    // Helper: Get users database
    function getUsers() {
        return JSON.parse(localStorage.getItem('laxmi_users') || '[]');
    }

    // Helper: Save users database
    function saveUsers(users) {
        localStorage.setItem('laxmi_users', JSON.stringify(users));
    }

    // 4. Register Form Submission Handler
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        registerError.classList.add('hidden');

        const name = document.getElementById('register-name').value.trim();
        const email = document.getElementById('register-email').value.trim().toLowerCase();
        const phone = document.getElementById('register-phone').value.trim();
        const password = document.getElementById('register-password').value;

        if (!name || !email || !phone || !password) {
            registerError.textContent = "Please fill in all details.";
            registerError.classList.remove('hidden');
            return;
        }

        const users = getUsers();
        if (users.some(u => u.email === email)) {
            registerError.textContent = "Email is already registered.";
            registerError.classList.remove('hidden');
            return;
        }

        const newUser = { name, email, phone, password };
        users.push(newUser);
        saveUsers(users);

        // Login automatically
        localStorage.setItem('laxmi_currentUser', JSON.stringify(newUser));
        closeAuthModal();
        updateUI();
        autofillBookingForm();
    });

    // 5. Login Form Submission Handler
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        loginError.classList.add('hidden');

        const email = document.getElementById('login-email').value.trim().toLowerCase();
        const password = document.getElementById('login-password').value;

        const users = getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            loginError.textContent = "Invalid email or password.";
            loginError.classList.remove('hidden');
            return;
        }

        localStorage.setItem('laxmi_currentUser', JSON.stringify(user));
        closeAuthModal();
        updateUI();
        autofillBookingForm();
    });

    // 6. User Dropdown Dropdown Click Outside
    window.addEventListener('click', (e) => {
        const dropdown = document.getElementById('user-menu-dropdown');
        const menuBtn = document.getElementById('user-menu-btn');
        if (dropdown && menuBtn) {
            if (!menuBtn.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.classList.add('hidden');
            }
        }
    });

    // 7. Dynamic User Interface Rendering
    function updateUI() {
        const desktopContainer = document.getElementById('auth-buttons-container');
        const mobileContainer = document.getElementById('mobile-auth-container');
        const currentUser = JSON.parse(localStorage.getItem('laxmi_currentUser'));

        if (currentUser) {
            const initials = getInitials(currentUser.name);

            // Populating Desktop Navbar
            if (desktopContainer) {
                desktopContainer.innerHTML = `
                <div class="relative">
                    <button id="user-menu-btn" class="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-bold font-label-md hover:opacity-90 active:scale-95 transition-all outline-none border-2 border-white/20">
                        ${initials}
                    </button>
                    <div id="user-menu-dropdown" class="absolute right-0 mt-2.5 w-60 rounded-2xl glass-panel bg-white/95 dark:bg-primary/95 shadow-xl border border-white/20 dark:border-primary-container/20 py-2 hidden z-50 animate-fade-in">
                        <div class="px-4 py-3 border-b border-outline-variant/30">
                            <p class="font-label-md text-primary dark:text-primary-fixed font-bold leading-none mb-1 text-left">${currentUser.name}</p>
                            <p class="text-caption text-on-surface-variant dark:text-on-tertiary-container leading-none truncate text-left">${currentUser.email}</p>
                        </div>
                        <a href="book.html" class="flex items-center gap-2.5 px-4 py-3 text-body-md hover:bg-surface-variant/50 dark:hover:bg-primary-container/50 text-on-surface dark:text-inverse-on-surface transition-colors">
                            <span class="material-symbols-outlined text-[20px] text-secondary dark:text-secondary-fixed">calendar_today</span> Book Appointment
                        </a>
                        <button id="sign-out-btn" class="w-full flex items-center gap-2.5 px-4 py-3 text-body-md hover:bg-surface-variant/50 dark:hover:bg-primary-container/50 text-error text-left transition-colors font-medium">
                            <span class="material-symbols-outlined text-[20px]">logout</span> Sign Out
                        </button>
                    </div>
                </div>
                `;

                // Add Toggle functionality
                const userMenuBtn = document.getElementById('user-menu-btn');
                const userMenuDropdown = document.getElementById('user-menu-dropdown');
                if (userMenuBtn && userMenuDropdown) {
                    userMenuBtn.addEventListener('click', () => {
                        userMenuDropdown.classList.toggle('hidden');
                    });
                }

                // Add Sign Out handler
                const signOutBtn = document.getElementById('sign-out-btn');
                if (signOutBtn) {
                    signOutBtn.addEventListener('click', logout);
                }
            }

            // Populating Mobile Menu
            if (mobileContainer) {
                mobileContainer.innerHTML = `
                <div class="bg-surface-container/50 dark:bg-primary-container/30 p-4 rounded-2xl border border-outline-variant/20 mb-2">
                    <p class="font-label-md text-primary dark:text-primary-fixed font-bold truncate">${currentUser.name}</p>
                    <p class="text-caption text-on-surface-variant dark:text-on-tertiary-container truncate mb-1">${currentUser.email}</p>
                </div>
                <a href="book.html" class="bg-secondary text-on-secondary py-3 rounded-xl font-label-md text-center block">
                    Book Appointment
                </a>
                <button id="mobile-sign-out-btn" class="border border-error/30 text-error py-3 rounded-xl font-label-md text-center block w-full hover:bg-error/5 transition-all">
                    Sign Out
                </button>
                `;

                const mobileSignOut = document.getElementById('mobile-sign-out-btn');
                if (mobileSignOut) {
                    mobileSignOut.addEventListener('click', logout);
                }
            }

        } else {
            // Render Guests view
            if (desktopContainer) {
                desktopContainer.innerHTML = `
                <button onclick="openAuthModal()" class="font-label-md text-label-md text-on-surface-variant hover:text-secondary dark:text-on-tertiary-container dark:hover:text-secondary-fixed transition-colors flex items-center gap-1.5">
                    <span class="material-symbols-outlined text-[20px]">login</span> Sign In
                </button>
                <a href="book.html" class="bg-secondary text-on-secondary px-6 py-2 rounded-full font-label-md hover:opacity-90 active:scale-95 transition-all text-center block">
                    Book Appointment
                </a>
                `;
            }

            if (mobileContainer) {
                mobileContainer.innerHTML = `
                <button onclick="openAuthModal()" class="border border-secondary/35 text-secondary dark:border-secondary-fixed/35 dark:text-secondary-fixed py-3 rounded-xl font-label-md text-center block w-full hover:bg-secondary/5 transition-all flex items-center justify-center gap-1.5">
                    <span class="material-symbols-outlined text-[20px]">login</span> Sign In / Sign Up
                </button>
                <a href="book.html" class="bg-secondary text-on-secondary py-3 rounded-xl font-label-md text-center block">
                    Book Appointment
                </a>
                `;
            }
        }
    }

    // 8. Sign Out action
    function logout() {
        localStorage.removeItem('laxmi_currentUser');
        updateUI();
        // Clear fields on book.html if logging out
        if (window.location.pathname.endsWith('book.html')) {
            const nameInput = document.getElementById('input-name');
            const phoneInput = document.getElementById('input-phone');
            const emailInput = document.getElementById('input-email');
            const fillBadge = document.getElementById('autofill-badge');

            if (nameInput) nameInput.value = '';
            if (phoneInput) phoneInput.value = '';
            if (emailInput) emailInput.value = '';
            if (fillBadge) fillBadge.classList.add('hidden');
        }
        window.location.reload();
    }

    // 9. Autofill Booking Form fields
    function autofillBookingForm() {
        if (!window.location.pathname.endsWith('book.html')) return;

        const currentUser = JSON.parse(localStorage.getItem('laxmi_currentUser'));
        if (currentUser) {
            const nameInput = document.getElementById('input-name');
            const phoneInput = document.getElementById('input-phone');
            const emailInput = document.getElementById('input-email');

            if (nameInput) nameInput.value = currentUser.name;
            if (phoneInput) phoneInput.value = currentUser.phone;
            if (emailInput) emailInput.value = currentUser.email;

            // Add visual autofill indicator
            let fillBadge = document.getElementById('autofill-badge');
            if (!fillBadge) {
                const badgeHTML = `
                <div id="autofill-badge" class="col-span-full bg-secondary-container/40 dark:bg-secondary-fixed-dim/10 border border-secondary/20 rounded-xl p-3 flex items-center gap-2 mb-2 text-secondary dark:text-secondary-fixed text-caption font-semibold">
                    <span class="material-symbols-outlined text-[18px]">verified_user</span>
                    <span>Autofilled from your secure member profile.</span>
                </div>
                `;
                const step1Grid = document.getElementById('step-1-fields');
                if (step1Grid) {
                    step1Grid.insertAdjacentHTML('afterbegin', badgeHTML);
                }
            } else {
                fillBadge.classList.remove('hidden');
            }
        }
    }

    // Execute immediately on load
    updateUI();
    autofillBookingForm();
});
