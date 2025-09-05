import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'

export type TEncounterLocation = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  location: TReference
  status?: TCode
  _status?: TElement
  physicalType?: TCodeableConcept
  period?: TPeriod
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEncounterLocation extends z.ZodType<TEncounterLocation> {
  get typeName(): 'EncounterLocation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEncounterLocation = z.lazy(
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
        location: Reference,
        status: Code.optional(),
        _status: Element.optional(),
        physicalType: CodeableConcept.optional(),
        period: Period.optional(),
      })
      .passthrough()
      .describe(
        'An interaction between a patient and healthcare provider(s) for the purpose of providing healthcare service(s) or assessing the health status of a patient.'
      )
  )
)
export const EncounterLocation =
  ZEncounterLocation as unknown as IEncounterLocation

Object.defineProperty(EncounterLocation, 'typeName', {
  get: () => 'EncounterLocation',
  enumerable: true,
  configurable: true,
})
