var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_whc0011_1 = new ol.format.GeoJSON();
var features_whc0011_1 = format_whc0011_1.readFeatures(json_whc0011_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_whc0011_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_whc0011_1.addFeatures(features_whc0011_1);
var lyr_whc0011_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_whc0011_1, 
                style: style_whc0011_1,
                popuplayertitle: 'whc001 (1)',
                interactive: true,
                title: '<img src="styles/legend/whc0011_1.png" /> whc001 (1)'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_whc0011_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_whc0011_1];
lyr_whc0011_1.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'name_en': 'name_en', 'name_fr': 'name_fr', 'name_es': 'name_es', 'name_ru': 'name_ru', 'name_ar': 'name_ar', 'name_zh': 'name_zh', 'short_description_en': 'short_description_en', 'short_description_fr': 'short_description_fr', 'short_description_es': 'short_description_es', 'short_description_ru': 'short_description_ru', 'short_description_ar': 'short_description_ar', 'short_description_zh': 'short_description_zh', 'description_en': 'description_en', 'justification_en': 'justification_en', 'date_inscribed': 'date_inscribed', 'secondary_dates': 'secondary_dates', 'danger': 'danger', 'date_end': 'date_end', 'danger_list': 'danger_list', 'area_hectares': 'area_hectares', 'cultural_criteria': 'cultural_criteria', 'natural_criteria': 'natural_criteria', 'criteria_txt': 'criteria_txt', 'category': 'category', 'category_id': 'category_id', 'states_names': 'states_names', 'iso_codes': 'iso_codes', 'region': 'region', 'region_code': 'region_code', 'transboundary': 'transboundary', 'main_image_url': 'main_image_url', 'images_urls': 'images_urls', 'uuid': 'uuid', 'id_no': 'id_no', 'components_list': 'components_list', 'components_count': 'components_count', });
lyr_whc0011_1.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'name_en': '', 'name_fr': '', 'name_es': '', 'name_ru': '', 'name_ar': '', 'name_zh': '', 'short_description_en': '', 'short_description_fr': '', 'short_description_es': '', 'short_description_ru': '', 'short_description_ar': '', 'short_description_zh': '', 'description_en': '', 'justification_en': '', 'date_inscribed': '', 'secondary_dates': '', 'danger': '', 'date_end': '', 'danger_list': '', 'area_hectares': '', 'cultural_criteria': '', 'natural_criteria': '', 'criteria_txt': '', 'category': '', 'category_id': '', 'states_names': '', 'iso_codes': '', 'region': '', 'region_code': '', 'transboundary': '', 'main_image_url': '', 'images_urls': '', 'uuid': '', 'id_no': '', 'components_list': '', 'components_count': '', });
lyr_whc0011_1.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'name_en': 'no label', 'name_fr': 'no label', 'name_es': 'no label', 'name_ru': 'no label', 'name_ar': 'no label', 'name_zh': 'no label', 'short_description_en': 'no label', 'short_description_fr': 'no label', 'short_description_es': 'no label', 'short_description_ru': 'no label', 'short_description_ar': 'no label', 'short_description_zh': 'no label', 'description_en': 'no label', 'justification_en': 'no label', 'date_inscribed': 'no label', 'secondary_dates': 'no label', 'danger': 'no label', 'date_end': 'no label', 'danger_list': 'no label', 'area_hectares': 'no label', 'cultural_criteria': 'no label', 'natural_criteria': 'no label', 'criteria_txt': 'no label', 'category': 'no label', 'category_id': 'no label', 'states_names': 'no label', 'iso_codes': 'no label', 'region': 'no label', 'region_code': 'no label', 'transboundary': 'no label', 'main_image_url': 'no label', 'images_urls': 'no label', 'uuid': 'no label', 'id_no': 'no label', 'components_list': 'no label', 'components_count': 'no label', });
lyr_whc0011_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});