// Authentication Logic

document.addEventListener('DOMContentLoaded', () => {
    // Check if already logged in
    if (isLoggedIn() && (window.location.pathname.includes('index.html') || window.location.pathname.includes('register.html') || window.location.pathname === '/')) {
        window.location.href = 'dashboard.html';
        return;
    }

    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Registration Form Handler
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
});

function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');

    // Validation
    if (!validateEmail(email)) {
        showToast('Invalid Email', 'Please enter a valid email address', 'error');
        return;
    }

    if (!validatePassword(password)) {
        showToast('Invalid Password', 'Password must be at least 6 characters', 'error');
        return;
    }

    // Mock login - In production, this would call your API
    const users = Storage.get('users', []);
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Remove password before storing in session
        const { password, ...userWithoutPassword } = user;
        setCurrentUser(userWithoutPassword);
        
        showToast('Welcome Back!', `Logged in successfully as ${user.name}`, 'success');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        // For demo purposes, create a default user
        const defaultUser = {
            id: Date.now(),
            name: 'John Doe',
            email: email,
            password: password,
            gender: 'male',
            age: 28,
            weight: 75,
            height: 175,
            activityLevel: 'moderate',
            dietType: 'non-veg',
            isAdmin: email === 'admin@diet.com'
        };

        // Save to users list
        users.push(defaultUser);
        Storage.set('users', users);

        // Login the user
        const { password: pwd, ...userWithoutPassword } = defaultUser;
        setCurrentUser(userWithoutPassword);

        showToast('Welcome!', 'Login successful', 'success');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    
    // Get form values
    const userData = {
        id: Date.now(),
        name: formData.get('fullName'),
        email: formData.get('email'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
        gender: formData.get('gender'),
        age: parseInt(formData.get('age')),
        weight: parseFloat(formData.get('weight')),
        height: parseInt(formData.get('height')),
        activityLevel: formData.get('activityLevel'),
        dietType: formData.get('dietType'),
        isAdmin: false
    };

    // Validation
    const errors = validateForm(userData, {
        name: { required: true, label: 'Full Name' },
        email: { required: true, email: true, label: 'Email' },
        password: { required: true, minLength: 6, label: 'Password' },
        confirmPassword: { required: true, match: 'password', label: 'Confirm Password' },
        gender: { required: true, label: 'Gender' },
        age: { required: true, min: 10, max: 100, label: 'Age' },
        weight: { required: true, min: 30, max: 300, label: 'Weight' },
        height: { required: true, min: 100, max: 250, label: 'Height' },
        activityLevel: { required: true, label: 'Activity Level' },
        dietType: { required: true, label: 'Diet Type' }
    });

    if (Object.keys(errors).length > 0) {
        const firstError = Object.values(errors)[0];
        showToast('Validation Error', firstError, 'error');
        return;
    }

    // Check if email already exists
    const users = Storage.get('users', []);
    const emailExists = users.some(u => u.email === userData.email);

    if (emailExists) {
        showToast('Email Already Exists', 'This email is already registered. Please login instead.', 'error');
        return;
    }

    // Remove confirmPassword before saving
    delete userData.confirmPassword;

    // Save user
    users.push(userData);
    Storage.set('users', users);

    showToast('Account Created!', 'Your account has been created successfully', 'success');

    // Redirect to login
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}
