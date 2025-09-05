import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TMeasureReportComponent = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code: TCodeableConcept
  value: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMeasureReportComponent
  extends z.ZodType<TMeasureReportComponent> {
  get typeName(): 'MeasureReportComponent'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMeasureReportComponent = z.lazy(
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
        value: CodeableConcept,
      })
      .passthrough()
      .describe(
        'The MeasureReport resource contains the results of the calculation of a measure; and optionally a reference to the resources involved in that calculation.'
      )
  )
)
export const MeasureReportComponent =
  ZMeasureReportComponent as unknown as IMeasureReportComponent

Object.defineProperty(MeasureReportComponent, 'typeName', {
  get: () => 'MeasureReportComponent',
  enumerable: true,
  configurable: true,
})
