gdjs.TitleOLDCode = {};
gdjs.TitleOLDCode.localVariables = [];
gdjs.TitleOLDCode.idToCallbackMap = new Map();
gdjs.TitleOLDCode.GDTitleObjects1= [];
gdjs.TitleOLDCode.GDTitleObjects2= [];
gdjs.TitleOLDCode.GDTitleObjects3= [];
gdjs.TitleOLDCode.GDTitleObjects4= [];
gdjs.TitleOLDCode.GDTitleObjects5= [];
gdjs.TitleOLDCode.GDSliderObjects1= [];
gdjs.TitleOLDCode.GDSliderObjects2= [];
gdjs.TitleOLDCode.GDSliderObjects3= [];
gdjs.TitleOLDCode.GDSliderObjects4= [];
gdjs.TitleOLDCode.GDSliderObjects5= [];
gdjs.TitleOLDCode.GDTextObjects1= [];
gdjs.TitleOLDCode.GDTextObjects2= [];
gdjs.TitleOLDCode.GDTextObjects3= [];
gdjs.TitleOLDCode.GDTextObjects4= [];
gdjs.TitleOLDCode.GDTextObjects5= [];
gdjs.TitleOLDCode.GDPlayObjects1= [];
gdjs.TitleOLDCode.GDPlayObjects2= [];
gdjs.TitleOLDCode.GDPlayObjects3= [];
gdjs.TitleOLDCode.GDPlayObjects4= [];
gdjs.TitleOLDCode.GDPlayObjects5= [];
gdjs.TitleOLDCode.GDCloudsObjects1= [];
gdjs.TitleOLDCode.GDCloudsObjects2= [];
gdjs.TitleOLDCode.GDCloudsObjects3= [];
gdjs.TitleOLDCode.GDCloudsObjects4= [];
gdjs.TitleOLDCode.GDCloudsObjects5= [];
gdjs.TitleOLDCode.GDInfoObjects1= [];
gdjs.TitleOLDCode.GDInfoObjects2= [];
gdjs.TitleOLDCode.GDInfoObjects3= [];
gdjs.TitleOLDCode.GDInfoObjects4= [];
gdjs.TitleOLDCode.GDInfoObjects5= [];


gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTitleObjects2Objects = Hashtable.newFrom({"Title": gdjs.TitleOLDCode.GDTitleObjects2});
gdjs.TitleOLDCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.TitleOLDCode.GDTitleObjects2.length = 0;

{gdjs.evtTools.advancedWindow.maximize(true, runtimeScene);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTitleObjects2Objects, 1, 1, "");
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTitleObjects2[i].setZOrder(4);
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTitleObjects2[i].getBehavior("Tween").addObjectScaleTween3("1", 0.7, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutSine", ""), 0.02, false, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20949708);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Assets\\Sound\\BGM.aac", 1, true, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music")), 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28192468);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Assets\\Sound\\BGM.aac", 1, true, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music").getAsNumber(), 1);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.TitleOLDCode.GDTitleObjects2);
{for(var i = 0, len = gdjs.TitleOLDCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTitleObjects2[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0),gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "", 0) + 100);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.TitleOLDCode.GDTitleObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDTitleObjects2.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDTitleObjects2[i].getBehavior("Tween").hasFinished("1") ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDTitleObjects2[k] = gdjs.TitleOLDCode.GDTitleObjects2[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDTitleObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23078684);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.TitleOLDCode.GDTitleObjects2 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTitleObjects2[i].getBehavior("Tween").addObjectScaleTween3("2", 0.5, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInSine", ""), 1, false, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.TitleOLDCode.GDTitleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDTitleObjects1.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDTitleObjects1[i].getBehavior("Tween").hasFinished("2") ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDTitleObjects1[k] = gdjs.TitleOLDCode.GDTitleObjects1[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDTitleObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30034468);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.TitleOLDCode.GDTitleObjects1 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDTitleObjects1.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTitleObjects1[i].getBehavior("Tween").addObjectScaleTween3("1", 0.7, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutSine", ""), 1, false, false);
}
}
}

}


};gdjs.TitleOLDCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.storage.elementExistsInJSONFile("EWF", "Group"));
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music").setNumber(100);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound").setNumber(100);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").setNumber(1);
}
{gdjs.evtTools.storage.writeStringInJSONFile("EWF", "Group", gdjs.evtTools.network.variableStructureToJSON(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.storage.elementExistsInJSONFile("EWF", "Group");
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readStringFromJSONFile("EWF", "Group", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0));
}
{gdjs.evtTools.network.jsonToVariableStructure(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0)), runtimeScene.getGame().getVariables().getFromIndex(0));
}
}

}


};gdjs.TitleOLDCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.TitleOLDCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDCloudsObjects2Objects = Hashtable.newFrom({"Clouds": gdjs.TitleOLDCode.GDCloudsObjects2});
gdjs.TitleOLDCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.TitleOLDCode.GDCloudsObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDCloudsObjects2Objects, 1, 1, "");
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDCloudsObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDCloudsObjects2[i].setZOrder(0);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Clouds"), gdjs.TitleOLDCode.GDCloudsObjects1);
{for(var i = 0, len = gdjs.TitleOLDCode.GDCloudsObjects1.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDCloudsObjects1[i].setPosition(gdjs.evtTools.camera.getCameraBorderLeft(runtimeScene, "", 0),gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "", 0));
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDCloudsObjects1.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDCloudsObjects1[i].getBehavior("Resizable").setSize(gdjs.evtTools.camera.getCameraWidth(runtimeScene, "", 0), gdjs.evtTools.camera.getCameraHeight(runtimeScene, "", 0));
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDCloudsObjects1.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDCloudsObjects1[i].setXOffset(gdjs.TitleOLDCode.GDCloudsObjects1[i].getXOffset() - (1));
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDCloudsObjects1.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDCloudsObjects1[i].setYOffset(gdjs.TitleOLDCode.GDCloudsObjects1[i].getYOffset() - (0.5));
}
}
}

}


};gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDPlayObjects3Objects = Hashtable.newFrom({"Play": gdjs.TitleOLDCode.GDPlayObjects3});
gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDInfoObjects3Objects = Hashtable.newFrom({"Info": gdjs.TitleOLDCode.GDInfoObjects3});
gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTextObjects3Objects = Hashtable.newFrom({"Text": gdjs.TitleOLDCode.GDTextObjects3});
gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDSliderObjects3Objects = Hashtable.newFrom({"Slider": gdjs.TitleOLDCode.GDSliderObjects3});
gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTextObjects3Objects = Hashtable.newFrom({"Text": gdjs.TitleOLDCode.GDTextObjects3});
gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDSliderObjects3Objects = Hashtable.newFrom({"Slider": gdjs.TitleOLDCode.GDSliderObjects3});
gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTextObjects3Objects = Hashtable.newFrom({"Text": gdjs.TitleOLDCode.GDTextObjects3});
gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTextObjects3Objects = Hashtable.newFrom({"Text": gdjs.TitleOLDCode.GDTextObjects3});
gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTextObjects3Objects = Hashtable.newFrom({"Text": gdjs.TitleOLDCode.GDTextObjects3});
gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTextObjects2Objects = Hashtable.newFrom({"Text": gdjs.TitleOLDCode.GDTextObjects2});
gdjs.TitleOLDCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.TitleOLDCode.GDInfoObjects3.length = 0;

gdjs.TitleOLDCode.GDPlayObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDPlayObjects3Objects, 1, 1, "");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDInfoObjects3Objects, 1, 1, "");
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.TitleOLDCode.GDSliderObjects3.length = 0;

gdjs.TitleOLDCode.GDTextObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTextObjects3Objects, 1, 1, "Settings");
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].returnVariable(gdjs.TitleOLDCode.GDTextObjects3[i].getVariables().get("Variable")).setString("Music");
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDSliderObjects3Objects, 1, 1, "Settings");
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDSliderObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDSliderObjects3[i].returnVariable(gdjs.TitleOLDCode.GDSliderObjects3[i].getVariables().get("Variable")).setString("Music");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.TitleOLDCode.GDSliderObjects3.length = 0;

gdjs.TitleOLDCode.GDTextObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTextObjects3Objects, 1, 1, "Settings");
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].returnVariable(gdjs.TitleOLDCode.GDTextObjects3[i].getVariables().get("Variable")).setString("Sound");
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDSliderObjects3Objects, 1, 1, "Settings");
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDSliderObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDSliderObjects3[i].returnVariable(gdjs.TitleOLDCode.GDSliderObjects3[i].getVariables().get("Variable")).setString("Sound");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.TitleOLDCode.GDTextObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTextObjects3Objects, 1, 1, "Settings");
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].returnVariable(gdjs.TitleOLDCode.GDTextObjects3[i].getVariables().get("Variable")).setString("AI");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.TitleOLDCode.GDTextObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTextObjects3Objects, 1, 1, "Settings");
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].returnVariable(gdjs.TitleOLDCode.GDTextObjects3[i].getVariables().get("Variable")).setString("Board");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.TitleOLDCode.GDTextObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTextObjects3Objects, 1, 1, "Info");
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].returnVariable(gdjs.TitleOLDCode.GDTextObjects3[i].getVariables().get("Variable")).setString("Info");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.TitleOLDCode.GDTextObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.TitleOLDCode.mapOfGDgdjs_9546TitleOLDCode_9546GDTextObjects2Objects, 1, 1, "Info");
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects2[i].returnVariable(gdjs.TitleOLDCode.GDTextObjects2[i].getVariables().get("Variable")).setString("Zero");
}
}
}

}


};gdjs.TitleOLDCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.TitleOLDCode.GDTextObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDTextObjects3.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDTextObjects3[i].getVariableString(gdjs.TitleOLDCode.GDTextObjects3[i].getVariables().get("Variable")) == "Music" ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDTextObjects3[k] = gdjs.TitleOLDCode.GDTextObjects3[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDTextObjects3.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.TitleOLDCode.GDSliderObjects2, gdjs.TitleOLDCode.GDSliderObjects3);

/* Reuse gdjs.TitleOLDCode.GDTextObjects3 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].getBehavior("Text").setText("Music " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music"))));
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].setTextAlignment("center");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].getBehavior("Scale").setScale(4);
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0),(( gdjs.TitleOLDCode.GDSliderObjects3.length === 0 ) ? 0 :gdjs.TitleOLDCode.GDSliderObjects3[0].getY()) - 50);
}
}
}

}


{

gdjs.copyArray(gdjs.TitleOLDCode.GDSliderObjects2, gdjs.TitleOLDCode.GDSliderObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDSliderObjects3.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDSliderObjects3[i].IsBeingDragged(null) ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDSliderObjects3[k] = gdjs.TitleOLDCode.GDSliderObjects3[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDSliderObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.TitleOLDCode.GDSliderObjects3 */
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music").setNumber((( gdjs.TitleOLDCode.GDSliderObjects3.length === 0 ) ? 0 :gdjs.TitleOLDCode.GDSliderObjects3[0].Value(null)));
}
{gdjs.evtTools.sound.setSoundOnChannelVolume(runtimeScene, 1, (( gdjs.TitleOLDCode.GDSliderObjects3.length === 0 ) ? 0 :gdjs.TitleOLDCode.GDSliderObjects3[0].Value(null)));
}
}

}


{

/* Reuse gdjs.TitleOLDCode.GDSliderObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDSliderObjects2.length;i<l;++i) {
    if ( !(gdjs.TitleOLDCode.GDSliderObjects2[i].IsBeingDragged(null)) ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDSliderObjects2[k] = gdjs.TitleOLDCode.GDSliderObjects2[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDSliderObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.TitleOLDCode.GDSliderObjects2 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDSliderObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDSliderObjects2[i].SetValue(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music")), null);
}
}
{gdjs.evtTools.sound.setSoundOnChannelVolume(runtimeScene, 1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music")));
}
}

}


};gdjs.TitleOLDCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 0.5) > 0.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(53126180);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Assets\\Sound\\ButtonReset.aac", false, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound")), 1);
}
}

}


};gdjs.TitleOLDCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.TitleOLDCode.GDTextObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDTextObjects3.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDTextObjects3[i].getVariableString(gdjs.TitleOLDCode.GDTextObjects3[i].getVariables().get("Variable")) == "Sound" ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDTextObjects3[k] = gdjs.TitleOLDCode.GDTextObjects3[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDTextObjects3.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.TitleOLDCode.GDSliderObjects2, gdjs.TitleOLDCode.GDSliderObjects3);

/* Reuse gdjs.TitleOLDCode.GDTextObjects3 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].getBehavior("Text").setText("Sound " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound"))));
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].setTextAlignment("center");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].getBehavior("Scale").setScale(4);
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0),(( gdjs.TitleOLDCode.GDSliderObjects3.length === 0 ) ? 0 :gdjs.TitleOLDCode.GDSliderObjects3[0].getY()) - 50);
}
}
}

}


{

gdjs.copyArray(gdjs.TitleOLDCode.GDSliderObjects2, gdjs.TitleOLDCode.GDSliderObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDSliderObjects3.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDSliderObjects3[i].IsBeingDragged(null) ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDSliderObjects3[k] = gdjs.TitleOLDCode.GDSliderObjects3[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDSliderObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.TitleOLDCode.GDSliderObjects3 */
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound").setNumber((( gdjs.TitleOLDCode.GDSliderObjects3.length === 0 ) ? 0 :gdjs.TitleOLDCode.GDSliderObjects3[0].Value(null)));
}

{ //Subevents
gdjs.TitleOLDCode.eventsList6(runtimeScene);} //End of subevents
}

}


{

/* Reuse gdjs.TitleOLDCode.GDSliderObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDSliderObjects2.length;i<l;++i) {
    if ( !(gdjs.TitleOLDCode.GDSliderObjects2[i].IsBeingDragged(null)) ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDSliderObjects2[k] = gdjs.TitleOLDCode.GDSliderObjects2[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDSliderObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.TitleOLDCode.GDSliderObjects2 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDSliderObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDSliderObjects2[i].SetValue(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound")), null);
}
}
}

}


};gdjs.TitleOLDCode.eventsList8 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.TitleOLDCode.GDTextObjects3, gdjs.TitleOLDCode.GDTextObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDTextObjects4.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDTextObjects4[i].getBehavior("MultitouchButton").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDTextObjects4[k] = gdjs.TitleOLDCode.GDTextObjects4[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDTextObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(58811580);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").add(1);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI").setNumber(gdjs.evtTools.common.mod(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI")), 4));
}
{gdjs.evtTools.sound.playSound(runtimeScene, "Assets\\Sound\\ButtonReset.aac", false, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound")), 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI")) == 0;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.TitleOLDCode.GDTextObjects3, gdjs.TitleOLDCode.GDTextObjects4);

{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects4[i].getBehavior("Text").setText("AI Opponent OFF");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects4[i].setTint("255;255;255");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI")) == 1;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.TitleOLDCode.GDTextObjects3, gdjs.TitleOLDCode.GDTextObjects4);

{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects4[i].getBehavior("Text").setText("AI Opponent Easy");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects4[i].setTint("0;255;198");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI")) == 2;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.TitleOLDCode.GDTextObjects3, gdjs.TitleOLDCode.GDTextObjects4);

{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects4[i].getBehavior("Text").setText("AI Opponent Normal");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects4[i].setTint("255;235;0");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AI")) == 3;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.TitleOLDCode.GDTextObjects3, gdjs.TitleOLDCode.GDTextObjects4);

{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects4[i].getBehavior("Text").setText("AI Opponent Hard");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects4.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects4[i].setTint("255;27;0");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.TitleOLDCode.GDSliderObjects2, gdjs.TitleOLDCode.GDSliderObjects3);

/* Reuse gdjs.TitleOLDCode.GDTextObjects3 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].setTextAlignment("center");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].getBehavior("Scale").setScale(4);
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0),(( gdjs.TitleOLDCode.GDSliderObjects3.length === 0 ) ? 0 :gdjs.TitleOLDCode.GDSliderObjects3[0].getY()) + 200);
}
}
}

}


};gdjs.TitleOLDCode.eventsList9 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.TitleOLDCode.GDTextObjects2, gdjs.TitleOLDCode.GDTextObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDTextObjects3.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDTextObjects3[i].getBehavior("MultitouchButton").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDTextObjects3[k] = gdjs.TitleOLDCode.GDTextObjects3[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDTextObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29159244);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board").add(1);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board").setNumber(gdjs.evtTools.common.mod(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board")), 3));
}
{gdjs.evtTools.sound.playSound(runtimeScene, "Assets\\Sound\\ButtonReset.aac", false, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound")), 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board")) == 0;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.TitleOLDCode.GDTextObjects2, gdjs.TitleOLDCode.GDTextObjects3);

{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].getBehavior("Text").setText("Board Empty");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].setTint("255;255;255");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board")) == 1;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.TitleOLDCode.GDTextObjects2, gdjs.TitleOLDCode.GDTextObjects3);

{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].getBehavior("Text").setText("Board Filled");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].setTint("255;235;0");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Board")) == 2;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.TitleOLDCode.GDTextObjects2, gdjs.TitleOLDCode.GDTextObjects3);

{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].getBehavior("Text").setText("Board Filled Unfair");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects3.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects3[i].setTint("255;27;0");
}
}
}

}


{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.TitleOLDCode.GDSliderObjects2 */
/* Reuse gdjs.TitleOLDCode.GDTextObjects2 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects2[i].setTextAlignment("center");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects2[i].getBehavior("Scale").setScale(4);
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects2[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0),(( gdjs.TitleOLDCode.GDSliderObjects2.length === 0 ) ? 0 :gdjs.TitleOLDCode.GDSliderObjects2[0].getY()) + 300);
}
}
}

}


};gdjs.TitleOLDCode.eventsList10 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.TitleOLDCode.GDTextObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDTextObjects3.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDTextObjects3[i].getVariableString(gdjs.TitleOLDCode.GDTextObjects3[i].getVariables().get("Variable")) == "AI" ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDTextObjects3[k] = gdjs.TitleOLDCode.GDTextObjects3[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDTextObjects3.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.TitleOLDCode.eventsList8(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.TitleOLDCode.GDTextObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDTextObjects2.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDTextObjects2[i].getVariableString(gdjs.TitleOLDCode.GDTextObjects2[i].getVariables().get("Variable")) == "Board" ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDTextObjects2[k] = gdjs.TitleOLDCode.GDTextObjects2[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDTextObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.TitleOLDCode.eventsList9(runtimeScene);} //End of subevents
}

}


};gdjs.TitleOLDCode.eventsList11 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.TitleOLDCode.GDTextObjects2 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects2[i].setTextAlignment("center");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects2[i].getBehavior("Scale").setScale(3);
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects2[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0),gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0));
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects2[i].getBehavior("Text").setText("Click on pieces to add dots to them.\nWhen piece have 4 dots\nIt will expand in four directions.\nPieces that expand over other pieces\nWill add dots to them and claim their color.\nDominate your opponent!!!");
}
}
}

}


};gdjs.TitleOLDCode.eventsList12 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.TitleOLDCode.GDTextObjects2 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects2[i].setTextAlignment("center");
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects2[i].getBehavior("Scale").setScale(3);
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects2[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0),gdjs.evtTools.camera.getCameraBorderBottom(runtimeScene, "", 0) - 100);
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDTextObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDTextObjects2[i].getBehavior("Text").setText("Made by ZeroX4 2024 (c)");
}
}
}

}


};gdjs.TitleOLDCode.eventsList13 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.TitleOLDCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slider"), gdjs.TitleOLDCode.GDSliderObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDSliderObjects2.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDSliderObjects2[i].getVariableString(gdjs.TitleOLDCode.GDSliderObjects2[i].getVariables().get("Variable")) == "Music" ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDSliderObjects2[k] = gdjs.TitleOLDCode.GDSliderObjects2[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDSliderObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.TitleOLDCode.GDSliderObjects2 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDSliderObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDSliderObjects2[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0),gdjs.evtTools.camera.getCameraHeight(runtimeScene, "", 0) / 2.8);
}
}

{ //Subevents
gdjs.TitleOLDCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slider"), gdjs.TitleOLDCode.GDSliderObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDSliderObjects2.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDSliderObjects2[i].getVariableString(gdjs.TitleOLDCode.GDSliderObjects2[i].getVariables().get("Variable")) == "Sound" ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDSliderObjects2[k] = gdjs.TitleOLDCode.GDSliderObjects2[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDSliderObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.TitleOLDCode.GDSliderObjects2 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDSliderObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDSliderObjects2[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0),gdjs.evtTools.camera.getCameraHeight(runtimeScene, "", 0) / 1.8);
}
}

{ //Subevents
gdjs.TitleOLDCode.eventsList7(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.camera.layerIsVisible(runtimeScene, "Settings"));
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.TitleOLDCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Slider"), gdjs.TitleOLDCode.GDSliderObjects2);
{for(var i = 0, len = gdjs.TitleOLDCode.GDSliderObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDSliderObjects2[i].Activate(false, null);
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDPlayObjects2[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.camera.layerIsVisible(runtimeScene, "Settings");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.TitleOLDCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Slider"), gdjs.TitleOLDCode.GDSliderObjects2);
{for(var i = 0, len = gdjs.TitleOLDCode.GDSliderObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDSliderObjects2[i].Activate(true, null);
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDPlayObjects2[i].hide(false);
}
}

{ //Subevents
gdjs.TitleOLDCode.eventsList10(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.TitleOLDCode.GDTextObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDTextObjects2.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDTextObjects2[i].getVariableString(gdjs.TitleOLDCode.GDTextObjects2[i].getVariables().get("Variable")) == "Info" ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDTextObjects2[k] = gdjs.TitleOLDCode.GDTextObjects2[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDTextObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.TitleOLDCode.eventsList11(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Text"), gdjs.TitleOLDCode.GDTextObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDTextObjects2.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDTextObjects2[i].getVariableString(gdjs.TitleOLDCode.GDTextObjects2[i].getVariables().get("Variable")) == "Zero" ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDTextObjects2[k] = gdjs.TitleOLDCode.GDTextObjects2[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDTextObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.TitleOLDCode.eventsList12(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Info"), gdjs.TitleOLDCode.GDInfoObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.TitleOLDCode.GDPlayObjects2);
{for(var i = 0, len = gdjs.TitleOLDCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDPlayObjects2[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraBorderRight(runtimeScene, "", 0) - 100,gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0));
}
}
{for(var i = 0, len = gdjs.TitleOLDCode.GDInfoObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDInfoObjects2[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraBorderLeft(runtimeScene, "", 0) + 100,gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.TitleOLDCode.GDPlayObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDPlayObjects2.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDPlayObjects2[i].getBehavior("MultitouchButton").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDPlayObjects2[k] = gdjs.TitleOLDCode.GDPlayObjects2[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDPlayObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.camera.layerIsVisible(runtimeScene, "Settings");
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.writeStringInJSONFile("EWF", "Group", gdjs.evtTools.network.variableStructureToJSON(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "EWF", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Info"), gdjs.TitleOLDCode.GDInfoObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDInfoObjects2.length;i<l;++i) {
    if ( !(gdjs.TitleOLDCode.GDInfoObjects2[i].getBehavior("MultitouchButton").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDInfoObjects2[k] = gdjs.TitleOLDCode.GDInfoObjects2[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDInfoObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.TitleOLDCode.GDInfoObjects2 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDInfoObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDInfoObjects2[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Info"), gdjs.TitleOLDCode.GDInfoObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleOLDCode.GDInfoObjects2.length;i<l;++i) {
    if ( gdjs.TitleOLDCode.GDInfoObjects2[i].getBehavior("MultitouchButton").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.TitleOLDCode.GDInfoObjects2[k] = gdjs.TitleOLDCode.GDInfoObjects2[i];
        ++k;
    }
}
gdjs.TitleOLDCode.GDInfoObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(53566036);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.TitleOLDCode.GDInfoObjects2 */
{for(var i = 0, len = gdjs.TitleOLDCode.GDInfoObjects2.length ;i < len;++i) {
    gdjs.TitleOLDCode.GDInfoObjects2[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{gdjs.evtTools.variable.toggleVariableBoolean(runtimeScene.getScene().getVariables().get("Info"));
}
{gdjs.evtTools.sound.playSound(runtimeScene, "Assets\\Sound\\ButtonReset.aac", false, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound")), 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getScene().getVariables().get("Info"), true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30688676);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.hideLayer(runtimeScene, "Settings");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "Info");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getScene().getVariables().get("Info"), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(53859796);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.showLayer(runtimeScene, "Settings");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "Info");
}
}

}


};gdjs.TitleOLDCode.eventsList14 = function(runtimeScene) {

{


gdjs.TitleOLDCode.eventsList0(runtimeScene);
}


{


gdjs.TitleOLDCode.eventsList2(runtimeScene);
}


{


gdjs.TitleOLDCode.eventsList3(runtimeScene);
}


{


gdjs.TitleOLDCode.eventsList13(runtimeScene);
}


};

gdjs.TitleOLDCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.TitleOLDCode.GDTitleObjects1.length = 0;
gdjs.TitleOLDCode.GDTitleObjects2.length = 0;
gdjs.TitleOLDCode.GDTitleObjects3.length = 0;
gdjs.TitleOLDCode.GDTitleObjects4.length = 0;
gdjs.TitleOLDCode.GDTitleObjects5.length = 0;
gdjs.TitleOLDCode.GDSliderObjects1.length = 0;
gdjs.TitleOLDCode.GDSliderObjects2.length = 0;
gdjs.TitleOLDCode.GDSliderObjects3.length = 0;
gdjs.TitleOLDCode.GDSliderObjects4.length = 0;
gdjs.TitleOLDCode.GDSliderObjects5.length = 0;
gdjs.TitleOLDCode.GDTextObjects1.length = 0;
gdjs.TitleOLDCode.GDTextObjects2.length = 0;
gdjs.TitleOLDCode.GDTextObjects3.length = 0;
gdjs.TitleOLDCode.GDTextObjects4.length = 0;
gdjs.TitleOLDCode.GDTextObjects5.length = 0;
gdjs.TitleOLDCode.GDPlayObjects1.length = 0;
gdjs.TitleOLDCode.GDPlayObjects2.length = 0;
gdjs.TitleOLDCode.GDPlayObjects3.length = 0;
gdjs.TitleOLDCode.GDPlayObjects4.length = 0;
gdjs.TitleOLDCode.GDPlayObjects5.length = 0;
gdjs.TitleOLDCode.GDCloudsObjects1.length = 0;
gdjs.TitleOLDCode.GDCloudsObjects2.length = 0;
gdjs.TitleOLDCode.GDCloudsObjects3.length = 0;
gdjs.TitleOLDCode.GDCloudsObjects4.length = 0;
gdjs.TitleOLDCode.GDCloudsObjects5.length = 0;
gdjs.TitleOLDCode.GDInfoObjects1.length = 0;
gdjs.TitleOLDCode.GDInfoObjects2.length = 0;
gdjs.TitleOLDCode.GDInfoObjects3.length = 0;
gdjs.TitleOLDCode.GDInfoObjects4.length = 0;
gdjs.TitleOLDCode.GDInfoObjects5.length = 0;

gdjs.TitleOLDCode.eventsList14(runtimeScene);
gdjs.TitleOLDCode.GDTitleObjects1.length = 0;
gdjs.TitleOLDCode.GDTitleObjects2.length = 0;
gdjs.TitleOLDCode.GDTitleObjects3.length = 0;
gdjs.TitleOLDCode.GDTitleObjects4.length = 0;
gdjs.TitleOLDCode.GDTitleObjects5.length = 0;
gdjs.TitleOLDCode.GDSliderObjects1.length = 0;
gdjs.TitleOLDCode.GDSliderObjects2.length = 0;
gdjs.TitleOLDCode.GDSliderObjects3.length = 0;
gdjs.TitleOLDCode.GDSliderObjects4.length = 0;
gdjs.TitleOLDCode.GDSliderObjects5.length = 0;
gdjs.TitleOLDCode.GDTextObjects1.length = 0;
gdjs.TitleOLDCode.GDTextObjects2.length = 0;
gdjs.TitleOLDCode.GDTextObjects3.length = 0;
gdjs.TitleOLDCode.GDTextObjects4.length = 0;
gdjs.TitleOLDCode.GDTextObjects5.length = 0;
gdjs.TitleOLDCode.GDPlayObjects1.length = 0;
gdjs.TitleOLDCode.GDPlayObjects2.length = 0;
gdjs.TitleOLDCode.GDPlayObjects3.length = 0;
gdjs.TitleOLDCode.GDPlayObjects4.length = 0;
gdjs.TitleOLDCode.GDPlayObjects5.length = 0;
gdjs.TitleOLDCode.GDCloudsObjects1.length = 0;
gdjs.TitleOLDCode.GDCloudsObjects2.length = 0;
gdjs.TitleOLDCode.GDCloudsObjects3.length = 0;
gdjs.TitleOLDCode.GDCloudsObjects4.length = 0;
gdjs.TitleOLDCode.GDCloudsObjects5.length = 0;
gdjs.TitleOLDCode.GDInfoObjects1.length = 0;
gdjs.TitleOLDCode.GDInfoObjects2.length = 0;
gdjs.TitleOLDCode.GDInfoObjects3.length = 0;
gdjs.TitleOLDCode.GDInfoObjects4.length = 0;
gdjs.TitleOLDCode.GDInfoObjects5.length = 0;


return;

}

gdjs['TitleOLDCode'] = gdjs.TitleOLDCode;
