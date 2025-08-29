class Book {
    title;
    author;
    available;
    constructor(title, author, available = true) {
        this.title = title;
        this.author = author;
        this.available = available;
    }
}
class Person {
    name;
    id;
    constructor(name, id) {
        this.name = name;
        this.id = id;
    }
    getRole() {
        return 'Person';
    }
}
class Librain extends Person {
    libraryBooks = [];
    constructor(name, id) {
        super(name, id);
    }
    getRole() {
        return "Libarary";
    }
    addBook(book) {
        this.libraryBooks.push(book);
        console.log(`Book ${book.title} added to liabaray`);
    }
    showBooks() {
        console.log("All books : ");
        this.libraryBooks.forEach((book, index) => {
            console.log(`${index + 1}. ${book.title}`);
        });
    }
    findBook(title) {
        return this.libraryBooks.find(book => book.title === title);
    }
}
class Merber extends Person {
    borrowedBooks = [];
    constructor(name, id) {
        super(name, id);
    }
    borrowBook(book) {
        if (book.available) {
            this.borrowedBooks.push(book);
            book.available = false;
            console.log(`Book ${book.title} borrowed`);
        }
        else {
            console.log(`Book ${book.title} not available`);
        }
    }
    returnBorrowedBook(bookTitle) {
        const index = this.borrowedBooks.findIndex(book => book.title === bookTitle);
        if (index >= 0) {
            this.borrowedBooks[index].available = true;
            console.log(`book ${bookTitle} returned`);
            this.borrowedBooks.slice(index, 1);
        }
        else {
            console.log("Book not borrowed");
        }
    }
}
const liabaraian = new Librain("alice", 101);
const member1 = new Merber("Jees", 56);
const member2 = new Merber("James", 57);
liabaraian.addBook(new Book("book1", "author1"));
liabaraian.addBook(new Book("book2", "author2"));
liabaraian.addBook(new Book("book3", "author3"));
liabaraian.showBooks();
const book1 = liabaraian.findBook("book1");
if (book1)
    member1.borrowBook(book1);
const people = [liabaraian, member1, member2];
people.forEach(people => {
    console.log(`${people.name} ${people.getRole()}`);
});
export {};
//# sourceMappingURL=index.js.map