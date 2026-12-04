package psuadocodes;

public class psuado {
    public static int test() {
        try {
            return 1;
        } finally {
            System.out.print("F ");
        }
    }

    public static void main(String args[]) {

        // in main:
        System.out.println(test());

    }
}