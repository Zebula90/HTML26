import {saveTasks} from "./storage.js";


const tallenna = document.querySelector('#tallenna');
const tyhjenna = document.querySelector('#tyhjenna');

tallenna.addEventListener('click', (event) => {
    saveTasks();
})

tyhjenna.addEventListener('click', (event) => {
    localStorage.clear();
})


