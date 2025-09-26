document.getElementById("addBtn").addEventListener("click", function () {
  let task = document.getElementById("task").value.trim();
  let priority = document.getElementById("priority").value;
  let givenDate = document.getElementById("givenDate").value;
  let submissionDate = document.getElementById("submissionDate").value;

  if (task === "" || priority === "" || givenDate === "" || submissionDate === "") {
    alert("Please fill all fields!");
    return;
  }

  let tableBody = document.querySelector("#todoTable tbody");
  let newRow = document.createElement("tr");

  newRow.innerHTML = `
    <td>${task}</td>
    <td>${priority}</td>
    <td>${givenDate}</td>
    <td>${submissionDate}</td>
  `;

  tableBody.appendChild(newRow);

  
  document.getElementById("todoForm").reset();
});
