import java.util.ArrayList;
import java.util.Scanner;
public class ArrayListDemo {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        ArrayList<Integer> arrayList = new ArrayList<>();
        while (true) {
            int choice = scanner.nextInt();
           switch (choice) {
                case 1:
                    int numElements = scanner.nextInt();
                    for (int i = 0; i < numElements; i++) {
                        int element = scanner.nextInt();
                        arrayList.add(element);
                    }
                    break;
               case 2:
                    if (arrayList.isEmpty()) {
                        System.out.println("The list is empty. Please add elements first.");
                    } else {
                        int element_set = scanner.nextInt();
                        int index_set = scanner.nextInt();
                        if (index_set >= 0 && index_set < arrayList.size()) {
                            arrayList.set(index_set, element_set);
                        } else {
                      System.out.println("Index out of bounds. Please enter a valid index.");
                        }
                    }
                    break;
                case 3:
                    if (arrayList.isEmpty()) {
                        System.out.println("The list is empty. Please add elements first.");
                    } else {
                        int index_remove = scanner.nextInt();
                        if (index_remove >= 0 && index_remove < arrayList.size()) {
                            arrayList.remove(index_remove);
                            System.out.println("Element removed.");
                        } else {
                      System.out.println("Index out of bounds. Please enter a valid index.");
                        }
                    }
                    break;
                case 4:
                    if (arrayList.isEmpty()) {
                        System.out.println("The list is empty. Please add elements first.");
                    } else {
                        System.out.println("Current ArrayList: " + arrayList);
                    }
                    break;
                case 5:
                    System.out.println("Exiting...");
                    scanner.close();
                    System.exit(0);
                    break;
                default:
                    System.out.println("Invalid choice. Please try again.");
                    break;
            }
        }
    }
}
