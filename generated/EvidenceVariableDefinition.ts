import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Annotation, type TAnnotation } from './Annotation'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'

export type TEvidenceVariableDefinition = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  description?: string
  _description?: TElement
  note?: Array<TAnnotation>
  variableRole: TCodeableConcept
  observed?: TReference
  intended?: TReference
  directnessMatch?: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEvidenceVariableDefinition
  extends z.ZodType<TEvidenceVariableDefinition> {
  get typeName(): 'EvidenceVariableDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEvidenceVariableDefinition = z.lazy(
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
        description: z.string().optional(),
        _description: Element.optional(),
        note: z
          .array(Annotation)
          .describe('Footnotes and/or explanatory notes.')
          .optional(),
        variableRole: CodeableConcept,
        observed: Reference.optional(),
        intended: Reference.optional(),
        directnessMatch: CodeableConcept.optional(),
      })
      .passthrough()
      .describe(
        'The Evidence Resource provides a machine-interpretable expression of an evidence concept including the evidence variables (eg population, exposures/interventions, comparators, outcomes, measured variables, confounding variables), the statistics, and the certainty of this evidence.'
      )
  )
)
export const EvidenceVariableDefinition =
  ZEvidenceVariableDefinition as unknown as IEvidenceVariableDefinition

Object.defineProperty(EvidenceVariableDefinition, 'typeName', {
  get: () => 'EvidenceVariableDefinition',
  enumerable: true,
  configurable: true,
})
