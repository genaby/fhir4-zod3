import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Ratio, type TRatio } from './Ratio'
import {
  MedicationIngredient,
  type TMedicationIngredient,
} from './MedicationIngredient'
import { MedicationBatch, type TMedicationBatch } from './MedicationBatch'

export type TMedication = {
  resourceType: 'Medication'
  id?: string
  meta?: TMeta
  implicitRules?: TUri
  _implicitRules?: TElement
  language?: TCode
  _language?: TElement
  text?: TNarrative
  contained?: Array<TResourceList>
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: Array<TIdentifier>
  code?: TCodeableConcept
  status?: TCode
  _status?: TElement
  manufacturer?: TReference
  form?: TCodeableConcept
  amount?: TRatio
  ingredient?: Array<TMedicationIngredient>
  batch?: TMedicationBatch
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedication extends z.ZodType<TMedication> {
  get typeName(): 'Medication'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedication = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Medication')
          .describe('This is a Medication resource'),
        id: z.string().optional(),
        meta: Meta.optional(),
        implicitRules: Uri.optional(),
        _implicitRules: Element.optional(),
        language: Code.optional(),
        _language: Element.optional(),
        text: Narrative.optional(),
        contained: z
          .array(ResourceList)
          .describe(
            'These resources do not have an independent existence apart from the resource that contains them - they cannot be identified independently, and nor can they have their own independent transaction scope.'
          )
          .optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the resource. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the resource and that modifies the understanding of the element that contains it and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer is allowed to define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        identifier: z
          .array(Identifier)
          .describe('Business identifier for this medication.')
          .optional(),
        code: CodeableConcept.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        manufacturer: Reference.optional(),
        form: CodeableConcept.optional(),
        amount: Ratio.optional(),
        ingredient: z
          .array(MedicationIngredient)
          .describe(
            'Identifies a particular constituent of interest in the product.'
          )
          .optional(),
        batch: MedicationBatch.optional(),
      })
      .passthrough()
      .describe(
        'This resource is primarily used for the identification and definition of a medication for the purposes of prescribing, dispensing, and administering a medication as well as for making statements about medication use.'
      )
  )
)
export const Medication = ZMedication as unknown as IMedication

Object.defineProperty(Medication, 'typeName', {
  get: () => 'Medication',
  enumerable: true,
  configurable: true,
})
