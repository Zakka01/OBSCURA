from pwdlib import PasswordHash

hasher = PasswordHash.recommended()

def hash_pass(password: str):
    return hasher.hash(password)

def verifier(plain_pass: str, hashed_pass: str):
    return hasher.verify(plain_pass, hashed_pass)