
document.getElementById("studentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();
    const studentId = document.getElementById("studentId").value.trim();
    const semester = document.getElementById("semester").value;
    const subject = document.getElementById("subject").value;

    const studentDetails = {
        name: studentName,
        id: studentId,
        semester: semester,
        subject: subject
    };

    sessionStorage.setItem("studentDetails", JSON.stringify(studentDetails));

    alert("Registration successful! Welcome, " + studentName);

    window.location.href = "/quiz";
});
