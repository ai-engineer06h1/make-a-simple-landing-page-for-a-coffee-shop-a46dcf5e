from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import os

app = FastAPI()

# Menu item model
class MenuItem(BaseModel):
    id: int
    name: str
    price: float

# Sample menu data simulating a database
menu_items = [
    MenuItem(id=1, name="Espresso", price=2.5),
    MenuItem(id=2, name="Latte", price=3.5),
    MenuItem(id=3, name="Cappuccino", price=3.0),
]

@app.get("/api/menu", response_model=List[MenuItem])
async def get_menu():
    try:
        return menu_items
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
