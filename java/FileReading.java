import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;
public class FileReading {
    public static void main(String[] args) throws FileNotFoundException {
        Scanner scanner = new Scanner(System.in);
        String fileName = scanner.nextLine();
        
        File file = new File(fileName);
        Scanner filereader = new Scanner(file);
        
        int lineNumber = 1;
        while (filereader.hasNextLine()) {
            String line = filereader.nextLine();
            System.out.println(lineNumber + " " + line);
            lineNumber++;
        }
        
        filereader.close();
        scanner.close();
    }
}