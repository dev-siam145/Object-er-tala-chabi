const books={
    book1:"harry",
    book2:"hobbit",
    book3:"thrones"
}
const keys=Object.keys(books);
for(const key of keys){
    const value=books[key];
    console.log(value);
    
}