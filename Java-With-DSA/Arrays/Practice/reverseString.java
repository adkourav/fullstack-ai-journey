public class reverseString {
    // public String ReverseString(String s)
    public static void main(String args[])
    {

        String s = "hello";
        char[] arr= s.toCharArray();

        int left = 0 ; 
        int right = arr.length-1;

        while(right > left){
            // swap 
            char temp = arr[right];
            arr[right] = arr[left];
            arr[left] = temp;

            right --;
            left++;
        }
        // return new String(arr);
        System.out.println(new String(arr));
    }

}
