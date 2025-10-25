// Review Part Start

let reviewPart = document.getElementById("reviewPart");
let reviewInput = document.getElementById("reviewInput");
let submitBtn = document.getElementById("submitBtn");
let reviewHeading = document.getElementById("reviewHeading");

submitBtn.addEventListener("click", () => {
  let inputValue = reviewInput.value;
  let pragraph = document.createElement("p");
  pragraph.innerText = inputValue;
  reviewPart.appendChild(pragraph);
  reviewInput.value = "";
  reviewHeading.innerText = "Thanks For Your Feedback";
});

// Review Part End

// Delete Part Start

let deletePart = document.getElementById("deletePart");
let deleteText = document.getElementById("deleteText");
let deleteInput = document.getElementById("deleteInput");
let deleteBtn = document.getElementById("deleteBtn");

deleteInput.addEventListener("keyup", () => {
  if (deleteInput.value == "Delete") {
    deleteBtn.removeAttribute("disabled");
  } else {
    deleteBtn.setAttribute("disabled", true);
  }
});
deleteBtn.addEventListener("click", () => {
  deleteText.style.display = "none";
  deleteInput.value = "";
});


// Delete Part End





// let deleteItems = document.getElementById("deleteItems");
// let deleteInput = document.getElementById("deleteInput");
// let deleteBtn = document.getElementById("deleteBtn");

// deleteInput.addEventListener("keyup", () => {
//   if (deleteInput.value == "Delete") {
//     deleteBtn.removeAttribute("disabled");
//   } else {
//     deleteBtn.setAttribute("disabled", true);
//   }
// });
// deleteBtn.addEventListener("click", () => {
//   deleteItems.style.display = "none";
//   deleteInput.value = "";
// });
