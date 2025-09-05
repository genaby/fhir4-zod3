import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'
import { Reference, type TReference } from './Reference'

export type TCompositionEvent = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: Array<TCodeableConcept>
  period?: TPeriod
  detail?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICompositionEvent extends z.ZodType<TCompositionEvent> {
  get typeName(): 'CompositionEvent'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCompositionEvent = z.lazy(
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
        code: z
          .array(CodeableConcept)
          .describe(
            'This list of codes represents the main clinical acts, such as a colonoscopy or an appendectomy, being documented. In some cases, the event is inherent in the typeCode, such as a "History and Physical Report" in which the procedure being documented is necessarily a "History and Physical" act.'
          )
          .optional(),
        period: Period.optional(),
        detail: z
          .array(Reference)
          .describe(
            'The description and/or reference of the event(s) being documented. For example, this could be used to document such a colonoscopy or an appendectomy.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A set of healthcare-related information that is assembled together into a single logical package that provides a single coherent statement of meaning, establishes its own context and that has clinical attestation with regard to who is making the statement. A Composition defines the structure and narrative content necessary for a document. However, a Composition alone does not constitute a document. Rather, the Composition must be the first entry in a Bundle where Bundle.type=document, and any other resources referenced from Composition must be included as subsequent entries in the Bundle (for example Patient, Practitioner, Encounter, etc.).'
      )
  )
)
export const CompositionEvent =
  ZCompositionEvent as unknown as ICompositionEvent

Object.defineProperty(CompositionEvent, 'typeName', {
  get: () => 'CompositionEvent',
  enumerable: true,
  configurable: true,
})
