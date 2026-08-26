document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registerForm');
    const submitBtn = document.getElementById('submitBtn');
    const spinner = document.getElementById('spinner');
    const btnText = submitBtn.querySelector('.btn-text');
    const successMessage = document.getElementById('successMessage');
    
    const togglePassword = document.getElementById('togglePassword');
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    
    function toggleVisibility(input, button) {
        const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
        input.setAttribute('type', type);
        button.querySelector('i').classList.toggle('fa-eye');
        button.querySelector('i').classList.toggle('fa-eye-slash');
    }
    
    togglePassword.addEventListener('click', () => toggleVisibility(passwordInput, togglePassword));
    toggleConfirmPassword.addEventListener('click', () => toggleVisibility(confirmPasswordInput, toggleConfirmPassword));
    
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        let strength = 0;
        
        if (password.length >= 8) strength++;
        if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
        if (password.match(/[0-9]/)) strength++;
        if (password.match(/[^a-zA-Z0-9]/)) strength++;
        
        strengthFill.className = 'strength-fill';
        
        if (password.length === 0) {
            strengthText.textContent = 'Password strength';
            strengthFill.style.width = '0';
        } else if (strength <= 1) {
            strengthFill.classList.add('weak');
            strengthText.textContent = 'Weak - Add more characters';
            strengthText.style.color = '#ef4444';
        } else if (strength === 2) {
            strengthFill.classList.add('medium');
            strengthText.textContent = 'Medium - Could be stronger';
            strengthText.style.color = '#f59e0b';
        } else {
            strengthFill.classList.add('strong');
            strengthText.textContent = 'Strong - Great password!';
            strengthText.style.color = '#10b981';
        }
    });
    
    function showError(fieldId, message) {
        const errorElement = document.getElementById(fieldId + 'Error');
        const inputElement = document.getElementById(fieldId);
        errorElement.textContent = message;
        errorElement.classList.add('show');
        inputElement.classList.add('error');
        inputElement.classList.remove('success');
        return false;
    }
    
    function showSuccess(fieldId) {
        const errorElement = document.getElementById(fieldId + 'Error');
        const inputElement = document.getElementById(fieldId);
        errorElement.textContent = '';
        errorElement.classList.remove('show');
        inputElement.classList.remove('error');
        inputElement.classList.add('success');
        return true;
    }
    
    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    function validatePhone(phone) {
        return /^[\d\s\-\+\(\)]+$/.test(phone) && phone.replace(/\D/g, '').length >= 10;
    }
    
    document.getElementById('firstName').addEventListener('blur', function() {
        this.value.trim().length < 2 ? showError('firstName', 'First name must be at least 2 characters') : showSuccess('firstName');
    });
    
    document.getElementById('lastName').addEventListener('blur', function() {
        this.value.trim().length < 2 ? showError('lastName', 'Last name must be at least 2 characters') : showSuccess('lastName');
    });
    
    document.getElementById('email').addEventListener('blur', function() {
        !validateEmail(this.value) ? showError('email', 'Please enter a valid email address') : showSuccess('email');
    });
    
    document.getElementById('phone').addEventListener('blur', function() {
        !validatePhone(this.value) ? showError('phone', 'Please enter a valid phone number') : showSuccess('phone');
    });
    
    document.getElementById('dob').addEventListener('change', function() {
        const dob = new Date(this.value);
        const today = new Date();
        const age = today.getFullYear() - dob.getFullYear();
        age < 18 ? showError('dob', 'You must be at least 18 years old') : age > 120 ? showError('dob', 'Please enter a valid date of birth') : showSuccess('dob');
    });
    
    document.getElementById('gender').addEventListener('change', function() {
        showSuccess('gender');
    });
    
    passwordInput.addEventListener('blur', function() {
        this.value.length < 8 ? showError('password', 'Password must be at least 8 characters') : showSuccess('password');
    });
    
    confirmPasswordInput.addEventListener('blur', function() {
        this.value !== passwordInput.value || this.value === '' ? showError('confirmPassword', 'Passwords do not match') : showSuccess('confirmPassword');
    });
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        let isValid = true;
        const firstName = document.getElementById('firstName');
        const lastName = document.getElementById('lastName');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const dob = document.getElementById('dob');
        const gender = document.getElementById('gender');
        const terms = document.getElementById('terms');
        
        if (firstName.value.trim().length < 2) isValid = showError('firstName', 'First name is required');
        if (lastName.value.trim().length < 2) isValid = showError('lastName', 'Last name is required');
        if (!validateEmail(email.value)) isValid = showError('email', 'Valid email is required');
        if (!validatePhone(phone.value)) isValid = showError('phone', 'Valid phone number is required');
        if (!dob.value) isValid = showError('dob', 'Date of birth is required');
        if (!gender.value) isValid = showError('gender', 'Please select your gender');
        if (passwordInput.value.length < 8) isValid = showError('password', 'Password must be at least 8 characters');
        if (confirmPasswordInput.value !== passwordInput.value || confirmPasswordInput.value === '') isValid = showError('confirmPassword', 'Passwords must match');
        
        if (!terms.checked) {
            document.getElementById('termsError').textContent = 'You must agree to the terms';
            document.getElementById('termsError').classList.add('show');
            isValid = false;
        } else {
            document.getElementById('termsError').classList.remove('show');
        }
        
        if (!isValid) {
            const firstError = document.querySelector('.error.show');
            if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }
        
        submitBtn.disabled = true;
        btnText.textContent = 'Creating Account...';
        spinner.classList.remove('hidden');
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        form.classList.add('hidden');
        successMessage.classList.remove('hidden');
        
        const formData = {
            firstName: firstName.value,
            lastName: lastName.value,
            email: email.value,
            phone: phone.value,
            dob: dob.value,
            gender: gender.value,
            bloodType: document.getElementById('bloodType').value,
            allergies: document.getElementById('allergies').value,
            newsletter: document.getElementById('newsletter').checked
        };
        // ====== SAVE USER ======

let users = JSON.parse(localStorage.getItem("users")) || [];

// check لو الايميل موجود
const existingUser = users.find(u => u.email === email.value);

if(existingUser){
    showError('email', 'Email already exists');
    return;
}

// add new user
users.push({
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    password: passwordInput.value
});

// save
localStorage.setItem("users", JSON.stringify(users));
        console.log('Registration Data:', formData);
        
        submitBtn.disabled = false;
        btnText.textContent = 'Create Account';
        spinner.classList.add('hidden');
    });
    
    document.querySelector('.social-btn.google').addEventListener('click', function() {
        alert('Google registration would open here');
    });
    
    document.querySelector('.social-btn.facebook').addEventListener('click', function() {
        alert('Facebook registration would open here');
    });
});