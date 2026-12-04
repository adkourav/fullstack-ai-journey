
public class SumNnaturalnum {

    public static int sum(int n ){
        // base class 
        if(n==1){
           return 1;
        }
        
        int fnm1 = sum(n-1);
        int fn = n+fnm1;
        return fn;
    }

    public static void main(String args[]){
        int n = 5 ; 

        System.out.println(sum(n));
    }
    
}
