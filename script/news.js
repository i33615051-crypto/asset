const authBlock = document.getElementById('authBlock');
const nameInput = document.getElementById('name');
const nameArea = document.getElementById('nameOfUser');
const btnComplete = document.getElementById('btnAllowed');

// Проверяем при загрузке, было ли сохранено имя раньше (в локальной памяти)?
const savedName = localStorage.getItem('userName');
if (savedName) {
    nameArea.textContent = savedName;
    authBlock.style.display = 'none';
}

// Нажатие на «Подтвердить данные»
btnComplete.addEventListener('click', (event) => {
    event.preventDefault();

    const userName = nameInput.value.trim();

    if (userName === '') {
        nameInput.style.border = '1px solid red';
        return;
    }

    localStorage.setItem('userName', userName);
    nameArea.textContent = userName;
    nameInput.blur(); // Закрывает клавиатуру на телефоне
    authBlock.style.display = 'none';
});

// Навигационное меню (ниже)
const navListBtn = document.getElementById('menuNavigation');
const navAss = document.getElementById('navAss');
const sound = new Audio('../sounds/click-off.mp3');
sound.volume = 0.5;
    navListBtn.addEventListener('click', () => { // Настрока реакции на нажатие
        navListBtn.textContent = '╳';
        
        const isOpen = navAss.classList.toggle('open');
    
        // Если меню открыто — ставим крестик, если закрыто — полоски
        setTimeout(() => {
        navListBtn.textContent = isOpen ? '╳' : '☰';
        }, 500);
        sound.play();
    });


const areaTitleIn = document.querySelector('.searchInformation');
const btnSearch = document.querySelector('.searchBtn');
let nameTitleFriend = document.querySelectorAll('.nameTiTle');

btnSearch.addEventListener('click', (e) => {
    e.preventDefault();
    let cloudVar = areaTitleIn.value.trim().toLowerCase();
   
    
    nameTitleFriend.forEach((title) => {
        const text = title.textContent.toLowerCase();

        if (text.includes(cloudVar)) {
            title.parentElement.style.display = '';
        } else {
            title.parentElement.style.display = 'none';
        }
    });
}); 

areaTitleIn.addEventListener('input', () => {
    nameTitleFriend.forEach((title) => {
        title.parentElement.style.display = '';
    });
});