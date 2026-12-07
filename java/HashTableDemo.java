import java.util.Hashtable;
import java.util.Enumeration;
import java.util.Scanner;
public class HashTableDemo {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Hashtable<String, String> hashtable = new Hashtable<>();
        int numPairs = scanner.nextInt();
        scanner.nextLine();
        for (int i = 0; i < numPairs; i++) {
            String key = scanner.nextLine();
            String value = scanner.nextLine();
            hashtable.put(key, value);
        }
        Enumeration<String> keys = hashtable.keys();
        System.out.println("\nHashtable contents:");
        while (keys.hasMoreElements()) {
            String key = keys.nextElement();
            System.out.println("Key: " + key + " Value: " + hashtable.get(key));
        }
        scanner.close();
    }
}
