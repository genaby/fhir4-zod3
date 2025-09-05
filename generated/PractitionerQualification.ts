import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'
import { Reference, type TReference } from './Reference'

export type TPractitionerQualification = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: Array<TIdentifier>
  code: TCodeableConcept
  period?: TPeriod
  issuer?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPractitionerQualification
  extends z.ZodType<TPractitionerQualification> {
  get typeName(): 'PractitionerQualification'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPractitionerQualification = z.lazy(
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
        identifier: z
          .array(Identifier)
          .describe(
            "An identifier that applies to this person's qualification in this role."
          )
          .optional(),
        code: CodeableConcept,
        period: Period.optional(),
        issuer: Reference.optional(),
      })
      .passthrough()
      .describe(
        'A person who is directly or indirectly involved in the provisioning of healthcare.'
      )
  )
)
export const PractitionerQualification =
  ZPractitionerQualification as unknown as IPractitionerQualification

Object.defineProperty(PractitionerQualification, 'typeName', {
  get: () => 'PractitionerQualification',
  enumerable: true,
  configurable: true,
})
