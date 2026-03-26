import './App.css'
import Counter from './components/Counter'
import FormWithEvents from './components/FormWithEvents'
import UseRefExample from './components/UseRefExample'
import ModalExample from './components/ModalExample'
import HOCExample from './components/HOCExample'

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <Counter />
      <hr style={{ margin: '40px 0' }} />
      <FormWithEvents />
      <hr style={{ margin: '40px 0' }} />
      <UseRefExample />
      <hr style={{ margin: '40px 0' }} />
      <ModalExample />
      <hr style={{ margin: '40px 0' }} />
      <HOCExample />
    </div>
  )
}

export default App

