from fpdf import FPDF
import os

pdf = FPDF()
pdf.add_page()
pdf.set_font("Arial", style="B", size=16)
pdf.cell(200, 10, txt="Municipal Health Code for Vector Control", ln=1, align='C')
pdf.set_font("Arial", size=12)
pdf.ln(10)

guidelines = [
    ("1. Reporting Protocols", "All hospitals, clinics, and medical practitioners are required by law to report confirmed or suspected cases of Dengue Fever to the Municipal Health Department within 24 hours of diagnosis. Diagnostic laboratories must submit weekly aggregate data of positive tests."),
    ("2. Residential Compliance", "Residents are legally obligated to keep their premises free of mosquito breeding sites. Health Officers and authorized DengueShield inspectors conduct routine and targeted inspections based on AI hotspot predictions. Notice of Penalties: Failure to clear confirmed breeding grounds after a first warning will result in fines ranging from $50 to $500."),
    ("3. Fogging and Larviciding", "Space spraying (fogging) is conducted strictly as an emergency measure during active transmission periods to knock down infected adult mosquitoes. It is not a preventative measure. Fogging schedules are published 48 hours in advance via DengueShield notifications. Larviciding (treating standing water with Bti) is the preferred municipal vector control strategy for public drains and waterways."),
    ("4. Schools and Commercial Spaces", "Administrators of educational institutions and commercial complexes must appoint a dedicated 'Vector Control Coordinator' responsible for weekly premises checks. Schools in identified High-Risk Zones may be mandated to require students to wear long uniforms or apply repellent during peak outbreak months.")
]

for title, content in guidelines:
    pdf.set_font("Arial", style="B", size=14)
    pdf.cell(0, 10, txt=title, ln=1)
    pdf.set_font("Arial", size=12)
    pdf.multi_cell(0, 8, txt=content)
    pdf.ln(5)

pdf.ln(10)
pdf.set_font("Arial", style="B", size=12)
pdf.cell(0, 10, txt="Important Contacts:", ln=1)
pdf.set_font("Arial", size=12)
pdf.cell(0, 8, txt="Health Dept Hotline: 1-800-DENGUE (336483)", ln=1)
pdf.cell(0, 8, txt="Email Support: health@dengueshield.gov", ln=1)
pdf.cell(0, 8, txt="Main Office: 123 Civic Center, City Hall", ln=1)

output_path = os.path.join(os.getcwd(), "frontend", "public", "Municipal_Health_Guidelines.pdf")
pdf.output(output_path)
print(f"Successfully generated PDF at {output_path}")
