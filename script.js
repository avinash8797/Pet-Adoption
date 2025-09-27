// ---- Mock Data ----
const PETS = [
  {
    id: 1,
    name: "Dogesh",
    species: "dog",
    age: "young",
    gender: "male",
    desc: "A playful, loyal golden retriever. Loves fetch and belly rubs. Vaccinated and ready for a loving home.",
    img:" https://images.pexels.com/photos/33430649/pexels-photo-33430649.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"

  },
  {
    id: 2,
    name: "Billi",
    species: "cat",
    age: "adult",
    gender: "female",
    desc: "A calm, friendly tabby cat. Prefers sunny spots and gentle company. Spayed and litter trained.",
    img: "https://images.pexels.com/photos/45201/kitty-cat-kitten-pet-45201.jpeg?auto=compress&w=300&h=300&fit=crop"
  },
  {
    id: 3,
    name: "Sheru",
    species: "dog",
    age: "senior",
    gender: "female",
    desc: "Sweet, wise, and perfect for a quiet home. Coco loves short walks and naps.",
    img: "https://images.pexels.com/photos/3802921/pexels-photo-3802921.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
  },
  {
    id: 4,
    name: "Oggy",
    species: "cat",
    age: "young",
    gender: "male",
    desc: "A high-energy kitten who loves to climb and chase toys. Great with kids.",
    img: "https://images.pexels.com/photos/320014/pexels-photo-320014.jpeg?auto=compress&w=300&h=300&fit=crop"
  },
  {
    id: 5,
    name: "Fluffy",
    species: "other",
    age: "baby",
    gender: "female",
    desc: "Adorable baby rabbit. Soft fur and very cuddly. Needs gentle handling.",
    img: "https://images.pexels.com/photos/326012/pexels-photo-326012.jpeg?auto=compress&w=300&h=300&fit=crop"
  },
  {
    id: 6,
    name: "kalx",
    species: "dog",
    age: "adult",
    gender: "male",
    desc: "Max is a loyal and energetic lab. He loves walks, treats, and making new friends at the park.",
    img: "https://images.pexels.com/photos/15175665/pexels-photo-15175665.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
  },
  {
    id: 7,
    name: "Tom",
    species: "cat",
    age: "senior",
    gender: "female",
    desc: "Elegant and affectionate. Luna would love a cozy lap and a calm household.",
    img: "https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&w=300&h=300&fit=crop"
  },
  {
    id: 8,
    name: "Badal",
    species: "horse",
    age: "young",
    gender: "male",
    desc: "Badal is a graceful and elegant horse with a calm demeanor. Perfect for those who appreciate gentle companionship and beauty.",
    img:"https://images.pexels.com/photos/31661445/pexels-photo-31661445.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"

  },
  {
    id: 9,
    name: "Bessie",
    species: "cow",
    age: "baby",
    gender: "male",
    desc: "Bessie is a gentle and curious cow who loves grazing in open pastures and taking peaceful naps under the sun.",
    img: "https://images.pexels.com/photos/17800847/pexels-photo-17800847.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
  },
  {
    id: 10,
    name: "Mithu",
    species: "parrot",
    age: "baby",
    gender: "female",
    desc: "Mithu, a striking green parrot with vibrant plumage. Curious and intelligent, it enjoys perching and observing its surroundings.",
    img: "https://images.pexels.com/photos/14475351/pexels-photo-14475351.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
  }
];

// ---- State & Helpers ----
const LS_KEY = "petfinder_favs";
const LS_DARK = "petfinder_dark";
function getFavs() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY)) || [];
  } catch {
    return [];
  }
}
function setFavs(favs) {
  localStorage.setItem(LS_KEY, JSON.stringify(favs));
}
function isFav(id) {
  return getFavs().includes(id);
}
function toggleFav(id) {
  let favs = getFavs();
  if (favs.includes(id)) favs = favs.filter(fid => fid !== id);
  else favs.push(id);
  setFavs(favs);
  renderPets();
}
function setDarkMode(on) {
  if (on) {
    document.body.classList.add('dark');
    localStorage.setItem(LS_DARK, "true");
    document.getElementById("toggleDark").textContent = "☀️";
    document.getElementById("modeLabel").textContent = "Dark Mode: On";
  } else {
    document.body.classList.remove('dark');
    localStorage.setItem(LS_DARK, "false");
    document.getElementById("toggleDark").textContent = "🌙";
    document.getElementById("modeLabel").textContent = "Dark Mode: Off";
  }
}
function getDarkMode() {
  return localStorage.getItem(LS_DARK) === "true";
}

// ---- UI Render ----
function renderPets(showFavs = false) {
  const grid = document.getElementById('petsGrid');
  grid.innerHTML = "";
  let pets = PETS.slice();
  // Filtering
  const species = document.getElementById('speciesFilter').value;
  const age = document.getElementById('ageFilter').value;
  const gender = document.getElementById('genderFilter').value;
  if (species !== "all") pets = pets.filter(p => p.species === species);
  if (age !== "all") pets = pets.filter(p => p.age === age);
  if (gender !== "all") pets = pets.filter(p => p.gender === gender);
  if (showFavs) pets = pets.filter(p => isFav(p.id));
  // Empty state
  if (pets.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center">No pets found.<br>Try changing filters or <button onclick="renderPets()">reset</button>.</div>`;
    return;
  }
  // Cards
  pets.forEach(pet => {
    const card = document.createElement('div');
    card.className = "pet-card";
    card.innerHTML = `
      <img src="${pet.img}" alt="${pet.name}" class="pet-img" loading="lazy">
      <button class="fav-icon${isFav(pet.id)?' favorited':''}" title="Favorite" aria-label="Favorite ${pet.name}">${isFav(pet.id)?'❤️':'🤍'}</button>
      <h3 class="pet-name">${pet.name}</h3>
      <div class="pet-info">${capitalize(pet.species)}, ${capitalize(pet.age)}, ${capitalize(pet.gender)}</div>
      <button class="pet-view-btn">View Details</button>
    `;
    // Fav toggle
    card.querySelector('.fav-icon').onclick = e => {
      e.stopPropagation();
      toggleFav(pet.id);
    };
    // View modal
    card.querySelector('.pet-view-btn').onclick = () => showModal(pet);
    card.onclick = e => {
      // Only open modal if main card clicked, not fav-icon
      if (!e.target.classList.contains('fav-icon')) showModal(pet);
    }
    grid.appendChild(card);
  });
}
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ---- Modal ----
function showModal(pet) {
  const modal = document.getElementById('petModal');
  const overlay = document.getElementById('modalOverlay');
  modal.innerHTML = `
    <button class="modal-close" aria-label="Close modal">&times;</button>
    <img src="${pet.img}" alt="${pet.name}" class="pet-img">
    <h2 class="pet-name">${pet.name}</h2>
    <div class="modal-details">
      <div><b>Species:</b> ${capitalize(pet.species)}</div>
      <div><b>Age:</b> ${capitalize(pet.age)}</div>
      <div><b>Gender:</b> ${capitalize(pet.gender)}</div>
      <div style="margin-top:10px;">${pet.desc}</div>
    </div>
    <button class="modal-fav${isFav(pet.id)?' favorited':''}" aria-label="Favorite">
      ${isFav(pet.id) ? '❤️ Favorited' : '🤍 Add to Favorites'}
    </button>
  `;
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
  // Close
  modal.querySelector('.modal-close').onclick = closeModal;
  overlay.onclick = closeModal;
  // Fav
  modal.querySelector('.modal-fav').onclick = () => {
    toggleFav(pet.id);
    showModal(pet); // re-render modal to update icon/text
  }
  // Focus for accessibility
  setTimeout(() => modal.focus(), 10);
}
function closeModal() {
  document.getElementById('petModal').classList.add('hidden');
  document.getElementById('modalOverlay').classList.add('hidden');
}

// ---- Events ----
document.getElementById('speciesFilter').onchange =
document.getElementById('ageFilter').onchange =
document.getElementById('genderFilter').onchange = () => renderPets();

document.getElementById('showFavorites').onclick = () => renderPets(true);

document.getElementById('toggleDark').onclick = () => {
  setDarkMode(!getDarkMode());
};
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ---- Init ----
window.onload = function() {
  setDarkMode(getDarkMode());
  renderPets();
};