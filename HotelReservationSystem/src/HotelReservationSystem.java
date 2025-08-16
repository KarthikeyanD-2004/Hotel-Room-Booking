import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
import java.sql.*;

public class HotelReservationSystem extends JFrame {

    private JTable roomTable;
    private DefaultTableModel tableModel;
    private JButton bookButton, refreshButton;
    private Connection conn;

    public HotelReservationSystem() {
        setTitle("Hotel Reservation System");
        setSize(800, 500);
        setLocationRelativeTo(null);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setLayout(new BorderLayout());

        connectDB();

        tableModel = new DefaultTableModel(
            new String[]{"Room ID", "Room Number", "Type", "Price", "Status"}, 0
        );
        roomTable = new JTable(tableModel);
        refreshRoomData();

        add(new JScrollPane(roomTable), BorderLayout.CENTER);

        JPanel buttonPanel = new JPanel();
        bookButton = new JButton("Book Selected Room");
        refreshButton = new JButton("Refresh");
        buttonPanel.add(bookButton);
        buttonPanel.add(refreshButton);
        add(buttonPanel, BorderLayout.SOUTH);

        bookButton.addActionListener(e -> bookRoom());
        refreshButton.addActionListener(e -> refreshRoomData());
    }

    private void connectDB() {
        try {
            conn = DriverManager.getConnection("jdbc:sqlite:db/hotel.db");
        } catch (SQLException e) {
            JOptionPane.showMessageDialog(this, "Database connection failed: " + e.getMessage());
            System.exit(1);
        }
    }

    private void refreshRoomData() {
        tableModel.setRowCount(0);
        try {
            Statement stmt = conn.createStatement();
            ResultSet rs = stmt.executeQuery("SELECT * FROM rooms ORDER BY room_number");
            while (rs.next()) {
                int id = rs.getInt("id");
                String number = rs.getString("room_number");
                String type = rs.getString("type");
                double price = rs.getDouble("price");
                String status = rs.getString("status");
                tableModel.addRow(new Object[]{id, number, type, price, status});
            }
        } catch (SQLException e) {
            JOptionPane.showMessageDialog(this, "Error fetching room data: " + e.getMessage());
        }
    }

    private void bookRoom() {
        int selectedRow = roomTable.getSelectedRow();
        if (selectedRow == -1) {
            JOptionPane.showMessageDialog(this, "Please select a room to book.");
            return;
        }

        int roomId = (int) tableModel.getValueAt(selectedRow, 0);
        String status = (String) tableModel.getValueAt(selectedRow, 4);

        if (status.equals("booked")) {
            JOptionPane.showMessageDialog(this, "This room is already booked.");
            return;
        }

        try {
            PreparedStatement pst = conn.prepareStatement("UPDATE rooms SET status = 'booked' WHERE id = ?");
            pst.setInt(1, roomId);
            pst.executeUpdate();
            JOptionPane.showMessageDialog(this, "Room booked successfully!");
            refreshRoomData();
        } catch (SQLException e) {
            JOptionPane.showMessageDialog(this, "Booking failed: " + e.getMessage());
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new HotelReservationSystem().setVisible(true));
    }
}
