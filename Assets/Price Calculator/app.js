//const totalEl = document.getElementById('totalPrice')

var typeAuto = new Array();
typeAuto["Bike"]=1100;
typeAuto["Smallauto"]=1600;
typeAuto["Bigauto"]=2000;

var typeTowTruck = new Array();
typeTowTruck["Type1"]=1000;
typeTowTruck["Type2"]=1200;
typeTowTruck["Type3"]=1500;
typeTowTruck["Type4"]=1700;
typeTowTruck["Type5"]=1900;

function getSelectAuto () {
    var selectedAuto = document.getElementsByName(selectedauto)
    for (i=0; i < selectedAuto.length; i++) {
		if (selectedAuto[i].checked) {
			user_input = selectedAuto[i].value;
		}
    }
    return typeAuto[user_input];
}

function getTowTruckPrice() {
	var selectTowTruck = document.getElementById(towtruck);
	return typeTowTruck[selectTowTruck.value];
}

function calculateTotal() {
	var total = getSelectAuto() + getTowTruckPrice();
	var totalEl = document.getElementById(totalPrice);

    document.getElementById(totalPrice).innerHTML = "Стоимость:" + total + "рублей";
	totalEl.style.display = 'block';
}

function hideTotal() {
    var totalEl = document.getElementById(totalPrice);
	totalEl.style.display = 'none';
}

