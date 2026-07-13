import PropTypes from 'prop-types';
function List(props) {
  
    // const fruits = [{id: 1,name: "Apple", calories: 52}, 
    //                 {id: 2,name: "Banana", calories: 89}, 
    //                 {id: 3,name: "Cherry", calories: 120}, 
    //                 {id: 4,name: "Coconut", calories: 150}, 
    //                 {id: 5,name: "Elderberry", calories: 73}, 
    //                 {id: 6,name: "Fig", calories: 74}, 
    //                 {id: 7,name: "Grapes", calories: 69}, 
    //                 {id: 8,name: "Honeydew", calories: 36}, 
    //                 {id: 9,name: "Kiwi", calories: 61}, 
    //                 {id: 10,name: "Lemon", calories: 29}];

    // const lowCalorieFruits = fruits.filter(fruit => fruit.calories < 100);
    // const highCalorieFruits = fruits.filter(fruit => fruit.calories >= 100);
    const itemList = props.items;
    const category = props.category;
    const listItems = itemList.map(item => <li key={item.id}>{item.name}: &bnsp;  <b>{item.calories}</b></li>);
    // fruits.sort((a, b) => a.localeCompare(b.name));
    // fruits.sort((a, b) => b.localeCompare(a.name));
    // fruits.sort((a, b) => a.calories - b.calories);
    // fruits.sort((a, b) => b.calories - a.calories);
    // const listItems = lowCalorieFruits.map(fruit => <li key={fruit.id}>{fruit.name}: &nbsp;  <b>{fruit.calories}</b></li>);
    // const listItems = highCalorieFruits.map(fruit => <li key={fruit.id}>{fruit.name}: &nbsp;  <b>{fruit.calories}</b></li>);
    return ( 
        <>
      <h3 className="list-category">{category}</h3>
      <ol className="list-items">{listItems}</ol>
      </>
    );
}
List.propTypes = {
    items: PropTypes.arrayOf(PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      calories: PropTypes.number.isRequired
    })).isRequired,
    category: PropTypes.string
  };
List.defaultProps = {
    items: [],
    category: "Category"
  };
export default List