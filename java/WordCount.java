import java.io.*;
class WordCount {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();
        int s1, ch = 0, ln = 0, wd = 0;
        FileInputStream fin = new FileInputStream(s);
        do {
            s1 = fin.read();
            if (s1 != -1) {
                ch++;
                 if ((char) s1 == '\n') {
                    ln++;
                }
            }
                if ((char) s1 == ' ' || (char) s1 == '\n') {
                    wd++;
                }

        } while (s1 != -1);
         if (ch > 0 ) {
            wd++;
        }
        System.out.println("The number of characters is " + ch);
        System.out.println("The number of words is " + wd);
        System.out.println("The number of lines is " + ln);
        fin.close();
    }
}
