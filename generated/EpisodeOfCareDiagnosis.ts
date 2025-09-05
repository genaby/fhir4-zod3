import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'

export type TEpisodeOfCareDiagnosis = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  condition: TReference
  role?: TCodeableConcept
  rank?: number
  _rank?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEpisodeOfCareDiagnosis
  extends z.ZodType<TEpisodeOfCareDiagnosis> {
  get typeName(): 'EpisodeOfCareDiagnosis'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEpisodeOfCareDiagnosis = z.lazy(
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
        condition: Reference,
        role: CodeableConcept.optional(),
        rank: z.number().positive().optional(),
        _rank: Element.optional(),
      })
      .passthrough()
      .describe(
        'An association between a patient and an organization / healthcare provider(s) during which time encounters may occur. The managing organization assumes a level of responsibility for the patient during this time.'
      )
  )
)
export const EpisodeOfCareDiagnosis =
  ZEpisodeOfCareDiagnosis as unknown as IEpisodeOfCareDiagnosis

Object.defineProperty(EpisodeOfCareDiagnosis, 'typeName', {
  get: () => 'EpisodeOfCareDiagnosis',
  enumerable: true,
  configurable: true,
})
