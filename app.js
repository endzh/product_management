/**
 * Основной файл приложения Product Management
 */
Ext.application({
    name: 'ProductManagement',
    
    extend: 'Ext.app.Application',
    
    requires: [
        'ProductManagement.model.Product',
        'ProductManagement.store.Products',
        'ProductManagement.view.login.LoginWindow',
        'ProductManagement.view.main.MainWindow',
        'ProductManagement.view.product.ProductsGrid',
        'ProductManagement.view.window.ProductEditWindow',
        'ProductManagement.controller.AppController'
    ],
    
    models: [
        'Product'
    ],
    
    stores: [
        'Products'
    ],
    
    views: [
        'login.LoginWindow',
        'main.MainWindow',
        'product.ProductsGrid',
        'window.ProductEditWindow'
    ],
    
    controllers: [
        'AppController'
    ],
    
    launch: function() {
        var loginWindow = Ext.create('ProductManagement.view.login.LoginWindow');
        loginWindow.show();
        
        var mainWindow = Ext.create('ProductManagement.view.main.MainWindow');
    }
});
