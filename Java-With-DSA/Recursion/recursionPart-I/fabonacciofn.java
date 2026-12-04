public class fabonacciofn {

    public static int fabonacci(int n) {
        if (n == 0) {
            return n;
        } else if (n == 1) {
            return n;
        }

        int fnm1 = fabonacci(n - 1);
        // return fnm1;
        int fnm2 = fabonacci(n - 2);
        
        // return fnm2;

        int fib = fnm1 + fnm2;

        return fib ;
    }

    public static void main(String args[]) {
        int n = 5;

        System.out.println(fabonacci(n));
    }
}
