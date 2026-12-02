from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
# Configure CORS

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)
# Request data model
class CalculatorRequest(BaseModel):
    number1: float
    number2: float

# API route for addition
@app.post("/add")
def add_numbers(data: CalculatorRequest):
    result = data.number1 + data.number2
    return {"result": result}


@app.post("/subtract")
def subtract_numbers(data: CalculatorRequest):
    result = data.number1 - data.number2
    return {"result": result}



