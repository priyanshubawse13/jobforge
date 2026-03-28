from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from matcher import JobMatcher
from resume_generator import ResumeGenerator
from skill_extractor import SkillExtractor
from pdf_builder import PDFBuilder
import io

app = Flask(__name__)
CORS(app)

matcher = JobMatcher()
resume_gen = ResumeGenerator()
skill_extractor = SkillExtractor()
pdf_builder = PDFBuilder()


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "engine": "matching-engine"})


@app.route("/match", methods=["POST"])
def match_job():
    try:
        data = request.json
        profile = data.get("profile", {})
        job = data.get("job", {})
        if not profile or not job:
            return jsonify({"error": "Profile and job required"}), 400
        score = matcher.compute_match_score(profile, job)
        keywords = matcher.get_keyword_matches(profile, job)
        return jsonify({"score": score, "keyword_matches": keywords})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/batch-match", methods=["POST"])
def batch_match():
    try:
        data = request.json
        profile = data.get("profile", {})
        jobs = data.get("jobs", [])
        scores = {}
        for job in jobs:
            score = matcher.compute_match_score(profile, job)
            scores[str(job.get("id", job.get("_id", "")))] = score
        return jsonify({"scores": scores})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/tailor", methods=["POST"])
def tailor_resume():
    try:
        data = request.json
        profile = data.get("profile", {})
        job = data.get("job", {})
        score = matcher.compute_match_score(profile, job)
        keywords = matcher.get_keyword_matches(profile, job)
        tailored = resume_gen.tailor_bullets(profile, job, keywords)
        return jsonify({"match_score": score, "keyword_matches": keywords, "tailored_bullets": tailored})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/generate-pdf", methods=["POST"])
def generate_pdf():
    try:
        data = request.json
        profile = data.get("profile", {})
        job_context = data.get("jobContext", None)
        pdf_bytes = pdf_builder.build(profile, job_context)
        return send_file(io.BytesIO(pdf_bytes), mimetype="application/pdf", as_attachment=True, download_name="resume.pdf")
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/extract-skills", methods=["POST"])
def extract_skills():
    try:
        text = request.json.get("text", "")
        skills = skill_extractor.extract(text)
        return jsonify({"skills": skills})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
