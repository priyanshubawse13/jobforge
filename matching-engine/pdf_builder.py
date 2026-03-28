"""PDF Resume Builder using ReportLab."""

from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable
from reportlab.lib.colors import HexColor
import io


class PDFBuilder:
    def build(self, profile, job_context=None):
        buf = io.BytesIO()
        doc = SimpleDocTemplate(buf, pagesize=letter, topMargin=0.5*inch, bottomMargin=0.5*inch, leftMargin=0.6*inch, rightMargin=0.6*inch)

        styles = getSampleStyleSheet()
        name_style = ParagraphStyle("Name", parent=styles["Title"], fontSize=18, leading=22, alignment=TA_CENTER, textColor=HexColor("#1a1a1a"), spaceAfter=2)
        contact_style = ParagraphStyle("Contact", parent=styles["Normal"], fontSize=9, alignment=TA_CENTER, textColor=HexColor("#555555"), spaceAfter=8)
        section_style = ParagraphStyle("Section", parent=styles["Heading2"], fontSize=11, leading=14, textColor=HexColor("#1a1a1a"), spaceAfter=4, spaceBefore=10, fontName="Helvetica-Bold")
        body_style = ParagraphStyle("Body", parent=styles["Normal"], fontSize=9.5, leading=13, textColor=HexColor("#333333"))
        bullet_style = ParagraphStyle("Bullet", parent=body_style, leftIndent=12, bulletIndent=0, spaceBefore=1, spaceAfter=1)
        subtitle_style = ParagraphStyle("Subtitle", parent=body_style, fontSize=9.5, fontName="Helvetica-Bold")
        light_style = ParagraphStyle("Light", parent=body_style, fontSize=9, textColor=HexColor("#666666"))

        story = []

        # Header
        name = profile.get("name", "Your Name")
        story.append(Paragraph(name, name_style))
        contact_parts = []
        if profile.get("email"): contact_parts.append(profile["email"])
        if profile.get("phone"): contact_parts.append(profile["phone"])
        if contact_parts:
            story.append(Paragraph(" | ".join(contact_parts), contact_style))

        story.append(HRFlowable(width="100%", thickness=0.5, color=HexColor("#cccccc"), spaceAfter=6))

        # Summary
        summary = profile.get("summary", "")
        if summary:
            story.append(Paragraph("SUMMARY", section_style))
            story.append(Paragraph(summary, body_style))

        # Education
        education = profile.get("education", [])
        if education:
            story.append(Paragraph("EDUCATION", section_style))
            for edu in education:
                degree = edu.get("degree", "")
                school = edu.get("school", "")
                year = edu.get("year", "")
                gpa = edu.get("gpa", "")
                line = f"<b>{degree}</b> — {school}"
                if year: line += f" ({year})"
                if gpa: line += f" | GPA: {gpa}"
                story.append(Paragraph(line, body_style))

        # Experience
        experience = profile.get("experience", [])
        if experience:
            story.append(Paragraph("EXPERIENCE", section_style))
            for exp in experience:
                title = exp.get("title", "")
                company = exp.get("company", "")
                duration = exp.get("duration", "")
                story.append(Paragraph(f"<b>{title}</b> — {company}", subtitle_style))
                if duration:
                    story.append(Paragraph(duration, light_style))
                for bullet in exp.get("bullets", []):
                    story.append(Paragraph(f"• {bullet}", bullet_style))
                story.append(Spacer(1, 4))

        # Projects
        projects = profile.get("projects", [])
        if projects:
            story.append(Paragraph("PROJECTS", section_style))
            for proj in projects:
                pname = proj.get("name", "")
                tech = proj.get("techStack", "")
                line = f"<b>{pname}</b>"
                if tech: line += f" | <i>{tech}</i>"
                story.append(Paragraph(line, subtitle_style))
                for bullet in proj.get("bullets", []):
                    story.append(Paragraph(f"• {bullet}", bullet_style))
                story.append(Spacer(1, 4))

        # Skills
        skills = profile.get("skills", [])
        if skills:
            story.append(Paragraph("TECHNICAL SKILLS", section_style))
            story.append(Paragraph(", ".join(skills), body_style))

        doc.build(story)
        return buf.getvalue()
