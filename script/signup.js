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

document.getElementById("signup-form").addEventListener('submit', async e=>{
    e.preventDefault();

    const formData = new FormData(e.target);

    const res = await fetch('php/signup.php', {
        method: 'POST',
        body: formData
    });

    const data = await res.json();
    document.getElementById('alert').innerText = data.message;

    if(data.success) {
        e.target.reset();
        window.location.href = '/findtime/setup.html';
    }
});