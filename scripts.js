const emailInput=document.getElementById('email');
const emailError=document.getElementById('email-error');

emailInput.addEventListener('change',function(){
    const email=this.value;
    const isValid=email.length>3 && email.includes('@') && email.includes('.');

    if(isValid){
        emailError.textContent='All good to go!';
        emailError.style.color='green';
    }else{
        emailError.textContent='Please enter a valid email address.';
        emailError.style.color='red';
    }
});

//password validation
const passwordInput=document.getElementById('password');
const passwordError=document.getElementById('password-error');

passwordInput.addEventListener('change',function(){
    const password=passwordInput.value;
    const isValid=password.length>8;
    if(isValid){
        passwordError.textContent='All good to go!';
        passwordError.style.color='green';
    }else{
        passwordError.textContent='Please enter a valid password.';
        passwordError.style.color='red';
    }
});

//form submission
const submitBtn=document.getElementById('submitBtn');
submitBtn.addEventListener('click', function(e) {
  e.preventDefault();
  
  const email = emailInput.value;
  const password = passwordInput.value;
  
  
  const emailValid = email.length > 3 && email.includes('@') && email.includes('.');
  const passwordValid = password.length > 8;
  
  if (emailValid && passwordValid) {
    // Show confirmation dialog
    const confirmed = confirm('Are you sure you want to sign up?');
    
    if (confirmed) {
      alert('Successful signup!');
      // Clear form
      emailInput.value = '';
      passwordInput.value = '';
      emailError.textContent = '';
      passwordError.textContent = '';
    } else {
      // Redirect to same page and clear inputs
      location.reload();
    }
  } else {
    alert('Please fix the validation errors first!');
  }
});
