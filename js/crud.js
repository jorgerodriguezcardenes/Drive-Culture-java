const initialCars = [
    { id: 1, name: "Porsche 911", brand: "Porsche", price: 120000, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Coche deportivo", brand: "Deportivo", price: 85000, image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "Coche clásico", brand: "Clásico", price: 45000, image: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=600&q=80" }
];

let cars = JSON.parse(localStorage.getItem("cars")) || initialCars;

const $ = id => document.getElementById(id);
const carForm = $("car-form");

const saveAndRender = () => {
    localStorage.setItem("cars", JSON.stringify(cars));
    $("car-list").innerHTML = cars.map(c => `
        <article class="car-card">
            <img src="${c.image}" alt="${c.name}">
            <h3>${c.name}</h3>
            <p>Marca: ${c.brand}</p>
            <p>Precio: ${c.price} €</p>
            <div class="card-buttons">
                <button class="edit-button" onclick="editCar(${c.id})">Editar</button>
                <button class="delete-button" onclick="deleteCar(${c.id})">Eliminar</button>
            </div>
        </article>
    `).join("");
};

carForm.onsubmit = e => {
    e.preventDefault();
    const id = $("car-id").value;
    const name = $("car-name").value.trim();
    const brand = $("car-brand").value.trim();
    const price = Number($("car-price").value);

    if (!name || !brand || price < 0) return alert("Rellena todos los campos correctamente.");

    if (id) {
        const car = cars.find(c => c.id == id);
        if (car) Object.assign(car, { name, brand, price });
    } else {
        cars.push({ id: Date.now(), name, brand, price, image: initialCars[0].image });
    }

    saveAndRender();
    resetForm();
    alert(id ? "Coche actualizado correctamente." : "Coche añadido correctamente.");
};

function editCar(id) {
    const car = cars.find(c => c.id === id);
    if (!car) return;
    $("car-id").value = car.id;
    $("car-name").value = car.name;
    $("car-brand").value = car.brand;
    $("car-price").value = car.price;
    $("form-title").textContent = "Editar coche";
    $("save-button").textContent = "Guardar cambios";
    $("cancel-button").hidden = false;
    carForm.scrollIntoView({ behavior: "smooth" });
}

function deleteCar(id) {
    if (confirm("¿Quieres eliminar este coche?")) {
        cars = cars.filter(c => c.id !== id);
        saveAndRender();
        resetForm();
    }
}

function resetForm() {
    carForm.reset();
    $("car-id").value = "";
    $("form-title").textContent = "Añadir un coche";
    $("save-button").textContent = "Añadir coche";
    $("cancel-button").hidden = true;
}

$("cancel-button").onclick = resetForm;
saveAndRender();