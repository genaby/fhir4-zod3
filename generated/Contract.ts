import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { DateTime, type TDateTime } from './DateTime'
import { Period, type TPeriod } from './Period'
import {
  ContractContentDefinition,
  type TContractContentDefinition,
} from './ContractContentDefinition'
import { ContractTerm, type TContractTerm } from './ContractTerm'
import { ContractSigner, type TContractSigner } from './ContractSigner'
import { ContractFriendly, type TContractFriendly } from './ContractFriendly'
import { ContractLegal, type TContractLegal } from './ContractLegal'
import { ContractRule, type TContractRule } from './ContractRule'
import { Attachment, type TAttachment } from './Attachment'

export type TContract = {
  resourceType: 'Contract'
  id?: string
  meta?: TMeta
  implicitRules?: TUri
  _implicitRules?: TElement
  language?: TCode
  _language?: TElement
  text?: TNarrative
  contained?: Array<TResourceList>
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: Array<TIdentifier>
  url?: TUri
  _url?: TElement
  version?: string
  _version?: TElement
  status?: TCode
  _status?: TElement
  legalState?: TCodeableConcept
  instantiatesCanonical?: TReference
  instantiatesUri?: TUri
  _instantiatesUri?: TElement
  contentDerivative?: TCodeableConcept
  issued?: TDateTime
  _issued?: TElement
  applies?: TPeriod
  expirationType?: TCodeableConcept
  subject?: Array<TReference>
  authority?: Array<TReference>
  domain?: Array<TReference>
  site?: Array<TReference>
  name?: string
  _name?: TElement
  title?: string
  _title?: TElement
  subtitle?: string
  _subtitle?: TElement
  alias?: Array<string>
  _alias?: Array<TElement>
  author?: TReference
  scope?: TCodeableConcept
  topicCodeableConcept?: TCodeableConcept
  topicReference?: TReference
  type?: TCodeableConcept
  subType?: Array<TCodeableConcept>
  contentDefinition?: TContractContentDefinition
  term?: Array<TContractTerm>
  supportingInfo?: Array<TReference>
  relevantHistory?: Array<TReference>
  signer?: Array<TContractSigner>
  friendly?: Array<TContractFriendly>
  legal?: Array<TContractLegal>
  rule?: Array<TContractRule>
  legallyBindingAttachment?: TAttachment
  legallyBindingReference?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IContract extends z.ZodType<TContract> {
  get typeName(): 'Contract'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZContract = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Contract')
          .describe('This is a Contract resource'),
        id: z.string().optional(),
        meta: Meta.optional(),
        implicitRules: Uri.optional(),
        _implicitRules: Element.optional(),
        language: Code.optional(),
        _language: Element.optional(),
        text: Narrative.optional(),
        contained: z
          .array(ResourceList)
          .describe(
            'These resources do not have an independent existence apart from the resource that contains them - they cannot be identified independently, and nor can they have their own independent transaction scope.'
          )
          .optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the resource. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the resource and that modifies the understanding of the element that contains it and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer is allowed to define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        identifier: z
          .array(Identifier)
          .describe(
            'Unique identifier for this Contract or a derivative that references a Source Contract.'
          )
          .optional(),
        url: Uri.optional(),
        _url: Element.optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        legalState: CodeableConcept.optional(),
        instantiatesCanonical: Reference.optional(),
        instantiatesUri: Uri.optional(),
        _instantiatesUri: Element.optional(),
        contentDerivative: CodeableConcept.optional(),
        issued: DateTime.optional(),
        _issued: Element.optional(),
        applies: Period.optional(),
        expirationType: CodeableConcept.optional(),
        subject: z
          .array(Reference)
          .describe(
            'The target entity impacted by or of interest to parties to the agreement.'
          )
          .optional(),
        authority: z
          .array(Reference)
          .describe(
            'A formally or informally recognized grouping of people, principals, organizations, or jurisdictions formed for the purpose of achieving some form of collective action such as the promulgation, administration and enforcement of contracts and policies.'
          )
          .optional(),
        domain: z
          .array(Reference)
          .describe(
            'Recognized governance framework or system operating with a circumscribed scope in accordance with specified principles, policies, processes or procedures for managing rights, actions, or behaviors of parties or principals relative to resources.'
          )
          .optional(),
        site: z
          .array(Reference)
          .describe(
            'Sites in which the contract is complied with,  exercised, or in force.'
          )
          .optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        subtitle: z.string().optional(),
        _subtitle: Element.optional(),
        alias: z
          .array(z.string())
          .describe(
            'Alternative representation of the title for this Contract definition, derivative, or instance in any legal state., e.g., a domain specific contract number related to legislation.'
          )
          .optional(),
        _alias: z.array(Element).describe('Extensions for alias').optional(),
        author: Reference.optional(),
        scope: CodeableConcept.optional(),
        topicCodeableConcept: CodeableConcept.optional(),
        topicReference: Reference.optional(),
        type: CodeableConcept.optional(),
        subType: z
          .array(CodeableConcept)
          .describe(
            "Sub-category for the Contract that distinguishes the kinds of systems that would be interested in the Contract within the context of the Contract's scope."
          )
          .optional(),
        contentDefinition: ContractContentDefinition.optional(),
        term: z
          .array(ContractTerm)
          .describe(
            'One or more Contract Provisions, which may be related and conveyed as a group, and may contain nested groups.'
          )
          .optional(),
        supportingInfo: z
          .array(Reference)
          .describe(
            'Information that may be needed by/relevant to the performer in their execution of this term action.'
          )
          .optional(),
        relevantHistory: z
          .array(Reference)
          .describe(
            'Links to Provenance records for past versions of this Contract definition, derivative, or instance, which identify key state transitions or updates that are likely to be relevant to a user looking at the current version of the Contract.  The Provence.entity indicates the target that was changed in the update. http://build.fhir.org/provenance-definitions.html#Provenance.entity.'
          )
          .optional(),
        signer: z
          .array(ContractSigner)
          .describe(
            'Parties with legal standing in the Contract, including the principal parties, the grantor(s) and grantee(s), which are any person or organization bound by the contract, and any ancillary parties, which facilitate the execution of the contract such as a notary or witness.'
          )
          .optional(),
        friendly: z
          .array(ContractFriendly)
          .describe(
            'The "patient friendly language" versionof the Contract in whole or in parts. "Patient friendly language" means the representation of the Contract and Contract Provisions in a manner that is readily accessible and understandable by a layperson in accordance with best practices for communication styles that ensure that those agreeing to or signing the Contract understand the roles, actions, obligations, responsibilities, and implication of the agreement.'
          )
          .optional(),
        legal: z
          .array(ContractLegal)
          .describe(
            'List of Legal expressions or representations of this Contract.'
          )
          .optional(),
        rule: z
          .array(ContractRule)
          .describe(
            'List of Computable Policy Rule Language Representations of this Contract.'
          )
          .optional(),
        legallyBindingAttachment: Attachment.optional(),
        legallyBindingReference: Reference.optional(),
      })
      .passthrough()
      .describe(
        'Legally enforceable, formally recorded unilateral or bilateral directive i.e., a policy or agreement.'
      )
  )
)
export const Contract = ZContract as unknown as IContract

Object.defineProperty(Contract, 'typeName', {
  get: () => 'Contract',
  enumerable: true,
  configurable: true,
})
