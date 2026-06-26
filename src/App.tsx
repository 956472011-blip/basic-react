
 
import './App.css'
import { BasicState } from './components/BasicState'
import { HelloWorld } from './components/HelloWorld'

function App() {
  return (   <>
    <HelloWorld title="Hello World"  render={()=>{ return <div>Hello World</div> }} />
    <BasicState title="Basic State" />
    </>
  );
}

export default App;
