let nameAsked = false;

function askName() {
    if (!nameAsked) {
        let name = prompt("Введите имя спортсмена:");
        if (name) {
            alert("Добро пожаловать, " + name + "!");
        }
        nameAsked = true;
    }
}
