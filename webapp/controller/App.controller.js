sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/UIComponent"
], function(Controller, UIComponent) {
	"use strict";

	return Controller.extend("converted.customerregistrationview.controller.App", {
		onInit: function() {
			// Get the router instance
			const oRouter = UIComponent.getRouterFor(this);

			// Handle routing errors
			oRouter.attachBypassed(function(oEvent) {
				const sHash = oEvent.getParameter("hash");
				console.warn(`Route bypassed: ${sHash}`);
        //Implement proper error handling here.  For example, display a message to the user.
			});

			//Initial navigation to main view if no hash is present
			if (!window.location.hash || window.location.hash === "#") {
				oRouter.navTo("RouteMain");
			}
		}
	});
});
