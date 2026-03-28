from pdf_builder import PDFBuilder

def test_pdf_generation():
    builder = PDFBuilder()
    profile = {"name": "Test User", "email": "test@test.com", "skills": ["Python", "React"], "experience": [{"title": "SDE", "company": "Acme", "duration": "2023-2024", "bullets": ["Built APIs"]}], "education": [{"degree": "M.S. CS", "school": "ISU", "year": "2027"}]}
    pdf = builder.build(profile)
    assert len(pdf) > 100
    assert pdf[:5] == b"%PDF-"
