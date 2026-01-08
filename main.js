const a = document.getElementById("a");
const b = document.getElementById("b");
const result = document.getElementById("result");

function check(){ //hàm kiểm tra input có rỗng không và trả về 2 giá trị só
    const aValue = a.value;
    const bValue = b.value;
    if(aValue == "" || bValue == ""){ //nếu rỗng thì báo lỗi và kết thúc
        alert("Lỗi");
        return;
    }
    return [parseFloat(aValue), parseFloat(bValue)]; //trả về 2 giá trị só
}
function cong(){ //hàm cộng
    const [A, B] = check(); //kiểm tra và lấy 2 giá trị số
    result.innerHTML = A+B; //in ra kết quả
}
function tru(){ //trừ 
    const [A, B] = check(); //kiểm tra và lấy 2 giá trị số
    result.innerHTML = A-B; //in ra kết quả
}
function nhan(){ //nhân 
    const [A, B] = check(); //kiểm tra và lấy 2 giá trị số
    result.innerHTML = A*B; //in ra kết quả
}
function chia(){ //chia 
    const [A, B] = check(); //kiểm tra và lấy 2 giá trị số
    if(B==0){ //nếu mãu số là 0 thì báo lỗi
        alert("Cannot divide by zero!");
        return;
    }
    result.innerHTML = A/B; //in ra kết quả
}



