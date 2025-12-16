import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todos/todosSlice'

const validationSchema = Yup.object({
  text: Yup.string().trim().required('nie pusto'),
  deadline: Yup.date().required('wybierz date')
})

function TodoForm () {
  const dispatch = useDispatch()

  const handleSubmit = (values, { resetForm }) => {
    dispatch(
      addTodo({
        id: Date.now(),
        text: values.text,
        deadline: values.deadline,
        isDone: false
      })
    )
    resetForm()
  }

  return (
    <Formik
      initialValues={{ text: '', deadline: '' }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      <Form>
        <Field name='text' placeholder='Nowe zadanie' />
        <Field type='date' name='deadline' />
        <button type='submit'>Add</button>

        <div style={{ color: 'red' }}>
          <ErrorMessage name='text' />
          <ErrorMessage name='deadline' />
        </div>
      </Form>
    </Formik>
  )
}

export default TodoForm
