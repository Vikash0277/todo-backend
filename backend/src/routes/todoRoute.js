import { Router } from "express";
import { storeTodos, getTodos, deleteTodo, updateTodo } from "../controller/todoController.js";
import { verifyToken } from "../../authmeddileware.js";

const router = Router();

router.post("/add", async (req, res) => {
    const todoData = req.body;
    //console.log("body data : ",todoData);
    try {
        const savedTodo = await storeTodos(todoData);
        res.status(201).json(savedTodo);
    } catch (err) {
        res.status(500).json({ message: "Error while adding Todo", error: err.message })
    }
})

router.get("/todos", async (req, res) => {
    try {
        const todos = await getTodos();
        console.log(todos);
        res.status(200).json(todos);
    } catch (err) {
        res.status(500).json({ message: "Error while fetching the todos:", err });
    }
})

router.delete("/delete/:id", async (req, res) => {
    const id = req.params.id;
    try {
        console.log("id for deltetion is this: ", id)
        const deletedTodo = await deleteTodo(id);
        res.status(200).json({ message: "todo deleted successfully" })
    }
    catch (err) {
        res.status(500).json({ message: " Failed to delete the todo", err });
    }
})

router.put("/update/:id", async (req, res) => {
    const { id } = req.params;
    const { isCompleted } = req.body;

    try {
        const updatedTodo = await updateTodo(
            id,
            { isCompleted },
            { new: true }
        )

        if (!updatedTodo) {
            res.status(404).json({ message: "Todo not found " });
        }

        res.status(200).json(updateTodo)
    } catch (error) {
        res.status(500).json({
            message: " Error while upadating data",
            Error: error
        })
    }
})

export default router;