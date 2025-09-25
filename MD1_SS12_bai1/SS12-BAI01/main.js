let a = Number(prompt("hay nhap so a"));
let b = Number(prompt("hay nhap so b"));

if (isNaN(a) || isNaN(b)) {
    alert("hay nhap lai so a va b");

} else {
    console.log(`chu so a va b ban chon la ${a} ; ${b} `
    );

if(a%b===0 && b!==0 ){
    console.log("so a chia het cho so b");
    alert("so a chia het cho so b");
}else {
    console.log("so a khong chia het cho so b");
    alert("so a khong chia het cho so b");

} }