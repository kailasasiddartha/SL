import java.io.*;
import java.util.*;
import java.nio.file.*;
import java.time.*;
class FileInformation {
    public static void main(String[] args) {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        try {
            String s = br.readLine();
            File f = new File(s);
            if (f.exists()) {
                System.out.println("File exists");
                if (f.canRead()) {
                    System.out.println("File is readable");
                }
                if (f.canWrite()) {
                    System.out.println("File is writable");
                }
                if (f.isFile()) {
                    System.out.println("It is a file");
                } else if (f.isDirectory()) {
                    System.out.println("It is a directory");
                }
                System.out.println("The length of the file is " + f.length() + " bytes");

            } else {
                System.out.println("File does not exist");
            }
        } catch (IOException e) {
            System.out.println("An error occurred: " + e.getMessage());
        }
    }
}
