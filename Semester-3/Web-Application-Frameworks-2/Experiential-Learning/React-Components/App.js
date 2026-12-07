//import HelloWorld from './components/HelloWorld';
//import Greetings from './components/Greetings';
//import Greeting from './components/Greeting';
import IssueFilter from './components/IssueFilter';
import IssueAdd from './components/IssueAdd';
import IssueTable from './components/IssueTable';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
      
    {/*<Greeting name="Srilekha"/> 
      <Greeting name="Sanjai"/> 
      <Greeting name="Vivek"/> 
      <Greeting name="Suhash"/> */} 
      <>
      <IssueTable/>
      <IssueAdd/>
      <IssueFilter/>
      </>
      </header> 

    </div>
  );
}

export default App;
