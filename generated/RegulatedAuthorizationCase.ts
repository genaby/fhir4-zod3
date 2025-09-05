import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'
import { Element, type TElement } from './Element'

export type TRegulatedAuthorizationCase = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: TIdentifier
  type?: TCodeableConcept
  status?: TCodeableConcept
  datePeriod?: TPeriod
  dateDateTime?: string
  _dateDateTime?: TElement
  application?: Array<TRegulatedAuthorizationCase>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IRegulatedAuthorizationCase
  extends z.ZodType<TRegulatedAuthorizationCase> {
  get typeName(): 'RegulatedAuthorizationCase'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZRegulatedAuthorizationCase = z.lazy(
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
        identifier: Identifier.optional(),
        type: CodeableConcept.optional(),
        status: CodeableConcept.optional(),
        datePeriod: Period.optional(),
        dateDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('Relevant date for this of case.')
          .optional(),
        _dateDateTime: Element.optional(),
        application: z
          .array(RegulatedAuthorizationCase)
          .describe(
            'Applications submitted to obtain a marketing authorization. Steps within the longer running case or procedure.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Regulatory approval, clearance or licencing related to a regulated product, treatment, facility or activity that is cited in a guidance, regulation, rule or legislative act. An example is Market Authorization relating to a Medicinal Product.'
      )
  )
)
export const RegulatedAuthorizationCase =
  ZRegulatedAuthorizationCase as unknown as IRegulatedAuthorizationCase

Object.defineProperty(RegulatedAuthorizationCase, 'typeName', {
  get: () => 'RegulatedAuthorizationCase',
  enumerable: true,
  configurable: true,
})
