class MyThread extends Thread{
    public void run(){
        for (int i=0;i<5;i++){
            System.out.println("Thread running: "+i);
            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        }
    }
}
public class threadEX {
    public static void main(String[] args) {
        MyThread thread=new MyThread();
        thread.start();
    }
}
