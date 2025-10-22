// Read params
const params = new URLSearchParams(window.location.search);
const name = params.get("name");
const course = params.get("course");
const date = params.get("date");
const certId = params.get("id");

// Fill data
document.getElementById("certName").textContent = name;
document.getElementById("certCourse").textContent = course;
document.getElementById("certDate").textContent = date;
document.getElementById("certId").textContent = certId;

// QR Code
new QRCode(document.getElementById("qrcode"), {
  text: "https://example.org/verify/" + certId,
  width: 100,
  height: 100,
});

// Download PDF
async function downloadCertificate() {
  const certificate = document.getElementById("certificate");
  const canvas = await html2canvas(certificate);
  const imgData = canvas.toDataURL("image/png");

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("l", "pt", [certificate.offsetWidth, certificate.offsetHeight]);
  pdf.addImage(imgData, "PNG", 0, 0, certificate.offsetWidth, certificate.offsetHeight);
  pdf.save("certificate.pdf");
}