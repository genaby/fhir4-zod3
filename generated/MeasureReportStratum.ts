import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  MeasureReportComponent,
  type TMeasureReportComponent,
} from './MeasureReportComponent'
import {
  MeasureReportPopulation1,
  type TMeasureReportPopulation1,
} from './MeasureReportPopulation1'
import { Quantity, type TQuantity } from './Quantity'

export type TMeasureReportStratum = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  value?: TCodeableConcept
  component?: Array<TMeasureReportComponent>
  population?: Array<TMeasureReportPopulation1>
  measureScore?: TQuantity
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMeasureReportStratum
  extends z.ZodType<TMeasureReportStratum> {
  get typeName(): 'MeasureReportStratum'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMeasureReportStratum = z.lazy(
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
        value: CodeableConcept.optional(),
        component: z
          .array(MeasureReportComponent)
          .describe('A stratifier component value.')
          .optional(),
        population: z
          .array(MeasureReportPopulation1)
          .describe(
            'The populations that make up the stratum, one for each type of population appropriate to the measure.'
          )
          .optional(),
        measureScore: Quantity.optional(),
      })
      .passthrough()
      .describe(
        'The MeasureReport resource contains the results of the calculation of a measure; and optionally a reference to the resources involved in that calculation.'
      )
  )
)
export const MeasureReportStratum =
  ZMeasureReportStratum as unknown as IMeasureReportStratum

Object.defineProperty(MeasureReportStratum, 'typeName', {
  get: () => 'MeasureReportStratum',
  enumerable: true,
  configurable: true,
})
