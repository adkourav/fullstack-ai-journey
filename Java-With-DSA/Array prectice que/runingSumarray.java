
public class runingSumarray {
    
    public static void main (String args[]){

        int[] ar = {3,1,2,10,1};
        int sum = 0 ; 

        for(int i = 0 ; i<ar.length ; i++){

            sum += ar[i];
            ar[i] = sum;

        }

        for(int i = 0 ; i < ar.length ; i++){
            System.out.println(ar[i]+" ");
        }
        System.out.println(sum);
    }
}
