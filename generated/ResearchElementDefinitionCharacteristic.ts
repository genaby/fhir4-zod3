import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Expression, type TExpression } from './Expression'
import { DataRequirement, type TDataRequirement } from './DataRequirement'
import { UsageContext, type TUsageContext } from './UsageContext'
import { Period, type TPeriod } from './Period'
import { Duration, type TDuration } from './Duration'
import { Timing, type TTiming } from './Timing'
import { Code, type TCode } from './Code'

export type TResearchElementDefinitionCharacteristic = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  definitionCodeableConcept?: TCodeableConcept
  definitionCanonical?: string
  _definitionCanonical?: TElement
  definitionExpression?: TExpression
  definitionDataRequirement?: TDataRequirement
  usageContext?: Array<TUsageContext>
  exclude?: boolean
  _exclude?: TElement
  unitOfMeasure?: TCodeableConcept
  studyEffectiveDescription?: string
  _studyEffectiveDescription?: TElement
  studyEffectiveDateTime?: string
  _studyEffectiveDateTime?: TElement
  studyEffectivePeriod?: TPeriod
  studyEffectiveDuration?: TDuration
  studyEffectiveTiming?: TTiming
  studyEffectiveTimeFromStart?: TDuration
  studyEffectiveGroupMeasure?: TCode
  _studyEffectiveGroupMeasure?: TElement
  participantEffectiveDescription?: string
  _participantEffectiveDescription?: TElement
  participantEffectiveDateTime?: string
  _participantEffectiveDateTime?: TElement
  participantEffectivePeriod?: TPeriod
  participantEffectiveDuration?: TDuration
  participantEffectiveTiming?: TTiming
  participantEffectiveTimeFromStart?: TDuration
  participantEffectiveGroupMeasure?: TCode
  _participantEffectiveGroupMeasure?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IResearchElementDefinitionCharacteristic
  extends z.ZodType<TResearchElementDefinitionCharacteristic> {
  get typeName(): 'ResearchElementDefinitionCharacteristic'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZResearchElementDefinitionCharacteristic = z.lazy(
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
        definitionCodeableConcept: CodeableConcept.optional(),
        definitionCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Define members of the research element using Codes (such as condition, medication, or observation), Expressions ( using an expression language such as FHIRPath or CQL) or DataRequirements (such as Diabetes diagnosis onset in the last year).'
          )
          .optional(),
        _definitionCanonical: Element.optional(),
        definitionExpression: Expression.optional(),
        definitionDataRequirement: DataRequirement.optional(),
        usageContext: z
          .array(UsageContext)
          .describe(
            'Use UsageContext to define the members of the population, such as Age Ranges, Genders, Settings.'
          )
          .optional(),
        exclude: z.boolean().optional(),
        _exclude: Element.optional(),
        unitOfMeasure: CodeableConcept.optional(),
        studyEffectiveDescription: z.string().optional(),
        _studyEffectiveDescription: Element.optional(),
        studyEffectiveDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('Indicates what effective period the study covers.')
          .optional(),
        _studyEffectiveDateTime: Element.optional(),
        studyEffectivePeriod: Period.optional(),
        studyEffectiveDuration: Duration.optional(),
        studyEffectiveTiming: Timing.optional(),
        studyEffectiveTimeFromStart: Duration.optional(),
        studyEffectiveGroupMeasure: Code.optional(),
        _studyEffectiveGroupMeasure: Element.optional(),
        participantEffectiveDescription: z.string().optional(),
        _participantEffectiveDescription: Element.optional(),
        participantEffectiveDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('Indicates what effective period the study covers.')
          .optional(),
        _participantEffectiveDateTime: Element.optional(),
        participantEffectivePeriod: Period.optional(),
        participantEffectiveDuration: Duration.optional(),
        participantEffectiveTiming: Timing.optional(),
        participantEffectiveTimeFromStart: Duration.optional(),
        participantEffectiveGroupMeasure: Code.optional(),
        _participantEffectiveGroupMeasure: Element.optional(),
      })
      .passthrough()
      .describe(
        'The ResearchElementDefinition resource describes a "PICO" element that knowledge (evidence, assertion, recommendation) is about.'
      )
  )
)
export const ResearchElementDefinitionCharacteristic =
  ZResearchElementDefinitionCharacteristic as unknown as IResearchElementDefinitionCharacteristic

Object.defineProperty(ResearchElementDefinitionCharacteristic, 'typeName', {
  get: () => 'ResearchElementDefinitionCharacteristic',
  enumerable: true,
  configurable: true,
})
