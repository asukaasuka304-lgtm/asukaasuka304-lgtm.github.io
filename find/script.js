var count = 0;

var found1 = false;
var found2 = false;
var found3 = false;
var found4 = false;
var found5 = false;
function findDifference(number) {
    if (number == 1 && found1 == false) {
        found1 = true;
        count = count + 1;
    }
    if (number == 2 && found2 == false) {
        found2 = true;
        count = count + 1;
    }
    if (number == 3 && found3 == false) {
        found3 = true;
        count = count + 1;
    }
    if (number == 4 && found4 == false) {
        found4 = true;
        count = count + 1;
    }
    if (number == 5 && found5 == false) {
        found5 = true;
        count = count + 1;
    }
document.getElementById("progress").innerHTML ="已找到 " + count + " / 5 处不同";
    if (count == 5) {
        alert("恭喜你！全部找到了！");
    }
}
