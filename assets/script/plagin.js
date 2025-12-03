(function($) {
    $.fn.trackCoords = function(options) {
        // Установка настроек по умолчанию
        const settings = $.extend({
            checkInterval: 30,      // Период сбора данных (используется для частоты отправки, но запись идет по mousemove)
            sendInterval: 3000,     // Период отправки данных на сервер (3 секунды)
            url: 'save.php'        // Адрес сервера
        }, options);
        
        // Применяем плагин к каждому выбранному элементу
        return this.each(function() {
            const $element = $(this);
            let mouseData = [];
            let intervalId = null;
            let lastRecordedPosition = { x: null, y: null, time: null };

            // Обработчик события mousemove
            const handleMouseMove = (event) => {
                const offset = $element.offset();

                // Координаты относительно элемента
                const relativeX = Math.floor(event.pageX - offset.left);
                const relativeY = Math.floor(event.pageY - offset.top);
                const timestamp = Date.now();
                lastRecordedPosition = { x: relativeX, y: relativeY, time: timestamp };
                
                // В этом подходе мы записываем каждую точку движения
                mouseData.push(lastRecordedPosition);
            };
            // Функция отправки данных на сервер
            const sendDataToServer = () => {
                // Если данных нет или есть только одна точка, которую мы уже отправили
                if (mouseData.length === 0) {
                    return;
                }
                // Клонируем и очищаем массив для следующего интервала
                const dataToSend = [...mouseData];
                mouseData = [];
                console.log(`Отправка ${dataToSend.length} точек на URL: ${settings.url}`);
                console.log('Данные:', dataToSend);

                // Замените этот блок на реальный AJAX-запрос
                // $.ajax({
                //     url: settings.url,
                //     type: 'POST',
                //     contentType: 'application/json',
                //     data: JSON.stringify(dataToSend),
                //     success: function(response) {
                //         console.log('Данные успешно отправлены.', response);
                //     },
                //     error: function(error) {
                //         console.error('Ошибка при отправке данных:', error);
                //     }
                // });
            };

            // Привязываем обработчик движения мыши к документу, но фильтруем по элементу
            // Событие отслеживается по всему документу, но координаты считаются относительно элемента
            $(document).on('mousemove', handleMouseMove);

            // Запускаем таймер отправки данных
            intervalId = setInterval(sendDataToServer, settings.sendInterval);
            console.log(`Трекер активирован для элемента с интервалом отправки ${settings.sendInterval} мс.`);
        });
    };
}(jQuery));