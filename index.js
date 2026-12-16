// === State ===
const state = {
  bank: [],
  odds: [],
  evens: [],
};

// === State Functions ===
function addNumber(num) {
  if (!Number.isNaN(num)) {
    state.bank.push(num);
    render();
  }
}

function sortOne() {
  if (state.bank.length === 0) return;

  const num = state.bank.shift();
  if (num % 2 === 0) {
    state.evens.push(num);
  } else {
    state.odds.push(num);
  }
  render();
}

function sortAll() {
  while (state.bank.length > 0) {
    const num = state.bank.shift();
    if (num % 2 === 0) {
      state.evens.push(num);
    } else {
      state.odds.push(num);
    }
  }
  render();
}

// === Component Functions ===
function NumberForm() {
  const $form = document.createElement("form");

  const $label = document.createElement("label");
  $label.textContent = "Add a Number to the Bank ";

  const $input = document.createElement("input");
  $input.type = "number";
  $input.name = "number";
  $label.append($input);

  const $addBtn = document.createElement("button");
  $addBtn.type = "button";
  $addBtn.textContent = "Add number";

  const $sortOneBtn = document.createElement("button");
  $sortOneBtn.type = "button";
  $sortOneBtn.textContent = "Sort 1";

  const $sortAllBtn = document.createElement("button");
  $sortAllBtn.type = "button";
  $sortAllBtn.textContent = "Sort All";

  // Event listeners 
  $addBtn.addEventListener("click", () => {
    if ($input.value !== "") {
      addNumber(Number($input.value));
    }
  });

  $sortOneBtn.addEventListener("click", sortOne);
  $sortAllBtn.addEventListener("click", sortAll);

  $form.append($label, $addBtn, $sortOneBtn, $sortAllBtn);
  return $form;
}

function NumberList(title, numbers) {
  const $section = document.createElement("section");

  const $h2 = document.createElement("h2");
  $h2.textContent = title;

  const $output = document.createElement("output");
  $output.textContent = numbers.join(", ");

  $section.append($h2, $output);
  return $section;
}

// === Render ===
function render() {
  const $app = document.querySelector("#app") || document.body;
  $app.replaceChildren();

  const $heading = document.createElement("h1");
  $heading.textContent = "Odds and Events";

  const $main = document.createElement("main");
  $main.append(
    NumberList("Bank", state.bank),
    NumberList("Odds", state.odds),
    NumberList("Evens", state.evens)
  );

  $app.append($heading, NumberForm(), $main);
}

// Initial render
render();