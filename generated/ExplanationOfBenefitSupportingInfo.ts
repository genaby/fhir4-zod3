import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'
import { Quantity, type TQuantity } from './Quantity'
import { Attachment, type TAttachment } from './Attachment'
import { Reference, type TReference } from './Reference'
import { Coding, type TCoding } from './Coding'

export type TExplanationOfBenefitSupportingInfo = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  sequence?: number
  _sequence?: TElement
  category: TCodeableConcept
  code?: TCodeableConcept
  timingDate?: string
  _timingDate?: TElement
  timingPeriod?: TPeriod
  valueBoolean?: boolean
  _valueBoolean?: TElement
  valueString?: string
  _valueString?: TElement
  valueQuantity?: TQuantity
  valueAttachment?: TAttachment
  valueReference?: TReference
  reason?: TCoding
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExplanationOfBenefitSupportingInfo
  extends z.ZodType<TExplanationOfBenefitSupportingInfo> {
  get typeName(): 'ExplanationOfBenefitSupportingInfo'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExplanationOfBenefitSupportingInfo = z.lazy(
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
        sequence: z.number().positive().optional(),
        _sequence: Element.optional(),
        category: CodeableConcept,
        code: CodeableConcept.optional(),
        timingDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe('The date when or period to which this information refers.')
          .optional(),
        _timingDate: Element.optional(),
        timingPeriod: Period.optional(),
        valueBoolean: z
          .boolean()
          .describe(
            'Additional data or information such as resources, documents, images etc. including references to the data or the actual inclusion of the data.'
          )
          .optional(),
        _valueBoolean: Element.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Additional data or information such as resources, documents, images etc. including references to the data or the actual inclusion of the data.'
          )
          .optional(),
        _valueString: Element.optional(),
        valueQuantity: Quantity.optional(),
        valueAttachment: Attachment.optional(),
        valueReference: Reference.optional(),
        reason: Coding.optional(),
      })
      .passthrough()
      .describe(
        'This resource provides: the claim details; adjudication details from the processing of a Claim; and optionally account balance information, for informing the subscriber of the benefits provided.'
      )
  )
)
export const ExplanationOfBenefitSupportingInfo =
  ZExplanationOfBenefitSupportingInfo as unknown as IExplanationOfBenefitSupportingInfo

Object.defineProperty(ExplanationOfBenefitSupportingInfo, 'typeName', {
  get: () => 'ExplanationOfBenefitSupportingInfo',
  enumerable: true,
  configurable: true,
})
