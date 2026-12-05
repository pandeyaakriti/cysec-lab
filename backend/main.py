##backend/main.py
from typing import Literal
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from ceaser_cipher import caesar_encrypt, caesar_decrypt
from rail_fence_cipher import rail_fence_encrypt, rail_fence_decrypt

app = FastAPI(title="Cyber Security Lab API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class CipherRequest(BaseModel):
    message: str = Field(min_length=1)
    action: Literal["encrypt", "decrypt"]
    shift: int = Field(default=3, ge=0, le=25)


@app.get("/")
def home():
    return {"message": "Cyber Security Lab API is running"}


@app.post("/api/caesar")
def caesar(request: CipherRequest):
    fn = caesar_encrypt if request.action == "encrypt" else caesar_decrypt
    return {"result": fn(request.message, request.shift)}


@app.post("/api/rail-fence")
def rail_fence(request: CipherRequest):
    fn = rail_fence_encrypt if request.action == "encrypt" else rail_fence_decrypt
    return {"result": fn(request.message)}