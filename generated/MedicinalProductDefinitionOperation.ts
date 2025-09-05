import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableReference, type TCodeableReference } from './CodeableReference'
import { Period, type TPeriod } from './Period'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TMedicinalProductDefinitionOperation = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCodeableReference
  effectiveDate?: TPeriod
  organization?: Array<TReference>
  authorization?: TReference
  confidentialityIndicator?: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicinalProductDefinitionOperation
  extends z.ZodType<TMedicinalProductDefinitionOperation> {
  get typeName(): 'MedicinalProductDefinitionOperation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicinalProductDefinitionOperation = z.lazy(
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
        type: CodeableReference.optional(),
        effectiveDate: Period.optional(),
        organization: z
          .array(Reference)
          .describe(
            'The organization or establishment responsible for (or associated with) the particular process or step, examples include the manufacturer, importer, agent.'
          )
          .optional(),
        authorization: Reference.optional(),
        confidentialityIndicator: CodeableConcept.optional(),
      })
      .passthrough()
      .describe(
        'Detailed definition of a medicinal product, typically for uses other than direct patient care (e.g. regulatory use, drug catalogs).'
      )
  )
)
export const MedicinalProductDefinitionOperation =
  ZMedicinalProductDefinitionOperation as unknown as IMedicinalProductDefinitionOperation

Object.defineProperty(MedicinalProductDefinitionOperation, 'typeName', {
  get: () => 'MedicinalProductDefinitionOperation',
  enumerable: true,
  configurable: true,
})
