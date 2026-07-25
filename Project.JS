let medicines = [];

function addMedicine() {
    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let quantity = document.getElementById("quantity").value;

    if (name === "" || price === "" || quantity === "") {
        alert("املأ كل الحقول");
        return;
    }

    let medicine = {
        name: name,
        price: price,
        quantity: quantity
    };

    medicines.push(medicine);
    displayMedicines();
}

function displayMedicines() {
    let list = document.getElementById("medicineList");
    list.innerHTML = "";

    medicines.forEach(med => {
        let li = document.createElement("li");
        li.textContent = `اسم: ${med.name} | السعر: ${med.price} | الكمية: ${med.quantity}`;
        list.appendChild(li);
    });
}

function searchMedicine() {
    let search = document.getElementById("search").value;
    let list = document.getElementById("medicineList");
    list.innerHTML = "";

    let result = medicines.filter(med => med.name.includes(search));

    if (result.length === 0) {
        list.innerHTML = "<li>❌ لا يوجد دواء</li>";
    } else {
        result.forEach(med => {
            let li = document.createElement("li");
            li.textContent = `اسم: ${med.name} | السعر: ${med.price} | الكمية: ${med.quantity}`;
            list.appendChild(li);
        });
    }
}