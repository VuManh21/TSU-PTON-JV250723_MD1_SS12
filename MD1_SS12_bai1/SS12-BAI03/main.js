let num = Number(prompt("hay nhap so nguyen ma ban muon "));

if (isNaN(num) || num === undefined) {
    alert("hay nhap lai so tuoi cua ban");

} else if (!Number.isInteger(num)) {
    console.log(`so ban chon la ${num} khong phai la so nguyen ` );

}else if (num >10) {
   console.log(`so nguyen ban chon ${num} > 10`);
   
}else {
    console.log(`so nguyen ban chon ${num} < 10`);
}
