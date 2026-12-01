import java.util.Scanner;
import java.util.StringTokenizer;

public class token {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();
        StringTokenizer st = new StringTokenizer(line);
        
        int totalTokens = st.countTokens();
        System.out.println("Total Number of tokens:" + totalTokens);

        int sum = 0;
        while (st.hasMoreTokens()) {
            String token = st.nextToken();
            try {
                int num = Integer.parseInt(token);
                System.out.print(num+" ");
                sum += num;
            } catch (NumberFormatException e) {
                System.out.println();
                System.out.println("non integer is encountered. terminated.");
                sc.close();
                return;
            }
        }
        System.out.println();
        System.out.println("Sum of tokens :" + sum);
        sc.close();
    }
}