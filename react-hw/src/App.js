import './App.css';

const myName = 'Sofia'
const url = "https://faunamarket.com/uploads/cat5.jpg?1681902477311"
const text = "сіре кошення"
const obj = {
  name: "Google",
  url: "https://www.google.com/",
}
const nine = 9
const two = 2
const colors = ["Червоний💖", "Синій💙", "Зелений💚"]

function App() {
  return (
    <div className="App">
      <h1>{myName}</h1>
       <p>Ласкаво просимо до нашого сайту!</p>
       <img className='cat' src={url} alt={text}/>
       <a href={obj.url}>{obj.name}</a>
       <p>Сума: {nine + two}</p>
       <ul>{colors.map(item => {return(<li>{item}</li>)})}</ul>
    </div>
  );
}

export default App;
