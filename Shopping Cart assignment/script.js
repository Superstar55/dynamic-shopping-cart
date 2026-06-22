let cart = [];

function addToCart(name, price){

    cart.push({name, price});

    displayCart();
}

function removeItem(index){

    cart.splice(index,1);

    displayCart();
}

function displayCart(){

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <strong>${item.name}</strong><br>
                Price: $${item.price}<br><br>

                <button class="remove-btn"
                onclick="removeItem(${index})">
                Remove
                </button>
            </div>
        `;
    });

    document.getElementById("total").innerHTML =
        `Total: $${total}`;
}