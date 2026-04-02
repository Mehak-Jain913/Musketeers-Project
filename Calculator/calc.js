let input = document.getElementById("input");
let result = document.getElementById("result");
let history_container = document.getElementById("history_container");
let btn_container = document.getElementById("btn_container");
let btns = document.querySelectorAll(".btn");
let equalBtn = document.querySelector("#equal");

input.value = "0";

let historyData = [];

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (input.value == "0") {
      input.value = btn.value;
    } else {
      input.value += btn.value;
    }
  });
});

let clearAll = () => {
  input.value = "0";
  result.value = "";
};

let backspace = () => {
  input.value = input.value.slice(0, -1);
};

function deleteSingleHistory(id) {
    console.log(id);

  historyData = historyData.filter((e) => e.res != id);

  history_container.innerHTML = "";

  historyData.forEach((data) => {
    history_container.innerHTML += `
            <div class="history_box">
                <button class="deleteBtn" onclick="">D</button>
                <h3>${data.inp}</h3>
                <h4>${data.res}</h4>
            </div>`;
  });
}

let Calc = () => {
  if (input.value != "0") {
    result.value = eval(input.value);

    let obj = {
      inp: input.value,
      res: result.value,
    };

    historyData.push(obj);

    history_container.innerHTML = "";

    historyData.forEach((data) => {
      history_container.innerHTML += `
            <div class="history_box">
                <button class="deleteBtn" onclick="deleteSingleHistory(${data.inp})">D</button>
                <h3>${data.inp}</h3>
                <h4>${data.res}</h4>
            </div>`;
    });
  }
};

// equalBtn.addEventListener('click', equal)

// ===================================

function toggle() {
  console.log("done");

  if (history_container.style.display == "none") {
    history_container.style.display = "flex";
    btn_container.style.display = "none";
  } else {
    history_container.style.display = "none";
    btn_container.style.display = "grid";
  }
}

// ===============================

function clearHistory() {
  historyData = [];
  history_container.innerHTML = `<h1 class="emptyMsg">No History Yet!</h1>`;
}