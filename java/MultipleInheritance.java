import java.util.Scanner;

interface Exam {
    void percentage_call();
}

class Student implements Exam {
    int rollno;
    String name;
    int marks1, marks2;
    double percentage;

    Student(int rollno, String name, int marks1, int marks2) {
        this.rollno = rollno;
        this.name = name;
        this.marks1 = marks1;
        this.marks2 = marks2;
    }

    @Override
    public void percentage_call() {
        percentage = (marks1 + marks2) / 2.0;
    }

    void display() {
        System.out.println("Name of Student: " + name);
        System.out.println("Roll No. of Student: " + rollno);
        System.out.println("Marks of Subject 1: " + marks1);
        System.out.println("Marks of Subject 2: " + marks2);
        System.out.println("Percentage: " + percentage + "%");
    }
}

public class MultipleInheritance {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String name = sc.nextLine();
        int rollno = sc.nextInt();
        int marks1 = sc.nextInt();
        int marks2 = sc.nextInt();

        Student s = new Student(rollno, name, marks1, marks2);

        s.percentage_call();
        s.display();

        sc.close();
    }
}