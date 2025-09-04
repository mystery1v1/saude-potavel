const map = L.map('map').setView([-12.5, -41.7], 6);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const geoJsonURL = 'assets/data/regioes-bahia.geojson';

fetch(geoJsonURL)
    .then(response => response.json())
    .then(data => {
        L.geoJSON(data, {
            style: function(feature) {
                return {
                    color: "#0077b6",      
                    weight: 2,              
                    fillColor: "#00b4d8", 
                    fillOpacity: 0.5        
                };
            },
            onEachFeature: function(feature, layer) {
                if (feature.properties && feature.properties.nome) {
                    layer.bindPopup(`<h3>${feature.properties.nome}</h3><p>Clique para ver os dados.</p>`);
                }
            }
        }).addTo(map);
    })
    .catch(error => console.error('Erro ao carregar o arquivo GeoJSON:', error));