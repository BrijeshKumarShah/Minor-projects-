// API base URL
const API_BASE = '/api/auth';

// DOM elements
const loginForm = document.getElementById('login-form');
const sessionSelect = document.getElementById('session');
const loginBtn = document.getElementById('login-btn');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing app');
    loadSessions();
    checkAuthStatus();
    setupQuickLogin();
});

// Load available sessions from backend
async function loadSessions() {
    try {
        console.log('Loading sessions from API...');
        
        const response = await fetch(`${API_BASE}/sessions`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Sessions data:', data);

        if (data.success) {
            populateSessionDropdown(data.sessions);
        } else {
            throw new Error(data.message || 'Failed to load sessions');
        }
    } catch (error) {
        console.error('Error loading sessions:', error);
        // Fallback to default sessions if API fails
        loadDefaultSessions();
        showNotification('Using default sessions', 'warning');
    }
}

// Populate session dropdown with data
function populateSessionDropdown(sessions) {
    console.log('Populating sessions dropdown:', sessions);
    
    // Clear existing options except the first one
    while (sessionSelect.options.length > 1) {
        sessionSelect.remove(1);
    }

    // Add new session options
    sessions.forEach(session => {
        const option = document.createElement('option');
        option.value = session.value;
        option.textContent = session.label;
        sessionSelect.appendChild(option);
    });
    
    console.log(`Loaded ${sessions.length} sessions`);
}

// Fallback to default sessions if API fails
function loadDefaultSessions() {
    const defaultSessions = [
        { value: '2020-21', label: '2020-21' },
        { value: '2021-22', label: '2021-22' },
        { value: '2022-23', label: '2022-23' },
        { value: '2023-24', label: '2023-24' },
        { value: '2024-25', label: '2024-25' }
    ];
    
    populateSessionDropdown(defaultSessions);
}

// Check if user is already authenticated
async function checkAuthStatus() {
    try {
        const response = await fetch(`${API_BASE}/check`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();

        if (data.success && data.authenticated) {
            console.log('User already authenticated, redirecting to dashboard');
            window.location.href = '/dashboard';
        }
    } catch (error) {
        console.error('Error checking auth status:', error);
    }
}

// Setup quick login buttons
function setupQuickLogin() {
    document.querySelectorAll('.quick-btn').forEach(button => {
        button.addEventListener('click', function() {
            const username = this.getAttribute('data-username');
            const password = this.getAttribute('data-password');
            const userType = this.getAttribute('data-usertype') || (username === 'admin' ? 'admin' : 'student');
            
            console.log(`Quick login: ${username}, type: ${userType}`);
            
            // Fill the form
            document.getElementById('user-type').value = userType;
            document.getElementById('username').value = username;
            document.getElementById('password').value = password;
            
            // Auto-select latest session
            if (sessionSelect.options.length > 1) {
                sessionSelect.selectedIndex = sessionSelect.options.length - 1;
            }
            
            showNotification(`Filled ${userType} credentials`, 'info');
        });
    });
}

// Form submission handler
loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    console.log('Form submitted');
    
    if (validateForm()) {
        await handleLogin();
    }
});

// Validate form
function validateForm() {
    const userType = document.getElementById('user-type').value;
    const session = document.getElementById('session').value;
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    const userTypeGroup = document.getElementById('user-type-group');
    const sessionGroup = document.getElementById('session-group');
    const usernameGroup = document.getElementById('username-group');
    const passwordGroup = document.getElementById('password-group');

    let isValid = true;
    let errorMessage = '';

    // Reset error states
    userTypeGroup.classList.remove('error');
    sessionGroup.classList.remove('error');
    usernameGroup.classList.remove('error');
    passwordGroup.classList.remove('error');

    // Validation checks
    if (!userType) {
        userTypeGroup.classList.add('error');
        errorMessage = 'Please select a user type';
        isValid = false;
    } else if (!session) {
        sessionGroup.classList.add('error');
        errorMessage = 'Please select a session';
        isValid = false;
    } else if (!username) {
        usernameGroup.classList.add('error');
        errorMessage = 'Username/FileNo is required';
        isValid = false;
    } else if (!password) {
        passwordGroup.classList.add('error');
        errorMessage = 'Password is required';
        isValid = false;
    }

    if (!isValid) {
        showNotification(errorMessage);
    }

    return isValid;
}

// Handle login
async function handleLogin() {
    const formData = new FormData(loginForm);
    const loginData = {
        userType: formData.get('userType'),
        session: formData.get('session'),
        username: formData.get('username'),
        password: formData.get('password')
    };

    console.log('Login attempt:', { 
        userType: loginData.userType, 
        session: loginData.session,
        username: loginData.username 
    });

    // Show loading state
    const btnText = loginBtn.querySelector('.btn-text');
    btnText.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
    loginBtn.disabled = true;

    try {
        const response = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(loginData)
        });

        const data = await response.json();
        console.log('Login response:', data);

        if (data.success) {
            showNotification('Login successful! Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = data.redirectUrl || '/dashboard';
            }, 1000);
        } else {
            showNotification(data.message || 'Login failed');
            resetLoginButton();
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Network error. Please try again.');
        resetLoginButton();
    }
}

// Reset login button state
function resetLoginButton() {
    const btnText = loginBtn.querySelector('.btn-text');
    btnText.innerHTML = 'Sign In';
    loginBtn.disabled = false;
}

// Show notification
function showNotification(message, type = 'error') {
    const notification = document.getElementById('error-notification');
    const notificationText = document.getElementById('notification-text');
    
    // Set notification type and icon
    notification.className = 'notification';
    let iconClass = 'fas fa-exclamation-circle';
    
    if (type === 'success') {
        notification.style.background = '#28a745';
        iconClass = 'fas fa-check-circle';
        notification.classList.add('success');
    } else if (type === 'warning') {
        notification.style.background = '#ffc107';
        notification.style.color = '#212529';
        iconClass = 'fas fa-exclamation-triangle';
        notification.classList.add('warning');
    } else if (type === 'info') {
        notification.style.background = '#17a2b8';
        iconClass = 'fas fa-info-circle';
        notification.classList.add('info');
    } else {
        notification.style.background = '#d9534f';
    }
    
    notification.innerHTML = `<i class="${iconClass}"></i><span id="notification-text">${message}</span>`;
    notification.classList.add('show');
    
    // Hide after appropriate time
    const hideTime = type === 'success' ? 2000 : 4000;
    setTimeout(() => {
        notification.classList.remove('show');
    }, hideTime);
}

// Toggle password visibility
document.getElementById('togglePassword').addEventListener('click', function() {
    const passwordInput = document.getElementById('password');
    const icon = this.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
        this.setAttribute('title', 'Hide password');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
        this.setAttribute('title', 'Show password');
    }
});

// Real-time validation
document.getElementById('username').addEventListener('input', function() {
    const usernameGroup = document.getElementById('username-group');
    if (this.value.trim()) {
        usernameGroup.classList.remove('error');
    }
});

document.getElementById('user-type').addEventListener('change', function() {
    const userTypeGroup = document.getElementById('user-type-group');
    if (this.value) {
        userTypeGroup.classList.remove('error');
    }
});

document.getElementById('session').addEventListener('change', function() {
    const sessionGroup = document.getElementById('session-group');
    if (this.value) {
        sessionGroup.classList.remove('error');
    }
});

document.getElementById('password').addEventListener('input', function() {
    const passwordGroup = document.getElementById('password-group');
    if (this.value) {
        passwordGroup.classList.remove('error');
    }
});

// Auto focus on username field when page loads
window.addEventListener('load', function() {
    document.getElementById('username').focus();
});

// Enter key to submit form
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('login-btn').click();
    }
});

// Debug info
console.log('App initialized successfully');