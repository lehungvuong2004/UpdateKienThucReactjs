

    const Tododata= (props) => {
    const {value ,deleteTodo} = props;
    console.log("Props in Tododata:", value);
      const handleClick = (id) => {
        deleteTodo(id);
      }
 
    return (

        <>
           <div className="todo-data">
         {value.map((item ) => {
          // console.log("Rendering item:", item , "at index:", index);
          return (<div className="todo-item" key={item.id}> 
            <div >{item.title}</div>
            <button onClick={() => handleClick(item.id)}>Delete</button>
          </div>)
         } )}
      
        {/* <div> {JSON.stringify(value)}</div> */}
      </div>
        </>

    )
}
export default Tododata;