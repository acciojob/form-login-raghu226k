<script>
  function getFormvalue(event) {
    event.preventDefault(); // Prevent form from refreshing the page

    // Access form fields
    const form = event.target;
    const firstName = form.fname.value.trim();
    const lastName = form.lname.value.trim();

    // Handle edge cases
    if (!firstName && !lastName) {
      alert("Please enter your first and last name.");
      return;
    }

    const fullName = `${firstName} ${lastName}`.trim();
    alert(fullName);
  }
</script>
