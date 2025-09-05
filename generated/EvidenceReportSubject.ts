import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import {
  EvidenceReportCharacteristic,
  type TEvidenceReportCharacteristic,
} from './EvidenceReportCharacteristic'
import { Annotation, type TAnnotation } from './Annotation'

export type TEvidenceReportSubject = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  characteristic?: Array<TEvidenceReportCharacteristic>
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEvidenceReportSubject
  extends z.ZodType<TEvidenceReportSubject> {
  get typeName(): 'EvidenceReportSubject'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEvidenceReportSubject = z.lazy(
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
        characteristic: z
          .array(EvidenceReportCharacteristic)
          .describe('Characteristic.')
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Used for general notes and annotations not coded elsewhere.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The EvidenceReport Resource is a specialized container for a collection of resources and codable concepts, adapted to support compositions of Evidence, EvidenceVariable, and Citation resources and related concepts.'
      )
  )
)
export const EvidenceReportSubject =
  ZEvidenceReportSubject as unknown as IEvidenceReportSubject

Object.defineProperty(EvidenceReportSubject, 'typeName', {
  get: () => 'EvidenceReportSubject',
  enumerable: true,
  configurable: true,
})
