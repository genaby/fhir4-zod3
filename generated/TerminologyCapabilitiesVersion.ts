import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import {
  TerminologyCapabilitiesFilter,
  type TTerminologyCapabilitiesFilter,
} from './TerminologyCapabilitiesFilter'

export type TTerminologyCapabilitiesVersion = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: string
  _code?: TElement
  isDefault?: boolean
  _isDefault?: TElement
  compositional?: boolean
  _compositional?: TElement
  language?: Array<TCode>
  _language?: Array<TElement>
  filter?: Array<TTerminologyCapabilitiesFilter>
  property?: Array<TCode>
  _property?: Array<TElement>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITerminologyCapabilitiesVersion
  extends z.ZodType<TTerminologyCapabilitiesVersion> {
  get typeName(): 'TerminologyCapabilitiesVersion'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTerminologyCapabilitiesVersion = z.lazy(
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
        code: z.string().optional(),
        _code: Element.optional(),
        isDefault: z.boolean().optional(),
        _isDefault: Element.optional(),
        compositional: z.boolean().optional(),
        _compositional: Element.optional(),
        language: z
          .array(Code)
          .describe('Language Displays supported.')
          .optional(),
        _language: z
          .array(Element)
          .describe('Extensions for language')
          .optional(),
        filter: z
          .array(TerminologyCapabilitiesFilter)
          .describe('Filter Properties supported.')
          .optional(),
        property: z
          .array(Code)
          .describe('Properties supported for $lookup.')
          .optional(),
        _property: z
          .array(Element)
          .describe('Extensions for property')
          .optional(),
      })
      .passthrough()
      .describe(
        'A TerminologyCapabilities resource documents a set of capabilities (behaviors) of a FHIR Terminology Server that may be used as a statement of actual server functionality or a statement of required or desired server implementation.'
      )
  )
)
export const TerminologyCapabilitiesVersion =
  ZTerminologyCapabilitiesVersion as unknown as ITerminologyCapabilitiesVersion

Object.defineProperty(TerminologyCapabilitiesVersion, 'typeName', {
  get: () => 'TerminologyCapabilitiesVersion',
  enumerable: true,
  configurable: true,
})
