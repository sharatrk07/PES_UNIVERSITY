//import HelloWorld from './components/HelloWorld';
//import Greetings from './components/Greetings';
//import Greeting from './components/Greeting';
import IssueFilter from './components/IssueFilter';
import IssueAdd from './components/IssueAdd';
import IssueTable from './components/IssueTable';
import './App.css';
const issues = [
    {
    id: 1, status: 'Open', owner: 'Ravan',
    created: new Date('2016-08-15'), effort: 5, completionDate: undefined,
    title: 'Error in console when clicking Add',
    },
    {
    id: 2, status: 'Assigned', owner: 'Eddie',
    created: new Date('2016-08-16'), effort: 14, 
    completionDate: new Date('2016-08-30'),
    title: 'Missing bottom border on panel',
    },
  ];
function App() {
  
  return (
    <div className="App">
      <header className="app-header">
      <>
      <h2> Displaying Issue Tracker</h2>
      <hr/>
      <IssueTable issues={issues} /> <hr/>
      <IssueAdd/> <hr/>
      <IssueFilter/>
      </>
      </header> 

    </div>
  );
}

export default App;
