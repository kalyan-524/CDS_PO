sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("ladera.cdspo.controller.poitem", {
        onInit() {
            sap.ui.core.UIComponent.getRouterFor(this).getRoute("poitem").attachPatternMatched(this._objPatternMatched,this);
        },  
        _objPatternMatched:function(evt){
            var itemid = evt.getParameter("arguments").poindex;
            // this.getOwnerComponent().getModel()
            // this.getView().bindElement("/Zi_rk_Poitem_i('" + id + "')");
            this.getOwnerComponent().getModel().read("/Zrk_poheader_i",{
                urlParameters:{
                    "$expand":"to_item"
                },
                filters:[new sap.ui.model.Filter("Ebeln","EQ",itemid)],
                success:function(oData,results){
                    console.log(oData);

                var oOrder = [oData.results[0].to_item];                
                var oModel = new sap.ui.model.json.JSONModel(oOrder);
                this.getView().byId("item").setModel(oModel, "itemdata");
                     
                }.
                bind(this),
            })
        },   
        onNavigationBack : function(){
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
          oRouter.navTo("RouteView1");
        
        },
        ondescPress: function(evt){
            // var oRouter = sap.ui.core.UIComponent.getRouterFor(this);             
            // oRouter.navTo("itemdesc",{
            //     "descindex": evt.getSource().getBindingContext().getPath().split("/")[2]
       //     })
            // var selectedRow = evt.getSource().getBindingContext().getProperty().Ebeln;

            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);

            oRouter.navTo("itemdesc")
 
        }

    });
});