<script>
  function getFormvalue(event) {
    event.preventDefault(); // Prevent form from submitting normally

    // Access the form using event.target
    const form = event.target;

    // Retrieve and trim input values
    const firstName = form.fname.value.trim();
    const lastName = form.lname.value.trim();

    // Combine names
    const fullName = `${firstName} ${lastName}`.trim();

    // Handle empty fields
    if (!firstName && !lastName) {
      alert("Please enter your first and last name.");
    } else {
      alert(fullName);
    }
  }
</script>
