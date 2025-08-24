// Scroll to form when "Order Now" buttons are clicked
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('active');
}
function closeMenu() {
  document.querySelector('.nav-links').classList.remove('active');
}

function scrollToForm(product) {
  const orderSection = document.getElementById('order');
  orderSection.scrollIntoView({ behavior: 'smooth' });

  // Optional: pre-select product in form
  if (product === 'burger') document.getElementById('burgerQty').focus();
  else if (product === 'shawarma') document.getElementById('shawarmaQty').focus();
  else if (product === 'icecream') document.getElementById('icecream_qty').focus();
  else if (product === 'colddrink') document.getElementById('drinkQty').focus();
}


// Handle form submission
document.getElementById('orderForm').addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent page reload

  // Get form values
  const name = document.getElementById('name').value.trim();
  const address = document.getElementById('address').value.trim();
  const burgerType = document.getElementById('burgerType').value;
  const burgerQty = document.getElementById('burgerQty').value;
  const shawarmaType = document.getElementById('shawarmaType').value;
  const shawarmaQty = document.getElementById('shawarmaQty').value;
  const icecreamFlavor = document.getElementById('icecream_flavor').value;
  const icecreamScoops = document.getElementById('icecream_scoops').value;
  const icecreamQty = document.getElementById('icecream_qty').value;
  const drinkSize = document.getElementById('drinkSize').value;
  const drinkQty = document.getElementById('drinkQty').value;

  // Build message for WhatsApp
  let message = `Order from ${name}\nAddress: ${address}\n\nItems:\n`;
  if (burgerQty > 0 && burgerType) message += `Burger: ${burgerType} x ${burgerQty}\n`;
  if (shawarmaQty > 0 && shawarmaType) message += `Shawarma: ${shawarmaType} x ${shawarmaQty}\n`;
  if (icecreamQty > 0 && icecreamFlavor && icecreamScoops) message += `Ice Cream: ${icecreamFlavor} (${icecreamScoops} Scoops) x ${icecreamQty}\n`;
  if (drinkQty > 0 && drinkSize) message += `Cold Drink: ${drinkSize} x ${drinkQty}\n`;

  // Open WhatsApp link
  const phone = '03096989681'; // replace with your number
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
   window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');

  // Show thank-you message
  const thankYou = document.getElementById('thankYou');
  thankYou.classList.remove('hidden');
  thankYou.scrollIntoView({ behavior: 'smooth' });

  // Optionally, reset form
  document.getElementById('orderForm').reset();
});
