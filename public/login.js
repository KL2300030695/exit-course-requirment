const error = new URLSearchParams(location.search).get('error')
if(error) {
  document.getElementById('login-error').textContent = error==='account'
    ? 'Use your KL University student or authorized faculty account.'
    : 'Sign-in failed. Please try again.'
} else {
  fetch('/api/session',{cache:'no-store'})
    .then(r=>{if(r.ok) location.replace('/progress.html')})
    .catch(()=>{})
}
