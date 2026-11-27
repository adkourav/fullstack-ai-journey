
public class secondsmallest {
    
    static int SecondSmallest(int[] a){

        // create two integers 
        int min1 = 0 ; 
        int min2 = 0 ; 
        // int min3 = 0 ;

        if (a[0] < a[1]){
            min1 = a[1];
            min2 = a[0];
        }
        else {
            min1 = a[0];
            min2 = a[1];
        }

        for(int i = 0 ; i < a.length ; i++){

            if(a[i] < min1){
                min2 = min1 ;
                min1 = a[i];
            }
            else if(a[i]<min2){
                min2 = a[i];
            }
        }
        return min2 ;
    }
    public static void main(String args[]){
        int [] a = {20,42,6,25,30,88};
        System.out.println("secondsmallest :- "+ SecondSmallest(a));
    }
}
