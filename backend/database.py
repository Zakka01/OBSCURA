import mysql.connector
import os
def get_connection():
    conn = mysql.connector.connect(
        host=os.environ["DB_HOST"],
        user=os.environ["DB_USER"],
        password=os.environ["DB_PASSWORD"],
        database=os.environ["DB_NAME"]
    )
    return conn

def create_user(
    first_name: str,
    last_name: str,
    email: str,
    username: str,
    password_hash: str
):
    conn = get_connection()
    cursor = None
    try:
        cursor = conn.cursor()
        query = "INSERT INTO users(first_name, last_name, email, username, password_hash) VALUES(%s, %s, %s, %s, %s)"
        cursor.execute(query, (first_name, last_name, email, username, password_hash))
        new_user_id = cursor.lastrowid
        conn.commit()
        return new_user_id

    except mysql.connector.Error:
        conn.rollback()
        raise

    finally:
        if cursor is not None:
            cursor.close()
        conn.close()


def get_user_by_email(user_email: str):
    conn = get_connection()
    cursor = None
    try:
        cursor = conn.cursor(dictionary=True)
        query = "SELECT id, username, email, password_hash FROM users WHERE email = %s LIMIT 1;"
        cursor.execute(query, (user_email,))
        user = cursor.fetchone()
        return user
    finally:
        if cursor is not None:
            cursor.close()
        conn.close()

def create_session(user_id: int, token_hash: str):
    conn = get_connection()
    cursor = None

    try:
        cursor = conn.cursor()
        query = """INSERT INTO sessions (
        user_id,
        token_hash,
        created_at,
        expires_at
    )
    VALUES (
        %s,
        %s,
        UTC_TIMESTAMP(6),
        DATE_ADD(UTC_TIMESTAMP(6), INTERVAL 7 DAY)
    )
"""
        cursor.execute(query, (user_id, token_hash))
        session_id = cursor.lastrowid
        conn.commit()
        return session_id
    except mysql.connector.Error:
        conn.rollback()
        raise

    finally:
        if cursor is not None:
            cursor.close()
        conn.close()