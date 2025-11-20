// 1

var arr = []

// 2

var arr = new Array () 

// 3

var string = ["karach", " lahore", "islamabaad", "peshawar"]

// 4

var number = [1,2,3,4,5]

// 5

var boolean = [true, false]

// 6

var mixture = ["karachi", 123, true,]

// 7

var qualification = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil", "PhD",]
document.write("<h2>QUALIFICATION</h2> <br>")
document.write("1)" + " " + qualification  [0] + "<br>")
document.write("2)" + " " + qualification  [1] + "<br>")
document.write("3)" + " " + qualification  [2] + "<br>")
document.write("4)" + " " + qualification  [3] + "<br>")
document.write("5)" + " " + qualification  [4] + "<br>")
document.write("6)" + " " + qualification  [5] + "<br>")
document.write("7)" + " " + qualification  [6] + "<br>")
document.write("8)" + " " + qualification  [7] + "<br>")

// 8

var studentname = ["Michael", "John", "Tony",]
var score = [320, 230, 480,]
var total = 500;
document.write("<h2>SCORE OF STUDENT</h2> <br>")
document.write ("Score of" + " " + studentname[0] + " " + "is" + " " + score [0] + " " + "Percentage:" + " " + (score [0]/500)*100 + "%" + " " + "<br>" )
document.write ("Score of" + " " + studentname[1] + " " + "is" + " " + score [1] + " " + "Percentage:" + " " + (score [1]/500)*100 + "%" + " " + "<br>" )
document.write ("Score of" + " " + studentname[2] + " " + "is" + " " + score [2] + " " + "Percentage:" + " " + (score [2]/500)*100 + "%" + " " + "<br>" )

// 9

var colors = ["Red","Pink","Purple","Blue","Green"];
document.write("<h2>COLORS</h2> <br>")
document.write(colors + "<br>")

// a
var color = prompt("Enter a color to add at the beginning :")
var c = colors.unshift(color)
document.write(color + "<br>")

// // b
var colr = prompt("Enter a color to add at the end :")
var d = colors.push(color)
document.write(colr + "<br>")

// c
 var col = ["Yellow","Orange"]
 var c = colors.unshift(col)
document.write( color + " " + col + "<br>")

// d
var colors = ["Red","Pink","Purple","Blue","Green"];
colors.splice(0,1)
console.log(colors)

// e
var colors = ["Red","Pink","Purple","Blue","Green"];
colors.splice(4,1)
console.log(colors)

// f
var i = +prompt("At which index do you want to add the color?")
var color = prompt("Color name")
colors.splice(i, color)
console.log(colors)

// g
var i = prompt("At which index do you want to remove the color?")
var count = +prompt("How may colors do you want to remove?")
colors.splice(i, count)
console.log(colors)



// 10

var score = [320, 230, 480, 120];
document.write("<h2>SCORES OF STUDENTS</h2> <br>")
document.write("Scores of Students" + " " + score + "<br>")
var sort = score.sort()
document.write("Ordered Scores of Students" + " " + sort + "<br>")

// 11

var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"]
var selected = ["Karachi", "Islamabad", "Quetta"]
document.write("<h2>Cities</h2> <br>")
document.write("Cities list:" + " " + cities + "<br>")
document.write("Selected cities :" + " " + selected + "<br>")

// 12

var array = ["This","is", "my", "cat"]
var arr = array.join(" ")
document.write("<h2>Array</h2> <br>")
document.write("Array:" + " " + array + "<br>")
document.write(" String :" + " " + arr + "<br>")

// 13

var arr = ["keyboard", "Mouse", "Printer", "Monitor"]
document.write("<h2>FIFO</h2> <br>")
document.write("Device:" + " " + arr + "<br>")
document.write("Out:" + " " + arr[0] + "<br>"  )
document.write("Out:" + " " + arr[1] + "<br>"  )
document.write("Out:" + " " + arr[2] + "<br>"  )
document.write("Out:" + " " + arr[3] + "<br>"  )

// 14

var arr = ["keyboard", "Mouse", "Printer", "Monitor"]
document.write("<h2>LIFO</h2> <br>")
document.write("Device:" + " " + arr + "<br>")
document.write("Out:" + " " + arr[3] + "<br>"  )
document.write("Out:" + " " + arr[2] + "<br>"  )
document.write("Out:" + " " + arr[1] + "<br>"  )
document.write("Out:" + " " + arr[0] + "<br>"  )

// 15

var mobile = ["Apple", "Samsung", "Nokia", "Sony", "Haier"]
document.write("<h2>MOBILE</h2> <br>")
document.write(mobile  [0] + "<br>")
document.write(mobile  [1] + "<br>")
document.write(mobile  [2] + "<br>")
document.write(mobile  [3] + "<br>")
document.write(mobile  [4] + "<br>")







