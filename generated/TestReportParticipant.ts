import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Uri, type TUri } from './Uri'

export type TTestReportParticipant = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCode
  _type?: TElement
  uri?: TUri
  _uri?: TElement
  display?: string
  _display?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestReportParticipant
  extends z.ZodType<TTestReportParticipant> {
  get typeName(): 'TestReportParticipant'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestReportParticipant = z.lazy(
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
        type: Code.optional(),
        _type: Element.optional(),
        uri: Uri.optional(),
        _uri: Element.optional(),
        display: z.string().optional(),
        _display: Element.optional(),
      })
      .passthrough()
      .describe(
        'A summary of information based on the results of executing a TestScript.'
      )
  )
)
export const TestReportParticipant =
  ZTestReportParticipant as unknown as ITestReportParticipant

Object.defineProperty(TestReportParticipant, 'typeName', {
  get: () => 'TestReportParticipant',
  enumerable: true,
  configurable: true,
})
