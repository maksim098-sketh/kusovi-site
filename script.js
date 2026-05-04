const TOKEN = "8269602365:AAFMuquqh_t9acFnk_Fhen9O4uGNCK97b2w
";
const CHAT_ID = "8269602365";

document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let contact = document.getElementById("contact").value;
    let text = document.getElementById("text").value;

    let message = `📚 Нова заявка:\n👤 ${name}\n📞 ${contact}\n📝 ${text}`;

    fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message
        })
    })
    .then(() => alert("Заявка відправлена!"))
    .catch(() => alert("Помилка"));
});