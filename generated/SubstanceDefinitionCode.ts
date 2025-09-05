import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { DateTime, type TDateTime } from './DateTime'
import { Element, type TElement } from './Element'
import { Annotation, type TAnnotation } from './Annotation'
import { Reference, type TReference } from './Reference'

export type TSubstanceDefinitionCode = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TCodeableConcept
  status?: TCodeableConcept
  statusDate?: TDateTime
  _statusDate?: TElement
  note?: Array<TAnnotation>
  source?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISubstanceDefinitionCode
  extends z.ZodType<TSubstanceDefinitionCode> {
  get typeName(): 'SubstanceDefinitionCode'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSubstanceDefinitionCode = z.lazy(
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
        code: CodeableConcept.optional(),
        status: CodeableConcept.optional(),
        statusDate: DateTime.optional(),
        _statusDate: Element.optional(),
        note: z
          .array(Annotation)
          .describe('Any comment can be provided in this field, if necessary.')
          .optional(),
        source: z
          .array(Reference)
          .describe('Supporting literature.')
          .optional(),
      })
      .passthrough()
      .describe(
        'The detailed description of a substance, typically at a level beyond what is used for prescribing.'
      )
  )
)
export const SubstanceDefinitionCode =
  ZSubstanceDefinitionCode as unknown as ISubstanceDefinitionCode

Object.defineProperty(SubstanceDefinitionCode, 'typeName', {
  get: () => 'SubstanceDefinitionCode',
  enumerable: true,
  configurable: true,
})
