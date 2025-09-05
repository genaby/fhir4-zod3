import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Narrative, type TNarrative } from './Narrative'
import { Code, type TCode } from './Code'

export type TCompositionSection = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  title?: string
  _title?: TElement
  code?: TCodeableConcept
  author?: Array<TReference>
  focus?: TReference
  text?: TNarrative
  mode?: TCode
  _mode?: TElement
  orderedBy?: TCodeableConcept
  entry?: Array<TReference>
  emptyReason?: TCodeableConcept
  section?: Array<TCompositionSection>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICompositionSection extends z.ZodType<TCompositionSection> {
  get typeName(): 'CompositionSection'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCompositionSection = z.lazy(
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
        title: z.string().optional(),
        _title: Element.optional(),
        code: CodeableConcept.optional(),
        author: z
          .array(Reference)
          .describe(
            'Identifies who is responsible for the information in this section, not necessarily who typed it in.'
          )
          .optional(),
        focus: Reference.optional(),
        text: Narrative.optional(),
        mode: Code.optional(),
        _mode: Element.optional(),
        orderedBy: CodeableConcept.optional(),
        entry: z
          .array(Reference)
          .describe(
            'A reference to the actual resource from which the narrative in the section is derived.'
          )
          .optional(),
        emptyReason: CodeableConcept.optional(),
        section: z
          .array(CompositionSection)
          .describe('A nested sub-section within this section.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A set of healthcare-related information that is assembled together into a single logical package that provides a single coherent statement of meaning, establishes its own context and that has clinical attestation with regard to who is making the statement. A Composition defines the structure and narrative content necessary for a document. However, a Composition alone does not constitute a document. Rather, the Composition must be the first entry in a Bundle where Bundle.type=document, and any other resources referenced from Composition must be included as subsequent entries in the Bundle (for example Patient, Practitioner, Encounter, etc.).'
      )
  )
)
export const CompositionSection =
  ZCompositionSection as unknown as ICompositionSection

Object.defineProperty(CompositionSection, 'typeName', {
  get: () => 'CompositionSection',
  enumerable: true,
  configurable: true,
})
