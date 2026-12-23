from fastapi import FastAPI, HTTPException, Response
from schemas import SignupRequest, LoginRequest
from database import get_connection, create_user, get_user_by_email, create_session
from sessions import generate_session_token, hash_session_token
from security import hash_pass, verifier
import mysql.connector

app = FastAPI()

@app.post("/auth/register", status_code=201)
def register_user(signup: SignupRequest):
    conn = get_connection()
    cursor = None
    try:
        query = "SELECT id FROM users WHERE email = %s OR username = %s LIMIT 1;"
        cursor = conn.cursor(dictionary=True)
        cursor.execute(query, (signup.email, signup.username))
        res = cursor.fetchone()
        if res is None:
            try:
                user_id = create_user(
                    signup.firstName,
                    signup.lastName,
                    signup.email,
                    signup.username,
                    hash_pass(signup.password))
            except mysql.connector.IntegrityError as err:
                if err.errno == 1062:
                    raise HTTPException(
                        status_code=409,
                        detail="Email or username is already used"
                    )
                raise
            return {
                "message": "account created successfully",
                "user_id": user_id,
                "username": signup.username}
        else:
            raise HTTPException(
                status_code=409,
                detail="Email or username is already used"
            )
    finally:
        if cursor is not None:
            cursor.close()
        conn.close()

@app.get("/dev/users")
def get_users():
    conn = get_connection()
    cursor = None
    try:
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT id, username, email FROM users;")
        users = cursor.fetchall()
        return {"users": users}
    finally:
        if cursor is not None:
            cursor.close()
        conn.close()

@app.post("/auth/login")
def login_user(login: LoginRequest, response: Response):
    try:
        user = get_user_by_email(login.email)
        if user is None:
            raise HTTPException(
                status_code=401,
                detail="Invalid email or password"
            )
        res = verifier(login.password, user["password_hash"])
        if res is True:
            token = generate_session_token()
            hashed_token = hash_session_token(token)
            create_session(user["id"], hashed_token)
            response.set_cookie(
                key="session_token",
                value=token,
                httponly=True,
                secure=False,
                samesite="lax",
                max_age=7 * 24 * 60 * 60,
                path="/"
            )
            return {
                    "message": "Login successful",
                    "user_id": user["id"],
                    "username": user["username"]
                }
        else:
            raise HTTPException(
                status_code=401,
                detail="Invalid email or password"
            )

    except Exception as err:
        print(err)
        raise

        