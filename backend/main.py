from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from kasa import Discover
from pydantic import BaseModel
import asyncio

app = FastAPI(title="Kasa Light Control API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Cache discovered devices
devices_cache: dict = {}


class DeviceAction(BaseModel):
    on: bool | None = None
    brightness: int | None = None


async def get_device(ip: str):
    """Get a device by IP, using cache or discovering."""
    if ip in devices_cache:
        dev = devices_cache[ip]
        await dev.update()
        return dev

    # Try to connect directly
    dev = await Discover.discover_single(ip)
    if dev:
        devices_cache[ip] = dev
        return dev
    raise HTTPException(status_code=404, detail=f"Device not found at {ip}")


@app.get("/api/devices")
async def discover_devices():
    """Discover all Kasa devices on the network."""
    devices = await Discover.discover()
    devices_cache.clear()

    result = []
    for ip, dev in devices.items():
        devices_cache[ip] = dev

        device_info = {
            "id": dev.mac.replace(":", ""),
            "ip": ip,
            "name": dev.alias,
            "model": dev.model,
            "is_on": dev.is_on,
            "is_dimmable": hasattr(dev, 'brightness') and dev.is_dimmable if hasattr(dev, 'is_dimmable') else False,
            "brightness": getattr(dev, 'brightness', None),
        }
        result.append(device_info)

    return {"devices": result}


@app.get("/api/devices/{ip}")
async def get_device_status(ip: str):
    """Get status of a specific device."""
    dev = await get_device(ip)

    return {
        "id": dev.mac.replace(":", ""),
        "ip": ip,
        "name": dev.alias,
        "model": dev.model,
        "is_on": dev.is_on,
        "is_dimmable": hasattr(dev, 'brightness') and dev.is_dimmable if hasattr(dev, 'is_dimmable') else False,
        "brightness": getattr(dev, 'brightness', None),
    }


@app.post("/api/devices/{ip}")
async def control_device(ip: str, action: DeviceAction):
    """Control a device - turn on/off or set brightness."""
    dev = await get_device(ip)

    if action.on is not None:
        if action.on:
            await dev.turn_on()
        else:
            await dev.turn_off()

    if action.brightness is not None and hasattr(dev, 'set_brightness'):
        await dev.set_brightness(action.brightness)

    await dev.update()

    return {
        "id": dev.mac.replace(":", ""),
        "ip": ip,
        "name": dev.alias,
        "is_on": dev.is_on,
        "brightness": getattr(dev, 'brightness', None),
    }


@app.post("/api/devices/{ip}/toggle")
async def toggle_device(ip: str):
    """Toggle a device on/off."""
    dev = await get_device(ip)

    if dev.is_on:
        await dev.turn_off()
    else:
        await dev.turn_on()

    await dev.update()

    return {
        "id": dev.mac.replace(":", ""),
        "ip": ip,
        "name": dev.alias,
        "is_on": dev.is_on,
    }


@app.post("/api/all/on")
async def all_on():
    """Turn all devices on."""
    if not devices_cache:
        await discover_devices()

    for dev in devices_cache.values():
        await dev.turn_on()

    return {"status": "all devices turned on"}


@app.post("/api/all/off")
async def all_off():
    """Turn all devices off."""
    if not devices_cache:
        await discover_devices()

    for dev in devices_cache.values():
        await dev.turn_off()

    return {"status": "all devices turned off"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8001)
