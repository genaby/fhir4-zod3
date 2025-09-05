import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'
import { DateTime, type TDateTime } from './DateTime'
import { Element, type TElement } from './Element'

export type TMarketingStatus = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  country?: TCodeableConcept
  jurisdiction?: TCodeableConcept
  status: TCodeableConcept
  dateRange?: TPeriod
  restoreDate?: TDateTime
  _restoreDate?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMarketingStatus extends z.ZodType<TMarketingStatus> {
  get typeName(): 'MarketingStatus'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMarketingStatus = z.lazy(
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
        country: CodeableConcept.optional(),
        jurisdiction: CodeableConcept.optional(),
        status: CodeableConcept,
        dateRange: Period.optional(),
        restoreDate: DateTime.optional(),
        _restoreDate: Element.optional(),
      })
      .passthrough()
      .describe(
        'The marketing status describes the date when a medicinal product is actually put on the market or the date as of which it is no longer available.'
      )
  )
)
export const MarketingStatus = ZMarketingStatus as unknown as IMarketingStatus

Object.defineProperty(MarketingStatus, 'typeName', {
  get: () => 'MarketingStatus',
  enumerable: true,
  configurable: true,
})
