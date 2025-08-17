const selectBrand = document.getElementById('selectBrand');
const selectModel = document.getElementById('selectModel');
const selectService = document.getElementById('selectService');
const prixService = document.getElementById('prixService');
const formCommande = document.getElementById('formCommande');
const confirmation = document.getElementById('confirmation');
const loading = document.getElementById('loading');
const submitBtn = document.getElementById('submitBtn');
const clearBtn = document.getElementById('clearBtn');
const whatsappBtn = document.getElementById('whatsappBtn');

// Tarifs premium par marque > modèle > service
const prixParMarqueModeleService = {
  apple: {
    'iPhone 6s': {
      'Bypass': 10000,
      'Déblocage réseau': 20000,
      'MDM': 8000,
      'Open Menu': 10000,
    },
    'iPhone 7': {
      'Bypass': 10000,
      'Déblocage réseau': 20000,
      'MDM': 8000,
      'Open Menu': 10000,
    },
    'iPhone 8': {
      'Bypass': 10000,
      'Déblocage réseau': 20000,
      'MDM': 8000,
      'Open Menu': 10000,
    },
    'iPhone X': {
      'Bypass': 15000,
      'Déblocage officiel': 25000,
      'Déblocage réseau': 20000,
      'MDM': 10000,
      'Open Menu': 10000,
    },
    'iPhone Series 11': {
      'Bypass': 35000,
      'Déblocage officiel': 45000,
      'Déblocage réseau': 0,
      'MDM': 10000,
      'Open Menu': 10000,
    },
    'iPhone Series 12': {
      'Bypass': 40000,
      'Déblocage officiel': 70000,
      'Déblocage réseau': 0,
      'MDM': 10000,
      'Open Menu': 10000,
    },
    'iPhone Series 13': {
      'Bypass': 50000,
      'Déblocage officiel': 90000,
      'Déblocage réseau': 0,
      'MDM': 10000,
      'Open Menu': 10000,
    },
    'iPhone Series 14': {
      'Bypass': 55000,
      'Déblocage officiel': 110000,
      'Déblocage réseau': 0,
      'MDM': 10000,
      'Open Menu': 10000,
    },
    'iPhone Series 15': {
      'Bypass': 65000,
      'Déblocage officiel': 130000,
      'Déblocage réseau': 0,
      'MDM': 10000,
      'Open Menu': 10000,
    },
    'iPhone Series 16': {
      'Bypass': 80000,
      'Déblocage officiel': 170000,
      'Déblocage réseau': 0,
      'MDM': 10000,
      'Open Menu': 10000,
    },
  },

  samsung: {
    'Samsung': {
      'Réinitialisation Code et Compte Google': 7000,
      'FRP Server': 25000,
      'Déblocage réseau': 0,
      'MDM': 15000,
      'Recuperation de données': 50000,
    },
  },

  tecno: {
    'Tecno': {
      'Réinitialisation Code et Compte Google': 5000,
      'Déblocage réseau': 0,
      'MDM': 15000,
      'FRP Server': 15000,
      'Recuperation de données': 50000,
    },
  },

  xiaomi: {
    'Xiaomi': {
      'Réinitialisation Code et Compte Google': 8000,
      'Déblocage réseau': 0,
      'Mi Account': 15000,
      'Recuperation de données': 50000,
  },
},
  huawei: {
    'Huawei': {
      'Réinitialisation Code et Compte Google': 10000,
      'Déblocage réseau': 0,
      'FRP Server': 45000,
      'Recuperation de données': 50000,
    },
},
  oppo: {
    'Oppo': {
      'Réinitialisation Code et Compte Google': 8000,
      'Déblocage réseau': 0,
      'FRP Server': 15000,
      'Recuperation de données': 50000,
  },
},
  realme: {
    'Realme': {
      'Réinitialisation Code et Compte Google': 7000,
      'Déblocage réseau': 0,
      'FRP Server': 10000,
      'Recuperation de données': 50000,
  },
},
  infinix: {
    'Infinix': {
      'Réinitialisation Code et Compte Google': 5000,
      'Déblocage réseau': 0,
      'MDM': 15000,
      'FRP Server': 10000,
      'Recuperation de données': 50000,
  },
}};

// Models par marque (dynamique selon grille)
const modelsByBrand = {};
for (const marque in prixParMarqueModeleService) {
  modelsByBrand[marque] = Object.keys(prixParMarqueModeleService[marque]);
}

// Services par marque (dynamique aussi)
const servicesByBrand = {};
for (const marque in prixParMarqueModeleService) {
  const allServices = new Set();
  for (const modele in prixParMarqueModeleService[marque]) {
    Object.keys(prixParMarqueModeleService[marque][modele]).forEach(srv => allServices.add(srv));
  }
  servicesByBrand[marque] = Array.from(allServices);
}

// Remplissage dynamique modèles + services
selectBrand.addEventListener('change', () => {
  const brand = selectBrand.value;

  if (!brand) {
    selectModel.innerHTML = '<option value="">-- Choisir un modèle --</option>';
    selectModel.disabled = true;
    selectService.innerHTML = '<option value="">-- Choisir un service --</option>';
    selectService.disabled = true;
    prixService.textContent = 'Prix estimé : —';
    return;
  }

  // Modèles
  selectModel.innerHTML = '<option value="">-- Choisir un modèle --</option>';
  modelsByBrand[brand].forEach(model => {
    const option = document.createElement('option');
    option.value = model;
    option.textContent = model;
    selectModel.appendChild(option);
  });
  selectModel.disabled = false;

  // Services
  selectService.innerHTML = '<option value="">-- Choisir un service --</option>';
  servicesByBrand[brand].forEach(service => {
    const option = document.createElement('option');
    option.value = service;
    option.textContent = service;
    selectService.appendChild(option);
  });
  selectService.disabled = false;

  prixService.textContent = 'Prix estimé : —';
});

selectModel.addEventListener('change', updatePrice);
selectService.addEventListener('change', updatePrice);

function updatePrice() {
  const brand = selectBrand.value;
  const model = selectModel.value;
  const service = selectService.value;

  if (!brand || !model || !service) {
    prixService.textContent = 'Prix estimé : —';
    return;
  }

  // Cherche le prix dans la grille
  const price = prixParMarqueModeleService[brand]?.[model]?.[service];

  if (price !== undefined) {
    prixService.textContent = `Prix estimé : ${price.toLocaleString('fr-FR')} FCFA`;
  } else {
    // fallback si prix non trouvé (exemple)
    prixService.textContent = 'Prix non disponible pour cette combinaison';
  }
}

// Validation téléphone Sénégal
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', () => {
  const pattern = /^7[0-9]{0,8}$/;
  if (!pattern.test(phoneInput.value)) {
    phoneInput.setCustomValidity("Le numéro doit commencer par 7 et contenir 9 chiffres au total.");
  } else if (phoneInput.value.length < 9) {
    phoneInput.setCustomValidity("Le numéro doit contenir 9 chiffres.");
  } else {
    phoneInput.setCustomValidity("");
  }
});

// Clear form
clearBtn.addEventListener('click', () => {
  formCommande.reset();
  selectModel.disabled = true;
  selectService.disabled = true;
  prixService.textContent = 'Prix estimé : —';
  confirmation.hidden = true;
  confirmation.textContent = '';
});

// Formspree submit
formCommande.addEventListener('submit', async (e) => {
  e.preventDefault();
  confirmation.hidden = true;
  loading.hidden = false;
  submitBtn.disabled = true;
  whatsappBtn.disabled = true;

  // Set _replyto input for Formspree
  document.getElementById('emailReply').value = formCommande.email.value;

  const formData = new FormData(formCommande);

  try {
    const response = await fetch(formCommande.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: formData,
    });

    if (response.ok) {
      confirmation.textContent = "Commande envoyée avec succès ! Nous vous contacterons rapidement.";
      confirmation.style.color = '#155724';
      formCommande.reset();
      selectModel.disabled = true;
      selectService.disabled = true;
      prixService.textContent = 'Prix estimé : —';
    } else {
      const data = await response.json();
      if (data.errors) {
        confirmation.textContent = data.errors.map(e => e.message).join(", ");
      } else {
        confirmation.textContent = "Une erreur est survenue. Veuillez réessayer.";
      }
      confirmation.style.color = '#721c24';
    }
  } catch (error) {
    confirmation.textContent = "Erreur réseau. Vérifiez votre connexion.";
    confirmation.style.color = '#721c24';
  }

  confirmation.hidden = false;
  loading.hidden = true;
  submitBtn.disabled = false;
  whatsappBtn.disabled = false;
});

// Envoi WhatsApp (optionnel)
whatsappBtn.addEventListener('click', () => {
  const firstName = formCommande.firstName.value.trim();
  const lastName = formCommande.lastName.value.trim();
  const email = formCommande.email.value.trim();
  const phone = formCommande.phone.value.trim();
  const brand = formCommande.selectBrand.value;
  const model = formCommande.selectModel.value;
  const service = formCommande.selectService.value;
  const imei = formCommande.imeiInput.value.trim();

  if (!firstName || !lastName || !email || !phone || !brand || !model || !service) {
    alert("Merci de remplir tous les champs obligatoires avant d'envoyer via WhatsApp.");
    return;
  }

  let message = `Nouvelle commande BambaUnlocker:%0A%0A`;
  message += `Prénom: ${encodeURIComponent(firstName)}%0A`;
  message += `Nom: ${encodeURIComponent(lastName)}%0A`;
  message += `Email: ${encodeURIComponent(email)}%0A`;
  message += `Téléphone: ${encodeURIComponent(phone)}%0A`;
  message += `Marque: ${encodeURIComponent(brand)}%0A`;
  message += `Modèle: ${encodeURIComponent(model)}%0A`;
  message += `Service: ${encodeURIComponent(service)}%0A`;
  if (imei) message += `IMEI: ${encodeURIComponent(imei)}%0A`;

  const waNumber = "221773154877";
  const waUrl = `https://wa.me/${waNumber}?text=${message}`;
  window.open(waUrl, "_blank");
});

// Dynamique année footer
document.getElementById('year').textContent = new Date().getFullYear();
