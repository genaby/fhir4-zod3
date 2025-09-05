import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Quantity, type TQuantity } from './Quantity'
import {
  SpecimenDefinitionAdditive,
  type TSpecimenDefinitionAdditive,
} from './SpecimenDefinitionAdditive'

export type TSpecimenDefinitionContainer = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  material?: TCodeableConcept
  type?: TCodeableConcept
  cap?: TCodeableConcept
  description?: string
  _description?: TElement
  capacity?: TQuantity
  minimumVolumeQuantity?: TQuantity
  minimumVolumeString?: string
  _minimumVolumeString?: TElement
  additive?: Array<TSpecimenDefinitionAdditive>
  preparation?: string
  _preparation?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISpecimenDefinitionContainer
  extends z.ZodType<TSpecimenDefinitionContainer> {
  get typeName(): 'SpecimenDefinitionContainer'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSpecimenDefinitionContainer = z.lazy(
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
        material: CodeableConcept.optional(),
        type: CodeableConcept.optional(),
        cap: CodeableConcept.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        capacity: Quantity.optional(),
        minimumVolumeQuantity: Quantity.optional(),
        minimumVolumeString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('The minimum volume to be conditioned in the container.')
          .optional(),
        _minimumVolumeString: Element.optional(),
        additive: z
          .array(SpecimenDefinitionAdditive)
          .describe(
            'Substance introduced in the kind of container to preserve, maintain or enhance the specimen. Examples: Formalin, Citrate, EDTA.'
          )
          .optional(),
        preparation: z.string().optional(),
        _preparation: Element.optional(),
      })
      .passthrough()
      .describe('A kind of specimen with associated set of requirements.')
  )
)
export const SpecimenDefinitionContainer =
  ZSpecimenDefinitionContainer as unknown as ISpecimenDefinitionContainer

Object.defineProperty(SpecimenDefinitionContainer, 'typeName', {
  get: () => 'SpecimenDefinitionContainer',
  enumerable: true,
  configurable: true,
})
