import java.util.Scanner;
class FinalKeyword {
    final int MAX_VALUE;
     FinalKeyword(int value)
    {
        MAX_VALUE = value;
    }
    void myMethod()
    {
        System.out.println(MAX_VALUE);
    }
    public static void main(String args[]) {
        Scanner scanner = new Scanner(System.in);
        int value = scanner.nextInt();
        FinalKeyword obj = new FinalKeyword(value);
        obj.myMethod();
    }
}
