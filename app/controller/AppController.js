/**
 * Основной контроллер приложения
 */
Ext.define('ProductManagement.controller.AppController', {
    extend: 'Ext.app.Controller',
    
    views: [
        'login.LoginWindow',
        'main.MainWindow',
        'product.ProductsGrid',
        'window.ProductEditWindow'
    ],
    
    stores: [
        'Products'
    ],
    
    refs: [{
        ref: 'loginWindow',
        selector: 'loginwindow'
    }, {
        ref: 'mainWindow',
        selector: 'mainwindow'
    }, {
        ref: 'editWindow',
        selector: 'producteditwindow'
    }],
    
    init: function() {
        this.control({
            'loginwindow button[text=Вход]': {
                click: this.onLoginClick
            },
            'mainwindow button[text=Выход]': {
                click: this.onLogoutClick
            },
            'mainwindow button[text=Товары]': {
                click: this.onAddProductsTab
            },
            'productsgrid': {
                cellclick: this.onGridCellClick
            },
            'productsgrid textfield[fieldLabel=ID товара]': {
                keypress: this.onIdFieldKeyPress,
                change: this.onIdFieldChange
            },
            'productsgrid textfield[fieldLabel=Описание]': {
                keypress: this.onDescriptionFieldKeyPress,
                change: this.onDescriptionFieldChange
            },
            'producteditwindow button[text=Отмена]': {
                click: this.onCancelClick
            },
            'producteditwindow button[text=Сохранить]': {
                click: this.onSaveClick
            }
        });
    },
    
    onLoginClick: function(button) {
        var form = button.up('form').getForm();
        if (form.isValid()) {
            var values = form.getValues();
            if (values.login === 'admin' && values.password === 'padmin') {
                this.getLoginWindow().hide();
                this.getMainWindow().show();
            } else {
                Ext.Msg.alert('Ошибка', 'Неверный логин или пароль');
            }
        }
    },
    
    onLogoutClick: function() {
        Ext.Msg.confirm('Выход', 'Вы уверены, что хотите выйти?', function(btn) {
            if (btn === 'yes') {
                this.getMainWindow().hide();
                this.getLoginWindow().show();
                this.getLoginWindow().toFront();
                this.getLoginWindow().down('form').getForm().reset();
            }
        }, this);
    },
    
    onAddProductsTab: function() {
        var tabPanel = this.getMainWindow().down('tabpanel');
        tabPanel.add({
            title: 'Товары ',
            closable: true,
            layout: 'fit',
            items: [{
                xtype: 'productsgrid'
            }]
        }).show();
    },
    
    onGridCellClick: function(grid, cell, rowIndex, colIndex, e) {
        console.log('Cell clicked:', colIndex, rowIndex);
        if (colIndex === 1) {
            e.stopEvent();
            var record = grid.getStore().getAt(rowIndex);
            this.showEditWindow(record);
        }
    },
    
    showEditWindow: function(record) {
        console.log('showEditWindow called with record:', record);
        var editWindow = this.getEditWindow();
        if (!editWindow) {
            console.log('Creating new edit window');
            editWindow = Ext.create('ProductManagement.view.window.ProductEditWindow');
        }
        editWindow.down('form').getForm().loadRecord(record);
        editWindow.show();
        editWindow.toFront();
    },
    
    onCancelClick: function() {
        this.getEditWindow().hide();
    },
    
    onSaveClick: function() {
        var form = this.getEditWindow().down('form').getForm();
        if (form.isValid()) {
            var record = form.getRecord();
            var newValues = form.getValues();
            
            var modified = false;
            for (var field in newValues) {
                if (record.get(field) != newValues[field]) {
                    modified = true;
                    break;
                }
            }
            
            if (modified) {
                Ext.Msg.confirm('Сохранение', 'Сохранить изменения?', function(btn) {
                    if (btn === 'yes') {
                        record.set(newValues);
                        this.getEditWindow().hide();
                    }
                }, this);
            } else {
                this.getEditWindow().hide();
            }
        }
    },
    
    onIdFieldKeyPress: function(field, e) {
        if (e.getKey() === e.ENTER) {
            this.applyIdFilter(field);
        }
    },
    
    onIdFieldChange: function(field, newValue) {
        if (newValue === '') {
            this.clearIdFilter(field);
        }
    },
    
    onDescriptionFieldKeyPress: function(field, e) {
        if (e.getKey() === e.ENTER) {
            this.applyDescriptionFilter(field);
        }
    },
    
    onDescriptionFieldChange: function(field, newValue) {
        if (newValue === '') {
            this.clearDescriptionFilter(field);
        }
    },
    
    applyIdFilter: function(field) {
        var value = field.getValue();
        var store = this.getStore('Products');
        if (value) {
            store.clearFilter();
            store.filterBy(function(record) {
                return record.get('id') == value;
            });
        }
    },
    
    clearIdFilter: function(field) {
        var store = this.getStore('Products');
        store.clearFilter();
        var descField = field.up('toolbar').down('textfield[fieldLabel=Описание]');
        if (descField.getValue()) {
            this.applyDescriptionFilter(descField);
        }
    },
    
    applyDescriptionFilter: function(field) {
        var value = field.getValue().toLowerCase();
        var store = this.getStore('Products');
        if (value) {
            store.clearFilter();
            store.filterBy(function(record) {
                var desc = record.get('description') || '';
                return desc.toLowerCase().indexOf(value) !== -1;
            });
        }
    },
    
    clearDescriptionFilter: function(field) {
        var store = this.getStore('Products');
        store.clearFilter();
        var idField = field.up('toolbar').down('textfield[fieldLabel=ID товара]');
        if (idField.getValue()) {
            this.applyIdFilter(idField);
        }
    }
});
