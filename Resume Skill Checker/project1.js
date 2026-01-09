let resumeText = "";

// Skill database (you can edit this)
const skills = [
  "html", "css", "javascript", "react",
  "node", "mongodb", "sql", "git",
  "api", "json", "bootstrap","python","c","c++"
];

// Read PDF Resume
document.getElementById("resumeInput").addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (!file) return;

  const fileReader = new FileReader();

  fileReader.onload = function () {
    const typedarray = new Uint8Array(this.result);

    pdfjsLib.getDocument(typedarray).promise.then(pdf => {
      let textPromises = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        textPromises.push(
          pdf.getPage(i).then(page =>
            page.getTextContent().then(content =>
              content.items.map(item => item.str).join(" ")
            )
          )
        );
      }

      Promise.all(textPromises).then(texts => {
        resumeText = texts.join(" ").toLowerCase();
        alert("Resume loaded successfully!");
      });
    });
  };

  fileReader.readAsArrayBuffer(file);
});

// Analyze Resume
function analyzeResume() {
  const jobDesc = document.getElementById("jobDesc").value.toLowerCase();

  if (!resumeText || !jobDesc) {
    alert("Please upload resume and paste job description");
    return;
  }

  let matched = [];
  let missing = [];

  skills.forEach(skill => {
    if (jobDesc.includes(skill)) {
      if (resumeText.includes(skill)) {
        matched.push(skill);
      } else {
        missing.push(skill);
      }
    }
  });

  displayResults(matched, missing);
}

// Display Results
function displayResults(matched, missing) {
  const matchedList = document.getElementById("matched");
  const missingList = document.getElementById("missing");

  matchedList.innerHTML = "";
  missingList.innerHTML = "";

  matched.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill;
    matchedList.appendChild(li);
  });

  missing.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill;
    missingList.appendChild(li);
  });

  const total = matched.length + missing.length;
  const percent = total === 0 ? 0 : Math.round((matched.length / total) * 100);

  document.getElementById("percentage").textContent = percent + "%";
}
