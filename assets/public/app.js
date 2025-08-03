const container = document.getElementById("cards-container");

let extensions = [];

// 💀 Display functionality
function functionalityButtons() {
  // Toggle active status
  const toggles = document.querySelectorAll(".toggle-checkbox");
  toggles.forEach((toggle) => {
    toggle.addEventListener("change", () => {
      const clickedExtension = toggle.dataset.name;
      const ext = window.extensions.find(
        (ext) => ext.name === clickedExtension,
      );
      ext.isActive = !ext.isActive;
    });
  });

  // Remove button logic
  const removeButtons = document.querySelectorAll(".remove-btn");
  removeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const extensionCard = button.closest(".card");
      extensionCard.remove();
    });
  });
}

fetch("data.json")
  .then((response) => response.json())
  .then((data) => {
    extensions = data;
    renderCards(extensions);
    functionalityButtons();
  });

// Render cards function to avoid repeating code
function renderCards(list) {
  container.innerHTML = "";
  list.forEach((ext) => {
    const card = `
      <div class="card border bg-[#fbfdfe] border-[#ededed] dark:border-[#545969] dark:bg-[#212636] rounded-xl px-4 py-2 min-h-[150px]">
        <div class="command-row flex justify-start gap-x-4 items-center">
          <div class="extensions-logo w-[60px] h-[60px] mt-2">
            <img src="${ext.logo}" alt="${ext.name}" />
          </div>
          <main class="command-strip">
            <h3 class="name text-[#09153e] dark:text-[#ededed] text-base font-semibold ">${ext.name}</h3>
            <p class="description dark:text-[#c7c7c7] text-[#212636] font-light text-xs mt-[4px]">${ext.description}</p>
          </main>
        </div>
        <div class="action-row flex justify-between items-center mt-8">
          <button class="remove-btn font-[500] bg-[#fbfdfe] border-[#c7c7c7] dark:bg-[#212636] border dark:border-[#545969] rounded-full px-[0.6rem] py-[0.35rem] text-center text-[#2f364b] dark:text-[#ededed] text-xs transition-colors duration-150 ease-in-out hover:border-transparent dark:hover:border-transparent hover:bg-[#c7221a] dark:hover:bg-[#de473f] dark:hover:text-[#09153e] hover:text-white active:border-transparent active:bg-[#de473f] dark:active:bg-[#c7221a] active:text-[#212636] dark:focus-visible:bg-[#525868] dark:focus-visible:text-[#fdfdfe] dark:focus-visible:border-transparent dark:focus-visible:outline-none dark:focus-visible:ring-1 dark:focus-visible:ring-[#de473f] dark:focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#212636]
          focus-visible:bg-[#c7c7c7]
          focus-visible:text-[#2f364b]
          focus-visible:border-transparent
          focus-visible:outline-none
          focus-visible:ring-1
          focus-visible:ring-[#de473f]
          focus-visible:ring-offset-2
          focus-visible:ring-offset-[white]
          ">Remove</button>

          <div class="checkbox relative w-[40px] h-[20px] m-2 select-none">
            <input
              type="checkbox"
              class="toggle-checkbox peer absolute top-0 left-0 w-full h-full z-10 opacity-0 cursor-pointer
              focus-visible:outline-2 focus-visible:outline-[hsl(3,77%,44%)] focus-visible:outline-offset-2 rounded-full"
              data-name="${ext.name}"
            />

            <label
              class="block w-full h-full rounded-full bg-[#c7c7c7] dark:bg-[#545969] transition-all duration-300 peer-checked:bg-[#c7221a] dark:peer-checked:bg-[#de473f]"
            ></label>

            <span
              class="absolute top-[2px] left-[1.5px] w-[16px] h-[16px] bg-white rounded-full shadow-sm
              transition-transform duration-300 peer-checked:translate-x-[30px]"
            ></span>
          </div>
        </div>
      </div>
    `;
    container.innerHTML += card;
  });
}

// Filter buttons logic

const filterAll = document.getElementById("all");
const filterActive = document.getElementById("active");
const filterInactive = document.getElementById("inactive");

filterAll.addEventListener("click", () => {
  renderCards(extensions);
  functionalityButtons();
});

filterActive.addEventListener("click", () => {
  renderCards(extensions.filter((ext) => ext.isActive));
  functionalityButtons();
});

filterInactive.addEventListener("click", () => {
  renderCards(extensions.filter((ext) => !ext.isActive));
  functionalityButtons();
});
