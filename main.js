const result = document.getElementById("result")
const category = document.getElementById("category")
const systemRadios = document.getElementsByName("system")
const msg = document.getElementById("message")
const radio = document.getElementById("radio-imperial")
const height = document.getElementById("height")
const weight = document.getElementById("weight")



var cm = 0
var ci = 0

// this function is for radio button
function imperial(val) {
    // when selected imperial in radio button
    if (val == 1) {
        // when imperial is selected, this message will be visible under continue button
        radio.innerHTML = "Use inches only (feet not supported)."
        radio.style.color = "#ffc107"

        // for not making 0.00 visible in input box
        if (height.value == "" || weight.value == "")
            return

        // converting string to number
        let conHeight = parseFloat(height.value)
        let conWeight = parseFloat(weight.value)

        // this if statement is done(with flag ci and cm) for not making conversion of itself. when imperial radio button is clicked multiple times
        if (ci == 0) {
            // ci=1, so if radio button is clicked again, code below wont execute since if condition will not be satisfied
            ci = 1
            cm = 0
            conHeight *= 0.393701
            conWeight *= 2.20462
            height.value = conHeight.toFixed(2)
            weight.value = conWeight.toFixed(2)
        }
    }
    // when selected metric in radio button
    else {
        radio.innerHTML = ""

        // for not making 0.00 visible in input box
        if (height.value == "" || weight.value == "")
            return

        let conHeight = height.value
        let conWeight = weight.value

        // this if statement is done(with flag ci and cm) for not making conversion of itself. when metric radio button is clicked multiple times
        if (cm == 0) {
            // cm=1, so if radio button is clicked again, code below wont execute since if condition will not be satisfied
            ci = 0
            cm = 1
            conHeight *= 2.54
            conWeight *= 0.453592
            height.value = conHeight.toFixed(2)
            weight.value = conWeight.toFixed(2)
        }
    }
}

// this function is used for calculation for BMI
function calcOut(weight, height) {
    // initial value of BMI
    result.innerHTML = 0
    // for showing category (normal,overweight,...) initially not visible since it is empty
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

    // this 1 line of code below is for removing caution messages from above conditions if those issues are resolved
    msg.innerHTML = ""
    let bmi
    // metric radio button is selected by default
    var system = "metric"
    // this for loop is used for checking which radio button is active right now
    for (let i = 0; i < systemRadios.length; i++) {
        if (systemRadios[i].checked) {
            system = systemRadios[i].value;
            break;
        }
    }
    // if the radio selected is metric, then following conditions and conversions are performed
    if (system == "metric") {
        height /= 100
        bmi = weight / (height ** 2)
        bmi = bmi.toFixed(2);
        // bmi is the result, it will be now visible in website
        result.innerHTML = bmi
    }
    // if the radio selected is imperial, then following conditions and conversions are performed
    else {
        height *= 0.0254
        weight *= 0.453592;
        bmi = weight / (height ** 2)
        bmi = bmi.toFixed(2);
        // bmi is the result, it will be now visible in website
        result.innerHTML = bmi
    }

    // the following if-else if statements are used for categorizing the result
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