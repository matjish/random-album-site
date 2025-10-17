




const infoBtn = document.getElementById("infoBtn");
const infoBox = document.getElementById("infoBox");

infoBtn.addEventListener("click", () => {
  infoBox.classList.toggle("show");
});


const playBtn = document.getElementById('playBtn');
const modal = document.getElementById('spotify-modal');
const closeBtn = document.getElementById('spotifyCloseBtn');
const modalContent = modal.querySelector('.modal-content');


function openModal() {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  closeBtn.focus();
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  playBtn.focus();
}

function playSnippet() {
  if (modal.classList.contains('open')) {
    closeModal();
  } else {
    openModal();
  }
}

playBtn.addEventListener('click', playSnippet);
closeBtn.addEventListener('click', closeModal);


modal.addEventListener('click', function (event) {

  if (event.target === modal) {
    closeModal();
  }
});


modalContent.addEventListener('click', function (event) {
  event.stopPropagation();
});

// Close on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});