import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { DateTime, type TDateTime } from './DateTime'
import { Element, type TElement } from './Element'

export type TVerificationResultPrimarySource = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  who?: TReference
  type?: Array<TCodeableConcept>
  communicationMethod?: Array<TCodeableConcept>
  validationStatus?: TCodeableConcept
  validationDate?: TDateTime
  _validationDate?: TElement
  canPushUpdates?: TCodeableConcept
  pushTypeAvailable?: Array<TCodeableConcept>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IVerificationResultPrimarySource
  extends z.ZodType<TVerificationResultPrimarySource> {
  get typeName(): 'VerificationResultPrimarySource'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZVerificationResultPrimarySource = z.lazy(
  cached(() =>
    z
      .object({
        id: z.string().optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the element. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the element and that modifies the understanding of the element in which it is contained and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        who: Reference.optional(),
        type: z
          .array(CodeableConcept)
          .describe(
            'Type of primary source (License Board; Primary Education; Continuing Education; Postal Service; Relationship owner; Registration Authority; legal source; issuing source; authoritative source).'
          )
          .optional(),
        communicationMethod: z
          .array(CodeableConcept)
          .describe(
            'Method for communicating with the primary source (manual; API; Push).'
          )
          .optional(),
        validationStatus: CodeableConcept.optional(),
        validationDate: DateTime.optional(),
        _validationDate: Element.optional(),
        canPushUpdates: CodeableConcept.optional(),
        pushTypeAvailable: z
          .array(CodeableConcept)
          .describe(
            'Type of alerts/updates the primary source can send (specific requested changes; any changes; as defined by source).'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Describes validation requirements, source(s), status and dates for one or more elements.'
      )
  )
)
export const VerificationResultPrimarySource =
  ZVerificationResultPrimarySource as unknown as IVerificationResultPrimarySource

Object.defineProperty(VerificationResultPrimarySource, 'typeName', {
  get: () => 'VerificationResultPrimarySource',
  enumerable: true,
  configurable: true,
})
