let input = document.querySelector("input");
let button = document.querySelector("button");
let list = document.querySelector("ul");

button.addEventListener("click", () => {
    let li = document.createElement("li");
    let span1 = document.createElement("span");
    let span2 = document.createElement("span");

    span1.innerHTML = input.value;
    span2.innerHTML = `<i class="fa-solid fa-trash-can"></i>`;
    span2.classList.add("remove");

    li.append(span1, span2);

    span2.addEventListener("click", (e) => {
        e.target.parentElement.parentElement.remove();
    });

    list.append(li);
    input.value = "";
});
