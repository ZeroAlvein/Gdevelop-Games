gdjs.EWFCode = {};
gdjs.EWFCode.localVariables = [];
gdjs.EWFCode.idToCallbackMap = new Map();
gdjs.EWFCode.forEachIndex3 = 0;

gdjs.EWFCode.forEachIndex4 = 0;

gdjs.EWFCode.forEachIndex5 = 0;

gdjs.EWFCode.forEachObjects3 = [];

gdjs.EWFCode.forEachObjects4 = [];

gdjs.EWFCode.forEachObjects5 = [];

gdjs.EWFCode.forEachTemporary3 = null;

gdjs.EWFCode.forEachTemporary4 = null;

gdjs.EWFCode.forEachTemporary5 = null;

gdjs.EWFCode.forEachTotalCount3 = 0;

gdjs.EWFCode.forEachTotalCount4 = 0;

gdjs.EWFCode.forEachTotalCount5 = 0;

gdjs.EWFCode.GDTileObjects1= [];
gdjs.EWFCode.GDTileObjects2= [];
gdjs.EWFCode.GDTileObjects3= [];
gdjs.EWFCode.GDTileObjects4= [];
gdjs.EWFCode.GDTileObjects5= [];
gdjs.EWFCode.GDTileObjects6= [];
gdjs.EWFCode.GDTileObjects7= [];
gdjs.EWFCode.GDTileObjects8= [];
gdjs.EWFCode.GDTileObjects9= [];
gdjs.EWFCode.GDTileObjects10= [];
gdjs.EWFCode.GDRedObjects1= [];
gdjs.EWFCode.GDRedObjects2= [];
gdjs.EWFCode.GDRedObjects3= [];
gdjs.EWFCode.GDRedObjects4= [];
gdjs.EWFCode.GDRedObjects5= [];
gdjs.EWFCode.GDRedObjects6= [];
gdjs.EWFCode.GDRedObjects7= [];
gdjs.EWFCode.GDRedObjects8= [];
gdjs.EWFCode.GDRedObjects9= [];
gdjs.EWFCode.GDRedObjects10= [];
gdjs.EWFCode.GDBlueObjects1= [];
gdjs.EWFCode.GDBlueObjects2= [];
gdjs.EWFCode.GDBlueObjects3= [];
gdjs.EWFCode.GDBlueObjects4= [];
gdjs.EWFCode.GDBlueObjects5= [];
gdjs.EWFCode.GDBlueObjects6= [];
gdjs.EWFCode.GDBlueObjects7= [];
gdjs.EWFCode.GDBlueObjects8= [];
gdjs.EWFCode.GDBlueObjects9= [];
gdjs.EWFCode.GDBlueObjects10= [];
gdjs.EWFCode.GDTextObjects1= [];
gdjs.EWFCode.GDTextObjects2= [];
gdjs.EWFCode.GDTextObjects3= [];
gdjs.EWFCode.GDTextObjects4= [];
gdjs.EWFCode.GDTextObjects5= [];
gdjs.EWFCode.GDTextObjects6= [];
gdjs.EWFCode.GDTextObjects7= [];
gdjs.EWFCode.GDTextObjects8= [];
gdjs.EWFCode.GDTextObjects9= [];
gdjs.EWFCode.GDTextObjects10= [];
gdjs.EWFCode.GDShapePainterObjects1= [];
gdjs.EWFCode.GDShapePainterObjects2= [];
gdjs.EWFCode.GDShapePainterObjects3= [];
gdjs.EWFCode.GDShapePainterObjects4= [];
gdjs.EWFCode.GDShapePainterObjects5= [];
gdjs.EWFCode.GDShapePainterObjects6= [];
gdjs.EWFCode.GDShapePainterObjects7= [];
gdjs.EWFCode.GDShapePainterObjects8= [];
gdjs.EWFCode.GDShapePainterObjects9= [];
gdjs.EWFCode.GDShapePainterObjects10= [];
gdjs.EWFCode.GDResetObjects1= [];
gdjs.EWFCode.GDResetObjects2= [];
gdjs.EWFCode.GDResetObjects3= [];
gdjs.EWFCode.GDResetObjects4= [];
gdjs.EWFCode.GDResetObjects5= [];
gdjs.EWFCode.GDResetObjects6= [];
gdjs.EWFCode.GDResetObjects7= [];
gdjs.EWFCode.GDResetObjects8= [];
gdjs.EWFCode.GDResetObjects9= [];
gdjs.EWFCode.GDResetObjects10= [];
gdjs.EWFCode.GDCloudsObjects1= [];
gdjs.EWFCode.GDCloudsObjects2= [];
gdjs.EWFCode.GDCloudsObjects3= [];
gdjs.EWFCode.GDCloudsObjects4= [];
gdjs.EWFCode.GDCloudsObjects5= [];
gdjs.EWFCode.GDCloudsObjects6= [];
gdjs.EWFCode.GDCloudsObjects7= [];
gdjs.EWFCode.GDCloudsObjects8= [];
gdjs.EWFCode.GDCloudsObjects9= [];
gdjs.EWFCode.GDCloudsObjects10= [];
gdjs.EWFCode.GDSettingsObjects1= [];
gdjs.EWFCode.GDSettingsObjects2= [];
gdjs.EWFCode.GDSettingsObjects3= [];
gdjs.EWFCode.GDSettingsObjects4= [];
gdjs.EWFCode.GDSettingsObjects5= [];
gdjs.EWFCode.GDSettingsObjects6= [];
gdjs.EWFCode.GDSettingsObjects7= [];
gdjs.EWFCode.GDSettingsObjects8= [];
gdjs.EWFCode.GDSettingsObjects9= [];
gdjs.EWFCode.GDSettingsObjects10= [];
gdjs.EWFCode.GDSliderObjects1= [];
gdjs.EWFCode.GDSliderObjects2= [];
gdjs.EWFCode.GDSliderObjects3= [];
gdjs.EWFCode.GDSliderObjects4= [];
gdjs.EWFCode.GDSliderObjects5= [];
gdjs.EWFCode.GDSliderObjects6= [];
gdjs.EWFCode.GDSliderObjects7= [];
gdjs.EWFCode.GDSliderObjects8= [];
gdjs.EWFCode.GDSliderObjects9= [];
gdjs.EWFCode.GDSliderObjects10= [];
gdjs.EWFCode.GDInfoObjects1= [];
gdjs.EWFCode.GDInfoObjects2= [];
gdjs.EWFCode.GDInfoObjects3= [];
gdjs.EWFCode.GDInfoObjects4= [];
gdjs.EWFCode.GDInfoObjects5= [];
gdjs.EWFCode.GDInfoObjects6= [];
gdjs.EWFCode.GDInfoObjects7= [];
gdjs.EWFCode.GDInfoObjects8= [];
gdjs.EWFCode.GDInfoObjects9= [];
gdjs.EWFCode.GDInfoObjects10= [];
gdjs.EWFCode.GDTitleObjects1= [];
gdjs.EWFCode.GDTitleObjects2= [];
gdjs.EWFCode.GDTitleObjects3= [];
gdjs.EWFCode.GDTitleObjects4= [];
gdjs.EWFCode.GDTitleObjects5= [];
gdjs.EWFCode.GDTitleObjects6= [];
gdjs.EWFCode.GDTitleObjects7= [];
gdjs.EWFCode.GDTitleObjects8= [];
gdjs.EWFCode.GDTitleObjects9= [];
gdjs.EWFCode.GDTitleObjects10= [];
gdjs.EWFCode.GDPieceObjects1= [];
gdjs.EWFCode.GDPieceObjects2= [];
gdjs.EWFCode.GDPieceObjects3= [];
gdjs.EWFCode.GDPieceObjects4= [];
gdjs.EWFCode.GDPieceObjects5= [];
gdjs.EWFCode.GDPieceObjects6= [];
gdjs.EWFCode.GDPieceObjects7= [];
gdjs.EWFCode.GDPieceObjects8= [];
gdjs.EWFCode.GDPieceObjects9= [];
gdjs.EWFCode.GDPieceObjects10= [];
gdjs.EWFCode.GDPlayerColorObjects1= [];
gdjs.EWFCode.GDPlayerColorObjects2= [];
gdjs.EWFCode.GDPlayerColorObjects3= [];
gdjs.EWFCode.GDPlayerColorObjects4= [];
gdjs.EWFCode.GDPlayerColorObjects5= [];
gdjs.EWFCode.GDPlayerColorObjects6= [];
gdjs.EWFCode.GDPlayerColorObjects7= [];
gdjs.EWFCode.GDPlayerColorObjects8= [];
gdjs.EWFCode.GDPlayerColorObjects9= [];
gdjs.EWFCode.GDPlayerColorObjects10= [];
gdjs.EWFCode.GDTilesObjects1= [];
gdjs.EWFCode.GDTilesObjects2= [];
gdjs.EWFCode.GDTilesObjects3= [];
gdjs.EWFCode.GDTilesObjects4= [];
gdjs.EWFCode.GDTilesObjects5= [];
gdjs.EWFCode.GDTilesObjects6= [];
gdjs.EWFCode.GDTilesObjects7= [];
gdjs.EWFCode.GDTilesObjects8= [];
gdjs.EWFCode.GDTilesObjects9= [];
gdjs.EWFCode.GDTilesObjects10= [];
gdjs.EWFCode.GDTileColorObjects1= [];
gdjs.EWFCode.GDTileColorObjects2= [];
gdjs.EWFCode.GDTileColorObjects3= [];
gdjs.EWFCode.GDTileColorObjects4= [];
gdjs.EWFCode.GDTileColorObjects5= [];
gdjs.EWFCode.GDTileColorObjects6= [];
gdjs.EWFCode.GDTileColorObjects7= [];
gdjs.EWFCode.GDTileColorObjects8= [];
gdjs.EWFCode.GDTileColorObjects9= [];
gdjs.EWFCode.GDTileColorObjects10= [];
gdjs.EWFCode.GDButtonObjects1= [];
gdjs.EWFCode.GDButtonObjects2= [];
gdjs.EWFCode.GDButtonObjects3= [];
gdjs.EWFCode.GDButtonObjects4= [];
gdjs.EWFCode.GDButtonObjects5= [];
gdjs.EWFCode.GDButtonObjects6= [];
gdjs.EWFCode.GDButtonObjects7= [];
gdjs.EWFCode.GDButtonObjects8= [];
gdjs.EWFCode.GDButtonObjects9= [];
gdjs.EWFCode.GDButtonObjects10= [];
gdjs.EWFCode.GDTTextObjects1= [];
gdjs.EWFCode.GDTTextObjects2= [];
gdjs.EWFCode.GDTTextObjects3= [];
gdjs.EWFCode.GDTTextObjects4= [];
gdjs.EWFCode.GDTTextObjects5= [];
gdjs.EWFCode.GDTTextObjects6= [];
gdjs.EWFCode.GDTTextObjects7= [];
gdjs.EWFCode.GDTTextObjects8= [];
gdjs.EWFCode.GDTTextObjects9= [];
gdjs.EWFCode.GDTTextObjects10= [];
gdjs.EWFCode.GDTTilesObjects1= [];
gdjs.EWFCode.GDTTilesObjects2= [];
gdjs.EWFCode.GDTTilesObjects3= [];
gdjs.EWFCode.GDTTilesObjects4= [];
gdjs.EWFCode.GDTTilesObjects5= [];
gdjs.EWFCode.GDTTilesObjects6= [];
gdjs.EWFCode.GDTTilesObjects7= [];
gdjs.EWFCode.GDTTilesObjects8= [];
gdjs.EWFCode.GDTTilesObjects9= [];
gdjs.EWFCode.GDTTilesObjects10= [];
gdjs.EWFCode.GDTTileColorObjects1= [];
gdjs.EWFCode.GDTTileColorObjects2= [];
gdjs.EWFCode.GDTTileColorObjects3= [];
gdjs.EWFCode.GDTTileColorObjects4= [];
gdjs.EWFCode.GDTTileColorObjects5= [];
gdjs.EWFCode.GDTTileColorObjects6= [];
gdjs.EWFCode.GDTTileColorObjects7= [];
gdjs.EWFCode.GDTTileColorObjects8= [];
gdjs.EWFCode.GDTTileColorObjects9= [];
gdjs.EWFCode.GDTTileColorObjects10= [];
gdjs.EWFCode.GDTPlayerColorObjects1= [];
gdjs.EWFCode.GDTPlayerColorObjects2= [];
gdjs.EWFCode.GDTPlayerColorObjects3= [];
gdjs.EWFCode.GDTPlayerColorObjects4= [];
gdjs.EWFCode.GDTPlayerColorObjects5= [];
gdjs.EWFCode.GDTPlayerColorObjects6= [];
gdjs.EWFCode.GDTPlayerColorObjects7= [];
gdjs.EWFCode.GDTPlayerColorObjects8= [];
gdjs.EWFCode.GDTPlayerColorObjects9= [];
gdjs.EWFCode.GDTPlayerColorObjects10= [];
gdjs.EWFCode.GDTPieceObjects1= [];
gdjs.EWFCode.GDTPieceObjects2= [];
gdjs.EWFCode.GDTPieceObjects3= [];
gdjs.EWFCode.GDTPieceObjects4= [];
gdjs.EWFCode.GDTPieceObjects5= [];
gdjs.EWFCode.GDTPieceObjects6= [];
gdjs.EWFCode.GDTPieceObjects7= [];
gdjs.EWFCode.GDTPieceObjects8= [];
gdjs.EWFCode.GDTPieceObjects9= [];
gdjs.EWFCode.GDTPieceObjects10= [];
gdjs.EWFCode.GDTSliderObjects1= [];
gdjs.EWFCode.GDTSliderObjects2= [];
gdjs.EWFCode.GDTSliderObjects3= [];
gdjs.EWFCode.GDTSliderObjects4= [];
gdjs.EWFCode.GDTSliderObjects5= [];
gdjs.EWFCode.GDTSliderObjects6= [];
gdjs.EWFCode.GDTSliderObjects7= [];
gdjs.EWFCode.GDTSliderObjects8= [];
gdjs.EWFCode.GDTSliderObjects9= [];
gdjs.EWFCode.GDTSliderObjects10= [];
gdjs.EWFCode.GDTButtonObjects1= [];
gdjs.EWFCode.GDTButtonObjects2= [];
gdjs.EWFCode.GDTButtonObjects3= [];
gdjs.EWFCode.GDTButtonObjects4= [];
gdjs.EWFCode.GDTButtonObjects5= [];
gdjs.EWFCode.GDTButtonObjects6= [];
gdjs.EWFCode.GDTButtonObjects7= [];
gdjs.EWFCode.GDTButtonObjects8= [];
gdjs.EWFCode.GDTButtonObjects9= [];
gdjs.EWFCode.GDTButtonObjects10= [];
gdjs.EWFCode.GDZTextObjects1= [];
gdjs.EWFCode.GDZTextObjects2= [];
gdjs.EWFCode.GDZTextObjects3= [];
gdjs.EWFCode.GDZTextObjects4= [];
gdjs.EWFCode.GDZTextObjects5= [];
gdjs.EWFCode.GDZTextObjects6= [];
gdjs.EWFCode.GDZTextObjects7= [];
gdjs.EWFCode.GDZTextObjects8= [];
gdjs.EWFCode.GDZTextObjects9= [];
gdjs.EWFCode.GDZTextObjects10= [];


gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDZTextObjects2Objects = Hashtable.newFrom({"ZText": gdjs.EWFCode.GDZTextObjects2});
gdjs.EWFCode.eventsList0 = function(runtimeScene) {

};gdjs.EWFCode.eventsList1 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.systemInfo.isPreview(runtimeScene);
}
if (isConditionTrue_0) {
{gdjs.evtTools.advancedWindow.maximize(true, runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.EWFCode.GDZTextObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDZTextObjects2Objects, 1, 1, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDZTextObjects2.length ;i < len;++i) {
    gdjs.EWFCode.GDZTextObjects2[i].getBehavior("Text").setText("Made by ZeroX4 in Gdevelop (C) 2026");
}
}
{for(var i = 0, len = gdjs.EWFCode.GDZTextObjects2.length ;i < len;++i) {
    gdjs.EWFCode.GDZTextObjects2[i].getBehavior("Scale").setScale(6);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDZTextObjects2.length ;i < len;++i) {
    gdjs.EWFCode.GDZTextObjects2[i].setBitmapFontAndTextureAtlasResourceName("Assets/Font/ZeroMonogramOutline.fnt", "Assets/Font/ZeroMonogramOutlineGold.png");
}
}

{ //Subevents
gdjs.EWFCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ZText"), gdjs.EWFCode.GDZTextObjects2);
{for(var i = 0, len = gdjs.EWFCode.GDZTextObjects2.length ;i < len;++i) {
    gdjs.EWFCode.GDZTextObjects2[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraX(runtimeScene, "Settings", 0)),gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderBottom(runtimeScene, "Settings", 0) - (gdjs.EWFCode.GDZTextObjects2[i].getHeight())));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDZTextObjects2.length ;i < len;++i) {
    gdjs.EWFCode.GDZTextObjects2[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("ZText"), gdjs.EWFCode.GDZTextObjects2);
{for(var i = 0, len = gdjs.EWFCode.GDZTextObjects2.length ;i < len;++i) {
    gdjs.EWFCode.GDZTextObjects2[i].hide();
}
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Tilde");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, gdjs.evtTools.runtimeScene.getSceneName(runtimeScene), false);
}
}

}

}

};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDCloudsObjects3Objects = Hashtable.newFrom({"Clouds": gdjs.EWFCode.GDCloudsObjects3});
gdjs.EWFCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.EWFCode.GDCloudsObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDCloudsObjects3Objects, 1, 1, "Clouds");
}
}

}


};gdjs.EWFCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Clouds"), gdjs.EWFCode.GDCloudsObjects3);
{for(var i = 0, len = gdjs.EWFCode.GDCloudsObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDCloudsObjects3[i].setPosition(gdjs.evtTools.camera.getCameraBorderLeft(runtimeScene, "Clouds", 0),gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "Clouds", 0));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDCloudsObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDCloudsObjects3[i].getBehavior("Resizable").setSize(gdjs.evtTools.camera.getCameraWidth(runtimeScene, "Clouds", 0), gdjs.evtTools.camera.getCameraHeight(runtimeScene, "Clouds", 0));
}
}
}

}


};gdjs.EWFCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.EWFCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = !(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CamW").getAsNumber() == gdjs.evtTools.camera.getCameraWidth(runtimeScene, "", 0));
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = !(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CamH").getAsNumber() == gdjs.evtTools.camera.getCameraHeight(runtimeScene, "", 0));
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.EWFCode.eventsList3(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CamW").setNumber(gdjs.evtTools.camera.getCameraWidth(runtimeScene, "", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CamH").setNumber(gdjs.evtTools.camera.getCameraHeight(runtimeScene, "", 0));
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CloudsDelta").setNumber(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) * 20);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Clouds"), gdjs.EWFCode.GDCloudsObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDCloudsObjects2.length;i<l;++i) {
    if ( gdjs.EWFCode.GDCloudsObjects2[i].isOnLayer("Clouds") ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDCloudsObjects2[k] = gdjs.EWFCode.GDCloudsObjects2[i];
        ++k;
    }
}
gdjs.EWFCode.GDCloudsObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDCloudsObjects2 */
{for(var i = 0, len = gdjs.EWFCode.GDCloudsObjects2.length ;i < len;++i) {
    gdjs.EWFCode.GDCloudsObjects2[i].setXOffset(gdjs.EWFCode.GDCloudsObjects2[i].getXOffset() + (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CloudsDelta").getAsNumber()));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDCloudsObjects2.length ;i < len;++i) {
    gdjs.EWFCode.GDCloudsObjects2[i].setYOffset(gdjs.EWFCode.GDCloudsObjects2[i].getYOffset() - (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CloudsDelta").getAsNumber()));
}
}
}

}


};gdjs.EWFCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.storage.elementExistsInJSONFile("ZeroX4EWF", "Group"));
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AILevel").setNumber(2);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board").setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music").setNumber(100);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound").setNumber(100);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P1Color").setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P2Color").setNumber(9);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P3Color").setNumber(5);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P4Color").setNumber(13);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Players").setNumber(2);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardRow").setNumber(5);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardCol").setNumber(5);
}
{gdjs.evtTools.storage.writeStringInJSONFile("ZeroX4EWF", "Group", gdjs.evtTools.network.variableStructureToJSON(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.storage.elementExistsInJSONFile("ZeroX4EWF", "Group");
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readStringFromJSONFile("ZeroX4EWF", "Group", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0));
}
{gdjs.evtTools.network.jsonToVariableStructure(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0)), runtimeScene.getGame().getVariables().getFromIndex(0));
}
}

}


};gdjs.EWFCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AILevel").getAsNumber() <= 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AILevel").setNumber(2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardCol").getAsNumber() < 5);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardCol").setNumber(5);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Players").setNumber(2);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardRow").setNumber(5);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).getChild("StartMode").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber());
}
{runtimeScene.getGame().getVariables().getFromIndex(1).getChild("StartAI").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AILevel").getAsNumber());
}
{runtimeScene.getGame().getVariables().getFromIndex(1).getChild("StartBoard").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board").getAsNumber());
}
{runtimeScene.getGame().getVariables().getFromIndex(1).getChild("StartCol").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardCol").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AILevel").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() >= 2);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Players").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() + 1);
}
}

}


};gdjs.EWFCode.eventsList7 = function(runtimeScene) {

};gdjs.EWFCode.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.EWFCode.eventsList7(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("0").setString("255;0;0");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("1").setString("255;85;0");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("2").setString("255;128;0");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("3").setString("234;255;0");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("4").setString("170;255;0");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("5").setString("85;255;0");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("6").setString("0;255;213");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("7").setString("0;191;255");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("8").setString("0;128;255");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("9").setString("0;85;255");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("10").setString("43;0;255");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("11").setString("106;0;255");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("12").setString("170;0;255");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("13").setString("255;0;255");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("14").setString("255;0;170");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("15").setString("255;191;0");
}
}

}


};gdjs.EWFCode.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MoveSpeed").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ExpandDelay").setNumber(0.4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnDelay").setNumber(0.05);
}
}

}


{


gdjs.EWFCode.eventsList8(runtimeScene);
}


};gdjs.EWFCode.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileSpacing").setNumber(480);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("StartDots").setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MarginX").setNumber(420);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MarginY").setNumber(60);
}

{ //Subevents
gdjs.EWFCode.eventsList9(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList11 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CounterLayout").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextTop").setNumber(30);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextGap").setNumber(170);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextMargin").setNumber(50);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ZoneW").setNumber(250);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MarginSide").setNumber(60);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MarginTop").setNumber(240);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MarginBottom").setNumber(60);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ButtonScale").setNumber(0.3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetTime").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList12 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIDelay").setNumber(0.6);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIWait").setNumber(0.6);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BestScore").setNumber(-1);
}
}

}


};gdjs.EWFCode.eventsList13 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetGap").setNumber(220);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetScale").setNumber(0.3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetTextScale").setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetRowColors").setNumber(-220);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetRowMusic").setNumber(-20);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetRowSound").setNumber(130);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetRowRestart").setNumber(290);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetRowBack").setNumber(400);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetLabelX").setNumber(-340);
}
}

}


};gdjs.EWFCode.eventsList14 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Fill").getChild("2").setNumber(5);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Fill").getChild("3").setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Fill").getChild("4").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("UnfairDots").setNumber(2);
}
}

}


};gdjs.EWFCode.eventsList15 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CountGap").setNumber(55);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CounterScale").setNumber(6);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetMsgScale").setNumber(8);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetMsgY").setNumber(450);
}
}

}


};gdjs.EWFCode.eventsList16 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Zoom").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Index").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundAdd").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundExpand").setNumber(0);
}
}

}


};gdjs.EWFCode.eventsList17 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PickID").setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Wait").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("WaveTravel").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Expanded").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("D").setNumber(0);
}
}

}


};gdjs.EWFCode.eventsList18 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cols").setNumber(Math.max(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardRow").getAsNumber(), runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardCol").getAsNumber()));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Rows").setNumber(Math.min(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardRow").getAsNumber(), runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardCol").getAsNumber()));
}
}

}


};gdjs.EWFCode.eventsList19 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Retint").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Recount").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AudioUpdate").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Width").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Height").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Animating").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Alive").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Players").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() > 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").setNumber(2);
}
}

}


};gdjs.EWFCode.eventsList20 = function(runtimeScene) {

{


gdjs.EWFCode.eventsList10(runtimeScene);
}


{


gdjs.EWFCode.eventsList11(runtimeScene);
}


{


gdjs.EWFCode.eventsList12(runtimeScene);
}


{


gdjs.EWFCode.eventsList13(runtimeScene);
}


{


gdjs.EWFCode.eventsList14(runtimeScene);
}


{


gdjs.EWFCode.eventsList15(runtimeScene);
}


{


gdjs.EWFCode.eventsList16(runtimeScene);
}


{


gdjs.EWFCode.eventsList17(runtimeScene);
}


{


gdjs.EWFCode.eventsList18(runtimeScene);
}


{


gdjs.EWFCode.eventsList19(runtimeScene);
}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTileColorObjects3Objects = Hashtable.newFrom({"TileColor": gdjs.EWFCode.GDTileColorObjects3});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTilesObjects3Objects = Hashtable.newFrom({"Tiles": gdjs.EWFCode.GDTilesObjects3});
gdjs.EWFCode.eventsList21 = function(runtimeScene) {

};gdjs.EWFCode.eventsList22 = function(runtimeScene) {

{


const repeatCount3 = runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Rows").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cols").getAsNumber();
for (let repeatIndex3 = 0;repeatIndex3 < repeatCount3;++repeatIndex3) {
gdjs.EWFCode.GDTileColorObjects3.length = 0;

gdjs.EWFCode.GDTilesObjects3.length = 0;


let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Col").setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Index").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cols").getAsNumber()));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Row").setNumber(Math.floor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Index").getAsNumber() / runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cols").getAsNumber()));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("X").setNumber(gdjs.evtTools.common.trunc((runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Col").getAsNumber() - (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cols").getAsNumber() - 1) / 2) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileSpacing").getAsNumber()));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Y").setNumber(gdjs.evtTools.common.trunc((runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Row").getAsNumber() - (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Rows").getAsNumber() - 1) / 2) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileSpacing").getAsNumber()));
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTileColorObjects3Objects, 0, 0, "");
}
{for(var i = 0, len = gdjs.EWFCode.GDTileColorObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTileColorObjects3[i].setCenterPositionInScene(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("X").getAsNumber(),runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Y").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTileColorObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTileColorObjects3[i].setZOrder(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTileColorObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTileColorObjects3[i].setColor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("15").getAsString());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTileColorObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTileColorObjects3[i].returnVariable(gdjs.EWFCode.GDTileColorObjects3[i].getVariables().getFromIndex(0).getChild("ID")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Index").getAsNumber());
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTilesObjects3Objects, 0, 0, "");
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects3[i].setCenterPositionInScene(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("X").getAsNumber(),runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Y").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects3[i].setZOrder(2);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects3[i].returnVariable(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("ID")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Index").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects3[i].returnVariable(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Col")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Col").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects3[i].returnVariable(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Row")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Row").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects3[i].returnVariable(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Dots")).setNumber(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects3[i].returnVariable(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Owner")).setNumber(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Index").add(1);
}
}
}

}


};gdjs.EWFCode.eventsList23 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Index").setNumber(0);
}

{ //Subevents
gdjs.EWFCode.eventsList22(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTilesObjects6Objects = Hashtable.newFrom({"Tiles": gdjs.EWFCode.GDTilesObjects6});
gdjs.EWFCode.eventsList24 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects6);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects6.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects6[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects6[i].getVariables().getFromIndex(0).getChild("Owner")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects6[k] = gdjs.EWFCode.GDTilesObjects6[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects6.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTilesObjects6Objects);
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects6 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects6[i].returnVariable(gdjs.EWFCode.GDTilesObjects6[i].getVariables().getFromIndex(0).getChild("Owner")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FP").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects6[i].returnVariable(gdjs.EWFCode.GDTilesObjects6[i].getVariables().getFromIndex(0).getChild("Dots")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PlaceDots").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects6[i].returnVariable(gdjs.EWFCode.GDTilesObjects6[i].getVariables().getFromIndex(0).getChild("Changed")).setNumber(1);
}
}
}

}


};gdjs.EWFCode.eventsList25 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PlaceDots").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FP").getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PlaceDots").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("UnfairDots").getAsNumber());
}
}

}


{


const repeatCount5 = runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FillN").getAsNumber();
for (let repeatIndex5 = 0;repeatIndex5 < repeatCount5;++repeatIndex5) {

let isConditionTrue_0 = false;
if (true)
{

{ //Subevents: 
gdjs.EWFCode.eventsList24(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FP").add(1);
}
}

}


};gdjs.EWFCode.eventsList26 = function(runtimeScene) {

{


const repeatCount3 = runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber();
for (let repeatIndex3 = 0;repeatIndex3 < repeatCount3;++repeatIndex3) {

let isConditionTrue_0 = false;
if (true)
{

{ //Subevents: 
gdjs.EWFCode.eventsList25(runtimeScene);} //Subevents end.
}
}

}


};gdjs.EWFCode.eventsList27 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board").getAsNumber() >= 1);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FP").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FillN").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Fill").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumberOrString()).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}

{ //Subevents
gdjs.EWFCode.eventsList26(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList28 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Width").getAsNumber() != gdjs.evtTools.camera.getCameraWidth(runtimeScene, "Text", 0));
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Height").getAsNumber() != gdjs.evtTools.camera.getCameraHeight(runtimeScene, "Text", 0));
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Width").setNumber(gdjs.evtTools.camera.getCameraWidth(runtimeScene, "Text", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Height").setNumber(gdjs.evtTools.camera.getCameraHeight(runtimeScene, "Text", 0));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BoardW").setNumber((runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cols").getAsNumber() - 1) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileSpacing").getAsNumber() + 500);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BoardH").setNumber((runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Rows").getAsNumber() - 1) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileSpacing").getAsNumber() + 500);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Zoom").setNumber(Math.min((runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Width").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MarginSide").getAsNumber() * 2) / runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BoardW").getAsNumber(), (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Height").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MarginTop").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MarginBottom").getAsNumber()) / runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BoardH").getAsNumber()));
}
{gdjs.evtTools.camera.setCameraX(runtimeScene, 0, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.common.trunc(-((runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MarginTop").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MarginBottom").getAsNumber())) / 2 / runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Zoom").getAsNumber()), "", 0);
}
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Zoom").getAsNumber(), "", 0);
}
}

}


};gdjs.EWFCode.eventsList29 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dt").setNumber(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsOpen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dt").setNumber(0);
}
}

}


};gdjs.EWFCode.eventsList30 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsOpen").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsShown").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TBuild").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TClear").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TOverlay").setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsOpen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsShown").getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsShown").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TBuild").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TOverlay").setNumber(1);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").setNumber(0);
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "Text");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsOpen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsShown").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsShown").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TClear").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TOverlay").setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").setNumber(1);
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "Text");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Retint").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Recount").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AudioUpdate").setNumber(1);
}
{gdjs.evtTools.storage.writeStringInJSONFile("ZeroX4EWF", "Group", gdjs.evtTools.network.variableStructureToJSON(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
}

}


};gdjs.EWFCode.eventsList31 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() <= 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber() != 2);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Owner")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
}
}
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects4 */
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PickID").setNumber(((gdjs.EWFCode.GDTilesObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects4[0].getVariables()).getFromIndex(0).getChild("ID").getAsNumber());
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() <= 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber() != 2);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects3[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects3[k] = gdjs.EWFCode.GDTilesObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects3[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Owner")) == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects3[k] = gdjs.EWFCode.GDTilesObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects3.length = k;
}
}
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects3 */
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PickID").setNumber(((gdjs.EWFCode.GDTilesObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects3[0].getVariables()).getFromIndex(0).getChild("ID").getAsNumber());
}
}

}


};gdjs.EWFCode.eventsList32 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("1").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("2").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").setNumber(2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("3").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").setNumber(3);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("4").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").setNumber(4);
}
}

}


};gdjs.EWFCode.eventsList33 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurCount").getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber()) + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Retint").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList34 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurCount").getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber()) + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Retint").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList35 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurCount").getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber()) + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Retint").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList36 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Alive").getAsNumber() == 1);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Recount").setNumber(1);
}

{ //Subevents
gdjs.EWFCode.eventsList32(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurCount").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumberOrString()).getAsNumber());
}

{ //Subevents
gdjs.EWFCode.eventsList33(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurCount").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumberOrString()).getAsNumber());
}

{ //Subevents
gdjs.EWFCode.eventsList34(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurCount").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumberOrString()).getAsNumber());
}

{ //Subevents
gdjs.EWFCode.eventsList35(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").setNumber(0);
}
}

}


};gdjs.EWFCode.eventsList37 = function(runtimeScene) {

};gdjs.EWFCode.eventsList38 = function(runtimeScene) {

};gdjs.EWFCode.eventsList39 = function(runtimeScene) {

};gdjs.EWFCode.eventsList40 = function(runtimeScene) {

};gdjs.EWFCode.eventsList41 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dist").getAsNumber() <= 4);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.EWFCode.GDTilesObjects7, gdjs.EWFCode.GDTilesObjects8);

{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects8[i].returnVariable(gdjs.EWFCode.GDTilesObjects8[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(2);
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects7, gdjs.EWFCode.GDTilesObjects8);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() >= 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dist").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects8.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects8[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects8[i].getVariables().getFromIndex(0).getChild("Dots")) == 3 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects8[k] = gdjs.EWFCode.GDTilesObjects8[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects8.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber() == 3);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects8 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects8[i].returnVariable(gdjs.EWFCode.GDTilesObjects8[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(20);
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects7, gdjs.EWFCode.GDTilesObjects8);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() >= 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dist").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects8.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects8[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects8[i].getVariables().getFromIndex(0).getChild("Dots")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects8[k] = gdjs.EWFCode.GDTilesObjects8[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects8.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects8.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects8[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects8[i].getVariables().getFromIndex(0).getChild("Score")) < 10 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects8[k] = gdjs.EWFCode.GDTilesObjects8[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects8.length = k;
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects8 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects8[i].returnVariable(gdjs.EWFCode.GDTilesObjects8[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(10);
}
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").add(1);
}
}

}


};gdjs.EWFCode.eventsList42 = function(runtimeScene) {

{


const repeatCount7 = runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnN").getAsNumber();
for (let repeatIndex7 = 0;repeatIndex7 < repeatCount7;++repeatIndex7) {
gdjs.copyArray(gdjs.EWFCode.GDTilesObjects5, gdjs.EWFCode.GDTilesObjects7);


let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dist").setNumber((((gdjs.EWFCode.GDTilesObjects7.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects7[0].getVariables()).getFromIndex(0).getChild("Col").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnC").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber()) * (((gdjs.EWFCode.GDTilesObjects7.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects7[0].getVariables()).getFromIndex(0).getChild("Col").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnC").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber()) + (((gdjs.EWFCode.GDTilesObjects7.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects7[0].getVariables()).getFromIndex(0).getChild("Row").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnR").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber()) * (((gdjs.EWFCode.GDTilesObjects7.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects7[0].getVariables()).getFromIndex(0).getChild("Row").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnR").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber()));
}

{ //Subevents: 
gdjs.EWFCode.eventsList41(runtimeScene);} //Subevents end.
}
}

}


};gdjs.EWFCode.eventsList43 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects5, gdjs.EWFCode.GDTilesObjects6);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects6.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects6[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects6[i].getVariables().getFromIndex(0).getChild("Score")) > runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BestScore").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects6[k] = gdjs.EWFCode.GDTilesObjects6[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects6.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects6 */
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BestScore").setNumber(((gdjs.EWFCode.GDTilesObjects6.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects6[0].getVariables()).getFromIndex(0).getChild("Score").getAsNumber());
}
}

}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTilesObjects3Objects = Hashtable.newFrom({"Tiles": gdjs.EWFCode.GDTilesObjects3});
gdjs.EWFCode.eventsList44 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects4);

for (gdjs.EWFCode.forEachIndex5 = 0;gdjs.EWFCode.forEachIndex5 < gdjs.EWFCode.GDTilesObjects4.length;++gdjs.EWFCode.forEachIndex5) {
gdjs.EWFCode.GDTilesObjects5.length = 0;


gdjs.EWFCode.forEachTemporary5 = gdjs.EWFCode.GDTilesObjects4[gdjs.EWFCode.forEachIndex5];
gdjs.EWFCode.GDTilesObjects5.push(gdjs.EWFCode.forEachTemporary5);
let isConditionTrue_0 = false;
if (true) {
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects5[i].returnVariable(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(-1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects5[i].returnVariable(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("D2")).setNumber(0);
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects4);

for (gdjs.EWFCode.forEachIndex5 = 0;gdjs.EWFCode.forEachIndex5 < gdjs.EWFCode.GDTilesObjects4.length;++gdjs.EWFCode.forEachIndex5) {
gdjs.EWFCode.GDTilesObjects5.length = 0;


gdjs.EWFCode.forEachTemporary5 = gdjs.EWFCode.GDTilesObjects4[gdjs.EWFCode.forEachIndex5];
gdjs.EWFCode.GDTilesObjects5.push(gdjs.EWFCode.forEachTemporary5);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects5[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Owner")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects5[k] = gdjs.EWFCode.GDTilesObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects5.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnC").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnN").getAsNumberOrString()).setNumber(((gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects5[0].getVariables()).getFromIndex(0).getChild("Col").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnR").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnN").getAsNumberOrString()).setNumber(((gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects5[0].getVariables()).getFromIndex(0).getChild("Row").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnN").getAsNumberOrString()).setNumber(((gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects5[0].getVariables()).getFromIndex(0).getChild("Dots").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnN").add(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects4);

for (gdjs.EWFCode.forEachIndex5 = 0;gdjs.EWFCode.forEachIndex5 < gdjs.EWFCode.GDTilesObjects4.length;++gdjs.EWFCode.forEachIndex5) {
gdjs.EWFCode.GDTilesObjects5.length = 0;


gdjs.EWFCode.forEachTemporary5 = gdjs.EWFCode.GDTilesObjects4[gdjs.EWFCode.forEachIndex5];
gdjs.EWFCode.GDTilesObjects5.push(gdjs.EWFCode.forEachTemporary5);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects5[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Owner")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects5[k] = gdjs.EWFCode.GDTilesObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects5.length = k;
}
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects5[i].returnVariable(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects5[i].returnVariable(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("D2")).setNumber((gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Col").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnC").getChild(0).getAsNumber()) * (gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Col").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnC").getChild(0).getAsNumber()) + (gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Row").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnR").getChild(0).getAsNumber()) * (gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Row").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnR").getChild(0).getAsNumber()));
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects4);

for (gdjs.EWFCode.forEachIndex5 = 0;gdjs.EWFCode.forEachIndex5 < gdjs.EWFCode.GDTilesObjects4.length;++gdjs.EWFCode.forEachIndex5) {
gdjs.EWFCode.GDTilesObjects5.length = 0;


gdjs.EWFCode.forEachTemporary5 = gdjs.EWFCode.GDTilesObjects4[gdjs.EWFCode.forEachIndex5];
gdjs.EWFCode.GDTilesObjects5.push(gdjs.EWFCode.forEachTemporary5);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects5[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Owner")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects5[k] = gdjs.EWFCode.GDTilesObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects5[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("D2")) >= 4 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects5[k] = gdjs.EWFCode.GDTilesObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects5.length = k;
}
}
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects5[i].returnVariable(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(2);
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects4);

for (gdjs.EWFCode.forEachIndex5 = 0;gdjs.EWFCode.forEachIndex5 < gdjs.EWFCode.GDTilesObjects4.length;++gdjs.EWFCode.forEachIndex5) {
gdjs.EWFCode.GDTilesObjects5.length = 0;


gdjs.EWFCode.forEachTemporary5 = gdjs.EWFCode.GDTilesObjects4[gdjs.EWFCode.forEachIndex5];
gdjs.EWFCode.GDTilesObjects5.push(gdjs.EWFCode.forEachTemporary5);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects5[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Owner")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects5[k] = gdjs.EWFCode.GDTilesObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects5.length = k;
}
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects5[i].returnVariable(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").setNumber(0);
}

{ //Subevents: 
gdjs.EWFCode.eventsList42(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects4);

for (gdjs.EWFCode.forEachIndex5 = 0;gdjs.EWFCode.forEachIndex5 < gdjs.EWFCode.GDTilesObjects4.length;++gdjs.EWFCode.forEachIndex5) {
gdjs.EWFCode.GDTilesObjects5.length = 0;


gdjs.EWFCode.forEachTemporary5 = gdjs.EWFCode.GDTilesObjects4[gdjs.EWFCode.forEachIndex5];
gdjs.EWFCode.GDTilesObjects5.push(gdjs.EWFCode.forEachTemporary5);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.EWFCode.eventsList43(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BestScore").getAsNumber() >= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects3[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Score")) == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BestScore").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects3[k] = gdjs.EWFCode.GDTilesObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTilesObjects3Objects);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects3 */
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PickID").setNumber(((gdjs.EWFCode.GDTilesObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects3[0].getVariables()).getFromIndex(0).getChild("ID").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIWait").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIDelay").getAsNumber());
}
}

}


};gdjs.EWFCode.eventsList45 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() != 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() != 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber() != 2);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() <= 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIWait").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIDelay").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIWait").getAsNumber() > 0);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIWait").sub(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dt").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsOpen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIWait").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PickID").getAsNumber() < 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BestScore").setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnN").setNumber(0);
}

{ //Subevents
gdjs.EWFCode.eventsList44(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList46 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects2, gdjs.EWFCode.GDTilesObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects3[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Owner")) != 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects3[k] = gdjs.EWFCode.GDTilesObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects3 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects3[i].returnVariable(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Dots")).add(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects3[i].returnVariable(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Changed")).setNumber(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundAdd").setNumber(1);
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects2, gdjs.EWFCode.GDTilesObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects3[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Owner")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects3[k] = gdjs.EWFCode.GDTilesObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects3 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects3[i].returnVariable(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Dots")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("StartDots").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects3[i].returnVariable(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Owner")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects3[i].returnVariable(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Changed")).setNumber(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundAdd").setNumber(1);
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects2, gdjs.EWFCode.GDTilesObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects3[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Dots")) >= 4 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects3[k] = gdjs.EWFCode.GDTilesObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects3.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Wait").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ExpandDelay").getAsNumber());
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects2, gdjs.EWFCode.GDTilesObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects3[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Dots")) < 4 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects3[k] = gdjs.EWFCode.GDTilesObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects3.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber()) + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PickID").setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Retint").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Recount").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList47 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PickID").getAsNumber() >= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects2.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects2[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects2[i].getVariables().getFromIndex(0).getChild("ID")) == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PickID").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects2[k] = gdjs.EWFCode.GDTilesObjects2[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects2.length = k;
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.EWFCode.eventsList46(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList48 = function(runtimeScene) {

{


gdjs.EWFCode.eventsList31(runtimeScene);
}


{


gdjs.EWFCode.eventsList36(runtimeScene);
}


{


gdjs.EWFCode.eventsList45(runtimeScene);
}


{


gdjs.EWFCode.eventsList47(runtimeScene);
}


};gdjs.EWFCode.eventsList49 = function(runtimeScene) {

};gdjs.EWFCode.eventsList50 = function(runtimeScene) {

};gdjs.EWFCode.eventsList51 = function(runtimeScene) {

};gdjs.EWFCode.eventsList52 = function(runtimeScene) {

};gdjs.EWFCode.eventsList53 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dist").getAsNumber() <= 4);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.EWFCode.GDTilesObjects6, gdjs.EWFCode.GDTilesObjects7);

{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects7[i].returnVariable(gdjs.EWFCode.GDTilesObjects7[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(2);
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects6, gdjs.EWFCode.GDTilesObjects7);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() >= 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dist").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects7.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects7[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects7[i].getVariables().getFromIndex(0).getChild("Dots")) == 3 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects7[k] = gdjs.EWFCode.GDTilesObjects7[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects7.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber() == 3);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects7 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects7[i].returnVariable(gdjs.EWFCode.GDTilesObjects7[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(20);
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects6, gdjs.EWFCode.GDTilesObjects7);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() >= 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dist").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects7.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects7[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects7[i].getVariables().getFromIndex(0).getChild("Dots")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects7[k] = gdjs.EWFCode.GDTilesObjects7[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects7.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects7.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects7[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects7[i].getVariables().getFromIndex(0).getChild("Score")) < 10 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects7[k] = gdjs.EWFCode.GDTilesObjects7[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects7.length = k;
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects7 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects7[i].returnVariable(gdjs.EWFCode.GDTilesObjects7[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(10);
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects6, gdjs.EWFCode.GDTilesObjects7);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() >= 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dist").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects7.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects7[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects7[i].getVariables().getFromIndex(0).getChild("Dots")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects7[k] = gdjs.EWFCode.GDTilesObjects7[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects7.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber() == 3);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects7 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects7[i].returnVariable(gdjs.EWFCode.GDTilesObjects7[i].getVariables().getFromIndex(0).getChild("Danger")).setNumber(1);
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects6, gdjs.EWFCode.GDTilesObjects7);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() >= 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dist").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects7.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects7[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects7[i].getVariables().getFromIndex(0).getChild("Dots")) == 3 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects7[k] = gdjs.EWFCode.GDTilesObjects7[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects7.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects7 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects7[i].returnVariable(gdjs.EWFCode.GDTilesObjects7[i].getVariables().getFromIndex(0).getChild("Claim")).add(1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").add(1);
}
}

}


};gdjs.EWFCode.eventsList54 = function(runtimeScene) {

{


const repeatCount6 = runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnN").getAsNumber();
for (let repeatIndex6 = 0;repeatIndex6 < repeatCount6;++repeatIndex6) {
gdjs.copyArray(gdjs.EWFCode.GDTilesObjects4, gdjs.EWFCode.GDTilesObjects6);


let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dist").setNumber((((gdjs.EWFCode.GDTilesObjects6.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects6[0].getVariables()).getFromIndex(0).getChild("Col").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnC").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber()) * (((gdjs.EWFCode.GDTilesObjects6.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects6[0].getVariables()).getFromIndex(0).getChild("Col").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnC").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber()) + (((gdjs.EWFCode.GDTilesObjects6.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects6[0].getVariables()).getFromIndex(0).getChild("Row").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnR").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber()) * (((gdjs.EWFCode.GDTilesObjects6.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects6[0].getVariables()).getFromIndex(0).getChild("Row").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnR").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber()));
}

{ //Subevents: 
gdjs.EWFCode.eventsList53(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects4, gdjs.EWFCode.GDTilesObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() >= 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects5[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Danger")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects5[k] = gdjs.EWFCode.GDTilesObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects5.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects5[i].returnVariable(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(0);
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects4, gdjs.EWFCode.GDTilesObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() >= 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects5[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Claim")) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects5[k] = gdjs.EWFCode.GDTilesObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects5.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects5[i].returnVariable(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(25 + 10 * gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Claim").getAsNumber());
}
}
}

}


};gdjs.EWFCode.eventsList55 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects4, gdjs.EWFCode.GDTilesObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects5[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Score")) > runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BestScore").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects5[k] = gdjs.EWFCode.GDTilesObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects5 */
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BestScore").setNumber(((gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects5[0].getVariables()).getFromIndex(0).getChild("Score").getAsNumber());
}
}

}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTilesObjects2Objects = Hashtable.newFrom({"Tiles": gdjs.EWFCode.GDTilesObjects2});
gdjs.EWFCode.eventsList56 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
if (true) {
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(-1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("D2")).setNumber(0);
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Owner")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnC").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnN").getAsNumberOrString()).setNumber(((gdjs.EWFCode.GDTilesObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects4[0].getVariables()).getFromIndex(0).getChild("Col").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnR").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnN").getAsNumberOrString()).setNumber(((gdjs.EWFCode.GDTilesObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects4[0].getVariables()).getFromIndex(0).getChild("Row").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnN").getAsNumberOrString()).setNumber(((gdjs.EWFCode.GDTilesObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects4[0].getVariables()).getFromIndex(0).getChild("Dots").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnN").add(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Owner")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
}
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("D2")).setNumber((gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Col").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnC").getChild(0).getAsNumber()) * (gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Col").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnC").getChild(0).getAsNumber()) + (gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Row").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnR").getChild(0).getAsNumber()) * (gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Row").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnR").getChild(0).getAsNumber()));
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Owner")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("D2")) >= 4 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
}
}
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(2);
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Owner")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
}
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Score")).setNumber(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Danger")).setNumber(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Claim")).setNumber(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").setNumber(0);
}

{ //Subevents: 
gdjs.EWFCode.eventsList54(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.EWFCode.eventsList55(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BestScore").getAsNumber() >= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects2.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects2[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects2[i].getVariables().getFromIndex(0).getChild("Score")) == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BestScore").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects2[k] = gdjs.EWFCode.GDTilesObjects2[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTilesObjects2Objects);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects2 */
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PickID").setNumber(((gdjs.EWFCode.GDTilesObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects2[0].getVariables()).getFromIndex(0).getChild("ID").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIWait").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIDelay").getAsNumber());
}
}

}


};gdjs.EWFCode.eventsList57 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() != 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() != 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber() != 2);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() <= 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIWait").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIDelay").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIWait").getAsNumber() > 0);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIWait").sub(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dt").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsOpen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIWait").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PickID").getAsNumber() < 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BestScore").setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("EnN").setNumber(0);
}

{ //Subevents
gdjs.EWFCode.eventsList56(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList58 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Animating").setNumber(0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Piece"), gdjs.EWFCode.GDPieceObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPieceObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPieceObjects3[i].getVariableNumber(gdjs.EWFCode.GDPieceObjects3[i].getVariables().getFromIndex(0).getChild("Fly")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPieceObjects3[k] = gdjs.EWFCode.GDPieceObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDPieceObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPieceObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPieceObjects3[i].getBehavior("Animation").getAnimationIndex() > 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPieceObjects3[k] = gdjs.EWFCode.GDPieceObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDPieceObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPieceObjects3.length;i<l;++i) {
    if ( !(gdjs.EWFCode.GDPieceObjects3[i].getBehavior("Animation").hasAnimationEnded()) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPieceObjects3[k] = gdjs.EWFCode.GDPieceObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDPieceObjects3.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Animating").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList59 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Wait").getAsNumber() > 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Wait").sub(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dt").getAsNumber());
}
}

}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDPlayerColorObjects8Objects = Hashtable.newFrom({"PlayerColor": gdjs.EWFCode.GDPlayerColorObjects8});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDPieceObjects8Objects = Hashtable.newFrom({"Piece": gdjs.EWFCode.GDPieceObjects8});
gdjs.EWFCode.eventsList60 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCol").getAsNumber() < 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCol").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cols").getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TRow").getAsNumber() < 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TRow").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Rows").getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TID").setNumber(-1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TID").getAsNumber() >= 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.EWFCode.GDTilesObjects7, gdjs.EWFCode.GDTilesObjects8);

gdjs.EWFCode.GDPieceObjects8.length = 0;

gdjs.EWFCode.GDPlayerColorObjects8.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDPlayerColorObjects8Objects, 0, 0, "");
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects8[i].setCenterPositionInScene(gdjs.evtTools.common.trunc((( gdjs.EWFCode.GDTilesObjects8.length === 0 ) ? 0 :gdjs.EWFCode.GDTilesObjects8[0].getCenterXInScene())),gdjs.evtTools.common.trunc((( gdjs.EWFCode.GDTilesObjects8.length === 0 ) ? 0 :gdjs.EWFCode.GDTilesObjects8[0].getCenterYInScene())));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects8[i].setZOrder(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FlyZ").getAsNumber() - 0.1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects8[i].setColor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumberOrString()).getAsString());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects8[i].returnVariable(gdjs.EWFCode.GDPlayerColorObjects8[i].getVariables().getFromIndex(0).getChild("Fly")).setNumber(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects8[i].returnVariable(gdjs.EWFCode.GDPlayerColorObjects8[i].getVariables().getFromIndex(0).getChild("SX")).setNumber(gdjs.evtTools.common.trunc((( gdjs.EWFCode.GDTilesObjects8.length === 0 ) ? 0 :gdjs.EWFCode.GDTilesObjects8[0].getCenterXInScene())));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects8[i].returnVariable(gdjs.EWFCode.GDPlayerColorObjects8[i].getVariables().getFromIndex(0).getChild("SY")).setNumber(gdjs.evtTools.common.trunc((( gdjs.EWFCode.GDTilesObjects8.length === 0 ) ? 0 :gdjs.EWFCode.GDTilesObjects8[0].getCenterYInScene())));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects8[i].returnVariable(gdjs.EWFCode.GDPlayerColorObjects8[i].getVariables().getFromIndex(0).getChild("DX")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("DX").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects8[i].returnVariable(gdjs.EWFCode.GDPlayerColorObjects8[i].getVariables().getFromIndex(0).getChild("DY")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("DY").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects8[i].returnVariable(gdjs.EWFCode.GDPlayerColorObjects8[i].getVariables().getFromIndex(0).getChild("TID")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TID").getAsNumber());
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDPieceObjects8Objects, 0, 0, "");
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects8[i].setCenterPositionInScene(gdjs.evtTools.common.trunc((( gdjs.EWFCode.GDTilesObjects8.length === 0 ) ? 0 :gdjs.EWFCode.GDTilesObjects8[0].getCenterXInScene())),gdjs.evtTools.common.trunc((( gdjs.EWFCode.GDTilesObjects8.length === 0 ) ? 0 :gdjs.EWFCode.GDTilesObjects8[0].getCenterYInScene())));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects8[i].setZOrder(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FlyZ").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects8[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects8[i].returnVariable(gdjs.EWFCode.GDPieceObjects8[i].getVariables().getFromIndex(0).getChild("Fly")).setNumber(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects8[i].returnVariable(gdjs.EWFCode.GDPieceObjects8[i].getVariables().getFromIndex(0).getChild("SX")).setNumber(gdjs.evtTools.common.trunc((( gdjs.EWFCode.GDTilesObjects8.length === 0 ) ? 0 :gdjs.EWFCode.GDTilesObjects8[0].getCenterXInScene())));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects8[i].returnVariable(gdjs.EWFCode.GDPieceObjects8[i].getVariables().getFromIndex(0).getChild("SY")).setNumber(gdjs.evtTools.common.trunc((( gdjs.EWFCode.GDTilesObjects8.length === 0 ) ? 0 :gdjs.EWFCode.GDTilesObjects8[0].getCenterYInScene())));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects8[i].returnVariable(gdjs.EWFCode.GDPieceObjects8[i].getVariables().getFromIndex(0).getChild("DX")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("DX").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects8[i].returnVariable(gdjs.EWFCode.GDPieceObjects8[i].getVariables().getFromIndex(0).getChild("DY")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("DY").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects8.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects8[i].returnVariable(gdjs.EWFCode.GDPieceObjects8[i].getVariables().getFromIndex(0).getChild("TID")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TID").getAsNumber());
}
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("D").add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FlyZ").add(1);
}
}

}


};gdjs.EWFCode.eventsList61 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("D").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Expanded").add(1);
}
}

}


{


const repeatCount7 = 4;
for (let repeatIndex7 = 0;repeatIndex7 < repeatCount7;++repeatIndex7) {
gdjs.copyArray(gdjs.EWFCode.GDTilesObjects5, gdjs.EWFCode.GDTilesObjects7);


let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("DX").setNumber((1 - gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("D").getAsNumber(), 2)) * (1 - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("D").getAsNumber()));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("DY").setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("D").getAsNumber(), 2) * (2 - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("D").getAsNumber()));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCol").setNumber(((gdjs.EWFCode.GDTilesObjects7.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects7[0].getVariables()).getFromIndex(0).getChild("Col").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("DX").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TRow").setNumber(((gdjs.EWFCode.GDTilesObjects7.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects7[0].getVariables()).getFromIndex(0).getChild("Row").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("DY").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TID").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TRow").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cols").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCol").getAsNumber());
}

{ //Subevents: 
gdjs.EWFCode.eventsList60(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.EWFCode.GDTilesObjects5, gdjs.EWFCode.GDTilesObjects6);

{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects6[i].returnVariable(gdjs.EWFCode.GDTilesObjects6[i].getVariables().getFromIndex(0).getChild("Dots")).setNumber(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects6[i].returnVariable(gdjs.EWFCode.GDTilesObjects6[i].getVariables().getFromIndex(0).getChild("Owner")).setNumber(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects6[i].returnVariable(gdjs.EWFCode.GDTilesObjects6[i].getVariables().getFromIndex(0).getChild("Changed")).setNumber(1);
}
}
}

}


};gdjs.EWFCode.eventsList62 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects4);

for (gdjs.EWFCode.forEachIndex5 = 0;gdjs.EWFCode.forEachIndex5 < gdjs.EWFCode.GDTilesObjects4.length;++gdjs.EWFCode.forEachIndex5) {
gdjs.EWFCode.GDTilesObjects5.length = 0;


gdjs.EWFCode.forEachTemporary5 = gdjs.EWFCode.GDTilesObjects4[gdjs.EWFCode.forEachIndex5];
gdjs.EWFCode.GDTilesObjects5.push(gdjs.EWFCode.forEachTemporary5);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects5[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Dots")) >= 4 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects5[k] = gdjs.EWFCode.GDTilesObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects5.length = k;
if (isConditionTrue_0) {

{ //Subevents: 
gdjs.EWFCode.eventsList61(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Expanded").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("WaveTravel").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundExpand").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Retint").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList63 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Wait").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Animating").getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Expanded").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FlyZ").setNumber(10);
}

{ //Subevents
gdjs.EWFCode.eventsList62(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList64 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Wait").getAsNumber() > 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Wait").sub(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dt").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Wait").getAsNumber() <= 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber()) + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Retint").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnCheck").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList65 = function(runtimeScene) {

{


gdjs.EWFCode.eventsList58(runtimeScene);
}


{


gdjs.EWFCode.eventsList59(runtimeScene);
}


{


gdjs.EWFCode.eventsList63(runtimeScene);
}


{


gdjs.EWFCode.eventsList64(runtimeScene);
}


};gdjs.EWFCode.eventsList66 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("WaveTravel").add(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MoveSpeed").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileSpacing").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Dt").getAsNumber());
}
}

}


};gdjs.EWFCode.eventsList67 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PlayerColor"), gdjs.EWFCode.GDPlayerColorObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPlayerColorObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPlayerColorObjects4[i].getVariableNumber(gdjs.EWFCode.GDPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("Fly")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPlayerColorObjects4[k] = gdjs.EWFCode.GDPlayerColorObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDPlayerColorObjects4.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDPlayerColorObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects4[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(gdjs.EWFCode.GDPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("SX").getAsNumber() + gdjs.EWFCode.GDPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("DX").getAsNumber() * Math.min(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("WaveTravel").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileSpacing").getAsNumber())),gdjs.evtTools.common.trunc(gdjs.EWFCode.GDPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("SY").getAsNumber() + gdjs.EWFCode.GDPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("DY").getAsNumber() * Math.min(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("WaveTravel").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileSpacing").getAsNumber())));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Piece"), gdjs.EWFCode.GDPieceObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPieceObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPieceObjects3[i].getVariableNumber(gdjs.EWFCode.GDPieceObjects3[i].getVariables().getFromIndex(0).getChild("Fly")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPieceObjects3[k] = gdjs.EWFCode.GDPieceObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDPieceObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDPieceObjects3 */
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects3[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(gdjs.EWFCode.GDPieceObjects3[i].getVariables().getFromIndex(0).getChild("SX").getAsNumber() + gdjs.EWFCode.GDPieceObjects3[i].getVariables().getFromIndex(0).getChild("DX").getAsNumber() * Math.min(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("WaveTravel").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileSpacing").getAsNumber())),gdjs.evtTools.common.trunc(gdjs.EWFCode.GDPieceObjects3[i].getVariables().getFromIndex(0).getChild("SY").getAsNumber() + gdjs.EWFCode.GDPieceObjects3[i].getVariables().getFromIndex(0).getChild("DY").getAsNumber() * Math.min(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("WaveTravel").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileSpacing").getAsNumber())));
}
}
}

}


};gdjs.EWFCode.eventsList68 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.EWFCode.GDPlayerColorObjects5, gdjs.EWFCode.GDPlayerColorObjects6);

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects6);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects6.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects6[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects6[i].getVariables().getFromIndex(0).getChild("ID")) == ((gdjs.EWFCode.GDPlayerColorObjects6.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDPlayerColorObjects6[0].getVariables()).getFromIndex(0).getChild("TID").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects6[k] = gdjs.EWFCode.GDTilesObjects6[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects6.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects6 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects6[i].returnVariable(gdjs.EWFCode.GDTilesObjects6[i].getVariables().getFromIndex(0).getChild("Add")).add(1);
}
}
}

}


};gdjs.EWFCode.eventsList69 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Pending").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Recount").setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PlayerColor"), gdjs.EWFCode.GDPlayerColorObjects4);

for (gdjs.EWFCode.forEachIndex5 = 0;gdjs.EWFCode.forEachIndex5 < gdjs.EWFCode.GDPlayerColorObjects4.length;++gdjs.EWFCode.forEachIndex5) {
gdjs.EWFCode.GDPlayerColorObjects5.length = 0;


gdjs.EWFCode.forEachTemporary5 = gdjs.EWFCode.GDPlayerColorObjects4[gdjs.EWFCode.forEachIndex5];
gdjs.EWFCode.GDPlayerColorObjects5.push(gdjs.EWFCode.forEachTemporary5);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPlayerColorObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPlayerColorObjects5[i].getVariableNumber(gdjs.EWFCode.GDPlayerColorObjects5[i].getVariables().getFromIndex(0).getChild("Fly")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPlayerColorObjects5[k] = gdjs.EWFCode.GDPlayerColorObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDPlayerColorObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPlayerColorObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPlayerColorObjects5[i].getVariableNumber(gdjs.EWFCode.GDPlayerColorObjects5[i].getVariables().getFromIndex(0).getChild("TID")) >= 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPlayerColorObjects5[k] = gdjs.EWFCode.GDPlayerColorObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDPlayerColorObjects5.length = k;
}
if (isConditionTrue_0) {

{ //Subevents: 
gdjs.EWFCode.eventsList68(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Add")) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Dots")) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundAdd").setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Add")) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Dots")).setNumber(Math.min(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Dots").getAsNumber() + gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Add").getAsNumber(), 4));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Owner")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Changed")).setNumber(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Add")).setNumber(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Dots")) >= 4 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Pending").setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PlayerColor"), gdjs.EWFCode.GDPlayerColorObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPlayerColorObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPlayerColorObjects4[i].getVariableNumber(gdjs.EWFCode.GDPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("Fly")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPlayerColorObjects4[k] = gdjs.EWFCode.GDPlayerColorObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDPlayerColorObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDPlayerColorObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects4[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Piece"), gdjs.EWFCode.GDPieceObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPieceObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPieceObjects4[i].getVariableNumber(gdjs.EWFCode.GDPieceObjects4[i].getVariables().getFromIndex(0).getChild("Fly")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPieceObjects4[k] = gdjs.EWFCode.GDPieceObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDPieceObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDPieceObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects4[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Pending").getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Wait").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ExpandDelay").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Pending").getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Wait").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TurnDelay").getAsNumber());
}
}

}


};gdjs.EWFCode.eventsList70 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("WaveTravel").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileSpacing").getAsNumber());
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.EWFCode.eventsList69(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList71 = function(runtimeScene) {

};gdjs.EWFCode.eventsList72 = function(runtimeScene) {

};gdjs.EWFCode.eventsList73 = function(runtimeScene) {

};gdjs.EWFCode.eventsList74 = function(runtimeScene) {

};gdjs.EWFCode.eventsList75 = function(runtimeScene) {

};gdjs.EWFCode.eventsList76 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("1").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("2").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").setNumber(2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("3").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").setNumber(3);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("4").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").setNumber(4);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Changed")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Owner")) == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Dots")) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
}
}
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects4[i].returnVariable(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Dots")).setNumber(1);
}
}
}
}

}


};gdjs.EWFCode.eventsList77 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("1").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("2").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("3").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Winner").getAsNumber() == 4);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("4").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList78 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Owner")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("1").add(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Owner")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("2").add(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Owner")) == 3 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("3").add(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Owner")) == 4 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("4").add(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("1").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Alive").add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("2").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Alive").add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("3").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Alive").add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("4").getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Alive").add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Alive").getAsNumber() == 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").setNumber(4);
}

{ //Subevents
gdjs.EWFCode.eventsList76(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("1").getAsNumber() > 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("1").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber() >= 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("2").getAsNumber() > 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("2").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber() >= 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("3").getAsNumber() > 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("3").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber() >= 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("4").getAsNumber() > 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FirstMoves").getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Players").getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("4").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("1").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("2").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("3").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("4").setNumber(0);
}

{ //Subevents
gdjs.EWFCode.eventsList77(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Slot").getChild("1").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("1").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Slot").getChild("2").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("1").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("2").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Slot").getChild("3").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("1").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("2").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("3").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Slot").getChild("4").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("1").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("2").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("3").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("4").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("N").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Slot").getChild("4").getAsNumber());
}
}

}


};gdjs.EWFCode.eventsList79 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Recount").getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("1").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("2").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("3").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild("4").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Alive").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("1").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("2").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("3").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild("4").setNumber(0);
}

{ //Subevents
gdjs.EWFCode.eventsList78(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList80 = function(runtimeScene) {

{


gdjs.EWFCode.eventsList66(runtimeScene);
}


{


gdjs.EWFCode.eventsList67(runtimeScene);
}


{


gdjs.EWFCode.eventsList70(runtimeScene);
}


{


gdjs.EWFCode.eventsList79(runtimeScene);
}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDPlayerColorObjects5Objects = Hashtable.newFrom({"PlayerColor": gdjs.EWFCode.GDPlayerColorObjects5});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDPieceObjects5Objects = Hashtable.newFrom({"Piece": gdjs.EWFCode.GDPieceObjects5});
gdjs.EWFCode.eventsList81 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PlayerColor"), gdjs.EWFCode.GDPlayerColorObjects5);
gdjs.copyArray(gdjs.EWFCode.GDTilesObjects4, gdjs.EWFCode.GDTilesObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPlayerColorObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPlayerColorObjects5[i].getVariableNumber(gdjs.EWFCode.GDPlayerColorObjects5[i].getVariables().getFromIndex(0).getChild("ID")) == ((gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects5[0].getVariables()).getFromIndex(0).getChild("ID").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPlayerColorObjects5[k] = gdjs.EWFCode.GDPlayerColorObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDPlayerColorObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPlayerColorObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPlayerColorObjects5[i].getVariableNumber(gdjs.EWFCode.GDPlayerColorObjects5[i].getVariables().getFromIndex(0).getChild("Fly")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPlayerColorObjects5[k] = gdjs.EWFCode.GDPlayerColorObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDPlayerColorObjects5.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDPlayerColorObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects5[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Piece"), gdjs.EWFCode.GDPieceObjects5);
gdjs.copyArray(gdjs.EWFCode.GDTilesObjects4, gdjs.EWFCode.GDTilesObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPieceObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPieceObjects5[i].getVariableNumber(gdjs.EWFCode.GDPieceObjects5[i].getVariables().getFromIndex(0).getChild("ID")) == ((gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects5[0].getVariables()).getFromIndex(0).getChild("ID").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPieceObjects5[k] = gdjs.EWFCode.GDPieceObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDPieceObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPieceObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPieceObjects5[i].getVariableNumber(gdjs.EWFCode.GDPieceObjects5[i].getVariables().getFromIndex(0).getChild("Fly")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPieceObjects5[k] = gdjs.EWFCode.GDPieceObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDPieceObjects5.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDPieceObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects5[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects4, gdjs.EWFCode.GDTilesObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects5[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Dots")) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects5[k] = gdjs.EWFCode.GDTilesObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTilesObjects5 */
gdjs.EWFCode.GDPieceObjects5.length = 0;

gdjs.EWFCode.GDPlayerColorObjects5.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDPlayerColorObjects5Objects, 0, 0, "");
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects5[i].setCenterPositionInScene(gdjs.evtTools.common.trunc((( gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? 0 :gdjs.EWFCode.GDTilesObjects5[0].getCenterXInScene())),gdjs.evtTools.common.trunc((( gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? 0 :gdjs.EWFCode.GDTilesObjects5[0].getCenterYInScene())));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects5[i].setZOrder(3);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects5[i].setColor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild(((gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects5[0].getVariables()).getFromIndex(0).getChild("Owner").getAsNumberOrString()).getAsString());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects5[i].returnVariable(gdjs.EWFCode.GDPlayerColorObjects5[i].getVariables().getFromIndex(0).getChild("ID")).setNumber(((gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects5[0].getVariables()).getFromIndex(0).getChild("ID").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects5[i].returnVariable(gdjs.EWFCode.GDPlayerColorObjects5[i].getVariables().getFromIndex(0).getChild("Fly")).setNumber(0);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDPieceObjects5Objects, 0, 0, "");
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects5[i].setCenterPositionInScene(gdjs.evtTools.common.trunc((( gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? 0 :gdjs.EWFCode.GDTilesObjects5[0].getCenterXInScene())),gdjs.evtTools.common.trunc((( gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? 0 :gdjs.EWFCode.GDTilesObjects5[0].getCenterYInScene())));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects5[i].setZOrder(4);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects5[i].returnVariable(gdjs.EWFCode.GDPieceObjects5[i].getVariables().getFromIndex(0).getChild("ID")).setNumber(((gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects5[0].getVariables()).getFromIndex(0).getChild("ID").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects5[i].returnVariable(gdjs.EWFCode.GDPieceObjects5[i].getVariables().getFromIndex(0).getChild("Fly")).setNumber(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDPieceObjects5[i].getBehavior("Animation").setAnimationIndex(((gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects5[0].getVariables()).getFromIndex(0).getChild("Dots").getAsNumber() - 1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.EWFCode.GDTilesObjects4, gdjs.EWFCode.GDTilesObjects5);

{for(var i = 0, len = gdjs.EWFCode.GDTilesObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTilesObjects5[i].returnVariable(gdjs.EWFCode.GDTilesObjects5[i].getVariables().getFromIndex(0).getChild("Changed")).setNumber(0);
}
}
}

}


};gdjs.EWFCode.eventsList82 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Changed")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {

{ //Subevents: 
gdjs.EWFCode.eventsList81(runtimeScene);} //Subevents end.
}
}

}


};gdjs.EWFCode.eventsList83 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.EWFCode.GDTileColorObjects2, gdjs.EWFCode.GDTileColorObjects5);

gdjs.copyArray(gdjs.EWFCode.GDTilesObjects4, gdjs.EWFCode.GDTilesObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTileColorObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTileColorObjects5[i].getVariableNumber(gdjs.EWFCode.GDTileColorObjects5[i].getVariables().getFromIndex(0).getChild("ID")) == ((gdjs.EWFCode.GDTilesObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects5[0].getVariables()).getFromIndex(0).getChild("ID").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTileColorObjects5[k] = gdjs.EWFCode.GDTileColorObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTileColorObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTileColorObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTileColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTileColorObjects5[i].setColor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumberOrString()).getAsString());
}
}
}

}


};gdjs.EWFCode.eventsList84 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects3);

for (gdjs.EWFCode.forEachIndex4 = 0;gdjs.EWFCode.forEachIndex4 < gdjs.EWFCode.GDTilesObjects3.length;++gdjs.EWFCode.forEachIndex4) {
gdjs.EWFCode.GDTilesObjects4.length = 0;


gdjs.EWFCode.forEachTemporary4 = gdjs.EWFCode.GDTilesObjects3[gdjs.EWFCode.forEachIndex4];
gdjs.EWFCode.GDTilesObjects4.push(gdjs.EWFCode.forEachTemporary4);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects4[i].getVariables().getFromIndex(0).getChild("Owner")) == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CurrentPlayer").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects4[k] = gdjs.EWFCode.GDTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects4.length = k;
if (isConditionTrue_0) {

{ //Subevents: 
gdjs.EWFCode.eventsList83(runtimeScene);} //Subevents end.
}
}

}


};gdjs.EWFCode.eventsList85 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PlayerColor"), gdjs.EWFCode.GDPlayerColorObjects4);
gdjs.copyArray(gdjs.EWFCode.GDTilesObjects3, gdjs.EWFCode.GDTilesObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPlayerColorObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPlayerColorObjects4[i].getVariableNumber(gdjs.EWFCode.GDPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("ID")) == ((gdjs.EWFCode.GDTilesObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects4[0].getVariables()).getFromIndex(0).getChild("ID").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPlayerColorObjects4[k] = gdjs.EWFCode.GDPlayerColorObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDPlayerColorObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDPlayerColorObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDPlayerColorObjects4[i].getVariableNumber(gdjs.EWFCode.GDPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("Fly")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDPlayerColorObjects4[k] = gdjs.EWFCode.GDPlayerColorObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDPlayerColorObjects4.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDPlayerColorObjects4 */
/* Reuse gdjs.EWFCode.GDTilesObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDPlayerColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDPlayerColorObjects4[i].setColor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild(((gdjs.EWFCode.GDTilesObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTilesObjects4[0].getVariables()).getFromIndex(0).getChild("Owner").getAsNumberOrString()).getAsString());
}
}
}

}


};gdjs.EWFCode.eventsList86 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Phase").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 0);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.EWFCode.eventsList84(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tiles"), gdjs.EWFCode.GDTilesObjects2);

for (gdjs.EWFCode.forEachIndex3 = 0;gdjs.EWFCode.forEachIndex3 < gdjs.EWFCode.GDTilesObjects2.length;++gdjs.EWFCode.forEachIndex3) {
gdjs.EWFCode.GDTilesObjects3.length = 0;


gdjs.EWFCode.forEachTemporary3 = gdjs.EWFCode.GDTilesObjects2[gdjs.EWFCode.forEachIndex3];
gdjs.EWFCode.GDTilesObjects3.push(gdjs.EWFCode.forEachTemporary3);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTilesObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTilesObjects3[i].getVariableNumber(gdjs.EWFCode.GDTilesObjects3[i].getVariables().getFromIndex(0).getChild("Owner")) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTilesObjects3[k] = gdjs.EWFCode.GDTilesObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTilesObjects3.length = k;
if (isConditionTrue_0) {

{ //Subevents: 
gdjs.EWFCode.eventsList85(runtimeScene);} //Subevents end.
}
}

}


};gdjs.EWFCode.eventsList87 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Retint").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TileColor"), gdjs.EWFCode.GDTileColorObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild("1").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P1Color").getAsNumber()).getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild("2").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P2Color").getAsNumber()).getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild("3").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P3Color").getAsNumber()).getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild("4").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P4Color").getAsNumber()).getAsString());
}
{for(var i = 0, len = gdjs.EWFCode.GDTileColorObjects2.length ;i < len;++i) {
    gdjs.EWFCode.GDTileColorObjects2[i].setColor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("15").getAsString());
}
}

{ //Subevents
gdjs.EWFCode.eventsList86(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList88 = function(runtimeScene) {

{


gdjs.EWFCode.eventsList82(runtimeScene);
}


{


gdjs.EWFCode.eventsList87(runtimeScene);
}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTextObjects5Objects = Hashtable.newFrom({"Text": gdjs.EWFCode.GDTextObjects5});
gdjs.EWFCode.eventsList89 = function(runtimeScene) {

};gdjs.EWFCode.eventsList90 = function(runtimeScene) {

{


const repeatCount5 = 8;
for (let repeatIndex5 = 0;repeatIndex5 < repeatCount5;++repeatIndex5) {
gdjs.EWFCode.GDTextObjects5.length = 0;


let isConditionTrue_0 = false;
if (true)
{
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTextObjects5Objects, 1, 1, "Text");
}
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects5[i].returnVariable(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Player")).setNumber(Math.floor(gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber() / 2) + 1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects5[i].returnVariable(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Part")).setNumber(gdjs.evtTools.common.mod(gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber(), 2));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects5[i].returnVariable(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Col")).setNumber(gdjs.evtTools.common.mod(Math.floor(gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber() / 2), 2));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects5[i].returnVariable(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Row")).setNumber(Math.floor(Math.floor(gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber() / 2) / 2));
}
}
{gdjs.EWFCode.localVariables[0].getFromIndex(0).add(1);
}
}
}

}


};gdjs.EWFCode.eventsList91 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.EWFCode.GDTextObjects5);
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects5[i].returnVariable(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Vis")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Vis").getChild(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Player").getAsNumberOrString()).getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects5[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CounterScale").getAsNumber());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.EWFCode.GDTextObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Part")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTextObjects5[k] = gdjs.EWFCode.GDTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTextObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects5[i].getBehavior("Text").setText("P" + gdjs.evtTools.common.toString(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Player").getAsNumber()));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects5[i].setTint(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Player").getAsNumberOrString()).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.EWFCode.GDTextObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Part")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTextObjects5[k] = gdjs.EWFCode.GDTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTextObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects5[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.floor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Player").getAsNumberOrString()).getAsNumber() / 10)) + gdjs.evtTools.common.toString(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Count").getChild(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Player").getAsNumberOrString()).getAsNumber(), 10)));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects5[i].setTint("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.EWFCode.GDTextObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Vis")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTextObjects5[k] = gdjs.EWFCode.GDTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTextObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Part")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTextObjects5[k] = gdjs.EWFCode.GDTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTextObjects5.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects5[i].getBehavior("Text").setText("P" + gdjs.evtTools.common.toString(gdjs.EWFCode.GDTextObjects5[i].getVariables().getFromIndex(0).getChild("Player").getAsNumber()) + " WINS!");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.EWFCode.GDTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTextObjects4[i].getVariables().getFromIndex(0).getChild("Vis")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTextObjects4[k] = gdjs.EWFCode.GDTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTextObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTextObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects4[i].getBehavior("Text").setText("");
}
}
}

}


};gdjs.EWFCode.eventsList92 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.EWFCode.GDTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CounterLayout").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTextObjects4[i].getVariables().getFromIndex(0).getChild("Col")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTextObjects4[k] = gdjs.EWFCode.GDTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTextObjects4.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTextObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects4[i].setTextAlignment("left");
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects4[i].setPosition(gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderLeft(runtimeScene, "Text", 0) + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextMargin").getAsNumber()),gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "Text", 0) + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextTop").getAsNumber() + gdjs.EWFCode.GDTextObjects4[i].getVariables().getFromIndex(0).getChild("Row").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextGap").getAsNumber() + gdjs.EWFCode.GDTextObjects4[i].getVariables().getFromIndex(0).getChild("Part").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CountGap").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.EWFCode.GDTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CounterLayout").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTextObjects4[i].getVariables().getFromIndex(0).getChild("Col")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTextObjects4[k] = gdjs.EWFCode.GDTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTextObjects4.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTextObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects4[i].setTextAlignment("right");
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects4[i].setPosition(gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderRight(runtimeScene, "Text", 0) - (gdjs.EWFCode.GDTextObjects4[i].getWidth()) - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextMargin").getAsNumber()),gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "Text", 0) + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextTop").getAsNumber() + gdjs.EWFCode.GDTextObjects4[i].getVariables().getFromIndex(0).getChild("Row").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextGap").getAsNumber() + gdjs.EWFCode.GDTextObjects4[i].getVariables().getFromIndex(0).getChild("Part").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CountGap").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.EWFCode.GDTextObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CounterLayout").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTextObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTextObjects3[i].getVariableNumber(gdjs.EWFCode.GDTextObjects3[i].getVariables().getFromIndex(0).getChild("Vis")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTextObjects3[k] = gdjs.EWFCode.GDTextObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTextObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTextObjects3 */
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects3[i].setTextAlignment("center");
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTextObjects3[i].setPosition(gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderLeft(runtimeScene, "Text", 0) + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ZoneW").getAsNumber() + (gdjs.evtTools.camera.getCameraWidth(runtimeScene, "Text", 0) - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ZoneW").getAsNumber() * 2) * (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Slot").getChild(gdjs.EWFCode.GDTextObjects3[i].getVariables().getFromIndex(0).getChild("Player").getAsNumberOrString()).getAsNumber() - 0.5) / runtimeScene.getScene().getVariables().getFromIndex(1).getChild("N").getAsNumber() - (gdjs.EWFCode.GDTextObjects3[i].getWidth()) / 2),gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "Text", 0) + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextTop").getAsNumber() + gdjs.EWFCode.GDTextObjects3[i].getVariables().getFromIndex(0).getChild("Part").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CountGap").getAsNumber()));
}
}
}

}


};gdjs.EWFCode.eventsList93 = function(runtimeScene) {

{


{
const variables = new gdjs.VariablesContainer();
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("I", variable);
}
gdjs.EWFCode.localVariables.push(variables);
}
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.EWFCode.eventsList90(runtimeScene);} //End of subevents
}
gdjs.EWFCode.localVariables.pop();

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Recount").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.EWFCode.eventsList91(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Recount").getAsNumber() == 1);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").getAsNumber() == 1);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.EWFCode.eventsList92(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDButtonObjects4Objects = Hashtable.newFrom({"Button": gdjs.EWFCode.GDButtonObjects4});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDButtonObjects4Objects = Hashtable.newFrom({"Button": gdjs.EWFCode.GDButtonObjects4});
gdjs.EWFCode.eventsList94 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Button"), gdjs.EWFCode.GDButtonObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects5[i].getVariableNumber(gdjs.EWFCode.GDButtonObjects5[i].getVariables().getFromIndex(0).getChild("Type")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects5[k] = gdjs.EWFCode.GDButtonObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDButtonObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects5[i].setPosition(gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderLeft(runtimeScene, "Text", 0) + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextMargin").getAsNumber()),gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "Text", 0) + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextMargin").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button"), gdjs.EWFCode.GDButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects4[k] = gdjs.EWFCode.GDButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDButtonObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].setPosition(gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderRight(runtimeScene, "Text", 0) - (gdjs.EWFCode.GDButtonObjects4[i].getWidth()) - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextMargin").getAsNumber()),gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "Text", 0) + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextMargin").getAsNumber()));
}
}
}

}


};gdjs.EWFCode.eventsList95 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
gdjs.EWFCode.GDButtonObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDButtonObjects4Objects, 0, 0, "Text");
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ButtonScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].getBehavior("Animation").setAnimationIndex(2);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].getBehavior("Animation").pauseAnimation();
}
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].setAnimationFrame(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].returnVariable(gdjs.EWFCode.GDButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")).setNumber(2);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].returnVariable(gdjs.EWFCode.GDButtonObjects4[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetTimer").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetTime").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
gdjs.EWFCode.GDButtonObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDButtonObjects4Objects, 0, 0, "Text");
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ButtonScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].getBehavior("Animation").pauseAnimation();
}
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].setAnimationFrame(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].returnVariable(gdjs.EWFCode.GDButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")).setNumber(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].returnVariable(gdjs.EWFCode.GDButtonObjects4[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.EWFCode.eventsList94(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button"), gdjs.EWFCode.GDButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects4[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects4[k] = gdjs.EWFCode.GDButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDButtonObjects4[i].getVariables().getFromIndex(0).getChild("Down")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects4[k] = gdjs.EWFCode.GDButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDButtonObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].setAnimationFrame(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].returnVariable(gdjs.EWFCode.GDButtonObjects4[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button"), gdjs.EWFCode.GDButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects4.length;i<l;++i) {
    if ( !(gdjs.EWFCode.GDButtonObjects4[i].getBehavior("ButtonFSM").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects4[k] = gdjs.EWFCode.GDButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDButtonObjects4[i].getVariables().getFromIndex(0).getChild("Down")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects4[k] = gdjs.EWFCode.GDButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDButtonObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].setAnimationFrame(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDButtonObjects4[i].returnVariable(gdjs.EWFCode.GDButtonObjects4[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetTimer").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetTime").getAsNumber());
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button"), gdjs.EWFCode.GDButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects4[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects4[k] = gdjs.EWFCode.GDButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects4[k] = gdjs.EWFCode.GDButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects4.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetTimer").sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetTimer").getAsNumber() <= 0);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, gdjs.evtTools.runtimeScene.getSceneName(runtimeScene), false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button"), gdjs.EWFCode.GDButtonObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects3[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects3[k] = gdjs.EWFCode.GDButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects3[i].getVariableNumber(gdjs.EWFCode.GDButtonObjects3[i].getVariables().getFromIndex(0).getChild("Type")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects3[k] = gdjs.EWFCode.GDButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects3.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsOpen").setNumber(1);
}
}

}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTextObjects3Objects = Hashtable.newFrom({"TText": gdjs.EWFCode.GDTTextObjects3});
gdjs.EWFCode.eventsList96 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Button"), gdjs.EWFCode.GDButtonObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MsgShown").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects3[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects3[k] = gdjs.EWFCode.GDButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects3[i].getVariableNumber(gdjs.EWFCode.GDButtonObjects3[i].getVariables().getFromIndex(0).getChild("Type")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects3[k] = gdjs.EWFCode.GDButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects3.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.EWFCode.GDTTextObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTextObjects3Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects3[i].returnVariable(gdjs.EWFCode.GDTTextObjects3[i].getVariables().getFromIndex(0).getChild("Kind")).setNumber(16);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects3[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetMsgScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects3[i].setTextAlignment("center");
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects3[i].setTint(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CRed").getAsString());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects3[i].setZOrder(100);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MsgShown").setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button"), gdjs.EWFCode.GDButtonObjects3);
gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MsgShown").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects3[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects3[k] = gdjs.EWFCode.GDButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects3[i].getVariableNumber(gdjs.EWFCode.GDButtonObjects3[i].getVariables().getFromIndex(0).getChild("Type")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects3[k] = gdjs.EWFCode.GDButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects3[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects3[i].getVariables().getFromIndex(0).getChild("Kind")) == 16 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects3[k] = gdjs.EWFCode.GDTTextObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects3.length = k;
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects3 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects3[i].getBehavior("Text").setText("RESET GAME IN " + gdjs.evtTools.common.toString(Math.floor(Math.ceil(Math.max(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetTimer").getAsNumber(), 0) * 10) / 10)) + "." + gdjs.evtTools.common.toString(gdjs.evtTools.common.mod(Math.ceil(Math.max(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetTimer").getAsNumber(), 0) * 10), 10)));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects3[i].setPosition(gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderLeft(runtimeScene, "Settings", 0) + gdjs.evtTools.camera.getCameraWidth(runtimeScene, "Settings", 0) / 2 - (gdjs.EWFCode.GDTTextObjects3[i].getWidth()) / 2),gdjs.evtTools.common.trunc(gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "Settings", 0) + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ResetMsgY").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button"), gdjs.EWFCode.GDButtonObjects2);
gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MsgShown").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects2.length;i<l;++i) {
    if ( gdjs.EWFCode.GDButtonObjects2[i].getVariableNumber(gdjs.EWFCode.GDButtonObjects2[i].getVariables().getFromIndex(0).getChild("Type")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects2[k] = gdjs.EWFCode.GDButtonObjects2[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDButtonObjects2.length;i<l;++i) {
    if ( !(gdjs.EWFCode.GDButtonObjects2[i].getBehavior("ButtonFSM").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDButtonObjects2[k] = gdjs.EWFCode.GDButtonObjects2[i];
        ++k;
    }
}
gdjs.EWFCode.GDButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects2.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects2[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects2[i].getVariables().getFromIndex(0).getChild("Kind")) == 16 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects2[k] = gdjs.EWFCode.GDTTextObjects2[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects2.length = k;
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects2 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects2.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects2[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MsgShown").setNumber(0);
}
}

}


};gdjs.EWFCode.eventsList97 = function(runtimeScene) {

{


gdjs.EWFCode.eventsList93(runtimeScene);
}


{


gdjs.EWFCode.eventsList95(runtimeScene);
}


{


gdjs.EWFCode.eventsList96(runtimeScene);
}


};gdjs.EWFCode.eventsList98 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Assets\\Sound\\BGM.aac", 1, true, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music").getAsNumber(), 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AudioUpdate").getAsNumber() == 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setSoundOnChannelVolume(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundAdd").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Assets\\Sound\\PieceAddDot.aac", false, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound").getAsNumber(), 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundAdd").setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundExpand").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Assets\\Sound\\PieceExpand.aac", false, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound").getAsNumber(), 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundExpand").setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("GameOver").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20555284);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 1);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "Assets\\Sound\\Win.aac", false, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music").getAsNumber(), 1);
}
}

}


};gdjs.EWFCode.eventsList99 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Assets\\Sound\\ButtonReset.aac", false, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound").getAsNumber(), 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(0);
}
}

}


};gdjs.EWFCode.eventsList100 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HScale").setNumber(0.35);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").setNumber(160);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HRows").setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBoardX").setNumber(300);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBoardY").setNumber(600);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HGap").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HQuick").setNumber(0.4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurstWait").setNumber(0.5);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFlyTime").setNumber(0.5);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HWinWait").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HWinScale").setNumber(6);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTextScale").setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTextX").setNumber(80);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTextY").setNumber(320);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTextGap").setNumber(800);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTP").getChild(0).setString("================================\n   1 / 3 (CLICK) NEXT PAGE >>>\n================================\nWhen board is empty\nEach player place 3 dots piece\nOn empty tile\n\nOn any following turn of player\nTiles with player pieces\nWill be highlighted\nIn current player color\n================================");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTP").getChild(1).setString("================================\n   2 / 3 (CLICK) NEXT PAGE >>>\n================================\nClicking piece on players turn\nWill add dots to it\n\nPieces with 4 dots expand\nInto four one dot pieces\nClaiming any pieces on their way\n\nOverlapping pieces dots add up\n================================");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTP").getChild(2).setString("================================\n   3 / 3 (CLICK) NEXT PAGE >>>\n================================\n     Claim all other pieces\n        To win the game\n\n\n ( > ' . ')> !!! GOOD LICK !!! <(' . ' < )\n\n          I meant \"LUCK\"\n            Or did i?\n================================");
}
}

}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTileColorObjects6Objects = Hashtable.newFrom({"TTileColor": gdjs.EWFCode.GDTTileColorObjects6});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTilesObjects6Objects = Hashtable.newFrom({"TTiles": gdjs.EWFCode.GDTTilesObjects6});
gdjs.EWFCode.eventsList101 = function(runtimeScene) {

};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTextObjects5Objects = Hashtable.newFrom({"TText": gdjs.EWFCode.GDTTextObjects5});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTButtonObjects5Objects = Hashtable.newFrom({"TButton": gdjs.EWFCode.GDTButtonObjects5});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTButtonObjects5Objects = Hashtable.newFrom({"TButton": gdjs.EWFCode.GDTButtonObjects5});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTitleObjects5Objects = Hashtable.newFrom({"Title": gdjs.EWFCode.GDTitleObjects5});
gdjs.EWFCode.eventsList102 = function(runtimeScene) {

{


const repeatCount6 = runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HRows").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber();
for (let repeatIndex6 = 0;repeatIndex6 < repeatCount6;++repeatIndex6) {
gdjs.EWFCode.GDTTileColorObjects6.length = 0;

gdjs.EWFCode.GDTTilesObjects6.length = 0;


let isConditionTrue_0 = false;
if (true)
{
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTileColorObjects6Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects6[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects6[i].setZOrder(1);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTilesObjects6Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects6[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects6[i].setZOrder(2);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects6[i].returnVariable(gdjs.EWFCode.GDTTileColorObjects6[i].getVariables().getFromIndex(0).getChild("ID")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects6[i].returnVariable(gdjs.EWFCode.GDTTilesObjects6[i].getVariables().getFromIndex(0).getChild("ID")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumber());
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").add(1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.EWFCode.GDTTextObjects5.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTextObjects5Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].returnVariable(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")).setNumber(20);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTextScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].setTextAlignment("left");
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].setZOrder(6);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].setTint(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("White").getAsString());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTP").getChild(0).getAsString());
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.EWFCode.GDTButtonObjects5.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTButtonObjects5Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ButtonScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Animation").pauseAnimation();
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].setAnimationFrame(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].returnVariable(gdjs.EWFCode.GDTButtonObjects5[i].getVariables().getFromIndex(0).getChild("Type")).setNumber(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].returnVariable(gdjs.EWFCode.GDTButtonObjects5[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(0);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.EWFCode.GDTButtonObjects5.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTButtonObjects5Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ButtonScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Animation").setAnimationIndex(3);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Animation").pauseAnimation();
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].setAnimationFrame(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].returnVariable(gdjs.EWFCode.GDTButtonObjects5[i].getVariables().getFromIndex(0).getChild("Type")).setNumber(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].returnVariable(gdjs.EWFCode.GDTButtonObjects5[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(0);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.EWFCode.GDTitleObjects5.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTitleObjects5Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTitleObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTitleObjects5[i].setZOrder(5);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 20 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].setBitmapFontAndTextureAtlasResourceName("Assets/Font/ZeroMonogramOutline.fnt", "Assets/Font/ZeroMonogramOutlineBlue.png");
}
}
}

}


};gdjs.EWFCode.eventsList103 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HToTitle").getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HToTitle").setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TBuild").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList104 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBuild").getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);
gdjs.copyArray(runtimeScene.getObjects("TPiece"), gdjs.EWFCode.GDTPieceObjects4);
gdjs.copyArray(runtimeScene.getObjects("TPlayerColor"), gdjs.EWFCode.GDTPlayerColorObjects4);
gdjs.copyArray(runtimeScene.getObjects("TSlider"), gdjs.EWFCode.GDTSliderObjects4);
gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);
gdjs.copyArray(runtimeScene.getObjects("TTileColor"), gdjs.EWFCode.GDTTileColorObjects4);
gdjs.copyArray(runtimeScene.getObjects("TTiles"), gdjs.EWFCode.GDTTilesObjects4);
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.EWFCode.GDTitleObjects4);
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects4[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects4[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects4[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects4[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTSliderObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTSliderObjects4[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects4[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTitleObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTitleObjects4[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBuild").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBuild").getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBuild").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HReset").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HWidth").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHeight").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HWin").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTextSet").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HToTitle").setNumber(0);
}

{ //Subevents
gdjs.EWFCode.eventsList102(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HClear").getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects3);
gdjs.copyArray(runtimeScene.getObjects("TPiece"), gdjs.EWFCode.GDTPieceObjects3);
gdjs.copyArray(runtimeScene.getObjects("TPlayerColor"), gdjs.EWFCode.GDTPlayerColorObjects3);
gdjs.copyArray(runtimeScene.getObjects("TSlider"), gdjs.EWFCode.GDTSliderObjects3);
gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects3);
gdjs.copyArray(runtimeScene.getObjects("TTileColor"), gdjs.EWFCode.GDTTileColorObjects3);
gdjs.copyArray(runtimeScene.getObjects("TTiles"), gdjs.EWFCode.GDTTilesObjects3);
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.EWFCode.GDTitleObjects3);
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTSliderObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTSliderObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTitleObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTitleObjects3[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HClear").setNumber(0);
}

{ //Subevents
gdjs.EWFCode.eventsList103(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList105 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.EWFCode.GDTTileColorObjects3, gdjs.EWFCode.GDTTileColorObjects4);

{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects4[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBX").getAsNumber() + (gdjs.evtTools.common.mod(gdjs.EWFCode.GDTTileColorObjects4[i].getVariables().getFromIndex(0).getChild("ID").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber()) - (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() - 1) / 2) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBY").getAsNumber() + (Math.floor(gdjs.EWFCode.GDTTileColorObjects4[i].getVariables().getFromIndex(0).getChild("ID").getAsNumber() / runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber()) - (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HRows").getAsNumber() - 1) / 2) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber()));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("TTiles"), gdjs.EWFCode.GDTTilesObjects4);
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects4[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBX").getAsNumber() + (gdjs.evtTools.common.mod(gdjs.EWFCode.GDTTilesObjects4[i].getVariables().getFromIndex(0).getChild("ID").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber()) - (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() - 1) / 2) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBY").getAsNumber() + (Math.floor(gdjs.EWFCode.GDTTilesObjects4[i].getVariables().getFromIndex(0).getChild("ID").getAsNumber() / runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber()) - (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HRows").getAsNumber() - 1) / 2) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 20 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].setPosition(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBX").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber() / 2 - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTextGap").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBY").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTextY").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTButtonObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects4[i].setPosition(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Right").getAsNumber() - (gdjs.EWFCode.GDTButtonObjects4[i].getWidth()) - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects3[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects3[i].getVariables().getFromIndex(0).getChild("Type")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects3[k] = gdjs.EWFCode.GDTButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTButtonObjects3 */
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects3[i].setPosition(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Right").getAsNumber() - (gdjs.EWFCode.GDTButtonObjects3[i].getWidth()) - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Bottom").getAsNumber() - (gdjs.EWFCode.GDTButtonObjects3[i].getHeight()) - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber()));
}
}
}

}


};gdjs.EWFCode.eventsList106 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HWidth").getAsNumber() != gdjs.evtTools.camera.getCameraWidth(runtimeScene, "Settings", 0));
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHeight").getAsNumber() != gdjs.evtTools.camera.getCameraHeight(runtimeScene, "Settings", 0));
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HWidth").setNumber(gdjs.evtTools.camera.getCameraWidth(runtimeScene, "Settings", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHeight").setNumber(gdjs.evtTools.camera.getCameraHeight(runtimeScene, "Settings", 0));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TTileColor"), gdjs.EWFCode.GDTTileColorObjects3);
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").setNumber(gdjs.evtTools.camera.getCameraBorderLeft(runtimeScene, "Settings", 0) + gdjs.evtTools.camera.getCameraWidth(runtimeScene, "Settings", 0) / 2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Left").setNumber(gdjs.evtTools.camera.getCameraBorderLeft(runtimeScene, "Settings", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").setNumber(gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "Settings", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Bottom").setNumber(gdjs.evtTools.camera.getCameraBorderBottom(runtimeScene, "Settings", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Right").setNumber(gdjs.evtTools.camera.getCameraBorderRight(runtimeScene, "Settings", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBX").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBoardX").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBY").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Bottom").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber() - (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HRows").getAsNumber() - 1) / 2 * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber() - (( gdjs.EWFCode.GDTTileColorObjects3.length === 0 ) ? 0 :gdjs.EWFCode.GDTTileColorObjects3[0].getHeight()) / 2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(1);
}

{ //Subevents
gdjs.EWFCode.eventsList105(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList107 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 20 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() + 1, 3));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HReset").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTextSet").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTextSet").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 20 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTP").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumberOrString()).getAsString());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTextSet").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTextSet").setNumber(0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TOverlay").getAsNumber() == 0);
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.writeStringInJSONFile("ZeroX4EWF", "Group", gdjs.evtTools.network.variableStructureToJSON(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
{runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").setNumber(1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, gdjs.evtTools.runtimeScene.getSceneName(runtimeScene), false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TOverlay").getAsNumber() == 1);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsOpen").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HClear").setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects3[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects3[k] = gdjs.EWFCode.GDTButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects3[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects3[i].getVariables().getFromIndex(0).getChild("Type")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects3[k] = gdjs.EWFCode.GDTButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects3.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HClear").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HToTitle").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList108 = function(runtimeScene) {

};gdjs.EWFCode.eventsList109 = function(runtimeScene) {

{


const repeatCount6 = 16;
for (let repeatIndex6 = 0;repeatIndex6 < repeatCount6;++repeatIndex6) {

let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").add(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 1).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 1).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(2 * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 2).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(2 * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 2).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(0).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 1).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 1).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").setNumber(2);
}
}

}


};gdjs.EWFCode.eventsList110 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HReset").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 21 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TPlayerColor"), gdjs.EWFCode.GDTPlayerColorObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HReset").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTPlayerColorObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTPlayerColorObjects4[i].getVariableNumber(gdjs.EWFCode.GDTPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("Fly")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTPlayerColorObjects4[k] = gdjs.EWFCode.GDTPlayerColorObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTPlayerColorObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTPlayerColorObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects4[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TPiece"), gdjs.EWFCode.GDTPieceObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HReset").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTPieceObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTPieceObjects4[i].getVariableNumber(gdjs.EWFCode.GDTPieceObjects4[i].getVariables().getFromIndex(0).getChild("Fly")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTPieceObjects4[k] = gdjs.EWFCode.GDTPieceObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTPieceObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTPieceObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects4[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HReset").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HReset").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HGap").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HWin").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(1);
}

{ //Subevents
gdjs.EWFCode.eventsList109(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 0);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 1).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 1).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HGap").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 1);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(2 * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 2).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(2 * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 2).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HQuick").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 2);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HGap").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(3);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 3);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HReset").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(99);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 0);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 1).setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurstWait").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 1);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBC").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBO").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 2);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(2 * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 2).setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurstWait").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(3);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 3);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBC").setNumber(2 * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBO").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(4);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 4);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HReset").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(99);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 0);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(0).setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurstWait").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 1);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBC").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBO").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 2);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 1).setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurstWait").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(3);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 3);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBC").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBO").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(4);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HPage").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").getAsNumber() == 4);
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HReset").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HStep").setNumber(99);
}
}

}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTPlayerColorObjects6Objects = Hashtable.newFrom({"TPlayerColor": gdjs.EWFCode.GDTPlayerColorObjects6});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTPieceObjects6Objects = Hashtable.newFrom({"TPiece": gdjs.EWFCode.GDTPieceObjects6});
gdjs.EWFCode.eventsList111 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTC").getAsNumber() < 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTC").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTR").getAsNumber() < 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTR").getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HRows").getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFT").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDi").getAsNumberOrString()).setNumber(-1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFT").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDi").getAsNumberOrString()).getAsNumber() >= 0);
}
if (isConditionTrue_0) {
gdjs.EWFCode.GDTPieceObjects6.length = 0;

gdjs.EWFCode.GDTPlayerColorObjects6.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTPlayerColorObjects6Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects6[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects6[i].setCenterPositionInScene(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HX0").getAsNumber(),runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HY0").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects6[i].setZOrder(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFZ").getAsNumber() - 0.1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects6[i].setColor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBO").getAsNumberOrString()).getAsString());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects6[i].returnVariable(gdjs.EWFCode.GDTPlayerColorObjects6[i].getVariables().getFromIndex(0).getChild("Fly")).setNumber(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects6[i].returnVariable(gdjs.EWFCode.GDTPlayerColorObjects6[i].getVariables().getFromIndex(0).getChild("SX")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HX0").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects6[i].returnVariable(gdjs.EWFCode.GDTPlayerColorObjects6[i].getVariables().getFromIndex(0).getChild("SY")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HY0").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects6[i].returnVariable(gdjs.EWFCode.GDTPlayerColorObjects6[i].getVariables().getFromIndex(0).getChild("DX")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDX").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects6[i].returnVariable(gdjs.EWFCode.GDTPlayerColorObjects6[i].getVariables().getFromIndex(0).getChild("DY")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDY").getAsNumber());
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTPieceObjects6Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects6[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects6[i].setCenterPositionInScene(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HX0").getAsNumber(),runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HY0").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects6[i].setZOrder(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFZ").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects6[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects6[i].returnVariable(gdjs.EWFCode.GDTPieceObjects6[i].getVariables().getFromIndex(0).getChild("Fly")).setNumber(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects6[i].returnVariable(gdjs.EWFCode.GDTPieceObjects6[i].getVariables().getFromIndex(0).getChild("SX")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HX0").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects6[i].returnVariable(gdjs.EWFCode.GDTPieceObjects6[i].getVariables().getFromIndex(0).getChild("SY")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HY0").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects6[i].returnVariable(gdjs.EWFCode.GDTPieceObjects6[i].getVariables().getFromIndex(0).getChild("DX")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDX").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects6[i].returnVariable(gdjs.EWFCode.GDTPieceObjects6[i].getVariables().getFromIndex(0).getChild("DY")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDY").getAsNumber());
}
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDi").add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFZ").add(1);
}
}

}


};gdjs.EWFCode.eventsList112 = function(runtimeScene) {

{


const repeatCount5 = 4;
for (let repeatIndex5 = 0;repeatIndex5 < repeatCount5;++repeatIndex5) {

let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDX").setNumber((1 - gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDi").getAsNumber(), 2)) * (1 - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDi").getAsNumber()));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDY").setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDi").getAsNumber(), 2) * (2 - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDi").getAsNumber()));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTC").setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBC").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber()) + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDX").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTR").setNumber(Math.floor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBC").getAsNumber() / runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber()) + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDY").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFT").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDi").getAsNumberOrString()).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTR").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HTC").getAsNumber());
}

{ //Subevents: 
gdjs.EWFCode.eventsList111(runtimeScene);} //Subevents end.
}
}

}


};gdjs.EWFCode.eventsList113 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HLT").getAsNumber() >= 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HLT").getAsNumberOrString()).setNumber(Math.min(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HLT").getAsNumberOrString()).getAsNumber() + 1, 4));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HLT").getAsNumberOrString()).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBO").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDi").add(1);
}
}

}


};gdjs.EWFCode.eventsList114 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HC1").add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HC2").add(1);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").add(1);
}
}

}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTextObjects4Objects = Hashtable.newFrom({"TText": gdjs.EWFCode.GDTTextObjects4});
gdjs.EWFCode.eventsList115 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").add(1);
}
}

}


};gdjs.EWFCode.eventsList116 = function(runtimeScene) {

{


const repeatCount5 = 16;
for (let repeatIndex5 = 0;repeatIndex5 < repeatCount5;++repeatIndex5) {

let isConditionTrue_0 = false;
if (true)
{

{ //Subevents: 
gdjs.EWFCode.eventsList115(runtimeScene);} //Subevents end.
}
}

}


};gdjs.EWFCode.eventsList117 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TPlayerColor"), gdjs.EWFCode.GDTPlayerColorObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTPlayerColorObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTPlayerColorObjects5[i].getVariableNumber(gdjs.EWFCode.GDTPlayerColorObjects5[i].getVariables().getFromIndex(0).getChild("Fly")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTPlayerColorObjects5[k] = gdjs.EWFCode.GDTPlayerColorObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTPlayerColorObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTPlayerColorObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects5[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TPiece"), gdjs.EWFCode.GDTPieceObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTPieceObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTPieceObjects5[i].getVariableNumber(gdjs.EWFCode.GDTPieceObjects5[i].getVariables().getFromIndex(0).getChild("Fly")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTPieceObjects5[k] = gdjs.EWFCode.GDTPieceObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTPieceObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTPieceObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects5[i].deleteFromScene(runtimeScene);
}
}
}

}


{


const repeatCount6 = 4;
for (let repeatIndex6 = 0;repeatIndex6 < repeatCount6;++repeatIndex6) {

let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HLT").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFT").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDi").getAsNumberOrString()).getAsNumber());
}

{ //Subevents: 
gdjs.EWFCode.eventsList113(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").setNumber(0);
}
}

}


{


const repeatCount6 = 16;
for (let repeatIndex6 = 0;repeatIndex6 < repeatCount6;++repeatIndex6) {

let isConditionTrue_0 = false;
if (true)
{

{ //Subevents: 
gdjs.EWFCode.eventsList114(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HC2").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HC1").getAsNumber() > 0);
}
}
if (isConditionTrue_0) {
gdjs.EWFCode.GDTTextObjects4.length = 0;

{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HWin").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HWinWait").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").setNumber(0);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTextObjects4Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].returnVariable(gdjs.EWFCode.GDTTextObjects4[i].getVariables().getFromIndex(0).getChild("Kind")).setNumber(21);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HWinScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].setTextAlignment("center");
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].setZOrder(20);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].setTint(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild("1").getAsString());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].getBehavior("Text").setText("P1 WINS!");
}
}

{ //Subevents
gdjs.EWFCode.eventsList116(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTPlayerColorObjects5Objects = Hashtable.newFrom({"TPlayerColor": gdjs.EWFCode.GDTPlayerColorObjects5});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTPieceObjects5Objects = Hashtable.newFrom({"TPiece": gdjs.EWFCode.GDTPieceObjects5});
gdjs.EWFCode.eventsList118 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TPlayerColor"), gdjs.EWFCode.GDTPlayerColorObjects6);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTPlayerColorObjects6.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTPlayerColorObjects6[i].getVariableNumber(gdjs.EWFCode.GDTPlayerColorObjects6[i].getVariables().getFromIndex(0).getChild("ID")) == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTPlayerColorObjects6[k] = gdjs.EWFCode.GDTPlayerColorObjects6[i];
        ++k;
    }
}
gdjs.EWFCode.GDTPlayerColorObjects6.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTPlayerColorObjects6.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTPlayerColorObjects6[i].getVariableNumber(gdjs.EWFCode.GDTPlayerColorObjects6[i].getVariables().getFromIndex(0).getChild("Fly")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTPlayerColorObjects6[k] = gdjs.EWFCode.GDTPlayerColorObjects6[i];
        ++k;
    }
}
gdjs.EWFCode.GDTPlayerColorObjects6.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTPlayerColorObjects6 */
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects6[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TPiece"), gdjs.EWFCode.GDTPieceObjects6);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTPieceObjects6.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTPieceObjects6[i].getVariableNumber(gdjs.EWFCode.GDTPieceObjects6[i].getVariables().getFromIndex(0).getChild("ID")) == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTPieceObjects6[k] = gdjs.EWFCode.GDTPieceObjects6[i];
        ++k;
    }
}
gdjs.EWFCode.GDTPieceObjects6.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTPieceObjects6.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTPieceObjects6[i].getVariableNumber(gdjs.EWFCode.GDTPieceObjects6[i].getVariables().getFromIndex(0).getChild("Fly")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTPieceObjects6[k] = gdjs.EWFCode.GDTPieceObjects6[i];
        ++k;
    }
}
gdjs.EWFCode.GDTPieceObjects6.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTPieceObjects6 */
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects6[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumber() > 0);
}
if (isConditionTrue_0) {
gdjs.EWFCode.GDTPieceObjects5.length = 0;

gdjs.EWFCode.GDTPlayerColorObjects5.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTPlayerColorObjects5Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects5[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects5[i].setCenterPositionInScene(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HX").getAsNumber(),runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HY").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects5[i].setZOrder(3);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects5[i].setColor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumberOrString()).getAsString());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects5[i].returnVariable(gdjs.EWFCode.GDTPlayerColorObjects5[i].getVariables().getFromIndex(0).getChild("ID")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects5[i].returnVariable(gdjs.EWFCode.GDTPlayerColorObjects5[i].getVariables().getFromIndex(0).getChild("Fly")).setNumber(0);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTPieceObjects5Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects5[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects5[i].setCenterPositionInScene(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HX").getAsNumber(),runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HY").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects5[i].setZOrder(4);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects5[i].getBehavior("Animation").setAnimationIndex(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumber() - 1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects5[i].returnVariable(gdjs.EWFCode.GDTPieceObjects5[i].getVariables().getFromIndex(0).getChild("ID")).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects5[i].returnVariable(gdjs.EWFCode.GDTPieceObjects5[i].getVariables().getFromIndex(0).getChild("Fly")).setNumber(0);
}
}
}

}


};gdjs.EWFCode.eventsList119 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TTileColor"), gdjs.EWFCode.GDTTileColorObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTileColorObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTileColorObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTileColorObjects5[i].getVariables().getFromIndex(0).getChild("ID")) == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTileColorObjects5[k] = gdjs.EWFCode.GDTTileColorObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTileColorObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTileColorObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects5[i].setColor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("15").getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TTileColor"), gdjs.EWFCode.GDTTileColorObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTileColorObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTileColorObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTileColorObjects5[i].getVariables().getFromIndex(0).getChild("ID")) == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTileColorObjects5[k] = gdjs.EWFCode.GDTTileColorObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTileColorObjects5.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTileColorObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects5[i].setColor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").getAsNumberOrString()).getAsString());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumber() != runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HS").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumber() != runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HS").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).getAsNumber());
}

{ //Subevents
gdjs.EWFCode.eventsList118(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").add(1);
}
}

}


};gdjs.EWFCode.eventsList120 = function(runtimeScene) {

{


const repeatCount4 = runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HRows").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber();
for (let repeatIndex4 = 0;repeatIndex4 < repeatCount4;++repeatIndex4) {

let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HX").setNumber(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBX").getAsNumber() + (gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber()) - (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() - 1) / 2) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber()));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HY").setNumber(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBY").getAsNumber() + (Math.floor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumber() / runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber()) - (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HRows").getAsNumber() - 1) / 2) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber()));
}

{ //Subevents: 
gdjs.EWFCode.eventsList119(runtimeScene);} //Subevents end.
}
}

}


};gdjs.EWFCode.eventsList121 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBurst").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HProg").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFZ").setNumber(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HD").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBC").getAsNumberOrString()).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBC").getAsNumberOrString()).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDi").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HX0").setNumber(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBX").getAsNumber() + (gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBC").getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber()) - (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber() - 1) / 2) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber()));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HY0").setNumber(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBY").getAsNumber() + (Math.floor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBC").getAsNumber() / runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HCols").getAsNumber()) - (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HRows").getAsNumber() - 1) / 2) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber()));
}

{ //Subevents
gdjs.EWFCode.eventsList112(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HProg").add(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) / runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFlyTime").getAsNumber());
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TPlayerColor"), gdjs.EWFCode.GDTPlayerColorObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTPlayerColorObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTPlayerColorObjects4[i].getVariableNumber(gdjs.EWFCode.GDTPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("Fly")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTPlayerColorObjects4[k] = gdjs.EWFCode.GDTPlayerColorObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTPlayerColorObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTPlayerColorObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects4[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(gdjs.EWFCode.GDTPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("SX").getAsNumber() + gdjs.EWFCode.GDTPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("DX").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber() * Math.min(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HProg").getAsNumber(), 1)),gdjs.evtTools.common.trunc(gdjs.EWFCode.GDTPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("SY").getAsNumber() + gdjs.EWFCode.GDTPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("DY").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber() * Math.min(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HProg").getAsNumber(), 1)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TPiece"), gdjs.EWFCode.GDTPieceObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTPieceObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTPieceObjects4[i].getVariableNumber(gdjs.EWFCode.GDTPieceObjects4[i].getVariables().getFromIndex(0).getChild("Fly")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTPieceObjects4[k] = gdjs.EWFCode.GDTPieceObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTPieceObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTPieceObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects4[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(gdjs.EWFCode.GDTPieceObjects4[i].getVariables().getFromIndex(0).getChild("SX").getAsNumber() + gdjs.EWFCode.GDTPieceObjects4[i].getVariables().getFromIndex(0).getChild("DX").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber() * Math.min(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HProg").getAsNumber(), 1)),gdjs.evtTools.common.trunc(gdjs.EWFCode.GDTPieceObjects4[i].getVariables().getFromIndex(0).getChild("SY").getAsNumber() + gdjs.EWFCode.GDTPieceObjects4[i].getVariables().getFromIndex(0).getChild("DY").getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSp").getAsNumber() * Math.min(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HProg").getAsNumber(), 1)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HProg").getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HFly").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDi").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HT").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HGap").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HC1").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HC2").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HHi").setNumber(3 - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBO").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(1);
}

{ //Subevents
gdjs.EWFCode.eventsList117(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HDraw").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").setNumber(0);
}

{ //Subevents
gdjs.EWFCode.eventsList120(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList122 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.EWFCode.GDTitleObjects4);
{for(var i = 0, len = gdjs.EWFCode.GDTitleObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTitleObjects4[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TitleScale").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BreathAmp").getAsNumber() * Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BreathSpeed").getAsNumber()));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTitleObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTitleObjects4[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YTitle").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HWin").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects3[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects3[i].getVariables().getFromIndex(0).getChild("Kind")) == 21 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects3[k] = gdjs.EWFCode.GDTTextObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects3 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects3[i].setPosition(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBX").getAsNumber() - (gdjs.EWFCode.GDTTextObjects3[i].getWidth()) / 2),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBY").getAsNumber() - (gdjs.EWFCode.GDTTextObjects3[i].getHeight()) / 2));
}
}
}

}


};gdjs.EWFCode.eventsList123 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects3[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects3[k] = gdjs.EWFCode.GDTButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects3[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects3[i].getVariables().getFromIndex(0).getChild("Down")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects3[k] = gdjs.EWFCode.GDTButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTButtonObjects3 */
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects3[i].setAnimationFrame(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects3[i].returnVariable(gdjs.EWFCode.GDTButtonObjects3[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects2.length;i<l;++i) {
    if ( !(gdjs.EWFCode.GDTButtonObjects2[i].getBehavior("ButtonFSM").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects2[k] = gdjs.EWFCode.GDTButtonObjects2[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects2.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects2[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects2[i].getVariables().getFromIndex(0).getChild("Down")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects2[k] = gdjs.EWFCode.GDTButtonObjects2[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects2.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTButtonObjects2 */
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects2.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects2[i].setAnimationFrame(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects2.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects2[i].returnVariable(gdjs.EWFCode.GDTButtonObjects2[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(0);
}
}
}

}


};gdjs.EWFCode.eventsList124 = function(runtimeScene) {

{


gdjs.EWFCode.eventsList100(runtimeScene);
}


{


gdjs.EWFCode.eventsList104(runtimeScene);
}


{


gdjs.EWFCode.eventsList106(runtimeScene);
}


{


gdjs.EWFCode.eventsList107(runtimeScene);
}


{


gdjs.EWFCode.eventsList110(runtimeScene);
}


{


gdjs.EWFCode.eventsList121(runtimeScene);
}


{


gdjs.EWFCode.eventsList122(runtimeScene);
}


{


gdjs.EWFCode.eventsList123(runtimeScene);
}


};gdjs.EWFCode.eventsList125 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextScale").setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("WarnScale").setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileScale").setNumber(0.5);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").setNumber(330);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TitleScale").setNumber(1.2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BreathAmp").setNumber(0.03);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BreathSpeed").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ClickGap").setNumber(0.5);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("InactiveOpacity").setNumber(100);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HoldTime").setNumber(0.5);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YTitle").setNumber(160);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YGame").setNumber(320);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YAI").setNumber(395);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YBoard").setNumber(470);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YSize").setNumber(545);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YMusicT").setNumber(320);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YMusicS").setNumber(390);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YSoundT").setNumber(470);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YSoundS").setNumber(540);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YPLabel").setNumber(620);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YPNum").setNumber(665);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YTiles").setNumber(790);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").setNumber(50);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnGap").setNumber(30);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Gray").setString("150;150;150");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("White").setString("255;255;255");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CRed").setString("255;40;40");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ModeName").getChild("0").setString("Game: VS AI");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ModeName").getChild("1").setString("Game: 2 Players");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ModeName").getChild("2").setString("Game: 3 Players");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ModeName").getChild("3").setString("Game: 4 Players");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIName").getChild("1").setString("AI Opponent: Easy");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIName").getChild("2").setString("AI Opponent: Normal");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIName").getChild("3").setString("AI Opponent: Hard");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIName").getChild("4").setString("AI Opponent: Evil");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AICol").getChild("1").setString("255;255;255");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AICol").getChild("2").setString("0;220;170");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AICol").getChild("3").setString("255;220;0");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AICol").getChild("4").setString("255;40;40");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BoardName").getChild("0").setString("Board: Empty");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BoardName").getChild("1").setString("Board: Filled");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BoardName").getChild("2").setString("Board: Filled Unfair");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BoardCol").getChild("0").setString("255;255;255");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BoardCol").getChild("1").setString("255;220;0");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BoardCol").getChild("2").setString("255;40;40");
}
}

}


};gdjs.EWFCode.eventsList126 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TBuild").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TOverlay").setNumber(0);
}
}

}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTextObjects7Objects = Hashtable.newFrom({"TText": gdjs.EWFCode.GDTTextObjects7});
gdjs.EWFCode.eventsList127 = function(runtimeScene) {

};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTileColorObjects7Objects = Hashtable.newFrom({"TTileColor": gdjs.EWFCode.GDTTileColorObjects7});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTilesObjects7Objects = Hashtable.newFrom({"TTiles": gdjs.EWFCode.GDTTilesObjects7});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTPlayerColorObjects7Objects = Hashtable.newFrom({"TPlayerColor": gdjs.EWFCode.GDTPlayerColorObjects7});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTPieceObjects7Objects = Hashtable.newFrom({"TPiece": gdjs.EWFCode.GDTPieceObjects7});
gdjs.EWFCode.eventsList128 = function(runtimeScene) {

};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTSliderObjects7Objects = Hashtable.newFrom({"TSlider": gdjs.EWFCode.GDTSliderObjects7});
gdjs.EWFCode.eventsList129 = function(runtimeScene) {

};gdjs.EWFCode.eventsList130 = function(runtimeScene) {

{


const repeatCount7 = 15;
for (let repeatIndex7 = 0;repeatIndex7 < repeatCount7;++repeatIndex7) {
gdjs.EWFCode.GDTTextObjects7.length = 0;


let isConditionTrue_0 = false;
if (true)
{
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTextObjects7Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects7[i].returnVariable(gdjs.EWFCode.GDTTextObjects7[i].getVariables().getFromIndex(0).getChild("Kind")).setNumber(gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber());
}
}
{gdjs.EWFCode.localVariables[0].getFromIndex(0).add(1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects6);
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects6[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TextScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects6[i].setTextAlignment("center");
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects6[i].setZOrder(6);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects6);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects6.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects6[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects6[i].getVariables().getFromIndex(0).getChild("Kind")) == 15 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects6[k] = gdjs.EWFCode.GDTTextObjects6[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects6.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects6 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects6[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("WarnScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects6[i].setTextAlignment("left");
}
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.EWFCode.localVariables[0].getFromIndex(0).setNumber(1);
}
}

}


{


const repeatCount7 = 4;
for (let repeatIndex7 = 0;repeatIndex7 < repeatCount7;++repeatIndex7) {
gdjs.EWFCode.GDTPieceObjects7.length = 0;

gdjs.EWFCode.GDTPlayerColorObjects7.length = 0;

gdjs.EWFCode.GDTTileColorObjects7.length = 0;

gdjs.EWFCode.GDTTilesObjects7.length = 0;


let isConditionTrue_0 = false;
if (true)
{
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTileColorObjects7Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects7[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects7[i].setZOrder(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects7[i].returnVariable(gdjs.EWFCode.GDTTileColorObjects7[i].getVariables().getFromIndex(0).getChild("P")).setNumber(gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber());
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTTilesObjects7Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects7[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects7[i].setZOrder(2);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects7[i].returnVariable(gdjs.EWFCode.GDTTilesObjects7[i].getVariables().getFromIndex(0).getChild("P")).setNumber(gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber());
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTPlayerColorObjects7Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects7[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects7[i].setZOrder(3);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects7[i].returnVariable(gdjs.EWFCode.GDTPlayerColorObjects7[i].getVariables().getFromIndex(0).getChild("P")).setNumber(gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber());
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTPieceObjects7Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects7[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TileScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects7[i].setZOrder(4);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects7[i].getBehavior("Animation").setAnimationIndex(2);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects7[i].returnVariable(gdjs.EWFCode.GDTPieceObjects7[i].getVariables().getFromIndex(0).getChild("P")).setNumber(gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber());
}
}
{gdjs.EWFCode.localVariables[0].getFromIndex(0).add(1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.EWFCode.localVariables[0].getFromIndex(0).setNumber(1);
}
}

}


{


const repeatCount7 = 2;
for (let repeatIndex7 = 0;repeatIndex7 < repeatCount7;++repeatIndex7) {
gdjs.EWFCode.GDTSliderObjects7.length = 0;


let isConditionTrue_0 = false;
if (true)
{
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTSliderObjects7Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTSliderObjects7.length ;i < len;++i) {
    gdjs.EWFCode.GDTSliderObjects7[i].returnVariable(gdjs.EWFCode.GDTSliderObjects7[i].getVariables().getFromIndex(0).getChild("Kind")).setNumber(gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber());
}
}
{gdjs.EWFCode.localVariables[0].getFromIndex(0).add(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TSlider"), gdjs.EWFCode.GDTSliderObjects6);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTSliderObjects6.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTSliderObjects6[i].getVariableNumber(gdjs.EWFCode.GDTSliderObjects6[i].getVariables().getFromIndex(0).getChild("Kind")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTSliderObjects6[k] = gdjs.EWFCode.GDTSliderObjects6[i];
        ++k;
    }
}
gdjs.EWFCode.GDTSliderObjects6.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTSliderObjects6 */
{for(var i = 0, len = gdjs.EWFCode.GDTSliderObjects6.length ;i < len;++i) {
    gdjs.EWFCode.GDTSliderObjects6[i].SetValue(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music").getAsNumber(), null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TSlider"), gdjs.EWFCode.GDTSliderObjects5);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTSliderObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTSliderObjects5[i].getVariableNumber(gdjs.EWFCode.GDTSliderObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTSliderObjects5[k] = gdjs.EWFCode.GDTSliderObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTSliderObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTSliderObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTSliderObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTSliderObjects5[i].SetValue(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound").getAsNumber(), null);
}
}
}

}


};gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTButtonObjects5Objects = Hashtable.newFrom({"TButton": gdjs.EWFCode.GDTButtonObjects5});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTButtonObjects5Objects = Hashtable.newFrom({"TButton": gdjs.EWFCode.GDTButtonObjects5});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTButtonObjects5Objects = Hashtable.newFrom({"TButton": gdjs.EWFCode.GDTButtonObjects5});
gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTitleObjects4Objects = Hashtable.newFrom({"Title": gdjs.EWFCode.GDTitleObjects4});
gdjs.EWFCode.eventsList131 = function(runtimeScene) {

{


{
const variables = new gdjs.VariablesContainer();
{
const variable = new gdjs.Variable();
variable.setNumber(1);
variables._declare("Adv", variable);
}
gdjs.EWFCode.localVariables.push(variables);
}
let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.EWFCode.eventsList130(runtimeScene);} //End of subevents
}
gdjs.EWFCode.localVariables.pop();

}


{


let isConditionTrue_0 = false;
{
gdjs.EWFCode.GDTButtonObjects5.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTButtonObjects5Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ButtonScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Animation").pauseAnimation();
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].setAnimationFrame(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].returnVariable(gdjs.EWFCode.GDTButtonObjects5[i].getVariables().getFromIndex(0).getChild("Type")).setNumber(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].returnVariable(gdjs.EWFCode.GDTButtonObjects5[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(0);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.EWFCode.GDTButtonObjects5.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTButtonObjects5Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ButtonScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Animation").setAnimationIndex(3);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Animation").pauseAnimation();
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].setAnimationFrame(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].returnVariable(gdjs.EWFCode.GDTButtonObjects5[i].getVariables().getFromIndex(0).getChild("Type")).setNumber(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].returnVariable(gdjs.EWFCode.GDTButtonObjects5[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(0);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.EWFCode.GDTButtonObjects5.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTButtonObjects5Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ButtonScale").getAsNumber());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Animation").setAnimationIndex(4);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].getBehavior("Animation").pauseAnimation();
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].setAnimationFrame(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].returnVariable(gdjs.EWFCode.GDTButtonObjects5[i].getVariables().getFromIndex(0).getChild("Type")).setNumber(2);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects5[i].returnVariable(gdjs.EWFCode.GDTButtonObjects5[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(0);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.EWFCode.GDTitleObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.EWFCode.mapOfGDgdjs_9546EWFCode_9546GDTitleObjects4Objects, 0, 0, "Settings");
}
{for(var i = 0, len = gdjs.EWFCode.GDTitleObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTitleObjects4[i].setZOrder(5);
}
}
}

}


};gdjs.EWFCode.eventsList132 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TBuild").getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TBuild").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TWidth").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("THeight").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCycle").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Resolve").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundDrag").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundTick").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("MinCol").setNumber(5);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HoldTimer").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HoldTime").getAsNumber());
}

{ //Subevents
gdjs.EWFCode.eventsList131(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TClear").getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects3);
gdjs.copyArray(runtimeScene.getObjects("TPiece"), gdjs.EWFCode.GDTPieceObjects3);
gdjs.copyArray(runtimeScene.getObjects("TPlayerColor"), gdjs.EWFCode.GDTPlayerColorObjects3);
gdjs.copyArray(runtimeScene.getObjects("TSlider"), gdjs.EWFCode.GDTSliderObjects3);
gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects3);
gdjs.copyArray(runtimeScene.getObjects("TTileColor"), gdjs.EWFCode.GDTTileColorObjects3);
gdjs.copyArray(runtimeScene.getObjects("TTiles"), gdjs.EWFCode.GDTTilesObjects3);
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.EWFCode.GDTitleObjects3);
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTSliderObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTSliderObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects3[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTitleObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTitleObjects3[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TClear").setNumber(0);
}
}

}


};gdjs.EWFCode.eventsList133 = function(runtimeScene) {

};gdjs.EWFCode.eventsList134 = function(runtimeScene) {

{


const repeatCount5 = 4;
for (let repeatIndex5 = 0;repeatIndex5 < repeatCount5;++repeatIndex5) {

let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TX").getChild(5 + gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber()).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() + (gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber() - 1.5) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TX").getChild(9 + gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber()).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() + (gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber() - 1.5) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TY").getChild(5 + gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber()).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YPLabel").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TY").getChild(9 + gdjs.EWFCode.localVariables[0].getFromIndex(0).getAsNumber()).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YPNum").getAsNumber());
}
{gdjs.EWFCode.localVariables[0].getFromIndex(0).add(1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("TPiece"), gdjs.EWFCode.GDTPieceObjects4);
gdjs.copyArray(runtimeScene.getObjects("TPlayerColor"), gdjs.EWFCode.GDTPlayerColorObjects4);
gdjs.copyArray(runtimeScene.getObjects("TTileColor"), gdjs.EWFCode.GDTTileColorObjects4);
gdjs.copyArray(runtimeScene.getObjects("TTiles"), gdjs.EWFCode.GDTTilesObjects4);
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects4[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() + (gdjs.EWFCode.GDTTileColorObjects4[i].getVariables().getFromIndex(0).getChild("P").getAsNumber() - 2.5) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YTiles").getAsNumber()));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects4[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() + (gdjs.EWFCode.GDTTilesObjects4[i].getVariables().getFromIndex(0).getChild("P").getAsNumber() - 2.5) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YTiles").getAsNumber()));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects4[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() + (gdjs.EWFCode.GDTPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("P").getAsNumber() - 2.5) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YTiles").getAsNumber()));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects4[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() + (gdjs.EWFCode.GDTPieceObjects4[i].getVariables().getFromIndex(0).getChild("P").getAsNumber() - 2.5) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YTiles").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTButtonObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects4[i].setPosition(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Right").getAsNumber() - (gdjs.EWFCode.GDTButtonObjects4[i].getWidth()) - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTButtonObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects4[i].setPosition(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Right").getAsNumber() - (gdjs.EWFCode.GDTButtonObjects4[i].getWidth()) - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Bottom").getAsNumber() - (gdjs.EWFCode.GDTButtonObjects4[i].getHeight()) - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTButtonObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects4[i].setPosition(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Left").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Bottom").getAsNumber() - (gdjs.EWFCode.GDTButtonObjects4[i].getHeight()) - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TSlider"), gdjs.EWFCode.GDTSliderObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTSliderObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTSliderObjects4[i].getVariableNumber(gdjs.EWFCode.GDTSliderObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTSliderObjects4[k] = gdjs.EWFCode.GDTSliderObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTSliderObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTSliderObjects4 */
gdjs.copyArray(runtimeScene.getObjects("TTiles"), gdjs.EWFCode.GDTTilesObjects4);
{for(var i = 0, len = gdjs.EWFCode.GDTSliderObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTSliderObjects4[i].getBehavior("Resizable").setWidth((( gdjs.EWFCode.GDTTilesObjects4.length === 0 ) ? 0 :gdjs.EWFCode.GDTTilesObjects4[0].getWidth()) * 2);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTSliderObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTSliderObjects4[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YMusicS").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TSlider"), gdjs.EWFCode.GDTSliderObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTSliderObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTSliderObjects3[i].getVariableNumber(gdjs.EWFCode.GDTSliderObjects3[i].getVariables().getFromIndex(0).getChild("Kind")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTSliderObjects3[k] = gdjs.EWFCode.GDTSliderObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTSliderObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTSliderObjects3 */
gdjs.copyArray(runtimeScene.getObjects("TTiles"), gdjs.EWFCode.GDTTilesObjects3);
{for(var i = 0, len = gdjs.EWFCode.GDTSliderObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTSliderObjects3[i].getBehavior("Resizable").setWidth((( gdjs.EWFCode.GDTTilesObjects3.length === 0 ) ? 0 :gdjs.EWFCode.GDTTilesObjects3[0].getWidth()) * 2);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTSliderObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTSliderObjects3[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YSoundS").getAsNumber()));
}
}
}

}


};gdjs.EWFCode.eventsList135 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TWidth").getAsNumber() != gdjs.evtTools.camera.getCameraWidth(runtimeScene, "Settings", 0));
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("THeight").getAsNumber() != gdjs.evtTools.camera.getCameraHeight(runtimeScene, "Settings", 0));
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TWidth").setNumber(gdjs.evtTools.camera.getCameraWidth(runtimeScene, "Settings", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("THeight").setNumber(gdjs.evtTools.camera.getCameraHeight(runtimeScene, "Settings", 0));
}
}

}


{


{
const variables = new gdjs.VariablesContainer();
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("I", variable);
}
gdjs.EWFCode.localVariables.push(variables);
}
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").setNumber(gdjs.evtTools.camera.getCameraBorderLeft(runtimeScene, "Settings", 0) + gdjs.evtTools.camera.getCameraWidth(runtimeScene, "Settings", 0) / 2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Left").setNumber(gdjs.evtTools.camera.getCameraBorderLeft(runtimeScene, "Settings", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").setNumber(gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "Settings", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Bottom").setNumber(gdjs.evtTools.camera.getCameraBorderBottom(runtimeScene, "Settings", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Right").setNumber(gdjs.evtTools.camera.getCameraBorderRight(runtimeScene, "Settings", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TX").getChild("1").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TX").getChild("2").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TX").getChild("3").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TX").getChild("4").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TX").getChild("13").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TX").getChild("14").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("PGap").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TY").getChild("1").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YGame").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TY").getChild("2").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YAI").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TY").getChild("3").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YBoard").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TY").getChild("4").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YSize").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TY").getChild("13").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YMusicT").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TY").getChild("14").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YSoundT").getAsNumber());
}

{ //Subevents
gdjs.EWFCode.eventsList134(runtimeScene);} //End of subevents
}
gdjs.EWFCode.localVariables.pop();

}


};gdjs.EWFCode.eventsList136 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardCol").getAsNumber() > 15);
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardCol").setNumber(5);
}
}

}


};gdjs.EWFCode.eventsList137 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").setNumber(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() + 1, 4));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TDir").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Resolve").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").setNumber(2);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() == 0);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AILevel").setNumber(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AILevel").getAsNumber(), 4) + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").setNumber(2);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 3 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() == 0);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board").setNumber(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board").getAsNumber() + 1, 3));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").setNumber(2);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 4 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardCol").add(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").setNumber(2);
}

{ //Subevents
gdjs.EWFCode.eventsList136(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TTiles"), gdjs.EWFCode.GDTTilesObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTilesObjects4[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTilesObjects4[k] = gdjs.EWFCode.GDTTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTilesObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTilesObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTilesObjects4[i].getVariableNumber(gdjs.EWFCode.GDTTilesObjects4[i].getVariables().getFromIndex(0).getChild("P")) <= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTilesObjects4[k] = gdjs.EWFCode.GDTTilesObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTilesObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "Settings", 0) < (( gdjs.EWFCode.GDTTilesObjects4.length === 0 ) ? 0 :gdjs.EWFCode.GDTTilesObjects4[0].getCenterXInScene()));
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTilesObjects4 */
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetP").setNumber(((gdjs.EWFCode.GDTTilesObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTTilesObjects4[0].getVariables()).getFromIndex(0).getChild("P").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TDir").setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCycle").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TTiles"), gdjs.EWFCode.GDTTilesObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTilesObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTilesObjects3[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTilesObjects3[k] = gdjs.EWFCode.GDTTilesObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTilesObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTilesObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTilesObjects3[i].getVariableNumber(gdjs.EWFCode.GDTTilesObjects3[i].getVariables().getFromIndex(0).getChild("P")) <= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTilesObjects3[k] = gdjs.EWFCode.GDTTilesObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTilesObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "Settings", 0) >= (( gdjs.EWFCode.GDTTilesObjects3.length === 0 ) ? 0 :gdjs.EWFCode.GDTTilesObjects3[0].getCenterXInScene()));
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTilesObjects3 */
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetP").setNumber(((gdjs.EWFCode.GDTTilesObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.EWFCode.GDTTilesObjects3[0].getVariables()).getFromIndex(0).getChild("P").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TDir").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCycle").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList138 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() >= 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("2").getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("1").getAsNumber());
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetP").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCycle").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() >= 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("3").getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("1").getAsNumber());
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetP").setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCycle").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() >= 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("3").getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("2").getAsNumber());
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetP").setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCycle").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() >= 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("4").getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("1").getAsNumber());
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetP").setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCycle").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() >= 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("4").getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("2").getAsNumber());
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetP").setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCycle").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() >= 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("4").getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("3").getAsNumber());
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetP").setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCycle").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Resolve").setNumber(0);
}
}

}


};gdjs.EWFCode.eventsList139 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SJ").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumberOrString()).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumber() != runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetP").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").getAsNumber() <= runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SJ").getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cand").getAsNumber());
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Taken").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").add(1);
}
}

}


};gdjs.EWFCode.eventsList140 = function(runtimeScene) {

{


const repeatCount8 = 4;
for (let repeatIndex8 = 0;repeatIndex8 < repeatCount8;++repeatIndex8) {

let isConditionTrue_0 = false;
if (true)
{

{ //Subevents: 
gdjs.EWFCode.eventsList139(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Taken").getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Found").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetP").getAsNumberOrString()).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cand").getAsNumber());
}
}

}


};gdjs.EWFCode.eventsList141 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Found").getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cand").setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cand").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TDir").getAsNumber() + 15, 15));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Taken").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("J").setNumber(1);
}

{ //Subevents
gdjs.EWFCode.eventsList140(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList142 = function(runtimeScene) {

{


const repeatCount5 = 15;
for (let repeatIndex5 = 0;repeatIndex5 < repeatCount5;++repeatIndex5) {

let isConditionTrue_0 = false;
if (true)
{

{ //Subevents: 
gdjs.EWFCode.eventsList141(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P1Color").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("1").getAsNumber());
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P2Color").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("2").getAsNumber());
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P3Color").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("3").getAsNumber());
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P4Color").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("4").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCycle").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").setNumber(2);
}
}

}


};gdjs.EWFCode.eventsList143 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Resolve").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() < 2);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("1").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P1Color").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("2").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P2Color").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("3").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P3Color").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("4").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P4Color").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Coll").setNumber(0);
}

{ //Subevents
gdjs.EWFCode.eventsList138(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TCycle").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("1").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P1Color").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("2").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P2Color").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("3").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P3Color").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild("4").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P4Color").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Cand").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SC").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SetP").getAsNumberOrString()).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Found").setNumber(0);
}

{ //Subevents
gdjs.EWFCode.eventsList142(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList144 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").setNumber(3);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").setNumber(4);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() < 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild("3").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Gray").getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TT").getChild("3").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Gray").getAsString());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() < 4);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild("4").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Gray").getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TT").getChild("4").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Gray").getAsString());
}
}

}


};gdjs.EWFCode.eventsList145 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CI").getChild("1").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P1Color").getAsNumber() + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CI").getChild("2").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P2Color").getAsNumber() + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CI").getChild("3").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P3Color").getAsNumber() + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CI").getChild("4").setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P4Color").getAsNumber() + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild("1").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P1Color").getAsNumber()).getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild("2").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P2Color").getAsNumber()).getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild("3").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P3Color").getAsNumber()).getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild("4").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("P4Color").getAsNumber()).getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TT").getChild("1").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("15").getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TT").getChild("2").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("15").getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TT").getChild("3").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("15").getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TT").getChild("4").setString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Colors").getChild("15").getAsString());
}

{ //Subevents
gdjs.EWFCode.eventsList144(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList146 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() >= 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TChanged").setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TOverlay").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() != runtimeScene.getGame().getVariables().getFromIndex(1).getChild("StartMode").getAsNumber());
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TChanged").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TOverlay").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardCol").getAsNumber() != runtimeScene.getGame().getVariables().getFromIndex(1).getChild("StartCol").getAsNumber());
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TChanged").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TOverlay").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AILevel").getAsNumber() != runtimeScene.getGame().getVariables().getFromIndex(1).getChild("StartAI").getAsNumber());
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TChanged").setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TOverlay").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board").getAsNumber() != runtimeScene.getGame().getVariables().getFromIndex(1).getChild("StartBoard").getAsNumber());
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TChanged").setNumber(1);
}
}

}


};gdjs.EWFCode.eventsList147 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ModeName").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber()).getAsString());
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AIName").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AILevel").getAsNumber()).getAsString());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].setTint(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AICol").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AILevel").getAsNumber()).getAsString());
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) == 3 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BoardName").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board").getAsNumber()).getAsString());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].setTint(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BoardCol").getChild(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board").getAsNumber()).getAsString());
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) == 3 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() != 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Text").setText("Board: Empty");
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) == 4 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Text").setText("Size: 5x" + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BoardCol").getAsNumber()));
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) >= 5 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) <= 8 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Text").setText("P" + gdjs.evtTools.common.toString(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind").getAsNumber() - 4));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].setTint(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind").getAsNumber() - 4).getAsString());
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) >= 9 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) <= 12 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.floor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CI").getChild(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind").getAsNumber() - 8).getAsNumber() / 10)) + gdjs.evtTools.common.toString(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CI").getChild(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind").getAsNumber() - 8).getAsNumber(), 10)) + "/15");
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) == 13 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Text").setText("Music " + gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music").getAsNumber())));
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) == 14 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Text").setText("Sound " + gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound").getAsNumber())));
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) >= 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) <= 3 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Mode").getAsNumber() != 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].setTint(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Gray").getAsString());
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) >= 9 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) <= 12 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) > 8 + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Text").setText("");
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) >= 5 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) <= 8 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects5[i].getVariables().getFromIndex(0).getChild("Kind")) > 4 + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects5[k] = gdjs.EWFCode.GDTTextObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects5.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Opacity").setOpacity(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("InactiveOpacity").getAsNumber());
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTileColorObjects4, gdjs.EWFCode.GDTTileColorObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTileColorObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTileColorObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTileColorObjects5[i].getVariables().getFromIndex(0).getChild("P")) > runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTileColorObjects5[k] = gdjs.EWFCode.GDTTileColorObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTileColorObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTileColorObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects5[i].getBehavior("Opacity").setOpacity(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("InactiveOpacity").getAsNumber());
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTTilesObjects4, gdjs.EWFCode.GDTTilesObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTilesObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTilesObjects5[i].getVariableNumber(gdjs.EWFCode.GDTTilesObjects5[i].getVariables().getFromIndex(0).getChild("P")) > runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTilesObjects5[k] = gdjs.EWFCode.GDTTilesObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTilesObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTilesObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects5[i].getBehavior("Opacity").setOpacity(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("InactiveOpacity").getAsNumber());
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTPlayerColorObjects4, gdjs.EWFCode.GDTPlayerColorObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTPlayerColorObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTPlayerColorObjects5[i].getVariableNumber(gdjs.EWFCode.GDTPlayerColorObjects5[i].getVariables().getFromIndex(0).getChild("P")) > runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTPlayerColorObjects5[k] = gdjs.EWFCode.GDTPlayerColorObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTPlayerColorObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTPlayerColorObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects5[i].getBehavior("Opacity").setOpacity(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("InactiveOpacity").getAsNumber());
}
}
}

}


{

gdjs.copyArray(gdjs.EWFCode.GDTPieceObjects4, gdjs.EWFCode.GDTPieceObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTPieceObjects5.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTPieceObjects5[i].getVariableNumber(gdjs.EWFCode.GDTPieceObjects5[i].getVariables().getFromIndex(0).getChild("P")) > runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TP").getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTPieceObjects5[k] = gdjs.EWFCode.GDTPieceObjects5[i];
        ++k;
    }
}
gdjs.EWFCode.GDTPieceObjects5.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTPieceObjects5 */
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects5[i].getBehavior("Opacity").setOpacity(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("InactiveOpacity").getAsNumber());
}
}
}

}


{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.EWFCode.GDTPlayerColorObjects4 */
/* Reuse gdjs.EWFCode.GDTTileColorObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects4[i].setColor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TT").getChild(gdjs.EWFCode.GDTTileColorObjects4[i].getVariables().getFromIndex(0).getChild("P").getAsNumberOrString()).getAsString());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects4[i].setColor(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Tint").getChild(gdjs.EWFCode.GDTPlayerColorObjects4[i].getVariables().getFromIndex(0).getChild("P").getAsNumberOrString()).getAsString());
}
}
}

}


};gdjs.EWFCode.eventsList148 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TPiece"), gdjs.EWFCode.GDTPieceObjects4);
gdjs.copyArray(runtimeScene.getObjects("TPlayerColor"), gdjs.EWFCode.GDTPlayerColorObjects4);
gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);
gdjs.copyArray(runtimeScene.getObjects("TTileColor"), gdjs.EWFCode.GDTTileColorObjects4);
gdjs.copyArray(runtimeScene.getObjects("TTiles"), gdjs.EWFCode.GDTTilesObjects4);
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].setTint(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("White").getAsString());
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTileColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTileColorObjects4[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTilesObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTilesObjects4[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPlayerColorObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTPlayerColorObjects4[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTPieceObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTPieceObjects4[i].getBehavior("Opacity").setOpacity(255);
}
}

{ //Subevents
gdjs.EWFCode.eventsList147(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects3[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects3[i].getVariables().getFromIndex(0).getChild("Kind")) < 15 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects3[k] = gdjs.EWFCode.GDTTextObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects3 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects3[i].setPosition(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TX").getChild(gdjs.EWFCode.GDTTextObjects3[i].getVariables().getFromIndex(0).getChild("Kind").getAsNumberOrString()).getAsNumber() - (gdjs.EWFCode.GDTTextObjects3[i].getWidth()) / 2),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TY").getChild(gdjs.EWFCode.GDTTextObjects3[i].getVariables().getFromIndex(0).getChild("Kind").getAsNumberOrString()).getAsNumber()));
}
}
}

}


};gdjs.EWFCode.eventsList149 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.EWFCode.GDTTextObjects4, gdjs.EWFCode.GDTTextObjects5);

{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Scale").setScale(4);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects5.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects5[i].getBehavior("Text").setText("< - Hold this button for half a second\n< - To start New Game with Your changes");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 1) > 0.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20825084);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects4 */
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FlipColors").setNumber(Math.abs(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FlipColors").getAsNumber() - 255));
}
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].setTint("255;" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FlipColors").getAsNumber()) + ";" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("FlipColors").getAsNumber()));
}
}
}

}


};gdjs.EWFCode.eventsList150 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 15 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TChanged").getAsNumber() == 1);
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.EWFCode.eventsList149(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TChanged").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects4[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 15 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects4[k] = gdjs.EWFCode.GDTTextObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTTextObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects4[i].getBehavior("Text").setText("");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TChanged").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTButtonObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects4[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TChanged").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTButtonObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects4[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TText"), gdjs.EWFCode.GDTTextObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() >= 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTTextObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTTextObjects3[i].getVariableNumber(gdjs.EWFCode.GDTTextObjects3[i].getVariables().getFromIndex(0).getChild("Kind")) == 15 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTTextObjects3[k] = gdjs.EWFCode.GDTTextObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTTextObjects3.length = k;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects3);
/* Reuse gdjs.EWFCode.GDTTextObjects3 */
{for(var i = 0, len = gdjs.EWFCode.GDTTextObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTTextObjects3[i].setPosition(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Left").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber() + (( gdjs.EWFCode.GDTButtonObjects3.length === 0 ) ? 0 :gdjs.EWFCode.GDTButtonObjects3[0].getWidth()) + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnGap").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Bottom").getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BtnMargin").getAsNumber() - (( gdjs.EWFCode.GDTButtonObjects3.length === 0 ) ? 0 :gdjs.EWFCode.GDTButtonObjects3[0].getHeight()) / 2 - (gdjs.EWFCode.GDTTextObjects3[i].getHeight()) / 2));
}
}
}

}


};gdjs.EWFCode.eventsList151 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.EWFCode.GDTitleObjects3);
{for(var i = 0, len = gdjs.EWFCode.GDTitleObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTitleObjects3[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TitleScale").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BreathAmp").getAsNumber() * Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * runtimeScene.getScene().getVariables().getFromIndex(1).getChild("BreathSpeed").getAsNumber()));
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTitleObjects3.length ;i < len;++i) {
    gdjs.EWFCode.GDTitleObjects3[i].setCenterPositionInScene(gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("CX").getAsNumber()),gdjs.evtTools.common.trunc(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Top").getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("YTitle").getAsNumber()));
}
}
}

}


};gdjs.EWFCode.eventsList152 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundTick").getAsNumber() <= 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundTick").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("ClickGap").getAsNumber());
}
}

}


};gdjs.EWFCode.eventsList153 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TSlider"), gdjs.EWFCode.GDTSliderObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTSliderObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTSliderObjects4[i].IsBeingDragged(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTSliderObjects4[k] = gdjs.EWFCode.GDTSliderObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTSliderObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTSliderObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTSliderObjects4[i].getVariableNumber(gdjs.EWFCode.GDTSliderObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTSliderObjects4[k] = gdjs.EWFCode.GDTSliderObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTSliderObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTSliderObjects4 */
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music").setNumber((( gdjs.EWFCode.GDTSliderObjects4.length === 0 ) ? 0 :gdjs.EWFCode.GDTSliderObjects4[0].Value(null)));
}
{gdjs.evtTools.sound.setSoundOnChannelVolume(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music").getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").setNumber(2);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TSlider"), gdjs.EWFCode.GDTSliderObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTSliderObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTSliderObjects4[i].IsBeingDragged(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTSliderObjects4[k] = gdjs.EWFCode.GDTSliderObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTSliderObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTSliderObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTSliderObjects4[i].getVariableNumber(gdjs.EWFCode.GDTSliderObjects4[i].getVariables().getFromIndex(0).getChild("Kind")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTSliderObjects4[k] = gdjs.EWFCode.GDTSliderObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTSliderObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTSliderObjects4 */
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound").setNumber((( gdjs.EWFCode.GDTSliderObjects4.length === 0 ) ? 0 :gdjs.EWFCode.GDTSliderObjects4[0].Value(null)));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundDrag").setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").setNumber(2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundDrag").getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundTick").sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}

{ //Subevents
gdjs.EWFCode.eventsList152(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundDrag").getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundTick").setNumber(0);
}
}

}


};gdjs.EWFCode.eventsList154 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Down")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTButtonObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects4[i].setAnimationFrame(1);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects4[i].returnVariable(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( !(gdjs.EWFCode.GDTButtonObjects4[i].getBehavior("ButtonFSM").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Down")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EWFCode.GDTButtonObjects4 */
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects4[i].setAnimationFrame(0);
}
}
{for(var i = 0, len = gdjs.EWFCode.GDTButtonObjects4.length ;i < len;++i) {
    gdjs.EWFCode.GDTButtonObjects4[i].returnVariable(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Down")).setNumber(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TOverlay").getAsNumber() == 0);
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.writeStringInJSONFile("ZeroX4EWF", "Group", gdjs.evtTools.network.variableStructureToJSON(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
{runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").setNumber(1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, gdjs.evtTools.runtimeScene.getSceneName(runtimeScene), false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TOverlay").getAsNumber() == 1);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SettingsOpen").setNumber(0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TChanged").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HoldTimer").sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects4[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects4[i].getVariables().getFromIndex(0).getChild("Type")) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects4.length;i<l;++i) {
    if ( !(gdjs.EWFCode.GDTButtonObjects4[i].getBehavior("ButtonFSM").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects4[k] = gdjs.EWFCode.GDTButtonObjects4[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects4.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HoldTimer").setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HoldTime").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("TChanged").getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HoldTimer").getAsNumber() <= 0);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.writeStringInJSONFile("ZeroX4EWF", "Group", gdjs.evtTools.network.variableStructureToJSON(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
{runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").setNumber(1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, gdjs.evtTools.runtimeScene.getSceneName(runtimeScene), false);
}
}

}


};gdjs.EWFCode.eventsList155 = function(runtimeScene) {

};gdjs.EWFCode.eventsList156 = function(runtimeScene) {

{


const repeatCount4 = 16;
for (let repeatIndex4 = 0;repeatIndex4 < repeatCount4;++repeatIndex4) {

let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HS").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HSO").getChild(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").getAsNumberOrString()).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").add(1);
}
}
}

}


};gdjs.EWFCode.eventsList157 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TButton"), gdjs.EWFCode.GDTButtonObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects3[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects3[k] = gdjs.EWFCode.GDTButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EWFCode.GDTButtonObjects3.length;i<l;++i) {
    if ( gdjs.EWFCode.GDTButtonObjects3[i].getVariableNumber(gdjs.EWFCode.GDTButtonObjects3[i].getVariables().getFromIndex(0).getChild("Type")) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EWFCode.GDTButtonObjects3[k] = gdjs.EWFCode.GDTButtonObjects3[i];
        ++k;
    }
}
gdjs.EWFCode.GDTButtonObjects3.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HBuild").setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("HI").setNumber(0);
}

{ //Subevents
gdjs.EWFCode.eventsList156(runtimeScene);} //End of subevents
}

}


};gdjs.EWFCode.eventsList158 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").getAsNumber() >= 1);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Assets\\Sound\\ButtonReset.aac", false, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound").getAsNumber(), 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Click").setNumber(0);
}
}

}


};gdjs.EWFCode.eventsList159 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").getAsNumber() > 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Refresh").sub(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Screen").getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("SoundDrag").setNumber(0);
}
}

}


};gdjs.EWFCode.eventsList160 = function(runtimeScene) {

{


gdjs.EWFCode.eventsList125(runtimeScene);
}


{


gdjs.EWFCode.eventsList126(runtimeScene);
}


{


gdjs.EWFCode.eventsList132(runtimeScene);
}


{


gdjs.EWFCode.eventsList135(runtimeScene);
}


{


gdjs.EWFCode.eventsList137(runtimeScene);
}


{


gdjs.EWFCode.eventsList143(runtimeScene);
}


{


gdjs.EWFCode.eventsList145(runtimeScene);
}


{


gdjs.EWFCode.eventsList146(runtimeScene);
}


{


gdjs.EWFCode.eventsList148(runtimeScene);
}


{


gdjs.EWFCode.eventsList150(runtimeScene);
}


{


gdjs.EWFCode.eventsList151(runtimeScene);
}


{


gdjs.EWFCode.eventsList153(runtimeScene);
}


{


gdjs.EWFCode.eventsList154(runtimeScene);
}


{


gdjs.EWFCode.eventsList157(runtimeScene);
}


{


gdjs.EWFCode.eventsList158(runtimeScene);
}


{


gdjs.EWFCode.eventsList159(runtimeScene);
}


};gdjs.EWFCode.eventsList161 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Update").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Retint").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("Recount").setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).getChild("AudioUpdate").setNumber(0);
}
}

}


};gdjs.EWFCode.eventsList162 = function(runtimeScene) {

{


gdjs.EWFCode.eventsList5(runtimeScene);
}


{


gdjs.EWFCode.eventsList6(runtimeScene);
}


{


gdjs.EWFCode.eventsList20(runtimeScene);
}


{


gdjs.EWFCode.eventsList23(runtimeScene);
}


{


gdjs.EWFCode.eventsList27(runtimeScene);
}


{


gdjs.EWFCode.eventsList28(runtimeScene);
}


{


gdjs.EWFCode.eventsList29(runtimeScene);
}


{


gdjs.EWFCode.eventsList30(runtimeScene);
}


{


gdjs.EWFCode.eventsList48(runtimeScene);
}


{


gdjs.EWFCode.eventsList57(runtimeScene);
}


{


gdjs.EWFCode.eventsList65(runtimeScene);
}


{


gdjs.EWFCode.eventsList80(runtimeScene);
}


{


gdjs.EWFCode.eventsList88(runtimeScene);
}


{


gdjs.EWFCode.eventsList97(runtimeScene);
}


{


gdjs.EWFCode.eventsList98(runtimeScene);
}


{


gdjs.EWFCode.eventsList99(runtimeScene);
}


{


gdjs.EWFCode.eventsList124(runtimeScene);
}


{


gdjs.EWFCode.eventsList160(runtimeScene);
}


{


gdjs.EWFCode.eventsList161(runtimeScene);
}


{


let isConditionTrue_0 = false;
{
}

}


};gdjs.EWFCode.eventsList163 = function(runtimeScene) {

{


gdjs.EWFCode.eventsList1(runtimeScene);
}


{


gdjs.EWFCode.eventsList4(runtimeScene);
}


{


gdjs.EWFCode.eventsList162(runtimeScene);
}


};

gdjs.EWFCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.EWFCode.GDTileObjects1.length = 0;
gdjs.EWFCode.GDTileObjects2.length = 0;
gdjs.EWFCode.GDTileObjects3.length = 0;
gdjs.EWFCode.GDTileObjects4.length = 0;
gdjs.EWFCode.GDTileObjects5.length = 0;
gdjs.EWFCode.GDTileObjects6.length = 0;
gdjs.EWFCode.GDTileObjects7.length = 0;
gdjs.EWFCode.GDTileObjects8.length = 0;
gdjs.EWFCode.GDTileObjects9.length = 0;
gdjs.EWFCode.GDTileObjects10.length = 0;
gdjs.EWFCode.GDRedObjects1.length = 0;
gdjs.EWFCode.GDRedObjects2.length = 0;
gdjs.EWFCode.GDRedObjects3.length = 0;
gdjs.EWFCode.GDRedObjects4.length = 0;
gdjs.EWFCode.GDRedObjects5.length = 0;
gdjs.EWFCode.GDRedObjects6.length = 0;
gdjs.EWFCode.GDRedObjects7.length = 0;
gdjs.EWFCode.GDRedObjects8.length = 0;
gdjs.EWFCode.GDRedObjects9.length = 0;
gdjs.EWFCode.GDRedObjects10.length = 0;
gdjs.EWFCode.GDBlueObjects1.length = 0;
gdjs.EWFCode.GDBlueObjects2.length = 0;
gdjs.EWFCode.GDBlueObjects3.length = 0;
gdjs.EWFCode.GDBlueObjects4.length = 0;
gdjs.EWFCode.GDBlueObjects5.length = 0;
gdjs.EWFCode.GDBlueObjects6.length = 0;
gdjs.EWFCode.GDBlueObjects7.length = 0;
gdjs.EWFCode.GDBlueObjects8.length = 0;
gdjs.EWFCode.GDBlueObjects9.length = 0;
gdjs.EWFCode.GDBlueObjects10.length = 0;
gdjs.EWFCode.GDTextObjects1.length = 0;
gdjs.EWFCode.GDTextObjects2.length = 0;
gdjs.EWFCode.GDTextObjects3.length = 0;
gdjs.EWFCode.GDTextObjects4.length = 0;
gdjs.EWFCode.GDTextObjects5.length = 0;
gdjs.EWFCode.GDTextObjects6.length = 0;
gdjs.EWFCode.GDTextObjects7.length = 0;
gdjs.EWFCode.GDTextObjects8.length = 0;
gdjs.EWFCode.GDTextObjects9.length = 0;
gdjs.EWFCode.GDTextObjects10.length = 0;
gdjs.EWFCode.GDShapePainterObjects1.length = 0;
gdjs.EWFCode.GDShapePainterObjects2.length = 0;
gdjs.EWFCode.GDShapePainterObjects3.length = 0;
gdjs.EWFCode.GDShapePainterObjects4.length = 0;
gdjs.EWFCode.GDShapePainterObjects5.length = 0;
gdjs.EWFCode.GDShapePainterObjects6.length = 0;
gdjs.EWFCode.GDShapePainterObjects7.length = 0;
gdjs.EWFCode.GDShapePainterObjects8.length = 0;
gdjs.EWFCode.GDShapePainterObjects9.length = 0;
gdjs.EWFCode.GDShapePainterObjects10.length = 0;
gdjs.EWFCode.GDResetObjects1.length = 0;
gdjs.EWFCode.GDResetObjects2.length = 0;
gdjs.EWFCode.GDResetObjects3.length = 0;
gdjs.EWFCode.GDResetObjects4.length = 0;
gdjs.EWFCode.GDResetObjects5.length = 0;
gdjs.EWFCode.GDResetObjects6.length = 0;
gdjs.EWFCode.GDResetObjects7.length = 0;
gdjs.EWFCode.GDResetObjects8.length = 0;
gdjs.EWFCode.GDResetObjects9.length = 0;
gdjs.EWFCode.GDResetObjects10.length = 0;
gdjs.EWFCode.GDCloudsObjects1.length = 0;
gdjs.EWFCode.GDCloudsObjects2.length = 0;
gdjs.EWFCode.GDCloudsObjects3.length = 0;
gdjs.EWFCode.GDCloudsObjects4.length = 0;
gdjs.EWFCode.GDCloudsObjects5.length = 0;
gdjs.EWFCode.GDCloudsObjects6.length = 0;
gdjs.EWFCode.GDCloudsObjects7.length = 0;
gdjs.EWFCode.GDCloudsObjects8.length = 0;
gdjs.EWFCode.GDCloudsObjects9.length = 0;
gdjs.EWFCode.GDCloudsObjects10.length = 0;
gdjs.EWFCode.GDSettingsObjects1.length = 0;
gdjs.EWFCode.GDSettingsObjects2.length = 0;
gdjs.EWFCode.GDSettingsObjects3.length = 0;
gdjs.EWFCode.GDSettingsObjects4.length = 0;
gdjs.EWFCode.GDSettingsObjects5.length = 0;
gdjs.EWFCode.GDSettingsObjects6.length = 0;
gdjs.EWFCode.GDSettingsObjects7.length = 0;
gdjs.EWFCode.GDSettingsObjects8.length = 0;
gdjs.EWFCode.GDSettingsObjects9.length = 0;
gdjs.EWFCode.GDSettingsObjects10.length = 0;
gdjs.EWFCode.GDSliderObjects1.length = 0;
gdjs.EWFCode.GDSliderObjects2.length = 0;
gdjs.EWFCode.GDSliderObjects3.length = 0;
gdjs.EWFCode.GDSliderObjects4.length = 0;
gdjs.EWFCode.GDSliderObjects5.length = 0;
gdjs.EWFCode.GDSliderObjects6.length = 0;
gdjs.EWFCode.GDSliderObjects7.length = 0;
gdjs.EWFCode.GDSliderObjects8.length = 0;
gdjs.EWFCode.GDSliderObjects9.length = 0;
gdjs.EWFCode.GDSliderObjects10.length = 0;
gdjs.EWFCode.GDInfoObjects1.length = 0;
gdjs.EWFCode.GDInfoObjects2.length = 0;
gdjs.EWFCode.GDInfoObjects3.length = 0;
gdjs.EWFCode.GDInfoObjects4.length = 0;
gdjs.EWFCode.GDInfoObjects5.length = 0;
gdjs.EWFCode.GDInfoObjects6.length = 0;
gdjs.EWFCode.GDInfoObjects7.length = 0;
gdjs.EWFCode.GDInfoObjects8.length = 0;
gdjs.EWFCode.GDInfoObjects9.length = 0;
gdjs.EWFCode.GDInfoObjects10.length = 0;
gdjs.EWFCode.GDTitleObjects1.length = 0;
gdjs.EWFCode.GDTitleObjects2.length = 0;
gdjs.EWFCode.GDTitleObjects3.length = 0;
gdjs.EWFCode.GDTitleObjects4.length = 0;
gdjs.EWFCode.GDTitleObjects5.length = 0;
gdjs.EWFCode.GDTitleObjects6.length = 0;
gdjs.EWFCode.GDTitleObjects7.length = 0;
gdjs.EWFCode.GDTitleObjects8.length = 0;
gdjs.EWFCode.GDTitleObjects9.length = 0;
gdjs.EWFCode.GDTitleObjects10.length = 0;
gdjs.EWFCode.GDPieceObjects1.length = 0;
gdjs.EWFCode.GDPieceObjects2.length = 0;
gdjs.EWFCode.GDPieceObjects3.length = 0;
gdjs.EWFCode.GDPieceObjects4.length = 0;
gdjs.EWFCode.GDPieceObjects5.length = 0;
gdjs.EWFCode.GDPieceObjects6.length = 0;
gdjs.EWFCode.GDPieceObjects7.length = 0;
gdjs.EWFCode.GDPieceObjects8.length = 0;
gdjs.EWFCode.GDPieceObjects9.length = 0;
gdjs.EWFCode.GDPieceObjects10.length = 0;
gdjs.EWFCode.GDPlayerColorObjects1.length = 0;
gdjs.EWFCode.GDPlayerColorObjects2.length = 0;
gdjs.EWFCode.GDPlayerColorObjects3.length = 0;
gdjs.EWFCode.GDPlayerColorObjects4.length = 0;
gdjs.EWFCode.GDPlayerColorObjects5.length = 0;
gdjs.EWFCode.GDPlayerColorObjects6.length = 0;
gdjs.EWFCode.GDPlayerColorObjects7.length = 0;
gdjs.EWFCode.GDPlayerColorObjects8.length = 0;
gdjs.EWFCode.GDPlayerColorObjects9.length = 0;
gdjs.EWFCode.GDPlayerColorObjects10.length = 0;
gdjs.EWFCode.GDTilesObjects1.length = 0;
gdjs.EWFCode.GDTilesObjects2.length = 0;
gdjs.EWFCode.GDTilesObjects3.length = 0;
gdjs.EWFCode.GDTilesObjects4.length = 0;
gdjs.EWFCode.GDTilesObjects5.length = 0;
gdjs.EWFCode.GDTilesObjects6.length = 0;
gdjs.EWFCode.GDTilesObjects7.length = 0;
gdjs.EWFCode.GDTilesObjects8.length = 0;
gdjs.EWFCode.GDTilesObjects9.length = 0;
gdjs.EWFCode.GDTilesObjects10.length = 0;
gdjs.EWFCode.GDTileColorObjects1.length = 0;
gdjs.EWFCode.GDTileColorObjects2.length = 0;
gdjs.EWFCode.GDTileColorObjects3.length = 0;
gdjs.EWFCode.GDTileColorObjects4.length = 0;
gdjs.EWFCode.GDTileColorObjects5.length = 0;
gdjs.EWFCode.GDTileColorObjects6.length = 0;
gdjs.EWFCode.GDTileColorObjects7.length = 0;
gdjs.EWFCode.GDTileColorObjects8.length = 0;
gdjs.EWFCode.GDTileColorObjects9.length = 0;
gdjs.EWFCode.GDTileColorObjects10.length = 0;
gdjs.EWFCode.GDButtonObjects1.length = 0;
gdjs.EWFCode.GDButtonObjects2.length = 0;
gdjs.EWFCode.GDButtonObjects3.length = 0;
gdjs.EWFCode.GDButtonObjects4.length = 0;
gdjs.EWFCode.GDButtonObjects5.length = 0;
gdjs.EWFCode.GDButtonObjects6.length = 0;
gdjs.EWFCode.GDButtonObjects7.length = 0;
gdjs.EWFCode.GDButtonObjects8.length = 0;
gdjs.EWFCode.GDButtonObjects9.length = 0;
gdjs.EWFCode.GDButtonObjects10.length = 0;
gdjs.EWFCode.GDTTextObjects1.length = 0;
gdjs.EWFCode.GDTTextObjects2.length = 0;
gdjs.EWFCode.GDTTextObjects3.length = 0;
gdjs.EWFCode.GDTTextObjects4.length = 0;
gdjs.EWFCode.GDTTextObjects5.length = 0;
gdjs.EWFCode.GDTTextObjects6.length = 0;
gdjs.EWFCode.GDTTextObjects7.length = 0;
gdjs.EWFCode.GDTTextObjects8.length = 0;
gdjs.EWFCode.GDTTextObjects9.length = 0;
gdjs.EWFCode.GDTTextObjects10.length = 0;
gdjs.EWFCode.GDTTilesObjects1.length = 0;
gdjs.EWFCode.GDTTilesObjects2.length = 0;
gdjs.EWFCode.GDTTilesObjects3.length = 0;
gdjs.EWFCode.GDTTilesObjects4.length = 0;
gdjs.EWFCode.GDTTilesObjects5.length = 0;
gdjs.EWFCode.GDTTilesObjects6.length = 0;
gdjs.EWFCode.GDTTilesObjects7.length = 0;
gdjs.EWFCode.GDTTilesObjects8.length = 0;
gdjs.EWFCode.GDTTilesObjects9.length = 0;
gdjs.EWFCode.GDTTilesObjects10.length = 0;
gdjs.EWFCode.GDTTileColorObjects1.length = 0;
gdjs.EWFCode.GDTTileColorObjects2.length = 0;
gdjs.EWFCode.GDTTileColorObjects3.length = 0;
gdjs.EWFCode.GDTTileColorObjects4.length = 0;
gdjs.EWFCode.GDTTileColorObjects5.length = 0;
gdjs.EWFCode.GDTTileColorObjects6.length = 0;
gdjs.EWFCode.GDTTileColorObjects7.length = 0;
gdjs.EWFCode.GDTTileColorObjects8.length = 0;
gdjs.EWFCode.GDTTileColorObjects9.length = 0;
gdjs.EWFCode.GDTTileColorObjects10.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects1.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects2.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects3.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects4.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects5.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects6.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects7.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects8.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects9.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects10.length = 0;
gdjs.EWFCode.GDTPieceObjects1.length = 0;
gdjs.EWFCode.GDTPieceObjects2.length = 0;
gdjs.EWFCode.GDTPieceObjects3.length = 0;
gdjs.EWFCode.GDTPieceObjects4.length = 0;
gdjs.EWFCode.GDTPieceObjects5.length = 0;
gdjs.EWFCode.GDTPieceObjects6.length = 0;
gdjs.EWFCode.GDTPieceObjects7.length = 0;
gdjs.EWFCode.GDTPieceObjects8.length = 0;
gdjs.EWFCode.GDTPieceObjects9.length = 0;
gdjs.EWFCode.GDTPieceObjects10.length = 0;
gdjs.EWFCode.GDTSliderObjects1.length = 0;
gdjs.EWFCode.GDTSliderObjects2.length = 0;
gdjs.EWFCode.GDTSliderObjects3.length = 0;
gdjs.EWFCode.GDTSliderObjects4.length = 0;
gdjs.EWFCode.GDTSliderObjects5.length = 0;
gdjs.EWFCode.GDTSliderObjects6.length = 0;
gdjs.EWFCode.GDTSliderObjects7.length = 0;
gdjs.EWFCode.GDTSliderObjects8.length = 0;
gdjs.EWFCode.GDTSliderObjects9.length = 0;
gdjs.EWFCode.GDTSliderObjects10.length = 0;
gdjs.EWFCode.GDTButtonObjects1.length = 0;
gdjs.EWFCode.GDTButtonObjects2.length = 0;
gdjs.EWFCode.GDTButtonObjects3.length = 0;
gdjs.EWFCode.GDTButtonObjects4.length = 0;
gdjs.EWFCode.GDTButtonObjects5.length = 0;
gdjs.EWFCode.GDTButtonObjects6.length = 0;
gdjs.EWFCode.GDTButtonObjects7.length = 0;
gdjs.EWFCode.GDTButtonObjects8.length = 0;
gdjs.EWFCode.GDTButtonObjects9.length = 0;
gdjs.EWFCode.GDTButtonObjects10.length = 0;
gdjs.EWFCode.GDZTextObjects1.length = 0;
gdjs.EWFCode.GDZTextObjects2.length = 0;
gdjs.EWFCode.GDZTextObjects3.length = 0;
gdjs.EWFCode.GDZTextObjects4.length = 0;
gdjs.EWFCode.GDZTextObjects5.length = 0;
gdjs.EWFCode.GDZTextObjects6.length = 0;
gdjs.EWFCode.GDZTextObjects7.length = 0;
gdjs.EWFCode.GDZTextObjects8.length = 0;
gdjs.EWFCode.GDZTextObjects9.length = 0;
gdjs.EWFCode.GDZTextObjects10.length = 0;

gdjs.EWFCode.eventsList163(runtimeScene);
gdjs.EWFCode.GDTileObjects1.length = 0;
gdjs.EWFCode.GDTileObjects2.length = 0;
gdjs.EWFCode.GDTileObjects3.length = 0;
gdjs.EWFCode.GDTileObjects4.length = 0;
gdjs.EWFCode.GDTileObjects5.length = 0;
gdjs.EWFCode.GDTileObjects6.length = 0;
gdjs.EWFCode.GDTileObjects7.length = 0;
gdjs.EWFCode.GDTileObjects8.length = 0;
gdjs.EWFCode.GDTileObjects9.length = 0;
gdjs.EWFCode.GDTileObjects10.length = 0;
gdjs.EWFCode.GDRedObjects1.length = 0;
gdjs.EWFCode.GDRedObjects2.length = 0;
gdjs.EWFCode.GDRedObjects3.length = 0;
gdjs.EWFCode.GDRedObjects4.length = 0;
gdjs.EWFCode.GDRedObjects5.length = 0;
gdjs.EWFCode.GDRedObjects6.length = 0;
gdjs.EWFCode.GDRedObjects7.length = 0;
gdjs.EWFCode.GDRedObjects8.length = 0;
gdjs.EWFCode.GDRedObjects9.length = 0;
gdjs.EWFCode.GDRedObjects10.length = 0;
gdjs.EWFCode.GDBlueObjects1.length = 0;
gdjs.EWFCode.GDBlueObjects2.length = 0;
gdjs.EWFCode.GDBlueObjects3.length = 0;
gdjs.EWFCode.GDBlueObjects4.length = 0;
gdjs.EWFCode.GDBlueObjects5.length = 0;
gdjs.EWFCode.GDBlueObjects6.length = 0;
gdjs.EWFCode.GDBlueObjects7.length = 0;
gdjs.EWFCode.GDBlueObjects8.length = 0;
gdjs.EWFCode.GDBlueObjects9.length = 0;
gdjs.EWFCode.GDBlueObjects10.length = 0;
gdjs.EWFCode.GDTextObjects1.length = 0;
gdjs.EWFCode.GDTextObjects2.length = 0;
gdjs.EWFCode.GDTextObjects3.length = 0;
gdjs.EWFCode.GDTextObjects4.length = 0;
gdjs.EWFCode.GDTextObjects5.length = 0;
gdjs.EWFCode.GDTextObjects6.length = 0;
gdjs.EWFCode.GDTextObjects7.length = 0;
gdjs.EWFCode.GDTextObjects8.length = 0;
gdjs.EWFCode.GDTextObjects9.length = 0;
gdjs.EWFCode.GDTextObjects10.length = 0;
gdjs.EWFCode.GDShapePainterObjects1.length = 0;
gdjs.EWFCode.GDShapePainterObjects2.length = 0;
gdjs.EWFCode.GDShapePainterObjects3.length = 0;
gdjs.EWFCode.GDShapePainterObjects4.length = 0;
gdjs.EWFCode.GDShapePainterObjects5.length = 0;
gdjs.EWFCode.GDShapePainterObjects6.length = 0;
gdjs.EWFCode.GDShapePainterObjects7.length = 0;
gdjs.EWFCode.GDShapePainterObjects8.length = 0;
gdjs.EWFCode.GDShapePainterObjects9.length = 0;
gdjs.EWFCode.GDShapePainterObjects10.length = 0;
gdjs.EWFCode.GDResetObjects1.length = 0;
gdjs.EWFCode.GDResetObjects2.length = 0;
gdjs.EWFCode.GDResetObjects3.length = 0;
gdjs.EWFCode.GDResetObjects4.length = 0;
gdjs.EWFCode.GDResetObjects5.length = 0;
gdjs.EWFCode.GDResetObjects6.length = 0;
gdjs.EWFCode.GDResetObjects7.length = 0;
gdjs.EWFCode.GDResetObjects8.length = 0;
gdjs.EWFCode.GDResetObjects9.length = 0;
gdjs.EWFCode.GDResetObjects10.length = 0;
gdjs.EWFCode.GDCloudsObjects1.length = 0;
gdjs.EWFCode.GDCloudsObjects2.length = 0;
gdjs.EWFCode.GDCloudsObjects3.length = 0;
gdjs.EWFCode.GDCloudsObjects4.length = 0;
gdjs.EWFCode.GDCloudsObjects5.length = 0;
gdjs.EWFCode.GDCloudsObjects6.length = 0;
gdjs.EWFCode.GDCloudsObjects7.length = 0;
gdjs.EWFCode.GDCloudsObjects8.length = 0;
gdjs.EWFCode.GDCloudsObjects9.length = 0;
gdjs.EWFCode.GDCloudsObjects10.length = 0;
gdjs.EWFCode.GDSettingsObjects1.length = 0;
gdjs.EWFCode.GDSettingsObjects2.length = 0;
gdjs.EWFCode.GDSettingsObjects3.length = 0;
gdjs.EWFCode.GDSettingsObjects4.length = 0;
gdjs.EWFCode.GDSettingsObjects5.length = 0;
gdjs.EWFCode.GDSettingsObjects6.length = 0;
gdjs.EWFCode.GDSettingsObjects7.length = 0;
gdjs.EWFCode.GDSettingsObjects8.length = 0;
gdjs.EWFCode.GDSettingsObjects9.length = 0;
gdjs.EWFCode.GDSettingsObjects10.length = 0;
gdjs.EWFCode.GDSliderObjects1.length = 0;
gdjs.EWFCode.GDSliderObjects2.length = 0;
gdjs.EWFCode.GDSliderObjects3.length = 0;
gdjs.EWFCode.GDSliderObjects4.length = 0;
gdjs.EWFCode.GDSliderObjects5.length = 0;
gdjs.EWFCode.GDSliderObjects6.length = 0;
gdjs.EWFCode.GDSliderObjects7.length = 0;
gdjs.EWFCode.GDSliderObjects8.length = 0;
gdjs.EWFCode.GDSliderObjects9.length = 0;
gdjs.EWFCode.GDSliderObjects10.length = 0;
gdjs.EWFCode.GDInfoObjects1.length = 0;
gdjs.EWFCode.GDInfoObjects2.length = 0;
gdjs.EWFCode.GDInfoObjects3.length = 0;
gdjs.EWFCode.GDInfoObjects4.length = 0;
gdjs.EWFCode.GDInfoObjects5.length = 0;
gdjs.EWFCode.GDInfoObjects6.length = 0;
gdjs.EWFCode.GDInfoObjects7.length = 0;
gdjs.EWFCode.GDInfoObjects8.length = 0;
gdjs.EWFCode.GDInfoObjects9.length = 0;
gdjs.EWFCode.GDInfoObjects10.length = 0;
gdjs.EWFCode.GDTitleObjects1.length = 0;
gdjs.EWFCode.GDTitleObjects2.length = 0;
gdjs.EWFCode.GDTitleObjects3.length = 0;
gdjs.EWFCode.GDTitleObjects4.length = 0;
gdjs.EWFCode.GDTitleObjects5.length = 0;
gdjs.EWFCode.GDTitleObjects6.length = 0;
gdjs.EWFCode.GDTitleObjects7.length = 0;
gdjs.EWFCode.GDTitleObjects8.length = 0;
gdjs.EWFCode.GDTitleObjects9.length = 0;
gdjs.EWFCode.GDTitleObjects10.length = 0;
gdjs.EWFCode.GDPieceObjects1.length = 0;
gdjs.EWFCode.GDPieceObjects2.length = 0;
gdjs.EWFCode.GDPieceObjects3.length = 0;
gdjs.EWFCode.GDPieceObjects4.length = 0;
gdjs.EWFCode.GDPieceObjects5.length = 0;
gdjs.EWFCode.GDPieceObjects6.length = 0;
gdjs.EWFCode.GDPieceObjects7.length = 0;
gdjs.EWFCode.GDPieceObjects8.length = 0;
gdjs.EWFCode.GDPieceObjects9.length = 0;
gdjs.EWFCode.GDPieceObjects10.length = 0;
gdjs.EWFCode.GDPlayerColorObjects1.length = 0;
gdjs.EWFCode.GDPlayerColorObjects2.length = 0;
gdjs.EWFCode.GDPlayerColorObjects3.length = 0;
gdjs.EWFCode.GDPlayerColorObjects4.length = 0;
gdjs.EWFCode.GDPlayerColorObjects5.length = 0;
gdjs.EWFCode.GDPlayerColorObjects6.length = 0;
gdjs.EWFCode.GDPlayerColorObjects7.length = 0;
gdjs.EWFCode.GDPlayerColorObjects8.length = 0;
gdjs.EWFCode.GDPlayerColorObjects9.length = 0;
gdjs.EWFCode.GDPlayerColorObjects10.length = 0;
gdjs.EWFCode.GDTilesObjects1.length = 0;
gdjs.EWFCode.GDTilesObjects2.length = 0;
gdjs.EWFCode.GDTilesObjects3.length = 0;
gdjs.EWFCode.GDTilesObjects4.length = 0;
gdjs.EWFCode.GDTilesObjects5.length = 0;
gdjs.EWFCode.GDTilesObjects6.length = 0;
gdjs.EWFCode.GDTilesObjects7.length = 0;
gdjs.EWFCode.GDTilesObjects8.length = 0;
gdjs.EWFCode.GDTilesObjects9.length = 0;
gdjs.EWFCode.GDTilesObjects10.length = 0;
gdjs.EWFCode.GDTileColorObjects1.length = 0;
gdjs.EWFCode.GDTileColorObjects2.length = 0;
gdjs.EWFCode.GDTileColorObjects3.length = 0;
gdjs.EWFCode.GDTileColorObjects4.length = 0;
gdjs.EWFCode.GDTileColorObjects5.length = 0;
gdjs.EWFCode.GDTileColorObjects6.length = 0;
gdjs.EWFCode.GDTileColorObjects7.length = 0;
gdjs.EWFCode.GDTileColorObjects8.length = 0;
gdjs.EWFCode.GDTileColorObjects9.length = 0;
gdjs.EWFCode.GDTileColorObjects10.length = 0;
gdjs.EWFCode.GDButtonObjects1.length = 0;
gdjs.EWFCode.GDButtonObjects2.length = 0;
gdjs.EWFCode.GDButtonObjects3.length = 0;
gdjs.EWFCode.GDButtonObjects4.length = 0;
gdjs.EWFCode.GDButtonObjects5.length = 0;
gdjs.EWFCode.GDButtonObjects6.length = 0;
gdjs.EWFCode.GDButtonObjects7.length = 0;
gdjs.EWFCode.GDButtonObjects8.length = 0;
gdjs.EWFCode.GDButtonObjects9.length = 0;
gdjs.EWFCode.GDButtonObjects10.length = 0;
gdjs.EWFCode.GDTTextObjects1.length = 0;
gdjs.EWFCode.GDTTextObjects2.length = 0;
gdjs.EWFCode.GDTTextObjects3.length = 0;
gdjs.EWFCode.GDTTextObjects4.length = 0;
gdjs.EWFCode.GDTTextObjects5.length = 0;
gdjs.EWFCode.GDTTextObjects6.length = 0;
gdjs.EWFCode.GDTTextObjects7.length = 0;
gdjs.EWFCode.GDTTextObjects8.length = 0;
gdjs.EWFCode.GDTTextObjects9.length = 0;
gdjs.EWFCode.GDTTextObjects10.length = 0;
gdjs.EWFCode.GDTTilesObjects1.length = 0;
gdjs.EWFCode.GDTTilesObjects2.length = 0;
gdjs.EWFCode.GDTTilesObjects3.length = 0;
gdjs.EWFCode.GDTTilesObjects4.length = 0;
gdjs.EWFCode.GDTTilesObjects5.length = 0;
gdjs.EWFCode.GDTTilesObjects6.length = 0;
gdjs.EWFCode.GDTTilesObjects7.length = 0;
gdjs.EWFCode.GDTTilesObjects8.length = 0;
gdjs.EWFCode.GDTTilesObjects9.length = 0;
gdjs.EWFCode.GDTTilesObjects10.length = 0;
gdjs.EWFCode.GDTTileColorObjects1.length = 0;
gdjs.EWFCode.GDTTileColorObjects2.length = 0;
gdjs.EWFCode.GDTTileColorObjects3.length = 0;
gdjs.EWFCode.GDTTileColorObjects4.length = 0;
gdjs.EWFCode.GDTTileColorObjects5.length = 0;
gdjs.EWFCode.GDTTileColorObjects6.length = 0;
gdjs.EWFCode.GDTTileColorObjects7.length = 0;
gdjs.EWFCode.GDTTileColorObjects8.length = 0;
gdjs.EWFCode.GDTTileColorObjects9.length = 0;
gdjs.EWFCode.GDTTileColorObjects10.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects1.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects2.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects3.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects4.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects5.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects6.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects7.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects8.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects9.length = 0;
gdjs.EWFCode.GDTPlayerColorObjects10.length = 0;
gdjs.EWFCode.GDTPieceObjects1.length = 0;
gdjs.EWFCode.GDTPieceObjects2.length = 0;
gdjs.EWFCode.GDTPieceObjects3.length = 0;
gdjs.EWFCode.GDTPieceObjects4.length = 0;
gdjs.EWFCode.GDTPieceObjects5.length = 0;
gdjs.EWFCode.GDTPieceObjects6.length = 0;
gdjs.EWFCode.GDTPieceObjects7.length = 0;
gdjs.EWFCode.GDTPieceObjects8.length = 0;
gdjs.EWFCode.GDTPieceObjects9.length = 0;
gdjs.EWFCode.GDTPieceObjects10.length = 0;
gdjs.EWFCode.GDTSliderObjects1.length = 0;
gdjs.EWFCode.GDTSliderObjects2.length = 0;
gdjs.EWFCode.GDTSliderObjects3.length = 0;
gdjs.EWFCode.GDTSliderObjects4.length = 0;
gdjs.EWFCode.GDTSliderObjects5.length = 0;
gdjs.EWFCode.GDTSliderObjects6.length = 0;
gdjs.EWFCode.GDTSliderObjects7.length = 0;
gdjs.EWFCode.GDTSliderObjects8.length = 0;
gdjs.EWFCode.GDTSliderObjects9.length = 0;
gdjs.EWFCode.GDTSliderObjects10.length = 0;
gdjs.EWFCode.GDTButtonObjects1.length = 0;
gdjs.EWFCode.GDTButtonObjects2.length = 0;
gdjs.EWFCode.GDTButtonObjects3.length = 0;
gdjs.EWFCode.GDTButtonObjects4.length = 0;
gdjs.EWFCode.GDTButtonObjects5.length = 0;
gdjs.EWFCode.GDTButtonObjects6.length = 0;
gdjs.EWFCode.GDTButtonObjects7.length = 0;
gdjs.EWFCode.GDTButtonObjects8.length = 0;
gdjs.EWFCode.GDTButtonObjects9.length = 0;
gdjs.EWFCode.GDTButtonObjects10.length = 0;
gdjs.EWFCode.GDZTextObjects1.length = 0;
gdjs.EWFCode.GDZTextObjects2.length = 0;
gdjs.EWFCode.GDZTextObjects3.length = 0;
gdjs.EWFCode.GDZTextObjects4.length = 0;
gdjs.EWFCode.GDZTextObjects5.length = 0;
gdjs.EWFCode.GDZTextObjects6.length = 0;
gdjs.EWFCode.GDZTextObjects7.length = 0;
gdjs.EWFCode.GDZTextObjects8.length = 0;
gdjs.EWFCode.GDZTextObjects9.length = 0;
gdjs.EWFCode.GDZTextObjects10.length = 0;


return;

}

gdjs['EWFCode'] = gdjs.EWFCode;
