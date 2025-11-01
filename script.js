
    // Smooth contact form behaviour (demo-only: does not actually send email)
    document.getElementById('contactForm').addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if(!name || !email || !message){
        document.getElementById('formMsg').textContent = 'Please fill all fields.';
        return;
      }
      // pretend to send — show success
      document.getElementById('formMsg').textContent = 'Thanks, ' + name + '! Your message was received (demo).';
      this.reset();
    });

    function downloadResume(){
      // placeholder demo: you can replace 'resume.pdf' with your actual resume file
      const link = document.createElement('a');
      link.href = 'resume.pdf';
      link.download = 'Snehal_Sharad_Ingale_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
    }

    // small accessibility improvement: focus visible outline
    document.addEventListener('keydown', function(e){
      if(e.key==='Tab') document.documentElement.style.scrollBehavior = 'smooth';
    });
