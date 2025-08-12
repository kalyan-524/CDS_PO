/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"ladera/cdspo/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
