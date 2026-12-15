import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateComplianceGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorityLevel: {
      displayName: 'AuthorityLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorName: {
      displayName: 'GovernorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets a compliance governor record as active, enabling oversight of market-entry registries under its jurisdiction.
   */
  export interface Params {
    readonly authorityLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorName: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a compliance governor record as active, enabling oversight of market-entry registries under its jurisdiction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateComplianceGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateComplianceGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a compliance governor record as active, enabling oversight of market-entry registries under its jurisdiction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorName
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateComplianceGovernor extends ActionDefinition<activateComplianceGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateComplianceGovernor';
    description: 'Sets a compliance governor record as active, enabling oversight of market-entry registries under its jurisdiction.';
    displayName: 'Activate Compliance Governor';
    modifiedEntities: {
      ComplianceGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: activateComplianceGovernor.ParamsDefinition;
    rid: 'ri.action.activate-compliance-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-compliance-governor';

    signatures: activateComplianceGovernor.Signatures;
  };
  apiName: 'activateComplianceGovernor';
  type: 'action';
  unsanitizedApiName: 'activate-compliance-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateComplianceGovernor: activateComplianceGovernor = {
  apiName: 'activateComplianceGovernor',
  type: 'action',
  unsanitizedApiName: 'activate-compliance-governor',
  osdkMetadata: $osdkMetadata,
};
