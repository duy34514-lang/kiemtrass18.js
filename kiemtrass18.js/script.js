let array = [
    {
        id: "SP001",
        name: "Laptop Dell XPS 15",
        price: "25000000",
    }
];

let form = document.querySelector("#product-form");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    let newid = document.querySelector("#product-code").value;
    let newname = document.querySelector("#product-name").value;
    let newprice = document.querySelector("#product-price").value;
    let newProduct = {
        id: newid,
        name: newname,
        price: newprice
    };
    array.push(newProduct);
    render();
    form.reset();
});

const render = () => {
    let cnt = 1;
    let scan = document.querySelector("#product-tbody");
    
    let renderProduct = array.map((p) => {
        return `
        <tr>
            <td>${cnt++}</td>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.price}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit">Sửa</button>
                    <button class="btn-delete">Xóa</button>
                </div>
            </td>
        </tr>`;
    });

    scan.innerHTML = renderProduct.join("");
}

render();