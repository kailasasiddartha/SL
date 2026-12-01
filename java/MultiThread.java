class MessageThread implements Runnable {
    private String message;
    private int delay;

    MessageThread(String message, int delay) {
        this.message = message;
        this.delay = delay;
    }

    public void run() {
        try {
            while (true) {
                System.out.println(message);
                Thread.sleep(delay);
            }
        } catch (InterruptedException e) {
            System.out.println(message + " thread interrupted");
            Thread.currentThread().interrupt();
        }
    }
}

public class MultiThread {
    public static void main(String[] args) {
        MessageThread t1 = new MessageThread("Good Morning", 1000);
        MessageThread t2 = new MessageThread("Hello", 2000);
        MessageThread t3 = new MessageThread("Welcome", 3000);

        Thread thread1 = new Thread(t1);
        Thread thread2 = new Thread(t2);
        Thread thread3 = new Thread(t3);

        thread1.start();
        thread2.start();
        thread3.start();
    }
}
