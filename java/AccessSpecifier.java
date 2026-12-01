
import java.util.Scanner;

class A {
    private int a;
    public int b;
    protected int c;
    int d;

    public void setA(int a) {
        this.a = a;
    }

    public void print() {
        System.out.println(a + " " + b + " " + c + " " + d);
    }
}

class B {
    A obj = new A();
    void display(){
    obj.print();
    }
}

public class AccessSpecifier {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int a = scanner.nextInt();
        int b = scanner.nextInt();
        int c = scanner.nextInt();
        int d = scanner.nextInt();
        A objA = new A();
        objA.setA(a);
        objA.b = b;
        objA.c = c;
        objA.d = d;
        B objb = new B();
        objb.obj.setA(a);
        objb.obj.b=b;
        objb.obj.c=c;
        objb.obj.d=d;
        objb.display();
        scanner.close();
    }
}