public class fabonacciseries {
    static void fabonacci(int n ){

        int first = 0 ; 
        int second = 1 ; 

        System.out.print(first + " ");

        if(n > 1 ){
            System.out.print(second +" ");

        }

        for(int i = 2 ; i< n ; i++){

             int next = first + second; 

             System.out.print(next + " ");

             first = second;
             second = next ; 
             
             i += 1 ;

        }
    }

    public static void main (String args[]){
        int n = 15; 

        fabonacci(n);
    }
}
