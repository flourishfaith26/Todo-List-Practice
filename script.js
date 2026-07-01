let display = document.getElementById('inputTodo');
// let todoList = ["Water", "Food", "Books"]
let todoList = []

const addItem = () => {
    todoList.push(display.value)
    show.innerHTML = ""
    for(let i=0; i<todoList.length; i++){
        show.innerHTML += `<p>${todoList[i]}</p>`
    }
    console.log(todoList);
}


// let myAge =2
// let yourAge = 18

// console.log(myAge+yourAge)

//concatenation

//Array,Numbers(integer,float), String

// let i = 1
// // i+=1
// // i=i+1
// // i++
// console.log(i)