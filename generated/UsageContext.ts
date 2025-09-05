import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Coding, type TCoding } from './Coding'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Range, type TRange } from './Range'
import { Reference, type TReference } from './Reference'

export type TUsageContext = {
  id?: string
  extension?: Array<TExtension>
  code: TCoding
  valueCodeableConcept?: TCodeableConcept
  valueQuantity?: TQuantity
  valueRange?: TRange
  valueReference?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IUsageContext extends z.ZodType<TUsageContext> {
  get typeName(): 'UsageContext'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZUsageContext = z.lazy(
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
        code: Coding,
        valueCodeableConcept: CodeableConcept.optional(),
        valueQuantity: Quantity.optional(),
        valueRange: Range.optional(),
        valueReference: Reference.optional(),
      })
      .passthrough()
      .describe(
        'Specifies clinical/business/etc. metadata that can be used to retrieve, index and/or categorize an artifact. This metadata can either be specific to the applicable population (e.g., age category, DRG) or the specific context of care (e.g., venue, care setting, provider of care).'
      )
  )
)
export const UsageContext = ZUsageContext as unknown as IUsageContext

Object.defineProperty(UsageContext, 'typeName', {
  get: () => 'UsageContext',
  enumerable: true,
  configurable: true,
})
