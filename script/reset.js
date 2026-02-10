const show = document.getElementById('credentials-box');
const hide = document.getElementById('hidden');
const errorp = document.getElementById('errorp');
const changebtn = document.getElementById('changep');
changebtn.disabled = true;

document.getElementById('reset').addEventListener('submit', async e=> {
    e.preventDefault();
    const username = document.getElementById('username-input').value.trim();
    
    if(!username) {
        errorp.textContent = 'Please enter a username';
        errorp.style.color = 'red';
        return;
    }
    const res = await fetch('php/check.php', {
        method: 'POST',
    })
    const data = await res.json();

    if(data.success) {
        show.style.display = 'none';
        hide.style.display = 'flex';
    } else {
        errorp.textContent = data.message;
    }
});

document.getElementById('newpassword-input').addEventListener('input', () => {
    const newpass = document.getElementById('newpassword-input').value.trim();
    const errp = document.getElementById('errp');

    if(newpass.length < 8) {
        errp.textContent = 'Password cannot be less than 8 characters';
        errp.style.color = 'red';
        changebtn.disabled = true;
    } else {
        errp.textContent = '';
        changebtn.disabled = false;
    }
});

document.getElementById('resetnow').addEventListener('submit', async e=> {
    e.preventDefault();
    const res = await fetch('php/reset.php', {
        method: 'POST'
    });
});