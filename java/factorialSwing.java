import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class factorialSwing {
    public static void main(String[] args) {

        JFrame frame = new JFrame("Factorial Calculator");

        JLabel label1 = new JLabel("Enter Number:");
        JTextField input = new JTextField(10);

        JLabel label2 = new JLabel("Factorial:");
        JTextField output = new JTextField(15);
        output.setEditable(false);

        JButton button = new JButton("Compute");

        button.addActionListener(new ActionListener() {
            public void actionPerformed(ActionEvent e) {

                try {
                    int n = Integer.parseInt(input.getText());

                    if (n < 0) {
                        output.setText("Invalid Input");
                        return;
                    }

                    if (n > 20) {
                        output.setText("Enter number <= 20");
                        return;
                    }

                    long fact = 1;

                    for (int i = 1; i <= n; i++) {
                        fact = fact * i;
                    }

                    output.setText(String.valueOf(fact));

                } catch (NumberFormatException ex) {
                    output.setText("Enter valid integer");
                }
            }
        });

        frame.setLayout(new FlowLayout());

        frame.add(label1);
        frame.add(input);
        frame.add(label2);
        frame.add(output);
        frame.add(button);

        frame.setSize(350, 180);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}
