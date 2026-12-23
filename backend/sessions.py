import secrets
import hashlib


def generate_session_token():
    token = secrets.token_urlsafe(32)
    return token

def hash_session_token(token: str):
    hashed = hashlib.sha256(token.encode())
    res = hashed.hexdigest()
    return res