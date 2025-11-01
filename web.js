// function getCart() {
//     let cart = localStorage.getItem("cart")

//     if(cart)
//     {
//        return JSON.parse(cart);
//     }
//     else{
//         return [];
//         }
// }



// function saveCart(cart) {

//     localStorage.setItem("cart",JSON.stringify(cart));
// }

// function updateCartCount() {

//     let cart = getCart();
//     let totalItem = 0;

//     cart.forEach(item => {

//         totalItem = totalItem + item.quantity ;

//     });

//     let cartCounts = document.querySelectorAll(".cartCount");

//     cartCounts.forEach(el => {

//         el.textContent = totalItem;
//    });

    
// }


// document.addEventListener("DOMContentLoaded", () => {

//     let addToCartButton = document.querySelectorAll(".add-to-cart")

// addToCartButton.forEach( button => {

//    button.addEventListener("click",(e) => {

//     let id = button.getAttribute("data-id")
//     let name = button.getAttribute("data-name")
//     let price = parseFloat(button.getAttribute("data-price"))

//     let cart = getCart();

//     let existingItem = cart.find(item => item.id == id)

//     if(existingItem)
//     {
//         existingItem.quantity = existingItem.quantity + 1

//     }else{

//         cart.push( {
//             id : id,
//             name : name,
//             price : price,
//             quantity : 1
//         })
//     }

//     saveCart(cart);

//     updateCartCount();

//     // alert(`${name} added to cart!`);

//    })
// });

// updateCartCount();
    
// });

// =======================
// LocalStorage helpers
// =======================
function getCart() {
    let cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    let cart = getCart();
    let totalItem = 0;
    cart.forEach(item => totalItem += item.quantity);
    let cartCounts = document.querySelectorAll(".cartCount");
    cartCounts.forEach(el => el.textContent = totalItem);
}

document.addEventListener("DOMContentLoaded", () => {
    let addToCartButtons = document.querySelectorAll(".add-to-cart");

    addToCartButtons.forEach(button => {
        button.addEventListener("click", () => {
            let id = button.getAttribute("data-id");
            let name = button.getAttribute("data-name");
            let price = parseFloat(button.getAttribute("data-price"));
            let image = button.getAttribute("data-image") || "https://via.placeholder.com/100";

            let cart = getCart();
            let existing = cart.find(item => item.id == id);
            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({ id: id, name: name, price: price, quantity: 1, image: image });
            }

            saveCart(cart);
            updateCartCount();
        });
    });

    updateCartCount();
});


// Cart page

let cart = getCart(); // load from localStorage

document.addEventListener("DOMContentLoaded", () => {
    renderCart();
});

// Add new item to cart (if needed on cart page)
function addToCart(id, name, price, image) {
    let existing = cart.find(item => item.id == id);
    if (existing) existing.quantity += 1;
    else cart.push({ id, name, price, quantity: 1, image });

    saveCart(cart);
    renderCart();
}

// Remove item
function removeFromCart(id) {
    cart = cart.filter(item => item.id != id); // != to handle string/number
    saveCart(cart);
    updateCartCount();
    renderCart();
}

// Update quantity
function updateQuantity(id, quantity) {
    const item = cart.find(item => item.id == id);
    if (item) {
        item.quantity = parseInt(quantity);
        saveCart(cart);
        updateCartCount();
        renderCart();
    }
}

// Render cart
function renderCart() {
    const emptyCart = document.getElementById('empty-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartList = document.getElementById('cart-items-list');

    if (cart.length === 0) {
        emptyCart.classList.remove('d-none');
        cartItemsContainer.classList.add('d-none');
        return;
    }

    emptyCart.classList.add('d-none');
    cartItemsContainer.classList.remove('d-none');

    cartList.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;

        const div = document.createElement('div');
        div.className = 'cart-item d-flex align-items-center mb-3 p-3';
        div.style.background = '#fff';
        div.style.borderRadius = '10px';
        div.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';

        div.innerHTML = `
          <img src="${item.image}" alt="${item.name}" class="me-3" style="width:100px;">
          <div class="flex-grow-1">
            <h5>${item.name}</h5>
            <p class="mb-1">Price: ₹${item.price}</p>
            <div class="d-flex align-items-center">
              <label class="me-2">Quantity:</label>
              <input type="number" class="form-control me-3" value="${item.quantity}" min="1" style="width:80px;">
              <button class="btn btn-danger btn-sm remove-btn">Remove</button>
            </div>
          </div>
        `;

        // Bind remove button
        div.querySelector('.remove-btn').addEventListener('click', () => {
            removeFromCart(item.id);
        });

        // Bind quantity input
        div.querySelector('input').addEventListener('change', (e) => {
            updateQuantity(item.id, e.target.value);
        });

        cartList.appendChild(div);
    });

    document.getElementById('subtotal').innerText = `Subtotal: ₹${subtotal}`;
    document.getElementById('total').innerText = `Total: ₹${subtotal + 500}`;
}



















