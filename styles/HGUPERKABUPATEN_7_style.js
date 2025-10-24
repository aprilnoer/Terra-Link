var size = 0;
var placement = 'point';
function categories_HGUPERKABUPATEN_7(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {case 'Batang Hari':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(218,29,30,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Bungo':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(232,75,106,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Kerinci':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(222,63,190,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Merangin':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(120,174,207,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Muaro Jambi':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(59,238,199,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Sarolangun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(160,89,211,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Tanjung Jabung Barat':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(228,138,79,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Tanjung Jabung Timur':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(153,227,104,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Tebo':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(86,88,209,0.77)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_HGUPERKABUPATEN_7 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("KAB");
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
    
    var style = categories_HGUPERKABUPATEN_7(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
