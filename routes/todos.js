import express from 'express';

import pool from '../config/db.js';
const router = express.Router()

router.post('/post', async (req, res) => {
    try {
        const { description } = req.body
        const newTodo = await pool.query('INSERT INTO todo (description) VALUES ($1) RETURNING *', [description])
        res.json(newTodo.rows[0]);
    } catch (err) {
        console.log(err.message)
    }
})
//post todo

//get all todos
router.get('/get', async (req, res) => {
    try {
        const atttodos = await pool.query('SELECT * from todo')
        res.json(atttodos.rows)

    } catch (error) {
        res.send(error.message)
    }
})
//get all todos



//get by id
router.get('/get/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const atttodos = await pool.query('SELECT * from todo WHERE todo_id=$1', [id])
        res.json(atttodos.rows[0])

    } catch (error) {
        res.send(error.message)
    }
})
//get by id


router.put('/update/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { description } = req.body;

        const atttodos = await pool.query('UPDATE todo SET description=$1 WHERE todo_id=$2', [description, id])
        res.json('updated')

    } catch (error) {
        res.send(error.message)
    }
})




router.delete('/delete/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const atttodos = await pool.query('DELETE FROM todo WHERE todo_id=$1', [id])
        res.json('deleted')

    } catch (error) {
        res.send(error.message)
    }
})


export default router;