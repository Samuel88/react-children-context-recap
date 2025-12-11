import './App.css'
import DisplayContext from './components/DisplayContext';
import MyButtonThatUseContext from './components/MyButtonThatUseContext';

function App() {

  return (
    <>
      <DisplayContext />
      <MyButtonThatUseContext>Incrementa il contatore</MyButtonThatUseContext>
    </>
  )
}

export default App
