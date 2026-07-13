import List from './List.jsx'
function App() { 
  const fruits = [{id: 1,name: "Apple", calories: 52}, 
                  {id: 2,name: "Banana", calories: 89}, 
                  {id: 3,name: "Cherry", calories: 120}, 
                  {id: 4,name: "Coconut", calories: 150}, 
                  {id: 5,name: "Elderberry", calories: 73}, 
                  {id: 6,name: "Fig", calories: 74}, 
                  {id: 7,name: "Grapes", calories: 69}, 
                  {id: 8,name: "Honeydew", calories: 36}, 
                  {id: 9,name: "Kiwi", calories: 61}, 
                  {id: 10,name: "Lemon", calories: 29}];

  const vegetables = [{id: 1,name: "carrot", calories: 52}, 
                  {id: 2,name: "salad", calories: 89}, 
                  {id: 3,name: "corn", calories: 120}, 
                  {id: 4,name: "spinach", calories: 150}, 
                  {id: 5,name: "broccoli", calories: 73}, 
                  {id: 6,name: "Potato", calories: 74}, 
                  {id: 7,name: "tomato", calories: 69}, 
                  {id: 8,name: "onion", calories: 36}, 
                  {id: 9,name: "cucumber", calories: 61}, 
                  {id: 10,name: "lettuce", calories: 29}];               
 return (
  <>
  {fruits.length >0 ? <List items={fruits} Category="Fruits"/>: null}
  {vegetables.length >0 ? <List items={vegetables} Category="Vegetables"/>: null} 
  </>
 ); 
}
export default App;