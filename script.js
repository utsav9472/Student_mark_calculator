let form = document.getElementById("form")

let username = document.getElementById("username");
let engmark = document.getElementById("engmark");
let mathmark = document.getElementById("mathmark");
let scimark = document.getElementById("scimark");

let btn = document.getElementById("submit");
let output = document.getElementById("output");

let Studentinfo = [];

engmark.addEventListener("input", () => {
    let value = engmark.value;
    if (value < 0 && value > 100) {
        btn.disable = true
    }
    mathmark.addEventListener("input", () => {
        let value2 = mathmark.value;
        if (value2 < 0 && value2 > 100) {
            btn.disable = true
        }
    })
    scimark.addEventListener("input", () => {
        let value3 = scimark.value;
        if (value3 < 0 && value3 > 100) {
            btn.disable = true
        }
    })

})



form.addEventListener("submit", (e) => {
    e.preventDefault()
    const Student = {
        Name: username.value,
        Engmark: Number(engmark.value),
        Mathmark: Number(mathmark.value),
        Scimark: Number(scimark.value),
        Total: Number(engmark.value) + Number(mathmark.value) + Number(scimark.value),
        Percentage: ((Number(engmark.value) + Number(mathmark.value) + Number(scimark.value)) / 3).toFixed(2) + "%"
    }
    Studentinfo.push(Student)
    form.reset();
    console.log(Studentinfo)
    display()

    function display() {

        if (Student.Total <= 105 || Student.Engmark < 35 || Student.Mathmark < 35 || Student.Scimark < 35) {
            output.innerHTML += `<h3>Student Name : ${Student.Name} <br></h3>
                     Student Total Marks :${Student.Total}<br>
                     Student Percentage : ${(Student.Percentage)}<br>
                     Student Result : FAIL<br><br>`
        }
        else if (105 < Student.Total && Student.Total <= 300) {
            output.innerHTML += `<h3>>Student Name : ${Student.Name}</h3>
                     <p>Student Total Marks :${Student.Total}</p>
                    <p> Student Percentage : ${(Student.Percentage)}</p>
                     <p>Student Result : PASS</p><br><br>`
        }
    }
})
