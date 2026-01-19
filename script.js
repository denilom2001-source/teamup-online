function calculatePrice() {
  let people = document.getElementById("people").value;
  let pricePerPerson = document.getElementById("package").value;

  let total = people * pricePerPerson;
  document.getElementById("totalPrice").innerText =
      "Обща цена: " + total + " лв.";
}
