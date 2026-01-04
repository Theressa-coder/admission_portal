document.getElementById("registrationForm").addEventListener("submit", async function (e) {
    e.preventDefault();
  
    const name = document.getElementById("name").value;
    const dob = document.getElementById("dob").value;
    const mobile = document.getElementById("mobile").value;
    const email = document.getElementById("email").value;
    const confirmEmail = document.getElementById("confirmEmail").value;
    const type = document.querySelector('input[name="type"]:checked').value;
  
    if (email !== confirmEmail) {
      alert("Emails do not match");
      return;
    }
  
    try {
      const response = await fetch("http://localhost:3000/api/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          dob,
          mobile,
          email,
          type
        })
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        alert(data.message || "Registration failed");
        return;
      }
  
      // SHOW ADMISSION NUMBER
      document.getElementById("registrationForm").reset();
      document.getElementById("resultBox").classList.remove("hidden");
      document.getElementById("admissionNo").innerText = data.admission_no;
  
    } catch (error) {
      alert("Server error. Please try again later.");
    }
  });
  