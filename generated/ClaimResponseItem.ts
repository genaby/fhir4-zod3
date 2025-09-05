import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import {
  ClaimResponseAdjudication,
  type TClaimResponseAdjudication,
} from './ClaimResponseAdjudication'
import {
  ClaimResponseDetail,
  type TClaimResponseDetail,
} from './ClaimResponseDetail'

export type TClaimResponseItem = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  itemSequence?: number
  _itemSequence?: TElement
  noteNumber?: Array<number>
  _noteNumber?: Array<TElement>
  adjudication: Array<TClaimResponseAdjudication>
  detail?: Array<TClaimResponseDetail>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClaimResponseItem extends z.ZodType<TClaimResponseItem> {
  get typeName(): 'ClaimResponseItem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClaimResponseItem = z.lazy(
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
        noteNumber: z
          .array(z.number().positive())
          .describe(
            'The numbers associated with notes below which apply to the adjudication of this item.'
          )
          .optional(),
        _noteNumber: z
          .array(Element)
          .describe('Extensions for noteNumber')
          .optional(),
        adjudication: z
          .array(ClaimResponseAdjudication)
          .describe(
            'If this item is a group then the values here are a summary of the adjudication of the detail items. If this item is a simple product or service then this is the result of the adjudication of this item.'
          ),
        detail: z
          .array(ClaimResponseDetail)
          .describe(
            "A claim detail. Either a simple (a product or service) or a 'group' of sub-details which are simple items."
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource provides the adjudication details from the processing of a Claim resource.'
      )
  )
)
export const ClaimResponseItem =
  ZClaimResponseItem as unknown as IClaimResponseItem

Object.defineProperty(ClaimResponseItem, 'typeName', {
  get: () => 'ClaimResponseItem',
  enumerable: true,
  configurable: true,
})
