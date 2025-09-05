/**
 * Окно редактирования товара
 */
Ext.define('ProductManagement.view.window.ProductEditWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.producteditwindow',
    
    title: 'Редактирование товара',
    modal: true,
    width: 400,
    height: 300,
    layout: 'fit',
    closeAction: 'hide',
    floating: true,
    alwaysOnTop: 1000,
    
    items: [{
        xtype: 'form',
        itemId: 'editForm',
        bodyPadding: 15,
        defaults: {
            xtype: 'textfield',
            labelWidth: 100,
            width: '100%',
            margin: '5 0'
        },
        items: [{
            fieldLabel: 'ID',
            name: 'id',
            readOnly: true
        }, {
            fieldLabel: 'Наименование',
            name: 'name',
            readOnly: true
        }, {
            fieldLabel: 'Описание',
            name: 'description',
            readOnly: true
        }, {
            fieldLabel: 'Цена',
            name: 'price',
            xtype: 'numberfield',
            minValue: 0,
            decimalPrecision: 2,
            allowBlank: false
        }, {
            fieldLabel: 'Количество',
            name: 'quantity',
            xtype: 'numberfield',
            minValue: 0,
            allowDecimals: false,
            allowBlank: false
        }]
    }],
    
    buttons: [{
        text: 'Отмена',
        handler: function() {
            this.up('window').hide();
        }
    }, {
        text: 'Сохранить',
        handler: function() {
            var form = this.up('window').down('form').getForm();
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
                            this.up('window').hide();
                        }
                    }, this);
                } else {
                    this.up('window').hide();
                }
            }
        }
    }]
});




