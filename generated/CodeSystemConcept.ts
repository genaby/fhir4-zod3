import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import {
  CodeSystemDesignation,
  type TCodeSystemDesignation,
} from './CodeSystemDesignation'
import {
  CodeSystemProperty1,
  type TCodeSystemProperty1,
} from './CodeSystemProperty1'

export type TCodeSystemConcept = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TCode
  _code?: TElement
  display?: string
  _display?: TElement
  definition?: string
  _definition?: TElement
  designation?: Array<TCodeSystemDesignation>
  property?: Array<TCodeSystemProperty1>
  concept?: Array<TCodeSystemConcept>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICodeSystemConcept extends z.ZodType<TCodeSystemConcept> {
  get typeName(): 'CodeSystemConcept'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCodeSystemConcept = z.lazy(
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
        code: Code.optional(),
        _code: Element.optional(),
        display: z.string().optional(),
        _display: Element.optional(),
        definition: z.string().optional(),
        _definition: Element.optional(),
        designation: z
          .array(CodeSystemDesignation)
          .describe(
            'Additional representations for the concept - other languages, aliases, specialized purposes, used for particular purposes, etc.'
          )
          .optional(),
        property: z
          .array(CodeSystemProperty1)
          .describe('A property value for this concept.')
          .optional(),
        concept: z
          .array(CodeSystemConcept)
          .describe(
            'Defines children of a concept to produce a hierarchy of concepts. The nature of the relationships is variable (is-a/contains/categorizes) - see hierarchyMeaning.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The CodeSystem resource is used to declare the existence of and describe a code system or code system supplement and its key properties, and optionally define a part or all of its content.'
      )
  )
)
export const CodeSystemConcept =
  ZCodeSystemConcept as unknown as ICodeSystemConcept

Object.defineProperty(CodeSystemConcept, 'typeName', {
  get: () => 'CodeSystemConcept',
  enumerable: true,
  configurable: true,
})
