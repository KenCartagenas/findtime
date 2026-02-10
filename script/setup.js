(async () => {
    const res = await fetch('php/auth.php', {
        credentials: 'include'
    });

    const data = await res.json();

    console.log(data);
    if (!data.loggedIn) {
        window.location.href = '/findtime/login.html';
    }
})();

const avatars = document.querySelectorAll('.avatars');
const avatardiv = document.getElementById('avatar-box');
const deetsdiv = document.getElementById('display-name-box');
const dname = document.getElementById('display-name');
const bio = document.getElementById('about-you');
const sched = document.getElementById('sched');

let selectedAvatar = null;
let displayname = null;

avatars.forEach(avatar => {
    avatar.addEventListener('click', () => {
        avatars.forEach(a => a.classList.remove('selected'));
        avatar.classList.add('selected');
        selectedAvatar = avatar.id;
        console.log(selectedAvatar);
    });
});

document.getElementById('next-btn1').addEventListener('click', () => {
    if(selectedAvatar != null)
    {
        avatardiv.style.display = 'none';
        deetsdiv.style.display = 'flex';
    }
});

document.getElementById('next-btn2').addEventListener('click', () => {
    const name = dname.value;
    const b = bio.value;
    if(!name || !b)
    {
        return;
    }
    deetsdiv.style.display = 'none';
    sched.style.display = 'flex';
});

document.getElementById('back-btn1').addEventListener('click', () => {
    if(selectedAvatar != null)
    {
        avatardiv.style.display = 'flex';
        deetsdiv.style.display = 'none';
    }
});

document.getElementById('back-btn2').addEventListener('click', () => {
    if(selectedAvatar != null)
    {
        deetsdiv.style.display = 'flex';
        sched.style.display = 'none';
    }
});