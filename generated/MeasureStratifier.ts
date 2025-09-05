import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Expression, type TExpression } from './Expression'
import { MeasureComponent, type TMeasureComponent } from './MeasureComponent'

export type TMeasureStratifier = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TCodeableConcept
  description?: string
  _description?: TElement
  criteria?: TExpression
  component?: Array<TMeasureComponent>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMeasureStratifier extends z.ZodType<TMeasureStratifier> {
  get typeName(): 'MeasureStratifier'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMeasureStratifier = z.lazy(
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
        code: CodeableConcept.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        criteria: Expression.optional(),
        component: z
          .array(MeasureComponent)
          .describe(
            'A component of the stratifier criteria for the measure report, specified as either the name of a valid CQL expression defined within a referenced library or a valid FHIR Resource Path.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The Measure resource provides the definition of a quality measure.'
      )
  )
)
export const MeasureStratifier =
  ZMeasureStratifier as unknown as IMeasureStratifier

Object.defineProperty(MeasureStratifier, 'typeName', {
  get: () => 'MeasureStratifier',
  enumerable: true,
  configurable: true,
})
