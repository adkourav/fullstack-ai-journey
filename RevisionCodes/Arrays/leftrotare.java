package RevisionCodes.Arrays;

import java.util.Arrays;

public class leftrotare {

    public static void rotateleft(int[] arr , int k) {

        int n = arr.length;

        k %= n;

        // left rotate
        reverse(arr, 0, k - 1);
        reverse(arr, k, n - 1);
        reverse(arr, 0, n - 1);

    }

    public static void reverse(int[] arr , int start , int end) {

        // int start = 0;
        // int end = arr.length - 1;

        while (start < end) {
            int temp = arr[start];
            arr[start] = arr[end];
            arr[end] = temp;

            start++;
            end--;
        }

    }

    // public static void main(String args[]) {

    //     int[] arr = { 1, 2, 3, 4, 5 };

    //     // reverse(arr);
    //     rotateleft(arr , 2);
    //     System.out.println(Arrays.toString(arr));
    //     }
    public static void main(String args[]) {
        int[] arr = { 1, 2, 3, 4, 5 };
        rotateleft(arr, 2);
        System.out.println(Arrays.toString(arr));
    }
}
