const blackList = ['discorcl.com', 'amocrm-support.ru', 'dl-discord.net'];
const dangerFiles = ['.bat', '.exe', '.ps1', '.cmd'];


if (blackList.some(d => window.location.hostname.includes(d))) {
    document.body.innerHTML = '<div style="background:red;color:white;height:100vh;display:flex;align-items:center;justify-content:center;font-family:sans-serif;"><h1>СТОП! ФИШИНГ ОБНАРУЖЕН!</h1></div>';
}


document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link && dangerFiles.some(ext => link.href.toLowerCase().endsWith(ext))) {
        if (!confirm("ВНИМАНИЕ! Этот файл может быть потенциально опасной")) {
            e.preventDefault();
        }
    }
}, true);