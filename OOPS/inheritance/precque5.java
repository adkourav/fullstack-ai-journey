package OOPS.inheritance;

public class precque5 {
    public static void main(String args[]) {
        vehicle obj1 = new car();
        obj1.print();

        vehicle obj2 = new vehicle();
        obj2.print();
    }
}

class vehicle{
    void print() {
        System.out.println("base class(vehicle");
    }
}

class car extends vehicle {
    void print() {
        System.out.println("drive class(car)");
    }
}
