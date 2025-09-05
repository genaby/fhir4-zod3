import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TDeviceDefinitionCapability = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type: TCodeableConcept
  description?: Array<TCodeableConcept>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDeviceDefinitionCapability
  extends z.ZodType<TDeviceDefinitionCapability> {
  get typeName(): 'DeviceDefinitionCapability'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDeviceDefinitionCapability = z.lazy(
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
        type: CodeableConcept,
        description: z
          .array(CodeableConcept)
          .describe('Description of capability.')
          .optional(),
      })
      .passthrough()
      .describe(
        'The characteristics, operational status and capabilities of a medical-related component of a medical device.'
      )
  )
)
export const DeviceDefinitionCapability =
  ZDeviceDefinitionCapability as unknown as IDeviceDefinitionCapability

Object.defineProperty(DeviceDefinitionCapability, 'typeName', {
  get: () => 'DeviceDefinitionCapability',
  enumerable: true,
  configurable: true,
})
