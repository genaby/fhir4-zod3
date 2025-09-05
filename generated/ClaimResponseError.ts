import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TClaimResponseError = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  itemSequence?: number
  _itemSequence?: TElement
  detailSequence?: number
  _detailSequence?: TElement
  subDetailSequence?: number
  _subDetailSequence?: TElement
  code: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClaimResponseError extends z.ZodType<TClaimResponseError> {
  get typeName(): 'ClaimResponseError'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClaimResponseError = z.lazy(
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
        itemSequence: z.number().positive().optional(),
        _itemSequence: Element.optional(),
        detailSequence: z.number().positive().optional(),
        _detailSequence: Element.optional(),
        subDetailSequence: z.number().positive().optional(),
        _subDetailSequence: Element.optional(),
        code: CodeableConcept,
      })
      .passthrough()
      .describe(
        'This resource provides the adjudication details from the processing of a Claim resource.'
      )
  )
)
export const ClaimResponseError =
  ZClaimResponseError as unknown as IClaimResponseError

Object.defineProperty(ClaimResponseError, 'typeName', {
  get: () => 'ClaimResponseError',
  enumerable: true,
  configurable: true,
})
