var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Final_1 = new ol.format.GeoJSON();
var features_Final_1 = format_Final_1.readFeatures(json_Final_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Final_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Final_1.addFeatures(features_Final_1);
var lyr_Final_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Final_1, 
                style: style_Final_1,
                popuplayertitle: 'Final',
                interactive: true,
    title: 'Final<br />\
    <img src="styles/legend/Final_1_0.png" /> 0<br />\
    <img src="styles/legend/Final_1_1.png" /> 1<br />\
    <img src="styles/legend/Final_1_2.png" /> 2<br />\
    <img src="styles/legend/Final_1_3.png" /> 3<br />\
    <img src="styles/legend/Final_1_4.png" /> 4<br />\
    <img src="styles/legend/Final_1_5.png" /> <br />' });

lyr_GoogleRoad_0.setVisible(true);lyr_Final_1.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_Final_1];
lyr_Final_1.set('fieldAliases', {'fid': 'fid', 'Kemiringan': 'Kemiringan', 'Skor_Kemiringan Lahan': 'Skor_Kemiringan Lahan', 'OBJECTID': 'OBJECTID', 'FID_lereng': 'FID_lereng', 'FID_lere_1': 'FID_lere_1', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'LRG_': 'LRG_', 'LRG_ID': 'LRG_ID', 'HECTARES': 'HECTARES', 'FID_Dasar': 'FID_Dasar', 'ID': 'ID', 'Wil_DAS': 'Wil_DAS', 'Morfologi': 'Morfologi', 'FID_Lere_2': 'FID_Lere_2', 'FID_lere_3': 'FID_lere_3', 'AREA_1': 'AREA_1', 'PERIMETER_': 'PERIMETER_', 'LRG1': 'LRG1', 'LRG_ID_1': 'LRG_ID_1', 'LERENG_1': 'LERENG_1', 'HECTARES_1': 'HECTARES_1', 'FID_Dasar_': 'FID_Dasar_', 'ID_1': 'ID_1', 'Wil_DAS_1': 'Wil_DAS_1', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Skor_Morfologi': 'Skor_Morfologi', 'Total_Skor': 'Total_Skor', });
lyr_Final_1.set('fieldImages', {'fid': 'TextEdit', 'Kemiringan': 'TextEdit', 'Skor_Kemiringan Lahan': 'Range', 'OBJECTID': 'TextEdit', 'FID_lereng': 'TextEdit', 'FID_lere_1': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'LRG_': 'TextEdit', 'LRG_ID': 'TextEdit', 'HECTARES': 'TextEdit', 'FID_Dasar': 'TextEdit', 'ID': 'TextEdit', 'Wil_DAS': 'TextEdit', 'Morfologi': 'TextEdit', 'FID_Lere_2': 'TextEdit', 'FID_lere_3': 'TextEdit', 'AREA_1': 'TextEdit', 'PERIMETER_': 'TextEdit', 'LRG1': 'TextEdit', 'LRG_ID_1': 'TextEdit', 'LERENG_1': 'TextEdit', 'HECTARES_1': 'TextEdit', 'FID_Dasar_': 'TextEdit', 'ID_1': 'TextEdit', 'Wil_DAS_1': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Skor_Morfologi': 'Range', 'Total_Skor': 'Range', });
lyr_Final_1.set('fieldLabels', {'fid': 'no label', 'Kemiringan': 'no label', 'Skor_Kemiringan Lahan': 'no label', 'OBJECTID': 'no label', 'FID_lereng': 'no label', 'FID_lere_1': 'no label', 'AREA': 'no label', 'PERIMETER': 'no label', 'LRG_': 'no label', 'LRG_ID': 'no label', 'HECTARES': 'no label', 'FID_Dasar': 'no label', 'ID': 'no label', 'Wil_DAS': 'no label', 'Morfologi': 'no label', 'FID_Lere_2': 'no label', 'FID_lere_3': 'no label', 'AREA_1': 'no label', 'PERIMETER_': 'no label', 'LRG1': 'no label', 'LRG_ID_1': 'no label', 'LERENG_1': 'no label', 'HECTARES_1': 'no label', 'FID_Dasar_': 'no label', 'ID_1': 'no label', 'Wil_DAS_1': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Skor_Morfologi': 'no label', 'Total_Skor': 'no label', });
lyr_Final_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});