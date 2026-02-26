import pytest
from app import app, skills


@pytest.fixture(autouse=True)
def clear_skills():
    """Reset the in-memory skills list before each test."""
    skills.clear()
    yield
    skills.clear()


@pytest.fixture
def client():
    app.config["TESTING"] = True
    with app.test_client() as client:
        yield client


# ---------------------------------------------------------------------------
# Helper
# ---------------------------------------------------------------------------


def add_skill(client, name, logo=None):
    return client.post(
        "/resume/skill",
        json={"name": name, "logo": logo},
    )


# ---------------------------------------------------------------------------
# PUT /resume/skill — update by index
# ---------------------------------------------------------------------------


def test_put_updates_skill_name(client):
    add_skill(client, "Python")
    response = client.put("/resume/skill", json={"index": 0, "name": "Python 3"})
    assert response.status_code == 200
    assert response.get_json()["name"] == "Python 3"


def test_put_updates_skill_logo(client):
    add_skill(client, "React")
    response = client.put(
        "/resume/skill",
        json={"index": 0, "name": "React", "logo": "data:image/png;base64,abc"},
    )
    assert response.status_code == 200
    assert response.get_json()["logo"] == "data:image/png;base64,abc"


def test_put_updates_correct_index(client):
    add_skill(client, "Python")
    add_skill(client, "React")
    add_skill(client, "Go")
    client.put("/resume/skill", json={"index": 1, "name": "React 19"})
    assert skills[0]["name"] == "Python"
    assert skills[1]["name"] == "React 19"
    assert skills[2]["name"] == "Go"


def test_put_returns_404_for_out_of_range_index(client):
    add_skill(client, "Python")
    response = client.put("/resume/skill", json={"index": 5, "name": "Go"})
    assert response.status_code == 404


def test_put_returns_404_for_negative_index(client):
    add_skill(client, "Python")
    response = client.put("/resume/skill", json={"index": -1, "name": "Go"})
    assert response.status_code == 404


def test_put_returns_400_when_index_missing(client):
    add_skill(client, "Python")
    response = client.put("/resume/skill", json={"name": "Go"})
    assert response.status_code == 400


def test_put_returns_400_when_name_missing(client):
    add_skill(client, "Python")
    response = client.put("/resume/skill", json={"index": 0})
    assert response.status_code == 400


def test_put_returns_400_when_body_is_empty(client):
    response = client.put("/resume/skill", json={})
    assert response.status_code == 400
