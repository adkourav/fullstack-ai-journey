package OOPS.staticmembers;

class Book {
    int price ;
    static int count ; 

    public Book(int price){
        this.price = price;
        count++;
    }
}

public class precticeque8 {
    public static void main(String args[]){
        System.out.println(Book.count+" ");
        new Book(150);
        new Book(250);
        // Book b3 = new Book(250);
        System.out.println(Book.count);
        // System.out.println(price);
    }
}
