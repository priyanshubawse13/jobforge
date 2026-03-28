from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from skill_extractor import SkillExtractor


class JobMatcher:
    def __init__(self):
        self.vectorizer = TfidfVectorizer(stop_words="english", max_features=5000, ngram_range=(1, 2))
        self.skill_extractor = SkillExtractor()

    def _profile_text(self, p):
        parts = [" ".join(p.get("skills", []))]
        for e in p.get("experience", []):
            parts.append(e.get("title", ""))
            parts.extend(e.get("bullets", []))
        for ed in p.get("education", []):
            parts.append(f"{ed.get('degree', '')} {ed.get('school', '')}")
        return " ".join(parts)

    def _job_text(self, j):
        return " ".join([j.get("title", ""), j.get("description", ""), " ".join(j.get("requirements", [])), " ".join(j.get("techStack", []))])

    def compute_match_score(self, profile, job):
        pt = self._profile_text(profile)
        jt = self._job_text(job)
        if not pt.strip() or not jt.strip():
            return 0.0
        matrix = self.vectorizer.fit_transform([pt, jt])
        sim = cosine_similarity(matrix[0:1], matrix[1:2])
        return round(min(float(sim[0][0]) * 100, 100), 1)

    def get_keyword_matches(self, profile, job):
        ps = set(s.lower() for s in profile.get("skills", []))
        js = set(s.lower() for s in self.skill_extractor.extract(self._job_text(job)))
        matched = ps & js
        missing = js - ps
        return {"matched": sorted(matched), "missing": sorted(missing), "extra": sorted(ps - js), "match_percentage": round(len(matched) / max(len(js), 1) * 100, 1)}
