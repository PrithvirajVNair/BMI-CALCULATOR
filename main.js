const result = document.getElementById("result")
const category = document.getElementById("category")
const systemRadios = document.getElementsByName("system")
const msg = document.getElementById("message")
const radio = document.getElementById("radio-imperial")
const height = document.getElementById("height")
const weight = document.getElementById("weight")



var cm = 0
var ci = 0
function imperial(val) {
    if (val == 1) {
        radio.innerHTML = "Use inches only (feet not supported)."
        radio.style.color = "#ffc107"

        if (height.value == "" || weight.value == "")
            return

        let conHeight = parseFloat(height.value)
        let conWeight = parseFloat(weight.value)
        if (ci == 0) {
            ci = 1
            cm = 0
            conHeight *= 0.393701
            conWeight *= 2.20462
            height.value = conHeight.toFixed(2)
            weight.value = conWeight.toFixed(2)
        }
    }
    else {
        radio.innerHTML = ""

        if (height.value == "" || weight.value == "")
            return
        
        let conHeight = height.value
        let conWeight = weight.value
        if (cm == 0) {
            ci = 0
            cm = 1
            conHeight *= 2.54
            conWeight *= 0.453592
            height.value = conHeight.toFixed(2)
            weight.value = conWeight.toFixed(2)
        }
    }
}
function calcOut(weight, height) {
    result.innerHTML = 0
    category.innerHTML = ""
    if (weight == "" || height == "") {
        msg.innerHTML = "⚠️ Please enter Weight or Height Before Continuing"
        msg.style.color = "#dc3545"
        return
    }
    if (weight <= 0 || height <= 0) {
        msg.innerHTML = "⚠️ Please enter valid weight and height."
        msg.style.color = "#dc3545"
        return
    }
    msg.innerHTML = ""
    let bmi
    var system = "metric"
    for (let i = 0; i < systemRadios.length; i++) {
        if (systemRadios[i].checked) {
            system = systemRadios[i].value;
            break;
        }
    }
    if (system == "metric") {
        height /= 100
        bmi = weight / (height ** 2)
        bmi = bmi.toFixed(2);
        result.innerHTML = bmi
    }
    else {
        height *= 0.0254
        weight *= 0.453592;
        bmi = weight / (height ** 2)
        bmi = bmi.toFixed(2);
        result.innerHTML = bmi
    }
    if (bmi < 18.5) {
        category.innerHTML = "(Underweight)"
        category.style.color = "#dc3545"
    }
    else if (bmi <= 24.9) {
        category.innerHTML = "(Normal)"
        category.style.color = "#28a745"
    }
    else if (bmi <= 29.9) {
        category.innerHTML = "(Overweight)"
        category.style.color = "#ffc107"
    }
    else if (bmi <= 34.9) {
        category.innerHTML = "(Obesity Class I)"
        category.style.color = "#dc3545"
    }
    else if (bmi <= 39.9) {
        category.innerHTML = "(Obesity Class II)"
        category.style.color = "#dc3545"
    }
    else if (bmi >= 40) {
        category.innerHTML = "(Obesity Class III: Severe/Morbid)"
        category.style.color = "#870000ff"
    }

}