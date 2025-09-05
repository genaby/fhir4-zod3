import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Age, type TAge } from './Age'
import { Range, type TRange } from './Range'
import { Period, type TPeriod } from './Period'
import { Annotation, type TAnnotation } from './Annotation'

export type TFamilyMemberHistoryCondition = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code: TCodeableConcept
  outcome?: TCodeableConcept
  contributedToDeath?: boolean
  _contributedToDeath?: TElement
  onsetAge?: TAge
  onsetRange?: TRange
  onsetPeriod?: TPeriod
  onsetString?: string
  _onsetString?: TElement
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IFamilyMemberHistoryCondition
  extends z.ZodType<TFamilyMemberHistoryCondition> {
  get typeName(): 'FamilyMemberHistoryCondition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZFamilyMemberHistoryCondition = z.lazy(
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
        code: CodeableConcept,
        outcome: CodeableConcept.optional(),
        contributedToDeath: z.boolean().optional(),
        _contributedToDeath: Element.optional(),
        onsetAge: Age.optional(),
        onsetRange: Range.optional(),
        onsetPeriod: Period.optional(),
        onsetString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Either the age of onset, range of approximate age or descriptive string can be recorded.  For conditions with multiple occurrences, this describes the first known occurrence.'
          )
          .optional(),
        _onsetString: Element.optional(),
        note: z
          .array(Annotation)
          .describe(
            'An area where general notes can be placed about this specific condition.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Significant health conditions for a person related to the patient relevant in the context of care for the patient.'
      )
  )
)
export const FamilyMemberHistoryCondition =
  ZFamilyMemberHistoryCondition as unknown as IFamilyMemberHistoryCondition

Object.defineProperty(FamilyMemberHistoryCondition, 'typeName', {
  get: () => 'FamilyMemberHistoryCondition',
  enumerable: true,
  configurable: true,
})
