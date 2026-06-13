import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSqlFailoverdatabases implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure SQL Failoverdatabases',
                name: 'N8nDevAzureSqlFailoverdatabases',
                icon: { light: 'file:./azure-sql-failoverdatabases.png', dark: 'file:./azure-sql-failoverdatabases.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'RESTful API for managing Azure SQL Database services.',
                defaults: { name: 'Azure SQL Failoverdatabases' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSqlFailoverdatabasesApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
