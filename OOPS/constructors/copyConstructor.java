// package constructors;

class CopyConstructorStudent {
    String name ; 
    int roll; 

    //parametrized constructor 
    CopyConstructorStudent(String name , int roll ){
        this.name = name ; 
        this.roll = roll;
    }

    //copy constructor 

    CopyConstructorStudent (CopyConstructorStudent s){
        this.name = s.name ;
        this.roll = s.roll; 
    }
}

public class copyConstructor {
    public static void main (String args[]){
        // create the first object 
        CopyConstructorStudent s1 = new CopyConstructorStudent("Adarsh" , 101);

        // copy data from s1 into a new object 

        CopyConstructorStudent s2 = new CopyConstructorStudent(s1);

        System.out.println("original object :-");
        System.out.println(s1.name);
        System.out.println(s1.roll);


        // print copy object 

        System.out.println("copied object :- ");
        System.out.println(s2.name);
        System.out.println(s2.roll);
    }
}
