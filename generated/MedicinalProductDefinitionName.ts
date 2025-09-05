import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  MedicinalProductDefinitionNamePart,
  type TMedicinalProductDefinitionNamePart,
} from './MedicinalProductDefinitionNamePart'
import {
  MedicinalProductDefinitionCountryLanguage,
  type TMedicinalProductDefinitionCountryLanguage,
} from './MedicinalProductDefinitionCountryLanguage'

export type TMedicinalProductDefinitionName = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  productName?: string
  _productName?: TElement
  type?: TCodeableConcept
  namePart?: Array<TMedicinalProductDefinitionNamePart>
  countryLanguage?: Array<TMedicinalProductDefinitionCountryLanguage>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicinalProductDefinitionName
  extends z.ZodType<TMedicinalProductDefinitionName> {
  get typeName(): 'MedicinalProductDefinitionName'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicinalProductDefinitionName = z.lazy(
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
        productName: z.string().optional(),
        _productName: Element.optional(),
        type: CodeableConcept.optional(),
        namePart: z
          .array(MedicinalProductDefinitionNamePart)
          .describe('Coding words or phrases of the name.')
          .optional(),
        countryLanguage: z
          .array(MedicinalProductDefinitionCountryLanguage)
          .describe('Country where the name applies.')
          .optional(),
      })
      .passthrough()
      .describe(
        'Detailed definition of a medicinal product, typically for uses other than direct patient care (e.g. regulatory use, drug catalogs).'
      )
  )
)
export const MedicinalProductDefinitionName =
  ZMedicinalProductDefinitionName as unknown as IMedicinalProductDefinitionName

Object.defineProperty(MedicinalProductDefinitionName, 'typeName', {
  get: () => 'MedicinalProductDefinitionName',
  enumerable: true,
  configurable: true,
})
