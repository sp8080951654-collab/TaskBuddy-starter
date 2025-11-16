// Placeholder front-end logic for referral reading and copy button
document.addEventListener('DOMContentLoaded', function(){
  // copy ref button
  const copyBtn = document.getElementById('copyBtn');
  if(copyBtn){
    copyBtn.addEventListener('click', function(){
      const refInput = document.getElementById('refLink');
      refInput.select();
      try {
        document.execCommand('copy');
        copyBtn.textContent = 'Copied!';
        setTimeout(()=> copyBtn.textContent = 'Copy Referral', 1500);
      } catch(e){
        alert('Copy your referral manually');
      }
    });
  }

  // Read ?ref= param and show in refLink
  const refInput = document.getElementById('refLink');
  if(refInput){
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref') || 'yourname';
    refInput.value = window.location.origin + window.location.pathname + '?ref=' + encodeURIComponent(ref);
  }
});
