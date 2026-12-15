const button = document.getElementById('api-button');

button.addEventListener('click', async () => {
    try {
        const response = await fetch('/api', { method: 'GET' });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const message = await response.text();
        console.log(message);
    } catch (error) {
        console.error('Ошибка запроса:', error);
    }
});
