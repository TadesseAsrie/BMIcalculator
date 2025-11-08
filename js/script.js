let wt = document.getElementById("weight");
let ht = document.getElementById("height");
let r1 = document.getElementById("r1");
let r2 = document.getElementById("r2");
function myBmi() {
  if (isNaN(wt.value) || isNaN(ht.value)) {
    r1.textContent = "please enter only number value";
    r1.style.color = "red";
  } else if (wt.value == "" || ht.value == "") {
    r1.style.color = "red";
    r1.textContent = "you have not entered a value";
  } else if (
    wt.value >= 140 ||
    wt.value <= 15 ||
    ht.value >= 220 ||
    ht.value <= 50
  ) {
    r1.textContent = " please enter a valid value";
    r1.style.color = "red";
  } else {
    let result = wt.value / ((ht.value / 100) * (ht.value / 100));
    if (result < 18.5) {
      r1.textContent =
        "your BMI is " + result.toFixed(2) + " your are underweight";
      r1.style.color = "yellow";
      r2.textContent = "your are underweight";
    } else if (result >= 18.5 && result < 25) {
      r1.textContent = "your BMI is " + result.toFixed(2) + " your are normal ";
      r1.style.color = "green";
      r2.textContent = "your are normal ";
    } else if (result > 25 && result < 30) {
      r1.textContent =
        "your BMI is " + result.toFixed(2) + " your are overweight ";
      r1.style.color = "red";
      r2.textContent = "your are overweight ";
    } else {
      r1.textContent = "Are obese! please consult doctor";
      r1.style.color = "brown";
      //   r1.style.backgroundColor = "white";
    }
  }
}
