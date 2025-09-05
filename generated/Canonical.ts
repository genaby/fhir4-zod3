import { z } from 'zod'

export type TCanonical = string
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICanonical extends z.ZodType<TCanonical> {
  get typeName(): 'Canonical'
}

export const ZCanonical = z
  .string()
  .regex(new RegExp('^\\S*$'))
  .describe('A URI that is a reference to a canonical URL on a FHIR resource')
export const Canonical = ZCanonical as unknown as ICanonical

Object.defineProperty(Canonical, 'typeName', {
  get: () => 'Canonical',
  enumerable: true,
  configurable: true,
})
