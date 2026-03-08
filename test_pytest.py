import pytest
from spellchecker import SpellChecker

spell = SpellChecker()


def check_spelling(text):
    if not text or not isinstance(text, str):
        return []

    words = text.split()
    corrections = []

    for word in words:
        clean_word = "".join(c for c in word if c.isalpha())
        if not clean_word:
            continue

        if clean_word in spell:
            continue

        candidates = spell.candidates(clean_word)
        if candidates:
            best_correction = next(iter(candidates))
            corrected_word = word.replace(clean_word, best_correction)
            corrections.append({"before": word, "after": corrected_word})

    return corrections


def check_content_spelling(experience, education, skills):
    results = []

    experience_text = experience if isinstance(experience, str) else str(experience)
    education_text = education if isinstance(education, str) else str(education)
    skills_text = skills if isinstance(skills, str) else str(skills)

    results.extend(check_spelling(experience_text))
    results.extend(check_spelling(education_text))
    results.extend(check_spelling(skills_text))

    return results


class TestSpellCheck:
    def test_single_misspelled_word(self):
        result = check_spelling("Hellq there")
        assert len(result) > 0
        assert result[0]["before"] == "Hellq"
        assert result[0]["after"].lower() == "hello"

    def test_no_misspelled_words(self):
        result = check_spelling("Hello there")
        assert result == []

    def test_empty_string(self):
        result = check_spelling("")
        assert result == []

    def test_none_input(self):
        result = check_spelling(None)
        assert result == []

    def test_multiple_misspelled_words(self):
        result = check_spelling("Ths is wroong")
        assert len(result) >= 2

    def test_experience_education_skills(self):
        experience = "Sftware Enginer"
        education = "Cmputer Sience"
        skills = "Javscript Pythn"

        result = check_content_spelling(experience, education, skills)
        assert len(result) > 0

        has_correction = any(
            "computer" in r["after"].lower() or "science" in r["after"].lower()
            for r in result
        )
        assert has_correction

    def test_punctuation_preserved(self):
        result = check_spelling("Hellq, there!")
        assert len(result) > 0
        assert "," in result[0]["before"] or "," in result[0]["after"]
