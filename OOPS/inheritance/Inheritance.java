package OOPS.inheritance;

 //base class
 class InheritanceAnimal {
    String color;

    // constructor 
    InheritanceAnimal (){
        System.out.println("constructor calling from animal cls ");
    }

    // function 
    void eats(){
        System.out.println("eating ");
    }
    // another function 
    void breath(){
        System.out.println("Breathing ");
    }
}
// drive class / subclass 
// "extends ":- it is use to inherit the properties of base class 

class InheritanceFish extends InheritanceAnimal {

    // InheritanceAnimal a = new InheritanceAnimal();

    InheritanceFish(){
        System.out.println("cnstructor calling fron fish cls");
    }

    int fins ; 
    void swim (){
        System.out.println("Swims in water ");
    }
}


// main funcation call or main class 

public class Inheritance{
    public static void main (String args[]){
     
        new InheritanceFish();

        
    }
}
