gdjs.vitoriaCode = {};
gdjs.vitoriaCode.localVariables = [];
gdjs.vitoriaCode.GDNewTileMapObjects1= [];
gdjs.vitoriaCode.GDNewTileMapObjects2= [];
gdjs.vitoriaCode.GDNewTiledSpriteObjects1= [];
gdjs.vitoriaCode.GDNewTiledSpriteObjects2= [];
gdjs.vitoriaCode.GDNewSpriteObjects1= [];
gdjs.vitoriaCode.GDNewSpriteObjects2= [];
gdjs.vitoriaCode.GDNewSprite2Objects1= [];
gdjs.vitoriaCode.GDNewSprite2Objects2= [];
gdjs.vitoriaCode.GDNewSprite3Objects1= [];
gdjs.vitoriaCode.GDNewSprite3Objects2= [];
gdjs.vitoriaCode.GDIcons98Objects1= [];
gdjs.vitoriaCode.GDIcons98Objects2= [];
gdjs.vitoriaCode.GDNewSprite4Objects1= [];
gdjs.vitoriaCode.GDNewSprite4Objects2= [];
gdjs.vitoriaCode.GDGatoObjects1= [];
gdjs.vitoriaCode.GDGatoObjects2= [];
gdjs.vitoriaCode.GDEspinhosCh_95227oObjects1= [];
gdjs.vitoriaCode.GDEspinhosCh_95227oObjects2= [];


gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.vitoriaCode.GDNewSprite3Objects1});
gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDGatoObjects1Objects = Hashtable.newFrom({"Gato": gdjs.vitoriaCode.GDGatoObjects1});
gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDEspinhosCh_959595227oObjects1Objects = Hashtable.newFrom({"EspinhosChão": gdjs.vitoriaCode.GDEspinhosCh_95227oObjects1});
gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDGatoObjects1Objects = Hashtable.newFrom({"Gato": gdjs.vitoriaCode.GDGatoObjects1});
gdjs.vitoriaCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() < 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game over", false);
}}

}


};gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDIcons98Objects1Objects = Hashtable.newFrom({"Icons98": gdjs.vitoriaCode.GDIcons98Objects1});
gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDGatoObjects1Objects = Hashtable.newFrom({"Gato": gdjs.vitoriaCode.GDGatoObjects1});
gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs.vitoriaCode.GDNewSprite4Objects1});
gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDGatoObjects1Objects = Hashtable.newFrom({"Gato": gdjs.vitoriaCode.GDGatoObjects1});
gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.vitoriaCode.GDNewSpriteObjects1});
gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDGatoObjects1Objects = Hashtable.newFrom({"Gato": gdjs.vitoriaCode.GDGatoObjects1});
gdjs.vitoriaCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(3);
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.vitoriaCode.GDGatoObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.vitoriaCode.GDGatoObjects1.length !== 0 ? gdjs.vitoriaCode.GDGatoObjects1[0] : null), true, "", 0);
}}

}


{



}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.vitoriaCode.GDGatoObjects1);
{for(var i = 0, len = gdjs.vitoriaCode.GDGatoObjects1.length ;i < len;++i) {
    gdjs.vitoriaCode.GDGatoObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.vitoriaCode.GDGatoObjects1);
{for(var i = 0, len = gdjs.vitoriaCode.GDGatoObjects1.length ;i < len;++i) {
    gdjs.vitoriaCode.GDGatoObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}}

}


{



}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.vitoriaCode.GDGatoObjects1);
{for(var i = 0, len = gdjs.vitoriaCode.GDGatoObjects1.length ;i < len;++i) {
    gdjs.vitoriaCode.GDGatoObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.vitoriaCode.GDGatoObjects1);
{for(var i = 0, len = gdjs.vitoriaCode.GDGatoObjects1.length ;i < len;++i) {
    gdjs.vitoriaCode.GDGatoObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.vitoriaCode.GDGatoObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.vitoriaCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDNewSprite3Objects1Objects, gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDGatoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.vitoriaCode.GDNewSprite2Objects1);
/* Reuse gdjs.vitoriaCode.GDNewSprite3Objects1 */
{for(var i = 0, len = gdjs.vitoriaCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.vitoriaCode.GDNewSprite3Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}{for(var i = 0, len = gdjs.vitoriaCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.vitoriaCode.GDNewSprite2Objects1[i].deleteFromScene(runtimeScene);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("EspinhosChão"), gdjs.vitoriaCode.GDEspinhosCh_95227oObjects1);
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.vitoriaCode.GDGatoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDEspinhosCh_959595227oObjects1Objects, gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDGatoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9932076);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).sub(3);
}
{ //Subevents
gdjs.vitoriaCode.eventsList0(runtimeScene);} //End of subevents
}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.vitoriaCode.GDGatoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Icons98"), gdjs.vitoriaCode.GDIcons98Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDIcons98Objects1Objects, gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDGatoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.vitoriaCode.GDIcons98Objects1 */
{for(var i = 0, len = gdjs.vitoriaCode.GDIcons98Objects1.length ;i < len;++i) {
    gdjs.vitoriaCode.GDIcons98Objects1[i].getBehavior("Opacity").setOpacity(gdjs.vitoriaCode.GDIcons98Objects1[i].getBehavior("Opacity").getOpacity() - (10));
}
}}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.vitoriaCode.GDGatoObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.vitoriaCode.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDNewSprite4Objects1Objects, gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDGatoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Fim", false);
}}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.vitoriaCode.GDGatoObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.vitoriaCode.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDNewSpriteObjects1Objects, gdjs.vitoriaCode.mapOfGDgdjs_9546vitoriaCode_9546GDGatoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.vitoriaCode.GDNewSpriteObjects1 */
{for(var i = 0, len = gdjs.vitoriaCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.vitoriaCode.GDNewSpriteObjects1[i].deleteFromScene(runtimeScene);
}
}}

}


};

gdjs.vitoriaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.vitoriaCode.GDNewTileMapObjects1.length = 0;
gdjs.vitoriaCode.GDNewTileMapObjects2.length = 0;
gdjs.vitoriaCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.vitoriaCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.vitoriaCode.GDNewSpriteObjects1.length = 0;
gdjs.vitoriaCode.GDNewSpriteObjects2.length = 0;
gdjs.vitoriaCode.GDNewSprite2Objects1.length = 0;
gdjs.vitoriaCode.GDNewSprite2Objects2.length = 0;
gdjs.vitoriaCode.GDNewSprite3Objects1.length = 0;
gdjs.vitoriaCode.GDNewSprite3Objects2.length = 0;
gdjs.vitoriaCode.GDIcons98Objects1.length = 0;
gdjs.vitoriaCode.GDIcons98Objects2.length = 0;
gdjs.vitoriaCode.GDNewSprite4Objects1.length = 0;
gdjs.vitoriaCode.GDNewSprite4Objects2.length = 0;
gdjs.vitoriaCode.GDGatoObjects1.length = 0;
gdjs.vitoriaCode.GDGatoObjects2.length = 0;
gdjs.vitoriaCode.GDEspinhosCh_95227oObjects1.length = 0;
gdjs.vitoriaCode.GDEspinhosCh_95227oObjects2.length = 0;

gdjs.vitoriaCode.eventsList1(runtimeScene);
gdjs.vitoriaCode.GDNewTileMapObjects1.length = 0;
gdjs.vitoriaCode.GDNewTileMapObjects2.length = 0;
gdjs.vitoriaCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.vitoriaCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.vitoriaCode.GDNewSpriteObjects1.length = 0;
gdjs.vitoriaCode.GDNewSpriteObjects2.length = 0;
gdjs.vitoriaCode.GDNewSprite2Objects1.length = 0;
gdjs.vitoriaCode.GDNewSprite2Objects2.length = 0;
gdjs.vitoriaCode.GDNewSprite3Objects1.length = 0;
gdjs.vitoriaCode.GDNewSprite3Objects2.length = 0;
gdjs.vitoriaCode.GDIcons98Objects1.length = 0;
gdjs.vitoriaCode.GDIcons98Objects2.length = 0;
gdjs.vitoriaCode.GDNewSprite4Objects1.length = 0;
gdjs.vitoriaCode.GDNewSprite4Objects2.length = 0;
gdjs.vitoriaCode.GDGatoObjects1.length = 0;
gdjs.vitoriaCode.GDGatoObjects2.length = 0;
gdjs.vitoriaCode.GDEspinhosCh_95227oObjects1.length = 0;
gdjs.vitoriaCode.GDEspinhosCh_95227oObjects2.length = 0;


return;

}

gdjs['vitoriaCode'] = gdjs.vitoriaCode;
