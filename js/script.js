function calculateTotal() {

    let burgerQty = document.getElementById("burger").value;
    let friesQty = document.getElementById("fries").value;

    let result = document.getElementById("result");

    // Convert to numbers
    burgerQty = Number(burgerQty);
    friesQty = Number(friesQty);

    // Validation
    if (
        isNaN(burgerQty) || 
        isNaN(friesQty) || 
        burgerQty < 0 || 
        friesQty < 0
    ) {

        result.innerHTML = "❌ Please enter valid quantities.";
        result.classList.remove("text-success");
        result.classList.add("text-danger");
        return;

    }

    // Prices
    let burgerPrice = 500;
    let friesPrice = 200;

    let total = (burgerQty * burgerPrice) + (friesQty * friesPrice);

    result.innerHTML = "✅ Your total bill is Rs. " + total;

    result.classList.remove("text-danger");
    result.classList.add("text-success");

}