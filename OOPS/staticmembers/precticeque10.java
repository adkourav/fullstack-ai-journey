package OOPS.staticmembers;

class test{
    static int a = 10 ; 
    static int b ;

    static void changeB(){
        b = a*3;
    }
}

public class precticeque10 {
    
    public static void main(String args[]){
        
        // original lines or code its show yellow line 
        
        // test t = new test();
        // t.changeB();

        // edit lines or code 

        new test();
        test.changeB();

        System.out.println((test.a)+(test.b));
    }
}
