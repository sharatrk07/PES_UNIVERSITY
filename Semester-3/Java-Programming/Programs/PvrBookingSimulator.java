class PvrBookingSystem {
    private int availableSeats = 80;

    public synchronized boolean bookSeats(int requestedSeats) {
        if (requestedSeats <= availableSeats) {
            availableSeats -= requestedSeats;
            System.out.println("Booking successful! " + requestedSeats + " seats booked.");
            System.out.println("Remaining seats: " + availableSeats);
            return true;
        } else {
            System.out.println("Not enough seats available. Booking failed for " + requestedSeats + " seats.");
            return false;
        }
    }
}

class User extends Thread {
    private PvrBookingSystem bookingSystem;
    private int requestedSeats;

    public User(PvrBookingSystem bookingSystem, int requestedSeats) {
        this.bookingSystem = bookingSystem;
        this.requestedSeats = requestedSeats;
    }

    @Override
    public void run() {
        bookingSystem.bookSeats(requestedSeats);
    }
}

public class PvrBookingSimulator {
    public static void main(String[] args) {
        PvrBookingSystem bookingSystem = new PvrBookingSystem();

        User user1 = new User(bookingSystem, 20); 
        User user2 = new User(bookingSystem, 50); 
        User user3 = new User(bookingSystem, 30); 
        User user4 = new User(bookingSystem, 10); 

        user1.start();
        user2.start();
        user3.start();
        user4.start();
    }
}
