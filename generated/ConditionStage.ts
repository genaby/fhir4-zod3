import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'

export type TConditionStage = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  summary?: TCodeableConcept
  assessment?: Array<TReference>
  type?: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IConditionStage extends z.ZodType<TConditionStage> {
  get typeName(): 'ConditionStage'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZConditionStage = z.lazy(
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
        summary: CodeableConcept.optional(),
        assessment: z
          .array(Reference)
          .describe(
            'Reference to a formal record of the evidence on which the staging assessment is based.'
          )
          .optional(),
        type: CodeableConcept.optional(),
      })
      .passthrough()
      .describe(
        'A clinical condition, problem, diagnosis, or other event, situation, issue, or clinical concept that has risen to a level of concern.'
      )
  )
)
export const ConditionStage = ZConditionStage as unknown as IConditionStage

Object.defineProperty(ConditionStage, 'typeName', {
  get: () => 'ConditionStage',
  enumerable: true,
  configurable: true,
})
