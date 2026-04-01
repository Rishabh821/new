from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
#https://rbsc4jfc-8000.inc1.devtunnels.ms/
app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173", #both origins, frontend and backend
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True, # needed for front+back end communication
    allow_methods=["*"],
    allow_headers=["*"],#Allows your React frontend (running on port 5173) to call your backend.
)

bus = {
    "lat": 28.3399,#bus location storage, can be updated using /update endpoint 
    "lng": 79.3895
}

@app.get("/")
def home():
    return {"message": "NEW VERSION OF BUS TRACKER IS LIVE! CHECK OUT THE NEW FEATURES!"}

@app.get("/location")
def get_location():
    return bus

@app.post("/update")
def update_location(lat: float, lng: float):
    global bus
    bus = {"lat": lat, "lng": lng}
    return {"status": "updated"}

@app.get("/driver")
def driver():
    return FileResponse("driver.html")