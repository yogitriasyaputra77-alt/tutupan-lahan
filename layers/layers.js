var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_penggunaanlahanampek_koto_1 = new ol.format.GeoJSON();
var features_penggunaanlahanampek_koto_1 = format_penggunaanlahanampek_koto_1.readFeatures(json_penggunaanlahanampek_koto_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_penggunaanlahanampek_koto_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_penggunaanlahanampek_koto_1.addFeatures(features_penggunaanlahanampek_koto_1);
var lyr_penggunaanlahanampek_koto_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_penggunaanlahanampek_koto_1, 
                style: style_penggunaanlahanampek_koto_1,
                popuplayertitle: 'penggunaan lahan ampek_koto',
                interactive: true,
    title: 'penggunaan lahan ampek_koto<br />\
    <img src="styles/legend/penggunaanlahanampek_koto_1_0.png" /> danau<br />\
    <img src="styles/legend/penggunaanlahanampek_koto_1_1.png" /> empang<br />\
    <img src="styles/legend/penggunaanlahanampek_koto_1_2.png" /> hutan<br />\
    <img src="styles/legend/penggunaanlahanampek_koto_1_3.png" /> kebun<br />\
    <img src="styles/legend/penggunaanlahanampek_koto_1_4.png" /> permukiman<br />\
    <img src="styles/legend/penggunaanlahanampek_koto_1_5.png" /> sawah tadah hujan<br />\
    <img src="styles/legend/penggunaanlahanampek_koto_1_6.png" /> sungai<br />\
    <img src="styles/legend/penggunaanlahanampek_koto_1_7.png" /> tanah kosong<br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_penggunaanlahanampek_koto_1.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_penggunaanlahanampek_koto_1];
lyr_penggunaanlahanampek_koto_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'jenis ttp': 'jenis ttp', 'nilai cp': 'nilai cp', });
lyr_penggunaanlahanampek_koto_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'jenis ttp': 'TextEdit', 'nilai cp': 'TextEdit', });
lyr_penggunaanlahanampek_koto_1.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'jenis ttp': 'inline label - always visible', 'nilai cp': 'inline label - always visible', });
lyr_penggunaanlahanampek_koto_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});