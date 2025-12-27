// Simple form submission handler
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    // In a real site, send data to a server (e.g., via fetch to an API)
});