const areaTitleIn = document.querySelector('.searchInformation');
const btnSearch = document.querySelector('.searchBtn');
let nameTitleFriend = document.querySelectorAll('.nameTiTle');

btnSearch.addEventListener('click', (e) => {
    e.preventDefault();
    let cloudVar = areaTitleIn.value.trim().toLowerCase();
   
    nameTitleFriend.forEach((title) => {
        // Берём весь текст внутри родительской карточки (.allPostNews):
        // туда входят и заголовок, и дата/время, и описание поста
        const text = title.parentElement.textContent.toLowerCase();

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
