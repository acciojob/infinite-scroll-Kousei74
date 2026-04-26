//your code here!
let list = document.getElementById("list");
function addItems(count) {
    for (let i = 0; i < count; i++) {
        let li = document.createElement("li");
        li.textContent = "List Item " + (list.children.length + 1);
        list.appendChild(li);
    }
}
addItems(10);
window.addEventListener("scroll", function () {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
        addItems(2);
    }
});
