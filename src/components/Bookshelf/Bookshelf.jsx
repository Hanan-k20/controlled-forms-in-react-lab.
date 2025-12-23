import { useState } from 'react';


const Bookshelf = () => {

    const [books, setBooks] = useState([
  { title: 'Fourth Wing', author: 'Rebecca Yarros' },
  { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
]);

  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
  });

function handleSubmit(event){
 event.preventDefault()

    setBooks([...books, newBook]);

    setNewBook({
      title: '',
      author: '',
    });
    

}


function handleInputChange(event){
     
    setNewBook({...newBook,[event.target.name]:event.target.value})

}



  return (
  <div className="bookshelfDiv">
  <div className="formDiv">
    <h3>Add a Book</h3>
    {<form onSubmit={handleSubmit}>

      <label htmlFor="title">title:  </label>
      <input onChange={handleInputChange} type="text" name="title" id="title" value={newBook.title}/>

       <label htmlFor="author">author:  </label>
      <input onChange={handleInputChange} type="text" name="author" id="author" value={newBook.author} />

      <button>Create</button>
    </form>}

  </div>
  <h3>All books</h3>
  <div className="bookCardsDiv">
    {books.map((oneBook)=>
    <div>
        <p>title: {oneBook.title} </p> 
        <p>author:{oneBook.author}</p>
         </div>
        )}
        </div>
</div>
  );
};


export default Bookshelf