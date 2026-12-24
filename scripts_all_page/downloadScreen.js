
    const minDuration = 1300; // Минимальное время показа (3.5 секунды)

    // Создаём "обещание" таймера
    const timerPromise = new Promise(resolve => {
        setTimeout(resolve, minDuration);
    });

    // Создаём "обещание" полной загрузки страницы (включая картинки и шрифты)
    const pageLoadPromise = new Promise(resolve => {
        if (document.readyState === 'complete') {
            resolve();
        } else {
            window.addEventListener('load', resolve);
        }
    });

    // Убираем экран загрузки только когда выполнены ОБА условия
    Promise.all([timerPromise, pageLoadPromise]).then(() => {
        const loader = document.getElementById('pageLoader');
        if (loader) {
            loader.classList.remove('active');
        }
    });

    // Опционально: плавно возвращаем экран при клике на ссылки меню,
    // чтобы переход между страницами был бесшовным
    document.querySelectorAll('.navigationBarBottom a').forEach(link => {
        link.addEventListener('click', function (e) {
            const targetUrl = this.getAttribute('href');
            if (!targetUrl || targetUrl.startsWith('#')) return;

            e.preventDefault();
            const loader = document.getElementById('pageLoader');
            if (loader) loader.classList.add('active');

            // Ждём 300мс для плавного появления белого экрана и сразу переходим
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 500);
        });
    });

