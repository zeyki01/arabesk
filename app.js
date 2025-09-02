// Sepet verilerini tarayıcıda saklamak için localStorage kullanıyoruz
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// "Sepete Ekle" butonlarını yakala
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");

    // Ürün bilgilerini al
    const product = {
      title: card.querySelector(".product-title").textContent,
      price: card.querySelector(".product-price").textContent,
      quantity: 1
    };

    // Eğer ürün zaten sepette varsa miktarı artır
    const existingProduct = cart.find(item => item.title === product.title);
    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push(product);
    }

    // localStorage'a kaydet
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${product.title} sepete eklendi!`);
  });
});

// Sepeti görmek için basit bir fonksiyon
function showCart() {
  if (cart.length === 0) {
    alert("Sepetiniz boş.");
    return;
  }

  let message = "🛒 Sepetiniz:\n\n";
  cart.forEach(item => {
    message += `${item.title} - ${item.price} x ${item.quantity}\n`;
  });

  alert(message);
}

// Eğer sayfada bir "Sepeti Gör" butonu varsa ona event ekle
const showCartBtn = document.getElementById("show-cart");
if (showCartBtn) {
  showCartBtn.addEventListener("click", showCart);
}
