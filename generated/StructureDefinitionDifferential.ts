import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { ElementDefinition, type TElementDefinition } from './ElementDefinition'

export type TStructureDefinitionDifferential = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  element: Array<TElementDefinition>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStructureDefinitionDifferential
  extends z.ZodType<TStructureDefinitionDifferential> {
  get typeName(): 'StructureDefinitionDifferential'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStructureDefinitionDifferential = z.lazy(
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
        element: z
          .array(ElementDefinition)
          .describe(
            'Captures constraints on each element within the resource.'
          ),
      })
      .passthrough()
      .describe(
        'A definition of a FHIR structure. This resource is used to describe the underlying resources, data types defined in FHIR, and also for describing extensions and constraints on resources and data types.'
      )
  )
)
export const StructureDefinitionDifferential =
  ZStructureDefinitionDifferential as unknown as IStructureDefinitionDifferential

Object.defineProperty(StructureDefinitionDifferential, 'typeName', {
  get: () => 'StructureDefinitionDifferential',
  enumerable: true,
  configurable: true,
})
