gdjs.ResetterCode = {};
gdjs.ResetterCode.localVariables = [];
gdjs.ResetterCode.idToCallbackMap = new Map();


gdjs.ResetterCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(2)), false);
}
}

}


};

gdjs.ResetterCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();


gdjs.ResetterCode.eventsList0(runtimeScene);


return;

}

gdjs['ResetterCode'] = gdjs.ResetterCode;
