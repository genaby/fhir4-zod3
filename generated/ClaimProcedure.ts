import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { DateTime, type TDateTime } from './DateTime'
import { Reference, type TReference } from './Reference'

export type TClaimProcedure = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  sequence?: number
  _sequence?: TElement
  type?: Array<TCodeableConcept>
  date?: TDateTime
  _date?: TElement
  procedureCodeableConcept?: TCodeableConcept
  procedureReference?: TReference
  udi?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClaimProcedure extends z.ZodType<TClaimProcedure> {
  get typeName(): 'ClaimProcedure'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClaimProcedure = z.lazy(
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
        sequence: z.number().positive().optional(),
        _sequence: Element.optional(),
        type: z
          .array(CodeableConcept)
          .describe('When the condition was observed or the relative ranking.')
          .optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
        procedureCodeableConcept: CodeableConcept.optional(),
        procedureReference: Reference.optional(),
        udi: z
          .array(Reference)
          .describe('Unique Device Identifiers associated with this line item.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A provider issued list of professional services and products which have been provided, or are to be provided, to a patient which is sent to an insurer for reimbursement.'
      )
  )
)
export const ClaimProcedure = ZClaimProcedure as unknown as IClaimProcedure

Object.defineProperty(ClaimProcedure, 'typeName', {
  get: () => 'ClaimProcedure',
  enumerable: true,
  configurable: true,
})
