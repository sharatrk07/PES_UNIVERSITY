
set xlabel "Input Size"
set ylabel "Time taken in seconds"
set title "Time efficiency of Bubble Sort"
set style line 1 lc rgb '#FF0000' lt 1 lw 3 pt 9 ps 0.5
set style line 2 lc rgb '#00AE90' lt 2 lw 5 pt 15 ps 1
plot "bubble_time.txt" using 1:2 with linespoints title "Actual Time",      "bubble_time.txt" using 1:3 with linespoints title "Estimated Time"
set term png
set output "bubble_sort_efficiency.png"
replot
pause -1
