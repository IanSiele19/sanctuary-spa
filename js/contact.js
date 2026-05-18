// ============================================
// CONTACT FORM FUNCTIONALITY
// ============================================

function handleSubmit(event) {
  event.preventDefault();
  
  // Get form data
  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    service: document.getElementById('service').value,
    message: document.getElementById('message').value,
  };
  
  // Validate form
  if (!formData.name || !formData.email || !formData.message) {
    showMessage('Please fill in all required fields.', 'error');
    return;
  }
  
  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.email)) {
    showMessage('Please enter a valid email address.', 'error');
    return;
  }
  
  // Simulate form submission
  console.log('Form submitted:', formData);
  
  // Show success message
  showMessage('Thank you for your message! We\'ll get back to you within 24 hours.', 'success');
  
  // Reset form
  document.querySelector('.contact-form').reset();
  
  // Hide message after 5 seconds
  setTimeout(() => {
    document.getElementById('formMessage').style.display = 'none';
  }, 5000);
}

function showMessage(text, type) {
  const messageEl = document.getElementById('formMessage');
  messageEl.textContent = text;
  messageEl.className = `form-message ${type}`;
  messageEl.style.display = 'block';
}
