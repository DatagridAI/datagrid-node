# Datagrid

Types:

- <code><a href="./src/resources/top-level.ts">ConverseResponse</a></code>
- <code><a href="./src/resources/top-level.ts">Properties</a></code>

Methods:

- <code title="post /converse">client.<a href="./src/index.ts">converse</a>({ ...params }) -> ConverseResponse</code>

# Knowledge

Types:

- <code><a href="./src/resources/knowledge/knowledge.ts">AttachmentMetadata</a></code>
- <code><a href="./src/resources/knowledge/knowledge.ts">Knowledge</a></code>
- <code><a href="./src/resources/knowledge/knowledge.ts">KnowledgeMetadata</a></code>
- <code><a href="./src/resources/knowledge/knowledge.ts">MessageMetadata</a></code>
- <code><a href="./src/resources/knowledge/knowledge.ts">RowMetadata</a></code>
- <code><a href="./src/resources/knowledge/knowledge.ts">TableMetadata</a></code>

Methods:

- <code title="post /knowledge">client.knowledge.<a href="./src/resources/knowledge/knowledge.ts">create</a>({ ...params }) -> Knowledge</code>
- <code title="get /knowledge/{knowledge_id}">client.knowledge.<a href="./src/resources/knowledge/knowledge.ts">retrieve</a>(knowledgeId) -> Knowledge</code>
- <code title="patch /knowledge/{knowledge_id}">client.knowledge.<a href="./src/resources/knowledge/knowledge.ts">update</a>(knowledgeId, { ...params }) -> Knowledge</code>
- <code title="get /knowledge">client.knowledge.<a href="./src/resources/knowledge/knowledge.ts">list</a>({ ...params }) -> KnowledgesCursorIDPage</code>
- <code title="delete /knowledge/{knowledge_id}">client.knowledge.<a href="./src/resources/knowledge/knowledge.ts">delete</a>(knowledgeId) -> void</code>
- <code title="post /knowledge/connect">client.knowledge.<a href="./src/resources/knowledge/knowledge.ts">connect</a>({ ...params }) -> RedirectURLResponse</code>
- <code title="post /knowledge/{knowledge_id}/reindex">client.knowledge.<a href="./src/resources/knowledge/knowledge.ts">reindex</a>(knowledgeId) -> void</code>

## Tables

Types:

- <code><a href="./src/resources/knowledge/tables/tables.ts">Table</a></code>

Methods:

- <code title="get /tables/{table_id}">client.knowledge.tables.<a href="./src/resources/knowledge/tables/tables.ts">retrieve</a>(tableId) -> Table</code>
- <code title="get /tables">client.knowledge.tables.<a href="./src/resources/knowledge/tables/tables.ts">list</a>({ ...params }) -> TablesCursorIDPage</code>

### Records

Types:

- <code><a href="./src/resources/knowledge/tables/records.ts">Record</a></code>

Methods:

- <code title="get /tables/{table_id}/records">client.knowledge.tables.records.<a href="./src/resources/knowledge/tables/records.ts">list</a>(tableId, { ...params }) -> RecordsCursorPage</code>

### Summaries

Types:

- <code><a href="./src/resources/knowledge/tables/summaries.ts">Summary</a></code>

Methods:

- <code title="get /tables/{table_id}/summaries">client.knowledge.tables.summaries.<a href="./src/resources/knowledge/tables/summaries.ts">list</a>(tableId, { ...params }) -> SummariesCursorPage</code>

# Connections

Types:

- <code><a href="./src/resources/connections.ts">Connection</a></code>
- <code><a href="./src/resources/connections.ts">RedirectURLResponse</a></code>

Methods:

- <code title="post /connections">client.connections.<a href="./src/resources/connections.ts">create</a>({ ...params }) -> RedirectURLResponse</code>
- <code title="get /connections/{connection_id}">client.connections.<a href="./src/resources/connections.ts">retrieve</a>(connectionId) -> Connection</code>
- <code title="patch /connections/{connection_id}">client.connections.<a href="./src/resources/connections.ts">update</a>(connectionId, { ...params }) -> Connection</code>
- <code title="get /connections">client.connections.<a href="./src/resources/connections.ts">list</a>({ ...params }) -> ConnectionsCursorIDPage</code>
- <code title="delete /connections/{connection_id}">client.connections.<a href="./src/resources/connections.ts">delete</a>(connectionId) -> void</code>

# ConnectionProviders

Types:

- <code><a href="./src/resources/connection-providers.ts">ConnectionProvider</a></code>

Methods:

- <code title="post /connection-providers">client.connectionProviders.<a href="./src/resources/connection-providers.ts">create</a>({ ...params }) -> ConnectionProvider</code>
- <code title="get /connection-providers/{connection_provider_id}">client.connectionProviders.<a href="./src/resources/connection-providers.ts">retrieve</a>(connectionProviderId) -> ConnectionProvider</code>
- <code title="patch /connection-providers/{connection_provider_id}">client.connectionProviders.<a href="./src/resources/connection-providers.ts">update</a>(connectionProviderId, { ...params }) -> ConnectionProvider</code>
- <code title="get /connection-providers">client.connectionProviders.<a href="./src/resources/connection-providers.ts">list</a>({ ...params }) -> ConnectionProvidersCursorIDPage</code>
- <code title="delete /connection-providers/{connection_provider_id}">client.connectionProviders.<a href="./src/resources/connection-providers.ts">delete</a>(connectionProviderId) -> void</code>

# Connectors

Types:

- <code><a href="./src/resources/connectors.ts">Connector</a></code>

Methods:

- <code title="get /connectors">client.connectors.<a href="./src/resources/connectors.ts">list</a>({ ...params }) -> ConnectorsCursorIDPage</code>

# Files

Types:

- <code><a href="./src/resources/files.ts">FileObject</a></code>

Methods:

- <code title="post /files">client.files.<a href="./src/resources/files.ts">create</a>({ ...params }) -> FileObject</code>
- <code title="get /files/{file_id}">client.files.<a href="./src/resources/files.ts">retrieve</a>(fileId) -> FileObject</code>
- <code title="patch /files/{file_id}">client.files.<a href="./src/resources/files.ts">update</a>(fileId, { ...params }) -> FileObject</code>
- <code title="get /files">client.files.<a href="./src/resources/files.ts">list</a>({ ...params }) -> FileObjectsCursorIDPage</code>
- <code title="delete /files/{file_id}">client.files.<a href="./src/resources/files.ts">delete</a>(fileId) -> void</code>
- <code title="get /files/{file_id}/content">client.files.<a href="./src/resources/files.ts">content</a>(fileId) -> Response</code>

# BatchPredictions

Types:

- <code><a href="./src/resources/batch-predictions.ts">BatchPrediction</a></code>
- <code><a href="./src/resources/batch-predictions.ts">BatchPredictionRequestCounts</a></code>
- <code><a href="./src/resources/batch-predictions.ts">BatchPredictionResultLine</a></code>
- <code><a href="./src/resources/batch-predictions.ts">ProblemDetails</a></code>
- <code><a href="./src/resources/batch-predictions.ts">ValidationProblemDetails</a></code>
- <code><a href="./src/resources/batch-predictions.ts">ValidationProblemError</a></code>

Methods:

- <code title="post /batch-predictions">client.batchPredictions.<a href="./src/resources/batch-predictions.ts">create</a>({ ...params }) -> BatchPrediction</code>
- <code title="get /batch-predictions/{batch_prediction_id}">client.batchPredictions.<a href="./src/resources/batch-predictions.ts">retrieve</a>(batchPredictionId) -> BatchPrediction</code>
- <code title="get /batch-predictions">client.batchPredictions.<a href="./src/resources/batch-predictions.ts">list</a>({ ...params }) -> BatchPredictionsAfterCursorPage</code>
- <code title="post /batch-predictions/{batch_prediction_id}/cancel">client.batchPredictions.<a href="./src/resources/batch-predictions.ts">cancel</a>(batchPredictionId) -> BatchPrediction</code>
- <code title="get /batch-predictions/{batch_prediction_id}/results">client.batchPredictions.<a href="./src/resources/batch-predictions.ts">retrieveResults</a>(batchPredictionId) -> BatchPredictionResultLine</code>

# Secrets

Types:

- <code><a href="./src/resources/secrets.ts">Secret</a></code>

Methods:

- <code title="post /secrets">client.secrets.<a href="./src/resources/secrets.ts">create</a>({ ...params }) -> Secret</code>
- <code title="get /secrets/{secret_id}">client.secrets.<a href="./src/resources/secrets.ts">retrieve</a>(secretId) -> Secret</code>
- <code title="get /secrets">client.secrets.<a href="./src/resources/secrets.ts">list</a>({ ...params }) -> SecretsCursorIDPage</code>
- <code title="delete /secrets/{secret_id}">client.secrets.<a href="./src/resources/secrets.ts">delete</a>(secretId) -> void</code>

# Webhooks

Types:

- <code><a href="./src/resources/webhooks.ts">Webhook</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookCreateResponse</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookListActiveForEventResponse</a></code>

Methods:

- <code title="post /webhooks">client.webhooks.<a href="./src/resources/webhooks.ts">create</a>({ ...params }) -> WebhookCreateResponse</code>
- <code title="get /webhooks/{webhook_id}">client.webhooks.<a href="./src/resources/webhooks.ts">retrieve</a>(webhookId) -> Webhook</code>
- <code title="patch /webhooks/{webhook_id}">client.webhooks.<a href="./src/resources/webhooks.ts">update</a>(webhookId, { ...params }) -> Webhook</code>
- <code title="get /webhooks">client.webhooks.<a href="./src/resources/webhooks.ts">list</a>({ ...params }) -> WebhooksWebhookCursorPage</code>
- <code title="delete /webhooks/{webhook_id}">client.webhooks.<a href="./src/resources/webhooks.ts">delete</a>(webhookId) -> void</code>
- <code title="get /webhooks/active">client.webhooks.<a href="./src/resources/webhooks.ts">listActiveForEvent</a>({ ...params }) -> WebhookListActiveForEventResponse</code>

# Search

Types:

- <code><a href="./src/resources/search.ts">AISource</a></code>
- <code><a href="./src/resources/search.ts">SearchAIRequestBody</a></code>
- <code><a href="./src/resources/search.ts">SearchAIResult</a></code>
- <code><a href="./src/resources/search.ts">SearchResultItem</a></code>
- <code><a href="./src/resources/search.ts">SearchResultResource</a></code>
- <code><a href="./src/resources/search.ts">SearchResultResourceType</a></code>
- <code><a href="./src/resources/search.ts">SearchTreeResult</a></code>
- <code><a href="./src/resources/search.ts">SearchSearchResponse</a></code>

Methods:

- <code title="get /search">client.search.<a href="./src/resources/search.ts">search</a>({ ...params }) -> SearchSearchResponse</code>
- <code title="post /search/ai">client.search.<a href="./src/resources/search.ts">searchAI</a>({ ...params }) -> SearchAIResult</code>
- <code title="get /search/tree">client.search.<a href="./src/resources/search.ts">searchTree</a>({ ...params }) -> SearchTreeResult</code>

# Skills

Types:

- <code><a href="./src/resources/skills.ts">BuiltinSkill</a></code>
- <code><a href="./src/resources/skills.ts">Skill</a></code>
- <code><a href="./src/resources/skills.ts">SkillDraft</a></code>
- <code><a href="./src/resources/skills.ts">SkillGenerateResponse</a></code>
- <code><a href="./src/resources/skills.ts">SkillListBuiltinsResponse</a></code>

Methods:

- <code title="post /skills">client.skills.<a href="./src/resources/skills.ts">create</a>({ ...params }) -> Skill</code>
- <code title="get /skills/{skill_id}">client.skills.<a href="./src/resources/skills.ts">retrieve</a>(skillId) -> Skill</code>
- <code title="patch /skills/{skill_id}">client.skills.<a href="./src/resources/skills.ts">update</a>(skillId, { ...params }) -> Skill</code>
- <code title="get /skills">client.skills.<a href="./src/resources/skills.ts">list</a>({ ...params }) -> SkillsCursorIDPage</code>
- <code title="delete /skills/{skill_id}">client.skills.<a href="./src/resources/skills.ts">delete</a>(skillId) -> void</code>
- <code title="post /skills/{skill_id}/clone">client.skills.<a href="./src/resources/skills.ts">clone</a>(skillId) -> Skill</code>
- <code title="post /skills/{skill_id}/demote">client.skills.<a href="./src/resources/skills.ts">demote</a>(skillId) -> Skill</code>
- <code title="post /skills/generate">client.skills.<a href="./src/resources/skills.ts">generate</a>({ ...params }) -> SkillGenerateResponse</code>
- <code title="get /skills/builtin">client.skills.<a href="./src/resources/skills.ts">listBuiltins</a>() -> SkillListBuiltinsResponse</code>
- <code title="post /skills/builtin/{builtin_key}/override">client.skills.<a href="./src/resources/skills.ts">overrideBuiltin</a>(builtinKey) -> Skill</code>
- <code title="post /skills/{skill_id}/promote">client.skills.<a href="./src/resources/skills.ts">promote</a>(skillId) -> Skill</code>
- <code title="post /skills/builtin/{builtin_key}/reset">client.skills.<a href="./src/resources/skills.ts">resetBuiltinOverride</a>(builtinKey) -> void</code>

# AgenticAutomations

Types:

- <code><a href="./src/resources/agentic-automations.ts">AgenticAutomation</a></code>
- <code><a href="./src/resources/agentic-automations.ts">AgenticAutomationRun</a></code>
- <code><a href="./src/resources/agentic-automations.ts">AnyAgenticAutomation</a></code>
- <code><a href="./src/resources/agentic-automations.ts">AppEventAgenticAutomation</a></code>

Methods:

- <code title="get /agentic-automations/{id}">client.agenticAutomations.<a href="./src/resources/agentic-automations.ts">retrieve</a>(id) -> AnyAgenticAutomation</code>
- <code title="delete /agentic-automations/{id}">client.agenticAutomations.<a href="./src/resources/agentic-automations.ts">delete</a>(id) -> void</code>
- <code title="post /agentic-automations/event">client.agenticAutomations.<a href="./src/resources/agentic-automations.ts">createEvent</a>({ ...params }) -> AppEventAgenticAutomation</code>
- <code title="post /agentic-automations/scheduled">client.agenticAutomations.<a href="./src/resources/agentic-automations.ts">createScheduled</a>({ ...params }) -> AgenticAutomation</code>
- <code title="get /agentic-automations/runs">client.agenticAutomations.<a href="./src/resources/agentic-automations.ts">listRuns</a>({ ...params }) -> AgenticAutomationRunsCursorIDPage</code>
- <code title="get /agentic-automations/runs/{id}">client.agenticAutomations.<a href="./src/resources/agentic-automations.ts">retrieveRun</a>(id) -> AgenticAutomationRun</code>
- <code title="patch /agentic-automations/event/{id}">client.agenticAutomations.<a href="./src/resources/agentic-automations.ts">updateEvent</a>(id, { ...params }) -> AppEventAgenticAutomation</code>

# Agents

Types:

- <code><a href="./src/resources/agents/agents.ts">Agent</a></code>
- <code><a href="./src/resources/agents/agents.ts">AgentListItem</a></code>
- <code><a href="./src/resources/agents/agents.ts">AgentClaimResponse</a></code>
- <code><a href="./src/resources/agents/agents.ts">AgentGenerateResponse</a></code>

Methods:

- <code title="post /agents">client.agents.<a href="./src/resources/agents/agents.ts">create</a>({ ...params }) -> Agent</code>
- <code title="get /agents/{agent_id}">client.agents.<a href="./src/resources/agents/agents.ts">retrieve</a>(agentId) -> Agent</code>
- <code title="patch /agents/{agent_id}">client.agents.<a href="./src/resources/agents/agents.ts">update</a>(agentId, { ...params }) -> Agent</code>
- <code title="get /agents">client.agents.<a href="./src/resources/agents/agents.ts">list</a>({ ...params }) -> AgentListItemsCursorIDPage</code>
- <code title="delete /agents/{agent_id}">client.agents.<a href="./src/resources/agents/agents.ts">delete</a>(agentId) -> void</code>
- <code title="post /agents/claim">client.agents.<a href="./src/resources/agents/agents.ts">claim</a>({ ...params }) -> AgentClaimResponse</code>
- <code title="post /agents/generate">client.agents.<a href="./src/resources/agents/agents.ts">generate</a>({ ...params }) -> AgentGenerateResponse</code>

## Automations

Types:

- <code><a href="./src/resources/agents/automations.ts">Automation</a></code>

Methods:

- <code title="post /agents/{agent_id}/automations">client.agents.automations.<a href="./src/resources/agents/automations.ts">create</a>(agentId, { ...params }) -> Automation</code>
- <code title="get /agents/{agent_id}/automations/{automation_id}">client.agents.automations.<a href="./src/resources/agents/automations.ts">retrieve</a>(agentId, automationId) -> Automation</code>
- <code title="patch /agents/{agent_id}/automations/{automation_id}">client.agents.automations.<a href="./src/resources/agents/automations.ts">update</a>(agentId, automationId, { ...params }) -> Automation</code>
- <code title="get /agents/{agent_id}/automations">client.agents.automations.<a href="./src/resources/agents/automations.ts">list</a>(agentId, { ...params }) -> AutomationsCursorIDPage</code>
- <code title="delete /agents/{agent_id}/automations/{automation_id}">client.agents.automations.<a href="./src/resources/agents/automations.ts">delete</a>(agentId, automationId) -> void</code>

## EventTriggers

Types:

- <code><a href="./src/resources/agents/event-triggers.ts">AgentEventTrigger</a></code>
- <code><a href="./src/resources/agents/event-triggers.ts">EventTriggerCreateResponse</a></code>
- <code><a href="./src/resources/agents/event-triggers.ts">EventTriggerUpdateResponse</a></code>
- <code><a href="./src/resources/agents/event-triggers.ts">EventTriggerListResponse</a></code>

Methods:

- <code title="post /agents/{agent_id}/event-triggers">client.agents.eventTriggers.<a href="./src/resources/agents/event-triggers.ts">create</a>(agentId, { ...params }) -> EventTriggerCreateResponse</code>
- <code title="patch /agents/{agent_id}/event-triggers/{trigger_id}">client.agents.eventTriggers.<a href="./src/resources/agents/event-triggers.ts">update</a>(agentId, triggerId, { ...params }) -> EventTriggerUpdateResponse</code>
- <code title="get /agents/{agent_id}/event-triggers">client.agents.eventTriggers.<a href="./src/resources/agents/event-triggers.ts">list</a>(agentId) -> EventTriggerListResponse</code>
- <code title="delete /agents/{agent_id}/event-triggers/{trigger_id}">client.agents.eventTriggers.<a href="./src/resources/agents/event-triggers.ts">delete</a>(agentId, triggerId) -> void</code>

# Channels

Types:

- <code><a href="./src/resources/channels.ts">Channel</a></code>
- <code><a href="./src/resources/channels.ts">ChannelMember</a></code>
- <code><a href="./src/resources/channels.ts">ChannelMessage</a></code>
- <code><a href="./src/resources/channels.ts">ChannelThread</a></code>
- <code><a href="./src/resources/channels.ts">ChannelAddMembersResponse</a></code>

Methods:

- <code title="post /channels">client.channels.<a href="./src/resources/channels.ts">create</a>({ ...params }) -> Channel</code>
- <code title="get /channels/{channel_id}">client.channels.<a href="./src/resources/channels.ts">retrieve</a>(channelId) -> Channel</code>
- <code title="patch /channels/{channel_id}">client.channels.<a href="./src/resources/channels.ts">update</a>(channelId, { ...params }) -> Channel</code>
- <code title="get /channels">client.channels.<a href="./src/resources/channels.ts">list</a>({ ...params }) -> ChannelsCursorIDPage</code>
- <code title="post /channels/{channel_id}/members">client.channels.<a href="./src/resources/channels.ts">addMembers</a>(channelId, { ...params }) -> ChannelAddMembersResponse</code>
- <code title="post /channels/{channel_id}/messages/{message_id}/reactions">client.channels.<a href="./src/resources/channels.ts">addReaction</a>(channelId, messageId, { ...params }) -> ChannelMessage</code>
- <code title="post /channels/{channel_id}/messages">client.channels.<a href="./src/resources/channels.ts">createMessage</a>(channelId, { ...params }) -> ChannelMessage</code>
- <code title="post /channels/{channel_id}/messages/{message_id}/threads">client.channels.<a href="./src/resources/channels.ts">createThread</a>(channelId, messageId) -> ChannelThread</code>
- <code title="post /channels/{channel_id}/threads/{thread_id}/messages">client.channels.<a href="./src/resources/channels.ts">createThreadMessage</a>(channelId, threadId, { ...params }) -> ChannelMessage</code>
- <code title="get /channels/{channel_id}/members">client.channels.<a href="./src/resources/channels.ts">listMembers</a>(channelId, { ...params }) -> ChannelMembersCursorIDPage</code>
- <code title="get /channels/{channel_id}/messages">client.channels.<a href="./src/resources/channels.ts">listMessages</a>(channelId, { ...params }) -> ChannelMessagesCursorIDPage</code>
- <code title="get /channels/{channel_id}/threads/{thread_id}/messages">client.channels.<a href="./src/resources/channels.ts">listThreadMessages</a>(channelId, threadId, { ...params }) -> ChannelMessagesCursorIDPage</code>
- <code title="get /channels/{channel_id}/threads">client.channels.<a href="./src/resources/channels.ts">listThreads</a>(channelId, { ...params }) -> ChannelThreadsCursorIDPage</code>
- <code title="delete /channels/{channel_id}/members/{member_id}">client.channels.<a href="./src/resources/channels.ts">removeMember</a>(channelId, memberId) -> void</code>
- <code title="delete /channels/{channel_id}/messages/{message_id}/reactions/{reaction}">client.channels.<a href="./src/resources/channels.ts">removeReaction</a>(channelId, messageId, reaction) -> ChannelMessage</code>
- <code title="get /channels/{channel_id}/threads/{thread_id}">client.channels.<a href="./src/resources/channels.ts">retrieveThread</a>(channelId, threadId) -> ChannelThread</code>

# Identity

Types:

- <code><a href="./src/resources/identity.ts">DataSharingOptIn</a></code>
- <code><a href="./src/resources/identity.ts">Identity</a></code>
- <code><a href="./src/resources/identity.ts">IdentityProcore</a></code>
- <code><a href="./src/resources/identity.ts">IdentityTeamspace</a></code>
- <code><a href="./src/resources/identity.ts">UpdateDataSharingOptInRequest</a></code>

Methods:

- <code title="get /identity">client.identity.<a href="./src/resources/identity.ts">retrieve</a>() -> Identity</code>
- <code title="get /identity/data-sharing-opt-in">client.identity.<a href="./src/resources/identity.ts">retrieveDataSharingOptIn</a>() -> DataSharingOptIn</code>
- <code title="put /identity/data-sharing-opt-in">client.identity.<a href="./src/resources/identity.ts">updateDataSharingOptIn</a>({ ...params }) -> DataSharingOptIn</code>

# Procore

Types:

- <code><a href="./src/resources/procore.ts">ProcoreCompany</a></code>
- <code><a href="./src/resources/procore.ts">ProcoreCompanyList</a></code>
- <code><a href="./src/resources/procore.ts">ProcoreProject</a></code>
- <code><a href="./src/resources/procore.ts">ProcoreProjectConnection</a></code>
- <code><a href="./src/resources/procore.ts">ProcoreProjectList</a></code>

Methods:

- <code title="get /procore/companies">client.procore.<a href="./src/resources/procore.ts">listCompanies</a>({ ...params }) -> ProcoreCompanyList</code>
- <code title="get /procore/companies/{company_id}/projects">client.procore.<a href="./src/resources/procore.ts">listProjects</a>(companyId, { ...params }) -> ProcoreProjectList</code>
- <code title="get /procore/companies/{company_id}/projects/{project_id}/connection">client.procore.<a href="./src/resources/procore.ts">retrieveProjectConnection</a>(companyId, projectId) -> ProcoreProjectConnection</code>

# Pages

Types:

- <code><a href="./src/resources/pages.ts">Page</a></code>

Methods:

- <code title="post /pages">client.pages.<a href="./src/resources/pages.ts">create</a>({ ...params }) -> Page</code>
- <code title="get /pages/{page_id}">client.pages.<a href="./src/resources/pages.ts">retrieve</a>(pageId) -> Page</code>
- <code title="patch /pages/{page_id}">client.pages.<a href="./src/resources/pages.ts">update</a>(pageId, { ...params }) -> Page</code>
- <code title="get /pages">client.pages.<a href="./src/resources/pages.ts">list</a>({ ...params }) -> PagesCursorIDPage</code>
- <code title="delete /pages/{page_id}">client.pages.<a href="./src/resources/pages.ts">delete</a>(pageId) -> void</code>

# Tools

Types:

- <code><a href="./src/resources/tools.ts">Tool</a></code>
- <code><a href="./src/resources/tools.ts">ToolDef</a></code>
- <code><a href="./src/resources/tools.ts">ToolName</a></code>

Methods:

- <code title="get /tools/{tool_name}">client.tools.<a href="./src/resources/tools.ts">retrieve</a>(toolName) -> ToolDef</code>
- <code title="get /tools">client.tools.<a href="./src/resources/tools.ts">list</a>({ ...params }) -> ToolDefsCursorNamePage</code>

# Models

Types:

- <code><a href="./src/resources/models/models.ts">Model</a></code>
- <code><a href="./src/resources/models/models.ts">ModelListResponse</a></code>

Methods:

- <code title="get /models">client.models.<a href="./src/resources/models/models.ts">list</a>() -> ModelListResponse</code>

## Policy

Types:

- <code><a href="./src/resources/models/policy.ts">LlmPolicy</a></code>

Methods:

- <code title="get /models/policy">client.models.policy.<a href="./src/resources/models/policy.ts">retrieve</a>() -> LlmPolicy</code>

# Memory

## User

Types:

- <code><a href="./src/resources/memory/user.ts">UserMemory</a></code>
- <code><a href="./src/resources/memory/user.ts">UserCreateResponse</a></code>
- <code><a href="./src/resources/memory/user.ts">UserListResponse</a></code>

Methods:

- <code title="post /user-memories">client.memory.user.<a href="./src/resources/memory/user.ts">create</a>({ ...params }) -> UserCreateResponse</code>
- <code title="get /user-memories">client.memory.user.<a href="./src/resources/memory/user.ts">list</a>({ ...params }) -> UserListResponse</code>
- <code title="delete /user-memories/{user_memory_id}">client.memory.user.<a href="./src/resources/memory/user.ts">delete</a>(userMemoryId) -> void</code>

# IFrameEvents

Types:

- <code><a href="./src/resources/i-frame-events.ts">ConnectionPayload</a></code>
- <code><a href="./src/resources/i-frame-events.ts">ErrorPayload</a></code>
- <code><a href="./src/resources/i-frame-events.ts">IFrameEvent</a></code>
- <code><a href="./src/resources/i-frame-events.ts">IFrameEventType</a></code>
- <code><a href="./src/resources/i-frame-events.ts">KnowledgeCreatedPayload</a></code>
- <code><a href="./src/resources/i-frame-events.ts">ResizePayload</a></code>

# Organization

## Users

Types:

- <code><a href="./src/resources/organization/users.ts">OrganizationUser</a></code>

Methods:

- <code title="get /organization/users/{user_id}">client.organization.users.<a href="./src/resources/organization/users.ts">retrieve</a>(userId) -> OrganizationUser</code>
- <code title="patch /organization/users/{user_id}">client.organization.users.<a href="./src/resources/organization/users.ts">update</a>(userId, { ...params }) -> OrganizationUser</code>
- <code title="get /organization/users">client.organization.users.<a href="./src/resources/organization/users.ts">list</a>({ ...params }) -> OrganizationUsersCursorIDPage</code>

## Teamspaces

Types:

- <code><a href="./src/resources/organization/teamspaces/teamspaces.ts">Teamspace</a></code>

Methods:

- <code title="post /organization/teamspaces">client.organization.teamspaces.<a href="./src/resources/organization/teamspaces/teamspaces.ts">create</a>({ ...params }) -> Teamspace</code>
- <code title="get /organization/teamspaces/{teamspace_id}">client.organization.teamspaces.<a href="./src/resources/organization/teamspaces/teamspaces.ts">retrieve</a>(teamspaceId) -> Teamspace</code>
- <code title="get /organization/teamspaces">client.organization.teamspaces.<a href="./src/resources/organization/teamspaces/teamspaces.ts">list</a>({ ...params }) -> TeamspacesCursorIDPage</code>
- <code title="patch /organization/teamspaces/{teamspace_id}">client.organization.teamspaces.<a href="./src/resources/organization/teamspaces/teamspaces.ts">patch</a>(teamspaceId, { ...params }) -> Teamspace</code>

### Invites

Types:

- <code><a href="./src/resources/organization/teamspaces/invites.ts">TeamspaceInvite</a></code>

Methods:

- <code title="post /organization/teamspaces/{teamspace_id}/invites">client.organization.teamspaces.invites.<a href="./src/resources/organization/teamspaces/invites.ts">create</a>(teamspaceId, { ...params }) -> TeamspaceInvite</code>
- <code title="get /organization/teamspaces/{teamspace_id}/invites/{invite_id}">client.organization.teamspaces.invites.<a href="./src/resources/organization/teamspaces/invites.ts">retrieve</a>(teamspaceId, inviteId) -> TeamspaceInvite</code>
- <code title="get /organization/teamspaces/{teamspace_id}/invites">client.organization.teamspaces.invites.<a href="./src/resources/organization/teamspaces/invites.ts">list</a>(teamspaceId, { ...params }) -> TeamspaceInvitesCursorIDPage</code>
- <code title="delete /organization/teamspaces/{teamspace_id}/invites/{invite_id}">client.organization.teamspaces.invites.<a href="./src/resources/organization/teamspaces/invites.ts">delete</a>(teamspaceId, inviteId) -> void</code>

### Users

Types:

- <code><a href="./src/resources/organization/teamspaces/users.ts">TeamspaceUser</a></code>

Methods:

- <code title="get /organization/teamspaces/{teamspace_id}/users/{user_id}">client.organization.teamspaces.users.<a href="./src/resources/organization/teamspaces/users.ts">retrieve</a>(teamspaceId, userId) -> TeamspaceUser</code>
- <code title="patch /organization/teamspaces/{teamspace_id}/users/{user_id}">client.organization.teamspaces.users.<a href="./src/resources/organization/teamspaces/users.ts">update</a>(teamspaceId, userId, { ...params }) -> TeamspaceUser</code>
- <code title="get /organization/teamspaces/{teamspace_id}/users">client.organization.teamspaces.users.<a href="./src/resources/organization/teamspaces/users.ts">list</a>(teamspaceId, { ...params }) -> TeamspaceUsersCursorIDPage</code>
- <code title="delete /organization/teamspaces/{teamspace_id}/users/{user_id}">client.organization.teamspaces.users.<a href="./src/resources/organization/teamspaces/users.ts">delete</a>(teamspaceId, userId) -> void</code>

## McpServers

Types:

- <code><a href="./src/resources/organization/mcp-servers.ts">CreateMcpServerRequest</a></code>
- <code><a href="./src/resources/organization/mcp-servers.ts">HandleMcpOAuthCallbackRequest</a></code>
- <code><a href="./src/resources/organization/mcp-servers.ts">HandleMcpOAuthCallbackResponse</a></code>
- <code><a href="./src/resources/organization/mcp-servers.ts">ListMcpServersResponse</a></code>
- <code><a href="./src/resources/organization/mcp-servers.ts">McpServer</a></code>
- <code><a href="./src/resources/organization/mcp-servers.ts">StartMcpOAuthRequest</a></code>
- <code><a href="./src/resources/organization/mcp-servers.ts">StartMcpOAuthResponse</a></code>
- <code><a href="./src/resources/organization/mcp-servers.ts">UpdateMcpServerRequest</a></code>

Methods:

- <code title="post /organization/mcp-servers">client.organization.mcpServers.<a href="./src/resources/organization/mcp-servers.ts">create</a>({ ...params }) -> McpServer</code>
- <code title="get /organization/mcp-servers/{server_id}">client.organization.mcpServers.<a href="./src/resources/organization/mcp-servers.ts">retrieve</a>(serverId) -> McpServer</code>
- <code title="patch /organization/mcp-servers/{server_id}">client.organization.mcpServers.<a href="./src/resources/organization/mcp-servers.ts">update</a>(serverId, { ...params }) -> McpServer</code>
- <code title="get /organization/mcp-servers">client.organization.mcpServers.<a href="./src/resources/organization/mcp-servers.ts">list</a>() -> ListMcpServersResponse</code>
- <code title="delete /organization/mcp-servers/{server_id}">client.organization.mcpServers.<a href="./src/resources/organization/mcp-servers.ts">delete</a>(serverId) -> void</code>
- <code title="post /organization/mcp-servers/{server_id}/oauth-callback">client.organization.mcpServers.<a href="./src/resources/organization/mcp-servers.ts">handleOAuthCallback</a>(serverId, { ...params }) -> HandleMcpOAuthCallbackResponse</code>
- <code title="post /organization/mcp-servers/{server_id}/start-oauth">client.organization.mcpServers.<a href="./src/resources/organization/mcp-servers.ts">startOAuth</a>(serverId, { ...params }) -> StartMcpOAuthResponse</code>

## Credits

Types:

- <code><a href="./src/resources/organization/credits.ts">CreditsReport</a></code>

Methods:

- <code title="get /organization/credits">client.organization.credits.<a href="./src/resources/organization/credits.ts">get</a>() -> CreditsReport</code>

## Reports

### UserCreditsConsumption

Types:

- <code><a href="./src/resources/organization/reports/user-credits-consumption.ts">UserCreditConsumption</a></code>
- <code><a href="./src/resources/organization/reports/user-credits-consumption.ts">UserCreditConsumptionList</a></code>

Methods:

- <code title="get /organization/reports/user-credits-consumption">client.organization.reports.userCreditsConsumption.<a href="./src/resources/organization/reports/user-credits-consumption.ts">list</a>({ ...params }) -> UserCreditConsumptionList</code>

### ConsumptionBreakdown

Types:

- <code><a href="./src/resources/organization/reports/consumption-breakdown.ts">ConsumptionBreakdown</a></code>
- <code><a href="./src/resources/organization/reports/consumption-breakdown.ts">ConsumptionBreakdownList</a></code>

Methods:

- <code title="get /organization/reports/consumption-breakdown">client.organization.reports.consumptionBreakdown.<a href="./src/resources/organization/reports/consumption-breakdown.ts">list</a>({ ...params }) -> ConsumptionBreakdownList</code>

# Conversations

Types:

- <code><a href="./src/resources/conversations/conversations.ts">Conversation</a></code>
- <code><a href="./src/resources/conversations/conversations.ts">ConversationSortField</a></code>

Methods:

- <code title="post /conversations">client.conversations.<a href="./src/resources/conversations/conversations.ts">create</a>({ ...params }) -> Conversation</code>
- <code title="get /conversations/{conversation_id}">client.conversations.<a href="./src/resources/conversations/conversations.ts">retrieve</a>(conversationId) -> Conversation</code>
- <code title="patch /conversations/{conversation_id}">client.conversations.<a href="./src/resources/conversations/conversations.ts">update</a>(conversationId, { ...params }) -> Conversation</code>
- <code title="get /conversations">client.conversations.<a href="./src/resources/conversations/conversations.ts">list</a>({ ...params }) -> ConversationsCursorIDPage</code>
- <code title="delete /conversations/{conversation_id}">client.conversations.<a href="./src/resources/conversations/conversations.ts">delete</a>(conversationId) -> void</code>

## Messages

Types:

- <code><a href="./src/resources/conversations/messages.ts">Message</a></code>

Methods:

- <code title="get /conversations/{conversation_id}/messages/{message_id}">client.conversations.messages.<a href="./src/resources/conversations/messages.ts">retrieve</a>(conversationId, messageId) -> Message</code>
- <code title="get /conversations/{conversation_id}/messages">client.conversations.messages.<a href="./src/resources/conversations/messages.ts">list</a>(conversationId, { ...params }) -> MessagesCursorIDPage</code>
- <code title="post /conversations/{conversation_id}/messages/{message_id}">client.conversations.messages.<a href="./src/resources/conversations/messages.ts">submitFeedback</a>(conversationId, messageId, { ...params }) -> void</code>

# DataViews

Types:

- <code><a href="./src/resources/data-views/data-views.ts">DataView</a></code>
- <code><a href="./src/resources/data-views/data-views.ts">DataViewCreateResponse</a></code>
- <code><a href="./src/resources/data-views/data-views.ts">DataViewListResponse</a></code>

Methods:

- <code title="post /data-views">client.dataViews.<a href="./src/resources/data-views/data-views.ts">create</a>({ ...params }) -> DataViewCreateResponse</code>
- <code title="get /data-views">client.dataViews.<a href="./src/resources/data-views/data-views.ts">list</a>({ ...params }) -> DataViewListResponse</code>
- <code title="delete /data-views/{data_view_id}">client.dataViews.<a href="./src/resources/data-views/data-views.ts">delete</a>(dataViewId) -> void</code>

## ServiceAccounts

Types:

- <code><a href="./src/resources/data-views/service-accounts.ts">ServiceAccount</a></code>
- <code><a href="./src/resources/data-views/service-accounts.ts">ServiceAccountCredentials</a></code>
- <code><a href="./src/resources/data-views/service-accounts.ts">ServiceAccountListResponse</a></code>

Methods:

- <code title="post /data-views/service-accounts">client.dataViews.serviceAccounts.<a href="./src/resources/data-views/service-accounts.ts">create</a>({ ...params }) -> ServiceAccount</code>
- <code title="get /data-views/service-accounts">client.dataViews.serviceAccounts.<a href="./src/resources/data-views/service-accounts.ts">list</a>({ ...params }) -> ServiceAccountListResponse</code>
- <code title="delete /data-views/service-accounts/{service_account_id}">client.dataViews.serviceAccounts.<a href="./src/resources/data-views/service-accounts.ts">delete</a>(serviceAccountId) -> void</code>
- <code title="get /data-views/service-accounts/{service_account_id}/credentials">client.dataViews.serviceAccounts.<a href="./src/resources/data-views/service-accounts.ts">credentials</a>(serviceAccountId) -> ServiceAccountCredentials</code>

# Beta

## Converse

Types:

- <code><a href="./src/resources/beta/converse.ts">BetaConverseRequest</a></code>

Methods:

- <code title="post /beta/converse">client.beta.converse.<a href="./src/resources/beta/converse.ts">converse</a>({ ...params }) -> ConverseResponse</code>

## Rewrite

Types:

- <code><a href="./src/resources/beta/rewrite.ts">RewriteRequest</a></code>
- <code><a href="./src/resources/beta/rewrite.ts">RewriteResponse</a></code>

Methods:

- <code title="post /beta/rewrite">client.beta.rewrite.<a href="./src/resources/beta/rewrite.ts">rewriteText</a>({ ...params }) -> RewriteResponse</code>

# Voice

Types:

- <code><a href="./src/resources/voice/voice.ts">VoiceSessionRequest</a></code>
- <code><a href="./src/resources/voice/voice.ts">VoiceSessionResponse</a></code>
- <code><a href="./src/resources/voice/voice.ts">VoiceWebsocketMessage</a></code>

Methods:

- <code title="post /voice">client.voice.<a href="./src/resources/voice/voice.ts">startSession</a>({ ...params }) -> VoiceSessionResponse</code>

## OrchestratorTasks

Types:

- <code><a href="./src/resources/voice/orchestrator-tasks.ts">VoiceOrchestratorTask</a></code>
- <code><a href="./src/resources/voice/orchestrator-tasks.ts">VoiceOrchestratorTaskList</a></code>

Methods:

- <code title="get /voice-orchestrator/tasks/{task_id}">client.voice.orchestratorTasks.<a href="./src/resources/voice/orchestrator-tasks.ts">retrieve</a>(taskId) -> VoiceOrchestratorTask</code>
- <code title="get /voice-orchestrator/tasks">client.voice.orchestratorTasks.<a href="./src/resources/voice/orchestrator-tasks.ts">list</a>({ ...params }) -> VoiceOrchestratorTaskList</code>
- <code title="patch /voice-orchestrator/tasks/{task_id}/acknowledge">client.voice.orchestratorTasks.<a href="./src/resources/voice/orchestrator-tasks.ts">acknowledge</a>(taskId) -> VoiceOrchestratorTask</code>
- <code title="patch /voice-orchestrator/tasks/{task_id}/cancel">client.voice.orchestratorTasks.<a href="./src/resources/voice/orchestrator-tasks.ts">cancel</a>(taskId) -> VoiceOrchestratorTask</code>
