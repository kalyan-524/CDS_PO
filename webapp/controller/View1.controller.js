sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("ladera.cdspo.controller.View1", {
        onInit() {
        },

        onorderListItemPress: function(evt){
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);             
            oRouter.navTo("poitem",{
                "poindex": evt.getSource().getBindingContext().getProperty().Ebeln
            })
        },
        Searchcmpcode:function(evt){
            var cmpcode= evt.getParameter("value");
            var filter = new sap.ui.model.Filter("Bukrs","Contains",cmpcode);
            this.getView().byId("page").getBinding("items").filter(filter);
        },
        // onSortPress: function(evt){
        //     this.onSort = new sap.ui.xmlfragment("ladera.cdspo.view.sort", this);
        //     this.getView().addDependent(this.onSort);
        //     this.onSort.open();  
        // },

        onSortPress:function(){
            if(!this.addSort){
                this.addSort = new sap.ui.xmlfragment("ladera.cdspo.view.sort",this);
                this.getView().addDependent(this.addSort);
                }    
                // this.addSort.open();  
                this.addSort.open();  
        },
        onSelectionChange: function(oEvent){
            var oSelectedItem = oEvent.getParameter("selectedItem");
            if (oSelectedItem) {
                this.sKey = oSelectedItem.getKey();
                this.sText = oSelectedItem.getText();
            }
        },
 

        onOk : function (oEvent) {
 
            var sortAsc = sap.ui.getCore().byId("Asc").getSelected();
            var sortDesc = sap.ui.getCore().byId("Desc").getSelected();
           
            if (sortAsc) {
                var oSorterAsc = new sap.ui.model.Sorter(this.sText, false);
                this.getView().byId("page").getBinding("items").sort(oSorterAsc);
                 this.addSort.close(); 
            } else {
                var oSorterDesc = new sap.ui.model.Sorter(this.sText, true);
                this.getView().byId("page").getBinding("items").sort(oSorterDesc);
                 this.addSort.close();
            }           
            },
            onCancel : function () {           
                 this.addSort.close();
            },
    });
});