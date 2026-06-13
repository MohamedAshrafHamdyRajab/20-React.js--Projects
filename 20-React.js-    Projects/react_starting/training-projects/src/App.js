import './App.css';
import React , {useState} from 'react';
import data from './theProjectNumber1/data';
import List from './theProjectNumber1/List';
import ToursData from './theProjectNumber2/ToursData';
import Tours from './theProjectNumber2/Tours';
import ReviewData from './theProjectNumber3/ReviewData';
import Reviews from './theProjectNumber3/Reviews';
import Acordions from './theProjectNumber4/Acordions';
import Menus from './theProjectNumber5/Menus';
import Tabs from './theProjectNumber6/Tabs'
import Paragraphs from './theProjectNumber7/Paragraphs';
import Todos from './theprojectNumber8/Todos'

function App() {
  {/* <h1>TRAINING PROJECTS REACT JS</h1><hr/> */}
  {/* THE PROJECT NUMBER ONE */}
  const [people,setPeople] = useState(data);
  const clearAll = () =>
  {
    setPeople([]);
  }
  {/* THE PROJECT NUMBER ONE */}
  {/* THE PROJECT NUMBER TWO */}
  const [tours,setTours]=useState(ToursData);
  {/* THE PROJECT NUMBER TWO */}
  {/* THE PROJECT NUMBER THREE */}
  
  {/* THE PROJECT NUMBER THREE */}
  return (
    <div className="App">
      {/* THE PROJECT NUMBER ONE */}
        <List people={people} clearAll={clearAll}/>
      {/* THE PROJECT NUMBER ONE */}
      {/* THE PROJECT NUMBER TWO */}
        <Tours tours={tours}/>
      {/* THE PROJECT NUMBER TWO */}
      {/* THE PROJECT NUMBER Three */}
        <Reviews review={ReviewData}/>
      {/* THE PROJECT NUMBER Three */}
      {/* THE PROJECT NUMBER FOUR */}
        <Acordions/>
      {/* THE PROJECT NUMBER FOUR */}
      {/* THE PROJECT NUMBER FIVE */}
        <Menus/>
      {/* THE PROJECT NUMBER FIVE */}
      {/* THE PROJECT NUMBER six */}
        <Tabs/>
      {/* THE PROJECT NUMBER six */}
      {/* THE PROJECT NUMBER seven */}
        <Paragraphs/>
      {/* THE PROJECT NUMBER seven */}
      {/* THE PROJECT NUMBER eight */}
        <Todos/>
      {/* THE PROJECT NUMBER eight */}
    </div>
  );
}

export default App;
