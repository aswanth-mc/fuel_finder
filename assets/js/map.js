let map;

export function initializeMap() {
    const defaultlocation = [11.559654, 75.799992];
    map = L.map('map',{
        zoomControl: false,
    }).setView(defaultlocation, 13);
    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(map);
    L.control.zoom({
        position: "bottomright"
    }).addTo(map);
}

export function getMap() {
    return map;
}