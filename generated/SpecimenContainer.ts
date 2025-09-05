import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Reference, type TReference } from './Reference'

export type TSpecimenContainer = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: Array<TIdentifier>
  description?: string
  _description?: TElement
  type?: TCodeableConcept
  capacity?: TQuantity
  specimenQuantity?: TQuantity
  additiveCodeableConcept?: TCodeableConcept
  additiveReference?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISpecimenContainer extends z.ZodType<TSpecimenContainer> {
  get typeName(): 'SpecimenContainer'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSpecimenContainer = z.lazy(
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
        identifier: z
          .array(Identifier)
          .describe(
            "Id for container. There may be multiple; a manufacturer's bar code, lab assigned identifier, etc. The container ID may differ from the specimen id in some circumstances."
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        type: CodeableConcept.optional(),
        capacity: Quantity.optional(),
        specimenQuantity: Quantity.optional(),
        additiveCodeableConcept: CodeableConcept.optional(),
        additiveReference: Reference.optional(),
      })
      .passthrough()
      .describe('A sample to be used for analysis.')
  )
)
export const SpecimenContainer =
  ZSpecimenContainer as unknown as ISpecimenContainer

Object.defineProperty(SpecimenContainer, 'typeName', {
  get: () => 'SpecimenContainer',
  enumerable: true,
  configurable: true,
})
