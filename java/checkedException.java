import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;
import java.util.Scanner;
public class checkedException {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String filepath = scanner.nextLine();
        BufferedReader br = null;
        String line;
        try {
            br = new BufferedReader(new FileReader(filepath));
            while ((line = br.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.err.println("Error reading file");
        } finally {
            try {
                if (br != null) br.close();
            } catch (IOException e) {
                System.err.println("Error closing BufferedReader: " + e.getMessage());
            }
        }
        scanner.close();
    }
}
