public class thiskeyword {
    static class student {
        student() { // constructor
            this(101);
            System.out.println("default constructor ");
        }

        // constructor call another constructor

        student(int id) {
            System.out.println("student ID :- " + id);
        }
    }

    public static void main(String args[]){
    student s = new student();
    }
}


    