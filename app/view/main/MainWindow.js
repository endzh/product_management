/**
 * Главное окно приложения
 */
Ext.define('ProductManagement.view.main.MainWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.mainwindow',
    
    title: 'Управление товарами',
    width: 800,
    height: 500,
    layout: 'fit',
    maximizable: true,
    closeAction: 'hide',
    
    listeners: {
        close: function(window) {
            var loginWindow = Ext.ComponentQuery.query('loginwindow')[0];
            if (loginWindow) {
                loginWindow.show();
                loginWindow.toFront();
                loginWindow.down('form').getForm().reset();
            }
        }
    },
    
    tbar: [{
        text: 'Товары',
        iconCls: 'x-fa fa-cubes',
        handler: 'onAddProductsTab'
    }, '->', {
        text: 'Выход',
        iconCls: 'x-fa fa-sign-out',
        handler: 'onLogoutClick'
    }],
    
    items: [{
        xtype: 'tabpanel',
        activeTab: 0,
        items: [{
            title: 'Товары',
            layout: 'fit',
            items: [{
                xtype: 'productsgrid'
            }]
        }]
    }]
});




