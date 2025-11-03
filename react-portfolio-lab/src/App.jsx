// src/App.jsx
import './App.css'

const App = () => {
  const style = {
    backgroundColor: 'blue',
    color: 'white',
    padding: '10px',
    borderRadius: '8px',
    textAlign: 'center'
  }

  const myName = {name: 'Felix', nickname: false}
  const lunchTime = {text: 'Felix is out for lunch', lunch: false}
  const myCodingSkills = [
  {
    name: 'JavaScript',
    comfort: 7,
    frontEnd: true,
    backEnd: true,
    inProgress: true
  },
  {
    name: 'HTML',
    comfort: 9,
    frontEnd: true,
    backEnd: false,
    inProgress: false
  },
  {
    name: 'CSS',
    comfort: 8,
    frontEnd: true,
    backEnd: false,
    inProgress: false
  },
  {
    name: 'React',
    comfort: 5,
    frontEnd: false,
    backEnd: true,
    inProgress: true
  }
]

  return (
    <div style={style}>
      <h1>Wondering who's page youre in?</h1>
      <p>Well, you're in {myName.name}'s page!</p>

      <p>{lunchTime.lunch ? `${myName.name} is out for lunch` : ``}</p>

      <h2>{myName.name} is currently working on:</h2>
      <ul style={{listStyleType: 'none'}}>
        {myCodingSkills.map((skill, index) => 
          <li key={index}>
            {skill.inProgress ? `${skill.name}` : `Taking a break from ${skill.name} for now`}
          </li>
        )}
      </ul>


    </div>

  );
};

export default App;

