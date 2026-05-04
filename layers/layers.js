ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:23836").setExtent([150965.142783, 615087.061165, 158716.194342, 618889.332182]);
var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_GembonganBatasDesa_2 = new ol.format.GeoJSON();
var features_GembonganBatasDesa_2 = format_GembonganBatasDesa_2.readFeatures(json_GembonganBatasDesa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_GembonganBatasDesa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GembonganBatasDesa_2.addFeatures(features_GembonganBatasDesa_2);
var lyr_GembonganBatasDesa_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GembonganBatasDesa_2, 
                style: style_GembonganBatasDesa_2,
                popuplayertitle: 'Gembongan Batas Desa',
                interactive: false,
                title: '<img src="styles/legend/GembonganBatasDesa_2.png" /> Gembongan Batas Desa'
            });
var format_GembonganBidang_3 = new ol.format.GeoJSON();
var features_GembonganBidang_3 = format_GembonganBidang_3.readFeatures(json_GembonganBidang_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_GembonganBidang_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GembonganBidang_3.addFeatures(features_GembonganBidang_3);
var lyr_GembonganBidang_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GembonganBidang_3, 
                style: style_GembonganBidang_3,
                popuplayertitle: 'Gembongan Bidang',
                interactive: true,
                title: '<img src="styles/legend/GembonganBidang_3.png" /> Gembongan Bidang'
            });

lyr_ESRISatellite_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_GembonganBatasDesa_2.setVisible(true);lyr_GembonganBidang_3.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_GoogleHybrid_1,lyr_GembonganBatasDesa_2,lyr_GembonganBidang_3];
lyr_GembonganBatasDesa_2.set('fieldAliases', {'FID_': 'FID_', 'Entity': 'Entity', 'Layer': 'Layer', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', });
lyr_GembonganBidang_3.set('fieldAliases', {'ID': 'ID', 'KODEWILAYA': 'KODEWILAYA', 'KECAMATAN': 'KECAMATAN', 'KELURAHAN': 'KELURAHAN', 'TIPEHAK': 'TIPEHAK', 'TIPEPRODUK': 'TIPEPRODUK', 'TAHUN': 'TAHUN', 'NIB': 'NIB', 'LUASTERTUL': 'LUASTERTUL', 'LUASPETA': 'LUASPETA', 'SUMBERGEOM': 'SUMBERGEOM', 'ALATUKUR': 'ALATUKUR', 'PENGGUNAAN': 'PENGGUNAAN', 'METODUKUR': 'METODUKUR', 'Nomor_Hak': 'Nomor_Hak', 'Surat_Ukur': 'Surat_Ukur', 'NIB_1': 'NIB_1', 'Luas': 'Luas', 'Produk': 'Produk', 'Luas_Peta': 'Luas_Peta', 'Validator_': 'Validator_', 'Validator1': 'Validator1', 'Blokir_Int': 'Blokir_Int', 'KW': 'KW', 'Pemilik_Pe': 'Pemilik_Pe', 'Pemilik_Ak': 'Pemilik_Ak', 'Tipe_Hak': 'Tipe_Hak', });
lyr_GembonganBatasDesa_2.set('fieldImages', {'FID_': 'TextEdit', 'Entity': 'TextEdit', 'Layer': 'TextEdit', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', });
lyr_GembonganBidang_3.set('fieldImages', {'ID': 'TextEdit', 'KODEWILAYA': 'TextEdit', 'KECAMATAN': 'TextEdit', 'KELURAHAN': 'TextEdit', 'TIPEHAK': 'TextEdit', 'TIPEPRODUK': 'TextEdit', 'TAHUN': 'TextEdit', 'NIB': 'TextEdit', 'LUASTERTUL': 'TextEdit', 'LUASPETA': 'TextEdit', 'SUMBERGEOM': 'TextEdit', 'ALATUKUR': 'TextEdit', 'PENGGUNAAN': 'TextEdit', 'METODUKUR': 'TextEdit', 'Nomor_Hak': 'TextEdit', 'Surat_Ukur': 'TextEdit', 'NIB_1': 'TextEdit', 'Luas': 'TextEdit', 'Produk': 'TextEdit', 'Luas_Peta': 'TextEdit', 'Validator_': 'TextEdit', 'Validator1': 'TextEdit', 'Blokir_Int': 'TextEdit', 'KW': 'TextEdit', 'Pemilik_Pe': 'TextEdit', 'Pemilik_Ak': 'TextEdit', 'Tipe_Hak': 'TextEdit', });
lyr_GembonganBatasDesa_2.set('fieldLabels', {'FID_': 'no label', 'Entity': 'no label', 'Layer': 'no label', 'Color': 'no label', 'Linetype': 'no label', 'Elevation': 'no label', 'LineWt': 'no label', 'RefName': 'no label', });
lyr_GembonganBidang_3.set('fieldLabels', {'ID': 'hidden field', 'KODEWILAYA': 'hidden field', 'KECAMATAN': 'inline label - visible with data', 'KELURAHAN': 'inline label - visible with data', 'TIPEHAK': 'inline label - visible with data', 'TIPEPRODUK': 'hidden field', 'TAHUN': 'hidden field', 'NIB': 'inline label - visible with data', 'LUASTERTUL': 'hidden field', 'LUASPETA': 'hidden field', 'SUMBERGEOM': 'hidden field', 'ALATUKUR': 'hidden field', 'PENGGUNAAN': 'hidden field', 'METODUKUR': 'hidden field', 'Nomor_Hak': 'inline label - visible with data', 'Surat_Ukur': 'inline label - visible with data', 'NIB_1': 'hidden field', 'Luas': 'inline label - visible with data', 'Produk': 'inline label - visible with data', 'Luas_Peta': 'hidden field', 'Validator_': 'hidden field', 'Validator1': 'hidden field', 'Blokir_Int': 'hidden field', 'KW': 'hidden field', 'Pemilik_Pe': 'inline label - visible with data', 'Pemilik_Ak': 'inline label - visible with data', 'Tipe_Hak': 'hidden field', });
lyr_GembonganBidang_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});