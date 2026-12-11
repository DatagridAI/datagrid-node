// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../resource';
import { isRequestOptions } from '../../core';
import * as Core from '../../core';
import * as ToolsAPI from '../tools';
import * as AutomationsAPI from './automations';
import {
  Automation,
  AutomationCreateParams,
  AutomationListParams,
  AutomationUpdateParams,
  Automations,
  AutomationsCursorIDPage,
} from './automations';
import * as EventTriggersAPI from './event-triggers';
import {
  AgentEventTrigger,
  EventTriggerCreateParams,
  EventTriggerCreateResponse,
  EventTriggerListResponse,
  EventTriggerUpdateParams,
  EventTriggerUpdateResponse,
  EventTriggers,
} from './event-triggers';
import { CursorIDPage, type CursorIDPageParams } from '../../pagination';

export class Agents extends APIResource {
  automations: AutomationsAPI.Automations = new AutomationsAPI.Automations(this._client);
  eventTriggers: EventTriggersAPI.EventTriggers = new EventTriggersAPI.EventTriggers(this._client);

  /**
   * Create a new agent
   *
   * @example
   * ```ts
   * const agent = await client.agents.create();
   * ```
   */
  create(body: AgentCreateParams, options?: Core.RequestOptions): Core.APIPromise<Agent> {
    return this._client.post('/agents', { body, ...options });
  }

  /**
   * Get one agent, including its `corpus` and `knowledge_ids`. List still returns
   * those fields, marked deprecated.
   *
   * @example
   * ```ts
   * const agent = await client.agents.retrieve('agent_id');
   * ```
   */
  retrieve(agentId: string, options?: Core.RequestOptions): Core.APIPromise<Agent> {
    return this._client.get(`/agents/${agentId}`, options);
  }

  /**
   * Update an agent configuration
   *
   * @example
   * ```ts
   * const agent = await client.agents.update('agent_id');
   * ```
   */
  update(agentId: string, body: AgentUpdateParams, options?: Core.RequestOptions): Core.APIPromise<Agent> {
    return this._client.patch(`/agents/${agentId}`, { body, ...options });
  }

  /**
   * List agents for the authenticated organization. `corpus` and `knowledge_ids` are
   * deprecated on this endpoint and still returned from the agent's stored
   * selectors. Null means all knowledge. They do not expand tenant datasets and
   * tables. Retrieve an agent to read knowledge scope after they are removed from
   * list.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const agentListItem of client.agents.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query?: AgentListParams,
    options?: Core.RequestOptions,
  ): Core.PagePromise<AgentListItemsCursorIDPage, AgentListItem>;
  list(options?: Core.RequestOptions): Core.PagePromise<AgentListItemsCursorIDPage, AgentListItem>;
  list(
    query: AgentListParams | Core.RequestOptions = {},
    options?: Core.RequestOptions,
  ): Core.PagePromise<AgentListItemsCursorIDPage, AgentListItem> {
    if (isRequestOptions(query)) {
      return this.list({}, query);
    }
    return this._client.getAPIList('/agents', AgentListItemsCursorIDPage, { query, ...options });
  }

  /**
   * Delete an agent
   *
   * @example
   * ```ts
   * await client.agents.delete('agent_id');
   * ```
   */
  delete(agentId: string, options?: Core.RequestOptions): Core.APIPromise<void> {
    return this._client.delete(`/agents/${agentId}`, {
      ...options,
      headers: { Accept: '*/*', ...options?.headers },
    });
  }

  /**
   * Redeem a `claim_token` from a prior `POST /agents/generate` call to retrieve the
   * generated agent template. The token is consumed (single-use). Use the returned
   * template to pre-populate the agent creation dialog.
   *
   * @example
   * ```ts
   * const response = await client.agents.claim({
   *   claim_token: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * });
   * ```
   */
  claim(body: AgentClaimParams, options?: Core.RequestOptions): Core.APIPromise<AgentClaimResponse> {
    return this._client.post('/agents/claim', { body, ...options });
  }

  /**
   * Generate an AI agent configuration from a natural language description. Uses the
   * same LLM-powered generation as the in-product agent builder. This is a public
   * endpoint that does not require authentication. Rate limited to 5 requests per
   * day per IP address. The response includes a `claim_token` that can be redeemed
   * via `POST /agents/claim` after signing up to persist the agent.
   *
   * @example
   * ```ts
   * const response = await client.agents.generate({
   *   prompt: 'prompt',
   * });
   * ```
   */
  generate(body: AgentGenerateParams, options?: Core.RequestOptions): Core.APIPromise<AgentGenerateResponse> {
    return this._client.post('/agents/generate', { body, ...options });
  }
}

export class AgentListItemsCursorIDPage extends CursorIDPage<AgentListItem> {}

export interface Agent {
  /**
   * Unique identifier for the agent
   */
  id: string;

  /**
   * The agent model determines the processing mode for Converse requests. The
   * Datagrid web app exposes **Ask**, **Extended**, and **Execute** as Converse
   * **`chat_mode`** (`llm_router`, `light_agent`, `full_agent`). The values below
   * set **`config.agent_model`** (model tier and tool limits)—use both fields when
   * mirroring in-app behavior.
   *
   * When a `POST /v1/converse` request omits `config.agent_model`, an **Execute**
   * turn runs the agent's own agent model. An agent that has none, including the
   * default agent used when the request sends no `agent_id`, runs `magpie-3.0`. Set
   * `config.agent_model` to `magpie-2.5` to keep a request on Magpie 2.5, unless
   * Magpie 3.0 is enabled for the calling user in the Datagrid web app: such a
   * request still runs Magpie 3.0.
   *
   * **Execute** (full tool use, planning, and multi-step reasoning; aligns with
   * **Execute** in the web app / `full_agent`):
   *
   * - `magpie-2.5` — Full-agent model — faster, more adaptable, and built to handle
   *   a broader range of real-world tasks.
   *
   * **Retired** (still accepted; the turn runs on Magpie 3.0, and the response shape
   * is unchanged):
   *
   * - `magpie-2.0`, `magpie-1.1` — Former full-agent models.
   * - `magpie-1.1-flash` — Former Extended model. Requests that specify any tool
   *   other than `semantic_search` are still rejected with a 400 error.
   *
   * Agents saved with a retired agent model also run on Magpie 3.0. Magpie 3.0 does
   * not use `planning_prompt`.
   *
   * **Direct LLM** (no tool execution; **`agent_model` only**—**Ask** in the web app
   * is `chat_mode: llm_router`, not `magpie-1.1-flash`):
   *
   * - `llm-only` — Runs a direct LLM conversation with no planning or tool calls. A
   *   400 error will be returned if tools are specified.
   *
   * **Magpie 3.0**:
   *
   * - `magpie-3.0` — Available on the public Converse API. In-app rollout flags do
   *   not apply to this request. Configure it with `instructions` and `effort`. When
   *   set, `instructions` replaces `system_prompt` and `custom_prompt`; it does not
   *   use `planning_prompt`. An agent created without `agent_model` copies its
   *   `system_prompt` and `custom_prompt` into `instructions`, so later changes to
   *   those prompts have no effect.
   *
   * Can also accept any custom string value for future model versions.
   */
  agent_model:
    | 'magpie-1.1'
    | 'magpie-1.1-flash'
    | 'magpie-2.0'
    | 'magpie-2.5'
    | 'magpie-2.5-flash'
    | 'magpie-3.0'
    | 'llm-only'
    | (string & {});

  /**
   * Array of corpus items the agent should use during the converse. When omitted,
   * all knowledge is used.
   */
  corpus: Array<Agent.CorpusKnowledgeItem | Agent.CorpusPageItem> | null;

  /**
   * The ISO string for when the agent was created
   */
  created_at: string;

  /**
   * Magpie 2.5 field. Use custom prompt to instruct the style and formatting of the
   * agent's response. On Magpie 3.0, use `instructions`, which replace this prompt
   * when set. Sent in converse `config`, it runs alongside the saved `instructions`
   * for that turn.
   */
  custom_prompt: string | null;

  /**
   * The description of the agent
   */
  description: string | null;

  /**
   * Magpie 3.0 effort: how much model capability the agent spends on each turn.
   * `Low` is the fastest and cheapest, `High` the most capable. Datagrid picks the
   * model for the effort from the models available to the teamspace. Magpie 2.5
   * ignores it.
   *
   * `config.llm_model` on a `POST /v1/converse` request overrides effort: that turn
   * runs the requested model. An agent's saved `llm_model` runs only while the agent
   * has no effort. A Magpie 3.0 agent created without `agent_model` starts at
   * `Medium`. On create and update, omit the field to keep the current value, or
   * send `null` to clear it; a value with no available model for the teamspace is
   * rejected with a 400 error. On `POST /v1/converse`, `config.effort` applies to
   * that turn only, and only when the agent is saved on Magpie 3.0.
   */
  effort: 'Low' | 'Medium' | 'High' | null;

  /**
   * The emoji of the agent
   */
  emoji: string | null;

  /**
   * Magpie 3.0 instructions: everything the agent should know about its role, how to
   * work, and how to format its answers, in one field. On Magpie 3.0 they replace
   * `system_prompt`, `custom_prompt` and `planning_prompt`. Magpie 2.5 ignores them.
   *
   * The limit is 65,535 bytes of UTF-8. On create and update, omit the field to keep
   * the current value, or send `null` to clear it. On `POST /v1/converse`,
   * `config.instructions` applies to that turn only.
   */
  instructions: string | null;

  /**
   * @deprecated Deprecated, use corpus instead. Array of Knowledge IDs the agent
   * should use during the converse. When omitted, all knowledge is used.
   */
  knowledge_ids: Array<string> | null;

  /**
   * The LLM used to generate responses. Any id returned by `GET /v1/models` with
   * `type: llm` is accepted; the enum lists the ids known when this spec was
   * generated. Deprecated Gemini 2.x Flash ids are accepted for backward
   * compatibility and automatically run as gemini-3.1-flash-lite.
   */
  llm_model:
    | 'gemini-2.0-flash'
    | 'gemini-2.5-flash'
    | 'gemini-2.5-flash-lite'
    | 'gemini-2.5-pro'
    | 'gemini-3-flash-preview'
    | 'gemini-3-pro-preview'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3.1-pro-preview'
    | 'gemini-3.5-flash'
    | 'gemini-3.5-flash-lite'
    | 'gemini-3.6-flash'
    | 'gemini-3.7-flash'
    | 'gemini-3.8-flash'
    | 'gemini-live-2.5-flash-native-audio'
    | 'gemini-1.5-flash-001'
    | 'gemini-1.5-flash-002'
    | 'gemini-2.0-flash-001'
    | 'gemini-2.5-flash-preview-04-17'
    | 'gemini-1.5-pro-001'
    | 'gemini-1.5-pro-002'
    | 'gemini-2.5-pro-preview-05-06'
    | 'claude-haiku-4-5@20251001'
    | 'claude-sonnet-4-6@default'
    | 'claude-opus-4-6@default'
    | 'claude-opus-4-7'
    | 'claude-opus-4-8'
    | 'claude-sonnet-5'
    | 'claude-opus-5'
    | 'claude-opus-5-5'
    | 'claude-fable-5-1'
    | 'claude-sonnet-5-5'
    | 'anthropic.claude-haiku-4-5-20251001-v1:0'
    | 'anthropic.claude-sonnet-4-5-20250929-v1:0'
    | 'anthropic.claude-sonnet-4-6'
    | 'anthropic.claude-opus-4-5-20251101-v1:0'
    | 'anthropic.claude-opus-4-6-v1'
    | 'anthropic.claude-opus-4-7'
    | 'anthropic.claude-opus-4-8'
    | 'anthropic.claude-sonnet-5'
    | 'anthropic.claude-opus-5'
    | 'anthropic.claude-opus-5-5'
    | 'anthropic.claude-fable-5-1'
    | 'anthropic.claude-sonnet-5-5'
    | 'gpt-4o-mini'
    | 'gpt-4o'
    | 'gpt-4.1-mini'
    | 'gpt-4.1'
    | 'gpt-5-mini'
    | 'gpt-5'
    | 'gpt-5.1'
    | 'chatgpt-4o-latest'
    | 'gpt-4-turbo'
    | 'gpt-4'
    | 'openai.gpt-5.5'
    | 'openai.gpt-5.6-luna'
    | 'openai.gpt-5.6-sol'
    | 'openai.gpt-5.6-terra'
    | 'openai.gpt-6-luna'
    | 'openai.gpt-6-sol'
    | 'openai.gpt-6-astra'
    | 'openai.gpt-6.1-sol'
    | 'amazon.nova-2-lite-v1:0'
    | (string & {});

  /**
   * Registered MCP servers enabled for this agent.
   */
  mcp_servers: Array<Agent.McpServer>;

  /**
   * The name of the agent
   */
  name: string;

  /**
   * The object type, always 'agent'
   */
  object: 'agent';

  /**
   * Magpie 2.5 only. Define the planning strategy your AI Agent should use when
   * breaking down tasks and solving problems. Magpie 3.0 does not use it; put
   * planning guidance in `instructions`.
   */
  planning_prompt: string | null;

  /**
   * Magpie 2.5 field. Directs your AI Agent's operational behavior. On Magpie 3.0,
   * use `instructions`, which replace this prompt when set. Sent in converse
   * `config`, it replaces the saved `instructions` for that turn.
   */
  system_prompt: string | null;

  /**
   * Tools that this agent can use.
   */
  tools: Array<ToolsAPI.Tool>;

  managed_by_app?: Agent.ManagedByApp | null;
}

export namespace Agent {
  export interface CorpusKnowledgeItem {
    /**
     * The ID of the knowledge to include in the corpus.
     */
    knowledge_id: string;

    /**
     * The type of the corpus item. Always 'knowledge' for knowledge items.
     */
    type: 'knowledge';
  }

  export interface CorpusPageItem {
    /**
     * The ID of the page to include in the corpus.
     */
    page_id: string;

    /**
     * The type of the corpus item. Always 'page' for page items.
     */
    type: 'page';
  }

  export interface McpServer {
    base_url: string;

    credential_id: string | null;

    name: string;

    object: 'agent_mcp_server';

    server_id: string;

    status: string;

    last_synced_at?: string;

    tool_count?: number;
  }

  export interface ManagedByApp {
    /**
     * The name of the app that manages the agent
     */
    app_name?: string;

    /**
     * The UUID of the app that manages the agent
     */
    app_uuid?: string;
  }
}

/**
 * An agent as returned by List agents. `corpus` and `knowledge_ids` are deprecated
 * on this endpoint and still returned. Null means all knowledge. Retrieve the
 * agent to read knowledge scope after they are removed from list.
 */
export interface AgentListItem {
  /**
   * Unique identifier for the agent
   */
  id: string;

  /**
   * The agent model determines the processing mode for Converse requests. The
   * Datagrid web app exposes **Ask**, **Extended**, and **Execute** as Converse
   * **`chat_mode`** (`llm_router`, `light_agent`, `full_agent`). The values below
   * set **`config.agent_model`** (model tier and tool limits)—use both fields when
   * mirroring in-app behavior.
   *
   * When a `POST /v1/converse` request omits `config.agent_model`, an **Execute**
   * turn runs the agent's own agent model. An agent that has none, including the
   * default agent used when the request sends no `agent_id`, runs `magpie-3.0`. Set
   * `config.agent_model` to `magpie-2.5` to keep a request on Magpie 2.5, unless
   * Magpie 3.0 is enabled for the calling user in the Datagrid web app: such a
   * request still runs Magpie 3.0.
   *
   * **Execute** (full tool use, planning, and multi-step reasoning; aligns with
   * **Execute** in the web app / `full_agent`):
   *
   * - `magpie-2.5` — Full-agent model — faster, more adaptable, and built to handle
   *   a broader range of real-world tasks.
   *
   * **Retired** (still accepted; the turn runs on Magpie 3.0, and the response shape
   * is unchanged):
   *
   * - `magpie-2.0`, `magpie-1.1` — Former full-agent models.
   * - `magpie-1.1-flash` — Former Extended model. Requests that specify any tool
   *   other than `semantic_search` are still rejected with a 400 error.
   *
   * Agents saved with a retired agent model also run on Magpie 3.0. Magpie 3.0 does
   * not use `planning_prompt`.
   *
   * **Direct LLM** (no tool execution; **`agent_model` only**—**Ask** in the web app
   * is `chat_mode: llm_router`, not `magpie-1.1-flash`):
   *
   * - `llm-only` — Runs a direct LLM conversation with no planning or tool calls. A
   *   400 error will be returned if tools are specified.
   *
   * **Magpie 3.0**:
   *
   * - `magpie-3.0` — Available on the public Converse API. In-app rollout flags do
   *   not apply to this request. Configure it with `instructions` and `effort`. When
   *   set, `instructions` replaces `system_prompt` and `custom_prompt`; it does not
   *   use `planning_prompt`. An agent created without `agent_model` copies its
   *   `system_prompt` and `custom_prompt` into `instructions`, so later changes to
   *   those prompts have no effect.
   *
   * Can also accept any custom string value for future model versions.
   */
  agent_model:
    | 'magpie-1.1'
    | 'magpie-1.1-flash'
    | 'magpie-2.0'
    | 'magpie-2.5'
    | 'magpie-2.5-flash'
    | 'magpie-3.0'
    | 'llm-only'
    | (string & {})
    | null;

  /**
   * @deprecated Deprecated on list. Still returned from the agent's stored
   * selectors, without expanding tenant knowledge. Null means all knowledge.
   * Retrieve the agent to read knowledge scope after this field is removed from
   * list.
   */
  corpus: Array<AgentListItem.CorpusKnowledgeItem | AgentListItem.CorpusPageItem> | null;

  /**
   * The ISO string for when the agent was created
   */
  created_at: string;

  /**
   * Magpie 2.5 field. Use custom prompt to instruct the style and formatting of the
   * agent's response. On Magpie 3.0, use `instructions`, which replace this prompt
   * when set.
   */
  custom_prompt: string | null;

  /**
   * The description of the agent
   */
  description: string | null;

  /**
   * Magpie 3.0 effort: how much model capability the agent spends on each turn.
   * `Low` is the fastest and cheapest, `High` the most capable. Datagrid picks the
   * model for the effort from the models available to the teamspace. Magpie 2.5
   * ignores it.
   *
   * `config.llm_model` on a `POST /v1/converse` request overrides effort: that turn
   * runs the requested model. An agent's saved `llm_model` runs only while the agent
   * has no effort. A Magpie 3.0 agent created without `agent_model` starts at
   * `Medium`. On create and update, omit the field to keep the current value, or
   * send `null` to clear it; a value with no available model for the teamspace is
   * rejected with a 400 error. On `POST /v1/converse`, `config.effort` applies to
   * that turn only, and only when the agent is saved on Magpie 3.0.
   */
  effort: 'Low' | 'Medium' | 'High' | null;

  /**
   * The emoji of the agent
   */
  emoji: string | null;

  /**
   * Magpie 3.0 instructions: everything the agent should know about its role, how to
   * work, and how to format its answers, in one field. On Magpie 3.0 they replace
   * `system_prompt`, `custom_prompt` and `planning_prompt`. Magpie 2.5 ignores them.
   *
   * The limit is 65,535 bytes of UTF-8. On create and update, omit the field to keep
   * the current value, or send `null` to clear it. On `POST /v1/converse`,
   * `config.instructions` applies to that turn only.
   */
  instructions: string | null;

  /**
   * @deprecated Deprecated on list, and deprecated in favor of `corpus`. Still
   * returned. Null means all knowledge.
   */
  knowledge_ids: Array<string> | null;

  /**
   * The LLM used to generate responses. Any id returned by `GET /v1/models` with
   * `type: llm` is accepted; the enum lists the ids known when this spec was
   * generated. Deprecated Gemini 2.x Flash ids are accepted for backward
   * compatibility and automatically run as gemini-3.1-flash-lite.
   */
  llm_model:
    | 'gemini-2.0-flash'
    | 'gemini-2.5-flash'
    | 'gemini-2.5-flash-lite'
    | 'gemini-2.5-pro'
    | 'gemini-3-flash-preview'
    | 'gemini-3-pro-preview'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3.1-pro-preview'
    | 'gemini-3.5-flash'
    | 'gemini-3.5-flash-lite'
    | 'gemini-3.6-flash'
    | 'gemini-3.7-flash'
    | 'gemini-3.8-flash'
    | 'gemini-live-2.5-flash-native-audio'
    | 'gemini-1.5-flash-001'
    | 'gemini-1.5-flash-002'
    | 'gemini-2.0-flash-001'
    | 'gemini-2.5-flash-preview-04-17'
    | 'gemini-1.5-pro-001'
    | 'gemini-1.5-pro-002'
    | 'gemini-2.5-pro-preview-05-06'
    | 'claude-haiku-4-5@20251001'
    | 'claude-sonnet-4-6@default'
    | 'claude-opus-4-6@default'
    | 'claude-opus-4-7'
    | 'claude-opus-4-8'
    | 'claude-sonnet-5'
    | 'claude-opus-5'
    | 'claude-opus-5-5'
    | 'claude-fable-5-1'
    | 'claude-sonnet-5-5'
    | 'anthropic.claude-haiku-4-5-20251001-v1:0'
    | 'anthropic.claude-sonnet-4-5-20250929-v1:0'
    | 'anthropic.claude-sonnet-4-6'
    | 'anthropic.claude-opus-4-5-20251101-v1:0'
    | 'anthropic.claude-opus-4-6-v1'
    | 'anthropic.claude-opus-4-7'
    | 'anthropic.claude-opus-4-8'
    | 'anthropic.claude-sonnet-5'
    | 'anthropic.claude-opus-5'
    | 'anthropic.claude-opus-5-5'
    | 'anthropic.claude-fable-5-1'
    | 'anthropic.claude-sonnet-5-5'
    | 'gpt-4o-mini'
    | 'gpt-4o'
    | 'gpt-4.1-mini'
    | 'gpt-4.1'
    | 'gpt-5-mini'
    | 'gpt-5'
    | 'gpt-5.1'
    | 'chatgpt-4o-latest'
    | 'gpt-4-turbo'
    | 'gpt-4'
    | 'openai.gpt-5.5'
    | 'openai.gpt-5.6-luna'
    | 'openai.gpt-5.6-sol'
    | 'openai.gpt-5.6-terra'
    | 'openai.gpt-6-luna'
    | 'openai.gpt-6-sol'
    | 'openai.gpt-6-astra'
    | 'openai.gpt-6.1-sol'
    | 'amazon.nova-2-lite-v1:0'
    | (string & {});

  /**
   * Registered MCP servers enabled for this agent.
   */
  mcp_servers: Array<AgentListItem.McpServer>;

  /**
   * The name of the agent
   */
  name: string;

  /**
   * The object type, always 'agent'
   */
  object: 'agent';

  /**
   * Magpie 2.5 only. Define the planning strategy your AI Agent should use when
   * breaking down tasks and solving problems. Magpie 3.0 does not use it; put
   * planning guidance in `instructions`.
   */
  planning_prompt: string | null;

  /**
   * Magpie 2.5 field. Directs your AI Agent's operational behavior. On Magpie 3.0,
   * use `instructions`, which replace this prompt when set.
   */
  system_prompt: string | null;

  /**
   * Tools that this agent can use.
   */
  tools: Array<ToolsAPI.Tool>;

  managed_by_app?: AgentListItem.ManagedByApp | null;
}

export namespace AgentListItem {
  export interface CorpusKnowledgeItem {
    /**
     * The ID of the knowledge to include in the corpus.
     */
    knowledge_id: string;

    /**
     * The type of the corpus item. Always 'knowledge' for knowledge items.
     */
    type: 'knowledge';
  }

  export interface CorpusPageItem {
    /**
     * The ID of the page to include in the corpus.
     */
    page_id: string;

    /**
     * The type of the corpus item. Always 'page' for page items.
     */
    type: 'page';
  }

  export interface McpServer {
    base_url: string;

    credential_id: string | null;

    name: string;

    object: 'agent_mcp_server';

    server_id: string;

    status: string;

    last_synced_at?: string;

    tool_count?: number;
  }

  export interface ManagedByApp {
    /**
     * The name of the app that manages the agent
     */
    app_name?: string;

    /**
     * The UUID of the app that manages the agent
     */
    app_uuid?: string;
  }
}

export interface AgentClaimResponse {
  id: string;

  category: string;

  connectors: Array<unknown>;

  description: string;

  emoji: string;

  prompt_examples: Array<string>;

  title: string;

  config?: AgentClaimResponse.Config | null;

  is_curated_template?: boolean | null;
}

export namespace AgentClaimResponse {
  export interface Config {
    custom_prompt?: string | null;

    prompt?: string | null;

    tools?: Array<Config.Tool>;
  }

  export namespace Config {
    export interface Tool {
      tool?: string;
    }
  }
}

export interface AgentGenerateResponse {
  id: string;

  /**
   * One-time token to create this agent in your account after signing up. Pass to
   * `POST /agents/claim`. Expires after 7 days.
   */
  claim_token: string;

  config: AgentGenerateResponse.Config;

  description: string;

  emoji: string;

  prompt_examples: Array<string>;

  title: string;

  category?: string;

  connectors?: Array<unknown>;
}

export namespace AgentGenerateResponse {
  export interface Config {
    /**
     * Custom instructions (tone, style)
     */
    custom_prompt?: string | null;

    /**
     * System instructions for the agent
     */
    prompt?: string | null;

    tools?: Array<Config.Tool>;
  }

  export namespace Config {
    export interface Tool {
      tool?: string;
    }
  }
}

export interface AgentCreateParams {
  /**
   * The agent model determines the processing mode for Converse requests. The
   * Datagrid web app exposes **Ask**, **Extended**, and **Execute** as Converse
   * **`chat_mode`** (`llm_router`, `light_agent`, `full_agent`). The values below
   * set **`config.agent_model`** (model tier and tool limits)—use both fields when
   * mirroring in-app behavior.
   *
   * When a `POST /v1/converse` request omits `config.agent_model`, an **Execute**
   * turn runs the agent's own agent model. An agent that has none, including the
   * default agent used when the request sends no `agent_id`, runs `magpie-3.0`. Set
   * `config.agent_model` to `magpie-2.5` to keep a request on Magpie 2.5, unless
   * Magpie 3.0 is enabled for the calling user in the Datagrid web app: such a
   * request still runs Magpie 3.0.
   *
   * **Execute** (full tool use, planning, and multi-step reasoning; aligns with
   * **Execute** in the web app / `full_agent`):
   *
   * - `magpie-2.5` — Full-agent model — faster, more adaptable, and built to handle
   *   a broader range of real-world tasks.
   *
   * **Retired** (still accepted; the turn runs on Magpie 3.0, and the response shape
   * is unchanged):
   *
   * - `magpie-2.0`, `magpie-1.1` — Former full-agent models.
   * - `magpie-1.1-flash` — Former Extended model. Requests that specify any tool
   *   other than `semantic_search` are still rejected with a 400 error.
   *
   * Agents saved with a retired agent model also run on Magpie 3.0. Magpie 3.0 does
   * not use `planning_prompt`.
   *
   * **Direct LLM** (no tool execution; **`agent_model` only**—**Ask** in the web app
   * is `chat_mode: llm_router`, not `magpie-1.1-flash`):
   *
   * - `llm-only` — Runs a direct LLM conversation with no planning or tool calls. A
   *   400 error will be returned if tools are specified.
   *
   * **Magpie 3.0**:
   *
   * - `magpie-3.0` — Available on the public Converse API. In-app rollout flags do
   *   not apply to this request. Configure it with `instructions` and `effort`. When
   *   set, `instructions` replaces `system_prompt` and `custom_prompt`; it does not
   *   use `planning_prompt`. An agent created without `agent_model` copies its
   *   `system_prompt` and `custom_prompt` into `instructions`, so later changes to
   *   those prompts have no effect.
   *
   * Can also accept any custom string value for future model versions.
   */
  agent_model?:
    | 'magpie-1.1'
    | 'magpie-1.1-flash'
    | 'magpie-2.0'
    | 'magpie-2.5'
    | 'magpie-2.5-flash'
    | 'magpie-3.0'
    | 'llm-only'
    | (string & {})
    | null;

  /**
   * Array of corpus items the agent should use during the converse. When omitted,
   * all knowledge is used.
   */
  corpus?: Array<AgentCreateParams.CorpusKnowledgeItem | AgentCreateParams.CorpusPageItem> | null;

  /**
   * Magpie 2.5 field. Use custom prompt to instruct the style and formatting of the
   * agent's response. On Magpie 3.0, use `instructions`, which replace this prompt
   * when set. Sent in converse `config`, it runs alongside the saved `instructions`
   * for that turn.
   */
  custom_prompt?: string | null;

  /**
   * The description of the agent
   */
  description?: string | null;

  /**
   * Array of the agent tools to disable. Disabling is performed after the
   * 'agent_tools' rules are applied. For example, agent_tools: null and
   * disabled_tools: [data_analysis] will enable everything but the data_analysis
   * tool. If nothing or [] is provided, nothing is disabled and therefore only the
   * agent_tools setting is relevant.
   */
  disabled_tools?: Array<ToolsAPI.ToolName | ToolsAPI.Tool> | null;

  /**
   * Magpie 3.0 effort: how much model capability the agent spends on each turn.
   * `Low` is the fastest and cheapest, `High` the most capable. Datagrid picks the
   * model for the effort from the models available to the teamspace. Magpie 2.5
   * ignores it.
   *
   * `config.llm_model` on a `POST /v1/converse` request overrides effort: that turn
   * runs the requested model. An agent's saved `llm_model` runs only while the agent
   * has no effort. A Magpie 3.0 agent created without `agent_model` starts at
   * `Medium`. On create and update, omit the field to keep the current value, or
   * send `null` to clear it; a value with no available model for the teamspace is
   * rejected with a 400 error. On `POST /v1/converse`, `config.effort` applies to
   * that turn only, and only when the agent is saved on Magpie 3.0.
   */
  effort?: 'Low' | 'Medium' | 'High' | null;

  /**
   * Magpie 3.0 instructions: everything the agent should know about its role, how to
   * work, and how to format its answers, in one field. On Magpie 3.0 they replace
   * `system_prompt`, `custom_prompt` and `planning_prompt`. Magpie 2.5 ignores them.
   *
   * The limit is 65,535 bytes of UTF-8. On create and update, omit the field to keep
   * the current value, or send `null` to clear it. On `POST /v1/converse`,
   * `config.instructions` applies to that turn only.
   */
  instructions?: string | null;

  /**
   * @deprecated Deprecated, use corpus instead. Array of Knowledge IDs the agent
   * should use during the converse. When omitted, all knowledge is used.
   */
  knowledge_ids?: Array<string> | null;

  /**
   * The LLM used to generate responses. Any id returned by `GET /v1/models` with
   * `type: llm` is accepted; the enum lists the ids known when this spec was
   * generated. Deprecated Gemini 2.x Flash ids are accepted for backward
   * compatibility and automatically run as gemini-3.1-flash-lite.
   */
  llm_model?:
    | 'gemini-2.0-flash'
    | 'gemini-2.5-flash'
    | 'gemini-2.5-flash-lite'
    | 'gemini-2.5-pro'
    | 'gemini-3-flash-preview'
    | 'gemini-3-pro-preview'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3.1-pro-preview'
    | 'gemini-3.5-flash'
    | 'gemini-3.5-flash-lite'
    | 'gemini-3.6-flash'
    | 'gemini-3.7-flash'
    | 'gemini-3.8-flash'
    | 'gemini-live-2.5-flash-native-audio'
    | 'gemini-1.5-flash-001'
    | 'gemini-1.5-flash-002'
    | 'gemini-2.0-flash-001'
    | 'gemini-2.5-flash-preview-04-17'
    | 'gemini-1.5-pro-001'
    | 'gemini-1.5-pro-002'
    | 'gemini-2.5-pro-preview-05-06'
    | 'claude-haiku-4-5@20251001'
    | 'claude-sonnet-4-6@default'
    | 'claude-opus-4-6@default'
    | 'claude-opus-4-7'
    | 'claude-opus-4-8'
    | 'claude-sonnet-5'
    | 'claude-opus-5'
    | 'claude-opus-5-5'
    | 'claude-fable-5-1'
    | 'claude-sonnet-5-5'
    | 'anthropic.claude-haiku-4-5-20251001-v1:0'
    | 'anthropic.claude-sonnet-4-5-20250929-v1:0'
    | 'anthropic.claude-sonnet-4-6'
    | 'anthropic.claude-opus-4-5-20251101-v1:0'
    | 'anthropic.claude-opus-4-6-v1'
    | 'anthropic.claude-opus-4-7'
    | 'anthropic.claude-opus-4-8'
    | 'anthropic.claude-sonnet-5'
    | 'anthropic.claude-opus-5'
    | 'anthropic.claude-opus-5-5'
    | 'anthropic.claude-fable-5-1'
    | 'anthropic.claude-sonnet-5-5'
    | 'gpt-4o-mini'
    | 'gpt-4o'
    | 'gpt-4.1-mini'
    | 'gpt-4.1'
    | 'gpt-5-mini'
    | 'gpt-5'
    | 'gpt-5.1'
    | 'chatgpt-4o-latest'
    | 'gpt-4-turbo'
    | 'gpt-4'
    | 'openai.gpt-5.5'
    | 'openai.gpt-5.6-luna'
    | 'openai.gpt-5.6-sol'
    | 'openai.gpt-5.6-terra'
    | 'openai.gpt-6-luna'
    | 'openai.gpt-6-sol'
    | 'openai.gpt-6-astra'
    | 'openai.gpt-6.1-sol'
    | 'amazon.nova-2-lite-v1:0'
    | (string & {})
    | null;

  /**
   * Registered MCP servers to enable for this agent.
   */
  mcp_servers?: Array<AgentCreateParams.McpServer> | null;

  /**
   * The name of the agent
   */
  name?: string | null;

  /**
   * Magpie 2.5 only. Define the planning strategy your AI Agent should use when
   * breaking down tasks and solving problems. Magpie 3.0 does not use it; put
   * planning guidance in `instructions`.
   */
  planning_prompt?: string | null;

  /**
   * Magpie 2.5 field. Directs your AI Agent's operational behavior. On Magpie 3.0,
   * use `instructions`, which replace this prompt when set. Sent in converse
   * `config`, it replaces the saved `instructions` for that turn.
   */
  system_prompt?: string | null;

  /**
   * Sampling temperature for model output. Lower values are more deterministic;
   * higher values are more diverse.
   */
  temperature?: number | null;

  /**
   * Array of the agent tools to enable. If not provided, or null is provided -
   * default tools of the agent are used. If empty list provided - none of the tools
   * are used. When connection_id is set for a tool, it will use that specific
   * connection instead of the default one.
   *
   * **Structured outputs (Converse):** All `agent_model` values support JSON Schema
   * constrained responses via **`text.format`** on the Converse request. Responses
   * are validated server-side against the schema and returned as a `json` content
   * item; output that cannot be made schema-valid is rejected with a deterministic
   * `structured_output_generation_failed` error instead of being returned as a
   * success.
   *
   * **Tool availability by agent model** (aligned with in-app **Execute** /
   * **Extended** / direct LLM; see Converse `chat_mode` for **Ask** vs
   * `agent_model`):
   *
   * - **Execute** (`magpie-2.5`, `magpie-3.0`, and the retired `magpie-2.0` and
   *   `magpie-1.1`, which run on Magpie 3.0): All tools below are available.
   * - **Retired** `magpie-1.1-flash`: the turn runs on Magpie 3.0, but requests that
   *   specify any tool other than `semantic_search` are still rejected with a 400
   *   error.
   * - **Direct LLM** (`llm-only`): No tools are executed. Requests specifying tools
   *   will be rejected with a 400 error.
   *
   * Knowledge management tools:
   *
   * - data_analysis: Answer statistical or analytical questions like "Show my
   *   quarterly revenue growth"
   * - semantic_search: Search knowledge through natural language queries.
   * - agent_memory: Agents can remember experiences, conversations and user
   *   preferences.
   * - schema_info: Helps the Agent understand column names and dataset purpose.
   *   Avoid disabling
   * - table_info: Allow the AI Agent to get information about datasets and schemas
   * - create_dataset: Agents respond with data tables
   * - charts: Agents render charts inline in the conversation (bar, line, area,
   *   combo, pie, funnel, gauge, treemap, scorecard).
   *
   * Actions:
   *
   * - calendar: Allow the Agent to access and make changes to your Google Calendar
   * - schedule_recurring_message_tool: Eliminate busywork such as: "Send a summary
   *   of today's meetings at 5pm on workdays"
   *
   * Data processing tools:
   *
   * - data_classification: Agents handle queries like "Label these emails as high,
   *   medium, or low priority"
   * - data_extraction: Helps the agent understand data from other tools. Avoid
   *   disabling
   * - image_detection: Extract information from images using AI
   * - pdf_extraction: Extraction of information from PDFs using AI
   *
   * Enhanced response tools:
   *
   * - connect_data: Agents provide buttons to import data in response to queries
   *   like "Connect Hubspot"
   * - download_data: Agents handle queries like "download the table as CSV"
   *
   * Web tools:
   *
   * - web_search: Agents search the internet, and provide links to their sources
   * - fetch_url: Fetch URL content
   * - company_prospect_researcher: Agents provide information about companies
   * - people_prospect_researcher: Agents provide information about people
   */
  tools?: Array<ToolsAPI.ToolName | ToolsAPI.Tool> | null;
}

export namespace AgentCreateParams {
  export interface CorpusKnowledgeItem {
    /**
     * The ID of the knowledge to include in the corpus.
     */
    knowledge_id: string;

    /**
     * The type of the corpus item. Always 'knowledge' for knowledge items.
     */
    type: 'knowledge';
  }

  export interface CorpusPageItem {
    /**
     * The ID of the page to include in the corpus.
     */
    page_id: string;

    /**
     * The type of the corpus item. Always 'page' for page items.
     */
    type: 'page';
  }

  export interface McpServer {
    server_id: string;

    credential_id?: string | null;
  }
}

export interface AgentUpdateParams {
  /**
   * The agent model determines the processing mode for Converse requests. The
   * Datagrid web app exposes **Ask**, **Extended**, and **Execute** as Converse
   * **`chat_mode`** (`llm_router`, `light_agent`, `full_agent`). The values below
   * set **`config.agent_model`** (model tier and tool limits)—use both fields when
   * mirroring in-app behavior.
   *
   * When a `POST /v1/converse` request omits `config.agent_model`, an **Execute**
   * turn runs the agent's own agent model. An agent that has none, including the
   * default agent used when the request sends no `agent_id`, runs `magpie-3.0`. Set
   * `config.agent_model` to `magpie-2.5` to keep a request on Magpie 2.5, unless
   * Magpie 3.0 is enabled for the calling user in the Datagrid web app: such a
   * request still runs Magpie 3.0.
   *
   * **Execute** (full tool use, planning, and multi-step reasoning; aligns with
   * **Execute** in the web app / `full_agent`):
   *
   * - `magpie-2.5` — Full-agent model — faster, more adaptable, and built to handle
   *   a broader range of real-world tasks.
   *
   * **Retired** (still accepted; the turn runs on Magpie 3.0, and the response shape
   * is unchanged):
   *
   * - `magpie-2.0`, `magpie-1.1` — Former full-agent models.
   * - `magpie-1.1-flash` — Former Extended model. Requests that specify any tool
   *   other than `semantic_search` are still rejected with a 400 error.
   *
   * Agents saved with a retired agent model also run on Magpie 3.0. Magpie 3.0 does
   * not use `planning_prompt`.
   *
   * **Direct LLM** (no tool execution; **`agent_model` only**—**Ask** in the web app
   * is `chat_mode: llm_router`, not `magpie-1.1-flash`):
   *
   * - `llm-only` — Runs a direct LLM conversation with no planning or tool calls. A
   *   400 error will be returned if tools are specified.
   *
   * **Magpie 3.0**:
   *
   * - `magpie-3.0` — Available on the public Converse API. In-app rollout flags do
   *   not apply to this request. Configure it with `instructions` and `effort`. When
   *   set, `instructions` replaces `system_prompt` and `custom_prompt`; it does not
   *   use `planning_prompt`. An agent created without `agent_model` copies its
   *   `system_prompt` and `custom_prompt` into `instructions`, so later changes to
   *   those prompts have no effect.
   *
   * Can also accept any custom string value for future model versions.
   */
  agent_model?:
    | 'magpie-1.1'
    | 'magpie-1.1-flash'
    | 'magpie-2.0'
    | 'magpie-2.5'
    | 'magpie-2.5-flash'
    | 'magpie-3.0'
    | 'llm-only'
    | (string & {})
    | null;

  /**
   * Array of corpus items the agent should use during the converse. When omitted,
   * all knowledge is used.
   */
  corpus?: Array<AgentUpdateParams.CorpusKnowledgeItem | AgentUpdateParams.CorpusPageItem> | null;

  /**
   * Magpie 2.5 field. Use custom prompt to instruct the style and formatting of the
   * agent's response. On Magpie 3.0, use `instructions`, which replace this prompt
   * when set. Sent in converse `config`, it runs alongside the saved `instructions`
   * for that turn.
   */
  custom_prompt?: string | null;

  /**
   * The description of the agent
   */
  description?: string | null;

  /**
   * Array of the agent tools to disable. Disabling is performed after the
   * 'agent_tools' rules are applied. For example, agent_tools: null and
   * disabled_tools: [data_analysis] will enable everything but the data_analysis
   * tool. If nothing or [] is provided, nothing is disabled and therefore only the
   * agent_tools setting is relevant.
   */
  disabled_tools?: Array<ToolsAPI.ToolName | ToolsAPI.Tool> | null;

  /**
   * Magpie 3.0 effort: how much model capability the agent spends on each turn.
   * `Low` is the fastest and cheapest, `High` the most capable. Datagrid picks the
   * model for the effort from the models available to the teamspace. Magpie 2.5
   * ignores it.
   *
   * `config.llm_model` on a `POST /v1/converse` request overrides effort: that turn
   * runs the requested model. An agent's saved `llm_model` runs only while the agent
   * has no effort. A Magpie 3.0 agent created without `agent_model` starts at
   * `Medium`. On create and update, omit the field to keep the current value, or
   * send `null` to clear it; a value with no available model for the teamspace is
   * rejected with a 400 error. On `POST /v1/converse`, `config.effort` applies to
   * that turn only, and only when the agent is saved on Magpie 3.0.
   */
  effort?: 'Low' | 'Medium' | 'High' | null;

  /**
   * The emoji of the agent
   */
  emoji?: string | null;

  /**
   * Magpie 3.0 instructions: everything the agent should know about its role, how to
   * work, and how to format its answers, in one field. On Magpie 3.0 they replace
   * `system_prompt`, `custom_prompt` and `planning_prompt`. Magpie 2.5 ignores them.
   *
   * The limit is 65,535 bytes of UTF-8. On create and update, omit the field to keep
   * the current value, or send `null` to clear it. On `POST /v1/converse`,
   * `config.instructions` applies to that turn only.
   */
  instructions?: string | null;

  /**
   * @deprecated Deprecated, use corpus instead. Array of Knowledge IDs the agent
   * should use during the converse. When omitted, all knowledge is used.
   */
  knowledge_ids?: Array<string> | null;

  /**
   * The LLM used to generate responses. Any id returned by `GET /v1/models` with
   * `type: llm` is accepted; the enum lists the ids known when this spec was
   * generated. Deprecated Gemini 2.x Flash ids are accepted for backward
   * compatibility and automatically run as gemini-3.1-flash-lite.
   */
  llm_model?:
    | 'gemini-2.0-flash'
    | 'gemini-2.5-flash'
    | 'gemini-2.5-flash-lite'
    | 'gemini-2.5-pro'
    | 'gemini-3-flash-preview'
    | 'gemini-3-pro-preview'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3.1-pro-preview'
    | 'gemini-3.5-flash'
    | 'gemini-3.5-flash-lite'
    | 'gemini-3.6-flash'
    | 'gemini-3.7-flash'
    | 'gemini-3.8-flash'
    | 'gemini-live-2.5-flash-native-audio'
    | 'gemini-1.5-flash-001'
    | 'gemini-1.5-flash-002'
    | 'gemini-2.0-flash-001'
    | 'gemini-2.5-flash-preview-04-17'
    | 'gemini-1.5-pro-001'
    | 'gemini-1.5-pro-002'
    | 'gemini-2.5-pro-preview-05-06'
    | 'claude-haiku-4-5@20251001'
    | 'claude-sonnet-4-6@default'
    | 'claude-opus-4-6@default'
    | 'claude-opus-4-7'
    | 'claude-opus-4-8'
    | 'claude-sonnet-5'
    | 'claude-opus-5'
    | 'claude-opus-5-5'
    | 'claude-fable-5-1'
    | 'claude-sonnet-5-5'
    | 'anthropic.claude-haiku-4-5-20251001-v1:0'
    | 'anthropic.claude-sonnet-4-5-20250929-v1:0'
    | 'anthropic.claude-sonnet-4-6'
    | 'anthropic.claude-opus-4-5-20251101-v1:0'
    | 'anthropic.claude-opus-4-6-v1'
    | 'anthropic.claude-opus-4-7'
    | 'anthropic.claude-opus-4-8'
    | 'anthropic.claude-sonnet-5'
    | 'anthropic.claude-opus-5'
    | 'anthropic.claude-opus-5-5'
    | 'anthropic.claude-fable-5-1'
    | 'anthropic.claude-sonnet-5-5'
    | 'gpt-4o-mini'
    | 'gpt-4o'
    | 'gpt-4.1-mini'
    | 'gpt-4.1'
    | 'gpt-5-mini'
    | 'gpt-5'
    | 'gpt-5.1'
    | 'chatgpt-4o-latest'
    | 'gpt-4-turbo'
    | 'gpt-4'
    | 'openai.gpt-5.5'
    | 'openai.gpt-5.6-luna'
    | 'openai.gpt-5.6-sol'
    | 'openai.gpt-5.6-terra'
    | 'openai.gpt-6-luna'
    | 'openai.gpt-6-sol'
    | 'openai.gpt-6-astra'
    | 'openai.gpt-6.1-sol'
    | 'amazon.nova-2-lite-v1:0'
    | (string & {})
    | null;

  /**
   * Registered MCP servers to enable for this agent.
   */
  mcp_servers?: Array<AgentUpdateParams.McpServer> | null;

  /**
   * The name of the agent
   */
  name?: string | null;

  /**
   * Magpie 2.5 only. Define the planning strategy your AI Agent should use when
   * breaking down tasks and solving problems. Magpie 3.0 does not use it; put
   * planning guidance in `instructions`.
   */
  planning_prompt?: string | null;

  /**
   * Magpie 2.5 field. Directs your AI Agent's operational behavior. On Magpie 3.0,
   * use `instructions`, which replace this prompt when set. Sent in converse
   * `config`, it replaces the saved `instructions` for that turn.
   */
  system_prompt?: string | null;

  /**
   * Sampling temperature for model output. Lower values are more deterministic;
   * higher values are more diverse.
   */
  temperature?: number | null;

  /**
   * Array of the agent tools to enable. If not provided, or null is provided -
   * default tools of the agent are used. If empty list provided - none of the tools
   * are used. When connection_id is set for a tool, it will use that specific
   * connection instead of the default one.
   *
   * **Structured outputs (Converse):** All `agent_model` values support JSON Schema
   * constrained responses via **`text.format`** on the Converse request. Responses
   * are validated server-side against the schema and returned as a `json` content
   * item; output that cannot be made schema-valid is rejected with a deterministic
   * `structured_output_generation_failed` error instead of being returned as a
   * success.
   *
   * **Tool availability by agent model** (aligned with in-app **Execute** /
   * **Extended** / direct LLM; see Converse `chat_mode` for **Ask** vs
   * `agent_model`):
   *
   * - **Execute** (`magpie-2.5`, `magpie-3.0`, and the retired `magpie-2.0` and
   *   `magpie-1.1`, which run on Magpie 3.0): All tools below are available.
   * - **Retired** `magpie-1.1-flash`: the turn runs on Magpie 3.0, but requests that
   *   specify any tool other than `semantic_search` are still rejected with a 400
   *   error.
   * - **Direct LLM** (`llm-only`): No tools are executed. Requests specifying tools
   *   will be rejected with a 400 error.
   *
   * Knowledge management tools:
   *
   * - data_analysis: Answer statistical or analytical questions like "Show my
   *   quarterly revenue growth"
   * - semantic_search: Search knowledge through natural language queries.
   * - agent_memory: Agents can remember experiences, conversations and user
   *   preferences.
   * - schema_info: Helps the Agent understand column names and dataset purpose.
   *   Avoid disabling
   * - table_info: Allow the AI Agent to get information about datasets and schemas
   * - create_dataset: Agents respond with data tables
   * - charts: Agents render charts inline in the conversation (bar, line, area,
   *   combo, pie, funnel, gauge, treemap, scorecard).
   *
   * Actions:
   *
   * - calendar: Allow the Agent to access and make changes to your Google Calendar
   * - schedule_recurring_message_tool: Eliminate busywork such as: "Send a summary
   *   of today's meetings at 5pm on workdays"
   *
   * Data processing tools:
   *
   * - data_classification: Agents handle queries like "Label these emails as high,
   *   medium, or low priority"
   * - data_extraction: Helps the agent understand data from other tools. Avoid
   *   disabling
   * - image_detection: Extract information from images using AI
   * - pdf_extraction: Extraction of information from PDFs using AI
   *
   * Enhanced response tools:
   *
   * - connect_data: Agents provide buttons to import data in response to queries
   *   like "Connect Hubspot"
   * - download_data: Agents handle queries like "download the table as CSV"
   *
   * Web tools:
   *
   * - web_search: Agents search the internet, and provide links to their sources
   * - fetch_url: Fetch URL content
   * - company_prospect_researcher: Agents provide information about companies
   * - people_prospect_researcher: Agents provide information about people
   */
  tools?: Array<ToolsAPI.ToolName | ToolsAPI.Tool> | null;
}

export namespace AgentUpdateParams {
  export interface CorpusKnowledgeItem {
    /**
     * The ID of the knowledge to include in the corpus.
     */
    knowledge_id: string;

    /**
     * The type of the corpus item. Always 'knowledge' for knowledge items.
     */
    type: 'knowledge';
  }

  export interface CorpusPageItem {
    /**
     * The ID of the page to include in the corpus.
     */
    page_id: string;

    /**
     * The type of the corpus item. Always 'page' for page items.
     */
    type: 'page';
  }

  export interface McpServer {
    server_id: string;

    credential_id?: string | null;
  }
}

export interface AgentListParams extends CursorIDPageParams {
  /**
   * Optional search string to filter agents by name. Case-insensitive partial match.
   */
  search?: string;
}

export interface AgentClaimParams {
  /**
   * The claim token returned from `POST /agents/generate`
   */
  claim_token: string;
}

export interface AgentGenerateParams {
  /**
   * Natural language description of the agent you want. e.g. "I want an agent that
   * helps my sales team answer product questions and draft follow-up emails."
   */
  prompt: string;
}

Agents.AgentListItemsCursorIDPage = AgentListItemsCursorIDPage;
Agents.Automations = Automations;
Agents.AutomationsCursorIDPage = AutomationsCursorIDPage;
Agents.EventTriggers = EventTriggers;

export declare namespace Agents {
  export {
    type Agent as Agent,
    type AgentListItem as AgentListItem,
    type AgentClaimResponse as AgentClaimResponse,
    type AgentGenerateResponse as AgentGenerateResponse,
    AgentListItemsCursorIDPage as AgentListItemsCursorIDPage,
    type AgentCreateParams as AgentCreateParams,
    type AgentUpdateParams as AgentUpdateParams,
    type AgentListParams as AgentListParams,
    type AgentClaimParams as AgentClaimParams,
    type AgentGenerateParams as AgentGenerateParams,
  };

  export {
    Automations as Automations,
    type Automation as Automation,
    AutomationsCursorIDPage as AutomationsCursorIDPage,
    type AutomationCreateParams as AutomationCreateParams,
    type AutomationUpdateParams as AutomationUpdateParams,
    type AutomationListParams as AutomationListParams,
  };

  export {
    EventTriggers as EventTriggers,
    type AgentEventTrigger as AgentEventTrigger,
    type EventTriggerCreateResponse as EventTriggerCreateResponse,
    type EventTriggerUpdateResponse as EventTriggerUpdateResponse,
    type EventTriggerListResponse as EventTriggerListResponse,
    type EventTriggerCreateParams as EventTriggerCreateParams,
    type EventTriggerUpdateParams as EventTriggerUpdateParams,
  };
}
