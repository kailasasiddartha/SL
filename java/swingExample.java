import javax.swing.*;
import java.awt.event.*;

public class swingExample {
    public static void main(String[] args) {

        JFrame frame = new JFrame("Button Example");

        JTextField textField = new JTextField(20);
        JButton button = new JButton("Click Here");

        button.addActionListener(new ActionListener() {
            public void actionPerformed(ActionEvent e) {
                textField.setText("Welcome to griet.");
            }
        });

        frame.setLayout(new java.awt.FlowLayout());

        frame.add(textField);
        frame.add(button);

        frame.setSize(350, 150);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}
