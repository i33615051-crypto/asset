document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('policyOverlay');
    const acceptBtn = document.getElementById('acceptBtn');
    const declineBtn = document.getElementById('declineBtn');
    const sound = new Audio('sounds/oneUI.mp3');

    if (localStorage.getItem('policyAccepted') !== 'true') {
        setTimeout(() => {
            overlay.hidden = false;
            document.body.style.overflow = 'hidden';
            sound.play().catch(() => {});
        }, 6000);
    }

    acceptBtn.addEventListener('click', () => {
        localStorage.setItem('policyAccepted', 'true');
        overlay.hidden = true;
        document.body.style.overflow = '';
    });

    declineBtn.addEventListener('click', () => {
        window.location.href = 'about:blank';
    });
});
