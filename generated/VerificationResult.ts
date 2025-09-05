import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { DateTime, type TDateTime } from './DateTime'
import { Timing, type TTiming } from './Timing'
import { Date, type TDate } from './Date'
import {
  VerificationResultPrimarySource,
  type TVerificationResultPrimarySource,
} from './VerificationResultPrimarySource'
import {
  VerificationResultAttestation,
  type TVerificationResultAttestation,
} from './VerificationResultAttestation'
import {
  VerificationResultValidator,
  type TVerificationResultValidator,
} from './VerificationResultValidator'

export type TVerificationResult = {
  resourceType: 'VerificationResult'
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
  target?: Array<TReference>
  targetLocation?: Array<string>
  _targetLocation?: Array<TElement>
  need?: TCodeableConcept
  status?: TCode
  _status?: TElement
  statusDate?: TDateTime
  _statusDate?: TElement
  validationType?: TCodeableConcept
  validationProcess?: Array<TCodeableConcept>
  frequency?: TTiming
  lastPerformed?: TDateTime
  _lastPerformed?: TElement
  nextScheduled?: TDate
  _nextScheduled?: TElement
  failureAction?: TCodeableConcept
  primarySource?: Array<TVerificationResultPrimarySource>
  attestation?: TVerificationResultAttestation
  validator?: Array<TVerificationResultValidator>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IVerificationResult extends z.ZodType<TVerificationResult> {
  get typeName(): 'VerificationResult'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZVerificationResult = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('VerificationResult')
          .describe('This is a VerificationResult resource'),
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
        target: z
          .array(Reference)
          .describe('A resource that was validated.')
          .optional(),
        targetLocation: z
          .array(z.string())
          .describe(
            'The fhirpath location(s) within the resource that was validated.'
          )
          .optional(),
        _targetLocation: z
          .array(Element)
          .describe('Extensions for targetLocation')
          .optional(),
        need: CodeableConcept.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusDate: DateTime.optional(),
        _statusDate: Element.optional(),
        validationType: CodeableConcept.optional(),
        validationProcess: z
          .array(CodeableConcept)
          .describe(
            'The primary process by which the target is validated (edit check; value set; primary source; multiple sources; standalone; in context).'
          )
          .optional(),
        frequency: Timing.optional(),
        lastPerformed: DateTime.optional(),
        _lastPerformed: Element.optional(),
        nextScheduled: Date.optional(),
        _nextScheduled: Element.optional(),
        failureAction: CodeableConcept.optional(),
        primarySource: z
          .array(VerificationResultPrimarySource)
          .describe(
            'Information about the primary source(s) involved in validation.'
          )
          .optional(),
        attestation: VerificationResultAttestation.optional(),
        validator: z
          .array(VerificationResultValidator)
          .describe('Information about the entity validating information.')
          .optional(),
      })
      .passthrough()
      .describe(
        'Describes validation requirements, source(s), status and dates for one or more elements.'
      )
  )
)
export const VerificationResult =
  ZVerificationResult as unknown as IVerificationResult

Object.defineProperty(VerificationResult, 'typeName', {
  get: () => 'VerificationResult',
  enumerable: true,
  configurable: true,
})
