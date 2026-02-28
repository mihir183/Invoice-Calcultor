
let invoiceArr = JSON.parse(localStorage.getItem("invoice")) || []
let tempArr = invoiceArr;

let gtotal = 0;
function fetchInvoice() {
    var output = document.getElementById("output")
    var gtot = document.getElementById("gtotal")
    let res = "";
    invoiceArr.map((ele, index) => {
        res += `
        <tr>
            <td>${index + 1}</td>
            <td>${ele.name}</td>
            <td>${ele.address}</td>
            <td>${ele.item}</td>
            <td>${ele.qty}</td>
            <td>${ele.price}</td>
            <td>${ele.total}</td>
            <td><i class="icon fa-solid fa-delete-left text-danger" onClick={deleteInvoice(${ele.id})}></i></td>
        </tr>
    `;
        gtotal += ele.total
    })

    output.innerHTML = res;
    gtot.innerHTML = gtotal;
}

fetchInvoice();



document.getElementById("add").addEventListener("click", () => {
    var name = document.getElementById("name").value;
    var address = document.getElementById("address").value;
    var item = document.getElementById("item").value;
    var qty = document.getElementById("qty").value;
    var price = document.getElementById("price").value;
    var discount = document.getElementById("price").value;

    if (!name || !address || !item || !qty || !price) {
        alert("All Fields are Required.....!");
        return;
    }

    if (qty <= 0) {
        alert("Quantity must be Grater than 1.");
        return;
    }

    if (price <= 0) {
        alert("Price must be in Positive.");
        return;
    }

    var id = Math.round(Math.random() * 100000000000000);
    var total = qty * price;

    const payload = {
        id,
        name,
        address,
        item,
        qty,
        price,
        discount,
        total
    }

    if (tempArr.length === 0) {
        tempArr.push(payload)
        localStorage.setItem("invoice", JSON.stringify(tempArr))
    } else {
        var newArr = [...tempArr, payload]
        localStorage.setItem("invoice", JSON.stringify(newArr))
    }

    name.value = "";

    fetchInvoice();
})

function deleteInvoice(id) {
    if (confirm("Are you sure delete this invoice....?")) {

        const newInvoiceArr = invoiceArr.filter((ele) => {
            return ele.id !== id
        })

        localStorage.setItem("invoice", JSON.stringify(newInvoiceArr))
        fetchInvoice();
    }

}   