import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { RelatedArtifact, type TRelatedArtifact } from './RelatedArtifact'
import {
  PlanDefinitionTarget,
  type TPlanDefinitionTarget,
} from './PlanDefinitionTarget'

export type TPlanDefinitionGoal = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  category?: TCodeableConcept
  description: TCodeableConcept
  priority?: TCodeableConcept
  start?: TCodeableConcept
  addresses?: Array<TCodeableConcept>
  documentation?: Array<TRelatedArtifact>
  target?: Array<TPlanDefinitionTarget>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPlanDefinitionGoal extends z.ZodType<TPlanDefinitionGoal> {
  get typeName(): 'PlanDefinitionGoal'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPlanDefinitionGoal = z.lazy(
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
        category: CodeableConcept.optional(),
        description: CodeableConcept,
        priority: CodeableConcept.optional(),
        start: CodeableConcept.optional(),
        addresses: z
          .array(CodeableConcept)
          .describe(
            'Identifies problems, conditions, issues, or concerns the goal is intended to address.'
          )
          .optional(),
        documentation: z
          .array(RelatedArtifact)
          .describe(
            'Didactic or other informational resources associated with the goal that provide further supporting information about the goal. Information resources can include inline text commentary and links to web resources.'
          )
          .optional(),
        target: z
          .array(PlanDefinitionTarget)
          .describe('Indicates what should be done and within what timeframe.')
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource allows for the definition of various types of plans as a sharable, consumable, and executable artifact. The resource is general enough to support the description of a broad range of clinical and non-clinical artifacts such as clinical decision support rules, order sets, protocols, and drug quality specifications.'
      )
  )
)
export const PlanDefinitionGoal =
  ZPlanDefinitionGoal as unknown as IPlanDefinitionGoal

Object.defineProperty(PlanDefinitionGoal, 'typeName', {
  get: () => 'PlanDefinitionGoal',
  enumerable: true,
  configurable: true,
})
