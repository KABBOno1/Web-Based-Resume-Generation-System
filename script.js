let currentTemplate = "template-1";
let photoDataUrl = null;
let signDataUrl = null;

document.addEventListener("DOMContentLoaded", () => {
  setupImageUpload();
  setupSignatureUpload();
  setupTemplateButtons();
  setupButtons();
  setupLivePreview();
  updatePreview();
});

// ---------- PROFILE PHOTO ----------
function setupImageUpload() {
  const fileInput = document.getElementById("photoInput");
  const formImg = document.getElementById("photoPreviewForm");
  const resumeImg = document.getElementById("photoPreviewResume");

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      photoDataUrl = ev.target.result;
      formImg.src = photoDataUrl;
      formImg.classList.add("show");
      resumeImg.src = photoDataUrl;
      resumeImg.classList.add("show");
    };
    reader.readAsDataURL(file);
  });
}

// ---------- SIGNATURE IMAGE ----------
function setupSignatureUpload() {
  const signInput = document.getElementById("signInput");
  const signPreviewForm = document.getElementById("signPreviewForm");
  const signPreviewResume = document.getElementById("signaturePreview");

  signInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      signDataUrl = ev.target.result;
      signPreviewForm.src = signDataUrl;
      signPreviewForm.classList.add("show");

      signPreviewResume.src = signDataUrl;
      signPreviewResume.style.display = "block";
      updatePreview();
    };
    reader.readAsDataURL(file);
  });
}

// ---------- TEMPLATE SWITCH ----------
function setupTemplateButtons() {
  const resumeContainer = document.getElementById("resumeContainer");
  const buttons = document.querySelectorAll(".template-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const templateClass = btn.dataset.template;
      resumeContainer.classList.remove("template-1", "template-2", "template-3");
      resumeContainer.classList.add(templateClass);
      currentTemplate = templateClass;
    });
  });
}

// ---------- MAIN BUTTONS ----------
function setupButtons() {
  const sampleBtn = document.getElementById("sampleBtn");
  const resetBtn = document.getElementById("resetBtn");
  const downloadPdfBtn = document.getElementById("downloadPdfBtn");
  const downloadWordBtn = document.getElementById("downloadWordBtn");

  sampleBtn.addEventListener("click", () => {
    fillSampleData();
    updatePreview();
  });

  resetBtn.addEventListener("click", () => {
    if (!confirm("Reset all fields?")) return;

    document
      .querySelectorAll("input[type='text'], input[type='email'], textarea")
      .forEach((el) => (el.value = ""));

    // Clear images
    photoDataUrl = null;
    signDataUrl = null;

    const formImg = document.getElementById("photoPreviewForm");
    const resumeImg = document.getElementById("photoPreviewResume");
    formImg.classList.remove("show");
    formImg.src = "";
    resumeImg.classList.remove("show");
    resumeImg.src = "";

    const signPreviewForm = document.getElementById("signPreviewForm");
    const signaturePreview = document.getElementById("signaturePreview");
    signPreviewForm.classList.remove("show");
    signPreviewForm.src = "";
    signaturePreview.style.display = "none";
    signaturePreview.src = "";

    // Reset template
    const resumeContainer = document.getElementById("resumeContainer");
    resumeContainer.classList.remove("template-1", "template-2", "template-3");
    resumeContainer.classList.add("template-1");
    currentTemplate = "template-1";
    document.querySelectorAll(".template-btn").forEach((b) => b.classList.remove("active"));
    document
      .querySelector(".template-btn[data-template='template-1']")
      .classList.add("active");

    updatePreview();
  });

  downloadPdfBtn.addEventListener("click", downloadPDF);
  downloadWordBtn.addEventListener("click", downloadWord);

  // Preview header buttons reuse the same actions
  document.getElementById("sampleBtnPreview").addEventListener("click", () =>
    sampleBtn.click()
  );
  document.getElementById("resetBtnPreview").addEventListener("click", () =>
    resetBtn.click()
  );
  document
    .getElementById("downloadPdfBtnPreview")
    .addEventListener("click", () => downloadPdfBtn.click());
  document
    .getElementById("downloadWordBtnPreview")
    .addEventListener("click", () => downloadWordBtn.click());
}

// ---------- LIVE PREVIEW SETUP ----------
function setupLivePreview() {
  const ids = [
    "fullName",
    "jobTitle",
    "email",
    "phone",
    "address",
    "website",
    "summary",
    "skills",
    "education",
    "experience",
    "projects",
    "fatherName",
    "motherName",
    "dob",
    "maritalStatus",
    "nationality",
    "religion",
    "sex",
    "height",
    "presentAddress",
    "permanentAddress",
    "references",
    "declaration",
    "declDate",
    "signatureName",
  ];

  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", updatePreview);
  });
}

// ---------- HELPERS ----------
function getValue(id, fallback = "") {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const v = el.value.trim();
  return v || fallback;
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
}

function setSectionVisible(sectionId, visible) {
  const sec = document.getElementById(sectionId);
  if (!sec) return;
  sec.style.display = visible ? "block" : "none";
}

function setListFromTextarea(textareaId, listId, sectionId) {
  const textarea = document.getElementById(textareaId);
  const ul = document.getElementById(listId);
  if (!textarea || !ul) return;

  const lines = textarea.value
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  ul.innerHTML = "";
  lines.forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    ul.appendChild(li);
  });

  if (sectionId) {
    setSectionVisible(sectionId, lines.length > 0);
  }
}

// ---------- MAIN PREVIEW UPDATE ----------
function updatePreview() {
  const fullName = getValue("fullName", "Your Name");
  const jobTitle = getValue("jobTitle", "Your Job Title");
  const email = getValue("email", "you@example.com");
  const phone = getValue("phone", "+8801XXXXXXXXX");
  const address = getValue("address", "Your Address");
  const website = getValue("website", "your-website.com");
  const summary = getValue(
    "summary",
    "Write a short, professional summary about yourself here."
  );

  setText("previewName", fullName);
  setText("previewTitle", jobTitle);
  setText("previewEmail", email);
  setText("previewPhone", phone);
  setText("previewAddress", address);
  setText("previewWebsite", website);
  setText("previewSummary", summary);
  setSectionVisible("sectionSummary", summary.trim().length > 0);

  // Personal information
  const personalFields = [
    { label: "Father's Name", value: getValue("fatherName") },
    { label: "Mother's Name", value: getValue("motherName") },
    { label: "Date of Birth", value: getValue("dob") },
    { label: "Marital Status", value: getValue("maritalStatus") },
    { label: "Nationality", value: getValue("nationality") },
    { label: "Religion", value: getValue("religion") },
    { label: "Sex", value: getValue("sex") },
    { label: "Height", value: getValue("height") },
    { label: "Present Address", value: getValue("presentAddress") },
    { label: "Permanent Address", value: getValue("permanentAddress") },
  ];

  const nonEmptyPersonal = personalFields.filter((f) => f.value.trim().length > 0);
  const personalContainer = document.getElementById("previewPersonal");
  personalContainer.innerHTML = "";

  if (nonEmptyPersonal.length > 0) {
    nonEmptyPersonal.forEach((item) => {
      const label = document.createElement("div");
      label.className = "personal-label";
      label.textContent = item.label;

      const value = document.createElement("div");
      value.className = "personal-value";
      value.textContent = item.value;

      personalContainer.appendChild(label);
      personalContainer.appendChild(value);
    });
    setSectionVisible("sectionPersonal", true);
  } else {
    setSectionVisible("sectionPersonal", false);
  }

  // Skills
  const skillsRaw = document.getElementById("skills").value;
  const skills = skillsRaw
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const skillsContainer = document.getElementById("previewSkills");
  skillsContainer.innerHTML = "";
  skills.forEach((skill) => {
    const span = document.createElement("span");
    span.className = "skill-pill";
    span.textContent = skill;
    skillsContainer.appendChild(span);
  });
  setSectionVisible("sectionSkills", skills.length > 0);

  // Academic Qualification
  setListFromTextarea("education", "previewEducation", "sectionEducation");

  // Experience
  setListFromTextarea("experience", "previewExperience", "sectionExperience");

  // Projects
  setListFromTextarea("projects", "previewProjects", "sectionProjects");

  // References
  setListFromTextarea("references", "previewReferences", "sectionReferences");

  // Declaration
  const declText = getValue("declaration");
  const hasDecl = declText.trim().length > 0;
  setText("previewDeclaration", declText);
  setSectionVisible("sectionDeclaration", hasDecl);

  // Date & Signature
  const dateText = getValue("declDate");
  const signatureName = getValue("signatureName");
  const signaturePreview = document.getElementById("signaturePreview");
  const signatureNameEl = document.getElementById("previewSignatureName");

  const hasSignatureImage = !!signDataUrl;
  const hasSignatureName = signatureName.trim().length > 0;
  const hasFooter = dateText.trim().length > 0 || hasSignatureImage || hasSignatureName;

  if (hasSignatureImage) {
    signaturePreview.src = signDataUrl;
    signaturePreview.style.display = "block";
  } else {
    signaturePreview.style.display = "none";
  }

  if (hasSignatureName) {
    signatureNameEl.textContent = signatureName;
  } else {
    signatureNameEl.textContent = "";
  }

  if (dateText.trim().length > 0) {
    setText("previewDate", "Date: " + dateText);
  } else {
    setText("previewDate", "");
  }

  setSectionVisible("sectionFooter", hasFooter);
}

// ---------- PDF DOWNLOAD ----------
function downloadPDF() {
  const originalResume = document.getElementById("resume");
  const resumeContainer = document.getElementById("resumeContainer");
  
  // Show all sections temporarily
  const blocks = originalResume.querySelectorAll(".resume-section, .resume-footer");
  const previousDisplay = [];
  blocks.forEach((b, idx) => {
    previousDisplay[idx] = b.style.display;
    b.style.display = "block";
  });

  // Store original scroll position
  const originalScrollTop = resumeContainer.scrollTop;
  
  // Temporarily remove scroll and adjust container for PDF
  const originalOverflow = resumeContainer.style.overflow;
  const originalHeight = resumeContainer.style.height;
  const originalMaxHeight = resumeContainer.style.maxHeight;
  
  resumeContainer.style.overflow = "visible";
  resumeContainer.style.height = "auto";
  resumeContainer.style.maxHeight = "none";
  resumeContainer.scrollTop = 0;

  const opt = {
    margin: [5, 10, 5, 10],
    filename: "resume.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      logging: false,
      letterRendering: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      scrollY: 0,
      scrollX: 0,
      windowHeight: originalResume.scrollHeight
    },
    jsPDF: {
      unit: "mm",
      format: "a4",
      orientation: "portrait"
    },
    pagebreak: {
      mode: ['avoid-all', 'css']
    }
  };

  html2pdf()
    .set(opt)
    .from(originalResume)
    .save()
    .then(() => {
      // Restore everything
      blocks.forEach((b, idx) => {
        b.style.display = previousDisplay[idx];
      });
      resumeContainer.style.overflow = originalOverflow;
      resumeContainer.style.height = originalHeight;
      resumeContainer.style.maxHeight = originalMaxHeight;
      resumeContainer.scrollTop = originalScrollTop;
    })
    .catch((err) => {
      console.error("PDF generation error:", err);
      blocks.forEach((b, idx) => {
        b.style.display = previousDisplay[idx];
      });
      resumeContainer.style.overflow = originalOverflow;
      resumeContainer.style.height = originalHeight;
      resumeContainer.style.maxHeight = originalMaxHeight;
      resumeContainer.scrollTop = originalScrollTop;
      alert("Error generating PDF. Please try again.");
    });
}

// ---------- WORD DOWNLOAD ----------
async function downloadWord() {
  const resume = document.getElementById("resume");

  // Temporarily force all sections/footer to be visible
  const blocks = resume.querySelectorAll(".resume-section, .resume-footer");
  const previousDisplay = [];
  blocks.forEach((b, idx) => {
    previousDisplay[idx] = b.style.display;
    b.style.display = "block";
  });

  // Clone the resume
  const clone = resume.cloneNode(true);
  
  // Convert images to base64 and embed them
  const images = clone.querySelectorAll('img');
  for (let img of images) {
    if (img.src && img.src.startsWith('data:')) {
      // Already base64, keep as is
      img.setAttribute('src', img.src);
    }
  }
  
  // Remove any empty style attributes and clean up
  const allElements = clone.querySelectorAll('*');
  allElements.forEach(el => {
    // Remove classes that might cause issues
    el.removeAttribute('class');
    el.removeAttribute('id');
  });

  const resumeHtml = clone.innerHTML; // Use innerHTML to avoid outer container

  // Restore original display values
  blocks.forEach((b, idx) => {
    b.style.display = previousDisplay[idx];
  });

  const styles = `
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      body { 
        font-family: Arial, sans-serif; 
        font-size: 11pt;
        line-height: 1.4;
        color: #000;
        background: white;
        padding: 0;
        margin: 0;
      }
      img {
        max-width: 120px;
        height: auto;
        display: block;
        margin: 10px 0;
      }
      h1 {
        font-size: 24pt;
        font-weight: bold;
        margin: 10px 0;
        color: #000;
      }
      h2 {
        font-size: 16pt;
        font-weight: bold;
        margin: 15px 0 10px 0;
        color: #000;
        text-transform: uppercase;
        border-bottom: 2px solid #000;
        padding-bottom: 5px;
      }
      h3 {
        font-size: 14pt;
        font-weight: bold;
        margin: 10px 0 5px 0;
        color: #2563eb;
      }
      p {
        margin: 5px 0;
        line-height: 1.5;
      }
      ul {
        margin: 10px 0;
        padding-left: 20px;
      }
      li {
        margin: 5px 0;
        line-height: 1.5;
      }
      span {
        display: inline-block;
        margin: 3px 5px 3px 0;
        padding: 5px 10px;
        background: #e5e7eb;
        border-radius: 3px;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        margin: 10px 0;
      }
      td {
        padding: 5px;
        vertical-align: top;
      }
    </style>
  `;
  
  const html = `<!DOCTYPE html>
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
<meta charset='utf-8'>
<title>Resume</title>
${styles}
<!--[if gte mso 9]>
<xml>
<w:WordDocument>
<w:View>Print</w:View>
<w:Zoom>100</w:Zoom>
<w:DoNotOptimizeForBrowser/>
</w:WordDocument>
</xml>
<![endif]-->
</head>
<body>
${resumeHtml}
</body>
</html>`;

  const blob = new Blob(["\ufeff", html], {
    type: "application/msword",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "resume.doc";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ---------- SAMPLE DATA ----------
function fillSampleData() {
  document.getElementById("fullName").value = "Naimur Rahman Kabbo";
  document.getElementById("jobTitle").value = "Frontend Web Developer";
  document.getElementById("email").value = "kabbo.network@gmail.com";
  document.getElementById("phone").value = "+8801XXXXXXXXX";
  document.getElementById("address").value = "Dhaka, Bangladesh";
  document.getElementById("website").value = "https://your-portfolio.com";

  document.getElementById("fatherName").value = "MD. Salam";
  document.getElementById("motherName").value = "Roksana Begum";
  document.getElementById("dob").value = "18th of November 2002";
  document.getElementById("maritalStatus").value = "Single";
  document.getElementById("nationality").value = "Bangladeshi by Birth";
  document.getElementById("religion").value = "Islam";
  document.getElementById("sex").value = "Male";
  document.getElementById("height").value = "5ft 7\"";
  document.getElementById("presentAddress").value =
    "84 No. Swamibagh Lane, Dhaka 1100.";
  document.getElementById("permanentAddress").value =
    "Vill: Damla, P.O.: Srinagar, P.S.: Srinagar, Dist: Munshiganj";

  document.getElementById("summary").value =
    "Passionate frontend developer with strong skills in HTML, CSS, JavaScript and modern UI design. Love building interactive, responsive web applications and learning new technologies.";

  document.getElementById("education").value =
    "BSc in Computer Science & Engineering - Your University (2021 - 2025)\n" +
    "HSC (Science) - College Name (2018 - 2020)\n" +
    "SSC (Science) - School Name (2016 - 2018)";

  document.getElementById("experience").value =
    "Web Development Intern - ABC Tech (2024) - Built responsive landing pages and fixed UI bugs.\n" +
    "Freelance Frontend Developer (2023 - Present) - Created portfolio websites for clients.";

  document.getElementById("skills").value =
    "HTML, CSS, JavaScript, Responsive Design, Git, Figma, React (basic)";

  document.getElementById("projects").value =
    "Interactive Resume Builder - HTML, CSS & JavaScript, live preview, PDF export.\n" +
    "Smart Study Planner - Task & timer based study planner web app.\n" +
    "Personal Portfolio Website - Showcasing projects, skills, and contact details.";

  document.getElementById("references").value =
    "Mr. X - Lecturer, CSE Dept, Your University, Phone: 01XXXXXXXXX\n" +
    "Mr. Y - Senior Developer, ABC Tech, Phone: 01XXXXXXXXX";

  document.getElementById("declaration").value =
    "I hereby declare that all the information given above is true and correct to the best of my knowledge and belief.";

  document.getElementById("declDate").value = "............................";
  document.getElementById("signatureName").value = "Naimur Rahman Kabbo";
}