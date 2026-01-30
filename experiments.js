function showExperimentForm() {
  document.getElementById('experiments-list-view').style.display = 'none';
  document.getElementById('experiment-form-view').style.display = 'block';
}

function hideExperimentForm() {
  document.getElementById('experiments-list-view').style.display = 'block';
  document.getElementById('experiment-form-view').style.display = 'none';
}

function initExperiments() {
  const dateInput = document.getElementById('experiment-date');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.value = `${yyyy}-${mm}-${dd}`;
  }
}
