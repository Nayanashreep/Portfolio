const form = document.querySelector('form');
const nameInput = form.querySelector('input[name="name"]');
const emailInput = form.querySelector('input[name="email"]');
const messageInput = form.querySelector('textarea[name="message"]');
const feedback = document.createElement('div'); // Feedback message container
feedback.className = 'form-feedback';
form.appendChild(feedback);

form.addEventListener('submit', function(e){
    e.preventDefault();
    
    
    feedback.textContent = '';
    feedback.classList.remove('success', 'error');

    let valid = true;


    if(nameInput.value.trim() === ''){
        valid = false;
        nameInput.classList.add('invalid');
    } else {
        nameInput.classList.remove('invalid');
    }

    
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!emailInput.value.match(emailPattern)){
        valid = false;
        emailInput.classList.add('invalid');
    } else {
        emailInput.classList.remove('invalid');
    }


    if(messageInput.value.trim() === ''){
        valid = false;
        messageInput.classList.add('invalid');
    } else {
        messageInput.classList.remove('invalid');
    }

    if(valid){
        feedback.textContent = '✅ Thank you! Your message has been sent.';
        feedback.classList.add('success');
        form.reset();

    
        setTimeout(() => {
            feedback.textContent = '';
            feedback.classList.remove('success');
        }, 5000);
    } else {
        feedback.textContent = '⚠ Please fill out all fields correctly.';
        feedback.classList.add('error');
    }
});
