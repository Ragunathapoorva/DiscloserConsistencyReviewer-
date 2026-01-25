const disclosureInput = document.getElementById("disclosureFile");
const ledgerInput = document.getElementById("ledgerFile");
const runBtn = document.getElementById("runBtn");

const uploadSection = document.getElementById("upload-section");
const processingSection = document.getElementById("processing-section");
const resultsSection = document.getElementById("results-section");

function checkFilesSelected() {
  if (
    disclosureInput.files.length > 0 &&
    ledgerInput.files.length > 0
  ) {
    runBtn.disabled = false;
  }
}

disclosureInput.addEventListener("change", checkFilesSelected);
ledgerInput.addEventListener("change", checkFilesSelected);

runBtn.addEventListener("click", () => {
  uploadSection.classList.add("hidden");
  processingSection.classList.remove("hidden");

  setTimeout(() => {
    processingSection.classList.add("hidden");
    resultsSection.classList.remove("hidden");
  }, 3000);
});
