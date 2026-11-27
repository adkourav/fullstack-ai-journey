public class sumofDigit {
    
    static int Sumofdigit(int a){
        int sum = 0 ; 
        // int num ; 

        while (a > 0 ){
            int digit = a % 10 ; 
            sum  = sum + digit;
            a = a/10; 
        }
        return sum;
        // System.out.println(a);
    }

    public static void main (String args[]){

        int a = 12345;
        System.out.print(Sumofdigit(a));
        // Sumofdigit(a);
    }
}
