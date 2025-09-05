import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'

export type TContractContext = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  reference?: TReference
  code?: Array<TCodeableConcept>
  text?: string
  _text?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IContractContext extends z.ZodType<TContractContext> {
  get typeName(): 'ContractContext'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZContractContext = z.lazy(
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
        reference: Reference.optional(),
        code: z
          .array(CodeableConcept)
          .describe(
            'Coded representation of the context generally or of the Referenced entity, such as the asset holder type or location.'
          )
          .optional(),
        text: z.string().optional(),
        _text: Element.optional(),
      })
      .passthrough()
      .describe(
        'Legally enforceable, formally recorded unilateral or bilateral directive i.e., a policy or agreement.'
      )
  )
)
export const ContractContext = ZContractContext as unknown as IContractContext

Object.defineProperty(ContractContext, 'typeName', {
  get: () => 'ContractContext',
  enumerable: true,
  configurable: true,
})
