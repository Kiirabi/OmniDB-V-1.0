/*
The MIT License (MIT)

Portions Copyright (c) 2015-2019, The OmniDB Team
Portions Copyright (c) 2017-2019, 2ndQuadrant Limited

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

/// <summary>
/// Retrieving tree.
/// </summary>
function getTreeMysql(p_div) {

    var context_menu = {
        'cm_server': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }]
        },
        'cm_databases': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Create Database',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Create Database', node.tree
                        .tag.create_database);
                }
            }/*, {
                text: 'Doc: Databases',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: Databases',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/managing-databases.html');
                }
            }*/]
        },
        'cm_database': {
            elements: [
                {
                    text: 'Switch Database',
                    icon: 'fas cm-all fa-exchange-alt',
                    action: function (node) {
                        switchDatabase(v_connTabControl.selectedTab.id, node.text);
                    },
                    submenu: {
                        elements: [{
                            text: 'Simple Graph',
                            icon: 'fab cm-all fa-hubspot',
                            action: function (node) {
                                v_connTabControl.tag.createGraphTab(
                                    node.text)
                                drawGraph(false, node.text);
                            }
                        }, {
                            text: 'Complete Graph',
                            icon: 'fab cm-all fa-hubspot',
                            action: function (node) {
                                v_connTabControl.tag.createGraphTab(
                                    node.text)
                                drawGraph(true, node.text);
                            }
                        }]
                    }
                },
                {
                    text: 'Alter Database',
                    icon: 'fas cm-all fa-edit',
                    action: function (node) {
                        tabSQLTemplate('Alter Database', node.tree.tag
                            .alter_database.replace(
                                '#database_name#', node.text));
                    }
                }, {
                    text: 'Drop Database',
                    icon: 'fas cm-all fa-times',
                    action: function (node) {
                        tabSQLTemplate('Drop Database', node.tree.tag
                            .drop_database.replace(
                                '#database_name#', node.text));
                    }
                }
            ]
        },
        'cm_roles': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Create Role',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Create Role', node.tree.tag
                        .create_role);
                }
            }/*, {
                text: 'Doc: Roles',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: Roles',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/user-manag.html');
                }
            }*/]
        },
        'cm_role': {
            elements: [{
                text: 'Alter Role',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Alter Role', node.tree.tag.alter_role
                        .replace('#role_name#', node.text));
                }
            }, {
                text: 'Drop Role',
                icon: 'fas cm-all fa-times',
                action: function (node) {
                    tabSQLTemplate('Drop Role', node.tree.tag.drop_role
                        .replace('#role_name#', node.text));
                }
            }]
        },
        'cm_tables': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Create Table (GUI)',
                icon: 'fas cm-all fa-plus-square',
                action: function (node) {
                    startAlterTable(true, 'new', null, node.parent.text);
                }
            }, {
                text: 'Create Table (SQL)',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Create Table', node.tree.tag
                        .create_table.replace(
                            '#schema_name#', node.parent.text));
                }
            }/*, {
                text: 'Doc: Basics',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: Table Basics',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/ddl-basics.html');
                }
            }, {
                text: 'Doc: Constraints',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: Table Constraints',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/ddl-constraints.html');
                }
            }, {
                text: 'Doc: Modifying',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: Modifying Tables',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/ddl-alter.html');
                }
            }*/]
        },
        'cm_table': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Data Actions',
                icon: 'fas cm-all fa-list',
                submenu: {
                    elements: [{
                        text: 'Query Data',
                        icon: 'fas cm-all fa-search',
                        action: function (node) {
                            TemplateSelectMysql(node.parent
                                .parent.text, node.text);
                        }
                    }, {
                        text: 'Edit Data',
                        icon: 'fas cm-all fa-table',
                        action: function (node) {
                            startEditData(node.text,
                                node.parent.parent.text
                            );
                        }
                    }, {
                        text: 'Insert Record',
                        icon: 'fas cm-all fa-edit',
                        action: function (node) {
                            TemplateInsertMysql(node.parent
                                .parent.text, node.text);
                        }
                    }, {
                        text: 'Update Records',
                        icon: 'fas cm-all fa-edit',
                        action: function (node) {
                            TemplateUpdateMysql(node.parent
                                .parent.text, node.text);
                        }
                    }, {
                        text: 'Count Records',
                        icon: 'fas cm-all fa-sort-numeric-down',
                        action: function (node) {

                            var v_table_name = '';
                            v_table_name = node.parent.parent.text + '.' + node.text;

                            v_connTabControl.tag.createQueryTab(
                                node.text);

                            v_connTabControl.selectedTab
                                .tag.tabControl.selectedTab
                                .tag.editor.setValue(
                                    "-- Counting Records\nselect count(*) as count\nfrom " +
                                    v_table_name + " t"
                                );
                            v_connTabControl.selectedTab
                                .tag.tabControl.selectedTab
                                .tag.editor.clearSelection();
                            renameTabConfirm(
                                v_connTabControl.selectedTab
                                    .tag.tabControl.selectedTab,
                                node.text);

                            querySQL(0);
                        }
                    }, {
                        text: 'Delete Records',
                        icon: 'fas cm-all fa-times',
                        action: function (node) {
                            tabSQLTemplate(
                                'Delete Records',
                                node.tree.tag.delete
                                    .replace(
                                        '#table_name#',
                                        node.parent.parent
                                            .text + '.' +
                                        node.text));
                        }
                    }]
                }
            }, {
                text: 'Table Actions',
                icon: 'fas cm-all fa-list',
                submenu: {
                    elements: [{
                        text: 'Alter Table',
                        icon: 'fas cm-all fa-table',
                        action: function (node) {
                            startAlterTable(true,
                                'alter', node.text,
                                node.parent.parent.text
                            );
                        }
                    }, {
                        text: 'Alter Table (SQL)',
                        icon: 'fas cm-all fa-edit',
                        action: function (node) {
                            tabSQLTemplate('Alter Table', node.tree.tag
                                .alter_table.replace(
                                    '#table_name#', node.parent.parent.text
                                    + '.' + node.text));
                        }
                    }, {
                        text: 'Drop Table',
                        icon: 'fas cm-all fa-times',
                        action: function (node) {
                            tabSQLTemplate('Drop Table',
                                node.tree.tag.drop_table
                                    .replace(
                                        '#table_name#',
                                        node.parent.parent.text + '.' + node.text));
                        }
                    }]
                }
            }]
        },
        'cm_columns': {
            elements: [{
                text: 'Create Column',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Create Field', node.tree.tag
                        .create_column.replace(
                            '#table_name#', node.parent.parent.parent.text + '.' + node.parent
                                .text));
                }
            }]
        },
        'cm_column': {
            elements: [{
                text: 'Alter Column',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Alter Column', node.tree.tag
                        .alter_column.replace(
                            '#table_name#', node.parent.parent.parent.parent.text + '.' +
                        node.parent.parent.text).replace(
                            /#column_name#/g, node.text));
                }
            }, {
                text: 'Drop Column',
                icon: 'fas cm-all fa-times',
                action: function (node) {
                    tabSQLTemplate('Drop Column', node.tree.tag
                        .drop_column.replace('#table_name#',
                            node.parent.parent.parent.parent.text + '.' + node.parent.parent
                                .text).replace(/#column_name#/g,
                                    node.text));
                }
            }]
        },
        'cm_pks': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Create Primary Key',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Create Primary Key', node.tree
                        .tag.create_primarykey.replace(
                            '#table_name#', node.parent.parent.parent.text + '.' + node.parent
                                .text));
                }
            }]
        },
        'cm_pk': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Drop Primary Key',
                icon: 'fas cm-all fa-times',
                action: function (node) {
                    tabSQLTemplate('Drop Primary Key', node.tree
                        .tag.drop_primarykey.replace(
                            '#table_name#', node.parent.parent.parent.parent.text + '.' +
                        node.parent.parent.text).replace(
                            '#constraint_name#', node.text)
                    );
                }
            }]
        },
        'cm_fks': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Create Foreign Key',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Create Foreign Key', node.tree
                        .tag.create_foreignkey.replace(
                            '#table_name#', node.parent.parent.parent.text + '.' + node.parent
                                .text));
                }
            }]
        },
        'cm_fk': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Drop Foreign Key',
                icon: 'fas cm-all fa-times',
                action: function (node) {
                    tabSQLTemplate('Drop Foreign Key', node.tree
                        .tag.drop_foreignkey.replace(
                            '#table_name#', node.parent.parent.parent.parent.text + '.' +
                        node.parent.parent.text).replace(
                            '#constraint_name#', node.text)
                    );
                }
            }]
        },
        'cm_uniques': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Create Unique',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Create Unique', node.tree.tag
                        .create_unique.replace(
                            '#table_name#', node.parent.parent.parent.text + '.' + node.parent
                                .text));
                }
            }]
        },
        'cm_unique': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Drop Unique',
                icon: 'fas cm-all fa-times',
                action: function (node) {
                    tabSQLTemplate('Drop Unique', node.tree.tag
                        .drop_unique.replace('#table_name#',
                            node.parent.parent.parent.parent.text + '.' + node.parent.parent
                                .text).replace(
                                    '#constraint_name#', node.text)
                    );
                }
            }]
        },
        'cm_indexes': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Create Index',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Create Index', node.tree.tag
                        .create_index.replace(
                            '#table_name#', node.parent.parent.parent.text + '.' + node.parent
                                .text));
                }
            }/*, {
                text: 'Doc: Indexes',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: Indexes',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/indexes.html');
                }
            }*/]
        },
        'cm_index': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Drop Index',
                icon: 'fas cm-all fa-times',
                action: function (node) {
                    tabSQLTemplate('Drop Index', node.tree.tag.drop_index
                        .replace('#index_name#', node.parent.parent.parent.parent.text + '.' + node.text.replace(
                            ' (Unique)', '').replace(
                                ' (Non Unique)', '')));
                }
            }]
        },
        'cm_views': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Create View',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Create View', node.tree.tag
                        .create_view.replace(
                            '#schema_name#', node.parent.text
                        ));
                }
            }/*, {
                text: 'Doc: Views',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: Views',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/sql-createview.html');
                }
            }*/]
        },
        'cm_view': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Query Data',
                icon: 'fas cm-all fa-search',
                action: function (node) {

                    var v_table_name = '';
                    v_table_name = node.parent.parent.text + '.' + node.text;

                    v_connTabControl.tag.createQueryTab(
                        node.text);

                    v_connTabControl.selectedTab.tag.tabControl
                        .selectedTab.tag.editor.setValue(
                            '-- Querying Data\nselect t.*\nfrom ' +
                            v_table_name + ' t');
                    v_connTabControl.selectedTab.tag.tabControl
                        .selectedTab.tag.editor.clearSelection();
                    renameTabConfirm(v_connTabControl.selectedTab
                        .tag.tabControl.selectedTab, node.text
                    );

                    //minimizeEditor();

                    querySQL(0);
                }
            }, {
                text: 'Edit View',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    v_connTabControl.tag.createQueryTab(
                        node.text);
                    getViewDefinitionMysql(node);
                }
            }, {
                text: 'Drop View',
                icon: 'fas cm-all fa-times',
                action: function (node) {
                    tabSQLTemplate('Drop View', node.tree.tag.drop_view
                        .replace('#view_name#', node.parent.parent.text + '.' + node.text)
                    );
                }
            }]
        },
        /*'cm_triggers': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function(node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                },
            }, {
                text: 'Create Trigger',
                icon: 'fas cm-all fa-edit',
                action: function(node) {
                    tabSQLTemplate('Create Trigger', node.tree.tag
                        .create_trigger.replace(
                            '#table_name#', node.tree.tag.v_database + '.' + node.parent
                            .text));
                }
            }, {
                text: 'Doc: Triggers',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: Triggers',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/trigger-definition.html');
                }
            }]
        },
        'cm_view_triggers': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function(node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                },
            }, {
                text: 'Create Trigger',
                icon: 'fas cm-all fa-edit',
                action: function(node) {
                    tabSQLTemplate('Create Trigger', node.tree.tag
                        .create_view_trigger.replace(
                            '#table_name#', node.tree.tag.v_database + '.' + node.parent
                            .text));
                }
            }, {
                text: 'Doc: Triggers',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: Triggers',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/trigger-definition.html');
                }
            }]
        },
        'cm_trigger': {
            elements: [{
                text: 'Alter Trigger',
                icon: 'fas cm-all fa-edit',
                action: function(node) {
                    tabSQLTemplate('Alter Trigger', node.tree.tag
                        .alter_trigger.replace(
                            '#table_name#', node.tree.tag.v_database + '.' +
                            node.parent.parent.text).replace(
                            '#trigger_name#', node.text));
                }
            }, {
                text: 'Enable Trigger',
                icon: 'fas cm-all fa-edit',
                action: function(node) {
                    tabSQLTemplate('Enable Trigger', node.tree.tag
                        .enable_trigger.replace(
                            '#table_name#', node.tree.tag.v_database + '.' +
                            node.parent.parent.text).replace(
                            '#trigger_name#', node.text));
                }
            }, {
                text: 'Disable Trigger',
                icon: 'fas cm-all fa-edit',
                action: function(node) {
                    tabSQLTemplate('Disable Trigger', node.tree
                        .tag.disable_trigger.replace(
                            '#table_name#', node.tree.tag.v_database + '.' +
                            node.parent.parent.text).replace(
                            '#trigger_name#', node.text));
                }
            }, {
                text: 'Drop Trigger',
                icon: 'fas cm-all fa-times',
                action: function(node) {
                    tabSQLTemplate('Drop Trigger', node.tree.tag
                        .drop_trigger.replace(
                            '#table_name#', node.tree.tag.v_database + '.' +
                            node.parent.parent.text).replace(
                            '#trigger_name#', node.text));
                }
            }]
        },
        'cm_partitions': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function(node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Create Partition',
                icon: 'fas cm-all fa-edit',
                action: function(node) {
                    tabSQLTemplate('Create Partition', node.tree
                        .tag.create_partition.replace(
                            '#table_name#', node.tree.tag.v_database + '.' + node.parent
                            .text));
                }
            }, {
                text: 'Doc: Partitions',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: Partitions',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/ddl-partitioning.html');
                }
            }]
        },
        'cm_partition': {
            elements: [{
                text: 'No Inherit Partition',
                icon: 'fas cm-all fa-edit',
                action: function(node) {
                    tabSQLTemplate('No Inherit Partition', node
                        .tree.tag.noinherit_partition.replace(
                            '#table_name#', node.tree.tag.v_database + '.' +
                            node.parent.parent.text).replace(
                            '#partition_name#', node.text));
                }
            }, {
                text: 'Drop Partition',
                icon: 'fas cm-all fa-times',
                action: function(node) {
                    tabSQLTemplate('Drop Partition', node.tree.tag
                        .drop_partition.replace(
                            '#partition_name#', node.text));
                }
            }]
        },*/
        'cm_functions': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Create Function',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Create Function', node.tree
                        .tag.create_function.replace(
                            '#schema_name#', node.parent.text
                        ));
                }
            }/*, {
                text: 'Doc: Functions',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: Functions',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/sql-createfunction.html');
                }
            }*/]
        },
        'cm_function': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Edit Function',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    v_connTabControl.tag.createQueryTab(
                        node.text);
                    getFunctionDefinitionMysql(node);
                }
            }, {
                text: 'Drop Function',
                icon: 'fas cm-all fa-times',
                action: function (node) {
                    tabSQLTemplate('Drop Function', node.tree.tag
                        .drop_function.replace(
                            '#function_name#', node.tag.id)
                    );
                }
            }]
        },
        'cm_procedures': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Create Procedure',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    tabSQLTemplate('Create Procedure', node.tree
                        .tag.create_procedure.replace(
                            '#schema_name#', node.parent.text
                        ));
                }
            }/*, {
                text: 'Doc: Procedures',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: Functions',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/sql-createfunction.html');
                }
            }*/]
        },
        'cm_procedure': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }, {
                text: 'Edit Procedure',
                icon: 'fas cm-all fa-edit',
                action: function (node) {
                    v_connTabControl.tag.createQueryTab(
                        node.text);
                    getProcedureDefinitionMysql(node);
                }
            }, {
                text: 'Drop Procedure',
                icon: 'fas cm-all fa-times',
                action: function (node) {
                    tabSQLTemplate('Drop Procedure', node.tree.tag
                        .drop_procedure.replace(
                            '#function_name#', node.tag.id)
                    );
                }
            }]
        },
        'cm_refresh': {
            elements: [{
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            }]
        }
    };
    var tree = createTree(p_div, '#fcfdfd', context_menu);
    v_connTabControl.selectedTab.tag.tree = tree;
    //v_connTabControl.selectedTab.tag.divDetails.innerHTML = 'Active database: <b>' + v_connTabControl.selectedTab.tag.selectedDatabase + '</b>';

    tree.nodeAfterOpenEvent = function (node) {
        refreshTreeMysql(node);

    }

    tree.clickNodeEvent = function (node) {
        getPropertiesMysql(node);
    }

    tree.beforeContextMenuEvent = function (node, callback) {

        var v_elements = [];
        //Hooks
        if (v_connTabControl.tag.hooks.mysqlTreeContextMenu.length > 0) {
            for (var i = 0; i < v_connTabControl.tag.hooks.mysqlTreeContextMenu.length; i++)
                v_elements = v_elements.concat(v_connTabControl.tag.hooks.mysqlTreeContextMenu[i](node));
        }

        var v_customCallback = function () {
            callback(v_elements);
        }
        v_customCallback();
    }

    var node_server = tree.createNode('MySQL', false,
        'node-mysql', null, {
        type: 'server'
    }, 'cm_server');
    node_server.createChildNode('', true, 'node-spin',
        null, null);
    tree.drawTree();


}


function checkCurrentDatabaseMysql(p_node, p_complete_check, p_callback_continue, p_callback_stop) {
    // 检查节点是否有 database 标签，且与当前选中的数据库不一致
    if ((p_node.tag != null && p_node.tag.database != null && p_node.tag.database !=
        v_connTabControl.selectedTab.tag.selectedDatabase) && (
            p_complete_check || (!p_complete_check && p_node.tag.type !=
                'database'))) {

        showConfirm3(
            'This node belongs to another database, change active database to <b>' +
            p_node.tag.database + '</b>?',
            function () {
                // 用户点击“是”
                checkBeforeChangeDatabase(
                    function () {
                        if (p_callback_stop)
                            p_callback_stop();
                    },
                    function () {
                        // 调用后端接口切换数据库
                        // 注意：这里复用 OmniDB 通用的 change_active_database 接口
                        execAjax('/change_active_database/',
                            JSON.stringify({
                                "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
                                "p_tab_id": v_connTabControl.selectedTab.id,
                                "p_database": p_node.tag.database
                            }),
                            function (p_return) {
                                // 更新 UI 显示
                                v_connTabControl.selectedTab.tag.divDetails.innerHTML =
                                    'Active database: <b>' + p_node.tag.database + '</b>';

                                if (v_connTabControl.selectedTab.tag.selectedDatabaseNode) {
                                    v_connTabControl.selectedTab.tag.selectedDatabaseNode.clearNodeBold();
                                }

                                // 寻找并在树中高亮新的数据库节点
                                var v_list_database_nodes = p_node.tree.childNodes[0].childNodes[0].childNodes;
                                for (var i = 0; i < v_list_database_nodes.length; i++) {
                                    if (p_node.tag.database == v_list_database_nodes[i].text.replace(/"/g, '')) {
                                        v_list_database_nodes[i].setNodeBold();
                                        v_connTabControl.selectedTab.tag.selectedDatabase = p_node.tag.database;
                                        v_connTabControl.selectedTab.tag.selectedDatabaseNode = v_list_database_nodes[i];

                                        // 更新 Tab 标题
                                        if (v_connTabControl.selectedTab.tag.selectedTitle != '')
                                            v_connTabControl.selectedTab.tag.tabTitle.innerHTML =
                                                '<img src="' + v_url_folder + '/static/OmniDB_app/images/' + v_connTabControl.selectedTab.tag.selectedDBMS + '_medium.png"/> ' +
                                                v_connTabControl.selectedTab.tag.selectedTitle + ' - ' + v_connTabControl.selectedTab.tag.selectedDatabase;
                                        else
                                            v_connTabControl.selectedTab.tag.tabTitle.innerHTML =
                                                '<img src="' + v_url_folder + '/static/OmniDB_app/images/' + v_connTabControl.selectedTab.tag.selectedDBMS + '_medium.png"/> ' +
                                                v_connTabControl.selectedTab.tag.selectedDatabase;
                                    }
                                }
                                // 切换成功后，继续执行原本的操作（如展开节点）
                                if (p_callback_continue)
                                    p_callback_continue();
                            },
                            function (p_return) {
                                nodeOpenError(p_return, p_node);
                            },
                            'box');
                    })
            },
            function () {
                // 用户点击“否”
                if (p_callback_stop)
                    p_callback_stop();
            });

    } else {
        // 数据库一致，无需切换，直接继续
        p_callback_continue();
    }
}

/// <summary>
/// Retrieving properties.
/// </summary>
/// <param name="node">Node object.</param>
// function getPropertiesMysql(node) {
//     if (node.tag != undefined)
//         if (node.tag.type == 'table') {
//         getProperties('/get_properties_mysql/',
//           {
//             p_schema: node.parent.parent.text,
//             p_table: null,
//             p_object: node.text,
//             p_type: node.tag.type
//           });
//       } else if (node.tag.type == 'view') {
//         getProperties('/get_properties_mysql/',
//           {
//             p_schema: node.parent.parent.text,
//             p_table: null,
//             p_object: node.text,
//             p_type: node.tag.type
//           });
//       } else if (node.tag.type == 'function') {
//         getProperties('/get_properties_mysql/',
//           {
//             p_schema: node.parent.parent.text,
//             p_table: null,
//             p_object: node.text,
//             p_type: node.tag.type
//           });
//       } else if (node.tag.type == 'procedure') {
//         getProperties('/get_properties_mysql/',
//           {
//             p_schema: node.parent.parent.text,
//             p_table: null,
//             p_object: node.text,
//             p_type: node.tag.type
//           });
//       } else {
//         clearProperties();
//       }

//       //Hooks
//       if (v_connTabControl.tag.hooks.mysqlTreeNodeClick.length>0) {
//         for (var i=0; i<v_connTabControl.tag.hooks.mysqlTreeNodeClick.length; i++)
//           v_connTabControl.tag.hooks.mysqlTreeNodeClick[i](node);
//       }
// }

/// <summary>
/// Retrieving properties (Entry Point).
/// </summary>
function getPropertiesMysql(node) {
    checkCurrentDatabaseMysql(node, false, function () {
        getPropertiesMysqlConfirm(node);
    });
}

/// <summary>
/// Retrieving properties confirm (Actual Logic).
/// </summary>
function getPropertiesMysqlConfirm(node) {
    if (node.tag != undefined)
        if (node.tag.type == 'table') {
            getProperties('/get_properties_mysql/',
                {
                    p_schema: node.parent.parent.text,
                    p_table: null,
                    p_object: node.text,
                    p_type: node.tag.type
                });
        } else if (node.tag.type == 'view') {
            getProperties('/get_properties_mysql/',
                {
                    p_schema: node.parent.parent.text,
                    p_table: null,
                    p_object: node.text,
                    p_type: node.tag.type
                });
        } else if (node.tag.type == 'function') {
            getProperties('/get_properties_mysql/',
                {
                    p_schema: node.parent.parent.text,
                    p_table: null,
                    p_object: node.text,
                    p_type: node.tag.type
                });
        } else if (node.tag.type == 'procedure') {
            getProperties('/get_properties_mysql/',
                {
                    p_schema: node.parent.parent.text,
                    p_table: null,
                    p_object: node.text,
                    p_type: node.tag.type
                });
        } else {
            clearProperties();
        }

    //Hooks
    if (v_connTabControl.tag.hooks.mysqlTreeNodeClick.length > 0) {
        for (var i = 0; i < v_connTabControl.tag.hooks.mysqlTreeNodeClick.length; i++)
            v_connTabControl.tag.hooks.mysqlTreeNodeClick[i](node);
    }
}

/// <summary>
/// Refreshing tree node.
/// </summary>
/// <param name="node">Node object.</param>
// function refreshTreeMysql(node) {
//     if (node.tag != undefined)
//         if (node.tag.type == 'table_list') {
//             getTablesMysql(node);
//     } else if (node.tag.type == 'table') {
//         getColumnsMysql(node);
//     } else if (node.tag.type == 'primary_key') {
//         getPKMysql(node);
//     } else if (node.tag.type == 'pk') {
//         getPKColumnsMysql(node);
//     } else if (node.tag.type == 'uniques') {
//         getUniquesMysql(node);
//     } else if (node.tag.type == 'unique') {
//         getUniquesColumnsMysql(node);
//     } else if (node.tag.type == 'foreign_keys') {
//         getFKsMysql(node);
//     } else if (node.tag.type == 'foreign_key') {
//         getFKsColumnsMysql(node);
//     } else if (node.tag.type == 'view_list') {
//         getViewsMysql(node);
//     } else if (node.tag.type == 'view') {
//         getViewsColumnsMysql(node);
//     } else if (node.tag.type == 'indexes') {
//         getIndexesMysql(node);
//     } else if (node.tag.type == 'index') {
//         getIndexesColumnsMysql(node);
//     } else if (node.tag.type == 'function_list') {
//         getFunctionsMysql(node);
//     } else if (node.tag.type == 'function') {
//         getFunctionFieldsMysql(node);
//     } else if (node.tag.type == 'procedure_list') {
//         getProceduresMysql(node);
//     } else if (node.tag.type == 'procedure') {
//         getProcedureFieldsMysql(node);
//     } else if (node.tag.type == 'database_list') {
//         getDatabasesMysql(node);
//     } else if (node.tag.type == 'database') {
//         getDatabaseObjectsMysql(node);
//     } else if (node.tag.type == 'role_list') {
//         getRolesMysql(node);
//     } /*else if (node.tag.type == 'trigger_list') {
//         getTriggersMysql(node);
//     } else if (node.tag.type == 'triggerfunction_list') {
//         getTriggerFunctionsMysql(node);
//     } else if (node.tag.type == 'partition_list') {
//         getPartitionsMysql(node);
//     } */else if (node.tag.type == 'server') {
//         getTreeDetailsMysql(node);
//     }
//     else {
//       afterNodeOpenedCallbackMysql(node);
//     }
// }

/// <summary>
/// Refreshing tree node (Entry Point).
/// </summary>
function refreshTreeMysql(node) {
    // 拦截展开操作，检查数据库
    checkCurrentDatabaseMysql(node, true, function () {
        refreshTreeMysqlConfirm(node);
    }, function () {
        node.collapseNode();
    })
}

/// <summary>
/// Refreshing tree node confirm (Actual Logic).
/// </summary>
function refreshTreeMysqlConfirm(node) {
    if (node.tag != undefined)
        if (node.tag.type == 'table_list') {
            getTablesMysql(node);
        } else if (node.tag.type == 'table') {
            getColumnsMysql(node);
        } else if (node.tag.type == 'primary_key') {
            getPKMysql(node);
        } else if (node.tag.type == 'pk') {
            getPKColumnsMysql(node);
        } else if (node.tag.type == 'uniques') {
            getUniquesMysql(node);
        } else if (node.tag.type == 'unique') {
            getUniquesColumnsMysql(node);
        } else if (node.tag.type == 'foreign_keys') {
            getFKsMysql(node);
        } else if (node.tag.type == 'foreign_key') {
            getFKsColumnsMysql(node);
        } else if (node.tag.type == 'view_list') {
            getViewsMysql(node);
        } else if (node.tag.type == 'view') {
            getViewsColumnsMysql(node);
        } else if (node.tag.type == 'indexes') {
            getIndexesMysql(node);
        } else if (node.tag.type == 'index') {
            getIndexesColumnsMysql(node);
        } else if (node.tag.type == 'function_list') {
            getFunctionsMysql(node);
        } else if (node.tag.type == 'function') {
            getFunctionFieldsMysql(node);
        } else if (node.tag.type == 'procedure_list') {
            getProceduresMysql(node);
        } else if (node.tag.type == 'procedure') {
            getProcedureFieldsMysql(node);
        } else if (node.tag.type == 'database_list') {
            getDatabasesMysql(node);
        } else if (node.tag.type == 'database') {
            getDatabaseObjectsMysql(node);
        } else if (node.tag.type == 'role_list') {
            getRolesMysql(node);
        } else if (node.tag.type == 'server') {
            getTreeDetailsMysql(node);
        }
        else {
            afterNodeOpenedCallbackMysql(node);
        }
}

function afterNodeOpenedCallbackMysql(node) {
    //Hooks
    if (v_connTabControl.tag.hooks.mysqlTreeNodeOpen.length > 0) {
        for (var i = 0; i < v_connTabControl.tag.hooks.mysqlTreeNodeOpen.length; i++)
            v_connTabControl.tag.hooks.mysqlTreeNodeOpen[i](node);
    }
}

/// <summary>
/// Retrieving tree details.
/// </summary>
/// <param name="node">Node object.</param>
function getTreeDetailsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_tree_info_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
        }),
        function (p_return) {

            node.tree.contextMenu.cm_server.elements = []
            node.tree.contextMenu.cm_server.elements.push({
                text: 'Refresh',
                icon: 'fas cm-all fa-sync-alt',
                action: function (node) {
                    if (node.childNodes == 0)
                        refreshTreeMysql(node);
                    else {
                        node.collapseNode();
                        node.expandNode();
                    }
                }
            });

            /*node.tree.contextMenu.cm_server.elements.push({
                text: 'Doc: PostgreSQL',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: PostgreSQL',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/');
                }
            });
            node.tree.contextMenu.cm_server.elements.push({
                text: 'Doc: SQL Language',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: SQL Language',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/sql.html');
                }
            });
            node.tree.contextMenu.cm_server.elements.push({
                text: 'Doc: SQL Commands',
                icon: 'fas cm-all fa-globe-americas',
                action: function(node) {
                    v_connTabControl.tag.createWebsiteTab(
                        'Documentation: SQL Commands',
                        'https://www.postgresql.org/docs/' +
                        getMajorVersionMysql(node.tree.tag.version) +
                        '/static/sql-commands.html');
                }
            });*/

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            node.tree.tag = {
                v_database: p_return.v_data.v_database_return.v_database,
                version: p_return.v_data.v_database_return.version,
                v_username: p_return.v_data.v_database_return.v_username,
                superuser: p_return.v_data.v_database_return.superuser,
                create_role: p_return.v_data.v_database_return.create_role,
                alter_role: p_return.v_data.v_database_return.alter_role,
                drop_role: p_return.v_data.v_database_return.drop_role,
                create_database: p_return.v_data.v_database_return.create_database,
                alter_database: p_return.v_data.v_database_return.alter_database,
                drop_database: p_return.v_data.v_database_return.drop_database,
                create_function: p_return.v_data.v_database_return.create_function,
                drop_function: p_return.v_data.v_database_return.drop_function,
                create_procedure: p_return.v_data.v_database_return.create_procedure,
                drop_procedure: p_return.v_data.v_database_return.drop_procedure,
                //create_triggerfunction: p_return.v_data.v_database_return
                //    .create_triggerfunction,
                //drop_triggerfunction: p_return.v_data.v_database_return
                //    .drop_triggerfunction,
                create_view: p_return.v_data.v_database_return.create_view,
                drop_view: p_return.v_data.v_database_return.drop_view,
                create_table: p_return.v_data.v_database_return.create_table,
                alter_table: p_return.v_data.v_database_return.alter_table,
                drop_table: p_return.v_data.v_database_return.drop_table,
                create_column: p_return.v_data.v_database_return.create_column,
                alter_column: p_return.v_data.v_database_return.alter_column,
                drop_column: p_return.v_data.v_database_return.drop_column,
                create_primarykey: p_return.v_data.v_database_return.create_primarykey,
                drop_primarykey: p_return.v_data.v_database_return.drop_primarykey,
                create_unique: p_return.v_data.v_database_return.create_unique,
                drop_unique: p_return.v_data.v_database_return.drop_unique,
                create_foreignkey: p_return.v_data.v_database_return.create_foreignkey,
                drop_foreignkey: p_return.v_data.v_database_return.drop_foreignkey,
                create_index: p_return.v_data.v_database_return.create_index,
                drop_index: p_return.v_data.v_database_return.drop_index,
                //create_trigger: p_return.v_data.v_database_return.create_trigger,
                //create_view_trigger: p_return.v_data.v_database_return.create_view_trigger,
                //alter_trigger: p_return.v_data.v_database_return.alter_trigger,
                //enable_trigger: p_return.v_data.v_database_return.enable_trigger,
                //disable_trigger: p_return.v_data.v_database_return.disable_trigger,
                //drop_trigger: p_return.v_data.v_database_return.drop_trigger,
                //create_partition: p_return.v_data.v_database_return.create_partition,
                //noinherit_partition: p_return.v_data.v_database_return.noinherit_partition,
                //drop_partition: p_return.v_data.v_database_return.drop_partition
                delete: p_return.v_data.v_database_return.delete
            }

            node.tree.contextMenu.cm_server.elements.push({
                text: 'Monitoring',
                icon: 'fas cm-all fa-chart-line',
                action: function (node) { },
                submenu: {
                    elements: [/*{
                        text: 'Dashboard',
                        icon: 'fas cm-all fa-chart-line',
                        action: function(node) {
                            v_connTabControl.tag.createMonitorDashboardTab();
                            startMonitorDashboard();
                        }
                    }, */{
                            text: 'Process List',
                            icon: 'fas cm-all fa-chart-line',
                            action: function (node) {
                                v_connTabControl.tag.createMonitoringTab(
                                    'Process List',
                                    'select * from information_schema.processlist', [{
                                        icon: 'fas cm-all fa-times',
                                        title: 'Terminate',
                                        action: 'mysqlTerminateBackend'
                                    }]);
                            }
                        }]
                }
            });

            node.setText(p_return.v_data.v_database_return.version);

            var node_databases = node.createChildNode('Databases', false,
                'fas node-all fa-database node-database-list', {
                type: 'database_list',
                num_databases: 0
            }, 'cm_databases');
            node_databases.createChildNode('', true,
                'node-spin', null, null);

            if (node.tree.tag.superuser) {
                var node_roles = node.createChildNode('Roles', false,
                    'fas node-all fa-users node-user-list', {
                    type: 'role_list',
                    num_roles: 0
                }, 'cm_roles');
                node_roles.createChildNode('', true,
                    'node-spin', null, null);
            }

            if (v_connTabControl.selectedTab.tag.firstTimeOpen) {
                v_connTabControl.selectedTab.tag.firstTimeOpen = false;
                //v_connTabControl.tag.createMonitorDashboardTab();
                //startMonitorDashboard();
            }

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);

}

/// <summary>
/// Retrieving database objects.
/// </summary>
/// <param name="node">Node object.</param>
/// <summary>
/// Retrieving databases.
/// </summary>
/// <param name="node">Node object.</param>
/// <summary>
/// Retrieving databases.
/// </summary>
/// <param name="node">Node object.</param>
/// <summary>
/// Retrieving databases.
/// </summary>
/// <param name="node">Node object.</param>
function getDatabasesMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null, null);

    execAjax('/get_databases_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            node.tag.num_databases = p_return.v_data.length;

            // 1. 获取当前OmniDB记录的已选数据库（可能是 null 或 ''）
            var currentDb = v_connTabControl.selectedTab.tag.selectedDatabase;

            for (i = 0; i < p_return.v_data.length; i++) {
                var dbName = p_return.v_data[i].v_name.replace(/"/g, '');

                // 2. 【关键】必须先创建节点，否则后面 v_node 会报错导致不显示
                var v_node = node.createChildNode(dbName,
                    false, 'fas node-all fa-database node-database', {
                    type: 'database',
                    database: dbName
                }, 'cm_database', null, false);

                // 3. 判断逻辑：如果当前是选中库，或者（没选中库 且 当前是 information_schema）
                if (currentDb === dbName || (!currentDb && dbName === 'information_schema')) {

                    v_node.setNodeBold();
                    v_connTabControl.selectedTab.tag.selectedDatabaseNode = v_node;

                    // 如果是因为“默认规则”而选中的，需要更新全局状态
                    if (!currentDb) {
                        v_connTabControl.selectedTab.tag.selectedDatabase = dbName;
                        // 更新 Tab 顶部的文字显示
                        if (v_connTabControl.selectedTab.tag.divDetails) {
                            v_connTabControl.selectedTab.tag.divDetails.innerHTML = 'Active database: <b>' + dbName + '</b>';
                        }
                    }
                } else {
                    v_node.clearNodeBold();
                }

                v_node.createChildNode('', true, 'node-spin', null, null, null, false);
            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving database objects.
/// </summary>
/// <param name="node">Node object.</param>
function getDatabaseObjectsMysql(node) {

    node.removeChildNodes();

    // 1. Tables 节点
    var node_tables = node.createChildNode('Tables', false,
        'fas node-all fa-th node-table-list', {
        type: 'table_list',
        num_tables: 0,
        database: v_connTabControl.selectedTab.tag.selectedDatabase
    }, 'cm_tables');
    node_tables.createChildNode('', true,
        'node-spin', null, null);

    // 2. Views 节点
    var node_views = node.createChildNode('Views', false,
        'fas node-all fa-eye node-view-list', {
        type: 'view_list',
        num_views: 0,
        database: v_connTabControl.selectedTab.tag.selectedDatabase
    }, 'cm_views');
    node_views.createChildNode('', true,
        'node-spin', null, null);

    // 3. Functions 节点
    var node_functions = node.createChildNode('Functions',
        false, 'fas node-all fa-cog node-function-list', {
        type: 'function_list',
        num_functions: 0,
        database: v_connTabControl.selectedTab.tag.selectedDatabase
    }, 'cm_functions');
    node_functions.createChildNode('', true,
        'node-spin', null, null);

    // 4. Procedures 节点
    var node_procedures = node.createChildNode('Procedures',
        false, 'fas node-all fa-cog node-procedure-list', {
        type: 'procedure_list',
        num_functions: 0,
        database: v_connTabControl.selectedTab.tag.selectedDatabase
    }, 'cm_procedures');
    node_procedures.createChildNode('', true,
        'node-spin', null, null);

    // 刷新完成后的回调
    afterNodeOpenedCallbackMysql(node);
}

/// <summary>
/// Retrieving roles.
/// </summary>
/// <param name="node">Node object.</param>
function getRolesMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_roles_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            node.setText('Roles (' + p_return.v_data.length + ')');

            node.tag.num_tablespaces = p_return.v_data.length;

            for (i = 0; i < p_return.v_data.length; i++) {

                v_node = node.createChildNode(p_return.v_data[i].v_name,
                    false, 'fas node-all fa-user node-user', {
                    type: 'role',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_role', null, false);

            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving tables.
/// </summary>
/// <param name="node">Node object.</param>
function getTablesMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);


    execAjax('/get_tables_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_schema": node.parent.text
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            node.setText('Tables (' + p_return.v_data.length + ')');

            node.tag.num_tables = p_return.v_data.length;

            for (i = 0; i < p_return.v_data.length; i++) {

                v_node = node.createChildNode(p_return.v_data[i].v_name,
                    false, 'fas node-all fa-table node-table', {
                    type: 'table',
                    has_primary_keys: p_return.v_data[i].v_has_primary_keys,
                    has_foreign_keys: p_return.v_data[i].v_has_foreign_keys,
                    has_uniques: p_return.v_data[i].v_has_uniques,
                    has_indexes: p_return.v_data[i].v_has_indexes,
                    has_checks: p_return.v_data[i].v_has_checks,
                    has_excludes: p_return.v_data[i].v_has_excludes,
                    has_rules: p_return.v_data[i].v_has_rules,
                    has_triggers: p_return.v_data[i].v_has_triggers,
                    has_partitions: p_return.v_data[i].v_has_partitions,
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_table', null, false);
                v_node.createChildNode('', false,
                    'node-spin', {
                    type: 'table_field',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, null, null, false);

            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving views.
/// </summary>
/// <param name="node">Node object.</param>
function getViewsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_views_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_schema": node.parent.text
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            node.setText('Views (' + p_return.v_data.length + ')');

            node.tag.num_tables = p_return.v_data.length;

            for (i = 0; i < p_return.v_data.length; i++) {

                v_node = node.createChildNode(p_return.v_data[i].v_name,
                    false, 'fas node-all fa-eye node-view', {
                    type: 'view',
                    has_triggers: p_return.v_data[i].v_has_triggers,
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_view', null, false);
                v_node.createChildNode('', false,
                    'node-spin', {
                    type: 'view_field',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, null, null, false);
            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);
        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving View Columns.
/// </summary>
/// <param name="node">Node object.</param>
function getViewsColumnsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_views_columns_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_table": node.text,
            "p_schema": node.parent.parent.text
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            v_list = node.createChildNode('Columns (' + p_return.v_data.length +
                ')', false, 'fas node-all fa-columns node-column', null,
                null, null, false);

            for (i = 0; i < p_return.v_data.length; i++) {

                v_node = v_list.createChildNode(p_return.v_data[i].v_column_name,
                    false, 'fas node-all fa-columns node-column', {
                    type: 'table_field',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, null, null, false);
                v_node.createChildNode('Type: ' + p_return.v_data[i].v_data_type,
                    false, 'fas node-all fa-ellipsis-h node-bullet',
                    null, null, null, false);

            }

            if (node.tag.has_rules) {
                v_node = node.createChildNode('Rules', false,
                    'fas node-all fa-lightbulb node-rule', {
                    type: 'rule_list',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_rules', null, false);
                v_node.createChildNode('', false,
                    'node-spin', null, null, null, false);
            }

            if (node.tag.has_triggers) {
                v_node = node.createChildNode('Triggers', false,
                    'fas node-all fa-bolt node-trigger', {
                    type: 'trigger_list',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_view_triggers', null, false);
                v_node.createChildNode('', false,
                    'node-spin', null, null, null, false);
            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving view definition.
/// </summary>
/// <param name="node">Node object.</param>
function getViewDefinitionMysql(node) {

    execAjax('/get_view_definition_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_view": node.text,
            "p_schema": node.parent.parent.text
        }),
        function (p_return) {

            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .setValue(p_return.v_data);
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .clearSelection();
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .gotoLine(0, 0, true);
            //v_connTabControl.selectedTab.tag.tabControl.selectedTab.renameTab(node.text);
            renameTabConfirm(v_connTabControl.selectedTab.tag.tabControl.selectedTab,
                node.text);

            var v_div_result = v_connTabControl.selectedTab.tag.tabControl.selectedTab
                .tag.div_result;

            if (v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag
                .ht != null) {
                v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag
                    .ht.destroy();
                v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag
                    .ht = null;
            }

            v_div_result.innerHTML = '';

            maximizeEditor();

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        true);

}

/// <summary>
/// Retrieving columns.
/// </summary>
/// <param name="node">Node object.</param>
function getColumnsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_columns_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_table": node.text,
            "p_schema": node.parent.parent.text
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            v_list = node.createChildNode('Columns (' + p_return.v_data.length +
                ')', false, 'fas node-all fa-columns node-column', {
                type: 'column_list',
                database: v_connTabControl.selectedTab.tag.selectedDatabase
            }, 'cm_columns', null, false);

            for (i = 0; i < p_return.v_data.length; i++) {

                v_node = v_list.createChildNode(p_return.v_data[i].v_column_name,
                    false, 'fas node-all fa-columns node-column', {
                    type: 'table_field',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_column', null, false);
                v_node.createChildNode('Type: ' + p_return.v_data[i].v_data_type,
                    false, 'fas node-all fa-ellipsis-h node-bullet',
                    null, null, null, false);
                v_node.createChildNode('Nullable: ' + p_return.v_data[i].v_nullable,
                    false, 'fas node-all fa-ellipsis-h node-bullet',
                    null, null, null, false);

            }

            if (node.tag.has_primary_keys) {
                v_node = node.createChildNode('Primary Key', false,
                    'fas node-all fa-key node-pkey', {
                    type: 'primary_key',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_pks', null, false);
                v_node.createChildNode('', false,
                    'node-spin', null, null, null, false);
            }

            if (node.tag.has_foreign_keys) {
                v_node = node.createChildNode('Foreign Keys', false,
                    'fas node-all fa-key node-fkey', {
                    type: 'foreign_keys',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_fks', null, false);
                v_node.createChildNode('', false,
                    'node-spin', null, null, null, false);
            }

            if (node.tag.has_uniques) {
                v_node = node.createChildNode('Uniques', false,
                    'fas node-all fa-key node-unique', {
                    type: 'uniques',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_uniques', null, false);
                v_node.createChildNode('', false,
                    'node-spin', null, null, null, false);
            }

            if (node.tag.has_indexes) {
                v_node = node.createChildNode('Indexes', false,
                    'fas node-all fa-thumbtack node-index', {
                    type: 'indexes',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_indexes', null, false);
                v_node.createChildNode('', false,
                    'node-spin', null, null, null, false);
            }

            if (node.tag.has_triggers) {
                v_node = node.createChildNode('Triggers', false,
                    'fas node-all fa-bolt node-trigger', {
                    type: 'trigger_list',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_triggers', null, false);
                v_node.createChildNode('', false,
                    'node-spin', null, null, null, false);
            }

            if (node.tag.has_partitions) {
                v_node = node.createChildNode('Partitions', false,
                    'fas node-all fa-table node-partition', {
                    type: 'partition_list',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_partitions', null, false);
                v_node.createChildNode('', false,
                    'node-spin', null, null, null, false);
            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving PKs.
/// </summary>
/// <param name="node">Node object.</param>
function getPKMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_pk_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_table": node.parent.text,
            "p_schema": node.parent.parent.parent.text
        }),
        function (p_return) {

            node.setText('Primary Key (' + p_return.v_data.length + ')');

            if (node.childNodes.length > 0) {
                node.removeChildNodes();
                //node.contextMenu = 'cm_refresh'
            } else {
                //node.contextMenu = 'cm_pks'
            }

            if (p_return.v_data.length > 0) {
                v_node = node.createChildNode(p_return.v_data[0][0], false,
                    'fas node-all fa-key node-pkey', {
                    type: 'pk',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_pk');
                v_node.createChildNode('', false,
                    'node-spin', {
                    type: 'pk_field',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, null);
            }

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving PKs Columns.
/// </summary>
/// <param name="node">Node object.</param>
function getPKColumnsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_pk_columns_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_key": node.text,
            "p_table": node.parent.parent.text,
            "p_schema": node.parent.parent.parent.parent.text
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            for (i = 0; i < p_return.v_data.length; i++) {

                v_node.createChildNode(p_return.v_data[i][0], false,
                    'fas node-all fa-columns node-column', null, null, null, false);

            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving Uniques.
/// </summary>
/// <param name="node">Node object.</param>
function getUniquesMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_uniques_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_table": node.parent.text,
            "p_schema": node.parent.parent.parent.text
        }),
        function (p_return) {

            node.setText('Uniques (' + p_return.v_data.length + ')');

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            if (p_return.v_data.length > 0) {

                for (i = 0; i < p_return.v_data.length; i++) {

                    v_node = node.createChildNode(p_return.v_data[i][0],
                        false,
                        'fas node-all fa-key node-unique', {
                        type: 'unique',
                        database: v_connTabControl.selectedTab.tag.selectedDatabase
                    }, 'cm_unique', null, false);

                    v_node.createChildNode('', false,
                        'node-spin', {
                        type: 'unique_field',
                        database: v_connTabControl.selectedTab.tag.selectedDatabase
                    }, null, null, false);

                }

                node.drawChildNodes();

            }

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving Uniques Columns.
/// </summary>
/// <param name="node">Node object.</param>
function getUniquesColumnsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_uniques_columns_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_unique": node.text,
            "p_table": node.parent.parent.text,
            "p_schema": node.parent.parent.parent.parent.text
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            if (p_return.v_data.length > 0) {

                for (i = 0; i < p_return.v_data.length; i++) {

                    v_node.createChildNode(p_return.v_data[i][0], false,
                        'fas node-all fa-columns node-column', null, null, null, false
                    );

                }

                node.drawChildNodes();

            }

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving Indexes.
/// </summary>
/// <param name="node">Node object.</param>
function getIndexesMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_indexes_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_table": node.parent.text,
            "p_schema": node.parent.parent.parent.text
        }),
        function (p_return) {

            node.setText('Indexes (' + p_return.v_data.length + ')');

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            var v_node;

            if (p_return.v_data.length > 0) {

                for (i = 0; i < p_return.v_data.length; i++) {

                    v_node = node.createChildNode(p_return.v_data[i][0] +
                        ' (' + p_return.v_data[i][1] + ')', false,
                        'fas node-all fa-thumbtack node-index', {
                        type: 'index',
                        database: v_connTabControl.selectedTab.tag.selectedDatabase
                    }, 'cm_index', null, false);

                    v_node.createChildNode('', false,
                        'node-spin', {
                        type: 'index_field'
                    }, null, null, false);

                }

                node.drawChildNodes();

            }

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving Indexes Columns.
/// </summary>
/// <param name="node">Node object.</param>
function getIndexesColumnsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_indexes_columns_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_index": node.text.replace(' (Non Unique)', '').replace(
                ' (Unique)', ''),
            "p_table": node.parent.parent.text,
            "p_schema": node.parent.parent.parent.parent.text
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            if (p_return.v_data.length > 0) {

                for (i = 0; i < p_return.v_data.length; i++) {

                    node.createChildNode(p_return.v_data[i][0], false,
                        'fas node-all fa-columns node-column', null, null, null, false
                    );

                }

                node.drawChildNodes();

            }

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving FKs.
/// </summary>
/// <param name="node">Node object.</param>
function getFKsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_fks_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_table": node.parent.text,
            "p_schema": node.parent.parent.parent.text
        }),
        function (p_return) {

            node.setText('Foreign Keys (' + p_return.v_data.length + ')');

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            for (i = 0; i < p_return.v_data.length; i++) {

                v_node = node.createChildNode(p_return.v_data[i][0],
                    false,
                    'fas node-all fa-key node-fkey', {
                    type: 'foreign_key',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_fk', null, false);
                v_node.createChildNode('Referenced Table: ' + p_return.v_data[
                    i][1], false,
                    'fas node-all fa-table node-table', null,
                    null, null, false);
                v_node.createChildNode('Delete Rule: ' + p_return.v_data[
                    i][2], false,
                    'fas node-all fa-ellipsis-h node-bullet',
                    null, null, null, false);
                v_node.createChildNode('Update Rule: ' + p_return.v_data[
                    i][3], false,
                    'fas node-all fa-ellipsis-h node-bullet',
                    null, null, null, false);

                v_curr_fk = p_return.v_data[i][0];

            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving FKs Columns.
/// </summary>
/// <param name="node">Node object.</param>
function getFKsColumnsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_fks_columns_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_fkey": node.text,
            "p_table": node.parent.parent.text,
            "p_schema": node.parent.parent.parent.parent.text
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            node.createChildNode('Referenced Table: ' + p_return.v_data[
                0][0], false,
                'fas node-all fa-table node-table', null,
                null, null, false);
            node.createChildNode('Delete Rule: ' + p_return.v_data[
                0][1], false,
                'fas node-all fa-ellipsis-h node-bullet',
                null, null, null, false);
            node.createChildNode('Update Rule: ' + p_return.v_data[
                0][2], false,
                'fas node-all fa-ellipsis-h node-bullet',
                null, null, null, false);

            for (i = 0; i < p_return.v_data.length; i++) {

                node.createChildNode(p_return.v_data[i][3] +
                    " <i class='fas node-all fa-arrow-right'></i> " +
                    p_return.v_data[i][4], false,
                    'fas node-all fa-columns node-column', null, null, null, false);

            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/*
/// <summary>
/// Retrieving Triggers.
/// </summary>
/// <param name="node">Node object.</param>
function getTriggersMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_triggers_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_table": node.parent.text,
            "p_schema": null
        }),
        function(p_return) {

            node.setText('Triggers (' + p_return.v_data.length + ')');

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            var v_node;

            if (p_return.v_data.length > 0) {

                for (i = 0; i < p_return.v_data.length; i++) {

                    v_node = node.createChildNode(p_return.v_data[i][0],
                        false, '/static/OmniDB_app/images/trigger.png', {
                            type: 'trigger',
                            database: v_connTabControl.selectedTab.tag.selectedDatabase
                        }, 'cm_trigger');
                    v_node.createChildNode('Enabled: ' + p_return.v_data[i]
                        [1], false,
                        'fas node-all fa-ellipsis-h node-bullet',
                        null, null);
                    v_node.createChildNode('Function: ' + p_return.v_data[i]
                        [2], false,
                        'fas node-all fa-ellipsis-h node-bullet',
                        null, null);

                }

            }

        },
        function(p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving Partitions.
/// </summary>
/// <param name="node">Node object.</param>
function getPartitionsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_partitions_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_table": node.parent.text,
            "p_schema": null
        }),
        function(p_return) {

            node.setText('Partitions (' + p_return.v_data.length + ')');

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            var v_node;

            if (p_return.v_data.length > 0) {

                for (i = 0; i < p_return.v_data.length; i++) {

                    v_node = node.createChildNode(p_return.v_data[i][0],
                        false,
                        '/static/OmniDB_app/images/partition.png', {
                            type: 'partition',
                            database: v_connTabControl.selectedTab.tag.selectedDatabase
                        }, 'cm_partition');

                }

            }

        },
        function(p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}
*/

/// <summary>
/// Retrieving functions.
/// </summary>
/// <param name="node">Node object.</param>
function getFunctionsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);


    execAjax('/get_functions_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_schema": node.parent.text
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            node.setText('Functions (' + p_return.v_data.length + ')');

            node.tag.num_tables = p_return.v_data.length;

            for (i = 0; i < p_return.v_data.length; i++) {

                v_node = node.createChildNode(p_return.v_data[i].v_name,
                    false, 'fas node-all fa-cog node-function', {
                    type: 'function',
                    id: p_return.v_data[i].v_id,
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_function', null, false);
                v_node.createChildNode('', false,
                    'node-spin', {
                    type: 'function_field'
                }, null, null, false);

            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving function fields.
/// </summary>
/// <param name="node">Node object.</param>
function getFunctionFieldsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_function_fields_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_function": node.tag.id,
            "p_schema": node.parent.parent.text
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            node.tag.num_tables = p_return.v_data.length;

            for (i = 0; i < p_return.v_data.length; i++) {

                if (p_return.v_data[i].v_type == 'O')
                    v_node = node.createChildNode(p_return.v_data[i].v_name,
                        false, 'fas node-all fa-arrow-right node-function-field', null,
                        null, null, false);
                else {
                    if (p_return.v_data[i].v_type == 'I')
                        v_node = node.createChildNode(p_return.v_data[i].v_name,
                            false, 'fas node-all fa-arrow-left node-function-field',
                            null, null, null, false);
                    else
                        v_node = node.createChildNode(p_return.v_data[i].v_name,
                            false,
                            'fas node-all fa-exchange-alt node-function-field',
                            null, null, null, false);
                }

            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving function definition.
/// </summary>
/// <param name="node">Node object.</param>
/*function getDebugFunctionDefinitionMysql(node) {

    execAjax('/get_function_debug_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_function": node.tag.id
        }),
        function(p_return) {

            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .setValue(p_return.v_data);
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .clearSelection();
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .gotoLine(0, 0, true);

        },
        function(p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        true);

}*/

/// <summary>
/// Retrieving function definition.
/// </summary>
/// <param name="node">Node object.</param>
function getFunctionDefinitionMysql(node) {

    execAjax('/get_function_definition_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_function": node.tag.id
        }),
        function (p_return) {

            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .setValue(p_return.v_data);
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .clearSelection();
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .gotoLine(0, 0, true);
            //v_connTabControl.selectedTab.tag.tabControl.selectedTab.renameTab(node.text);
            renameTabConfirm(v_connTabControl.selectedTab.tag.tabControl.selectedTab,
                node.text);

            var v_div_result = v_connTabControl.selectedTab.tag.tabControl.selectedTab
                .tag.div_result;

            if (v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag
                .ht != null) {
                v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag
                    .ht.destroy();
                v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag
                    .ht = null;
            }

            v_div_result.innerHTML = '';

            maximizeEditor();

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        true);

}

/// <summary>
/// Retrieving procedures.
/// </summary>
/// <param name="node">Node object.</param>
function getProceduresMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);


    execAjax('/get_procedures_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_schema": node.parent.text
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            node.setText('Procedures (' + p_return.v_data.length + ')');

            node.tag.num_tables = p_return.v_data.length;

            for (i = 0; i < p_return.v_data.length; i++) {

                v_node = node.createChildNode(p_return.v_data[i].v_name,
                    false, 'fas node-all fa-cog node-procedure', {
                    type: 'procedure',
                    id: p_return.v_data[i].v_id,
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, 'cm_procedure', null, false);
                v_node.createChildNode('', false,
                    'node-spin', {
                    type: 'procedure_field',
                    database: v_connTabControl.selectedTab.tag.selectedDatabase
                }, null, null, false);

            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving procedure fields.
/// </summary>
/// <param name="node">Node object.</param>
function getProcedureFieldsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_procedure_fields_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_procedure": node.tag.id,
            "p_schema": node.parent.parent.text
        }),
        function (p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            node.tag.num_tables = p_return.v_data.length;

            for (i = 0; i < p_return.v_data.length; i++) {

                if (p_return.v_data[i].v_type == 'O')
                    v_node = node.createChildNode(p_return.v_data[i].v_name,
                        false, 'fas node-all fa-arrow-right node-function-field', null,
                        null, null, false);
                else {
                    if (p_return.v_data[i].v_type == 'I')
                        v_node = node.createChildNode(p_return.v_data[i].v_name,
                            false, 'fas node-all fa-arrow-left node-function-field',
                            null, null, null, false);
                    else
                        v_node = node.createChildNode(p_return.v_data[i].v_name,
                            false,
                            'fas node-all fa-exchange-alt node-function-field',
                            null, null, null, false);
                }

            }

            node.drawChildNodes();

            afterNodeOpenedCallbackMysql(node);

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving procedure definition.
/// </summary>
/// <param name="node">Node object.</param>
/*function getDebugProcedureDefinitionMysql(node) {

    execAjax('/get_function_debug_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_function": node.tag.id
        }),
        function(p_return) {

            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .setValue(p_return.v_data);
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .clearSelection();
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .gotoLine(0, 0, true);

        },
        function(p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        true);

}*/

/// <summary>
/// Retrieving procedure definition.
/// </summary>
/// <param name="node">Node object.</param>
function getProcedureDefinitionMysql(node) {

    execAjax('/get_procedure_definition_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_procedure": node.tag.id
        }),
        function (p_return) {

            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .setValue(p_return.v_data);
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .clearSelection();
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .gotoLine(0, 0, true);
            //v_connTabControl.selectedTab.tag.tabControl.selectedTab.renameTab(node.text);
            renameTabConfirm(v_connTabControl.selectedTab.tag.tabControl.selectedTab,
                node.text);

            var v_div_result = v_connTabControl.selectedTab.tag.tabControl.selectedTab
                .tag.div_result;

            if (v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag
                .ht != null) {
                v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag
                    .ht.destroy();
                v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag
                    .ht = null;
            }

            v_div_result.innerHTML = '';

            maximizeEditor();

        },
        function (p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        true);

}

/*
/// <summary>
/// Retrieving trigger functions.
/// </summary>
/// <param name="node">Node object.</param>
function getTriggerFunctionsMysql(node) {

    node.removeChildNodes();
    node.createChildNode('', false, 'node-spin', null,
        null);

    execAjax('/get_triggerfunctions_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_schema": null
        }),
        function(p_return) {

            if (node.childNodes.length > 0)
                node.removeChildNodes();

            node.setText('Trigger Functions (' + p_return.v_data.length +
                ')');

            node.tag.num_tables = p_return.v_data.length;

            for (i = 0; i < p_return.v_data.length; i++) {

                node.createChildNode(p_return.v_data[i].v_name, false,
                    '/static/OmniDB_app/images/gear2.png', {
                        type: 'triggerfunction',
                        id: p_return.v_data[i].v_id,
                        database: v_connTabControl.selectedTab.tag.selectedDatabase
                    }, 'cm_triggerfunction');

            }

        },
        function(p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        false);
}

/// <summary>
/// Retrieving trigger function definition.
/// </summary>
/// <param name="node">Node object.</param>
function getTriggerFunctionDefinitionMysql(node) {

    execAjax('/get_triggerfunction_definition_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_function": node.tag.id
        }),
        function(p_return) {

            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .setValue(p_return.v_data);
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .clearSelection();
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor
                .gotoLine(0, 0, true);
            //v_connTabControl.selectedTab.tag.tabControl.selectedTab.renameTab(node.text);
            renameTabConfirm(v_connTabControl.selectedTab.tag.tabControl.selectedTab,
                node.text);
            v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.sel_filtered_data
                .value = 1;

            var v_div_result = v_connTabControl.selectedTab.tag.tabControl.selectedTab
                .tag.div_result;

            if (v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag
                .ht != null) {
                v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag
                    .ht.destroy();
                v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag
                    .ht = null;
            }

            v_div_result.innerHTML = '';

            maximizeEditor();

        },
        function(p_return) {
            nodeOpenError(p_return, node);
        },
        'box',
        true);

}
*/

/// <summary>
/// Retrieving SELECT SQL template.
/// </summary>
function TemplateSelectMysql(p_schema, p_table) {

    execAjax('/template_select_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_table": p_table,
            "p_schema": p_schema
        }),
        function (p_return) {
            v_connTabControl.tag.createQueryTab(
                p_schema + '.' + p_table);


            v_connTabControl.selectedTab
                .tag.tabControl.selectedTab
                .tag.editor.setValue(p_return.v_data.v_template);
            v_connTabControl.selectedTab
                .tag.tabControl.selectedTab
                .tag.editor.clearSelection();
            renameTabConfirm(
                v_connTabControl.selectedTab
                    .tag.tabControl.selectedTab,
                p_schema + '.' + p_table);

            //minimizeEditor();

            querySQL(0);
        },
        function (p_return) {
            showError(p_return.v_data);
            return '';
        },
        'box',
        true);
}

/// <summary>
/// Retrieving INSERT SQL template.
/// </summary>
function TemplateInsertMysql(p_schema, p_table) {

    execAjax('/template_insert_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_table": p_table,
            "p_schema": p_schema
        }),
        function (p_return) {
            tabSQLTemplate(
                'Insert ' + p_schema + '.' + p_table,
                p_return.v_data.v_template);
        },
        function (p_return) {
            showError(p_return.v_data);
            return '';
        },
        'box',
        true);
}

/// <summary>
/// Retrieving UPDATE SQL template.
/// </summary>
function TemplateUpdateMysql(p_schema, p_table) {

    execAjax('/template_update_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_table": p_table,
            "p_schema": p_schema
        }),
        function (p_return) {
            tabSQLTemplate(
                'Update ' + p_schema + '.' + p_table,
                p_return.v_data.v_template);
        },
        function (p_return) {
            showError(p_return.v_data);
            return '';
        },
        'box',
        true);
}

function nodeOpenError(p_return, p_node) {

    if (p_return.v_data.password_timeout) {
        p_node.collapseNode();
        showPasswordPrompt(
            v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            function () {
                p_node.expandNode();
            },
            null,
            p_return.v_data.message
        );
    } else {

        if (p_node.childNodes.length > 0)
            p_node.removeChildNodes();

        v_node = p_node.createChildNode(
            "Error - <a class='a_link' onclick='showError(&quot;" +
            p_return.v_data.replace(/\n/g, "<br/>").replace(/"/g, '') +
            "&quot;)'>View Detail</a>", false,
            'fas fa-times node-error', {
            type: 'error',
            message: p_return.v_data
        }, null);
    }

}

/*function getMajorVersionMysql(p_version) {
    var v_version = p_version.split(' (')[0]
    var tmp = v_version.replace('PostgreSQL ', '').replace('beta', '.').split(
        '.')
    tmp.pop()
    return tmp.join('.')
}*/

function mysqlTerminateBackendConfirm(p_pid) {
    execAjax('/kill_backend_mysql/',
        JSON.stringify({
            "p_database_index": v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
            "p_tab_id": v_connTabControl.selectedTab.id,
            "p_pid": p_pid
        }),
        function (p_return) {

            refreshMonitoring();

        },
        function (p_return) {
            if (p_return.v_data.password_timeout) {
                showPasswordPrompt(
                    v_connTabControl.selectedTab.tag.selectedDatabaseIndex,
                    function () {
                        mysqlTerminateBackendConfirm(p_pid);
                    },
                    null,
                    p_return.v_data.message
                );
            } else {
                showError(p_return.v_data);
            }
        },
        'box',
        true);

}

function mysqlTerminateBackend(p_row) {

    showConfirm('Are you sure you want to terminate process ' + p_row[0] + '?',
        function () {

            mysqlTerminateBackendConfirm(p_row[0]);

        });

}

/// <summary>
/// Retrieving Explain for MySQL.
/// </summary>
function getExplainMysql(p_mode) {
    var v_tag = v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag;

    if (!v_tag || !v_tag.div_explain) {
        showAlert('The Explain feature is only available in the Query window, and charts cannot be displayed in the Console console.');
        return;
    }

    var v_editor = v_tag.editor;
    var v_query = v_editor.getSelectedText();
    if (v_query.trim() == '') v_query = v_editor.getValue();
    if (v_query.trim() == '') {
        showAlert('Please provide a string.');
        return;
    }

    if (p_mode == 0) {
        v_query = 'EXPLAIN FORMAT=TREE ' + v_query;
    } else if (p_mode == 1) {
        v_query = 'EXPLAIN ANALYZE ' + v_query;
    }

    querySQL(0, true, v_query, getExplainReturnMysql, true);
}

/// <summary>
/// Node model for MySQL EXPLAIN FORMAT=TREE / EXPLAIN ANALYZE, matching PGPlan's data contract.
/// </summary>
var MySQLNodeExplain = function (rn, text) {
    var self = this;
    this.rn = rn;
    this.text = text;
    this.level = null;
    this.parent_node = null;
    this.kids = [];
    this.cost = null;
    this.exclusive_cost = null;
    this.time = null;
    this.loops = null;
    this.inclusive_time = null;
    this.exclusive_time = null;
    this.subplan = false;
    this.cte = false;
    this.cte_id = null;
    this.parent_cte = null;
    this.never_executed = false;

    // d3 related
    this.name = rn;
    this.value = 10;
    this.parent = null;

    this.parseRangeMetric = function (pattern, singleAsEndOnly) {
        var match = self.text.match(pattern);
        if (!match) return null;
        var first = parseFloat(match[1]);
        var second = match[2] !== undefined ? parseFloat(match[2]) : (singleAsEndOnly ? first : first);
        if (isNaN(first) || isNaN(second)) return null;
        if (match[2] === undefined && singleAsEndOnly) {
            return [0, first];
        }
        return [first, second];
    };

    this.parseText = function () {
        self.cost = self.parseRangeMetric(/cost=([0-9]+(?:\.[0-9]+)?)(?:\.\.([0-9]+(?:\.[0-9]+)?))?/, true);
        self.exclusive_cost = self.cost ? self.cost[1] : null;
        self.time = self.parseRangeMetric(/actual time=([0-9]+(?:\.[0-9]+)?)(?:\.\.([0-9]+(?:\.[0-9]+)?))?/, false);

        var loopsMatch = self.text.match(/loops=([0-9]+)/);
        if (loopsMatch) {
            self.loops = parseInt(loopsMatch[1], 10);
        } else if (self.time) {
            self.loops = 1;
        } else {
            self.loops = null;
        }

        self.never_executed = /\(never executed\)/i.test(self.text) || (loopsMatch !== null && self.loops === 0);
        self.inclusive_time = self.time ? self.time[1] * (self.loops !== null ? self.loops : 1) : null;
        self.exclusive_time = self.inclusive_time;

        self.collapsible = /^\s*->/.test(self.text);

        var body = self.text.replace(/^\s*(?:->\s*)?/, '');
        var detailsMatch = body.match(/(\s*\((?:cost=|actual time=|never executed)[\s\S]*)$/i);

        if (detailsMatch && detailsMatch.index > 0) {
            var desc = body.slice(0, detailsMatch.index).replace(/\s+$/, '');
            self.node_description = (self.rn > 0 && self.collapsible ? ' ' : '') + desc + ' ';
            self.node_details = detailsMatch[1].trim();
        } else if (detailsMatch && detailsMatch.index === 0) {
            self.node_description = null;
            self.node_details = body.trim();
        } else if (self.rn === 0 || self.collapsible) {
            self.node_description = (self.rn > 0 && self.collapsible ? ' ' : '') + body.trim();
            self.node_details = null;
        } else {
            self.node_description = null;
            self.node_details = body.trim();
        }

        var cteMatch = self.text.match(/^\s*(?:->\s*)?Materialize\s+CTE\s+([^\s(]+)/i);
        if (cteMatch) {
            self.cte = true;
            self.cte_id = cteMatch[1];
            self.subplan = false;
        }

        if (self.rn === 0) {
            self.node_level = 0;
        } else {
            var leadingSpaces = self.text.match(/^\s*/);
            self.node_level = leadingSpaces ? leadingSpaces[0].length : 0;
        }
    };

    this.setParent = function (parent_node) {
        self.parent_node = parent_node;

        if (parent_node != null) {
            self.parent_node.addChild(self);
            self.parent = parent_node.name;
        } else {
            self.parent = null;
        }

        if (parent_node != null && self.cost != null && parent_node.exclusive_cost != null) {
            parent_node.deductCost(self.cost[1]);
        }
        if (parent_node != null && self.exclusive_time != null && parent_node.exclusive_time != null) {
            parent_node.deductTime(self.inclusive_time);
        }
    };

    this.addChild = function (node) {
        self.kids.push(node);
    };

    this.deductCost = function (cost) {
        if (self.exclusive_cost != null) {
            self.exclusive_cost = self.exclusive_cost - cost;
        }
    };

    this.deductTime = function (time) {
        if (self.exclusive_time != null) {
            self.exclusive_time = self.exclusive_time - time;
        }
    };

    this.hideSwitchChildren = function (is_hidden) {
        this.hidden = is_hidden;
        if (this.kids) {
            this.kids.forEach(function (item) {
                item.hideSwitchChildren(is_hidden);
            });
        }
    };

    self.parseText();
    return self;
};

var MySQLPlanNodes = function (records) {
    var nodes = [];
    var ctes = {};

    var getParent = function (node) {
        var ret = null;
        for (var i = 0; i < nodes.length; i++) {
            if (nodes[i].node_level < node.node_level) {
                ret = nodes[i];
            }
        }
        return ret;
    };

    records.forEach(function (record, rn) {
        var lineText = Array.isArray(record) ? record[0] : record;
        var node = new MySQLNodeExplain(rn, String(lineText));
        var parent_node = getParent(node);
        node.setParent(parent_node);
        nodes.push(node);
        if (node.cte && node.cte_id) {
            ctes[node.cte_id] = node;
        }
    });

    // Mark CTE scan/reference nodes without double-deducting parent cost/time
    nodes.forEach(function (node) {
        if (!node.cte && node.node_description) {
            var scanMatch = node.node_description.match(/\b(?:Table\s+scan|CTE\s+Scan|Scan)\s+on\s+([^\s(]+)/i);
            if (scanMatch && ctes[scanMatch[1]]) {
                node.parent_cte = scanMatch[1];
            }
        }
        if (node.exclusive_cost !== null && node.exclusive_cost < 0) {
            node.exclusive_cost = 0;
        }
        if (node.exclusive_time !== null && node.exclusive_time < 0) {
            node.exclusive_time = 0;
        }
    });

    if (nodes.length === 0) {
        return nodes;
    }

    var summary_record = nodes[0];
    var total_cost = summary_record.cost ? summary_record.cost[1] : null;
    var total_time = summary_record.inclusive_time;

    if (!total_cost || total_cost <= 0) {
        total_cost = 0;
        nodes.forEach(function (n) {
            if (n.cost && n.cost[1] > total_cost) total_cost = n.cost[1];
        });
        if (total_cost === 0) total_cost = null;
    }
    if (!total_time || total_time <= 0) {
        total_time = 0;
        nodes.forEach(function (n) {
            if (n.inclusive_time && n.inclusive_time > total_time) total_time = n.inclusive_time;
        });
        if (total_time === 0) total_time = null;
    }

    var clampPct = function (val) {
        if (val === null || isNaN(val)) return null;
        if (val < 0) return 0;
        if (val > 100) return 100;
        return val;
    };

    nodes.forEach(function (node) {
        node.inclusive_cost_percentage = (node.cost && total_cost) ? clampPct(node.cost[1] / total_cost * 100) : null;
        node.cost_percentage = (node.exclusive_cost !== null && total_cost) ? clampPct(node.exclusive_cost / total_cost * 100) : null;
        node.inclusive_time_percentage = (node.inclusive_time !== null && total_time) ? clampPct(node.inclusive_time / total_time * 100) : null;
        node.time_percentage = (node.exclusive_time !== null && total_time) ? clampPct(node.exclusive_time / total_time * 100) : null;
    });

    return nodes;
};

/// <summary>
/// Rendering the MySQL Explain result via PGPlan for native PG-parity UI.
/// </summary>
function getExplainReturnMysql(p_data) {
    v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.selectExplainTabFunc();
    var mountNode = v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.div_explain;

    if (mountNode) {
        if (p_data.v_error) {
            try { ReactDOM.unmountComponentAtNode(mountNode); } catch (e) {}
            mountNode.innerHTML = '<div class="error_text">' + p_data.v_data.message + '</div>';
        } else {
            var rows = p_data.v_data.v_data;
            var resultset = [];

            if (rows && rows.length > 0) {
                for (var i = 0; i < rows.length; i++) {
                    var item = rows[i];
                    var textBlock = Array.isArray(item) ? item[0] : item;
                    if (typeof textBlock === 'string') {
                        var splitLines = textBlock.split(/\r?\n/);
                        for (var j = 0; j < splitLines.length; j++) {
                            if (splitLines[j].trim() !== '') {
                                resultset.push([splitLines[j]]);
                            }
                        }
                    } else if (textBlock !== null && textBlock !== undefined) {
                        var strLine = String(textBlock);
                        if (strLine.trim() !== '') {
                            resultset.push([strLine]);
                        }
                    }
                }
            }

            if (resultset.length > 0) {
                var planNodes = MySQLPlanNodes(resultset);
                var mysqlPlan = React.createElement(PGPlan, {
                    nodes: planNodes,
                    onVisualExplain: window.vexRequestJSON
                }, null);
                ReactDOM.render(mysqlPlan, mountNode);
            } else {
                try { ReactDOM.unmountComponentAtNode(mountNode); } catch (e) {}
                mountNode.innerHTML = '<div class="query_info" style="padding: 10px;">No plan returned.</div>';
            }
        }
    }

    refreshHeights();
}

// =========================================================
//  OmniDB MySQL Visual Explain (Offline D3 v3 + Theme-Aware)
// =========================================================

(function () {
    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function normalizeMySQL(node) {
        if (!node || typeof node !== 'object') return null;

        if (node.query_block) return normalizeMySQL(node.query_block);

        var result = {
            "Node Type": "Unknown",
            "Plans": [],
            "Raw": node,
            "IsCTE": false,
            "Label": ""
        };

        var handled = false;

        var wrappers = {
            "ordering_operation": "Sort",
            "grouping_operation": "Aggregate",
            "duplicates_removal": "Distinct",
            "windowing_operation": "Window Func"
        };

        for (var key in wrappers) {
            if (Object.prototype.hasOwnProperty.call(wrappers, key) && node[key]) {
                result["Node Type"] = wrappers[key];
                var wrappedChild = normalizeMySQL(node[key]);
                if (wrappedChild) result.Plans.push(wrappedChild);
                handled = true;
                break;
            }
        }

        if (!handled) {
            if (node.nested_loop) {
                result["Node Type"] = "Nested Loop";
                node.nested_loop.forEach(function (c) {
                    var child = normalizeMySQL(c);
                    if (child) result.Plans.push(child);
                });
                handled = true;
            } else if (node.hash_join) {
                result["Node Type"] = "Hash Join";
                node.hash_join.forEach(function (c) {
                    var child = normalizeMySQL(c);
                    if (child) result.Plans.push(child);
                });
                handled = true;
            }
        }

        if (!handled && node.table) {
            var t = node.table;
            var scanType = "Scan";
            if (t.access_type) {
                scanType = t.access_type === 'ALL' ? "Seq Scan" :
                    (t.access_type === 'ref' || t.access_type === 'eq_ref') ? "Index Scan" :
                    (t.access_type === 'range') ? "Index Range Scan" : ("Scan (" + t.access_type + ")");
            }

            var isCteConsumer = false;
            if (t.materialized_from_subquery) {
                scanType = "CTE Scan";
                isCteConsumer = true;
            }

            result["Node Type"] = scanType;
            result["Relation Name"] = t.table_name || "<derived>";
            result["Label"] = t.table_name ? (scanType + " on " + t.table_name) : scanType;

            var cost = 0;
            if (t.cost_info) {
                cost = parseFloat(t.cost_info.eval_cost || 0) + parseFloat(t.cost_info.read_cost || 0);
            }
            result["Total Cost"] = cost.toFixed(2);
            result["Plan Rows"] = t.rows_examined_per_scan || 0;

            if (isCteConsumer) {
                var cteDef = normalizeMySQL(t.materialized_from_subquery);
                if (cteDef) {
                    cteDef["IsCTE"] = true;
                    cteDef["Node Type"] = "Materialize CTE";
                    cteDef["Label"] = t.table_name ? ("Materialize <" + t.table_name + ">") : "Materialize CTE";
                    result.Plans.push(cteDef);
                }
            }

            if (t.attached_subqueries) {
                t.attached_subqueries.forEach(function (sq) {
                    var sqNode = normalizeMySQL(sq);
                    if (sqNode) {
                        sqNode["IsSubPlan"] = true;
                        sqNode["Node Type"] = "SubPlan";
                        sqNode["Label"] = "Subquery";
                        result.Plans.push(sqNode);
                    }
                });
            }

            handled = true;
        }

        if (!handled && node.materialized_from_subquery) {
            var standaloneCte = normalizeMySQL(node.materialized_from_subquery);
            if (standaloneCte) return standaloneCte;
        }

        if (!handled) {
            result["Node Type"] = "Generic Node";
            var skipKeys = ['cost_info', 'rows_examined_per_scan', 'filtered', 'using_index', 'possible_keys', 'key', 'key_length'];

            Object.keys(node).forEach(function (k) {
                if (skipKeys.indexOf(k) !== -1) return;
                if (typeof node[k] === 'object' && node[k] !== null) {
                    if (Array.isArray(node[k])) {
                        node[k].forEach(function (subNode) {
                            var child = normalizeMySQL(subNode);
                            if (child && (child.Plans.length > 0 || child["Node Type"] !== "Unknown")) {
                                if (result["Node Type"] === "Generic Node") result["Node Type"] = k;
                                result.Plans.push(child);
                            }
                        });
                    } else {
                        var child = normalizeMySQL(node[k]);
                        if (child && (child.Plans.length > 0 || child["Node Type"] !== "Unknown")) {
                            if (result["Node Type"] === "Generic Node") result["Node Type"] = k;
                            result.Plans.push(child);
                        }
                    }
                }
            });
        }

        if (result["Node Type"] === "Generic Node" && result.Plans.length === 0) {
            return null;
        }

        return result;
    }

    function renderGraphInContainer(jsonStr, canvasEl, detailsEl, isDark) {
        try {
            if (typeof d3 === 'undefined') {
                canvasEl.innerHTML = '<div style="color:#e74c3c;padding:20px;">Local D3 library is not loaded.</div>';
                return;
            }

            var rawData = JSON.parse(jsonStr);
            if (Array.isArray(rawData)) rawData = rawData[0];

            var rootData = normalizeMySQL(rawData);
            if (!rootData) throw new Error('Parser failed to normalize data structure.');

            var width = canvasEl.clientWidth || 800;
            var height = canvasEl.clientHeight || 600;

            canvasEl.innerHTML = '';

            var colors = isDark ? {
                bg: '#1e2124',
                link: '#6c757d',
                cteLink: '#f89406',
                subLink: '#4dabf7',
                text: '#d7d7d7',
                cteText: '#ffb74d',
                halo: '0 1px 0 #1e2124, 1px 0 0 #1e2124, -1px 0 0 #1e2124, 0 -1px 0 #1e2124',
                nodeFill: '#243b28',
                nodeStroke: '#66bb6a',
                cteFill: '#3b2b1a',
                cteStroke: '#ffa726',
                subFill: '#1c3144',
                subStroke: '#42a5f5',
                selectedStroke: '#64b5f6',
                detailTitle: '#e6e6e6',
                detailSub: '#9aa0a6',
                detailKey: '#8b949e',
                detailVal: '#d7d7d7',
                detailDivider: '#363a42'
            } : {
                bg: '#ffffff',
                link: '#bbbbbb',
                cteLink: '#fb8c00',
                subLink: '#2196f3',
                text: '#333333',
                cteText: '#e65100',
                halo: '0 1px 0 #fff, 1px 0 0 #fff, -1px 0 0 #fff, 0 -1px 0 #fff',
                nodeFill: '#e8f5e9',
                nodeStroke: '#43a047',
                cteFill: '#fff3e0',
                cteStroke: '#ef6c00',
                subFill: '#e3f2fd',
                subStroke: '#1565c0',
                selectedStroke: '#2962ff',
                detailTitle: '#2c3e50',
                detailSub: '#7f8c8d',
                detailKey: '#7f8c8d',
                detailVal: '#2c3e50',
                detailDivider: '#eeeeee'
            };

            var svg = d3.select(canvasEl).append('svg')
                .attr('width', '100%')
                .attr('height', '100%')
                .style('font-family', "'Roboto', sans-serif")
                .style('background-color', colors.bg);

            var defs = svg.append('defs');
            var arrowPath = 'M0,-3L6,0L0,3';
            [
                { id: 'vex-arrow-gray', fill: colors.link },
                { id: 'vex-arrow-orange', fill: colors.cteLink },
                { id: 'vex-arrow-blue', fill: colors.subLink }
            ].forEach(function (m) {
                defs.append('marker')
                    .attr('id', m.id)
                    .attr('viewBox', '0 -3 6 6')
                    .attr('refX', 5)
                    .attr('refY', 0)
                    .attr('markerWidth', 4)
                    .attr('markerHeight', 4)
                    .attr('orient', 'auto-start-reverse')
                    .append('path')
                    .attr('d', arrowPath)
                    .attr('fill', m.fill);
            });

            var g = svg.append('g');
            var zoom = d3.behavior.zoom()
                .scaleExtent([0.1, 4])
                .on('zoom', function () {
                    g.attr('transform', 'translate(' + d3.event.translate + ')scale(' + d3.event.scale + ')');
                });
            svg.call(zoom);

            var tree = d3.layout.tree()
                .nodeSize([35, 200])
                .children(function (d) {
                    return d.Plans && d.Plans.length ? d.Plans : null;
                });

            var nodes = tree.nodes(rootData);
            var links = tree.links(nodes);

            var startX = 80;
            var startY = height / 2;

            var diagonal = d3.svg.diagonal()
                .projection(function (d) {
                    return [d.y + startX, d.x + startY];
                });

            g.selectAll('.vex-link')
                .data(links)
                .enter()
                .append('path')
                .attr('class', 'vex-link')
                .attr('fill', 'none')
                .attr('stroke', function (d) {
                    if (d.target["IsCTE"]) return colors.cteLink;
                    if (d.target["IsSubPlan"]) return colors.subLink;
                    return colors.link;
                })
                .attr('stroke-width', function (d) {
                    return d.target["IsCTE"] ? '1.5px' : '1px';
                })
                .attr('stroke-dasharray', function (d) {
                    return (d.target["IsCTE"] || d.target["IsSubPlan"]) ? '3, 2' : 'none';
                })
                .attr('marker-start', function (d) {
                    if (d.target["IsCTE"]) return 'url(#vex-arrow-orange)';
                    if (d.target["IsSubPlan"]) return 'url(#vex-arrow-blue)';
                    return 'url(#vex-arrow-gray)';
                })
                .attr('d', diagonal);

            function getNodeStroke(d) {
                if (d["IsCTE"]) return colors.cteStroke;
                if (d["IsSubPlan"]) return colors.subStroke;
                return colors.nodeStroke;
            }

            function showDetails(d) {
                var html = '<div style="margin-bottom:8px; padding-bottom:8px; border-bottom:1px solid ' + colors.detailDivider + ';">' +
                    '<div style="font-weight:600;color:' + colors.detailTitle + ';font-size:13px;">' + escapeHtml(d["Node Type"]) + '</div>' +
                    (d["Relation Name"] ? '<div style="color:' + colors.detailSub + ';font-size:11px;margin-top:2px;">' + escapeHtml(d["Relation Name"]) + '</div>' : '') +
                    '</div>';

                var props = {};
                if (d.Raw && d.Raw.table) {
                    Object.assign(props, d.Raw.table);
                } else {
                    Object.assign(props, d.Raw || {});
                }

                var ignore = [
                    'nested_loop', 'table', 'query_block', 'Plans', 'hash_join',
                    'materialized_from_subquery', 'ordering_operation',
                    'grouping_operation', 'duplicates_removal',
                    'windowing_operation', 'attached_subqueries'
                ];
                ignore.forEach(function (k) { delete props[k]; });

                html += '<div style="display:grid; grid-template-columns: auto 1fr; gap: 4px 10px;">';
                for (var k in props) {
                    if (Object.prototype.hasOwnProperty.call(props, k) && typeof props[k] !== 'object') {
                        html += '<div style="color:' + colors.detailKey + ';font-size:11px;text-align:right;">' + escapeHtml(k) + ':</div>';
                        html += '<div style="color:' + colors.detailVal + ';font-size:11px;font-family:\'Roboto Mono\',monospace;word-break:break-word;">' + escapeHtml(props[k]) + '</div>';
                    }
                }
                html += '</div>';
                detailsEl.innerHTML = html;
            }

            var node = g.selectAll('.node')
                .data(nodes)
                .enter()
                .append('g')
                .attr('class', 'node')
                .attr('cursor', 'pointer')
                .attr('transform', function (d) {
                    return 'translate(' + (d.y + startX) + ',' + (d.x + startY) + ')';
                });

            var circles = node.append('circle')
                .attr('r', 4.5)
                .attr('fill', function (d) {
                    if (d["IsCTE"]) return colors.cteFill;
                    if (d["IsSubPlan"]) return colors.subFill;
                    return colors.nodeFill;
                })
                .attr('stroke', getNodeStroke)
                .attr('stroke-width', 1.5)
                .on('mouseover', function () {
                    d3.select(this).attr('r', 6).attr('stroke-width', 2);
                })
                .on('mouseout', function () {
                    var el = d3.select(this);
                    el.attr('r', 4.5).attr('stroke-width', el.classed('vex-selected') ? 2.5 : 1.5);
                })
                .on('click', function (d) {
                    if (d3.event) d3.event.stopPropagation();
                    showDetails(d);
                    circles.classed('vex-selected', false)
                        .attr('stroke-width', 1.5)
                        .attr('stroke', getNodeStroke);
                    d3.select(this)
                        .classed('vex-selected', true)
                        .attr('stroke-width', 2.5)
                        .attr('stroke', colors.selectedStroke);
                });

            node.each(function (d) {
                var el = d3.select(this);
                var isLeaf = !d.children || d.children.length === 0;

                var textLabel = el.append('text')
                    .attr('dy', isLeaf ? '3.5px' : '-8px')
                    .attr('dx', isLeaf ? '10px' : '0px')
                    .attr('text-anchor', isLeaf ? 'start' : 'middle')
                    .style('font-size', '11px')
                    .style('fill', d["IsCTE"] ? colors.cteText : colors.text)
                    .style('font-weight', (d["IsCTE"] || !isLeaf) ? '600' : 'normal')
                    .style('pointer-events', 'none')
                    .style('text-shadow', colors.halo);

                var txt = d["Label"] || d["Node Type"];
                if (!d["Label"] && d["Relation Name"]) {
                    txt += ' ' + d["Relation Name"];
                }
                textLabel.text(txt);
            });

            setTimeout(function () {
                var gNode = g.node();
                if (!gNode) return;
                var bounds = gNode.getBBox();
                if (bounds.width > 0 && bounds.height > 0) {
                    var scale = Math.min(2, 0.9 / Math.max(bounds.width / width, bounds.height / height));
                    var tX = width / 2 - scale * (bounds.x + bounds.width / 2);
                    var tY = height / 2 - scale * (bounds.y + bounds.height / 2);
                    zoom.translate([tX, tY]).scale(scale);
                    zoom.event(svg.transition().duration(450));
                }
            }, 50);
        } catch (e) {
            console.error(e);
            canvasEl.innerHTML = '<div style="color:#e74c3c;padding:20px;">Error: ' + escapeHtml(e.message) + '</div>';
        }
    }

    function vexShowPopupGraph(jsonStr) {
        var existing = document.getElementById('vex-overlay');
        if (existing) existing.remove();

        var isDark = (typeof v_theme_type !== 'undefined' && v_theme_type === 'dark');
        var ui = isDark ? {
            modalBg: '#25282c',
            modalBorder: '#484a55',
            headBg: '#1e2124',
            headBorder: '#363a42',
            titleColor: '#d7d7d7',
            badgeBg: '#243b28',
            badgeColor: '#81c784',
            closeColor: '#9aa0a6',
            detailsBg: '#1b1d20',
            detailsBorder: '#363a42',
            detailsMuted: '#8b949e',
            canvasBg: '#1e2124'
        } : {
            modalBg: '#ffffff',
            modalBorder: '#d5d5d5',
            headBg: '#f8f9fa',
            headBorder: '#eeeeee',
            titleColor: '#444444',
            badgeBg: '#e8f5e9',
            badgeColor: '#2e7d32',
            closeColor: '#999999',
            detailsBg: '#fafafa',
            detailsBorder: '#f0f0f0',
            detailsMuted: '#aaaaaa',
            canvasBg: '#ffffff'
        };

        var overlay = document.createElement('div');
        overlay.id = 'vex-overlay';
        overlay.style.cssText = 'position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.55); z-index: 999999; display: flex; justify-content: center; align-items: center;';

        overlay.innerHTML =
            '<div id="vex-modal" style="width: 90%; height: 90%; background: ' + ui.modalBg + '; border: 1px solid ' + ui.modalBorder + '; border-radius: 6px; box-shadow: 0 10px 30px rgba(0,0,0,0.25); display: flex; flex-direction: column; overflow: hidden; font-family: \'Roboto\', sans-serif;">' +
                '<div class="vex-modal-head" style="padding: 0 15px; height: 42px; background: ' + ui.headBg + '; border-bottom: 1px solid ' + ui.headBorder + '; display: flex; justify-content: space-between; align-items: center;">' +
                    '<div style="display:flex;align-items:center;gap:10px;">' +
                        '<span style="font-weight: 600; color: ' + ui.titleColor + '; font-size: 13px;">Graphical Explain</span>' +
                        '<span style="background:' + ui.badgeBg + ';color:' + ui.badgeColor + ';padding:2px 6px;border-radius:4px;font-size:10px;">Compact</span>' +
                    '</div>' +
                    '<button id="vex-close-btn" style="border:none;background:none;font-size:22px;color:' + ui.closeColor + ';cursor:pointer;line-height:1;">&times;</button>' +
                '</div>' +
                '<div class="vex-modal-body" style="flex: 1; overflow: hidden; display: flex; position: relative;">' +
                    '<div id="vex-details-panel" style="width: 260px; border-right: 1px solid ' + ui.detailsBorder + '; padding: 15px; overflow-y: auto; background: ' + ui.detailsBg + '; font-size: 12px; z-index: 10; user-select: text;">' +
                        '<div style="color:' + ui.detailsMuted + '; margin-top:40px; text-align:center; font-style:italic;">Select a node<br>to view details</div>' +
                    '</div>' +
                    '<div id="vex-canvas-area" style="flex: 1; background-color: ' + ui.canvasBg + '; cursor: grab; overflow: hidden;"></div>' +
                '</div>' +
            '</div>';

        function closeModal() {
            document.removeEventListener('keydown', onKeyDown);
            if (overlay.parentNode) {
                overlay.parentNode.removeChild(overlay);
            }
        }

        function onKeyDown(e) {
            if (e.key === 'Escape' || e.keyCode === 27) {
                closeModal();
            }
        }

        document.body.appendChild(overlay);
        document.addEventListener('keydown', onKeyDown);
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) closeModal();
        });
        var closeBtn = document.getElementById('vex-close-btn');
        if (closeBtn) closeBtn.addEventListener('click', closeModal);

        var detailsEl = document.getElementById('vex-details-panel');
        var canvasEl = document.getElementById('vex-canvas-area');
        renderGraphInContainer(jsonStr, canvasEl, detailsEl, isDark);
    }

    function vexRequestJSON() {
        var v_editor = v_connTabControl.selectedTab.tag.tabControl.selectedTab.tag.editor;
        var v_query = v_editor.getSelectedText();
        if (v_query.trim() == '') v_query = v_editor.getValue();
        if (v_query.trim() == '') return;

        var jsonQuery = 'EXPLAIN FORMAT=JSON ' + v_query.replace(/^explain\s+(format=tree\s+|analyze\s+)?/i, '');

        querySQL(0, true, jsonQuery, function (p_data) {
            if (!p_data.v_error) {
                var rows = p_data.v_data.v_data;
                var jsonStr = Array.isArray(rows) ? rows.map(function (r) { return Array.isArray(r) ? r[0] : r; }).join('') : '';
                if (jsonStr.indexOf('{') > -1) jsonStr = jsonStr.substring(jsonStr.indexOf('{'));
                if (jsonStr.lastIndexOf('}') > -1) jsonStr = jsonStr.substring(0, jsonStr.lastIndexOf('}') + 1);

                vexShowPopupGraph(jsonStr);
            } else {
                showAlert('Explain Error:<br>' + p_data.v_data.message);
            }
        }, true);
    }

    if (typeof window !== 'undefined') {
        window.MySQLPlanNodes = MySQLPlanNodes;
        window.getExplainMysql = getExplainMysql;
        window.getExplainReturnMysql = getExplainReturnMysql;
        window.normalizeMySQLPlan = normalizeMySQL;
        window.vexShowPopupGraph = vexShowPopupGraph;
        window.vexRequestJSON = vexRequestJSON;
    }
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = {
            MySQLNodeExplain: MySQLNodeExplain,
            MySQLPlanNodes: MySQLPlanNodes,
            normalizeMySQL: normalizeMySQL
        };
    }
})();
