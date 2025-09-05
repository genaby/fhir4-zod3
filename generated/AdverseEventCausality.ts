import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'

export type TAdverseEventCausality = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  assessment?: TCodeableConcept
  productRelatedness?: string
  _productRelatedness?: TElement
  author?: TReference
  method?: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAdverseEventCausality
  extends z.ZodType<TAdverseEventCausality> {
  get typeName(): 'AdverseEventCausality'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAdverseEventCausality = z.lazy(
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
        assessment: CodeableConcept.optional(),
        productRelatedness: z.string().optional(),
        _productRelatedness: Element.optional(),
        author: Reference.optional(),
        method: CodeableConcept.optional(),
      })
      .passthrough()
      .describe(
        'Actual or  potential/avoided event causing unintended physical injury resulting from or contributed to by medical care, a research study or other healthcare setting factors that requires additional monitoring, treatment, or hospitalization, or that results in death.'
      )
  )
)
export const AdverseEventCausality =
  ZAdverseEventCausality as unknown as IAdverseEventCausality

Object.defineProperty(AdverseEventCausality, 'typeName', {
  get: () => 'AdverseEventCausality',
  enumerable: true,
  configurable: true,
})
