from pydantic import BaseModel
from fastapi import FastAPI

app = FastAPI()

class User(BaseModel):
    name: str
    age: int
    school: str

@app.post("/add")
def add(a: int, b: int):
    return ({
        "message": f"{user.name} studies at {user.school}",
        "age": user.age
    })