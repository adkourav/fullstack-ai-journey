import java.util.Arrays;
public class reverseArray {

    //  public static int reversearray(int[] arr)
    public static void main (String args[])
    {
        int[] arr = {1,2,3,4,5};

        int start = 0 ;
        int end = arr.length -1;

        while(start < end){
            // swap 
            int temp = arr[end];
            arr[end] = arr[start];
            arr[start] = temp;

            start++;
            end--;

        }
        System.out.println(Arrays.toString(arr));
    }
    
}
