var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Fields_1 = new ol.format.GeoJSON();
var features_Fields_1 = format_Fields_1.readFeatures(json_Fields_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fields_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fields_1.addFeatures(features_Fields_1);
var lyr_Fields_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fields_1, 
                style: style_Fields_1,
                popuplayertitle: 'Fields',
                interactive: true,
                title: '<img src="styles/legend/Fields_1.png" /> Fields'
            });
var format_Centroids_2 = new ol.format.GeoJSON();
var features_Centroids_2 = format_Centroids_2.readFeatures(json_Centroids_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Centroids_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Centroids_2.addFeatures(features_Centroids_2);
var lyr_Centroids_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Centroids_2, 
                style: style_Centroids_2,
                popuplayertitle: 'Centroids',
                interactive: true,
                title: '<img src="styles/legend/Centroids_2.png" /> Centroids'
            });
var group_Campos_Circulos = new ol.layer.Group({
                                layers: [lyr_Fields_1,lyr_Centroids_2,],
                                fold: 'open',
                                title: 'Campos_Circulos'});
var group_AdministrativeDivisionsUK = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Administrative Divisions UK'});
var group_HistoricalPoints = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Historical Points'});
var group_AdamsGrave = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Adams Grave'});
var group_AlfredTower = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Alfred Tower'});
var group_AveburyHenge = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Avebury Henge'});
var group_BadburyRings = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Badbury Rings'});
var group_BuryHill = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Bury Hill'});
var group_CastleHill = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Castle Hill'});
var group_CatherinesHill = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Catherines Hill'});
var group_CissburyRing = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Cissbury Ring'});
var group_CerneGiant = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Cerne Giant'});
var group_CleyHill = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Cley Hill'});
var group_CodfordCircle = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Codford Circle'});
var group_DaneburyRing = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Danebury Ring'});
var group_DevilsDen = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Devils Den'});
var group_DundonBeacon = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Dundon Beacon'});
var group_KnapHill = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Knap Hill'});
var group_MaidenCastle = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Maiden Castle'});
var group_MartinsellHill = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Martinsell Hill'});
var group_OldSarum = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Old Sarum'});
var group_RollrightStones = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Rollright Stones'});
var group_RoundWayDown = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'RoundWay Down'});
var group_RyburyCamp = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Rybury Camp'});
var group_Stonehenge = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Stonehenge'});
var group_SilburyHill = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Silbury Hill'});
var group_TheSanctuary = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'The Sanctuary'});
var group_WaylandsSmithy = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Waylands Smithy'});
var group_WhiteSheetHill = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'White Sheet Hill'});
var group_WindmillHill = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Windmill Hill'});
var group_YarnburyCamp = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Yarnbury Camp'});
var group_Grid_Reference = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Grid_Reference'});
var group_1994042501 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940425 (01)'});
var group_1994050102 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940501 (02)'});
var group_1994050703 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940507 (03)'});
var group_1994063004 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940630 (04)'});
var group_1994070505 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940705 (05)'});
var group_1994071306 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940713 (06)'});
var group_1994071407 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940714 (07)'});
var group_19940715_108 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940715_1 (08)'});
var group_19940715_209 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940715_2 (09)'});
var group_19940715_310 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940715_3 (10)'});
var group_1994071911 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940719 (11)'});
var group_1994072212 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940722 (12)'});
var group_1994072313 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940723 (13)'});
var group_19940724_114 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940724_1 (14)'});
var group_19940724_215 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940724_2 (15)'});
var group_19940726_116 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940726_1 (16)'});
var group_19940726_217 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940726_2 (17)'});
var group_19940727_118 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940727_1 (18)'});
var group_19940727_219 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940727_2 (19)'});
var group_19940728_120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940728_1 (20)'});
var group_19940728_221 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940728_2 (21)'});
var group_19940729_122 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940729_1 (22)'});
var group_19940729_223 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940729_2 (23)'});
var group_19940729_324 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940729_3 (24)'});
var group_1994073025 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940730 (25)'});
var group_1994080426 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940804 (26)'});
var group_1994080727 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940807 (27)'});
var group_1994081028 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19940810 (28)'});
var group_1995050801 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '19950508 (01)'});
var group_19950511_102 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950511_1 (02)'});
var group_19950511_203 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950511_2 (03)'});
var group_1995052904 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950529 (04)'});
var group_1995060605 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950606 (05)'});
var group_1995061106 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950611 (06)'});
var group_1995061207 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950612 (07)'});
var group_1995061608 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950616 (08)'});
var group_1995061809 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950618 (09)'});
var group_19950620_110 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950620_1 (10)'});
var group_19950620_211 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950620_2 (11)'});
var group_1995062612 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950626 (12)'});
var group_1995070213 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950702 (13)'});
var group_1995070414 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950704 (14)'});
var group_1995070515 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950705 (15)'});
var group_1995070616 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950706 (16)'});
var group_1995070717 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950707 (17)'});
var group_1995071518 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950715 (18)'});
var group_1995071719 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950717 (19)'});
var group_19950721_120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950721_1 (20)'});
var group_19950721_221 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950721_2 (21)'});
var group_19950721_322 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950721_3 (22)'});
var group_1995072223 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950722 (23)'});
var group_1995072324 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950723 (24)'});
var group_19950725_125 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950725_1 (25)'});
var group_19950725_226 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950725_2 (26)'});
var group_1995072627 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19950726 (27)'});
var group_1996051101 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960511 (01)'});
var group_1996051502 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960515 (02)'});
var group_19960601_103 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960601_1 (03)'});
var group_19960601_204 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960601_2 (04)'});
var group_19960602_105 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960602_1 (05)'});
var group_19960602_206 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960602_2 (06)'});
var group_1996060407 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960604 (07)'});
var group_1996061108 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960611 (08)'});
var group_19960617_109 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960617_1 (09)'});
var group_19960617_210 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960617_2 (10)'});
var group_1996061811 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960618 (11)'});
var group_19960707_112 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960707_1 (12)'});
var group_19960707_213 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960707_2 (13)'});
var group_19960713_114 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960713_1 (14)'});
var group_19960713_215 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960713_2 (15)'});
var group_19960720_116 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960720_1 (16)'});
var group_19960720_217 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960720_2 (17)'});
var group_19960720_318 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960720_3 (18)'});
var group_1996072619 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960726 (19)'});
var group_19960729_120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960729_1 (20)'});
var group_19960729_221 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960729_2 (21)'});
var group_1996080122 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960801 (22)'});
var group_19960802_123 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960802_1 (23)'});
var group_19960802_224 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960802_2 (24)'});
var group_1996080625 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960806 (25)'});
var group_1996081126 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19960811 (26)'});
var group_1997041901 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970419 (01)'});
var group_1997050402 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970504 (02)'});
var group_1997060103 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970601 (03)'});
var group_1997060904 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970609 (04)'});
var group_1997061105 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970611 (05)'});
var group_1997061406 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970614 (06)'});
var group_1997061807 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970618 (07)'});
var group_1997061908 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970619 (08)'});
var group_1997062109 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970621 (09)'});
var group_1997063010 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970630 (10)'});
var group_1997070411 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970704 (11)'});
var group_1997070612 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970706 (12)'});
var group_1997071113 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970711 (13)'});
var group_19970712_114 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970712_1 (14)'});
var group_19970712_215 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970712_2 (15)'});
var group_19970714_116 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970714_1 (16)'});
var group_19970714_217 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970714_2 (17)'});
var group_19970723_118 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970723_1 (18)'});
var group_19970723_219 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970723_2 (19)'});
var group_19970730_120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970730_1 (20)'});
var group_19970730_221 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970730_2 (21)'});
var group_19970731_122 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970731_1 (22)'});
var group_19970731_223 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970731_2 (23)'});
var group_19970801_124 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970801_1 (24)'});
var group_19970801_225 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970801_2 (25)'});
var group_1997080426 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970804 (26)'});
var group_1997080527 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970805 (27)'});
var group_19970808_128 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970808_1 (28)'});
var group_19970808_229 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970808_2 (29)'});
var group_1997081830 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970818 (30)'});
var group_1997081931 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19970819 (31)'});
var group_1998041801 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980418 (01)'});
var group_1998042002 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980420 (02)'});
var group_19980504_103 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980504_1 (03)'});
var group_19980504_204 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980504_2 (04)'});
var group_19980505_105 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980505_1 (05)'});
var group_19980505_206 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980505_2 (06)'});
var group_1998051007 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980510 (07)'});
var group_1998051908 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980519 (08)'});
var group_1998052309 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980523 (09)'});
var group_19980525_110 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980525_1 (10)'});
var group_19980525_211 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980525_2 (11)'});
var group_1998053112 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980531 (12)'});
var group_1998060313 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980603 (13)'});
var group_19980608_114 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980608_1 (14)'});
var group_19980608_215 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980608_2 (15)'});
var group_19980616_116 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980616_1 (16)'});
var group_19980616_217 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980616_2 (17)'});
var group_19980619_118 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980619_1 (18)'});
var group_19980619_219 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980619_2 (19)'});
var group_19980620_120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980620_1 (20)'});
var group_19980620_221 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980620_2 (21)'});
var group_19980622_122 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980622_1 (22)'});
var group_19980622_223 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980622_2 (23)'});
var group_19980622_324 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980622_3 (24)'});
var group_1998062325 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980623 (25)'});
var group_1998070126 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980701 (26)'});
var group_19980703_127 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980703_1 (27)'});
var group_19980703_228 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980703_2 (28)'});
var group_19980708_129 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980708_1 (29)'});
var group_19980708_230 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980708_2 (30)'});
var group_19980708_331 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980708_3 (31)'});
var group_19980709_132 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980709_1 (32)'});
var group_19980709_233 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980709_2 (33)'});
var group_19980710_134 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980710_1 (34)'});
var group_19980710_235 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980710_2 (35)'});
var group_19980710_336 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980710_3 (36)'});
var group_1998072137 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980721 (37)'});
var group_1998072238 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980722 (38)'});
var group_19980725_139 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980725_1 (39)'});
var group_19980725_240 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980725_2 (40)'});
var group_1998073141 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980731 (41)'});
var group_19980802_142 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980802_1 (42)'});
var group_19980802_243 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980802_2 (43)'});
var group_19980802_344 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980802_3 (44)'});
var group_19980802_445 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980802_4 (45)'});
var group_1998080646 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980806 (46)'});
var group_1998080847 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980808 (47)'});
var group_1998080948 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980809 (48)'});
var group_1998081049 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980810 (49)'});
var group_1998081750 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980817 (50)'});
var group_1998081951 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980819 (51)'});
var group_1998082352 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19980823 (52)'});
var group_1999040301 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990403 (01)'});
var group_19990415_102 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '19990415_1 (02)'});
var group_19990415_203 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990415_2 (03)'});
var group_1999043004 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990430 (04)'});
var group_1999050105 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990501 (05)'});
var group_19990502_106 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990502_1 (06)'});
var group_19990502_207 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990502_2 (07)'});
var group_1999053008 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990530 (08)'});
var group_19990531_109 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990531_1 (09)'});
var group_19990531_210 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990531_2 (10)'});
var group_19990612_111 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990612_1 (11)'});
var group_19990612_212 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990612_2 (12)'});
var group_19990612_313 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990612_3 (13)'});
var group_1999061614 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990616 (14)'});
var group_1999061915 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990619 (15)'});
var group_19990620_116 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990620_1 (16)'});
var group_19990620_217 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990620_2 (17)'});
var group_19990623_118 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990623_1 (18)'});
var group_19990623_219 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990623_2 (19)'});
var group_19990623_320 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990623_3 (20)'});
var group_19990623_421 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990623_4 (21)'});
var group_1999062522 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990625 (22)'});
var group_1999062623 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990626 (23)'});
var group_1999070424 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990704 (24)'});
var group_1999071025 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990710 (25)'});
var group_19990716_126 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990716_1 (26)'});
var group_19990716_227 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990716_2 (27)'});
var group_1999071828 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990718 (28)'});
var group_1999071929 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990719 (29)'});
var group_1999072030 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990720 (30)'});
var group_1999072131 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990721 (31)'});
var group_1999072332 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990723 (32)'});
var group_1999072433 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990724 (33)'});
var group_1999072834 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990728 (34)'});
var group_1999073135 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990731 (35)'});
var group_1999080436 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990804 (36)'});
var group_1999080537 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '19990805 (37)'});
var group_2000042601 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000426 (01)'});
var group_2000051302 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000513 (02)'});
var group_2000061103 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000611 (03)'});
var group_20000612_104 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000612_1 (04)'});
var group_20000612_205 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000612_2 (05)'});
var group_20000612_306 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000612_3 (06)'});
var group_20000618_107 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000618_1 (07)'});
var group_20000618_208 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000618_2 (08)'});
var group_2000061909 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000619 (09)'});
var group_2000062010 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000620 (10)'});
var group_2000062311 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000623 (11)'});
var group_2000062512 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000625 (12)'});
var group_2000062713 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000627 (13)'});
var group_20000701_114 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000701_1 (14)'});
var group_20000701_215 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000701_2 (15)'});
var group_2000070616 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000706 (16)'});
var group_2000070817 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000708 (17)'});
var group_20000712_118 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000712_1 (18)'});
var group_20000712_219 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000712_2 (19)'});
var group_20000714_120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000714_1 (20)'});
var group_20000714_221 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000714_2 (21)'});
var group_2000071522 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000715 (22)'});
var group_20000716_123 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000716_1 (23)'});
var group_20000716_224 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000716_2 (24)'});
var group_2000071825 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000718 (25)'});
var group_20000719_126 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000719_1 (26)'});
var group_20000719_227 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000719_2 (27)'});
var group_20000719_328 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000719_3 (28)'});
var group_20000719_429 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000719_4 (29)'});
var group_20000722_130 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000722_1 (30)'});
var group_20000722_231 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000722_2 (31)'});
var group_20000723_132 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000723_1 (32)'});
var group_20000723_233 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000723_2 (33)'});
var group_20000723_334 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000723_3 (34)'});
var group_2000072435 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000724 (35)'});
var group_20000725_136 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000725_1 (36)'});
var group_20000725_237 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000725_2 (37)'});
var group_2000073038 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000730 (38)'});
var group_2000080139 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000801 (39)'});
var group_2000080340 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000803 (40)'});
var group_20000806_141 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000806_1 (41)'});
var group_20000806_242 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000806_2 (42)'});
var group_20000807_143 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000807_1 (43)'});
var group_20000807_244 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000807_2 (44)'});
var group_20000808_145 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000808_1 (45)'});
var group_20000808_246 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000808_2 (46)'});
var group_2000081047 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000810 (47)'});
var group_20000813_148 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000813_1 (48)'});
var group_20000813_249 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000813_2 (49)'});
var group_2000081650 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000816 (50)'});
var group_2000082451 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000824 (51)'});
var group_2000082552 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20000825 (52)'});
var group_2001051901 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010519 (01)'});
var group_2001052702 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010527 (02)'});
var group_20010609_103 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010609_1 (03)'});
var group_20010609_204 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010609_2 (04)'});
var group_20010621_105 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010621_1 (05)'});
var group_20010621_206 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010621_2 (06)'});
var group_20010622_107 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010622_1 (07)'});
var group_20010622_208 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010622_2 (08)'});
var group_20010624_109 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010624_1 (09)'});
var group_20010624_210 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010624_2 (10)'});
var group_2001071111 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010711 (11)'});
var group_2001071212 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010712 (12)'});
var group_2001071413 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010714 (13)'});
var group_2001071514 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010715 (14)'});
var group_20010722_115 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010722_1 (15)'});
var group_20010722_216 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010722_2 (16)'});
var group_20010724_117 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010724_1 (17)'});
var group_20010724_218 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010724_2 (18)'});
var group_20010724_319 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010724_3 (19)'});
var group_2001072520 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010725 (20)'});
var group_20010728_121 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010728_1 (21)'});
var group_20010728_222 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010728_2 (22)'});
var group_20010728_323 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010728_3 (23)'});
var group_20010728_424 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010728_4 (24)'});
var group_20010728_525 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010728_5 (25)'});
var group_2001080426 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010804 (26)'});
var group_2001080627 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010806 (27)'});
var group_2001081028 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010810 (28)'});
var group_2001081129 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010811 (29)'});
var group_20010812_130 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010812_1 (30)'});
var group_20010812_231 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010812_2 (31)'});
var group_20010812_332 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010812_3 (32)'});
var group_20010814_133 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010814_1 (33)'});
var group_20010814_234 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010814_2 (34)'});
var group_2001081535 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010815 (35)'});
var group_20010820_136 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010820_1 (36)'});
var group_20010820_237 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20010820_2 (37)'});
var group_2002060201 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020602 (01)'});
var group_2002060302 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020603 (02)'});
var group_2002062103 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020621 (03)'});
var group_2002062204 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020622 (04)'});
var group_20020623_105 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020623_1 (05)'});
var group_20020623_206 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020623_2 (06)'});
var group_2002070107 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020701 (07)'});
var group_2002070408 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020704 (08)'});
var group_2002070709 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020707 (09)'});
var group_2002070910 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020709 (10)'});
var group_2002071211 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020712 (11)'});
var group_2002071512 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020715 (12)'});
var group_2002071713 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020717 (13)'});
var group_20020718_114 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020718_1 (14)'});
var group_20020718_215 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020718_2 (15)'});
var group_2002072116 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020721 (16)'});
var group_2002072217 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020722 (17)'});
var group_2002072418 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020724 (18)'});
var group_2002072619 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020726 (19)'});
var group_20020728_120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020728_1 (20)'});
var group_20020728_221 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020728_2 (21)'});
var group_20020728_322 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020728_3 (22)'});
var group_20020728_423 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020728_4 (23)'});
var group_2002073024 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020730 (24)'});
var group_2002080225 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020802 (25)'});
var group_2002080726 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020807 (26)'});
var group_20020811_127 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020811_1 (27)'});
var group_20020811_228 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020811_2 (28)'});
var group_2002081429 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020814 (29)'});
var group_20020815_130 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020815_1 (30)'});
var group_20020815_231 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020815_2 (31)'});
var group_20020815_332 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020815_3 (32)'});
var group_2002081833 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020818 (33)'});
var group_2002082634 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020826 (34)'});
var group_2002082835 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20020828 (35)'});
var group_2003052101 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030521 (01)'});
var group_2003060602 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030606 (02)'});
var group_20030615_103 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030615_1 (03)'});
var group_20030615_204 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030615_2 (04)'});
var group_2003061705 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030617 (05)'});
var group_2003061906 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030619 (06)'});
var group_2003062107 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030621 (07)'});
var group_20030622_108 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030622_1 (08)'});
var group_20030622_209 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030622_2 (09)'});
var group_2003062410 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030624 (10)'});
var group_20030704_111 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030704_1 (11)'});
var group_20030704_212 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030704_2 (12)'});
var group_2003070513 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030705 (13)'});
var group_2003070614 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030706 (14)'});
var group_2003071315 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030713 (15)'});
var group_2003071416 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030714 (16)'});
var group_2003071817 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030718 (17)'});
var group_2003071918 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030719 (18)'});
var group_20030720_119 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030720_1 (19)'});
var group_20030720_220 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030720_2 (20)'});
var group_20030722_121 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030722_1 (21)'});
var group_20030722_222 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030722_2 (22)'});
var group_20030722_323 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030722_3 (23)'});
var group_20030724_124 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030724_1 (24)'});
var group_20030724_225 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030724_2 (25)'});
var group_20030724_326 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030724_3 (26)'});
var group_2003072827 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030728 (27)'});
var group_2003073028 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030730 (28)'});
var group_2003080229 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030802 (29)'});
var group_20030803_130 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030803_1 (30)'});
var group_20030803_231 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030803_2 (31)'});
var group_20030803_332 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030803_3 (32)'});
var group_2003080433 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030804 (33)'});
var group_20030808_134 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030808_1 (34)'});
var group_20030808_235 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030808_2 (35)'});
var group_2003080936 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030809 (36)'});
var group_2003081037 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20030810 (37)'});
var group_2004061001 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040610 (01)'});
var group_2004061602 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040616 (02)'});
var group_2004062003 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040620 (03)'});
var group_2004062604 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040626 (04)'});
var group_2004063005 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040630 (05)'});
var group_20040705_106 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040705_1 (06)'});
var group_20040705_207 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040705_2 (07)'});
var group_2004071108 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040711 (08)'});
var group_20040713_109 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040713_1 (09)'});
var group_20040713_210 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040713_2 (10)'});
var group_20040715_111 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040715_1 (11)'});
var group_20040715_212 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040715_2 (12)'});
var group_20040715_313 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040715_3 (13)'});
var group_2004071714 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040717 (14)'});
var group_2004072015 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040720 (15)'});
var group_2004072216 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040722 (16)'});
var group_2004072517 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040725 (17)'});
var group_2004072618 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040726 (18)'});
var group_2004072719 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040727 (19)'});
var group_20040728_120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040728_1 (20)'});
var group_20040728_221 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040728_2 (21)'});
var group_20040728_322 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040728_3 (22)'});
var group_20040730_123 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040730_1 (23)'});
var group_20040730_224 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040730_2 (24)'});
var group_2004080125 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040801 (25)'});
var group_20040802_126 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040802_1 (26)'});
var group_20040802_227 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040802_2 (27)'});
var group_20040803_128 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040803_1 (28)'});
var group_20040803_229 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040803_2 (29)'});
var group_2004080630 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040806 (30)'});
var group_20040807_131 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040807_1 (31)'});
var group_20040807_232 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20040807_2 (32)'});
var group_2005041701 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050417 (01)'});
var group_2005050102 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050501 (02)'});
var group_2005050303 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050503 (03)'});
var group_2005051104 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050511 (04)'});
var group_2005052905 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050529 (05)'});
var group_2005060506 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050605 (06)'});
var group_2005061207 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050612 (07)'});
var group_2005061908 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050619 (08)'});
var group_20050620_109 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050620_1 (09)'});
var group_20050620_210 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050620_2 (10)'});
var group_20050622_111 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050622_1 (11)'});
var group_20050622_212 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050622_2 (12)'});
var group_2005062313 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050623 (13)'});
var group_2005062614 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050626 (14)'});
var group_20050703_115 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050703_1 (15)'});
var group_20050703_216 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050703_2 (16)'});
var group_2005070917 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050709 (17)'});
var group_2005071018 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050710 (18)'});
var group_2005071619 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050716 (19)'});
var group_2005071720 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050717 (20)'});
var group_2005071821 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050718 (21)'});
var group_2005071922 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050719 (22)'});
var group_20050724_123 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050724_1 (23)'});
var group_20050724_224 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050724_2 (24)'});
var group_20050724_325 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050724_3 (25)'});
var group_20050724_426 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050724_4 (26)'});
var group_2005072727 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050727 (27)'});
var group_2005072928 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050729 (28)'});
var group_2005073129 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050731 (29)'});
var group_2005080330 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050803 (30)'});
var group_20050809_131 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050809_1 (31)'});
var group_20050809_232 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050809_2 (32)'});
var group_20050809_333 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050809_3 (33)'});
var group_2005081334 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050813 (34)'});
var group_2005081935 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050819 (35)'});
var group_2005082036 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050820 (36)'});
var group_20050821_137 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050821_1 (37)'});
var group_20050821_238 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050821_2 (38)'});
var group_20050821_339 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050821_3 (39)'});
var group_2005082840 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20050828 (40)'});
var group_2006060901 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060609 (01)'});
var group_20060621_102 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060621_1 (02)'});
var group_20060621_203 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060621_2 (03)'});
var group_20060621_304 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060621_3 (04)'});
var group_2006062405 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060624 (05)'});
var group_2006062906 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060629 (06)'});
var group_2006063007 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060630 (07)'});
var group_2006070608 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060706 (08)'});
var group_20060708_109 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060708_1 (09)'});
var group_20060708_210 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060708_2 (10)'});
var group_20060709_111 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060709_1 (11)'});
var group_20060709_212 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060709_2 (12)'});
var group_2006071013 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060710 (13)'});
var group_2006071414 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060714 (14)'});
var group_2006072015 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060720 (15)'});
var group_20060722_116 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060722_1 (16)'});
var group_20060722_217 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060722_2 (17)'});
var group_2006072318 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060723 (18)'});
var group_2006072419 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060724 (19)'});
var group_2006072620 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060726 (20)'});
var group_20060728_121 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060728_1 (21)'});
var group_20060728_222 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060728_2 (22)'});
var group_2006073023 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060730 (23)'});
var group_2006080524 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20060805 (24)'});
var group_2006081425 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '20060814 (25)'});
var group_2007041501 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070415 (01)'});
var group_2007042202 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070422 (02)'});
var group_2007051803 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070518 (03)'});
var group_2007052204 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070522 (04)'});
var group_2007052305 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070523 (05)'});
var group_2007053006 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070530 (06)'});
var group_2007060307 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070603 (07)'});
var group_2007060508 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070605 (08)'});
var group_2007060709 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070607 (09)'});
var group_2007061010 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070610 (10)'});
var group_2007061311 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070613 (11)'});
var group_2007062212 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070622 (12)'});
var group_2007062413 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070624 (13)'});
var group_2007062814 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070628 (14)'});
var group_2007062915 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070629 (15)'});
var group_20070707_116 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070707_1 (16)'});
var group_20070707_217 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070707_2 (17)'});
var group_2007071118 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070711 (18)'});
var group_2007071419 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070714 (19)'});
var group_20070716_120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070716_1 (20)'});
var group_20070716_221 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070716_2 (21)'});
var group_2007071722 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070717 (22)'});
var group_20070718_123 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070718_1 (23)'});
var group_20070718_224 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070718_2 (24)'});
var group_20070719_125 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070719_1 (25)'});
var group_20070719_226 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070719_2 (26)'});
var group_2007072527 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070725 (27)'});
var group_2007072628 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070726 (28)'});
var group_2007072929 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070729 (29)'});
var group_2007073030 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070730 (30)'});
var group_2007080131 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070801 (31)'});
var group_2007080432 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070804 (32)'});
var group_2007080933 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070809 (33)'});
var group_2007081234 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070812 (34)'});
var group_2007081735 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20070817 (35)'});
var group_2008042001 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080420 (01)'});
var group_2008050402 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080504 (02)'});
var group_2008050803 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080508 (03)'});
var group_2008052404 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080524 (04)'});
var group_2008060105 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080601 (05)'});
var group_2008060906 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080609 (06)'});
var group_2008061007 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080610 (07)'});
var group_2008061508 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080615 (08)'});
var group_2008061809 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080618 (09)'});
var group_2008062010 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080620 (10)'});
var group_2008062411 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080624 (11)'});
var group_2008063012 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080630 (12)'});
var group_2008070113 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080701 (13)'});
var group_2008070414 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080704 (14)'});
var group_20080709_115 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080709_1 (15)'});
var group_20080709_216 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080709_2 (16)'});
var group_20080709_317 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080709_3 (17)'});
var group_20080714_118 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080714_1 (18)'});
var group_20080714_219 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080714_2 (19)'});
var group_2008071520 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080715 (20)'});
var group_2008071721 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080717 (21)'});
var group_20080720_122 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080720_1 (22)'});
var group_20080720_223 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080720_2 (23)'});
var group_2008072224 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080722 (24)'});
var group_2008072325 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080723 (25)'});
var group_2008072626 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080726 (26)'});
var group_20080727_127 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080727_1 (27)'});
var group_20080727_228 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080727_2 (28)'});
var group_20080727_329 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080727_3 (29)'});
var group_20080727_430 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080727_4 (30)'});
var group_20080727_531 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080727_5 (31)'});
var group_20080728_132 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080728_1 (32)'});
var group_20080728_233 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080728_2 (33)'});
var group_2008080134 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080801 (34)'});
var group_2008080735 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080807 (35)'});
var group_20080808_136 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080808_1 (36)'});
var group_20080808_237 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080808_2 (37)'});
var group_2008081538 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080815 (38)'});
var group_2008081639 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20080816 (39)'});
var group_2009041401 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090414 (01)'});
var group_2009041902 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090419 (02)'});
var group_2009042303 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090423 (03)'});
var group_2009042404 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090424 (04)'});
var group_2009042905 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090429 (05)'});
var group_2009050306 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090503 (06)'});
var group_2009050407 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090504 (07)'});
var group_2009050608 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090506 (08)'});
var group_2009050909 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090509 (09)'});
var group_2009051010 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090510 (10)'});
var group_20090524_111 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090524_1 (11)'});
var group_20090524_212 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090524_2 (12)'});
var group_2009052513 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090525 (13)'});
var group_2009052914 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090529 (14)'});
var group_2009060115 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090601 (15)'});
var group_2009060216 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090602 (16)'});
var group_2009060317 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090603 (17)'});
var group_2009060518 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090605 (18)'});
var group_2009060819 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090608 (19)'});
var group_20090612_120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090612_1 (20)'});
var group_20090612_221 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090612_2 (21)'});
var group_20090613_122 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090613_1 (22)'});
var group_20090613_223 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090613_2 (23)'});
var group_2009061424 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090614 (24)'});
var group_20090621_125 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090621_1 (25)'});
var group_20090621_226 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090621_2 (26)'});
var group_2009062427 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090624 (27)'});
var group_2009062528 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090625 (28)'});
var group_20090627_129 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090627_1 (29)'});
var group_20090627_230 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090627_2 (30)'});
var group_20090628_131 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090628_1 (31)'});
var group_20090628_232 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090628_2 (32)'});
var group_2009062933 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090629 (33)'});
var group_2009070134 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090701 (34)'});
var group_2009070235 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090702 (35)'});
var group_2009070436 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090704 (36)'});
var group_2009070537 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090705 (37)'});
var group_2009070638 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090706 (38)'});
var group_2009071039 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090710 (39)'});
var group_20090714_140 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090714_1 (40)'});
var group_20090714_241 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090714_2 (41)'});
var group_20090719_142 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090719_1 (42)'});
var group_20090719_243 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090719_2 (43)'});
var group_2009072244 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090722 (44)'});
var group_2009072445 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090724 (45)'});
var group_2009072946 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090729 (46)'});
var group_2009073147 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090731 (47)'});
var group_2009080248 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090802 (48)'});
var group_2009080649 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090806 (49)'});
var group_20090809_150 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090809_1 (50)'});
var group_20090809_251 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090809_2 (51)'});
var group_2009081052 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090810 (52)'});
var group_2009082953 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20090829 (53)'});
var group_2010050501 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100505 (01)'});
var group_2010050902 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100509 (02)'});
var group_20100516_103 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100516_1 (03)'});
var group_20100516_204 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100516_2 (04)'});
var group_2010052205 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100522 (05)'});
var group_20100531_106 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100531_1 (06)'});
var group_20100531_207 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100531_2 (07)'});
var group_2010060208 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100602 (08)'});
var group_2010060309 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100603 (09)'});
var group_2010060710 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100607 (10)'});
var group_2010061211 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100612 (11)'});
var group_2010061612 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100616 (12)'});
var group_2010062113 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100621 (13)'});
var group_2010062314 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100623 (14)'});
var group_2010062515 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100625 (15)'});
var group_2010070316 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100703 (16)'});
var group_2010070617 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100706 (17)'});
var group_2010070918 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100709 (18)'});
var group_2010071019 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100710 (19)'});
var group_2010071720 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100717 (20)'});
var group_20100725_121 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100725_1 (21)'});
var group_20100725_222 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100725_2 (22)'});
var group_2010072623 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100726 (23)'});
var group_20100727_124 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100727_1 (24)'});
var group_20100727_225 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100727_2 (25)'});
var group_2010072826 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100728 (26)'});
var group_20100729_127 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100729_1 (27)'});
var group_20100729_228 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100729_2 (28)'});
var group_20100803_129 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100803_1 (29)'});
var group_20100803_230 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100803_2 (30)'});
var group_20100803_331 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100803_3 (31)'});
var group_2010080832 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100808 (32)'});
var group_2010080933 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100809 (33)'});
var group_2010081334 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100813 (34)'});
var group_2010081635 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20100816 (35)'});
var group_2011042701 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110427 (01)'});
var group_2011050302 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110503 (02)'});
var group_2011050703 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110507 (03)'});
var group_2011050804 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110508 (04)'});
var group_2011051705 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110517 (05)'});
var group_2011052206 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110522 (06)'});
var group_2011052807 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110528 (07)'});
var group_2011053008 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110530 (08)'});
var group_2011060109 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110601 (09)'});
var group_2011060810 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110608 (10)'});
var group_2011061811 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110618 (11)'});
var group_2011062012 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110620 (12)'});
var group_20110621_113 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110621_1 (13)'});
var group_20110621_214 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110621_2 (14)'});
var group_20110621_315 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110621_3 (15)'});
var group_2011062216 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110622 (16)'});
var group_2011062617 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110626 (17)'});
var group_2011062718 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110627 (18)'});
var group_2011062819 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110628 (19)'});
var group_20110629_120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110629_1 (20)'});
var group_20110629_221 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110629_2 (21)'});
var group_2011070222 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110702 (22)'});
var group_20110704_123 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110704_1 (23)'});
var group_20110704_224 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110704_2 (24)'});
var group_2011070525 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110705 (25)'});
var group_2011070826 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110708 (26)'});
var group_20110713_127 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110713_1 (27)'});
var group_20110713_228 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110713_2 (28)'});
var group_20110713_329 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110713_3 (29)'});
var group_2011071830 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110718 (30)'});
var group_20110720_131 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110720_1 (31)'});
var group_20110720_232 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110720_2 (32)'});
var group_2011072233 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110722 (33)'});
var group_2011072334 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110723 (34)'});
var group_20110725_135 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110725_1 (35)'});
var group_20110725_236 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110725_2 (36)'});
var group_2011072637 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110726 (37)'});
var group_2011072738 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110727 (38)'});
var group_2011072939 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110729 (39)'});
var group_2011080240 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110802 (40)'});
var group_20110804_141 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110804_1 (41)'});
var group_20110804_242 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110804_2 (42)'});
var group_2011080743 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110807 (43)'});
var group_2011080844 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110808 (44)'});
var group_2011081045 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110810 (45)'});
var group_20110813_146 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110813_1 (46)'});
var group_20110813_247 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110813_2 (47)'});
var group_2011081548 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20110815 (48)'});
var group_2012041501 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120415 (01)'});
var group_2012042802 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120428 (02)'});
var group_2012051203 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120512 (03)'});
var group_2012051304 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120513 (04)'});
var group_2012051905 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120519 (05)'});
var group_2012060206 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120602 (06)'});
var group_2012060907 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120609 (07)'});
var group_2012061208 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120612 (08)'});
var group_2012061309 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120613 (09)'});
var group_2012061710 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120617 (10)'});
var group_2012062011 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120620 (11)'});
var group_20120625_112 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120625_1 (12)'});
var group_20120625_213 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120625_2 (13)'});
var group_2012062914 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120629 (14)'});
var group_20120701_115 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120701_1 (15)'});
var group_20120701_216 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120701_2 (16)'});
var group_20120701_317 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120701_3 (17)'});
var group_2012070518 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120705 (18)'});
var group_2012070919 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120709 (19)'});
var group_2012071120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120711 (20)'});
var group_2012071721 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120717 (21)'});
var group_2012072022 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120720 (22)'});
var group_2012072123 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120721 (23)'});
var group_2012072324 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120723 (24)'});
var group_2012072425 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120724 (25)'});
var group_2012072526 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120725 (26)'});
var group_20120726_127 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120726_1 (27)'});
var group_20120726_228 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120726_2 (28)'});
var group_20120728_129 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120728_1 (29)'});
var group_20120728_230 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120728_2 (30)'});
var group_20120729_131 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120729_1 (31)'});
var group_20120729_232 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120729_2 (32)'});
var group_2012073133 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120731 (33)'});
var group_2012080134 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120801 (34)'});
var group_2012080235 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120802 (35)'});
var group_20120805_136 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120805_1 (36)'});
var group_20120805_237 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120805_2 (37)'});
var group_20120809_138 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120809_1 (38)'});
var group_20120809_239 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120809_2 (39)'});
var group_2012081140 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120811 (40)'});
var group_2012081241 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120812 (41)'});
var group_2012081542 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120815 (42)'});
var group_2012082643 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20120826 (43)'});
var group_2013060201 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130602 (01)'});
var group_20130621_102 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130621_1 (02)'});
var group_20130621_203 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130621_2 (03)'});
var group_2013062304 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130623 (04)'});
var group_20130625_105 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130625_1 (05)'});
var group_20130625_206 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130625_2 (06)'});
var group_20130706_107 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130706_1 (07)'});
var group_20130706_208 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130706_2 (08)'});
var group_2013070709 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130707 (09)'});
var group_2013071310 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130713 (10)'});
var group_20130715_111 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130715_1 (11)'});
var group_20130715_212 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130715_2 (12)'});
var group_2013072413 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130724 (13)'});
var group_2013073114 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130731 (14)'});
var group_20130801_115 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130801_1 (15)'});
var group_20130801_216 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130801_2 (16)'});
var group_2013080617 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130806 (17)'});
var group_2013080818 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130808 (18)'});
var group_2013081019 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130810 (19)'});
var group_2013081120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130811 (20)'});
var group_20130813_121 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130813_1 (21)'});
var group_20130813_222 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130813_2 (22)'});
var group_2013081923 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130819 (23)'});
var group_20130823_124 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130823_1 (24)'});
var group_20130823_225 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130823_2 (25)'});
var group_2013083126 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20130831 (26)'});
var group_2014053001 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140530 (01)'});
var group_2014060102 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140601 (02)'});
var group_2014060603 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140606 (03)'});
var group_2014061404 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140614 (04)'});
var group_2014061705 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140617 (05)'});
var group_2014062106 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140621 (06)'});
var group_2014062207 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140622 (07)'});
var group_2014062908 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140629 (08)'});
var group_2014070309 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140703 (09)'});
var group_2014070810 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140708 (10)'});
var group_2014070911 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140709 (11)'});
var group_2014071612 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140716 (12)'});
var group_2014072213 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140722 (13)'});
var group_20140727_114 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140727_1 (14)'});
var group_20140727_215 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140727_2 (15)'});
var group_2014072916 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140729 (16)'});
var group_2014073017 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140730 (17)'});
var group_2014080418 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140804 (18)'});
var group_2014080519 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140805 (19)'});
var group_20140806_120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140806_1 (20)'});
var group_20140806_221 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140806_2 (21)'});
var group_2014080822 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140808 (22)'});
var group_2014081223 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140812 (23)'});
var group_2014081324 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140813 (24)'});
var group_2014081625 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140816 (25)'});
var group_2014082226 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20140822 (26)'});
var group_2015052401 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150524 (01)'});
var group_2015053002 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150530 (02)'});
var group_2015060903 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150609 (03)'});
var group_2015061504 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150615 (04)'});
var group_20150616_105 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150616_1 (05)'});
var group_20150616_206 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150616_2 (06)'});
var group_2015061907 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150619 (07)'});
var group_20150621_108 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150621_1 (08)'});
var group_20150621_209 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150621_2 (09)'});
var group_20150622_110 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150622_1 (10)'});
var group_20150622_211 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150622_2 (11)'});
var group_2015062412 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150624 (12)'});
var group_2015062913 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150629 (13)'});
var group_2015070714 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150707 (14)'});
var group_2015070915 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150709 (15)'});
var group_2015071016 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150710 (16)'});
var group_2015071517 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150715 (17)'});
var group_20150719_118 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150719_1 (18)'});
var group_20150719_219 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150719_2 (19)'});
var group_2015072120 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150721 (20)'});
var group_2015072521 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150725 (21)'});
var group_2015072622 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150726 (22)'});
var group_2015080423 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150804 (23)'});
var group_20150808_124 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150808_1 (24)'});
var group_20150808_225 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150808_2 (25)'});
var group_2015080926 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150809 (26)'});
var group_2015081927 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20150819 (27)'});
var group_2016 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '2016'});
var group_2016060401 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160604 (01)'});
var group_2016060502 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160605 (02)'});
var group_2016060603 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160606 (03)'});
var group_2016061604 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160616 (04)'});
var group_2016062105 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160621 (05)'});
var group_2016062306 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160623 (06)'});
var group_2016062407 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160624 (07)'});
var group_2016062708 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160627 (08)'});
var group_2016062909 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160629 (09)'});
var group_2016070710 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160707 (10)'});
var group_2016071111 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160711 (11)'});
var group_2016071512 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160715 (12)'});
var group_20160716_113 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160716_1 (13)'});
var group_20160716_214 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160716_2 (14)'});
var group_2016071915 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160719 (15)'});
var group_2016072216 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160722 (16)'});
var group_2016072317 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160723 (17)'});
var group_2016072518 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160725 (18)'});
var group_2016073019 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160730 (19)'});
var group_2016080320 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160803 (20)'});
var group_2016080421 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160804 (21)'});
var group_2016080822 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160808 (22)'});
var group_2016081223 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160812 (23)'});
var group_2016081724 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160817 (24)'});
var group_2016082425 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160824 (25)'});
var group_20160827_126 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160827_1 (26)'});
var group_20160827_227 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20160827_2 (27)'});
var group_2017042201 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170422 (01)'});
var group_2017042402 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170424 (02)'});
var group_2017050403 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170504 (03)'});
var group_2017052104 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170521 (04)'});
var group_2017052205 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170522 (05)'});
var group_20170525_106 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170525_1 (06)'});
var group_20170525_207 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170525_2 (07)'});
var group_20170528_108 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170528_1 (08)'});
var group_20170528_209 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170528_2 (09)'});
var group_2017053010 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170530 (10)'});
var group_2017060311 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170603 (11)'});
var group_2017060412 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170604 (12)'});
var group_2017060913 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170609 (13)'});
var group_2017061614 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170616 (14)'});
var group_2017061715 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170617 (15)'});
var group_2017062616 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170626 (16)'});
var group_2017070117 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170701 (17)'});
var group_2017070518 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170705 (18)'});
var group_2017070819 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170708 (19)'});
var group_2017071820 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170718 (20)'});
var group_2017071921 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170719 (21)'});
var group_2017080422 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170804 (22)'});
var group_2017080523 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170805 (23)'});
var group_2017080724 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20170807 (24)'});
var group_2018050801 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180508 (01)'});
var group_2018052602 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180526 (02)'});
var group_2018060203 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180602 (03)'});
var group_2018060304 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180603 (04)'});
var group_2018060405 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180604 (05)'});
var group_2018060906 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180609 (06)'});
var group_2018061007 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180610 (07)'});
var group_2018061708 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180617 (08)'});
var group_2018062009 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180620 (09)'});
var group_2018062310 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180623 (10)'});
var group_2018062411 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180624 (11)'});
var group_2018070712 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180707 (12)'});
var group_2018070813 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180708 (13)'});
var group_2018071014 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180710 (14)'});
var group_20180714_115 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180714_1 (15)'});
var group_20180714_216 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180714_2 (16)'});
var group_2018072117 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180721 (17)'});
var group_2018072418 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180724 (18)'});
var group_2018072619 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180726 (19)'});
var group_2018073020 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180730 (20)'});
var group_2018081021 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180810 (21)'});
var group_2018081422 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20180814 (22)'});
var group_2019060201 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190602 (01)'});
var group_2019061102 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190611 (02)'});
var group_2019062103 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190621 (03)'});
var group_2019062904 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190629 (04)'});
var group_2019070105 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190701 (05)'});
var group_2019070306 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190703 (06)'});
var group_2019070807 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190708 (07)'});
var group_2019071608 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190716 (08)'});
var group_2019072009 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190720 (09)'});
var group_2019072310 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190723 (10)'});
var group_20190728_111 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190728_1 (11)'});
var group_20190728_212 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190728_2 (12)'});
var group_2019080413 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190804 (13)'});
var group_2019081114 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190811 (14)'});
var group_2019082015 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190820 (15)'});
var group_2019082416 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20190824 (16)'});
var group_2020052801 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200528 (01)'});
var group_2020053002 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200530 (02)'});
var group_2020053103 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200531 (03)'});
var group_2020061104 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200611 (04)'});
var group_2020061405 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200614 (05)'});
var group_2020061706 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200617 (06)'});
var group_2020062107 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200621 (07)'});
var group_2020062508 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200625 (08)'});
var group_2020062909 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200629 (09)'});
var group_2020070710 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200707 (10)'});
var group_2020071011 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200710 (11)'});
var group_2020071612 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200716 (12)'});
var group_2020071713 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200717 (13)'});
var group_2020071814 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200718 (14)'});
var group_2020072215 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200722 (15)'});
var group_2020072316 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200723 (16)'});
var group_20200726_117 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200726_1 (17)'});
var group_20200726_218 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200726_2 (18)'});
var group_2020080419 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200804 (19)'});
var group_2020080720 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200807 (20)'});
var group_2020080821 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200808 (21)'});
var group_2020080922 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200809 (22)'});
var group_2020090523 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200905 (23)'});
var group_2020090724 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200907 (24)'});
var group_2020091325 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20200913 (25)'});
var group_2021051001 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210510 (01)'});
var group_2021060802 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210608 (02)'});
var group_2021060903 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210609 (03)'});
var group_2021061404 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210614 (04)'});
var group_2021062105 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210621 (05)'});
var group_2021062806 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210628 (06)'});
var group_2021070207 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210702 (07)'});
var group_2021070408 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210704 (08)'});
var group_2021071809 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210718 (09)'});
var group_2021072010 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210720 (10)'});
var group_2021080111 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210801 (11)'});
var group_20210808_112 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210808_1 (12)'});
var group_20210808_213 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210808_2 (13)'});
var group_2021081114 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210811 (14)'});
var group_2021081515 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20210815 (15)'});
var group_2022042401 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220424 (01)'});
var group_2022052202 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220522 (02)'});
var group_2022060403 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220604 (03)'});
var group_2022061904 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220619 (04)'});
var group_2022070305 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220703 (05)'});
var group_2022070906 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220709 (06)'});
var group_2022071207 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220712 (07)'});
var group_2022071408 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220714 (08)'});
var group_2022071709 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220717 (09)'});
var group_2022072410 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220724 (10)'});
var group_2022072711 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220727 (11)'});
var group_2022080312 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220803 (12)'});
var group_2022080813 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20220808 (13)'});
var group_2023052801 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230528 (01)'});
var group_2023060402 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230604 (02)'});
var group_2023060703 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230607 (03)'});
var group_2023061104 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230611 (04)'});
var group_2023061805 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230618 (05)'});
var group_2023062606 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230626 (06)'});
var group_20230704_107 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230704_1 (07)'});
var group_20230704_208 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230704_2 (08)'});
var group_2023070709 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230707 (09)'});
var group_20230709_110 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230709_1 (10)'});
var group_20230709_211 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230709_2 (11)'});
var group_2023072512 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230725 (12)'});
var group_20230730_113 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230730_1 (13)'});
var group_20230730_214 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230730_2 (14)'});
var group_2023080215 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230802 (15)'});
var group_2023080416 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230804 (16)'});
var group_2023081017 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230810 (17)'});
var group_2023081318 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20230813 (18)'});
var group_2024061201 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20240612 (01)'});
var group_2024063002 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20240630 (02)'});
var group_2024071403 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20240714 (03)'});
var group_2024071904 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20240719 (04)'});
var group_2024072305 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20240723 (05)'});
var group_2024072806 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20240728 (06)'});
var group_2024080807 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20240808 (07)'});
var group_2024082908 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20240829 (08)'});
var group_2025041101 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20250411 (01)'});
var group_2025051502 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20250515 (02)'});
var group_2025060803 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20250608 (03)'});
var group_2025061504 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20250615 (04)'});
var group_2025062205 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20250622 (05)'});
var group_2025062806 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20250628 (06)'});
var group_2025070607 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20250706 (07)'});
var group_2025071008 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20250710 (08)'});
var group_2025071209 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20250712 (09)'});
var group_2026 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '2026'});
var group_2026040401 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260404 (01)'});
var group_2026042902 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260429 (02)'});
var group_2026050803 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260508 (03)'});
var group_2026051004 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260510 (04)'});
var group_2026052205 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260522 (05)'});
var group_2026053006 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260530 (06)'});
var group_2026061507 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260615 (07)'});
var group_2026062108 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260621 (08)'});
var group_2026062509 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260625 (09)'});
var group_2026070310 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260703 (10)'});
var group_2026070411 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260704 (11)'});
var group_2026070512 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260705 (12)'});
var group_2026070713 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260707 (13)'});
var group_2026071114 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260711 (14)'});
var group_2026071215 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260712 (15)'});
var group_2026071416 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260714 (16)'});
var group_2026071617 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260716 (17)'});
var group_2026071818 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260718 (18)'});
var group_2026072119 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '20260721 (19)'});

lyr_GoogleHybrid_0.setVisible(true);lyr_Fields_1.setVisible(true);lyr_Centroids_2.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,group_Campos_Circulos];
lyr_Fields_1.set('fieldAliases', {'id': 'id', 'referencia': 'referencia', 'lat': 'lat', 'lon': 'lon', 'coordenada': 'coordenada', 'contador': 'contador', 'fechas': 'fechas', 'notas': 'notas', 'img0': 'img0', 'img1': 'img1', 'img2': 'img2', 'img3': 'img3', 'img4': 'img4', 'img5': 'img5', 'img6': 'img6', 'img7': 'img7', 'img8': 'img8', 'img9': 'img9', 'img10': 'img10', 'img11': 'img11', 'img12': 'img12', 'img13': 'img13', 'img14': 'img14', 'img15': 'img15', });
lyr_Centroids_2.set('fieldAliases', {'id': 'id', 'lat': 'lat', 'lon': 'lon', 'coordenada': 'coordenada', 'ruta': 'ruta', 'capa': 'capa', 'ano': 'ano', 'img': 'img', });
lyr_Fields_1.set('fieldImages', {'id': 'Hidden', 'referencia': 'Hidden', 'lat': 'Hidden', 'lon': 'Hidden', 'coordenada': 'Hidden', 'contador': 'TextEdit', 'fechas': 'Hidden', 'notas': 'Hidden', 'img0': 'ExternalResource', 'img1': 'ExternalResource', 'img2': 'ExternalResource', 'img3': 'ExternalResource', 'img4': 'ExternalResource', 'img5': 'ExternalResource', 'img6': 'ExternalResource', 'img7': 'ExternalResource', 'img8': 'ExternalResource', 'img9': 'ExternalResource', 'img10': 'ExternalResource', 'img11': 'ExternalResource', 'img12': 'ExternalResource', 'img13': 'ExternalResource', 'img14': 'ExternalResource', 'img15': 'ExternalResource', });
lyr_Centroids_2.set('fieldImages', {'id': 'Hidden', 'lat': 'Hidden', 'lon': 'Hidden', 'coordenada': 'Hidden', 'ruta': 'Hidden', 'capa': 'Hidden', 'ano': 'TextEdit', 'img': 'ExternalResource', });
lyr_Fields_1.set('fieldLabels', {'contador': 'no label', 'img0': 'no label', 'img1': 'no label', 'img2': 'no label', 'img3': 'no label', 'img4': 'no label', 'img5': 'no label', 'img6': 'no label', 'img7': 'no label', 'img8': 'no label', 'img9': 'no label', 'img10': 'no label', 'img11': 'no label', 'img12': 'no label', 'img13': 'no label', 'img14': 'no label', 'img15': 'no label', });
lyr_Centroids_2.set('fieldLabels', {'ano': 'inline label - always visible', 'img': 'no label', });
lyr_Centroids_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});