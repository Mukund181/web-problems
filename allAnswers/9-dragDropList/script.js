const list = document.getElementById("list");
let dragItem = null;

list.addEventListener("dragstart",(e)=>{
    dragItem = e.target;
    e.target.classList.add("dragging");
})

list.addEventListener("dragend",(e)=>{
    e.target.classList.remove("dragging");
    dragItem = null;
})

list.addEventListener("dragover",(e)=>{
    e.preventDefault();
    const afterElement = getDragAfterElement(list, e.clientY);
    if(afterElement == null){
        list.appendChild(dragItem);
    } else {
        list.insertBefore(dragItem, afterElement);
    }
})

function getDragAfterElement(container, y){
    const items = [...container.querySelectorAll(".item:not(.dragging)")];
    return items.reduce((closest, child)=>{
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if(offset < 0 && offset > closest.offset){
            return {offset: offset, element: child};
        } else {
            return closest;
        }
    }, {offset: Number.NEGATIVE_INFINITY}).element;
}
