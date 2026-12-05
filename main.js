/* Hidecraft storefront – shared script (header, footer, products, cart, forms) */
(function () {
  "use strict";
  var PRODUCTS = [
    {id:1,name:"Heritage Leather Belt",cat:"Belts",price:1499,tone:"a"},
    {id:2,name:"Classic Carry Wallet",cat:"Wallets",price:1299,tone:"b"},
    {id:3,name:"Weekender Duffel",cat:"Bags",price:5999,tone:"c"},
    {id:4,name:"Everyday Backpack",cat:"Bags",price:4499,tone:"e"},
    {id:5,name:"Pure Leather Shoes",cat:"Shoes",price:3999,tone:"d"},
    {id:6,name:"Slim Card Holder",cat:"Wallets",price:799,tone:"a"},
    {id:7,name:"Reversible Belt",cat:"Belts",price:1699,tone:"e"},
    {id:8,name:"Office Laptop Bag",cat:"Bags",price:5299,tone:"b"}
  ];
  var KEY = "hidecraft_cart";
  var inr = function (n) { return "₹" + n.toLocaleString("en-IN"); };
  var $ = function (s) { return document.querySelector(s); };

  function getCart() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function setCart(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} updateCount(); }
  function updateCount() {
    var c = getCart(), n = 0;
    Object.keys(c).forEach(function (k) { n += c[k]; });
    var el = $("#count"); if (el) el.textContent = n;
  }
  function addToCart(id) { var c = getCart(); c[id] = (c[id] || 0) + 1; setCart(c); }

  /* Shared header and footer */
  function layout() {
    var h = $("#site-header");
    if (h) h.innerHTML =
      '<div class="wrap bar"><a class="logo" href="index.html">Hidecraft</a>' +
      '<button class="menu-btn" id="mb" aria-expanded="false" aria-controls="nav">Menu</button>' +
      '<nav id="nav"><a href="index.html">Home</a><a href="shop.html">Shop</a>' +
      '<a href="index.html#about">About us</a><a href="contact.html">Contact us</a>' +
      '<a class="cart" href="cart.html">Cart (<span id="count">0</span>)</a></nav></div>';
    var f = $("#site-footer");
    if (f) f.innerHTML =
      '<div class="wrap"><div class="cols"><div><div class="logo">Hidecraft</div>' +
      '<p style="color:var(--muted);max-width:30ch">Pure leather essentials, made to last.</p></div>' +
      '<div><h3>Products</h3><ul><li><a href="shop.html">Belts</a></li><li><a href="shop.html">Bags</a></li><li><a href="shop.html">Wallets</a></li><li><a href="shop.html">Shoes</a></li></ul></div>' +
      '<div><h3>Customer care</h3><ul><li>Returns policy</li><li>Shipping</li><li><a href="contact.html">Order cancellation</a></li></ul></div>' +
      '<div><h3>Follow us</h3><ul><li>Instagram</li><li>Facebook</li><li>YouTube</li></ul></div></div>' +
      '<div class="copy">© Hidecraft · Terms &amp; conditions · Privacy policy</div></div>';
    var mb = $("#mb"), nav = $("#nav");
    if (mb) mb.onclick = function () { mb.setAttribute("aria-expanded", nav.classList.toggle("open")); };
    updateCount();
  }

  /* Shop page: category tabs and product grid */
  function shop() {
    var tabs = $("#tabs"), grid = $("#prods"); if (!grid) return;
    var cats = ["All", "Belts", "Wallets", "Bags", "Shoes"];
    var cur = (location.hash.slice(1) || "All");
    if (cats.indexOf(cur) < 0) cur = "All";
    function draw() {
      tabs.innerHTML = ""; grid.innerHTML = "";
      cats.forEach(function (c) {
        var b = document.createElement("button");
        b.className = "tab"; b.textContent = c; b.setAttribute("aria-pressed", c === cur);
        b.onclick = function () { cur = c; draw(); };
        tabs.appendChild(b);
      });
      PRODUCTS.filter(function (p) { return cur === "All" || p.cat === cur; }).forEach(function (p) {
        var d = document.createElement("div"); d.className = "prod";
        d.innerHTML = '<div class="ph ' + p.tone + '">' + p.cat + '</div><div class="t"><h3>' + p.name +
          '</h3><div class="row"><span class="price">' + inr(p.price) + '</span><button class="add">Add to cart</button></div></div>';
        var btn = d.querySelector(".add");
        btn.onclick = function () { addToCart(p.id); btn.textContent = "Added"; setTimeout(function () { btn.textContent = "Add to cart"; }, 900); };
        grid.appendChild(d);
      });
    }
    draw();
  }

  /* Cart page */
  function cartPage() {
    var box = $("#cartbox"); if (!box) return;
    function draw() {
      var c = getCart(), ids = Object.keys(c), total = 0;
      if (!ids.length) { box.innerHTML = '<p>Your cart is empty. <a class="linkbtn" href="shop.html">Browse the shop</a></p>'; return; }
      box.innerHTML = "";
      ids.forEach(function (id) {
        var p = PRODUCTS.filter(function (x) { return String(x.id) === id; })[0]; if (!p) return;
        total += p.price * c[id];
        var r = document.createElement("div"); r.className = "crow";
        r.innerHTML = '<strong>' + p.name + '</strong><div class="qty"><button aria-label="Decrease">−</button><span>' + c[id] +
          '</span><button aria-label="Increase">+</button></div><span class="price">' + inr(p.price * c[id]) + '</span><button class="linkbtn">Remove</button>';
        var b = r.querySelectorAll("button");
        b[0].onclick = function () { var k = getCart(); k[id]--; if (k[id] < 1) delete k[id]; setCart(k); draw(); };
        b[1].onclick = function () { var k = getCart(); k[id]++; setCart(k); draw(); };
        b[2].onclick = function () { var k = getCart(); delete k[id]; setCart(k); draw(); };
        box.appendChild(r);
      });
      var t = document.createElement("div");
      t.innerHTML = '<div class="total"><span>Total</span><span>' + inr(total) + '</span></div>' +
        '<button class="btn" id="co">Checkout</button><p class="msg" id="comsg" role="status"></p>';
      box.appendChild(t);
      $("#co").onclick = function () { $("#comsg").textContent = "Demo store: connect a payment gateway (Razorpay, Stripe) to take real orders."; };
    }
    draw();
  }

  /* Forms: contact and cancellation */
  function forms() {
    document.querySelectorAll("form[data-form]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var m = f.querySelector(".msg"), ok = true;
        f.querySelectorAll("[required]").forEach(function (i) { if (!i.value.trim() || !i.validity.valid) ok = false; });
        if (!ok) { m.textContent = "Fill in every field with a valid email."; return; }
        m.textContent = "Sent. We will reply by email."; f.reset();
        /* To send for real, POST the form data to your backend or a service such as Formspree here. */
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () { layout(); shop(); cartPage(); forms(); });
})();
