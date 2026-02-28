ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32613").setExtent([342713.984318, 3491829.948104, 388352.028847, 3522385.473104]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_juareznivelbienestar2020_1 = new ol.format.GeoJSON();
var features_juareznivelbienestar2020_1 = format_juareznivelbienestar2020_1.readFeatures(json_juareznivelbienestar2020_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32613'});
var jsonSource_juareznivelbienestar2020_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_juareznivelbienestar2020_1.addFeatures(features_juareznivelbienestar2020_1);
var lyr_juareznivelbienestar2020_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_juareznivelbienestar2020_1, 
                style: style_juareznivelbienestar2020_1,
                popuplayertitle: 'juarez — nivel bienestar 2020',
                interactive: true,
    title: 'juarez — nivel bienestar 2020<br />\
    <img src="styles/legend/juareznivelbienestar2020_1_0.png" /> ALTO<br />\
    <img src="styles/legend/juareznivelbienestar2020_1_1.png" /> BAJO<br />\
    <img src="styles/legend/juareznivelbienestar2020_1_2.png" /> MEDIO<br />\
    <img src="styles/legend/juareznivelbienestar2020_1_3.png" /> MUY ALTO<br />\
    <img src="styles/legend/juareznivelbienestar2020_1_4.png" /> MUY BAJO<br />\
    <img src="styles/legend/juareznivelbienestar2020_1_5.png" /> SIN DATO<br />\
    <img src="styles/legend/juareznivelbienestar2020_1_6.png" /> <br />' });
var format_juarezlineas_transporte_publico_2 = new ol.format.GeoJSON();
var features_juarezlineas_transporte_publico_2 = format_juarezlineas_transporte_publico_2.readFeatures(json_juarezlineas_transporte_publico_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32613'});
var jsonSource_juarezlineas_transporte_publico_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_juarezlineas_transporte_publico_2.addFeatures(features_juarezlineas_transporte_publico_2);
var lyr_juarezlineas_transporte_publico_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_juarezlineas_transporte_publico_2, 
                style: style_juarezlineas_transporte_publico_2,
                popuplayertitle: 'juarez — lineas_transporte_publico',
                interactive: true,
                title: '<img src="styles/legend/juarezlineas_transporte_publico_2.png" /> juarez — lineas_transporte_publico'
            });
var format_Incidentesviales2019_3 = new ol.format.GeoJSON();
var features_Incidentesviales2019_3 = format_Incidentesviales2019_3.readFeatures(json_Incidentesviales2019_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32613'});
var jsonSource_Incidentesviales2019_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Incidentesviales2019_3.addFeatures(features_Incidentesviales2019_3);
var lyr_Incidentesviales2019_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Incidentesviales2019_3, 
                style: style_Incidentesviales2019_3,
                popuplayertitle: 'Incidentes viales 2019',
                interactive: true,
    title: 'Incidentes viales 2019<br />\
    <img src="styles/legend/Incidentesviales2019_3_0.png" /> 1 - 2<br />\
    <img src="styles/legend/Incidentesviales2019_3_1.png" /> 2 - 6<br />\
    <img src="styles/legend/Incidentesviales2019_3_2.png" /> 6 - 13<br />\
    <img src="styles/legend/Incidentesviales2019_3_3.png" /> 13 - 25<br />\
    <img src="styles/legend/Incidentesviales2019_3_4.png" /> 25 - 49<br />' });
var group_insumos = new ol.layer.Group({
                                layers: [lyr_juareznivelbienestar2020_1,lyr_juarezlineas_transporte_publico_2,lyr_Incidentesviales2019_3,],
                                fold: 'open',
                                title: 'insumos'});

lyr_GoogleSatellite_0.setVisible(true);lyr_juareznivelbienestar2020_1.setVisible(true);lyr_juarezlineas_transporte_publico_2.setVisible(true);lyr_Incidentesviales2019_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,group_insumos];
lyr_juareznivelbienestar2020_1.set('fieldAliases', {'fid': 'fid', 'CveGeo': 'CveGeo', 'AGEB': 'AGEB', 'NB_2010': 'NB_2010', 'POB_2010': 'POB_2010', 'PobTot2020': 'PobTot2020', 'NB_2020': 'Niveles de Bienestar 2020', 'VARIANCE1': 'VARIANCE1', 'RFINAL': 'RFINAL', 'Shape_STAr': 'Shape_STAr', 'Shape_STLe': 'Shape_STLe', 'NB_reclass': 'NB_reclass', 'NB_Reclass_ProyMod1': 'NB_Reclass_ProyMod1', });
lyr_juarezlineas_transporte_publico_2.set('fieldAliases', {'fid': 'fid', 'R_NOMBRE': 'Nombre de la Linea', 'ID': 'ID', 'Disolve': 'Disolve', });
lyr_Incidentesviales2019_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'PUNTOS_ID': 'PUNTOS_ID', 'NOMBRE1': 'NOMBRE1', 'NOMBRE2': 'NOMBRE2', 'DicSegPub': 'DicSegPub', 'SECTOR': 'SECTOR', 'ACCI2024': 'Cantidad de afectados', });
lyr_juareznivelbienestar2020_1.set('fieldImages', {'fid': 'TextEdit', 'CveGeo': 'TextEdit', 'AGEB': 'TextEdit', 'NB_2010': 'TextEdit', 'POB_2010': 'TextEdit', 'PobTot2020': 'TextEdit', 'NB_2020': 'TextEdit', 'VARIANCE1': 'TextEdit', 'RFINAL': 'TextEdit', 'Shape_STAr': 'TextEdit', 'Shape_STLe': 'TextEdit', 'NB_reclass': 'Range', 'NB_Reclass_ProyMod1': 'Range', });
lyr_juarezlineas_transporte_publico_2.set('fieldImages', {'fid': 'TextEdit', 'R_NOMBRE': 'TextEdit', 'ID': 'Range', 'Disolve': 'Range', });
lyr_Incidentesviales2019_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'PUNTOS_ID': 'TextEdit', 'NOMBRE1': 'TextEdit', 'NOMBRE2': 'TextEdit', 'DicSegPub': 'TextEdit', 'SECTOR': 'TextEdit', 'ACCI2024': 'TextEdit', });
lyr_juareznivelbienestar2020_1.set('fieldLabels', {'fid': 'hidden field', 'CveGeo': 'hidden field', 'AGEB': 'header label - visible with data', 'NB_2010': 'hidden field', 'POB_2010': 'hidden field', 'PobTot2020': 'header label - visible with data', 'NB_2020': 'header label - visible with data', 'VARIANCE1': 'hidden field', 'RFINAL': 'hidden field', 'Shape_STAr': 'hidden field', 'Shape_STLe': 'hidden field', 'NB_reclass': 'hidden field', 'NB_Reclass_ProyMod1': 'hidden field', });
lyr_juarezlineas_transporte_publico_2.set('fieldLabels', {'fid': 'hidden field', 'R_NOMBRE': 'inline label - visible with data', 'ID': 'hidden field', 'Disolve': 'hidden field', });
lyr_Incidentesviales2019_3.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'PUNTOS_ID': 'hidden field', 'NOMBRE1': 'hidden field', 'NOMBRE2': 'hidden field', 'DicSegPub': 'hidden field', 'SECTOR': 'hidden field', 'ACCI2024': 'header label - visible with data', });
lyr_Incidentesviales2019_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});