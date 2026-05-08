document.getElementById('panicBtn').addEventListener('click', () => {
    if (confirm("it can clear up all sessions")) {
        chrome.browsingData.remove({"since": 0}, {
            "cookies": true, "history": true, "localStorage": true, "cache": true
        }, () => {
            alert("Success");
            window.close();
        });
    }
});