import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Identifier, type TIdentifier } from './Identifier'

export type TClaimRelated = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  claim?: TReference
  relationship?: TCodeableConcept
  reference?: TIdentifier
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClaimRelated extends z.ZodType<TClaimRelated> {
  get typeName(): 'ClaimRelated'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClaimRelated = z.lazy(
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
        claim: Reference.optional(),
        relationship: CodeableConcept.optional(),
        reference: Identifier.optional(),
      })
      .passthrough()
      .describe(
        'A provider issued list of professional services and products which have been provided, or are to be provided, to a patient which is sent to an insurer for reimbursement.'
      )
  )
)
export const ClaimRelated = ZClaimRelated as unknown as IClaimRelated

Object.defineProperty(ClaimRelated, 'typeName', {
  get: () => 'ClaimRelated',
  enumerable: true,
  configurable: true,
})
