import { renderTasks } from "./ui.js";
let avain = 1;
export function loadTasks()    {
    const alue = document.getElementById('lista');
    for (let i = 0; i < localStorage.length; i++) {
        const avain = localStorage.key(i);
        const arvo = JSON.parse(localStorage.getItem(avain));
        alue.innerHTML += `${arvo} `
    }
}

export function saveTasks(tasks) {
        const uusiTehtava = document.getElementById('tehtava');
        const arvo = uusiTehtava.value;
        if (arvo && avain) {
            localStorage.setItem(avain, JSON.stringify(arvo));
            avain++;
            loadTasks();
            renderTasks();
        }
}

