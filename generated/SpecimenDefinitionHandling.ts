import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Range, type TRange } from './Range'
import { Duration, type TDuration } from './Duration'
import { Element, type TElement } from './Element'

export type TSpecimenDefinitionHandling = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  temperatureQualifier?: TCodeableConcept
  temperatureRange?: TRange
  maxDuration?: TDuration
  instruction?: string
  _instruction?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISpecimenDefinitionHandling
  extends z.ZodType<TSpecimenDefinitionHandling> {
  get typeName(): 'SpecimenDefinitionHandling'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSpecimenDefinitionHandling = z.lazy(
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
        temperatureQualifier: CodeableConcept.optional(),
        temperatureRange: Range.optional(),
        maxDuration: Duration.optional(),
        instruction: z.string().optional(),
        _instruction: Element.optional(),
      })
      .passthrough()
      .describe('A kind of specimen with associated set of requirements.')
  )
)
export const SpecimenDefinitionHandling =
  ZSpecimenDefinitionHandling as unknown as ISpecimenDefinitionHandling

Object.defineProperty(SpecimenDefinitionHandling, 'typeName', {
  get: () => 'SpecimenDefinitionHandling',
  enumerable: true,
  configurable: true,
})
