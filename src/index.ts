class Book {
    constructor(public title: string, public author: string, public available: boolean = true) { }
}

class Person {
    constructor(public name: string, public id: number) { }

    getRole(): string {
        return 'Person';
    }
}

class Librain extends Person {
    private libraryBooks: Book[] = [];

    constructor(name: string, id: number) {
        super(name, id);
    }

    getRole(): string {
        return "Libarary";
    }

    addBook(book: Book): void {
        this.libraryBooks.push(book);
        console.log(`Book ${book.title} added to liabaray`);
    }

    showBooks(): void {
        console.log("All books : ");
        this.libraryBooks.forEach((book, index) => {
            console.log(`${index + 1}. ${book.title}`)
        })
    }

    findBook(title: string): Book | undefined {
        return this.libraryBooks.find(book => book.title === title);
    }

}

class Merber extends Person {
    private borrowedBooks: Book[] = [];
    constructor(name: string, id: number) {
        super(name, id);
    }

    borrowBook(book: Book): void {
        if (book.available) {
            this.borrowedBooks.push(book);
            book.available = false;
            console.log(`Book ${book.title} borrowed`)
        } else {
            console.log(`Book ${book.title} not available`);
        }
    }

    returnBorrowedBook(bookTitle: string): void {
        const index:number = this.borrowedBooks.findIndex(book => book.title === bookTitle);
        if(index >= 0) {
            this.borrowedBooks[index]!.available = true;
            console.log(`book ${bookTitle} returned`);
            this.borrowedBooks.slice(index, 1);
        } else {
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
if(book1) member1.borrowBook(book1);


const people: Person[] = [liabaraian,member1,member2];

people.forEach(people => {
    console.log(`${people.name} ${people.getRole()}`)
})