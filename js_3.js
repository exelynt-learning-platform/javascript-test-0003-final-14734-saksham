/*
Expected Output:
1
0 1
1 0 1
0 1 0 1
1 0 1 0 1
0 1 0 1 0 1
*/

var rows = 6;

for (var i = 1; i <= rows; i++) {
    var line = "";
    var value;
    
    if (i % 2 == 1) {
        value = 1;
    } else {
        value = 0;
    }
    
    for (var j = 1; j <= i; j++) {
        line = line + value + " ";
        if (value == 1) {
            value = 0;
        } else {
            value = 1;
        }
    }
    
    console.log(line);
}
