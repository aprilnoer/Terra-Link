var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_ESRISatellite_1 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_OSMStandard_2 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_3 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BATAS_KABUPATEN_PROV_JAMBI_4 = new ol.format.GeoJSON();
var features_BATAS_KABUPATEN_PROV_JAMBI_4 = format_BATAS_KABUPATEN_PROV_JAMBI_4.readFeatures(json_BATAS_KABUPATEN_PROV_JAMBI_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATAS_KABUPATEN_PROV_JAMBI_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATAS_KABUPATEN_PROV_JAMBI_4.addFeatures(features_BATAS_KABUPATEN_PROV_JAMBI_4);
var lyr_BATAS_KABUPATEN_PROV_JAMBI_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATAS_KABUPATEN_PROV_JAMBI_4, 
                style: style_BATAS_KABUPATEN_PROV_JAMBI_4,
                popuplayertitle: 'BATAS_KABUPATEN_PROV_JAMBI',
                interactive: true,
                title: '<img src="styles/legend/BATAS_KABUPATEN_PROV_JAMBI_4.png" /> BATAS_KABUPATEN_PROV_JAMBI'
            });
var format_Batas_Kec_Provinsi_Jambi_5 = new ol.format.GeoJSON();
var features_Batas_Kec_Provinsi_Jambi_5 = format_Batas_Kec_Provinsi_Jambi_5.readFeatures(json_Batas_Kec_Provinsi_Jambi_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batas_Kec_Provinsi_Jambi_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batas_Kec_Provinsi_Jambi_5.addFeatures(features_Batas_Kec_Provinsi_Jambi_5);
var lyr_Batas_Kec_Provinsi_Jambi_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batas_Kec_Provinsi_Jambi_5, 
                style: style_Batas_Kec_Provinsi_Jambi_5,
                popuplayertitle: 'Batas_Kec_Provinsi_Jambi',
                interactive: true,
                title: '<img src="styles/legend/Batas_Kec_Provinsi_Jambi_5.png" /> Batas_Kec_Provinsi_Jambi'
            });
var format_HGUMENURUTJANGKAWAKTUBERAKHIR_6 = new ol.format.GeoJSON();
var features_HGUMENURUTJANGKAWAKTUBERAKHIR_6 = format_HGUMENURUTJANGKAWAKTUBERAKHIR_6.readFeatures(json_HGUMENURUTJANGKAWAKTUBERAKHIR_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HGUMENURUTJANGKAWAKTUBERAKHIR_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HGUMENURUTJANGKAWAKTUBERAKHIR_6.addFeatures(features_HGUMENURUTJANGKAWAKTUBERAKHIR_6);
var lyr_HGUMENURUTJANGKAWAKTUBERAKHIR_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HGUMENURUTJANGKAWAKTUBERAKHIR_6, 
                style: style_HGUMENURUTJANGKAWAKTUBERAKHIR_6,
                popuplayertitle: 'HGU MENURUT JANGKA WAKTU BERAKHIR',
                interactive: true,
    title: 'HGU MENURUT JANGKA WAKTU BERAKHIR<br />\
    <img src="styles/legend/HGUMENURUTJANGKAWAKTUBERAKHIR_6_0.png" /> < 5 Tahun<br />\
    <img src="styles/legend/HGUMENURUTJANGKAWAKTUBERAKHIR_6_1.png" /> 10 s.d. 15 Tahun<br />\
    <img src="styles/legend/HGUMENURUTJANGKAWAKTUBERAKHIR_6_2.png" /> 15 s.d. 20 Tahun<br />\
    <img src="styles/legend/HGUMENURUTJANGKAWAKTUBERAKHIR_6_3.png" /> 20 s.d. 25 Tahun<br />\
    <img src="styles/legend/HGUMENURUTJANGKAWAKTUBERAKHIR_6_4.png" /> 25 s.d. 30 Tahun<br />\
    <img src="styles/legend/HGUMENURUTJANGKAWAKTUBERAKHIR_6_5.png" /> 30 s.d. 35 Tahun<br />\
    <img src="styles/legend/HGUMENURUTJANGKAWAKTUBERAKHIR_6_6.png" /> 5 s.d. 10 Tahun<br />\
    <img src="styles/legend/HGUMENURUTJANGKAWAKTUBERAKHIR_6_7.png" /> Lainnya<br />' });
var format_HGUPERKABUPATEN_7 = new ol.format.GeoJSON();
var features_HGUPERKABUPATEN_7 = format_HGUPERKABUPATEN_7.readFeatures(json_HGUPERKABUPATEN_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HGUPERKABUPATEN_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HGUPERKABUPATEN_7.addFeatures(features_HGUPERKABUPATEN_7);
var lyr_HGUPERKABUPATEN_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HGUPERKABUPATEN_7, 
                style: style_HGUPERKABUPATEN_7,
                popuplayertitle: 'HGU PER KABUPATEN',
                interactive: true,
    title: 'HGU PER KABUPATEN<br />\
    <img src="styles/legend/HGUPERKABUPATEN_7_0.png" /> Batang Hari<br />\
    <img src="styles/legend/HGUPERKABUPATEN_7_1.png" /> Bungo<br />\
    <img src="styles/legend/HGUPERKABUPATEN_7_2.png" /> Kerinci<br />\
    <img src="styles/legend/HGUPERKABUPATEN_7_3.png" /> Merangin<br />\
    <img src="styles/legend/HGUPERKABUPATEN_7_4.png" /> Muaro Jambi<br />\
    <img src="styles/legend/HGUPERKABUPATEN_7_5.png" /> Sarolangun<br />\
    <img src="styles/legend/HGUPERKABUPATEN_7_6.png" /> Tanjung Jabung Barat<br />\
    <img src="styles/legend/HGUPERKABUPATEN_7_7.png" /> Tanjung Jabung Timur<br />\
    <img src="styles/legend/HGUPERKABUPATEN_7_8.png" /> Tebo<br />' });

lyr_GoogleRoad_0.setVisible(true);lyr_ESRISatellite_1.setVisible(true);lyr_OSMStandard_2.setVisible(true);lyr_GoogleSatellite_3.setVisible(true);lyr_BATAS_KABUPATEN_PROV_JAMBI_4.setVisible(true);lyr_Batas_Kec_Provinsi_Jambi_5.setVisible(true);lyr_HGUMENURUTJANGKAWAKTUBERAKHIR_6.setVisible(true);lyr_HGUPERKABUPATEN_7.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_ESRISatellite_1,lyr_OSMStandard_2,lyr_GoogleSatellite_3,lyr_BATAS_KABUPATEN_PROV_JAMBI_4,lyr_Batas_Kec_Provinsi_Jambi_5,lyr_HGUMENURUTJANGKAWAKTUBERAKHIR_6,lyr_HGUPERKABUPATEN_7];
lyr_BATAS_KABUPATEN_PROV_JAMBI_4.set('fieldAliases', {'KABUPATEN': 'KABUPATEN', 'PROVINSI': 'PROVINSI', });
lyr_Batas_Kec_Provinsi_Jambi_5.set('fieldAliases', {'KECAMATAN': 'KECAMATAN', 'KOTA_KAB': 'KOTA_KAB', 'PROVINSI': 'PROVINSI', });
lyr_HGUMENURUTJANGKAWAKTUBERAKHIR_6.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'PROVINSI': 'PROVINSI', 'ALAMAT': 'ALAMAT', 'JNS_HAK': 'JNS_HAK', 'NO_SK': 'NO_SK', 'NO_SU': 'NO_SU', 'KAB': 'KAB', 'KEC': 'KEC', 'DESA_KEL': 'DESA_KEL', 'LUAS_HA': 'LUAS_HA', 'SK_PEMBAH': 'SK_PEMBAH', 'PERUNTUKAN': 'PERUNTUKAN', 'IUP': 'IUP', 'IL': 'IL', 'TGL_SK_1': 'TGL_SK_1', 'TGL_SU': 'TGL_SU', 'TGL_AKHR': 'TGL_AKHR', 'TGL_HAK': 'TGL_HAK', 'TGL_SK': 'TGL_SK', 'NO_HAK': 'NO_HAK', 'KSSN_RTRW': 'KSSN_RTRW', 'NIB': 'NIB', 'KET': 'KET', 'PMG_HAK': 'PMG_HAK', 'JANGKA_W': 'JANGKA_W', 'LUAS': 'LUAS', });
lyr_HGUPERKABUPATEN_7.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'PROVINSI': 'PROVINSI', 'ALAMAT': 'ALAMAT', 'JNS_HAK': 'JNS_HAK', 'NO_SK': 'NO_SK', 'NO_SU': 'NO_SU', 'KAB': 'KAB', 'KEC': 'KEC', 'DESA_KEL': 'DESA_KEL', 'LUAS_HA': 'LUAS_HA', 'SK_PEMBAH': 'SK_PEMBAH', 'PERUNTUKAN': 'PERUNTUKAN', 'IUP': 'IUP', 'IL': 'IL', 'TGL_SK_1': 'TGL_SK_1', 'TGL_SU': 'TGL_SU', 'TGL_AKHR': 'TGL_AKHR', 'TGL_HAK': 'TGL_HAK', 'TGL_SK': 'TGL_SK', 'NO_HAK': 'NO_HAK', 'KSSN_RTRW': 'KSSN_RTRW', 'NIB': 'NIB', 'KET': 'KET', 'PMG_HAK': 'PMG_HAK', 'JANGKA_W': 'JANGKA_W', 'LUAS': 'LUAS', });
lyr_BATAS_KABUPATEN_PROV_JAMBI_4.set('fieldImages', {'KABUPATEN': 'TextEdit', 'PROVINSI': 'TextEdit', });
lyr_Batas_Kec_Provinsi_Jambi_5.set('fieldImages', {'KECAMATAN': 'TextEdit', 'KOTA_KAB': 'TextEdit', 'PROVINSI': 'TextEdit', });
lyr_HGUMENURUTJANGKAWAKTUBERAKHIR_6.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'PROVINSI': 'TextEdit', 'ALAMAT': 'TextEdit', 'JNS_HAK': 'TextEdit', 'NO_SK': 'TextEdit', 'NO_SU': 'TextEdit', 'KAB': 'TextEdit', 'KEC': 'TextEdit', 'DESA_KEL': 'TextEdit', 'LUAS_HA': 'TextEdit', 'SK_PEMBAH': 'TextEdit', 'PERUNTUKAN': 'TextEdit', 'IUP': 'TextEdit', 'IL': 'TextEdit', 'TGL_SK_1': 'DateTime', 'TGL_SU': 'DateTime', 'TGL_AKHR': 'DateTime', 'TGL_HAK': 'DateTime', 'TGL_SK': 'DateTime', 'NO_HAK': 'TextEdit', 'KSSN_RTRW': 'TextEdit', 'NIB': 'TextEdit', 'KET': 'TextEdit', 'PMG_HAK': 'TextEdit', 'JANGKA_W': 'TextEdit', 'LUAS': 'TextEdit', });
lyr_HGUPERKABUPATEN_7.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'PROVINSI': 'TextEdit', 'ALAMAT': 'TextEdit', 'JNS_HAK': 'TextEdit', 'NO_SK': 'TextEdit', 'NO_SU': 'TextEdit', 'KAB': 'TextEdit', 'KEC': 'TextEdit', 'DESA_KEL': 'TextEdit', 'LUAS_HA': 'TextEdit', 'SK_PEMBAH': 'TextEdit', 'PERUNTUKAN': 'TextEdit', 'IUP': 'TextEdit', 'IL': 'TextEdit', 'TGL_SK_1': 'DateTime', 'TGL_SU': 'DateTime', 'TGL_AKHR': 'DateTime', 'TGL_HAK': 'DateTime', 'TGL_SK': 'DateTime', 'NO_HAK': 'TextEdit', 'KSSN_RTRW': 'TextEdit', 'NIB': 'TextEdit', 'KET': 'TextEdit', 'PMG_HAK': 'TextEdit', 'JANGKA_W': 'TextEdit', 'LUAS': 'TextEdit', });
lyr_BATAS_KABUPATEN_PROV_JAMBI_4.set('fieldLabels', {'KABUPATEN': 'no label', 'PROVINSI': 'no label', });
lyr_Batas_Kec_Provinsi_Jambi_5.set('fieldLabels', {'KECAMATAN': 'header label - visible with data', 'KOTA_KAB': 'header label - visible with data', 'PROVINSI': 'header label - visible with data', });
lyr_HGUMENURUTJANGKAWAKTUBERAKHIR_6.set('fieldLabels', {'OBJECTID_1': 'no label', 'PROVINSI': 'header label - visible with data', 'ALAMAT': 'header label - visible with data', 'JNS_HAK': 'header label - visible with data', 'NO_SK': 'header label - visible with data', 'NO_SU': 'header label - visible with data', 'KAB': 'header label - visible with data', 'KEC': 'header label - visible with data', 'DESA_KEL': 'header label - visible with data', 'LUAS_HA': 'header label - visible with data', 'SK_PEMBAH': 'header label - visible with data', 'PERUNTUKAN': 'header label - visible with data', 'IUP': 'header label - visible with data', 'IL': 'header label - visible with data', 'TGL_SK_1': 'header label - visible with data', 'TGL_SU': 'header label - visible with data', 'TGL_AKHR': 'header label - visible with data', 'TGL_HAK': 'header label - visible with data', 'TGL_SK': 'header label - visible with data', 'NO_HAK': 'header label - visible with data', 'KSSN_RTRW': 'header label - visible with data', 'NIB': 'header label - visible with data', 'KET': 'header label - visible with data', 'PMG_HAK': 'header label - visible with data', 'JANGKA_W': 'header label - visible with data', 'LUAS': 'no label', });
lyr_HGUPERKABUPATEN_7.set('fieldLabels', {'OBJECTID_1': 'no label', 'PROVINSI': 'header label - visible with data', 'ALAMAT': 'header label - visible with data', 'JNS_HAK': 'header label - visible with data', 'NO_SK': 'header label - visible with data', 'NO_SU': 'header label - visible with data', 'KAB': 'header label - visible with data', 'KEC': 'header label - visible with data', 'DESA_KEL': 'header label - visible with data', 'LUAS_HA': 'header label - visible with data', 'SK_PEMBAH': 'header label - visible with data', 'PERUNTUKAN': 'header label - visible with data', 'IUP': 'header label - visible with data', 'IL': 'header label - visible with data', 'TGL_SK_1': 'header label - visible with data', 'TGL_SU': 'header label - visible with data', 'TGL_AKHR': 'header label - visible with data', 'TGL_HAK': 'header label - visible with data', 'TGL_SK': 'header label - visible with data', 'NO_HAK': 'header label - visible with data', 'KSSN_RTRW': 'header label - visible with data', 'NIB': 'header label - visible with data', 'KET': 'header label - visible with data', 'PMG_HAK': 'header label - visible with data', 'JANGKA_W': 'header label - visible with data', 'LUAS': 'no label', });
lyr_HGUPERKABUPATEN_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});