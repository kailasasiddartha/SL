
import java.util.*;

public class HashTableDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Hashtable<String, String> ht = new Hashtable<>();

        int n = sc.nextInt();
        sc.nextLine();

        for (int i = 0; i < n; i++) {
            String key = sc.nextLine();
            String value = sc.nextLine();

            ht.put(key, value);
        }

        System.out.println("Hashtable contents:");

        for (Map.Entry<String, String> entry : ht.entrySet()) {
            System.out.println("Key: " + entry.getKey() +
                               " Value: " + entry.getValue());
        }

        sc.close();
    }
}
