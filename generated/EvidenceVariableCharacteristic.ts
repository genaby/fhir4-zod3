import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Expression, type TExpression } from './Expression'
import {
  EvidenceVariableTimeFromStart,
  type TEvidenceVariableTimeFromStart,
} from './EvidenceVariableTimeFromStart'
import { Code, type TCode } from './Code'

export type TEvidenceVariableCharacteristic = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  description?: string
  _description?: TElement
  definitionReference?: TReference
  definitionCanonical?: string
  _definitionCanonical?: TElement
  definitionCodeableConcept?: TCodeableConcept
  definitionExpression?: TExpression
  method?: TCodeableConcept
  device?: TReference
  exclude?: boolean
  _exclude?: TElement
  timeFromStart?: TEvidenceVariableTimeFromStart
  groupMeasure?: TCode
  _groupMeasure?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEvidenceVariableCharacteristic
  extends z.ZodType<TEvidenceVariableCharacteristic> {
  get typeName(): 'EvidenceVariableCharacteristic'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEvidenceVariableCharacteristic = z.lazy(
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
        description: z.string().optional(),
        _description: Element.optional(),
        definitionReference: Reference.optional(),
        definitionCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Define members of the evidence element using Codes (such as condition, medication, or observation), Expressions ( using an expression language such as FHIRPath or CQL) or DataRequirements (such as Diabetes diagnosis onset in the last year).'
          )
          .optional(),
        _definitionCanonical: Element.optional(),
        definitionCodeableConcept: CodeableConcept.optional(),
        definitionExpression: Expression.optional(),
        method: CodeableConcept.optional(),
        device: Reference.optional(),
        exclude: z.boolean().optional(),
        _exclude: Element.optional(),
        timeFromStart: EvidenceVariableTimeFromStart.optional(),
        groupMeasure: Code.optional(),
        _groupMeasure: Element.optional(),
      })
      .passthrough()
      .describe(
        'The EvidenceVariable resource describes an element that knowledge (Evidence) is about.'
      )
  )
)
export const EvidenceVariableCharacteristic =
  ZEvidenceVariableCharacteristic as unknown as IEvidenceVariableCharacteristic

Object.defineProperty(EvidenceVariableCharacteristic, 'typeName', {
  get: () => 'EvidenceVariableCharacteristic',
  enumerable: true,
  configurable: true,
})
