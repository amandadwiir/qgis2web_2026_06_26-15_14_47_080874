var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_responsijatinommm_1 = new ol.format.GeoJSON();
var features_responsijatinommm_1 = format_responsijatinommm_1.readFeatures(json_responsijatinommm_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_responsijatinommm_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_responsijatinommm_1.addFeatures(features_responsijatinommm_1);
var lyr_responsijatinommm_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_responsijatinommm_1, 
                style: style_responsijatinommm_1,
                popuplayertitle: 'responsi — jatinommm',
                interactive: true,
    title: 'responsi — jatinommm<br />\
    <img src="styles/legend/responsijatinommm_1_0.png" /> 0-2 ton/Ha (sangat rendah)<br />\
    <img src="styles/legend/responsijatinommm_1_1.png" /> 2.01-4 ton/Ha (rendah) <br />\
    <img src="styles/legend/responsijatinommm_1_2.png" /> 4.01-6 ton/Ha (sedang)<br />\
    <img src="styles/legend/responsijatinommm_1_3.png" /> 6.01-8 ton/Ha  (tinggi) <br />\
    <img src="styles/legend/responsijatinommm_1_4.png" /> 8.01 ton/Ha (sangat tinggi)<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_responsijatinommm_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_responsijatinommm_1];
lyr_responsijatinommm_1.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'Padi__ton_': 'Padi__ton_', 'luas': 'luas', 'produk': 'produk', 'prodkti': 'prodkti', 'lahanpert': 'lahanpert', });
lyr_responsijatinommm_1.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'Padi__ton_': 'TextEdit', 'luas': 'TextEdit', 'produk': 'TextEdit', 'prodkti': 'TextEdit', 'lahanpert': 'TextEdit', });
lyr_responsijatinommm_1.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'Padi__ton_': 'inline label - always visible', 'luas': 'inline label - always visible', 'produk': 'inline label - always visible', 'prodkti': 'inline label - always visible', 'lahanpert': 'inline label - always visible', });
lyr_responsijatinommm_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});