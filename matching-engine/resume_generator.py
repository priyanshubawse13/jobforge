class ResumeGenerator:
    def tailor_bullets(self, profile, job, keyword_matches):
        matched = set(keyword_matches.get("matched", []))
        tailored = []
        for exp in profile.get("experience", []):
            entry = {"title": exp.get("title", ""), "company": exp.get("company", ""), "duration": exp.get("duration", ""), "bullets": [], "relevance_score": 0}
            for bullet in exp.get("bullets", []):
                bl = bullet.lower()
                score = sum(2 for s in matched if s in bl)
                req_words = set(" ".join(job.get("requirements", [])).lower().split())
                score += len(set(bl.split()) & req_words) * 0.3
                entry["bullets"].append({"original": bullet, "relevance_score": round(score, 1), "matched_keywords": [s for s in matched if s in bl]})
                entry["relevance_score"] += score
            entry["bullets"].sort(key=lambda b: b["relevance_score"], reverse=True)
            tailored.append(entry)
        tailored.sort(key=lambda r: r["relevance_score"], reverse=True)
        return tailored
