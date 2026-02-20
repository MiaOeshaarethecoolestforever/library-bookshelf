let books=["The Great Gatspy", "Sons and Lovers", "To Kill A Mockingbird", "Pride and Prejudice"];

function front(){
    books.unshift(document.getElementById("text").value);
    console.log(books)
    bookshelfs();
};
function end(){
    books.push(document.getElementById("text").value);
    console.log(books)
    bookshelfs();
};

function bookshelfs(){
    if(books.length==0){
      document.getElementById("Books").innerHTML="No Books On Shelf"
    }
    else{
      document.getElementById("Books").innerHTML="Front Of Shelf"
      for (let i = 0; i < books.length; i++){
          document.getElementById("Books").innerHTML += `<li>${books[i]}</li>`
      }
      document.getElementById("Books").innerHTML+="End Of Shelf"
    }
}
bookshelfs();

function shift(){
  books.shift()
  bookshelfs()
}

function pop(){
  books.pop()
  bookshelfs()
}