let products = JSON.parse(localStorage.getItem("products")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("orders", JSON.stringify(orders));
}

function addProduct() {

    let product = {
        id: document.getElementById("pid").value,
        name: document.getElementById("pname").value,
        price: Number(document.getElementById("price").value),
        stock: Number(document.getElementById("stock").value)
    };

    products.push(product);

    saveData();

    alert("Product Inserted");

    displayProducts();
}

function displayProducts() {

    let table = document.getElementById("productTable");

    table.innerHTML = "";

    products.forEach((p,index)=>{

        table.innerHTML += `
        <tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.price}</td>
            <td>${p.stock}</td>

            <td>
                <button onclick="updateProduct(${index})">
                Update
                </button>

                <button onclick="deleteProduct(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });
}

function updateProduct(index){

    let newStock = prompt(
        "Enter New Stock",
        products[index].stock
    );

    products[index].stock = Number(newStock);

    saveData();

    displayProducts();

    alert("Record Updated");
}

function deleteProduct(index){

    products.splice(index,1);

    saveData();

    displayProducts();

    alert("Record Deleted");
}

function placeOrder(){

    let orderId =
        document.getElementById("orderId").value;

    let productId =
        document.getElementById("productId").value;

    let qty =
        Number(document.getElementById("quantity").value);

    let product =
        products.find(p => p.id == productId);

    if(!product){
        alert("Product Not Found");
        return;
    }

    if(product.stock < qty){
        alert("Insufficient Stock");
        return;
    }

    /*
    Trigger Simulation
    Auto Update Stock
    */

    product.stock -= qty;

    let order = {
        orderId: orderId,
        productId: productId,
        quantity: qty,
        amount: qty * product.price
    };

    orders.push(order);

    saveData();

    displayProducts();

    alert("Order Placed Successfully");
}

function generateBill(){

    /*
    Stored Procedure Simulation
    */

    let totalSales = 0;

    orders.forEach(order=>{
        totalSales += order.amount;
    });

    document.getElementById("report").innerHTML =
        "Total Sales = ₹" + totalSales;
}

displayProducts();