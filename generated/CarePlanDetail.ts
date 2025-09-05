import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'
import { Uri, type TUri } from './Uri'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Timing, type TTiming } from './Timing'
import { Period, type TPeriod } from './Period'
import { Quantity, type TQuantity } from './Quantity'

export type TCarePlanDetail = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  kind?: TCode
  _kind?: TElement
  instantiatesCanonical?: Array<TCanonical>
  instantiatesUri?: Array<TUri>
  _instantiatesUri?: Array<TElement>
  code?: TCodeableConcept
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  goal?: Array<TReference>
  status?: TCode
  _status?: TElement
  statusReason?: TCodeableConcept
  doNotPerform?: boolean
  _doNotPerform?: TElement
  scheduledTiming?: TTiming
  scheduledPeriod?: TPeriod
  scheduledString?: string
  _scheduledString?: TElement
  location?: TReference
  performer?: Array<TReference>
  productCodeableConcept?: TCodeableConcept
  productReference?: TReference
  dailyAmount?: TQuantity
  quantity?: TQuantity
  description?: string
  _description?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICarePlanDetail extends z.ZodType<TCarePlanDetail> {
  get typeName(): 'CarePlanDetail'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCarePlanDetail = z.lazy(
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
        kind: Code.optional(),
        _kind: Element.optional(),
        instantiatesCanonical: z
          .array(Canonical)
          .describe(
            'The URL pointing to a FHIR-defined protocol, guideline, questionnaire or other definition that is adhered to in whole or in part by this CarePlan activity.'
          )
          .optional(),
        instantiatesUri: z
          .array(Uri)
          .describe(
            'The URL pointing to an externally maintained protocol, guideline, questionnaire or other definition that is adhered to in whole or in part by this CarePlan activity.'
          )
          .optional(),
        _instantiatesUri: z
          .array(Element)
          .describe('Extensions for instantiatesUri')
          .optional(),
        code: CodeableConcept.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'Provides the rationale that drove the inclusion of this particular activity as part of the plan or the reason why the activity was prohibited.'
          )
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Indicates another resource, such as the health condition(s), whose existence justifies this request and drove the inclusion of this particular activity as part of the plan.'
          )
          .optional(),
        goal: z
          .array(Reference)
          .describe(
            'Internal reference that identifies the goals that this activity is intended to contribute towards meeting.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusReason: CodeableConcept.optional(),
        doNotPerform: z.boolean().optional(),
        _doNotPerform: Element.optional(),
        scheduledTiming: Timing.optional(),
        scheduledPeriod: Period.optional(),
        scheduledString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The period, timing or frequency upon which the described activity is to occur.'
          )
          .optional(),
        _scheduledString: Element.optional(),
        location: Reference.optional(),
        performer: z
          .array(Reference)
          .describe("Identifies who's expected to be involved in the activity.")
          .optional(),
        productCodeableConcept: CodeableConcept.optional(),
        productReference: Reference.optional(),
        dailyAmount: Quantity.optional(),
        quantity: Quantity.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
      })
      .passthrough()
      .describe(
        'Describes the intention of how one or more practitioners intend to deliver care for a particular patient, group or community for a period of time, possibly limited to care for a specific condition or set of conditions.'
      )
  )
)
export const CarePlanDetail = ZCarePlanDetail as unknown as ICarePlanDetail

Object.defineProperty(CarePlanDetail, 'typeName', {
  get: () => 'CarePlanDetail',
  enumerable: true,
  configurable: true,
})
