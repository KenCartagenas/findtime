(async () => {
    const res = await fetch('php/auth.php', {
        credentials: 'include'
    });

    const data = await res.json();
    if(data.loggedIn) {
        if(data.new) {
            window.location.href = '/findtime/setup.html';
        } else {
            window.location.href = '/findtime/dashboard.html';
        }
    }
})();

document.getElementById('loginform').addEventListener('submit', async e =>{
    e.preventDefault();

    const formData = new FormData(e.target);

    const res = await fetch('php/login.php', {
        method: 'POST',
        body: formData
    });
    
    const data = await res.json();

    document.getElementById('errorp').innerText = data.message;
    
    if(data.success) {
        if(data.newuser == 1) {
            window.location.href = '/findtime/setup.html';
        } else {
            window.location.href = '/findtime/dashboard.html';
        }
    }
});