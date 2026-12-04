class Animal {
    // constructor

    Animal() {
        System.out.println("Animal constructor ");
    }
}

// child class
class dog extends Animal {

    // constructor

    dog() {
        super(); // parent class constructor calling
        System.out.println("dog constructor");
    }

}

public class Superkeyword {

    public static void main(String args[]) {
        dog d = new dog();
        System.out.println(d);
    }
}

// public class Superkeyword {

// public static void main(String args[]) {
// dog d = new dog();
// }
// }
