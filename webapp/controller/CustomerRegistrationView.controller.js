sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"sap/m/MessageToast",
  "sap/m/MessageBox"
], function(Controller, JSONModel, MessageToast, MessageBox) {
	"use strict";

	return Controller.extend("converted.customerregistrationview.controller.CustomerRegistrationView", {
		onInit: function() {
			// Load mock data
			const oCustomerModel = new JSONModel();
			oCustomerModel.loadData("model/mockData/customers.json");
			this.getView().setModel(oCustomerModel, "customers");

			// Set default data for the form
			this.getView().setModel(new JSONModel({
				firstName: "",
				lastName: "",
				email: "",
				phone: "",
				company: "",
				jobTitle: "",
				address: "",
				terms: false
			}), "formData");
		},

		onSubmit: function() {
			const oFormData = this.getView().getModel("formData").getData();

			// Basic email validation (enhance as needed)
			if (!oFormData.email.match("^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$")) {
				MessageBox.error("Invalid email address!");
				return;
			}

			// Terms and conditions check
			if (!oFormData.terms) {
				MessageBox.error("Please accept terms and conditions!");
				return;
			}

			// Simulate successful submission (replace with actual backend call)
			MessageToast.show("Registration successful!");
			//Reset form or navigate to another view
			this.getView().getModel("formData").setData({
				firstName: "",
				lastName: "",
				email: "",
				phone: "",
				company: "",
				jobTitle: "",
				address: "",
				terms: false
			});
		}
	});
});
