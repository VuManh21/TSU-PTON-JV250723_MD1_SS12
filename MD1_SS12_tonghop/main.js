let choose;
let fullName;
let age;


do {
    choose = +prompt(` moi ban nhap lua chon 
        1. nhap ten 
        2. nhap tuoi nguoi dung
        3. in ten va tuoi nguoi dung
        4. in bang cuu chuong cua mot so 
        5. ktra so chan le 
        6. tinh tong tu 1 den N
        7. in cac so trong mot day 
        8. ktra so co phai nguyen to hay khong 
        9. in chuoi dao nguoc
        10. thoat khoi chuong trinh
        `)
    switch (choose) {
        case 1:
            console.log("nhap ten ");
            fullName = prompt("moi nhap ten : ")
            break;
        case 2:
            console.log("nhap tuoi nguoi dung");
            age = prompt(" moi nhap tuoi  :")
            break;
        case 3:
            console.log(` ten cua ban :${fullName}; 
                         tuoi nguoi dung : ${age}`);

            break;
        case 4:
            let number = Number(prompt("moi nhap bang cuu chuong"));
            if (number < 1 || number > 10) {
                console.log("gia tri khong hop le");
            } else {
                for (let i = 1; i <= 10; i++) {
                    console.log(`${number} x ${i}= ${number * i}`);
                }
            }
            break;
        case 5:
            let _number = Number(prompt("moi nhap so"));
            if (_number % 2 == 0) {
                console.log("so chan");

            } else {
                console.log("so le");

            }
            break;
        case 6:
            let sum = 0;
            let number1 = prompt("moi nhap so")
            for (let i = 0; i <= number1; i++) {
                sum = sum + i
            }
            console.log(`tong cac so tu 1 den ${number1} = ${sum}`);
            break;
        case 7:
            let string = prompt("moi ban nhap day bat ki");
            for (let i = 0; i < string.length; i++) {
                if (!isNaN(string[i])) {
                    console.log(string[i]);
                }
            }
            break;
        case 8:
            let number2 = +prompt("moi ban nhap so bat ki");
            let count = 0;
            for (let i = 0; i <= number2; i++) {
                if (number2 % 2 == 0) {
                    count++
                }

            }
            if (count == 2) {
                console.log(`${number2} la so nguyen to`);
            } else {
                console.log(`${number2} khong phai la so nguyen to`);

            }

            break;
        case 9:
            let reverse = prompt("moi ban nhap mot chuoi bat ki");
            let result = "";
            for (let i = reverse.length - 1; i >= 0; i--) {
                result += reverse[i];


            }
            console.log(`truoc khi dao nguoc ${reverse}`);
            console.log(`sau khi dao nguoc ${result}`);

            break;



        default:
            console.log("moi ban nhap lai");

            break;
    }

} while (choose != 10)