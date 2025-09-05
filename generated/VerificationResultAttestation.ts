import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Date, type TDate } from './Date'
import { Element, type TElement } from './Element'
import { Signature, type TSignature } from './Signature'

export type TVerificationResultAttestation = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  who?: TReference
  onBehalfOf?: TReference
  communicationMethod?: TCodeableConcept
  date?: TDate
  _date?: TElement
  sourceIdentityCertificate?: string
  _sourceIdentityCertificate?: TElement
  proxyIdentityCertificate?: string
  _proxyIdentityCertificate?: TElement
  proxySignature?: TSignature
  sourceSignature?: TSignature
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IVerificationResultAttestation
  extends z.ZodType<TVerificationResultAttestation> {
  get typeName(): 'VerificationResultAttestation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZVerificationResultAttestation = z.lazy(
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
        who: Reference.optional(),
        onBehalfOf: Reference.optional(),
        communicationMethod: CodeableConcept.optional(),
        date: Date.optional(),
        _date: Element.optional(),
        sourceIdentityCertificate: z.string().optional(),
        _sourceIdentityCertificate: Element.optional(),
        proxyIdentityCertificate: z.string().optional(),
        _proxyIdentityCertificate: Element.optional(),
        proxySignature: Signature.optional(),
        sourceSignature: Signature.optional(),
      })
      .passthrough()
      .describe(
        'Describes validation requirements, source(s), status and dates for one or more elements.'
      )
  )
)
export const VerificationResultAttestation =
  ZVerificationResultAttestation as unknown as IVerificationResultAttestation

Object.defineProperty(VerificationResultAttestation, 'typeName', {
  get: () => 'VerificationResultAttestation',
  enumerable: true,
  configurable: true,
})
