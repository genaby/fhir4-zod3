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
import { Period, type TPeriod } from './Period'
import {
  DetectedIssueEvidence,
  type TDetectedIssueEvidence,
} from './DetectedIssueEvidence'
import {
  DetectedIssueMitigation,
  type TDetectedIssueMitigation,
} from './DetectedIssueMitigation'

export type TDetectedIssue = {
  resourceType: 'DetectedIssue'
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
  code?: TCodeableConcept
  severity?: TCode
  _severity?: TElement
  patient?: TReference
  identifiedDateTime?: string
  _identifiedDateTime?: TElement
  identifiedPeriod?: TPeriod
  author?: TReference
  implicated?: Array<TReference>
  evidence?: Array<TDetectedIssueEvidence>
  detail?: string
  _detail?: TElement
  reference?: TUri
  _reference?: TElement
  mitigation?: Array<TDetectedIssueMitigation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDetectedIssue extends z.ZodType<TDetectedIssue> {
  get typeName(): 'DetectedIssue'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDetectedIssue = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('DetectedIssue')
          .describe('This is a DetectedIssue resource'),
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
            'Business identifier associated with the detected issue record.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        code: CodeableConcept.optional(),
        severity: Code.optional(),
        _severity: Element.optional(),
        patient: Reference.optional(),
        identifiedDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The date or period when the detected issue was initially identified.'
          )
          .optional(),
        _identifiedDateTime: Element.optional(),
        identifiedPeriod: Period.optional(),
        author: Reference.optional(),
        implicated: z
          .array(Reference)
          .describe(
            'Indicates the resource representing the current activity or proposed activity that is potentially problematic.'
          )
          .optional(),
        evidence: z
          .array(DetectedIssueEvidence)
          .describe(
            'Supporting evidence or manifestations that provide the basis for identifying the detected issue such as a GuidanceResponse or MeasureReport.'
          )
          .optional(),
        detail: z.string().optional(),
        _detail: Element.optional(),
        reference: Uri.optional(),
        _reference: Element.optional(),
        mitigation: z
          .array(DetectedIssueMitigation)
          .describe(
            'Indicates an action that has been taken or is committed to reduce or eliminate the likelihood of the risk identified by the detected issue from manifesting.  Can also reflect an observation of known mitigating factors that may reduce/eliminate the need for any action.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Indicates an actual or potential clinical issue with or between one or more active or proposed clinical actions for a patient; e.g. Drug-drug interaction, Ineffective treatment frequency, Procedure-condition conflict, etc.'
      )
  )
)
export const DetectedIssue = ZDetectedIssue as unknown as IDetectedIssue

Object.defineProperty(DetectedIssue, 'typeName', {
  get: () => 'DetectedIssue',
  enumerable: true,
  configurable: true,
})
