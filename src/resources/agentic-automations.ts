// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../resource';
import { isRequestOptions } from '../core';
import * as Core from '../core';
import { CursorIDPage, type CursorIDPageParams } from '../pagination';

export class AgenticAutomations extends APIResource {
  /**
   * Get one agentic automation by its ID. The response has the same shape that
   * creating the automation returns, with its current values: `last_run_at` is the
   * automation's latest run (null until it has run). A scheduled automation has
   * `kind` set to `scheduled` and `app_event` set to null; an app-event automation
   * has `kind` set to `app_event` and `scheduled` set to null.
   *
   * @example
   * ```ts
   * const anyAgenticAutomation =
   *   await client.agenticAutomations.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: Core.RequestOptions): Core.APIPromise<AnyAgenticAutomation> {
    return this._client.get(`/agentic-automations/${id}`, options);
  }

  /**
   * Delete an automation. It stops running and leaves the lists, but its run history
   * stays readable. For an app-event automation, the app's webhook is removed first.
   * If the app cannot remove it, nothing is deleted and the call returns 502. Retry
   * the delete. Deleting a scheduled automation needs the delete permission on
   * navigation items. Deleting an app-event automation also needs the manage
   * automations permission. Only Procore app-event automations can be deleted.
   *
   * @example
   * ```ts
   * await client.agenticAutomations.delete('id');
   * ```
   */
  delete(id: string, options?: Core.RequestOptions): Core.APIPromise<void> {
    return this._client.delete(`/agentic-automations/${id}`, {
      ...options,
      headers: { Accept: '*/*', ...options?.headers },
    });
  }

  /**
   * Create an automation that runs an agent when an event happens in a connected
   * app. When `enabled` is `true`, the webhook for the app is registered before the
   * automation is saved. If the save fails, the webhook is removed again. `agent_id`
   * is the ID of the agent and is in the body. The caller needs the manage
   * automations permission.
   *
   * @example
   * ```ts
   * const appEventAgenticAutomation =
   *   await client.agenticAutomations.createEvent({
   *     agent_id: 'agent_id',
   *     application_id: 'connector.procore',
   *     name: 'name',
   *     trigger_event: 'RFIs:create',
   *   });
   * ```
   */
  createEvent(
    body: AgenticAutomationCreateEventParams,
    options?: Core.RequestOptions,
  ): Core.APIPromise<AppEventAgenticAutomation> {
    return this._client.post('/agentic-automations/event', { body, ...options });
  }

  /**
   * Create a scheduled automation for an agent. The automation fires on the given
   * cron schedule and runs the agent. `agent_id` is in the body. Schedules must fire
   * at most once every 15 minutes.
   *
   * @example
   * ```ts
   * const agenticAutomation =
   *   await client.agenticAutomations.createScheduled({
   *     agent_id: 'agent_id',
   *     cron: '0 9 * * 1',
   *     name: 'name',
   *   });
   * ```
   */
  createScheduled(
    body: AgenticAutomationCreateScheduledParams,
    options?: Core.RequestOptions,
  ): Core.APIPromise<AgenticAutomation> {
    return this._client.post('/agentic-automations/scheduled', { body, ...options });
  }

  /**
   * List runs of agentic automations, newest first. With no filters, the list has
   * every run in the caller's teamspace. `agent_id` keeps the runs of one agent, and
   * an unknown agent gives an empty list. `resource_type` is the kind of record, for
   * example `Submittals`, and `resource_id` is the id of the record, as a string;
   * either one keeps only app-event runs on matching records. Add `type` to keep
   * only scheduled or only app-event runs, `status` to keep one status, and
   * `invocation` to keep only some ways a run started, for example
   * `automatic,manual` to leave out test runs. All filters can be combined. Page
   * with the `id` of the last or first run as `after` / `before`; send both to list
   * only the runs between two runs. Each run carries `result` and
   * `structured_result`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const agenticAutomationRun of client.agenticAutomations.listRuns()) {
   *   // ...
   * }
   * ```
   */
  listRuns(
    query?: AgenticAutomationListRunsParams,
    options?: Core.RequestOptions,
  ): Core.PagePromise<AgenticAutomationRunsCursorIDPage, AgenticAutomationRun>;
  listRuns(
    options?: Core.RequestOptions,
  ): Core.PagePromise<AgenticAutomationRunsCursorIDPage, AgenticAutomationRun>;
  listRuns(
    query: AgenticAutomationListRunsParams | Core.RequestOptions = {},
    options?: Core.RequestOptions,
  ): Core.PagePromise<AgenticAutomationRunsCursorIDPage, AgenticAutomationRun> {
    if (isRequestOptions(query)) {
      return this.listRuns({}, query);
    }
    return this._client.getAPIList('/agentic-automations/runs', AgenticAutomationRunsCursorIDPage, {
      query,
      ...options,
    });
  }

  /**
   * Get one run of an agentic automation by its ID. Use it to check whether a run
   * has finished, how it ended, and what it answered in `result` and
   * `structured_result`.
   *
   * @example
   * ```ts
   * const agenticAutomationRun =
   *   await client.agenticAutomations.retrieveRun('id');
   * ```
   */
  retrieveRun(id: string, options?: Core.RequestOptions): Core.APIPromise<AgenticAutomationRun> {
    return this._client.get(`/agentic-automations/runs/${id}`, options);
  }

  /**
   * Update an app-event automation's metadata. Only the fields you send change. Send
   * `null` for `description` or `run_conditions` to clear it. `name` cannot be
   * cleared. The app cannot change: `application_id` is not accepted, so create a
   * new automation to use another app. Changes that would register or remove the app
   * webhook (`enabled` changing, or `trigger_event` changing on an enabled
   * automation or one that still has a webhook subscription) are not supported yet
   * and return 422. The caller needs the manage automations permission.
   *
   * @example
   * ```ts
   * const appEventAgenticAutomation =
   *   await client.agenticAutomations.updateEvent('id');
   * ```
   */
  updateEvent(
    id: string,
    body: AgenticAutomationUpdateEventParams,
    options?: Core.RequestOptions,
  ): Core.APIPromise<AppEventAgenticAutomation> {
    return this._client.patch(`/agentic-automations/event/${id}`, { body, ...options });
  }
}

export class AgenticAutomationRunsCursorIDPage extends CursorIDPage<AgenticAutomationRun> {}

export interface AgenticAutomation {
  /**
   * Unique identifier for the automation.
   */
  id: string;

  /**
   * The ID of the agent this automation runs.
   */
  agent_id: string;

  /**
   * App-event fields. Null for a scheduled automation.
   */
  app_event: unknown | null;

  /**
   * ISO 8601 timestamp of when the automation was created.
   */
  created_at: string;

  /**
   * The user who created the automation.
   */
  creator_user_id: string;

  /**
   * Free-text description of what this automation does.
   */
  description: string | null;

  /**
   * Whether the automation is active. When `false` the schedule is paused.
   */
  enabled: boolean;

  /**
   * What the automation is. `scheduled` for a scheduled automation.
   */
  kind: 'scheduled';

  /**
   * ISO 8601 timestamp of the latest run. Null until a run exists.
   */
  last_run_at: string | null;

  /**
   * The user who last updated the automation.
   */
  last_updated_by_id: string;

  /**
   * Human-readable name of the automation.
   */
  name: string;

  /**
   * The object type, always 'agentic_automation'.
   */
  object: 'agentic_automation';

  /**
   * Additional delivery address, when one is stored.
   */
  output_channel_id: string | null;

  /**
   * Additional delivery transport, when one is stored.
   */
  output_channel_type: string | null;

  scheduled: AgenticAutomation.Scheduled;

  /**
   * ISO 8601 timestamp of the last modification.
   */
  updated_at: string;
}

export namespace AgenticAutomation {
  export interface Scheduled {
    /**
     * Five-field cron expression the automation fires on.
     */
    cron: string;

    /**
     * Human-readable reading of `cron`, when one is stored.
     */
    cron_description: string | null;

    /**
     * Datagrid conversation destination id, when one is stored.
     */
    destination_id: string | null;

    /**
     * Datagrid conversation destination, when one is stored.
     */
    destination_type: string | null;

    /**
     * How the run's conversation is reused, when one is stored.
     */
    thread_mode: string | null;

    /**
     * IANA timezone `cron` is interpreted in.
     */
    timezone: string;
  }
}

export interface AgenticAutomationRun {
  /**
   * Unique identifier for the run.
   */
  id: string;

  /**
   * The ID of the agent that ran.
   */
  agent_id: string;

  /**
   * Name of the agent that ran.
   */
  agent_name: string;

  /**
   * The ID of the automation this run belongs to.
   */
  automation_id: string;

  /**
   * Name of the automation this run belongs to.
   */
  automation_name: string;

  /**
   * ISO 8601 timestamp of when the run was cancelled. Null if it was not.
   */
  cancelled_at: string | null;

  /**
   * ISO 8601 timestamp of when the run was created.
   */
  created_at: string;

  /**
   * ISO 8601 timestamp of when the run ended. Null while it is open.
   */
  ended_at: string | null;

  /**
   * Why the run did not succeed. Null when it has not failed.
   */
  failure_reason:
    | 'exception'
    | 'agent_error'
    | 'no_response'
    | 'resource_unavailable'
    | 'user_unavailable'
    | 'unauthorized'
    | 'out_of_credits'
    | 'timed_out'
    | null;

  /**
   * How the run started. `automatic` for a schedule or app event, `manual` for a
   * person running it, `test` for a test run.
   */
  invocation: 'automatic' | 'manual' | 'test';

  /**
   * The object type, always 'agentic_automation_run'.
   */
  object: 'agentic_automation_run';

  /**
   * The conversation the run wrote to. Null when the run has none.
   */
  output_conversation_id: string | null;

  /**
   * The id of that record, as a string. Null for a scheduled run.
   */
  resource_id: string | null;

  /**
   * The kind of record an app event run was started for, for example `Submittals`.
   * Null for a scheduled run.
   */
  resource_type: string | null;

  /**
   * What the agent answered, as text. Null unless `status` is `succeeded`, and null
   * once the answer has been deleted.
   *
   * Prose, not a rendering: an embedded chart reads as `[Chart: ...]` and a table as
   * `[Table: ...]`.
   */
  result: string | null;

  /**
   * ISO 8601 timestamp of when the run started. Null until it starts.
   */
  started_at: string | null;

  /**
   * Where the run is in its life.
   */
  status:
    | 'queued'
    | 'running'
    | 'succeeded'
    | 'failed'
    | 'cancelling'
    | 'cancelled'
    | 'awaiting_approval'
    | 'needs_attention'
    | 'timed_out';

  /**
   * Whatever the agent stored for the record, as opaque JSON. Datagrid does not name
   * or validate its keys, so they are an agreement between the agent and its reader,
   * and you cannot sort or filter on one.
   *
   * Null when the agent stored nothing, and null when `result` is empty.
   */
  structured_result: { [key: string]: unknown } | null;

  /**
   * The user who started the run. Null for an automatic run.
   */
  triggered_by_user_id: string | null;

  /**
   * What starts the automation: a schedule or an app event.
   */
  type: 'scheduled' | 'app_event';
}

/**
 * An agentic automation of either kind: `AgenticAutomation` when `kind` is
 * `scheduled`, `AppEventAgenticAutomation` when `kind` is `app_event`.
 */
export type AnyAgenticAutomation = AgenticAutomation | AppEventAgenticAutomation;

export interface AppEventAgenticAutomation {
  /**
   * Unique identifier for the automation.
   */
  id: string;

  /**
   * The ID of the agent this automation runs.
   */
  agent_id: string;

  app_event: AppEventAgenticAutomation.AppEvent;

  /**
   * ISO 8601 timestamp of when the automation was created.
   */
  created_at: string;

  /**
   * The user who created the automation.
   */
  creator_user_id: string;

  /**
   * Free-text description of what this automation does.
   */
  description: string | null;

  /**
   * Whether the automation is active.
   */
  enabled: boolean;

  /**
   * What the automation is. `app_event` for an app-event automation.
   */
  kind: 'app_event';

  /**
   * ISO 8601 timestamp of the latest run. Null until the automation has run.
   */
  last_run_at: string | null;

  /**
   * The user who last updated the automation.
   */
  last_updated_by_id: string;

  /**
   * Human-readable name of the automation.
   */
  name: string;

  /**
   * The object type, always 'agentic_automation'.
   */
  object: 'agentic_automation';

  /**
   * Additional delivery address, when one is stored.
   */
  output_channel_id: string | null;

  /**
   * Additional delivery transport, when one is stored.
   */
  output_channel_type: string | null;

  /**
   * Scheduled fields. Always null for an app-event automation.
   */
  scheduled: unknown | null;

  /**
   * ISO 8601 timestamp of the last modification.
   */
  updated_at: string;
}

export namespace AppEventAgenticAutomation {
  export interface AppEvent {
    /**
     * The connector that sends the event.
     */
    application_id: string;

    /**
     * When the app webhook expires, if it does.
     */
    expires_at: string | null;

    /**
     * The app's ID for the registered webhook. Null when the automation was saved
     * paused.
     */
    external_subscription_id: string | null;

    /**
     * Conditions an event must meet before the agent runs.
     */
    run_conditions: string | null;

    /**
     * App-specific details about the registered webhook, such as the Procore company
     * and project.
     */
    source_metadata: { [key: string]: unknown } | null;

    /**
     * The scope the app registered the webhook for. Empty when no webhook is
     * registered.
     */
    source_scope: string;

    /**
     * The event the automation runs on.
     */
    trigger_event: string;
  }
}

export interface AgenticAutomationCreateEventParams {
  /**
   * The ID of the agent this automation runs.
   */
  agent_id: string;

  /**
   * The connector that sends the event.
   */
  application_id: string;

  /**
   * Human-readable name for the automation.
   */
  name: string;

  /**
   * The event to run on, in the form `resource:event`.
   */
  trigger_event: string;

  /**
   * Optional free-text description of what this automation does.
   */
  description?: string | null;

  /**
   * Whether the automation is active. When `true`, the app webhook is registered
   * during this request. When `false`, no webhook is registered and the automation
   * is saved paused. Defaults to `true` when omitted or null.
   */
  enabled?: boolean | null;

  /**
   * Optional additional delivery address.
   */
  output_channel_id?: string | null;

  /**
   * Optional additional delivery transport.
   */
  output_channel_type?: string | null;

  /**
   * Optional free-text conditions an event must meet before the agent runs.
   */
  run_conditions?: string | null;
}

export interface AgenticAutomationCreateScheduledParams {
  /**
   * The ID of the agent this automation runs.
   */
  agent_id: string;

  /**
   * Five-field cron expression (minute hour day month day-of-week) controlling when
   * the automation fires. Seconds are not supported. The schedule must fire at most
   * once every 15 minutes.
   */
  cron: string;

  /**
   * Human-readable name for the automation.
   */
  name: string;

  /**
   * Optional free-text description of what this automation does.
   */
  description?: string | null;

  /**
   * Whether the automation should be active immediately after creation. Defaults to
   * `true` when omitted or null.
   */
  enabled?: boolean | null;

  /**
   * IANA timezone identifier in which `cron` is interpreted. Defaults to `"UTC"`
   * when omitted.
   */
  timezone?: string | null;
}

export interface AgenticAutomationListRunsParams extends CursorIDPageParams {
  /**
   * The ID of the agent whose runs to list.
   */
  agent_id?: string;

  /**
   * Keep only runs that started this way. A comma-separated list, for example
   * `automatic,manual` to leave out test runs. All runs appear when omitted.
   */
  invocation?: Array<'automatic' | 'manual' | 'test'>;

  /**
   * The id of the record, for example the Submittal's id, as a string. Keeps only
   * app-event runs on records with this id. Add `resource_type` if ids can repeat
   * across kinds.
   */
  resource_id?: string;

  /**
   * The kind of record, for example `Submittals`. Keeps only app-event runs on
   * records of this kind.
   */
  resource_type?: string;

  /**
   * Keep only runs in this status.
   */
  status?:
    | 'queued'
    | 'running'
    | 'succeeded'
    | 'failed'
    | 'cancelling'
    | 'cancelled'
    | 'awaiting_approval'
    | 'needs_attention'
    | 'timed_out';

  /**
   * Keep only runs of this kind: `scheduled` for runs started by a schedule,
   * `app_event` for runs started by an app event.
   */
  type?: 'scheduled' | 'app_event';
}

export interface AgenticAutomationUpdateEventParams {
  /**
   * Free-text description. Send `null` to clear it.
   */
  description?: string | null;

  /**
   * Whether the automation is active. Changing it is not supported yet and returns
   * 422; send the current value or leave it out.
   */
  enabled?: boolean;

  /**
   * Human-readable name for the automation. Cannot be cleared.
   */
  name?: string;

  /**
   * Free-text conditions an event must meet. Send `null` to clear it.
   */
  run_conditions?: string | null;

  /**
   * The event to run on, in the form `resource:event`.
   */
  trigger_event?: string;
}

AgenticAutomations.AgenticAutomationRunsCursorIDPage = AgenticAutomationRunsCursorIDPage;

export declare namespace AgenticAutomations {
  export {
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
}
