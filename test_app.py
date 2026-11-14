from app import greet


def test_greet_returns_default_message():
    assert greet() == "Hello, world!"


def test_greet_accepts_name():
    assert greet("Copilot") == "Hello, Copilot!"
