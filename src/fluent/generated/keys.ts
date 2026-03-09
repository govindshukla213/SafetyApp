import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '6b791ea4d8e24371acead8c5ba05e496'
                    }
                    br0: {
                        table: 'sys_script'
                        id: 'e1c055f5cdbb4b7297cf95afd8deedd1'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '631f4dae18c2486ea5d210a6f81c9518'
                    }
                    'lodash.snakecase@4.1.1/index.js': {
                        table: 'sys_module'
                        id: '5a13d75a8982420eb339d2b14d85a87f'
                        deleted: true
                    }
                    'lodash.snakecase@4.1.1/package.json': {
                        table: 'sys_module'
                        id: '2e80917038a0417ba4b0d5047e377ef7'
                        deleted: true
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '23eb661f82434f3d89b81ea5785d2d8b'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '2620c8a9d8e747098ea9906cbd6b1cdd'
                    }
                }
                composite: [
                    {
                        table: 'sys_db_object'
                        id: '03a613573d6a46cb81208abaf9f8a65f'
                        key: {
                            name: 'x_1800781_safety_hello_world_to_do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2901abdf87b34ca286fdc383e61ed9c0'
                        key: {
                            name: 'x_1800781_safety_hello_world_to_do'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '524e756fefab423abcd145a8233bbed7'
                        key: {
                            name: 'x_1800781_safety_hello_world_to_do'
                            element: 'deadline'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '613dd8dc576f4d6db04354f168818153'
                        key: {
                            name: 'x_1800781_safety_hello_world_to_do'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6be1ed9096c6446eb2d5021e7009bc2a'
                        key: {
                            name: 'x_1800781_safety_hello_world_to_do'
                            element: 'task'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '799adee88b764d0993546a8824714286'
                        key: {
                            name: 'x_1800781_safety_hello_world_to_do'
                            element: 'task'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '79b10ca24bbc416cad332da0ed919839'
                        key: {
                            name: 'x_1800781_safety_hello_world_to_do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ed7fcaee2fba49dab913b90d52428fbf'
                        key: {
                            name: 'x_1800781_safety_hello_world_to_do'
                            element: 'deadline'
                        }
                    },
                ]
            }
        }
    }
}
