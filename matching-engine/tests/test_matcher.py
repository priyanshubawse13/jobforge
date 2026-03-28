import pytest
from matcher import JobMatcher
from skill_extractor import SkillExtractor

@pytest.fixture
def matcher(): return JobMatcher()

@pytest.fixture
def profile():
    return {"skills": ["python","react","node.js","mongodb","docker","typescript"], "experience": [{"title": "Software Developer", "bullets": ["Built REST APIs with Node.js", "Developed React dashboard"]}], "education": [{"degree": "M.S. Computer Engineering", "school": "Iowa State"}]}

@pytest.fixture
def job():
    return {"title": "Full Stack Engineer", "description": "Build web apps with React and Node.js", "requirements": ["React", "Node.js", "MongoDB"], "techStack": ["react","node.js","typescript","mongodb"]}

class TestMatcher:
    def test_score_range(self, matcher, profile, job):
        s = matcher.compute_match_score(profile, job)
        assert 0 <= s <= 100
    def test_good_match(self, matcher, profile, job):
        assert matcher.compute_match_score(profile, job) > 10
    def test_empty(self, matcher, job):
        assert matcher.compute_match_score({"skills":[],"experience":[],"education":[]}, job) == 0.0
    def test_keywords(self, matcher, profile, job):
        k = matcher.get_keyword_matches(profile, job)
        assert "matched" in k and len(k["matched"]) >= 2

class TestSkillExtractor:
    def test_extract(self):
        s = SkillExtractor().extract("Python and React with Docker")
        assert "python" in s and "react" in s
    def test_empty(self):
        assert SkillExtractor().extract("") == []
