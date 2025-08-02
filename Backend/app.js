const express = require('express')
const app = express()
const port = 3000
const bodyParser = require('body-parser')
const uuid = require('uuid')
const cors = require('cors')

// ===================== #Middlewares =====================
app.use(bodyParser.json())
app.use(cors())



const todos = [
  { id: 1, title: 'Learn Node.js', completed: false },
  { id: 2, title: 'Learn Express.js', completed: true },
]



app.get('/', (req, res) => {
  res.send('To Do List Home Page')
})


app.get('/todos', (req, res) => {
  res.json(todos)
})

app.get('/todos/:id', (req, res) => {
  // console.log(req.params.id)
  const todo = todos.filter((ele)=> ele.id == req.params.id)
  res.json(todo)
})

// ===================== #Post Request =====================

app.post('/todos', (req, res) => {
  const body = req.body 
  console.log(body);
  todos.push({id:uuid.v4(),...body})
  res.json(todos)
})

// ===================== #Put Request =====================

app.put('/todos/:id', (req, res) => {
  const todo = todos.find((ele)=> ele.id == req.params.id)
  if(todo){
    todo.title = req.body.title
    todo.completed = req.body.completed
    res.json(todos)
  }else{
    res.status(404).send('This TODO Not Found')
  }
})

// ===================== #Delete Request =====================

app.delete('/todos/:id', (req, res) => {
  const index = todos.findIndex((ele)=> ele.id == req.params.id)
  // console.log(index)
  todos.splice(index,1)
  res.json(todos)
})





app.listen(port, () => {
  console.log(`http://localhost:${port}`)
})
