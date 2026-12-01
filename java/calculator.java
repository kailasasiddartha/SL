import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class calculator {
    public static void main(String[] args) {

        JFrame frame = new JFrame("Simple Calculator");

        JTextField num1 = new JTextField(10);
        JTextField num2 = new JTextField(10);
        JTextField result = new JTextField(10);
        result.setEditable(false);

        JButton add = new JButton("+");
        JButton sub = new JButton("-");
        JButton mul = new JButton("*");
        JButton div = new JButton("/");

        JLabel l1 = new JLabel("First Number:");
        JLabel l2 = new JLabel("Second Number:");
        JLabel l3 = new JLabel("Result:");

        ActionListener calculate = new ActionListener() {
            public void actionPerformed(ActionEvent e) {

                try {
                    double a = Double.parseDouble(num1.getText());
                    double b = Double.parseDouble(num2.getText());
                    double r = 0;

                    String op = e.getActionCommand();

                    switch (op) {
                        case "+":
                            r = a + b;
                            break;

                        case "-":
                            r = a - b;
                            break;

                        case "*":
                            r = a * b;
                            break;

                        case "/":
                            if (b == 0) {
                                result.setText("Cannot divide by zero");
                                return;
                            }
                            r = a / b;
                            break;
                    }

                    result.setText(String.valueOf(r));

                } catch (NumberFormatException ex) {
                    result.setText("Enter valid numbers");
                }
            }
        };

        add.addActionListener(calculate);
        sub.addActionListener(calculate);
        mul.addActionListener(calculate);
        div.addActionListener(calculate);

        frame.setLayout(new FlowLayout());

        frame.add(l1);
        frame.add(num1);

        frame.add(l2);
        frame.add(num2);

        frame.add(l3);
        frame.add(result);

        frame.add(add);
        frame.add(sub);
        frame.add(mul);
        frame.add(div);

        frame.setSize(350, 250);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}
