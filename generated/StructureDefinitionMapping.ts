import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Id, type TId } from './Id'
import { Element, type TElement } from './Element'
import { Uri, type TUri } from './Uri'

export type TStructureDefinitionMapping = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identity?: TId
  _identity?: TElement
  uri?: TUri
  _uri?: TElement
  name?: string
  _name?: TElement
  comment?: string
  _comment?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStructureDefinitionMapping
  extends z.ZodType<TStructureDefinitionMapping> {
  get typeName(): 'StructureDefinitionMapping'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStructureDefinitionMapping = z.lazy(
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
        identity: Id.optional(),
        _identity: Element.optional(),
        uri: Uri.optional(),
        _uri: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        comment: z.string().optional(),
        _comment: Element.optional(),
      })
      .passthrough()
      .describe(
        'A definition of a FHIR structure. This resource is used to describe the underlying resources, data types defined in FHIR, and also for describing extensions and constraints on resources and data types.'
      )
  )
)
export const StructureDefinitionMapping =
  ZStructureDefinitionMapping as unknown as IStructureDefinitionMapping

Object.defineProperty(StructureDefinitionMapping, 'typeName', {
  get: () => 'StructureDefinitionMapping',
  enumerable: true,
  configurable: true,
})
