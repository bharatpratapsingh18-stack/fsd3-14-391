// function must return single element
// <> </> : fragments can be used to group multiple elements
// component - any js function returns html directly
//  component can be called as html tag
// the tag must be closed
// component first character must be capital

// import BookList from "./components/BookList";
import MyButton from "./components/MyButton";
import Products from "./components/Products";
import Login from "./components/Login";

export default function App() {
  // // let counter = 10;
  // const [counter ,  setCounter]=useState (10)
  // function handleClick (){
  //   // counter++;
  //   setCounter(counter + 1);
  //   console.log('counter:',counter);
  // }
  return (
      <Login/>
  );
}