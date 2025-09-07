// Alert Chapter

// 1)

alert("Welcome")

// 2)

alert("Error! Please enter a valid password.")

// 3)

alert("Welcome to JS Land... \n Happy Coding!")

// 4)

alert("Welcome to JS Land...")

alert("Happy Coding!")

// 5)

console.log("Hello... I can run JS through my web browser's console");

// 6 and 7 done

// Variables For Strings Chapter

// 1)

var Username = "Abdur Rehman";
console.log(Username);

// 2)

var Myname = "Abdur Rehman";
console.log(typeof Myname);

// 3)

var title = "Hello World"

alert(title)

// 4)

var names = "Jhone Done";

alert(names);

var age = "15 Years old";

alert(age);

var data = "Certified Mobile Application Development";

alert(data);

// 5)

var a ="PIZZA \nPIZZ \nPIZ \nPI \nP"
alert(a)

// 6)

var email = "@gmail.com"
alert(email)

// 7)

var book = "A smarter way to learn JavaScript"
alert(book)

// 8)

document.write("Yah! I can write HTML content through JavaScript")

// Variables For Numbers Chapter

// 1)

var age = "I am 15 years old";
console.log(age);

// 2)

var time = "You have visiter this site 14 times"
alert(time)

// 3)

var birth = "My birth years is 2005"

document.write(birth)

// 4)

var name = "Abdur Rehman"
var product = "T-Shirt"
var Quantity = "5"
alert(name)
alert(product)
alert(Quantity)

var shirt = "John Doe Ordered 5 T-shirt(s) on XYZ Clothing store ";

document.write(shirt)

// variables Names: Legal & Illegal Chapter

// 1)

var a = 1,
  b = 2,
  c = 3;

// 2)

// Legal Name

// 1) Camel Case 2) Snake Case 3) Pascal Case 4) Name ke baad Number 5)special character Only used $

// Illigal Name

// 1) number se Start  2) space not allow contain me 3) other programing symtex not allow 4) - (hyphen) not allow 5) common key not allow

// 3)

document.write("Rules for naming JS variables ");

document.write(
  " Variable names can only contain String, Number, and undefined For example $my_1stVariable"
);

document.write(
  " Variable must begin with a letter, $ For example : $name, name or name"
);

document.write(
  " Variable names are case sensitive"
);

document.write(
  " Variable names should not be JS Keyword"
);

// Math Expressions Chapter

// 1)

var a = 3;
var b = 5;
var c = a+b;
document.write(c)

// 2)

var x = 3;
var y = 5;
var z = x-y;
document.write(z)

var a = 3;
var b = 5;
var c = a*b;
document.write(c)

var a = 3;
var b = 5;
var c = a/b;
document.write(c)

// 3)

var after = "Value after variable declaration is undifined";

var number = 5;
document.write(after, "<br>", number);

number = number + 1;

var number2 = 7;

document.write("<br>", number);

number = number + number2;

document.write("<br>", number);

number = number - 1;

document.write("<br>" , number )

var number3 = 
number3 = number3 / 3 ;

document.write("<br>" , number )

// 4)

var ticket = 600
var buying = 5
var sum = ticket * buying
document.write(sum)

// 5)

var table = 4;

document.write(
  table,
  " x 1 =",
  table * 1,
  "<br>",
  table,
  " x 2 =",
  table * 2,
  "<br>",
  table,
  " x 3 =",
  table * 3,
  "<br>",
  table,
  " x 4 =",
  table * 4,
  "<br>",
  table,
  " x 5 =",
  table * 5,
  "<br>",
  table,
  " x 6 =",
  table * 6,
  "<br>",
  table,
  " x 7 =",
  table * 7,
  "<br>",
  table,
  " x 8 =",
  table * 8,
  "<br>",
  table,
  " x 9 =",
  table * 9,
  "<br>",
  table,
  " x 10 =",
  table * 10,
  "<br>"
);

// 6)

var con = 25;
var Fre = 70;
var C = (C = ((Fre - 32) * 5) / 9);
var F = (F = (con * 9) / 5 + 32);

document.write(con, "<sup>o</sup>C is ", F, "<sup>o</sup>F<br>");
document.write(Fre, "<sup>o</sup>F is ", C, "<sup>o</sup>C <br>");

// 7)

var item1 = 650;
var item2 = 100;
var quan1 = 3;
var quan2 = 7;
var charges = 100;

var item = item1 * quan1;
var quan = item2 * quan2;
var total = item + quan + charges;

document.write(
  "<h1>Shopping Cart</h1><br>",
  "Price of item 1 is ",
  item1,
  "<br> Quantity of item 1 is ",
  quan1,
  "<br> Price of item 2 is ",
  item2,
  "<br> Quantity of item 2 is ",
  quan2,
  "<br>Shipping Charges ",
  charges,
  "<br><br> Total cost of your order is ",
  total
);

// 8)

var tmarks = 980;
var mobtained = 804;
var per = mobtained/tmarks*100;
document.write(" <h1> Mark Sheet </h1> <br>" ,"Total marks:" ,tmarks ,"<br> Marks obtained:", mobtained, "<br> Percentage:" , per ,"%")

// 9)

var dollars = 10;
var pakcurd = 104.8;
var dpakcur = dollars * pakcurd;

var Riyals = 25;
var pakrcur = 28;
var rpakcur = Riyals * pakrcur;

var pak = dpakcur + rpakcur;
document.write(pak);

// 10)

var num = 2;
num = 2*10 /2;
document.write(num)

// 11)

var cyear = 2016;
var byear = 1992;
var age = cyear - byear;
document.write(" <h1> Age Calculator </h1> <br>" ,"Current Year:" ,cyear ,"<br> Birth Year:", byear, "<br> Your Age is:" , age,)

// 12)

var Radius = 20;
var circle = 3.142;
var circumference = 2 * Radius * circle;

var area = (circumference * Radius) / 2;

document.write(
  " <h1> The Geometrizer </h1> <br>",
  "Radius of a circle:",
  Radius,
  "<br> The circumference is :",
  circumference,
  "<br> The area is:",
  area
);

// 13)

var Snack = "chocolate chip";
var age = 15;
var maxage = 65;
var Asnaks = 3;
var aget = maxage - age;
var total = Asnaks * aget;

document.write(
  " <h1> The Lifetime Supply Calculator </h1> <br>",
  "Favourite Snack:",
  Snack,
  "<br>Current age:",
  age,
  "<br> Estimeted Maximum Age:",
  maxage,
  "<br> Amount of snaks per day:",
  Asnaks,
  "<br> You will need ",
  total , " chocolate chip to last you until the ripe old age of " , maxage
);



// Math Expressions Chapter

//  1)

var a = 10;

var b = ++a + a++ - --a - a--;

document.write(a);

// 2)

var a = 2;
var b = 1;
var c = --a - --b + ++b + b--;
1 - 0 + 0 + 0;
console.log(a, b);

// 3)

var Name = prompt("Username")
console.log(Name)

// 5)

var Number = prompt("User Number")
console.log(Number)

// 6)

var sub1 = " English";
var sub2 = " Math";
var sub3 = " Urdu";

var tmark1 = 100;
var tmark2 = 100;
var tmark3 = 100;

var omarks1 = +prompt("Obtained Marks");
var omarks2 = +prompt("Obtained Marks");
var omarks3 = +prompt("Obtained Marks");

var per1 = (omarks1 / tmark1) * 100;
var per2 = (omarks2 / tmark2) * 100;
var per3 = (omarks3 / tmark3) * 100;

var tmarks = tmark1 + tmark2 + tmark3;
var omarks = omarks1 + omarks2 + omarks3;

document.write(
  "<table>",
  "<tr><td>Subject</td> <td>Total Marks</td> <td>Obtained Marks</td> <td>Percentage</td></tr>",
  "<tr> <td>",
  sub1,
  "</td> <td>",
  tmark1,
  "</td> <td>",
  omarks1,
  "</td> <td>",
  per1,
  "%",
  "</td></tr>",
  "<tr> <td>",
  sub2,
  "</td> <td>",
  tmark2,
  "</td> <td>",
  omarks2,
  "</td> <td>",
  per2,
  "%",
  "</td></tr>",
  "<tr> <td>",
  sub3,
  "</td> <td>",
  tmark3,
  "</td> <td>",
  omarks3,
  "</td> <td>",
  per3,
  "%",
  "</td></tr>",
  "<tr> <td>",
  " ",
  "</td> <td>",
  tmarks,
  "</td> <td>",
  omarks,
  "</td> <td>",
  (omarks / tmarks) * 100,
  "%",
  "</td></tr>",
  "</table>"
);
