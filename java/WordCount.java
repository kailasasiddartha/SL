import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;
public class WordCount {
    public static void main(String[] args) throws FileNotFoundException {
        Scanner scanner = new Scanner(System.in);
        String fileName = scanner.nextLine();
        
        File file = new File(fileName);
        Scanner filereader = new Scanner(file);
        int Characters=0;
        int words=0;
        int lineNumber = 0;
        while (filereader.hasNextLine()) {
            String line = filereader.nextLine();
            Characters+=line.length();
            lineNumber++;
            if (filereader.hasNextLine()){
                Characters++;
            }
            String trimmed=line.trim();
            if(!trimmed.isEmpty()){
                String word[]=trimmed.split("\\s+");
                words+=word.length;
            }
        }
        
        filereader.close();
        scanner.close();
        System.out.println("\nThe number of characters is " + Characters);
        System.out.println("The number of words is " + words);
        System.out.println("The number of lines is " + lineNumber);
    }
}