import javax.swing.*;
import java.awt.*;
import java.awt.event.*;
public class trafficLight extends JFrame implements ActionListener {
    private JRadioButton redButton, yellowButton, greenButton;
    private ButtonGroup bg;
    private JPanel lp;
    public trafficLight() {
        setTitle("Traffic Light Simulator");
        setSize(300, 400);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
        redButton = new JRadioButton("Red");
        yellowButton = new JRadioButton("Yellow");
        greenButton = new JRadioButton("Green");
        bg = new ButtonGroup();
        bg.add(redButton);
        bg.add(yellowButton);
        bg.add(greenButton);
        redButton.addActionListener(this);
        yellowButton.addActionListener(this);
        greenButton.addActionListener(this);
        lp = new JPanel();
        lp.setPreferredSize(new Dimension(200, 200));
        lp.setBackground(Color.black);
        Container cp = getContentPane();
        cp.setLayout(new FlowLayout());
        cp.add(redButton);
        cp.add(yellowButton);
        cp.add(greenButton);
        cp.add(lp);
        setVisible(true);
    }
    @Override
    public void actionPerformed(ActionEvent e) {
        if (e.getSource() == redButton) {
            setLight(Color.red);
            JOptionPane.showMessageDialog(this, "Stop! (Red light)");

        } else if (e.getSource() == yellowButton) {
            setLight(Color.yellow);
            JOptionPane.showMessageDialog(this, "Caution! (Yellow light)");
        } else if (e.getSource() == greenButton) {
            setLight(Color.green);
            JOptionPane.showMessageDialog(this, "Go! (Green light)");
        }
    }
    private void setLight(Color color) {
        lp.setBackground(color);
    }
    public static void main(String[] args) {
        new trafficLight();
    }
}
