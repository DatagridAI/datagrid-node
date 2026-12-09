// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../resource';
import * as Core from '../../core';

export class Policy extends APIResource {
  /**
   * Returns the LLM providers that the teamspace's Procore company has disabled, as
   * `provider_id` values. The list is empty when the account is not linked to a
   * Procore company or the company has not disabled any providers.
   */
  retrieve(options?: Core.RequestOptions): Core.APIPromise<LlmPolicy> {
    return this._client.get('/models/policy', options);
  }
}

/**
 * The LLM providers disabled for the teamspace's company.
 */
export interface LlmPolicy {
  /**
   * Providers whose LLMs must not be offered. Each value matches `provider_id` on
   * `Model` exactly and covers that provider's models on every serving platform, so
   * `anthropic` covers Anthropic models served through AWS Bedrock too. Applies to
   * `llm` models only; `agent` models are not covered.
   */
  disabled_providers: Array<'google' | 'anthropic' | 'openAI' | 'amazon' | 'xAI' | 'cohere'>;

  /**
   * The object type, which is always `llm_policy`.
   */
  object: 'llm_policy';
}

export declare namespace Policy {
  export { type LlmPolicy as LlmPolicy };
}
