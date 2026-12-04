// package constructors;

class ConstructorStudent {
    String name ; 
    int roll ; 

    // constructor 
    ConstructorStudent (){
        System.out.println("constructoe is calling ");
    }
}

public class constructor{
    public static void main(String args[]){
        ConstructorStudent s1 = new ConstructorStudent ();
        System.out.println(s1);
    }
}