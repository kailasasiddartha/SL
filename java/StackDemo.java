import java.util.*;

public class StackDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Stack<Integer> stack = new Stack<>();

        while (true) {
            int choice = sc.nextInt();

            switch (choice) {

                case 1:
                    int element = sc.nextInt();
                    stack.push(element);
                    break;

                case 2:
                    if (stack.isEmpty()) {
                        System.out.println("Stack is empty. Nothing to pop.");
                    } else {
                        stack.pop();
                    }
                    break;

                case 3:
                    if (stack.isEmpty()) {
                        System.out.println("Stack is empty. Nothing to peek.");
                    } else {
                        System.out.println("Top element: " + stack.peek());
                    }
                    break;

                case 4:
                    if (stack.isEmpty()) {
                        System.out.println("Stack is empty.");
                    } else {
                        System.out.println("Stack is not empty.");
                    }
                    break;

                case 5:
                    if (stack.isEmpty()) {
                        System.out.println("Stack is empty. No elements to display.");
                    } else {
                        System.out.println("Elements in the stack:");
                        for (int i = stack.size() - 1; i >= 0; i--) {
                            System.out.println(stack.get(i));
                        }
                    }
                    break;

                case 6:
                    System.out.println("Exiting program.");
                    sc.close();
                    return;

                default:
                    System.out.println("Invalid choice.");
            }
        }
    }
}