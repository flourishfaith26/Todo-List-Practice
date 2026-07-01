let show = document.getElementById('inputList');

let userInput = document.getElementById("inputList");
let todoList = [];
// const JSON 
// console.log("hello");

// the logic is: "I first want to sort out that if the input is empty, throw a message that says your input is empty"  
const addTodo = () => {
  if (userInput.value == "") {
    message.innerHTML = `<p style="color:red">Your input is empty</p>`;
  } else {
    message.innerHTML = ""
    todoList.push(userInput.value);
    userInput.value = "";
    refreshTodo()

  }

//   console.log(todoList);

};

// the logic here is that since we are building a todo webpage, I should be able to change what I want to do in case i change my mind and i should also be able to delete a todo list i am no longer in need for. So, I'll have to add a functioning edit and delete button.  
const deleteList = (index) => {
  todoList.splice(index, 1)
  refreshTodo()
  // console.log(index)  

  //   console.log(todoList)
}

editList = (index) => {
  let replacement = prompt("what will you use to replace")
  // console.log(replacement);
  todoList.splice(index, 1, replacement)
  refreshTodo()
  
  
}

const refreshTodo = () => {
  display.innerHTML = "";
  for (let i = 0; i < todoList.length; i++) {
      display.innerHTML += `
       <p></p>
      <p>${i+1}. ${todoList[i]}</p>
      <button onclick="deleteList(${i})">Delete</button>
      <button onclick="editList(${i})">Edit</button>
      `;
    }
}