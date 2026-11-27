// find the largest element in array 
// we have one array 
// arr = {2,4,6,2,7}; o/p :- 7 



public class largestelement {

    static int largest (int[] ar){

        // we create one max elemnt 
        int max = 0 ; 

        for(int i = 0 ; i < ar.length;i++){

            if (ar[i]>max){

                max = ar[i];
            }
        }
        return max;
    }

    public static void main (String args[]){


        // create a array 
        int[] ar = {3,5,2,7,4};
        System.out.println("largest element :- "+ largest(ar));
    }
}


// o/p :- 7 