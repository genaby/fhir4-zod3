import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import {
  DataRequirementCodeFilter,
  type TDataRequirementCodeFilter,
} from './DataRequirementCodeFilter'
import {
  DataRequirementDateFilter,
  type TDataRequirementDateFilter,
} from './DataRequirementDateFilter'
import {
  DataRequirementSort,
  type TDataRequirementSort,
} from './DataRequirementSort'

export type TDataRequirement = {
  id?: string
  extension?: Array<TExtension>
  type?: TCode
  _type?: TElement
  profile?: Array<TCanonical>
  subjectCodeableConcept?: TCodeableConcept
  subjectReference?: TReference
  mustSupport?: Array<string>
  _mustSupport?: Array<TElement>
  codeFilter?: Array<TDataRequirementCodeFilter>
  dateFilter?: Array<TDataRequirementDateFilter>
  limit?: number
  _limit?: TElement
  sort?: Array<TDataRequirementSort>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDataRequirement extends z.ZodType<TDataRequirement> {
  get typeName(): 'DataRequirement'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDataRequirement = z.lazy(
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
        type: Code.optional(),
        _type: Element.optional(),
        profile: z
          .array(Canonical)
          .describe(
            'The profile of the required data, specified as the uri of the profile definition.'
          )
          .optional(),
        subjectCodeableConcept: CodeableConcept.optional(),
        subjectReference: Reference.optional(),
        mustSupport: z
          .array(z.string())
          .describe(
            'Indicates that specific elements of the type are referenced by the knowledge module and must be supported by the consumer in order to obtain an effective evaluation. This does not mean that a value is required for this element, only that the consuming system must understand the element and be able to provide values for it if they are available. \n\nThe value of mustSupport SHALL be a FHIRPath resolveable on the type of the DataRequirement. The path SHALL consist only of identifiers, constant indexers, and .resolve() (see the [Simple FHIRPath Profile](fhirpath.html#simple) for full details).'
          )
          .optional(),
        _mustSupport: z
          .array(Element)
          .describe('Extensions for mustSupport')
          .optional(),
        codeFilter: z
          .array(DataRequirementCodeFilter)
          .describe(
            "Code filters specify additional constraints on the data, specifying the value set of interest for a particular element of the data. Each code filter defines an additional constraint on the data, i.e. code filters are AND'ed, not OR'ed."
          )
          .optional(),
        dateFilter: z
          .array(DataRequirementDateFilter)
          .describe(
            "Date filters specify additional constraints on the data in terms of the applicable date range for specific elements. Each date filter specifies an additional constraint on the data, i.e. date filters are AND'ed, not OR'ed."
          )
          .optional(),
        limit: z.number().positive().optional(),
        _limit: Element.optional(),
        sort: z
          .array(DataRequirementSort)
          .describe('Specifies the order of the results to be returned.')
          .optional(),
      })
      .passthrough()
      .describe(
        'Describes a required data item for evaluation in terms of the type of data, and optional code or date-based filters of the data.'
      )
  )
)
export const DataRequirement = ZDataRequirement as unknown as IDataRequirement

Object.defineProperty(DataRequirement, 'typeName', {
  get: () => 'DataRequirement',
  enumerable: true,
  configurable: true,
})
