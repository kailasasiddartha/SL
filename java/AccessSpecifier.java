import java.util.Scanner;
class A {
    private int a;
    public int b;
    protected int c;
    int d;
    void setA(int a) {
        this.a = a;
    }
    void print() {
        System.out.println(a + " " + b + " " + c + " " + d);
    }
}
class B {
    A x = new A();
    void print1() {
        x.print();
    }
}
class AccessSpecifier {
    public static void main(String[] args) {
       Scanner sc = new Scanner(System.in);
       A objA = new A();
        int a = sc.nextInt();
        objA.setA(a);
       objA.b = sc.nextInt();
        objA.c = sc.nextInt();
        objA.d = sc.nextInt();
        B y = new B();
        y.x = objA;
        y.print1();
       sc.close();
         }
    }
