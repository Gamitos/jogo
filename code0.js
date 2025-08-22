gdjs.Cena_32sem_32t_237tuloCode = {};
gdjs.Cena_32sem_32t_237tuloCode.localVariables = [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNuvemObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNuvemObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNuvemObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDBauPortaObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDBauPortaObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDBauPortaObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDBuracoTerraObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDBuracoTerraObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDBuracoTerraObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDnuvem_9595pisoObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDnuvem_9595pisoObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDnuvem_9595pisoObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosCh_95227oObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosCh_95227oObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosCh_95227oObjects3= [];


gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDGatoObjects1Objects = Hashtable.newFrom({"Gato": gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDmoedaObjects1Objects = Hashtable.newFrom({"moeda": gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDGatoObjects1Objects = Hashtable.newFrom({"Gato": gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDEspinhosObjects1Objects = Hashtable.newFrom({"Espinhos": gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosObjects1});
gdjs.Cena_32sem_32t_237tuloCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() < 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects2);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects2[i].getBehavior("Animation").setAnimationIndex(1);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() < 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects2);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects2[i].getBehavior("Animation").setAnimationIndex(2);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() < 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game over", false);
}}

}


};gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDGatoObjects1Objects = Hashtable.newFrom({"Gato": gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDEspinhosCh_959595227oObjects1Objects = Hashtable.newFrom({"EspinhosChão": gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosCh_95227oObjects1});
gdjs.Cena_32sem_32t_237tuloCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() < 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game over", false);
}}

}


};gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDnuvem_95959595pisoObjects1Objects = Hashtable.newFrom({"nuvem_piso": gdjs.Cena_32sem_32t_237tuloCode.GDnuvem_9595pisoObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDBauPortaObjects1Objects = Hashtable.newFrom({"BauPorta": gdjs.Cena_32sem_32t_237tuloCode.GDBauPortaObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDGatoObjects1Objects = Hashtable.newFrom({"Gato": gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1});
gdjs.Cena_32sem_32t_237tuloCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(3);
}}

}


{



}


{



}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Pontuação_"), gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1.length !== 0 ? gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1[0] : null), true, "", 0);
}{gdjs.scene3d.camera.turnCameraTowardObject(runtimeScene, (gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects1.length !== 0 ? gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects1[0] : null), "", 0, false);
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects1);
{gdjs.scene3d.camera.turnCameraTowardObject(runtimeScene, (gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects1.length !== 0 ? gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects1[0] : null), "", 0, false);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1);
gdjs.copyArray(runtimeScene.getObjects("moeda"), gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDGatoObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDmoedaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9870412);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pontuação_"), gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects1);
/* Reuse gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1 */
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1[i].deleteFromScene(runtimeScene);
}
}{runtimeScene.getScene().getVariables().getFromIndex(2).add(1);
}{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects1[i].getBehavior("Text").setText("Pontuação: " + runtimeScene.getScene().getVariables().getFromIndex(2).getAsString());
}
}}

}


{



}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Espinhos"), gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosObjects1);
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDGatoObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDEspinhosObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9874932);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).sub(1);
}
{ //Subevents
gdjs.Cena_32sem_32t_237tuloCode.eventsList0(runtimeScene);} //End of subevents
}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("EspinhosChão"), gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosCh_95227oObjects1);
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDGatoObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDEspinhosCh_959595227oObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9878540);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).sub(3);
}
{ //Subevents
gdjs.Cena_32sem_32t_237tuloCode.eventsList1(runtimeScene);} //End of subevents
}

}


{



}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() > 28);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9880300);
}
}
if (isConditionTrue_0) {
gdjs.Cena_32sem_32t_237tuloCode.GDnuvem_9595pisoObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDnuvem_95959595pisoObjects1Objects, 1360, -(1776), "");
}}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("BauPorta"), gdjs.Cena_32sem_32t_237tuloCode.GDBauPortaObjects1);
gdjs.copyArray(runtimeScene.getObjects("Gato"), gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDBauPortaObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDGatoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9881276);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "vitoria", false);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Cena_32sem_32t_237tuloCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNuvemObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNuvemObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNuvemObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBauPortaObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBauPortaObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBauPortaObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBuracoTerraObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBuracoTerraObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBuracoTerraObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDnuvem_9595pisoObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDnuvem_9595pisoObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDnuvem_9595pisoObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosCh_95227oObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosCh_95227oObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosCh_95227oObjects3.length = 0;

gdjs.Cena_32sem_32t_237tuloCode.eventsList2(runtimeScene);
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNuvemObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNuvemObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNuvemObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBauPortaObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBauPortaObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBauPortaObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDPontua_95231_95227o_9595Objects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite2Objects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBuracoTerraObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBuracoTerraObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBuracoTerraObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDnuvem_9595pisoObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDnuvem_9595pisoObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDnuvem_9595pisoObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDGatoObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosCh_95227oObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosCh_95227oObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDEspinhosCh_95227oObjects3.length = 0;


return;

}

gdjs['Cena_32sem_32t_237tuloCode'] = gdjs.Cena_32sem_32t_237tuloCode;
