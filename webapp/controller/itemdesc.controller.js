sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("ladera.cdspo.controller.itemdesc", {
        onInit() {
            // sap.ui.core.UIComponent.getRouterFor(this).getRoute("poitem")
         },  

        //  onNavBack : function(){
        //     var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        //   oRouter.navTo("poitem");

        // }
        onnavback : function(){
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
          oRouter.navTo("poitem");
        }
        
    });
});