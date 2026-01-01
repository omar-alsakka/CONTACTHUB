var prodcutImge = document.getElementById(`avatarInput`);
var productName = document.getElementById(`fNameInput`);
var phoneNum = document.getElementById(`phoneInput`);
var emailAddress = document.getElementById(`emailInput`);
var Address = document.getElementById(`AddressInput`);
var contactGroup = document.getElementById(`contactGroupInput`);
var contactNotes = document.getElementById(`contactNotesInput`);
var favChck = document.getElementById(`favCheck`);
var emerg = document.getElementById(`emCheck`);
var currentIndex;
var prodcutList = [];
var isUpdate = false;
if (localStorage.getItem("prodcutList") != null) {
  prodcutList = JSON.parse(localStorage.getItem("prodcutList"));
  displayProduct(prodcutList);
}
// add contact function and validation
function mzage() {
  var nameRegex = /^[a-zA-Z\s]{3,20}$/;
  var emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
  var phoneRegex = /^01[0125][0-9]{8}$/;

  var isNameValid = validate(productName, nameRegex);
  var isEmailValid = validate(emailAddress, emailRegex);
  var isPhoneValid = validate(phoneNum, phoneRegex);

  if (!isNameValid) {
    productName.classList.add("is-invalid");
    return;
  }

  var existingContact = prodcutList.find((contact, index) => {
    return (
      contact.phone === phoneNum.value && (!isUpdate || index !== currentIndex)
    );
  });

  if (existingContact) {
    phoneNum.classList.add("is-invalid");

    Swal.fire({
      title: "Duplicate Phone Number",
      text: `A contact with this phone number already exists: ${existingContact.name}`,
      icon: "error",
      confirmButtonText: "OK",
      confirmButtonColor: "#6f42c1",
    });
    return;
  }
  if (isNameValid && isEmailValid && isPhoneValid) {
    const product = {
      image: prodcutImge.files[0]
        ? `images/${prodcutImge.files[0].name}`
        : isUpdate
        ? prodcutList[currentIndex].image
        : "images/default.png",
      name: productName.value,
      phone: phoneNum.value,
      email: emailAddress.value,
      location: Address.value || "",
      contactGroub: contactGroup.value || "",
      contactNote: contactNotes.value || "",
      favorite: favChck.checked,
      emergency: emerg.checked,
    };

    if (isUpdate) {
      prodcutList[currentIndex] = product;
      isUpdate = false;
      Swal.fire({
        title: "Updated!",
        text: "Contact has been updated successfully.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    } else {
      prodcutList.push(product);
      Swal.fire({
        title: "Added!",
        text: "New contact has been added successfully.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }

    updateLocalStorage();
    displayProduct(prodcutList);
    updateInputValue();

    var modalElement = document.getElementById("addContactModal");
    var modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) modal.hide();
  }
}
// display product function
function displayProduct(list) {
  var box = ``;

  for (var i = 0; i < list.length; i++) {
    const initials = list[i].name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
    box += `
      <div class="col">
        <div class="inner">
          <div class="card mb-3 bg-white d-flex flex-column">
            <div class="card-body d-flex flex-column gap-2">
              <div class="d-flex align-items-center gap-3">
                <div class="position-relative flex-shrink-0">
                  <div class="main-icon d-flex align-items-center justify-content-center text-white fw-bold shadow-sm" 
                       style="width: 60px; height: 60px; border-radius: 15px; overflow: hidden; background-color: #ff8c00;">
                    ${
                      list[i].image && list[i].image !== "images/default.png"
                        ? `<img class="w-100 h-100 object-fit-cover" src="${list[i].image}" alt="">`
                        : `<span>${initials}</span>`
                    }
                  </div>
                  
                  <div class="em-icon position-absolute rounded-circle d-flex align-items-center justify-content-center ${
                    list[i].emergency == false ? "d-none" : ""
                  }" 
                       style="bottom: -5px; right: -5px; width: 22px; height: 22px; background-color: #ff3366; border: 2px solid white;">
                    <i class="fa-solid fa-heart-pulse text-white" style="font-size: 10px;"></i>
                  </div>

                  <div class="fav-icon position-absolute rounded-circle d-flex align-items-center justify-content-center ${
                    list[i].favorite == false ? "d-none" : ""
                  }" 
                       style="top: -5px; right: -5px; width: 22px; height: 22px; background-color: #ffb800; border: 2px solid white;">
                    <i class="fa-solid fa-star text-white" style="font-size: 10px;"></i>
                  </div>
                </div>

                <div>
                  <h3 class="fw-bold text-dark m-0" style="font-size: 1.1rem;">${
                    list[i].name
                  }</h3>
                  <div class="d-flex align-items-center gap-2 mt-1 text-muted">
                    <i class="fa fa-phone small text-primary"></i>
                    <span class="small">${list[i].phone}</span>
                  </div>
                </div>
              </div>

              <div class="mt-2">
                <div class="d-flex align-items-center gap-2 mb-1">
                  <i class="fa fa-envelope text-muted small"></i>
                  <span class="small text-muted text-truncate">${
                    list[i].email
                  }</span>
                </div>
                <div class="d-flex align-items-center gap-2">
                  <i class="fa fa-location-dot text-muted small"></i>
                  <span class="small text-muted text-truncate">${
                    list[i].location || "No address"
                  }</span>
                </div>
              </div>

              <div class="d-flex flex-wrap gap-2 mt-2">
                ${
                  list[i].contactGroub
                    ? `<span class="badge bg-light text-primary border">${list[i].contactGroub}</span>`
                    : ""
                }
                ${
                  list[i].emergency
                    ? `<span class="badge bg-danger-subtle text-danger border border-danger-subtle"><i class="fa-solid fa-heart-pulse me-1"></i>Emergency</span>`
                    : ""
                }
              </div>
            </div>

            <div class="card-footer bg-light border-top-0 d-flex align-items-center justify-content-between py-2">
              <div class="d-flex gap-2">
                <a href="tel:${
                  list[i].phone
                }" class="btn btn-sm btn-outline-success rounded-circle"><i class="fa fa-phone"></i></a>
                <a href="mailto:${
                  list[i].email
                }" class="btn btn-sm btn-outline-primary rounded-circle"><i class="fa fa-envelope"></i></a>
              </div>
              <div class="d-flex gap-1">
                <button onclick="favTgl(${i})" class="btn btn-sm ${
      list[i].favorite ? "text-warning" : "text-muted"
    }"><i class="fa${list[i].favorite ? "" : "-regular"} fa-star"></i></button>
                <button onclick="emTgl(${i})" class="btn btn-sm ${
      list[i].emergency ? "text-danger" : "text-muted"
    }"><i class="fa-solid fa-heart-pulse"></i></button>
                <button onclick="setUpdateInfo(${i})" class="btn btn-sm text-info" data-bs-toggle="modal" data-bs-target="#addContactModal"><i class="fa fa-pen"></i></button>
                <button onclick="deleteContact(${i})" class="btn btn-sm text-danger"><i class="fa fa-trash"></i></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  document.getElementById("contact-grid").innerHTML = box;
  updateFavoritesSidebar();
  updateEmergencySidebar();
  updateStats();
}
// delete contact function
function deleteContact(index) {
  prodcutList.splice(index, 1);
  updateLocalStorage();
  displayProduct(prodcutList);
}
// clear input value function
function updateInputValue() {
  prodcutImge.files = null;
  productName.value = null;
  phoneNum.value = null;
  emailAddress.value = null;
  Address.value = null;
  contactGroup.value = null;
  contactNotes.value = null;
  favChck.checked = null;
  emerg.checked = null;
}
// set update info function
function setUpdateInfo(index) {
  isUpdate = true;
  productName.value = prodcutList[index].name;
  phoneNum.value = prodcutList[index].phone;
  emailAddress.value = prodcutList[index].email;
  Address.value = prodcutList[index].location;
  contactGroup.value = prodcutList[index].contactGroub;
  contactNotes.value = prodcutList[index].contactNote;
  favChck.checked = prodcutList[index].favorite;
  emerg.checked = prodcutList[index].emergency;
  currentIndex = index;
}
// update contact function
function updateContact() {
  prodcutImge.files[0].name = prodcutList[index].image;
  prodcutList[currentIndex].name = productName.value;
  prodcutList[currentIndex].phone = phoneNum.value;
  prodcutList[currentIndex].email = emailAddress.value;
  prodcutList[currentIndex].location = Address.value;
  prodcutList[currentIndex].contactGroub = contactGroup.value;
  prodcutList[currentIndex].contactNote = contactNotes.value;
  prodcutList[currentIndex].favorite = favChck.checked;
  prodcutList[currentIndex].emergency = emerg.checked;
  displayProduct(prodcutList);
  updateLocalStorage();
  updateInputValue();
}
// update local storage function
function updateLocalStorage() {
  localStorage.setItem("prodcutList", JSON.stringify(prodcutList));
}
// search contact function
function searchContact(term) {
  var matchedContacts = [];
  for (var i = 0; i < prodcutList.length; i++) {
    if (
      prodcutList[i].name.toLowerCase().includes(term.toLowerCase()) ||
      prodcutList[i].phone.includes(term)
    ) {
      matchedContacts.push(prodcutList[i]);
    }
  }
  displayProduct(matchedContacts);
}
// favorite toggle function
function validate(element, regex) {
  if (regex.test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    return true;
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    return false;
  }
}
// favorite toggle function
function validateInput(element, regex) {
  const errorMessage = element.nextElementSibling;
  if (regex.test(element.value)) {
    element.classList.remove("is-invalid");
    element.classList.add("is-valid");
    errorMessage.classList.add("d-none");
    return true;
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    errorMessage.classList.remove("d-none");
    return false;
  }
}
// delete contact function
function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      prodcutList.splice(index, 1);
      updateLocalStorage();
      displayProduct(prodcutList);
      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted!",
        icon: "success",
        timer: 1100,
        showConfirmButton: false,
      });
    }
  });
}

function favTgl(index) {
  prodcutList[index].favorite = !prodcutList[index].favorite;
  updateLocalStorage();
  displayProduct(prodcutList);
  updateStats();
}

function emTgl(index) {
  prodcutList[index].emergency = !prodcutList[index].emergency;
  updateLocalStorage();
  displayProduct(prodcutList);
  updateStats();
}

function updateStats() {
  const total = prodcutList.length;
  const favorites = prodcutList.filter(
    (contact) => contact.favorite === true
  ).length;
  const emergency = prodcutList.filter(
    (contact) => contact.emergency === true
  ).length;
  document.getElementById("stateTotal").innerHTML = total;
  document.getElementById("stateFav").innerHTML = favorites;
  document.getElementById("stateEm").innerHTML = emergency;
}

function updateFavoritesSidebar() {
  var favorites = prodcutList.filter((c) => c.favorite === true);
  var box = "";
  favorites.forEach((contact) => {
    box += `
        <div class="d-flex align-items-center justify-content-between p-2 border-bottom">
            <div class="d-flex align-items-center gap-2">
                <img src="${contact.image}" class="rounded-circle" style="width:35px; height:35px; object-fit:cover;">
                <span class="small fw-bold">${contact.name}</span>
            </div>
            <a href="tel:${contact.phone}" class="btn btn-sm btn-light text-success rounded-circle">
                <i class="fa fa-phone"></i>
            </a>
        </div>`;
  });
  document.getElementById("fav-list-group").innerHTML =
    box || '<p class="text-muted text-center py-2">No favorites</p>';
}

function updateEmergencySidebar() {
  var emergencies = prodcutList.filter((c) => c.emergency === true);
  var box = "";
  emergencies.forEach((contact) => {
    box += `
        <div class="d-flex align-items-center justify-content-between p-2 border-bottom">
            <div class="d-flex align-items-center gap-2">
                <div class="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center" style="width:35px; height:35px; font-size:12px;">
                    ${contact.name.charAt(0).toUpperCase()}
                </div>
                <span class="small fw-bold">${contact.name}</span>
            </div>
            <a href="tel:${
              contact.phone
            }" class="btn btn-sm btn-light text-danger rounded-circle">
                <i class="fa fa-phone"></i>
            </a>
        </div>`;
  });
  document.getElementById("em-list-group").innerHTML =
    box || '<p class="text-muted text-center py-2">No emergency</p>';
}
