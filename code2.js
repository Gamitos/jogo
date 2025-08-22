gdjs.Game_32overCode = {};
gdjs.Game_32overCode.localVariables = [];
gdjs.Game_32overCode.GDGame_9595overObjects1= [];
gdjs.Game_32overCode.GDGame_9595overObjects2= [];
gdjs.Game_32overCode.GDBot_95227oObjects1= [];
gdjs.Game_32overCode.GDBot_95227oObjects2= [];
gdjs.Game_32overCode.GDgatomortoObjects1= [];
gdjs.Game_32overCode.GDgatomortoObjects2= [];
gdjs.Game_32overCode.GDNewSpriteObjects1= [];
gdjs.Game_32overCode.GDNewSpriteObjects2= [];
gdjs.Game_32overCode.GDGatoObjects1= [];
gdjs.Game_32overCode.GDGatoObjects2= [];
gdjs.Game_32overCode.GDEspinhosCh_95227oObjects1= [];
gdjs.Game_32overCode.GDEspinhosCh_95227oObjects2= [];


gdjs.Game_32overCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Botão"), gdjs.Game_32overCode.GDBot_95227oObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32overCode.GDBot_95227oObjects1.length;i<l;++i) {
    if ( gdjs.Game_32overCode.GDBot_95227oObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32overCode.GDBot_95227oObjects1[k] = gdjs.Game_32overCode.GDBot_95227oObjects1[i];
        ++k;
    }
}
gdjs.Game_32overCode.GDBot_95227oObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9811428);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32overCode.GDBot_95227oObjects1 */
{for(var i = 0, len = gdjs.Game_32overCode.GDBot_95227oObjects1.length ;i < len;++i) {
    gdjs.Game_32overCode.GDBot_95227oObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cena sem título", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Botão"), gdjs.Game_32overCode.GDBot_95227oObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32overCode.GDBot_95227oObjects1.length;i<l;++i) {
    if ( gdjs.Game_32overCode.GDBot_95227oObjects1[i].getBehavior("ButtonFSM").IsHovered(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32overCode.GDBot_95227oObjects1[k] = gdjs.Game_32overCode.GDBot_95227oObjects1[i];
        ++k;
    }
}
gdjs.Game_32overCode.GDBot_95227oObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32overCode.GDBot_95227oObjects1 */
{for(var i = 0, len = gdjs.Game_32overCode.GDBot_95227oObjects1.length ;i < len;++i) {
    gdjs.Game_32overCode.GDBot_95227oObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Botão"), gdjs.Game_32overCode.GDBot_95227oObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32overCode.GDBot_95227oObjects1.length;i<l;++i) {
    if ( gdjs.Game_32overCode.GDBot_95227oObjects1[i].getBehavior("ButtonFSM").IsIdle(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32overCode.GDBot_95227oObjects1[k] = gdjs.Game_32overCode.GDBot_95227oObjects1[i];
        ++k;
    }
}
gdjs.Game_32overCode.GDBot_95227oObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32overCode.GDBot_95227oObjects1 */
{for(var i = 0, len = gdjs.Game_32overCode.GDBot_95227oObjects1.length ;i < len;++i) {
    gdjs.Game_32overCode.GDBot_95227oObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}}

}


};

gdjs.Game_32overCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32overCode.GDGame_9595overObjects1.length = 0;
gdjs.Game_32overCode.GDGame_9595overObjects2.length = 0;
gdjs.Game_32overCode.GDBot_95227oObjects1.length = 0;
gdjs.Game_32overCode.GDBot_95227oObjects2.length = 0;
gdjs.Game_32overCode.GDgatomortoObjects1.length = 0;
gdjs.Game_32overCode.GDgatomortoObjects2.length = 0;
gdjs.Game_32overCode.GDNewSpriteObjects1.length = 0;
gdjs.Game_32overCode.GDNewSpriteObjects2.length = 0;
gdjs.Game_32overCode.GDGatoObjects1.length = 0;
gdjs.Game_32overCode.GDGatoObjects2.length = 0;
gdjs.Game_32overCode.GDEspinhosCh_95227oObjects1.length = 0;
gdjs.Game_32overCode.GDEspinhosCh_95227oObjects2.length = 0;

gdjs.Game_32overCode.eventsList0(runtimeScene);
gdjs.Game_32overCode.GDGame_9595overObjects1.length = 0;
gdjs.Game_32overCode.GDGame_9595overObjects2.length = 0;
gdjs.Game_32overCode.GDBot_95227oObjects1.length = 0;
gdjs.Game_32overCode.GDBot_95227oObjects2.length = 0;
gdjs.Game_32overCode.GDgatomortoObjects1.length = 0;
gdjs.Game_32overCode.GDgatomortoObjects2.length = 0;
gdjs.Game_32overCode.GDNewSpriteObjects1.length = 0;
gdjs.Game_32overCode.GDNewSpriteObjects2.length = 0;
gdjs.Game_32overCode.GDGatoObjects1.length = 0;
gdjs.Game_32overCode.GDGatoObjects2.length = 0;
gdjs.Game_32overCode.GDEspinhosCh_95227oObjects1.length = 0;
gdjs.Game_32overCode.GDEspinhosCh_95227oObjects2.length = 0;


return;

}

gdjs['Game_32overCode'] = gdjs.Game_32overCode;
