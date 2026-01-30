function showPage(pageId) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  const section = document.getElementById(pageId);
  if (section) section.classList.add('active');

  const navBtn = document.querySelector(`.nav-btn[data-page="${pageId}"]`);
  if (navBtn) navBtn.classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof initExperiments === 'function') initExperiments();
  if (typeof initSequenceCleaner === 'function') initSequenceCleaner();
  if (typeof initMolecularWeight === 'function') initMolecularWeight();
  if (typeof initUnitConverter === 'function') initUnitConverter();
  if (typeof initChatbot === 'function') initChatbot();
});
