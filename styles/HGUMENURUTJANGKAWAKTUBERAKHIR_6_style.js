var size = 0;
var placement = 'point';
function categories_HGUMENURUTJANGKAWAKTUBERAKHIR_6(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {case '< 5 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(214,223,132,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '10 s.d. 15 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(82,67,216,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '15 s.d. 20 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(107,239,83,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '20 s.d. 25 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(204,122,78,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '25 s.d. 30 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(13,148,221,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '30 s.d. 35 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(214,79,133,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '5 s.d. 10 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(221,114,240,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Lainnya':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(22,218,140,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_HGUMENURUTJANGKAWAKTUBERAKHIR_6 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("JANGKA_W");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if ("" !== null) {
        labelText = String("");
    }
    
    var style = categories_HGUMENURUTJANGKAWAKTUBERAKHIR_6(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
