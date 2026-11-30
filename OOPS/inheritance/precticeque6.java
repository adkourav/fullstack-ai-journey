package OOPS.inheritance;

class PracticeVehicle {
    void print(){
        System.out.println("base class(vehicle)");
    }
}

class PracticeCar extends PracticeVehicle{
    void print1 (){
        System.out.println("drive class(car)");
    }
}


public class precticeque6 {
    public static void main (String args[]){
        // vehicle obj1 = new car();
        // obj1.print1();
        
        PracticeVehicle obj2 = new PracticeVehicle();
        obj2.print();
    }


}
