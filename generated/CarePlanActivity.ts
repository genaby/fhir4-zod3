import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Annotation, type TAnnotation } from './Annotation'
import { CarePlanDetail, type TCarePlanDetail } from './CarePlanDetail'

export type TCarePlanActivity = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  outcomeCodeableConcept?: Array<TCodeableConcept>
  outcomeReference?: Array<TReference>
  progress?: Array<TAnnotation>
  reference?: TReference
  detail?: TCarePlanDetail
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICarePlanActivity extends z.ZodType<TCarePlanActivity> {
  get typeName(): 'CarePlanActivity'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCarePlanActivity = z.lazy(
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
        outcomeCodeableConcept: z
          .array(CodeableConcept)
          .describe(
            'Identifies the outcome at the point when the status of the activity is assessed.  For example, the outcome of an education activity could be patient understands (or not).'
          )
          .optional(),
        outcomeReference: z
          .array(Reference)
          .describe(
            'Details of the outcome or action resulting from the activity.  The reference to an "event" resource, such as Procedure or Encounter or Observation, is the result/outcome of the activity itself.  The activity can be conveyed using CarePlan.activity.detail OR using the CarePlan.activity.reference (a reference to a “request” resource).'
          )
          .optional(),
        progress: z
          .array(Annotation)
          .describe(
            'Notes about the adherence/status/progress of the activity.'
          )
          .optional(),
        reference: Reference.optional(),
        detail: CarePlanDetail.optional(),
      })
      .passthrough()
      .describe(
        'Describes the intention of how one or more practitioners intend to deliver care for a particular patient, group or community for a period of time, possibly limited to care for a specific condition or set of conditions.'
      )
  )
)
export const CarePlanActivity =
  ZCarePlanActivity as unknown as ICarePlanActivity

Object.defineProperty(CarePlanActivity, 'typeName', {
  get: () => 'CarePlanActivity',
  enumerable: true,
  configurable: true,
})
