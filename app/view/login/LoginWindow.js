/**
 * Окно авторизации
 */
Ext.define('ProductManagement.view.login.LoginWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.loginwindow',
    
    title: 'Авторизация',
    closable: false,
    resizable: false,
    modal: true,
    width: 350,
    height: 200,
    layout: 'fit',
    closeAction: 'hide',
    
    items: [{
        xtype: 'form',
        bodyPadding: 15,
        defaults: {
            xtype: 'textfield',
            allowBlank: false,
            labelWidth: 80,
            width: '100%',
            margin: '5 0'
        },
        items: [{
            fieldLabel: 'Логин',
            name: 'login',
            emptyText: 'Введите логин'
        }, {
            fieldLabel: 'Пароль',
            name: 'password',
            inputType: 'password',
            emptyText: 'Введите пароль'
        }],
        buttons: [{
            text: 'Вход',
            formBind: true,
            handler: 'onLoginClick'
        }]
    }]
});




