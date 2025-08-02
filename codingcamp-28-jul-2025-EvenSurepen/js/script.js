document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validate name (letters only)
        if (!/^[A-Za-z\s]+$/.test(name)) {
            alert('Name should contain only letters and spaces');
            return;
        }
        
        // Validate email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Validate phone (numbers only)
        if (!/^\d+$/.test(phone)) {
            alert('Phone number should contain only numbers');
            return;
        }
        
        // Validate message (not empty)
        if (message.length < 1) {
            alert('Please enter a message');
            return;
        }
        
        // If all validations pass, show success message
        alert('Form submitted successfully!\\n\\nName: ' + name + 
              '\\nEmail: ' + email + 
              '\\nPhone: ' + phone + 
              '\\nMessage: ' + message);
        
        // Clear form
        form.reset();
    });
});
