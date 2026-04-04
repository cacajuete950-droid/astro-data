# Astro Data

Quick reference for astrological information: signs, planets, aspects, retrogrades, compatibility.

## Structure

- `signs/` - Zodiac signs with characteristics and compatibility
- `planets/` - Planetary info and retrograde cycles
- `aspects/` - Planet-to-planet aspects and their effects
- `retrogrades/` - 2026 retrograde calendar
- `compatibility/` - Quick compatibility matrix

## Usage

Search for:
- Sign info: `Ariete`, `Toro`, etc.
- Planet retrograde: `Marte retrogrado`, `Venere retrograda`
- Compatibility: `compatibilità Leone Sagittario`
- Aspects: `Luna Venere`

## Links

Files contain parameterized links:
- `{DATE}` - insert date (YYYY-MM-DD)
- `{PLACE}` - insert location
- `{SIGN}` - insert zodiac sign

Example: `https://astro.example.com/chart?sign=ariete&date=2026-04-05&place=Roma`