import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TExplanationOfBenefitProcessNote = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  number?: number
  _number?: TElement
  type?: TCode
  _type?: TElement
  text?: string
  _text?: TElement
  language?: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExplanationOfBenefitProcessNote
  extends z.ZodType<TExplanationOfBenefitProcessNote> {
  get typeName(): 'ExplanationOfBenefitProcessNote'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExplanationOfBenefitProcessNote = z.lazy(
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
        number: z.number().positive().optional(),
        _number: Element.optional(),
        type: Code.optional(),
        _type: Element.optional(),
        text: z.string().optional(),
        _text: Element.optional(),
        language: CodeableConcept.optional(),
      })
      .passthrough()
      .describe(
        'This resource provides: the claim details; adjudication details from the processing of a Claim; and optionally account balance information, for informing the subscriber of the benefits provided.'
      )
  )
)
export const ExplanationOfBenefitProcessNote =
  ZExplanationOfBenefitProcessNote as unknown as IExplanationOfBenefitProcessNote

Object.defineProperty(ExplanationOfBenefitProcessNote, 'typeName', {
  get: () => 'ExplanationOfBenefitProcessNote',
  enumerable: true,
  configurable: true,
})
