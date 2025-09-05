import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'
import { DateTime, type TDateTime } from './DateTime'

export type TConsentVerification = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  verified?: boolean
  _verified?: TElement
  verifiedWith?: TReference
  verificationDate?: TDateTime
  _verificationDate?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IConsentVerification extends z.ZodType<TConsentVerification> {
  get typeName(): 'ConsentVerification'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZConsentVerification = z.lazy(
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
        verified: z.boolean().optional(),
        _verified: Element.optional(),
        verifiedWith: Reference.optional(),
        verificationDate: DateTime.optional(),
        _verificationDate: Element.optional(),
      })
      .passthrough()
      .describe(
        'A record of a healthcare consumer’s  choices, which permits or denies identified recipient(s) or recipient role(s) to perform one or more actions within a given policy context, for specific purposes and periods of time.'
      )
  )
)
export const ConsentVerification =
  ZConsentVerification as unknown as IConsentVerification

Object.defineProperty(ConsentVerification, 'typeName', {
  get: () => 'ConsentVerification',
  enumerable: true,
  configurable: true,
})
