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
import { Attachment, type TAttachment } from './Attachment'
import { ConsentPolicy, type TConsentPolicy } from './ConsentPolicy'
import {
  ConsentVerification,
  type TConsentVerification,
} from './ConsentVerification'
import { ConsentProvision, type TConsentProvision } from './ConsentProvision'

export type TConsent = {
  resourceType: 'Consent'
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
  status?: TCode
  _status?: TElement
  scope: TCodeableConcept
  category: Array<TCodeableConcept>
  patient?: TReference
  dateTime?: TDateTime
  _dateTime?: TElement
  performer?: Array<TReference>
  organization?: Array<TReference>
  sourceAttachment?: TAttachment
  sourceReference?: TReference
  policy?: Array<TConsentPolicy>
  policyRule?: TCodeableConcept
  verification?: Array<TConsentVerification>
  provision?: TConsentProvision
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IConsent extends z.ZodType<TConsent> {
  get typeName(): 'Consent'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZConsent = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Consent')
          .describe('This is a Consent resource'),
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
          .describe('Unique identifier for this copy of the Consent Statement.')
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        scope: CodeableConcept,
        category: z
          .array(CodeableConcept)
          .describe(
            'A classification of the type of consents found in the statement. This element supports indexing and retrieval of consent statements.'
          ),
        patient: Reference.optional(),
        dateTime: DateTime.optional(),
        _dateTime: Element.optional(),
        performer: z
          .array(Reference)
          .describe(
            'Either the Grantor, which is the entity responsible for granting the rights listed in a Consent Directive or the Grantee, which is the entity responsible for complying with the Consent Directive, including any obligations or limitations on authorizations and enforcement of prohibitions.'
          )
          .optional(),
        organization: z
          .array(Reference)
          .describe(
            'The organization that manages the consent, and the framework within which it is executed.'
          )
          .optional(),
        sourceAttachment: Attachment.optional(),
        sourceReference: Reference.optional(),
        policy: z
          .array(ConsentPolicy)
          .describe(
            'The references to the policies that are included in this consent scope. Policies may be organizational, but are often defined jurisdictionally, or in law.'
          )
          .optional(),
        policyRule: CodeableConcept.optional(),
        verification: z
          .array(ConsentVerification)
          .describe(
            'Whether a treatment instruction (e.g. artificial respiration yes or no) was verified with the patient, his/her family or another authorized person.'
          )
          .optional(),
        provision: ConsentProvision.optional(),
      })
      .passthrough()
      .describe(
        'A record of a healthcare consumer’s  choices, which permits or denies identified recipient(s) or recipient role(s) to perform one or more actions within a given policy context, for specific purposes and periods of time.'
      )
  )
)
export const Consent = ZConsent as unknown as IConsent

Object.defineProperty(Consent, 'typeName', {
  get: () => 'Consent',
  enumerable: true,
  configurable: true,
})
