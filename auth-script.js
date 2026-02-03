// 1. Toggle Function


// 2. Login Logic
function handleLogin() {
    const user = document.getElementById('loginUser').value;
    const password = document.getElementById('loginpassword').value;

    if(user == 'dharani57278@gmail.com' && password == 'Dharani@') {
        // Save Login State
        localStorage.setItem('isLoggedIn', 'true');
        
        // Optional: Keep this one so they know it worked, or remove it too if you want silent login
        alert(`Login Successful! Welcome, ${user}`);
        
        // Redirect back to Home Page
        window.location.href = "index.html"; 
    } else {
        alert("Please check user name or password.");
    }
}

// 3. Register Logic
function handleRegister() {
    alert("Account created successfully! Please login.");
    toggleAuth('login');
}
