// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../resource';
import * as Core from '../core';

export class IdentityResource extends APIResource {
  /**
   * Returns the identity of the authenticated caller — the user ID, current
   * teamspace, and all teamspace memberships that the API key or JWT resolves to.
   */
  retrieve(options?: Core.RequestOptions): Core.APIPromise<Identity> {
    return this._client.get('/identity', options);
  }

  /**
   * Returns the authenticated user's data-sharing consent together with the
   * effective consent after administrator settings are applied. When
   * `effective_consent` is `false` with reason `disabled_by_administrator`, feedback
   * is not shared regardless of `consent`, so clients should hide the consent prompt
   * and feedback controls.
   */
  retrieveDataSharingOptIn(options?: Core.RequestOptions): Core.APIPromise<DataSharingOptIn> {
    return this._client.get('/identity/data-sharing-opt-in', options);
  }

  /**
   * Sets the authenticated user's data-sharing consent. Only a user session may
   * change consent; an API key is refused. The response returns the resulting
   * effective consent, which can still be `false` when an administrator has disabled
   * data sharing.
   */
  updateDataSharingOptIn(
    body: IdentityUpdateDataSharingOptInParams,
    options?: Core.RequestOptions,
  ): Core.APIPromise<DataSharingOptIn> {
    return this._client.put('/identity/data-sharing-opt-in', { body, ...options });
  }
}

export interface DataSharingOptIn {
  /**
   * The user's own data-sharing choice. `null` until the user answers.
   */
  consent: boolean | null;

  /**
   * Whether the user's feedback is shared after administrator settings apply.
   * `false` when an account or teamspace administrator disabled data sharing,
   * whatever `consent` is.
   */
  effective_consent: boolean | null;

  object: 'data_sharing_opt_in';

  /**
   * The setting that determined `effective_consent`.
   */
  reason: 'disabled_by_administrator' | 'user_preference';
}

export interface Identity {
  /**
   * The teamspace ID this request is scoped to. Resolution depends on the caller
   * type:
   *
   * - **API keys with "All Teamspaces" access** (`scopeLevel: "account"`): the
   *   teamspace selected by the `Datagrid-Teamspace` header, when that teamspace
   *   lives under the same account as the key's home teamspace.
   * - **API keys with "Selected Teamspaces" access** (`scopeLevel: "org"`): the
   *   teamspace selected by the `Datagrid-Teamspace` header, when it is on the key's
   *   teamspace list. A key whose list holds only its home teamspace ignores the
   *   header.
   * - For either kind of key, the key's home teamspace (the one it was created in)
   *   when the header is absent.
   * - **JWT callers**: the `Datagrid-Teamspace` header when present (and the user is
   *   a member), otherwise the user's default teamspace.
   */
  current_teamspace_id: string;

  object: 'identity';

  /**
   * All teamspaces the authenticated user is a member of.
   */
  teamspaces: Array<IdentityTeamspace>;

  /**
   * The ID of the authenticated user.
   */
  user_id: string;

  /**
   * The marketplace client the caller signed in through, for requests made with a
   * Procore AI Edge token. `unbound` means the sign-in has no marketplace recorded.
   * Omitted when the marketplace could not be looked up, and for every credential
   * that is not a Procore AI Edge token, such as an API key. Use it for attribution
   * and presentation only, never to decide access: the value is recorded at sign-in
   * and does not prove which client is calling. More values may be added; treat one
   * you do not recognise as unknown.
   */
  marketplace_client?: 'claude' | 'chatgpt' | 'gemini' | 'microsoft-copilot' | 'other' | 'unbound';

  /**
   * The Procore company and project the current teamspace is bound to. Omitted when
   * the teamspace's account is not linked to a Procore company.
   */
  procore?: IdentityProcore;
}

export interface IdentityProcore {
  /**
   * The Procore company ID the teamspace's account is linked to.
   */
  company_id: string;

  /**
   * The name of the linked Procore company, as stored in Datagrid.
   */
  company_name: string;

  /**
   * The Procore project ID the teamspace is bound to. Omitted when the teamspace is
   * not project-scoped.
   */
  project_id?: string;

  /**
   * The name of the Procore project the teamspace is bound to, as stored in
   * Datagrid. Omitted when `project_id` is omitted or no name is stored.
   */
  project_name?: string;

  /**
   * The Procore zone the company lives in. Omitted when unknown.
   */
  zone?: string;
}

export interface IdentityTeamspace {
  /**
   * The permissions the user holds in this teamspace.
   */
  permissions: IdentityTeamspace.Permissions;

  /**
   * The ID of the teamspace.
   */
  teamspace_id: string;
}

export namespace IdentityTeamspace {
  /**
   * The permissions the user holds in this teamspace.
   */
  export interface Permissions {
    /**
     * The role assigned to the user. Available roles:
     *
     * - **owner**: Creator of the teamspace. Full control over the teamspace. Can
     *   manage all users, settings, and resources.
     * - **admin**: Full control over the teamspace. Can manage all users, settings,
     *   and resources.
     * - **member**: Standard member access. Can view and interact with teamspace
     *   resources. Can invite other members.
     * - **collaborator**: Read-only access with ability to comment and provide
     *   feedback.
     * - **agents-only**: Access limited to AI agent interactions within the teamspace.
     * - **agent-specific**: Limited access on teamspace level, can only access agents
     *   that are assigned to the teamspace.
     */
    role: 'owner' | 'admin' | 'member' | 'collaborator' | 'agents-only' | 'agent-specific';

    /**
     * The agent IDs that the user has access to, if the role is agent-specific.
     */
    agent_ids?: Array<string> | null;
  }
}

export interface UpdateDataSharingOptInRequest {
  /**
   * Whether the user agrees to data sharing.
   */
  consent: boolean;
}

export interface IdentityUpdateDataSharingOptInParams {
  /**
   * Whether the user agrees to data sharing.
   */
  consent: boolean;
}

export declare namespace IdentityResource {
  export {
    type DataSharingOptIn as DataSharingOptIn,
    type Identity as Identity,
    type IdentityProcore as IdentityProcore,
    type IdentityTeamspace as IdentityTeamspace,
    type UpdateDataSharingOptInRequest as UpdateDataSharingOptInRequest,
    type IdentityUpdateDataSharingOptInParams as IdentityUpdateDataSharingOptInParams,
  };
}
