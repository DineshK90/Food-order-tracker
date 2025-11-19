class FoodOrder {
  constructor(name, quantity){
    this.name = name
    this.quantity = quantity;
  }
}

function addOrder(){
  const nameInput = document.getElementById('name');
  const quantityInput = document.getElementById('quantity');

  //.trim is to remove spaces to prevent errors
  const foodName = nameInput.value.trim();
  const quantity = parseInt(quantityInput.value)

  if(!foodName || isNaN(quantity) || quantity <1 || quantity >10){
    alert('Please enter a food name and a quantity between 1 and 10!');
    return
  }

  //create order

  const order = new FoodOrder(foodName, quantity)

  //add the order to the table

  const table = document.getElementById("orderList")

  let tbody = table.querySelector("tbody");
  if (!tbody) {
    tbody = document.createElement("tbody");
    table.appendChild(tbody);
  }

  const newRow = document.createElement("tr");
  const nameCell = document.createElement("td");
  const quantityCell = document.createElement("td");

  nameCell.textContent = order.name;
  quantityCell.textContent = order.quantity;

  newRow.appendChild(nameCell);
  newRow.appendChild(quantityCell);
  tbody.appendChild(newRow);

  alert(`Added ${order.quantity} orders of ${order.name} to the list!`);

  nameInput.value = "";
  quantityInput.value = "";
}