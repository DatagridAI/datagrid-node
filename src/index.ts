// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { type Agent } from './_shims/index';
import { stringifyQuery } from './internal/utils/query';
import * as Core from './core';
import * as Errors from './error';
import * as Pagination from './pagination';
import {
  type AfterCursorPageParams,
  AfterCursorPageResponse,
  type CursorIDPageParams,
  CursorIDPageResponse,
  type CursorNamePageParams,
  CursorNamePageResponse,
  type CursorPageParams,
  CursorPageResponse,
  type WebhookCursorPageParams,
  WebhookCursorPageResponse,
} from './pagination';
import * as Uploads from './uploads';
import * as API from './resources/index';
import * as TopLevelAPI from './resources/top-level';
import { ConverseParams, ConverseResponse, Properties } from './resources/top-level';
import {
  AgenticAutomation,
  AgenticAutomationCreateEventParams,
  AgenticAutomationCreateScheduledParams,
  AgenticAutomationListRunsParams,
  AgenticAutomationRun,
  AgenticAutomationRunsCursorIDPage,
  AgenticAutomationUpdateEventParams,
  AgenticAutomations,
  AnyAgenticAutomation,
  AppEventAgenticAutomation,
} from './resources/agentic-automations';
import {
  BatchPrediction,
  BatchPredictionCreateParams,
  BatchPredictionListParams,
  BatchPredictionRequestCounts,
  BatchPredictionResultLine,
  BatchPredictions,
  BatchPredictionsAfterCursorPage,
  ProblemDetails,
  ValidationProblemDetails,
  ValidationProblemError,
} from './resources/batch-predictions';
import {
  Channel,
  ChannelAddMembersParams,
  ChannelAddMembersResponse,
  ChannelAddReactionParams,
  ChannelCreateMessageParams,
  ChannelCreateParams,
  ChannelCreateThreadMessageParams,
  ChannelListMembersParams,
  ChannelListMessagesParams,
  ChannelListParams,
  ChannelListThreadMessagesParams,
  ChannelListThreadsParams,
  ChannelMember,
  ChannelMembersCursorIDPage,
  ChannelMessage,
  ChannelMessagesCursorIDPage,
  ChannelThread,
  ChannelThreadsCursorIDPage,
  ChannelUpdateParams,
  Channels,
  ChannelsCursorIDPage,
} from './resources/channels';
import {
  ConnectionProvider,
  ConnectionProviderCreateParams,
  ConnectionProviderListParams,
  ConnectionProviderUpdateParams,
  ConnectionProviders,
  ConnectionProvidersCursorIDPage,
} from './resources/connection-providers';
import {
  Connection,
  ConnectionCreateParams,
  ConnectionListParams,
  ConnectionUpdateParams,
  Connections,
  ConnectionsCursorIDPage,
  RedirectURLResponse,
} from './resources/connections';
import { Connector, ConnectorListParams, Connectors, ConnectorsCursorIDPage } from './resources/connectors';
import {
  FileCreateParams,
  FileListParams,
  FileObject,
  FileObjectsCursorIDPage,
  FileUpdateParams,
  Files,
} from './resources/files';
import {
  ConnectionPayload,
  ErrorPayload,
  IFrameEvent,
  IFrameEventType,
  IFrameEvents,
  KnowledgeCreatedPayload,
  ResizePayload,
} from './resources/i-frame-events';
import {
  DataSharingOptIn,
  Identity,
  IdentityProcore,
  IdentityResource,
  IdentityTeamspace,
  IdentityUpdateDataSharingOptInParams,
  UpdateDataSharingOptInRequest,
} from './resources/identity';
import {
  Page,
  PageCreateParams,
  PageListParams,
  PageUpdateParams,
  Pages,
  PagesCursorIDPage,
} from './resources/pages';
import {
  Procore,
  ProcoreCompany,
  ProcoreCompanyList,
  ProcoreListCompaniesParams,
  ProcoreListProjectsParams,
  ProcoreProject,
  ProcoreProjectConnection,
  ProcoreProjectList,
} from './resources/procore';
import {
  AISource,
  Search,
  SearchAIRequestBody,
  SearchAIResult,
  SearchResultItem,
  SearchResultResource,
  SearchResultResourceType,
  SearchSearchAIParams,
  SearchSearchParams,
  SearchSearchResponse,
  SearchSearchTreeParams,
  SearchTreeResult,
} from './resources/search';
import {
  Secret,
  SecretCreateParams,
  SecretListParams,
  Secrets,
  SecretsCursorIDPage,
} from './resources/secrets';
import {
  BuiltinSkill,
  Skill,
  SkillCreateParams,
  SkillDraft,
  SkillGenerateParams,
  SkillGenerateResponse,
  SkillListBuiltinsResponse,
  SkillListParams,
  SkillUpdateParams,
  Skills,
  SkillsCursorIDPage,
} from './resources/skills';
import { Tool, ToolDef, ToolDefsCursorNamePage, ToolListParams, ToolName, Tools } from './resources/tools';
import {
  Webhook,
  WebhookCreateParams,
  WebhookCreateResponse,
  WebhookEvent,
  WebhookListActiveForEventParams,
  WebhookListActiveForEventResponse,
  WebhookListParams,
  WebhookUpdateParams,
  Webhooks,
  WebhooksWebhookCursorPage,
} from './resources/webhooks';
import {
  Agent as AgentsAPIAgent,
  AgentClaimParams,
  AgentClaimResponse,
  AgentCreateParams,
  AgentGenerateParams,
  AgentGenerateResponse,
  AgentListItem,
  AgentListItemsCursorIDPage,
  AgentListParams,
  AgentUpdateParams,
  Agents,
} from './resources/agents/agents';
import { Beta } from './resources/beta/beta';
import {
  Conversation,
  ConversationCreateParams,
  ConversationListParams,
  ConversationSortField,
  ConversationUpdateParams,
  Conversations,
  ConversationsCursorIDPage,
} from './resources/conversations/conversations';
import {
  DataView,
  DataViewCreateParams,
  DataViewCreateResponse,
  DataViewListParams,
  DataViewListResponse,
  DataViews,
} from './resources/data-views/data-views';
import {
  AttachmentMetadata,
  Knowledge,
  KnowledgeConnectParams,
  KnowledgeCreateParams,
  KnowledgeListParams,
  KnowledgeMetadata,
  KnowledgeResource,
  KnowledgeUpdateParams,
  KnowledgesCursorIDPage,
  MessageMetadata,
  RowMetadata,
  TableMetadata,
} from './resources/knowledge/knowledge';
import { Memory } from './resources/memory/memory';
import { Model, ModelListResponse, Models } from './resources/models/models';
import { Organization } from './resources/organization/organization';
import {
  Voice,
  VoiceSessionRequest,
  VoiceSessionResponse,
  VoiceStartSessionParams,
  VoiceWebsocketMessage,
} from './resources/voice/voice';

import { Stream } from './lib/streaming/stream';
import {
  AllConverseParams,
  ConverseEvent,
  ConverseNonStreamParams,
  ConverseStreamParams,
} from './lib/agents/agent-converse-types';

export interface ClientOptions {
  /**
   * API key required
   */
  apiKey?: string | undefined;

  /**
   * Teamspace ID sent as the `Datagrid-Teamspace` header. Honored only for API keys with "All Teamspaces" access, or "Selected Teamspaces" access that includes the target; otherwise requests run in the key's home teamspace.
   */
  teamspace?: string | null | undefined;

  /**
   * Override the default base URL for the API, e.g., "https://api.example.com/v2/"
   *
   * Defaults to process.env['DATAGRID_BASE_URL'].
   */
  baseURL?: string | null | undefined;

  /**
   * The maximum amount of time (in milliseconds) that the client should wait for a response
   * from the server before timing out a single request.
   *
   * Note that request timeouts are retried by default, so in a worst-case scenario you may wait
   * much longer than this timeout before the promise succeeds or fails.
   *
   * @unit milliseconds
   */
  timeout?: number | undefined;

  /**
   * An HTTP agent used to manage HTTP(S) connections.
   *
   * If not provided, an agent will be constructed by default in the Node.js environment,
   * otherwise no agent is used.
   */
  httpAgent?: Agent | undefined;

  /**
   * Specify a custom `fetch` function implementation.
   *
   * If not provided, we use `node-fetch` on Node.js and otherwise expect that `fetch` is
   * defined globally.
   */
  fetch?: Core.Fetch | undefined;

  /**
   * The maximum number of times that the client will retry a request in case of a
   * temporary failure, like a network error or a 5XX error from the server.
   *
   * @default 2
   */
  maxRetries?: number | undefined;

  /**
   * Default headers to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * header to `undefined` or `null` in request options.
   */
  defaultHeaders?: Core.Headers | undefined;

  /**
   * Default query parameters to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * param to `undefined` in request options.
   */
  defaultQuery?: Core.DefaultQuery | undefined;
}

/**
 * API Client for interfacing with the Datagrid API.
 */
export class Datagrid extends Core.APIClient {
  apiKey: string;
  teamspace: string | null;
  private _options: ClientOptions;
  /**
   * API Client for interfacing with the Datagrid API.
   *
   * @param {string | undefined} [opts.apiKey=process.env['DATAGRID_API_KEY'] ?? undefined]
   * @param {string | null | undefined} [opts.teamspace=process.env['DATAGRID_TEAMSPACE_ID'] ?? null]
   * @param {string} [opts.baseURL=process.env['DATAGRID_BASE_URL'] ?? https://api.datagrid.com/v1] - Override the default base URL for the API.
   * @param {number} [opts.timeout=1 minute] - The maximum amount of time (in milliseconds) the client will wait for a response before timing out.
   * @param {number} [opts.httpAgent] - An HTTP agent used to manage HTTP(s) connections.
   * @param {Core.Fetch} [opts.fetch] - Specify a custom `fetch` function implementation.
   * @param {number} [opts.maxRetries=2] - The maximum number of times the client will retry a request.
   * @param {Core.Headers} opts.defaultHeaders - Default headers to include with every request to the API.
   * @param {Core.DefaultQuery} opts.defaultQuery - Default query parameters to include with every request to the API.
   */
  constructor({
    baseURL = Core.readEnv('DATAGRID_BASE_URL'),
    apiKey = Core.readEnv('DATAGRID_API_KEY'),
    teamspace = Core.readEnv('DATAGRID_TEAMSPACE_ID') ?? null,
    ...opts
  }: ClientOptions = {}) {
    if (apiKey === undefined) {
      throw new Errors.DatagridError(
        "The DATAGRID_API_KEY environment variable is missing or empty; either provide it, or instantiate the Datagrid client with an apiKey option, like new Datagrid({ apiKey: 'My API Key' }).",
      );
    }

    const options: ClientOptions = {
      apiKey,
      teamspace,
      ...opts,
      baseURL: baseURL || `https://api.datagrid.com/v1`,
    };

    super({
      baseURL: options.baseURL!,
      baseURLOverridden: baseURL ? baseURL !== 'https://api.datagrid.com/v1' : false,
      timeout: options.timeout ?? 60000 /* 1 minute */,
      httpAgent: options.httpAgent,
      maxRetries: options.maxRetries,
      fetch: options.fetch,
    });

    const customHeadersEnv = Core.readEnv('DATAGRID_CUSTOM_HEADERS');
    if (customHeadersEnv) {
      const parsed: Record<string, string> = {};
      for (const line of customHeadersEnv.split('\n')) {
        const colon = line.indexOf(':');
        if (colon >= 0) {
          parsed[line.substring(0, colon).trim()] = line.substring(colon + 1).trim();
        }
      }
      options.defaultHeaders = { ...parsed, ...options.defaultHeaders };
    }

    this._options = options;

    this.apiKey = apiKey;
    this.teamspace = teamspace;
  }
  knowledge: API.KnowledgeResource = new API.KnowledgeResource(this);
  connections: API.Connections = new API.Connections(this);
  connectionProviders: API.ConnectionProviders = new API.ConnectionProviders(this);
  connectors: API.Connectors = new API.Connectors(this);
  files: API.Files = new API.Files(this);
  batchPredictions: API.BatchPredictions = new API.BatchPredictions(this);
  secrets: API.Secrets = new API.Secrets(this);
  webhooks: API.Webhooks = new API.Webhooks(this);
  search: API.Search = new API.Search(this);
  skills: API.Skills = new API.Skills(this);
  agenticAutomations: API.AgenticAutomations = new API.AgenticAutomations(this);
  agents: API.Agents = new API.Agents(this);
  channels: API.Channels = new API.Channels(this);
  identity: API.IdentityResource = new API.IdentityResource(this);
  procore: API.Procore = new API.Procore(this);
  pages: API.Pages = new API.Pages(this);
  tools: API.Tools = new API.Tools(this);
  models: API.Models = new API.Models(this);
  memory: API.Memory = new API.Memory(this);
  iFrameEvents: API.IFrameEvents = new API.IFrameEvents(this);
  organization: API.Organization = new API.Organization(this);
  conversations: API.Conversations = new API.Conversations(this);
  dataViews: API.DataViews = new API.DataViews(this);
  beta: API.Beta = new API.Beta(this);
  voice: API.Voice = new API.Voice(this);

  /**
   * Check whether the base URL is set to its default.
   */
  #baseURLOverridden(): boolean {
    return this.baseURL !== 'https://api.datagrid.com/v1';
  }
  /**
   * Converse with an AI Agent
   */
  converse(
    body: ConverseNonStreamParams,
    options?: Core.RequestOptions,
  ): Core.APIPromise<TopLevelAPI.ConverseResponse>;
  converse(body: ConverseStreamParams, options?: Core.RequestOptions): Core.APIPromise<Stream<ConverseEvent>>;
  converse(
    body: TopLevelAPI.ConverseParams,
    options?: Core.RequestOptions,
  ): Core.APIPromise<TopLevelAPI.ConverseResponse> | Core.APIPromise<Stream<ConverseEvent>>;
  converse(
    body: AllConverseParams,
    options?: Core.RequestOptions,
  ): Core.APIPromise<TopLevelAPI.ConverseResponse> | Core.APIPromise<Stream<ConverseEvent>> {
    return this.post('/converse', {
      body,
      timeout: this._options.timeout ?? 1800000,
      ...options,
    }) as Core.APIPromise<TopLevelAPI.ConverseResponse> | Core.APIPromise<Stream<ConverseEvent>>;
  }
  protected override defaultQuery(): Core.DefaultQuery | undefined {
    return this._options.defaultQuery;
  }
  protected override defaultHeaders(opts: Core.FinalRequestOptions): Core.Headers {
    return {
      ...super.defaultHeaders(opts),
      'Datagrid-Teamspace': this.teamspace,
      ...this._options.defaultHeaders,
    };
  }
  protected override authHeaders(opts: Core.FinalRequestOptions): Core.Headers {
    return { Authorization: `Bearer ${this.apiKey}` };
  }

  protected override stringifyQuery(query: object | Record<string, unknown>): string {
    return stringifyQuery(query);
  }

  static Datagrid = this;
  static DEFAULT_TIMEOUT = 60000;
  // 30 minutes
  static DatagridError = Errors.DatagridError;
  static APIError = Errors.APIError;
  static APIConnectionError = Errors.APIConnectionError;
  static APIConnectionTimeoutError = Errors.APIConnectionTimeoutError;
  static APIUserAbortError = Errors.APIUserAbortError;
  static NotFoundError = Errors.NotFoundError;
  static ConflictError = Errors.ConflictError;
  static RateLimitError = Errors.RateLimitError;
  static BadRequestError = Errors.BadRequestError;
  static AuthenticationError = Errors.AuthenticationError;
  static InternalServerError = Errors.InternalServerError;
  static PermissionDeniedError = Errors.PermissionDeniedError;
  static UnprocessableEntityError = Errors.UnprocessableEntityError;
  static toFile = Uploads.toFile;
  static fileFromPath = Uploads.fileFromPath;
  // 1 minute
}

Datagrid.KnowledgeResource = KnowledgeResource;
Datagrid.KnowledgesCursorIDPage = KnowledgesCursorIDPage;
Datagrid.Connections = Connections;
Datagrid.ConnectionsCursorIDPage = ConnectionsCursorIDPage;
Datagrid.ConnectionProviders = ConnectionProviders;
Datagrid.ConnectionProvidersCursorIDPage = ConnectionProvidersCursorIDPage;
Datagrid.Connectors = Connectors;
Datagrid.ConnectorsCursorIDPage = ConnectorsCursorIDPage;
Datagrid.Files = Files;
Datagrid.FileObjectsCursorIDPage = FileObjectsCursorIDPage;
Datagrid.BatchPredictions = BatchPredictions;
Datagrid.BatchPredictionsAfterCursorPage = BatchPredictionsAfterCursorPage;
Datagrid.Secrets = Secrets;
Datagrid.SecretsCursorIDPage = SecretsCursorIDPage;
Datagrid.Webhooks = Webhooks;
Datagrid.WebhooksWebhookCursorPage = WebhooksWebhookCursorPage;
Datagrid.Search = Search;
Datagrid.Skills = Skills;
Datagrid.SkillsCursorIDPage = SkillsCursorIDPage;
Datagrid.AgenticAutomations = AgenticAutomations;
Datagrid.AgenticAutomationRunsCursorIDPage = AgenticAutomationRunsCursorIDPage;
Datagrid.Agents = Agents;
Datagrid.AgentListItemsCursorIDPage = AgentListItemsCursorIDPage;
Datagrid.Channels = Channels;
Datagrid.ChannelsCursorIDPage = ChannelsCursorIDPage;
Datagrid.ChannelMembersCursorIDPage = ChannelMembersCursorIDPage;
Datagrid.ChannelMessagesCursorIDPage = ChannelMessagesCursorIDPage;
Datagrid.ChannelThreadsCursorIDPage = ChannelThreadsCursorIDPage;
Datagrid.IdentityResource = IdentityResource;
Datagrid.Procore = Procore;
Datagrid.Pages = Pages;
Datagrid.PagesCursorIDPage = PagesCursorIDPage;
Datagrid.Tools = Tools;
Datagrid.ToolDefsCursorNamePage = ToolDefsCursorNamePage;
Datagrid.Models = Models;
Datagrid.Memory = Memory;
Datagrid.IFrameEvents = IFrameEvents;
Datagrid.Organization = Organization;
Datagrid.Conversations = Conversations;
Datagrid.ConversationsCursorIDPage = ConversationsCursorIDPage;
Datagrid.DataViews = DataViews;
Datagrid.Beta = Beta;
Datagrid.Voice = Voice;

export declare namespace Datagrid {
  export type RequestOptions = Core.RequestOptions;

  export import CursorIDPage = Pagination.CursorIDPage;
  export { type CursorIDPageParams as CursorIDPageParams, type CursorIDPageResponse as CursorIDPageResponse };

  export import CursorNamePage = Pagination.CursorNamePage;
  export {
    type CursorNamePageParams as CursorNamePageParams,
    type CursorNamePageResponse as CursorNamePageResponse,
  };

  export import CursorPage = Pagination.CursorPage;
  export { type CursorPageParams as CursorPageParams, type CursorPageResponse as CursorPageResponse };

  export import WebhookCursorPage = Pagination.WebhookCursorPage;
  export {
    type WebhookCursorPageParams as WebhookCursorPageParams,
    type WebhookCursorPageResponse as WebhookCursorPageResponse,
  };

  export import AfterCursorPage = Pagination.AfterCursorPage;
  export {
    type AfterCursorPageParams as AfterCursorPageParams,
    type AfterCursorPageResponse as AfterCursorPageResponse,
  };

  export {
    type ConverseResponse as ConverseResponse,
    type Properties as Properties,
    type ConverseParams as ConverseParams,
  };

  export {
    KnowledgeResource as KnowledgeResource,
    type AttachmentMetadata as AttachmentMetadata,
    type Knowledge as Knowledge,
    type KnowledgeMetadata as KnowledgeMetadata,
    type MessageMetadata as MessageMetadata,
    type RowMetadata as RowMetadata,
    type TableMetadata as TableMetadata,
    KnowledgesCursorIDPage as KnowledgesCursorIDPage,
    type KnowledgeCreateParams as KnowledgeCreateParams,
    type KnowledgeUpdateParams as KnowledgeUpdateParams,
    type KnowledgeListParams as KnowledgeListParams,
    type KnowledgeConnectParams as KnowledgeConnectParams,
  };

  export {
    Connections as Connections,
    type Connection as Connection,
    type RedirectURLResponse as RedirectURLResponse,
    ConnectionsCursorIDPage as ConnectionsCursorIDPage,
    type ConnectionCreateParams as ConnectionCreateParams,
    type ConnectionUpdateParams as ConnectionUpdateParams,
    type ConnectionListParams as ConnectionListParams,
  };

  export {
    ConnectionProviders as ConnectionProviders,
    type ConnectionProvider as ConnectionProvider,
    ConnectionProvidersCursorIDPage as ConnectionProvidersCursorIDPage,
    type ConnectionProviderCreateParams as ConnectionProviderCreateParams,
    type ConnectionProviderUpdateParams as ConnectionProviderUpdateParams,
    type ConnectionProviderListParams as ConnectionProviderListParams,
  };

  export {
    Connectors as Connectors,
    type Connector as Connector,
    ConnectorsCursorIDPage as ConnectorsCursorIDPage,
    type ConnectorListParams as ConnectorListParams,
  };

  export {
    Files as Files,
    type FileObject as FileObject,
    FileObjectsCursorIDPage as FileObjectsCursorIDPage,
    type FileCreateParams as FileCreateParams,
    type FileUpdateParams as FileUpdateParams,
    type FileListParams as FileListParams,
  };

  export {
    BatchPredictions as BatchPredictions,
    type BatchPrediction as BatchPrediction,
    type BatchPredictionRequestCounts as BatchPredictionRequestCounts,
    type BatchPredictionResultLine as BatchPredictionResultLine,
    type ProblemDetails as ProblemDetails,
    type ValidationProblemDetails as ValidationProblemDetails,
    type ValidationProblemError as ValidationProblemError,
    BatchPredictionsAfterCursorPage as BatchPredictionsAfterCursorPage,
    type BatchPredictionCreateParams as BatchPredictionCreateParams,
    type BatchPredictionListParams as BatchPredictionListParams,
  };

  export {
    Secrets as Secrets,
    type Secret as Secret,
    SecretsCursorIDPage as SecretsCursorIDPage,
    type SecretCreateParams as SecretCreateParams,
    type SecretListParams as SecretListParams,
  };

  export {
    Webhooks as Webhooks,
    type Webhook as Webhook,
    type WebhookEvent as WebhookEvent,
    type WebhookCreateResponse as WebhookCreateResponse,
    type WebhookListActiveForEventResponse as WebhookListActiveForEventResponse,
    WebhooksWebhookCursorPage as WebhooksWebhookCursorPage,
    type WebhookCreateParams as WebhookCreateParams,
    type WebhookUpdateParams as WebhookUpdateParams,
    type WebhookListParams as WebhookListParams,
    type WebhookListActiveForEventParams as WebhookListActiveForEventParams,
  };

  export {
    Search as Search,
    type AISource as AISource,
    type SearchAIRequestBody as SearchAIRequestBody,
    type SearchAIResult as SearchAIResult,
    type SearchResultItem as SearchResultItem,
    type SearchResultResource as SearchResultResource,
    type SearchResultResourceType as SearchResultResourceType,
    type SearchTreeResult as SearchTreeResult,
    type SearchSearchResponse as SearchSearchResponse,
    type SearchSearchParams as SearchSearchParams,
    type SearchSearchAIParams as SearchSearchAIParams,
    type SearchSearchTreeParams as SearchSearchTreeParams,
  };

  export {
    Skills as Skills,
    type BuiltinSkill as BuiltinSkill,
    type Skill as Skill,
    type SkillDraft as SkillDraft,
    type SkillGenerateResponse as SkillGenerateResponse,
    type SkillListBuiltinsResponse as SkillListBuiltinsResponse,
    SkillsCursorIDPage as SkillsCursorIDPage,
    type SkillCreateParams as SkillCreateParams,
    type SkillUpdateParams as SkillUpdateParams,
    type SkillListParams as SkillListParams,
    type SkillGenerateParams as SkillGenerateParams,
  };

  export {
    AgenticAutomations as AgenticAutomations,
    type AgenticAutomation as AgenticAutomation,
    type AgenticAutomationRun as AgenticAutomationRun,
    type AnyAgenticAutomation as AnyAgenticAutomation,
    type AppEventAgenticAutomation as AppEventAgenticAutomation,
    AgenticAutomationRunsCursorIDPage as AgenticAutomationRunsCursorIDPage,
    type AgenticAutomationCreateEventParams as AgenticAutomationCreateEventParams,
    type AgenticAutomationCreateScheduledParams as AgenticAutomationCreateScheduledParams,
    type AgenticAutomationListRunsParams as AgenticAutomationListRunsParams,
    type AgenticAutomationUpdateEventParams as AgenticAutomationUpdateEventParams,
  };

  export {
    Agents as Agents,
    type AgentsAPIAgent as Agent,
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
    Channels as Channels,
    type Channel as Channel,
    type ChannelMember as ChannelMember,
    type ChannelMessage as ChannelMessage,
    type ChannelThread as ChannelThread,
    type ChannelAddMembersResponse as ChannelAddMembersResponse,
    ChannelsCursorIDPage as ChannelsCursorIDPage,
    ChannelMembersCursorIDPage as ChannelMembersCursorIDPage,
    ChannelMessagesCursorIDPage as ChannelMessagesCursorIDPage,
    ChannelThreadsCursorIDPage as ChannelThreadsCursorIDPage,
    type ChannelCreateParams as ChannelCreateParams,
    type ChannelUpdateParams as ChannelUpdateParams,
    type ChannelListParams as ChannelListParams,
    type ChannelAddMembersParams as ChannelAddMembersParams,
    type ChannelAddReactionParams as ChannelAddReactionParams,
    type ChannelCreateMessageParams as ChannelCreateMessageParams,
    type ChannelCreateThreadMessageParams as ChannelCreateThreadMessageParams,
    type ChannelListMembersParams as ChannelListMembersParams,
    type ChannelListMessagesParams as ChannelListMessagesParams,
    type ChannelListThreadMessagesParams as ChannelListThreadMessagesParams,
    type ChannelListThreadsParams as ChannelListThreadsParams,
  };

  export {
    IdentityResource as IdentityResource,
    type DataSharingOptIn as DataSharingOptIn,
    type Identity as Identity,
    type IdentityProcore as IdentityProcore,
    type IdentityTeamspace as IdentityTeamspace,
    type UpdateDataSharingOptInRequest as UpdateDataSharingOptInRequest,
    type IdentityUpdateDataSharingOptInParams as IdentityUpdateDataSharingOptInParams,
  };

  export {
    Procore as Procore,
    type ProcoreCompany as ProcoreCompany,
    type ProcoreCompanyList as ProcoreCompanyList,
    type ProcoreProject as ProcoreProject,
    type ProcoreProjectConnection as ProcoreProjectConnection,
    type ProcoreProjectList as ProcoreProjectList,
    type ProcoreListCompaniesParams as ProcoreListCompaniesParams,
    type ProcoreListProjectsParams as ProcoreListProjectsParams,
  };

  export {
    Pages as Pages,
    type Page as Page,
    PagesCursorIDPage as PagesCursorIDPage,
    type PageCreateParams as PageCreateParams,
    type PageUpdateParams as PageUpdateParams,
    type PageListParams as PageListParams,
  };

  export {
    Tools as Tools,
    type Tool as Tool,
    type ToolDef as ToolDef,
    type ToolName as ToolName,
    ToolDefsCursorNamePage as ToolDefsCursorNamePage,
    type ToolListParams as ToolListParams,
  };

  export { Models as Models, type Model as Model, type ModelListResponse as ModelListResponse };

  export { Memory as Memory };

  export {
    IFrameEvents as IFrameEvents,
    type ConnectionPayload as ConnectionPayload,
    type ErrorPayload as ErrorPayload,
    type IFrameEvent as IFrameEvent,
    type IFrameEventType as IFrameEventType,
    type KnowledgeCreatedPayload as KnowledgeCreatedPayload,
    type ResizePayload as ResizePayload,
  };

  export { Organization as Organization };

  export {
    Conversations as Conversations,
    type Conversation as Conversation,
    type ConversationSortField as ConversationSortField,
    ConversationsCursorIDPage as ConversationsCursorIDPage,
    type ConversationCreateParams as ConversationCreateParams,
    type ConversationUpdateParams as ConversationUpdateParams,
    type ConversationListParams as ConversationListParams,
  };

  export {
    DataViews as DataViews,
    type DataView as DataView,
    type DataViewCreateResponse as DataViewCreateResponse,
    type DataViewListResponse as DataViewListResponse,
    type DataViewCreateParams as DataViewCreateParams,
    type DataViewListParams as DataViewListParams,
  };

  export { Beta as Beta };

  export {
    Voice as Voice,
    type VoiceSessionRequest as VoiceSessionRequest,
    type VoiceSessionResponse as VoiceSessionResponse,
    type VoiceWebsocketMessage as VoiceWebsocketMessage,
    type VoiceStartSessionParams as VoiceStartSessionParams,
  };
}

export { toFile, fileFromPath } from './uploads';
export {
  DatagridError,
  APIError,
  APIConnectionError,
  APIConnectionTimeoutError,
  APIUserAbortError,
  NotFoundError,
  ConflictError,
  RateLimitError,
  BadRequestError,
  AuthenticationError,
  InternalServerError,
  PermissionDeniedError,
  UnprocessableEntityError,
} from './error';

export default Datagrid;
