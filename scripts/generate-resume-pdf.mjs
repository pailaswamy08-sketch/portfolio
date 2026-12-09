import fs from 'node:fs';
import path from 'node:path';

function escapePdfText(text) {
  return text
    .replaceAll('\\', '\\\\')
    .replaceAll('(', '\\(')
    .replaceAll(')', '\\)');
}

function wrapText(text, maxChars) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

const cmds = [];
let y = 752;
const left = 48;
const right = 564;

function textLine(str, x, posY, font = 'F1', size = 10, color = '0.15 0.18 0.24') {
  cmds.push(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${posY} Tm (${escapePdfText(str)}) Tj ET`);
}

function divider(posY, width = 0.8, color = '0.78 0.82 0.88') {
  cmds.push(`${color} RG ${width} w ${left} ${posY} m ${right} ${posY} l S`);
}

function sectionHeader(title) {
  y -= 16;
  textLine(title, left, y, 'F2', 11, '0.28 0.22 0.62');
  y -= 5;
  divider(y, 0.9, '0.45 0.38 0.82');
  y -= 13;
}

function paragraph(str, maxChars = 92, size = 9.5, lineHeight = 13, font = 'F1') {
  for (const line of wrapText(str, maxChars)) {
    textLine(line, left, y, font, size, '0.20 0.24 0.30');
    y -= lineHeight;
  }
}

function bullet(str, maxChars = 88) {
  const lines = wrapText(str, maxChars);
  lines.forEach((line, idx) => {
    const prefix = idx === 0 ? '- ' : '  ';
    textLine(prefix + line, left + 8, y, 'F1', 9.3, '0.20 0.24 0.30');
    y -= 12.5;
  });
}

// Header
textLine('SWAMY PYLA', left, y, 'F2', 20, '0.07 0.09 0.15');
y -= 16;
textLine('Aspiring Software Developer / Python Developer (Fresher)', left, y, 'F2', 10.5, '0.28 0.22 0.62');
y -= 14;
textLine('KL University, Andhra Pradesh, India  |  GitHub: https://github.com/pailaswamy08-sketch', left, y, 'F1', 9, '0.30 0.35 0.42');
y -= 12;
textLine('Email: pailaswamy08@gmail.com  |  LinkedIn: linkedin.com/in/swamy-paila-38191a36a', left, y, 'F1', 9, '0.30 0.35 0.42');
y -= 8;
divider(y, 1.3, '0.15 0.18 0.25');

// Career Objective
sectionHeader('CAREER OBJECTIVE');
paragraph(
  'Third-year B.Tech Computer Science and Engineering student at KL University seeking an entry-level Software Developer or Python Developer role. Passionate about Python programming, backend development, Artificial Intelligence, Machine Learning, and Generative AI, with hands-on academic project experience.'
);

// Education
sectionHeader('EDUCATION');
textLine('B.Tech - Computer Science and Engineering', left, y, 'F2', 10, '0.08 0.10 0.16');
textLine('Currently Pursuing - 3rd Year', 425, y, 'F2', 9.5, '0.28 0.22 0.62');
y -= 13;
textLine('KL University, Andhra Pradesh, India', left, y, 'F1', 9.5, '0.25 0.29 0.36');
y -= 6;

// Technical Skills
sectionHeader('TECHNICAL SKILLS');
bullet('Programming Language: Python');
bullet('Python Web & Backend: FastAPI, Flask, Django (Learning), REST APIs, Microservices Architecture');
bullet('Python AI & Data Libraries: NumPy, Pandas, Scikit-learn, Jupyter Notebook');
bullet('Computer Science Fundamentals: Data Structures and Algorithms, Object-Oriented Programming');
bullet('Database: SQL, DBMS');
bullet('Development Tools: Git, GitHub, Jupyter Notebook, Swagger, Overleaf');
bullet('Areas of Interest: Artificial Intelligence, Machine Learning, Generative AI');

// Academic Projects
sectionHeader('ACADEMIC PROJECTS');

textLine('1. PrecisionAuto Care - Vehicle Service and Garage Management System', left, y, 'F2', 10, '0.08 0.10 0.16');
y -= 13;
textLine('Role: Admin Portal Development  |  Live: https://precisionauto-care.vercel.app/', left + 8, y, 'F2', 9, '0.22 0.36 0.72');
y -= 13;
bullet(
  'Automotive Fleet Maintenance and Service Operations Platform enabling customer service booking, technician repair management, and garage administration.'
);
bullet(
  'Key Features: Vehicle Service Booking, Automated Service Bay Allocation, Collision-Free Slot Reservation, Vehicle Maintenance History, Technician Workbench, Admin Dashboard, Dynamic Invoice Generation, JWT-Based Authentication, Microservices Architecture.'
);
bullet(
  'Technologies: Java, Spring Boot, Microservices, Eureka Server, API Gateway, JWT Authentication, REST APIs, SQL Databases.'
);

y -= 4;
textLine('2. Course Enrollment and Scheduling Platform', left, y, 'F2', 10, '0.08 0.10 0.16');
y -= 13;
textLine('Academic Team Project (Swamy Pyla, Pavan, Akshith)', left + 8, y, 'F1', 9, '0.35 0.40 0.48');
y -= 13;
bullet(
  'Centralized academic platform designed to simplify student course enrollment, manage course registration, and organize academic schedules efficiently.'
);
bullet(
  'Technologies: [Editable Placeholder - add verified project stack when finalized].'
);

// Note: No work experience section (Fresher)

const streamContent = cmds.join('\n');
const objects = [
  '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
  '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
  '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
  '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  `6 0 obj\n<< /Length ${Buffer.byteLength(streamContent, 'utf8')} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
];

let pdf = '%PDF-1.4\n';
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, 'utf8'));
  pdf += obj;
}

const xrefStart = Buffer.byteLength(pdf, 'utf8');
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += '0000000000 65535 f \n';
for (let i = 1; i < offsets.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

const outDir = path.resolve('public/resume');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'Swamy_Pyla_Resume.pdf');
fs.writeFileSync(outFile, pdf, 'utf8');
console.log(`Generated ${outFile} (${Buffer.byteLength(pdf, 'utf8')} bytes, final y=${y})`);
