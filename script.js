function generateResume() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let education = document.getElementById("education").value;
  let skills = document.getElementById("skills").value;
  let objective = document.getElementById("objective").value;

  // "AI-like" enhancement (simple logic)
  let aiObjective = "Motivated and detail-oriented professional seeking opportunities. " + objective;

  let resume = `
Name: ${name}
Email: ${email}
Phone: ${phone}

Education: ${education}

Skills: ${skills}

Objective:
${aiObjective}
  `;

  document.getElementById("previewText").innerText = resume;
}

function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  let text = document.getElementById("previewText").innerText;

  doc.text(text, 10, 10);
  doc.save("resume.pdf");
}