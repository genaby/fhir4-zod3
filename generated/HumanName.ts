import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Period, type TPeriod } from './Period'

export type THumanName = {
  id?: string
  extension?: Array<TExtension>
  use?:
    | 'usual'
    | 'official'
    | 'temp'
    | 'nickname'
    | 'anonymous'
    | 'old'
    | 'maiden'
  _use?: TElement
  text?: string
  _text?: TElement
  family?: string
  _family?: TElement
  given?: Array<string>
  _given?: Array<TElement>
  prefix?: Array<string>
  _prefix?: Array<TElement>
  suffix?: Array<string>
  _suffix?: Array<TElement>
  period?: TPeriod
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IHumanName extends z.ZodType<THumanName> {
  get typeName(): 'HumanName'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZHumanName = z.lazy(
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
        use: z
          .enum([
            'usual',
            'official',
            'temp',
            'nickname',
            'anonymous',
            'old',
            'maiden',
          ])
          .describe('Identifies the purpose for this name.')
          .optional(),
        _use: Element.optional(),
        text: z.string().optional(),
        _text: Element.optional(),
        family: z.string().optional(),
        _family: Element.optional(),
        given: z.array(z.string()).describe('Given name.').optional(),
        _given: z.array(Element).describe('Extensions for given').optional(),
        prefix: z
          .array(z.string())
          .describe(
            'Part of the name that is acquired as a title due to academic, legal, employment or nobility status, etc. and that appears at the start of the name.'
          )
          .optional(),
        _prefix: z.array(Element).describe('Extensions for prefix').optional(),
        suffix: z
          .array(z.string())
          .describe(
            'Part of the name that is acquired as a title due to academic, legal, employment or nobility status, etc. and that appears at the end of the name.'
          )
          .optional(),
        _suffix: z.array(Element).describe('Extensions for suffix').optional(),
        period: Period.optional(),
      })
      .passthrough()
      .describe("A human's name with the ability to identify parts and usage.")
  )
)
export const HumanName = ZHumanName as unknown as IHumanName

Object.defineProperty(HumanName, 'typeName', {
  get: () => 'HumanName',
  enumerable: true,
  configurable: true,
})
