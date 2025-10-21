//Man skall nu kunna: 
//• Markera todos som påbörjade
//• Markera todos som avklarade
//• Byta namn/titel på todo
//• Ändra deadline på todos

import readline from "readline-sync";

const todos = [
  {
    title: "Köpa mat",
    deadline: new Date("2025-10-20"),
    status: "oklar",
  }, 
  {
    title: "Lämna in rapport",
    deadline: new Date("2025-10-18"),
    status: "oklar",
  },
  {
    title: "Träna på gymmet",
    deadline: new Date("2025-10-17"),
    status: "oklar",
  },
  {
    title: "Ringa tandläkaren",
    deadline: new Date("2025-10-25"),
    status: "oklar",
  },
  {
    title: "Fixa med bil service",
    deadline: new Date("2025-11-01"),
    status: "oklar",
  },
  {
    title: "Planera semester",
    deadline: new Date("2025-12-15"),
    status: "oklar",
  },
  {
    title: "Betala räkningar",
    deadline: new Date("2025-10-30"),
    status: "oklar",
  },
  {
    title: "Städa lägenheten",
    deadline: new Date("2025-10-19"),
    status: "oklar",
  },
];

function showMenu() {
  console.log("Välkommen till todo applikationen!");
  console.log("Du har dessa val tillgängliga:");
  console.log("1. Skapa en ny todo");
  console.log("2. Visa alla todos");
  console.log("3. Radera en todo");
  console.log("4. Redigera en todo")
  console.log("5. Avsluta applikationen");
}

showMenu();

let keepRunning = true;
while (keepRunning) {
  const choiceString = readline.question("Vad vill du göra? ");
  const choice = Number.parseInt(choiceString);

  switch (choice) {
    case 1: {
      createTodo();
      break;
    }
    case 2: {
      listTodos();
      break;
    }
    case 3: {
      deleteTodo();
      break;
    }
    case 4: {
      listTodos();
      let chosenIndex = readline.question("Vilken todo vill du redigera?");
      let chosenindexnr = Number.parseInt(chosenIndex);
      if (chosenindexnr <= todos.length) {
        console.log("1: Markera som påbörjad");
        console.log("2: Markera som avklarad");
        console.log("3: Ändra titel");
        console.log("4: Ändra deadline");
        let editType = readline.question("Hur vill du redigera todon?");
        switch (editType){
          case "1": {
            markStart(chosenindexnr);
            break;
          }
          case "2": {
            markDone(chosenindexnr);
            break;
          }
          case "3": {
            namnbyt(chosenindexnr);
            break;
          }
          case "4": {
            changeDeadline(chosenindexnr);
            break;
          }
          default: {
            console.log("Det valet finns inte! Återgår till huvudmenyn");
            break
          }
        }     
      }
      else { // vi kör på
        console.log("Todon finns inte! Återgår till huvudmenyn");
      }
      break;
    }
    case 5: {
      keepRunning = false;
      break;
    }
    default:
      console.log("Det valet finns inte! Prova igen.");
  }

  console.log("");
}

console.log("Applikationen avslutas!");

function createTodo() {
  const title = readline.question("Vad vill du kalla todo:n för? ");
  const deadlineString = readline.question(
    "När ska denna todo göras? (ÅÅÅÅ-MM-DD) "
  );

  // Omvandlar en sträng till ett riktigt datum objekt
  const deadlineTime = Date.parse(deadlineString);
  const deadline = new Date(deadlineTime);

  const todo = {
    title: title,
    deadline: deadline,
    status: "oklar",
  };

  todos.push(todo);

  console.log("En ny todo har skapats!");
}

function listTodos() {
  for (let i = 0; i < todos.length; i++) {
    const todo = todos[i];

    console.log(" - (" + i + ") " + todo.title);
    console.log("    Deadline: " + formatDate(todo.deadline));
    console.log("    Status: " + todo.status);
  }
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hour = String(date.getHours()).padStart(2, "0");
  const minute = String(date.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day} ${hour}:${minute}`;
}

function deleteTodo() {
  const indexString = readline.question("Vilken index vill du radera? ");
  const index = Number.parseInt(indexString);

  const removedTodos = todos.splice(index, 1);
  const removedTodo = removedTodos[0];

  console.log("Todo '" + removedTodo.title + "' has raderats!");
}

function markStart(index){
  todos[index].status = "Påbörjad";
  
  console.log("Statusen har ändrats till påbörjad")
}

function markDone(index) {
  todos[index].status = "Avklarad";
  console.log("Statusen har ändrats till avklarad")
}

function namnbyt (index){
  todos[index].title = readline.question("Vad ska den nya titeln vara?");
  console.log("titel har ändrat till " + todos[index].title)
}

function changeDeadline(index) {
  const deadlineString = readline.question("sätt ett nytt datum " + "använd formatt ÅÅÅÅ-MM-DD")
  todos[index].deadline = new Date(Date.parse(deadlineString));
}
