// recupero il form
const form = document.getElementById("main-form");

// creo una funzione per il button, che elimina il task dalla to-do list
const deleteTask = function (e) {
  e.target.parentElement.remove();
};

// creo la funzione per la checkbox, premendo il task viene considerato completato (con la line-through), se si preme nuovamente, il task torna come prima
function taskCompleted(e) {
  const checkTask = e.target.nextElementSibling;
  checkTask.classList.toggle("completed"); // visto su w3school, toggle aggiunge la classList se non è presente, e la toglie se è presente
}

const handleFormSubmit = function (e) {
  // evitiamo il comportamento di default del browser
  e.preventDefault();

  // recuperiamo i riferimenti a tutti gli input (input id="task")
  const taskInput = document.getElementById("task");

  // dagli input, recuperiamo i valori digitati dall'utente
  const valoreTask = taskInput.value;

  // confermiamo intanto tutto con un console.log
  console.log(valoreTask);

  // creo il div che metterò dentro la section (section class="to-do-list")
  const taskDiv = document.createElement("div");

  // applico al div appena creato la classe css "task-div"
  taskDiv.classList.add("task-div");

  // ora aggiungo il contenuto al div che ho appena creato
  // aggiungo il paragrafo con il task, la checkbox per segnalare il task come completo ed il pulsante per eliminare il task
  taskDiv.innerHTML = `
        <label class="inline-class">
            <input type='checkbox' onclick='taskCompleted(event);' class="inline-class">
            <p class="check-task inline-class">${valoreTask}</p>
        </label>
        
        <button onclick="deleteTask(event)" class="buttons inline-class right">ELIMINA</button>
    `;

  // <button onclick="taskCompleted(event)">FATTO</button>
  // <p>${valoreTask}</p>

  // d) Ora aggiungo il taskDiv nella sezione "to-do-list"
  const container = document.getElementById("to-do-list");
  container.appendChild(taskDiv);
  // resetto
  form.reset();
};

form.addEventListener("submit", handleFormSubmit);
