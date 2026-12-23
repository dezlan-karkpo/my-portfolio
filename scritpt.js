function calculatePrice() {
    var price = document.getelementById("serviceSelect").value;
    document.getelementById("calcResult").innerHTML = "Total: $" + price + " USD"
}

function sendMessage(event) {
    event.preventDefault();
    var name = document.getelementById("clientName").value;
    var type = document.getelementById("clientType").value;
    var msg = document.getelementById("clientMsg").value;
    var text = "Hello Dezlan, my name is " + name + ". I need a" + type " website. " + msg;
    var url = "https://wa.me/231775063191?text=" + encodeURIComponent(text);
    document.getelementById("formStatus").innerHTML = "Opening WhatsApp... Thank you" + name;
    window.open(url, "-blank"); 

}