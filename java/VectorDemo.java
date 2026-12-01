import java.util.*;

public class VectorDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Vector<Integer> vec = new Vector<>();

        int n = sc.nextInt();

        for (int i = 0; i < n; i++) {
            int element = sc.nextInt();
            vec.addElement(element);
        }

        System.out.println("Elements are:");

        for (int i = 0; i < vec.size(); i++) {
            System.out.print(vec.elementAt(i) + " ");
        }

        sc.close();
    }
}