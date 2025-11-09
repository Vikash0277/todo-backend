
import Todo from "../model/todoModel.js"

export async function storeTodos(todoData) {
    try {
        const newTodo = new Todo(todoData);
        await newTodo.save();

        return newTodo;
    } catch (error) {
        console.log("Error while saving todo", error.message);
        throw error;
    }
}

export async function getTodos() {
    try {
        const todos = await Todo.find();
        return todos;
    } catch (error) {
        throw error
    }
}

export async function deleteTodo(id) {
    try {
        const deltetedTodo = await Todo.findByIdAndDelete(id);
        return deleteTodo;
    } catch (error) {
        throw error;
    }
}

export async function updateTodo(id, updatedData) {
    try {
        const todo = await Todo.findByIdAndUpdate(id, updatedData);
        return todo;
    } catch (error) {
        throw error;
    }
}


