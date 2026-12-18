
// Create the map
var map = L.map('map');

// Add OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// List of places and their coordinates
var locations = [
    {
        name: "Home - Zone 2, Guilang-Guilang (Approximate)",
        coords: [8.4576, 125.0415]
    },
    {
        name: "Northern Bukidnon State College (NBSC)",
        coords: [8.35962, 124.86808]
    },
    {
        name: "Jollibee Manolo Fortich",
        coords: [8.3670, 124.8645]
    },
    {
        name: "Our Lady of the Immaculate Conception Church",
        coords: [8.3670, 124.8655]
    },
    {
        name: "Manolo Fortich Police Station",
        coords: [8.36954, 124.86806]
    },
    {
        name: "Manolo Fortich Fire Station",
        coords: [8.36935, 124.86795]
    },
    {
        name: "Manolo Fortich Public Market",
        coords: [8.36571, 124.86500]
    },
    {
        name: "Manolo Fortich Centennial Plaza",
        coords: [8.36626, 124.86625]
    },
    {
        name: "Manolo Fortich Municipal Hall",
        coords: [8.37173, 124.85643]
    },
    {
        name: "Prince Hypermart",
        coords: [8.36725, 124.86715]
    }
];

// Store marker positions
var markerPositions = [];

// Add markers to the map
locations.forEach(function(place) {
    var marker = L.marker(place.coords).addTo(map);

    marker.bindPopup("<b>" + place.name + "</b>");

    markerPositions.push(place.coords);
});

// Automatically show all markers
var group = L.featureGroup(
    markerPositions.map(function(position) {
        return L.marker(position);
    })
);

map.fitBounds(group.getBounds(), {
    padding: [30, 30]
});
