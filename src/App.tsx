import './App.css'
import Stopwatch from './components/Stopwatch'
import Todolist from './components/Todolist'

function App() {
  

  return (
    <>
      <div className='min-h-screen bg-gradient-to-r from-purple-500 to-pink-500 flex flex-col items-center min-h-screen bg-gradient-to-r from-purple-500 to-pink-500 flex flex-col items-center '>
        <Todolist/>
        <Stopwatch/>

      </div>
    </>
  )
}

export default App
