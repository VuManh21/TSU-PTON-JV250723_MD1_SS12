let age=Number(prompt("hay nhap so tuoi cua ban"));
if(age === null|| isNaN(age)){
    alert("ban chua nhap so tuoi");
} else if (age >=15){
    console.log("ban du dieu kien vao lop 10");
    alert("ban du dieu kien vao lop 10");
}else {
    alert(" ban khong du dieu kien vao lop 10")
}