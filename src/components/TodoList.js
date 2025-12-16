import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import { toggleTodo, removeTodo } from '../features/todos/todosSlice'

function TodoList () {
  const dispatch = useDispatch()
  const todos = useSelector(state => state.todos.items)

  const [filter, setFilter] = useState('all')

  const today = new Date().setHours(0, 0, 0, 0)

  const filteredTodos = todos
    .filter(todo => {
      if (filter === 'active') return !todo.isDone
      if (filter === 'done') return todo.isDone
      return true
    })
    .sort((a, b) => {
      if (!a.deadline) return 1
      if (!b.deadline) return -1
      return new Date(a.deadline) - new Date(b.deadline)
    })

  const isOverdue = todo => !todo.isDone && new Date(todo.deadline) < today

  return (
    <div>
      <div style={{ marginBottom: '10px' }}>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('active')}>Active</button>
        <button onClick={() => setFilter('done')}>Done</button>
      </div>

      <ul>
        {filteredTodos.map(todo => (
          <li key={todo.id}>
            <input
              type='checkbox'
              checked={todo.isDone}
              onChange={() => dispatch(toggleTodo(todo.id))}
            />

            <span
              style={{
                marginLeft: '8px',
                textDecoration: todo.isDone ? 'line-through' : 'none',
                color: isOverdue(todo) ? 'red' : 'black'
              }}
            >
              {todo.text}
            </span>

            <small style={{ marginLeft: '8px' }}>{todo.deadline}</small>

            <button onClick={() => dispatch(removeTodo(todo.id))}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoList
