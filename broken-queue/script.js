const taskList = document.getElementById("task-list");
const loadMoreBtn = document.getElementById("load-more");

let nextId = 4;

// BUG: attaches a click listener to each button that exists RIGHT NOW.
// Any row added later by "Load more" never gets this treatment.
function wireUpCompleteButtons() {
  document.querySelectorAll(".complete-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const row = btn.closest(".task-row");
      row.classList.add("done");
      btn.textContent = "Done";
      btn.disabled = true;
    });
  });
}

wireUpCompleteButtons();

loadMoreBtn.addEventListener("click", function () {
  for (let i = 0; i < 2; i++) {
    const li = document.createElement("li");
    li.className = "task-row";
    li.dataset.id = nextId;
    li.innerHTML =
      '<span class="task-title">Review clip CLIP-0' + (230 + nextId) + '</span>' +
      '<button class="complete-btn">Mark complete</button>';
    taskList.appendChild(li);
    nextId++;
  }
});
