import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Element, type TElement } from './Element'
import { Quantity, type TQuantity } from './Quantity'
import { Range, type TRange } from './Range'
import { Period, type TPeriod } from './Period'

export type TEvidenceReportCharacteristic = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code: TCodeableConcept
  valueReference?: TReference
  valueCodeableConcept?: TCodeableConcept
  valueBoolean?: boolean
  _valueBoolean?: TElement
  valueQuantity?: TQuantity
  valueRange?: TRange
  exclude?: boolean
  _exclude?: TElement
  period?: TPeriod
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEvidenceReportCharacteristic
  extends z.ZodType<TEvidenceReportCharacteristic> {
  get typeName(): 'EvidenceReportCharacteristic'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEvidenceReportCharacteristic = z.lazy(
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
        valueReference: Reference.optional(),
        valueCodeableConcept: CodeableConcept.optional(),
        valueBoolean: z.boolean().describe('Characteristic value.').optional(),
        _valueBoolean: Element.optional(),
        valueQuantity: Quantity.optional(),
        valueRange: Range.optional(),
        exclude: z.boolean().optional(),
        _exclude: Element.optional(),
        period: Period.optional(),
      })
      .passthrough()
      .describe(
        'The EvidenceReport Resource is a specialized container for a collection of resources and codable concepts, adapted to support compositions of Evidence, EvidenceVariable, and Citation resources and related concepts.'
      )
  )
)
export const EvidenceReportCharacteristic =
  ZEvidenceReportCharacteristic as unknown as IEvidenceReportCharacteristic

Object.defineProperty(EvidenceReportCharacteristic, 'typeName', {
  get: () => 'EvidenceReportCharacteristic',
  enumerable: true,
  configurable: true,
})
