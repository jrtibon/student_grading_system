let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

function openModal(){
document.getElementById("modal").style.display="flex";
}

function closeModal(){
document.getElementById("modal").style.display="none";

document.querySelectorAll(".modalContent input").forEach(i=>i.value="");
}

function saveStudent(){

let name=document.getElementById("name").value;
let section=document.getElementById("section").value;

let ias=Number(document.getElementById("ias").value);
let sam=Number(document.getElementById("sam").value);
let sia2=Number(document.getElementById("sia2").value);
let ite3=Number(document.getElementById("ite3").value);
let ite4=Number(document.getElementById("ite4").value);
let capstone1=Number(document.getElementById("capstone1").value);

let student={name,section,ias,sam,sia2,ite3,ite4,capstone1};

if(editIndex===null){
students.push(student);
}else{
students[editIndex]=student;
editIndex=null;
}

localStorage.setItem("students",JSON.stringify(students));

closeModal();
renderStudents();
}

function renderStudents(){

let table=document.getElementById("studentTable");
table.innerHTML="";

let totalGPA=0;
let passing=0;

students.forEach((s,index)=>{

let gpa=(s.ias+s.sam+s.sia2+s.ite3+s.ite4+s.capstone1)/6;

totalGPA+=gpa;

let remarks;

if(gpa>=1.0 && gpa<=2.0){
remarks="Passed";
passing++;
}else if(gpa>2.0 && gpa<=5.0){
remarks="Failed";
}else{
remarks="Invalid";
}

table.innerHTML+=`

<tr>

<td>${index+1}</td>
<td>${s.name}</td>
<td>${s.section}</td>
<td>${s.ias}</td>
<td>${s.sam}</td>
<td>${s.sia2}</td>
<td>${s.ite3}</td>
<td>${s.ite4}</td>
<td>${s.capstone1}</td>
<td>${gpa.toFixed(2)}</td>
<td class="${remarks}">${remarks}</td>

<td>
<button onclick="editStudent(${index})">Edit</button>
<button onclick="deleteStudent(${index})">Delete</button>
</td>

</tr>
`;

});

document.getElementById("totalStudents").innerText=students.length;

let avg=(students.length>0)?(totalGPA/students.length).toFixed(2):0;
document.getElementById("avgGPA").innerText=avg;

document.getElementById("passingStudents").innerText=passing;

}

function editStudent(index){

let s=students[index];

document.getElementById("name").value=s.name;
document.getElementById("section").value=s.section;
document.getElementById("ias").value=s.ias;
document.getElementById("sam").value=s.sam;
document.getElementById("sia2").value=s.sia2;
document.getElementById("ite3").value=s.ite3;
document.getElementById("ite4").value=s.ite4;
document.getElementById("capstone1").value=s.capstone1;

editIndex=index;

openModal();
}

function deleteStudent(index){

students.splice(index,1);

localStorage.setItem("students",JSON.stringify(students));

renderStudents();
}

function searchStudent(){

let input=document.getElementById("search").value.toLowerCase();
let rows=document.querySelectorAll("#studentTable tr");

rows.forEach(row=>{
row.style.display=row.innerText.toLowerCase().includes(input)?"":"none";
});

}

renderStudents();