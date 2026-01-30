const addItemButton = document.getElementById
    ("add-button")
const modalOverlay = document.getElementById(
    'modal-overlay'
)
const nameOfItem = document.getElementById(
    "name-of-item"
)
const closeIcon = document.getElementById(
    "close-icon"
)
const form = document.getElementById("form")
const linkToItem = document.getElementById("link-to-item")
const descriptionOfItem = document.getElementById("description-of-item")

//reveal and hide modal overlay
addItemButton.addEventListener(
    "click", revealModalOverlay)
function revealModalOverlay() {
    modalOverlay.classList.remove(
        "modal-overlay"
    )
    modalOverlay.classList.add("modal-overlay-visible")
    nameOfItem.focus()
}

closeIcon.addEventListener(
    "click", closeModalOverlay
)
function closeModalOverlay() {
    if (modalOverlay.classList.contains("modal-overlay-visible")) {
        modalOverlay.classList.remove("modal-overlay-visible")
        modalOverlay.classList.add("modal-overlay")
    }
}

// colect and handle form data
