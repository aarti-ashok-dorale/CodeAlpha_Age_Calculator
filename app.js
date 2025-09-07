function calculateAge() {
  let day = document.getElementById("day").value;
  let month = document.getElementById("month").value;
  let year = document.getElementById("year").value;

  //If no any values enter in inputbox
  if (!day || !month || !year) {
    document.getElementById("result").innerText = "⚠️ Please enter Day, Month, and Year.";
    return;
  }


  //If user enters invalid numbers in inputbox
  let dobDate = new Date(year, month - 1, day); // JS months start at 0
  if (dobDate.getDate() != day || dobDate.getMonth() != month - 1 || dobDate.getFullYear() != year) {
    document.getElementById("result").innerText = "Invalid Date. Please check your input.";
    return;
  }

  let today = new Date();

  let years = today.getFullYear() - dobDate.getFullYear();
  let months = today.getMonth() - dobDate.getMonth();
  let days = today.getDate() - dobDate.getDate();

  // Adjust for negative days and months
  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

//sucessfully enters all values
  document.getElementById("result").innerText =
    `✅ Your Age: ${years} Years, ${months} Months, ${days} Days`;
}
