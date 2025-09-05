import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Identifier, type TIdentifier } from './Identifier'
import {
  ObservationDefinitionQuantitativeDetails,
  type TObservationDefinitionQuantitativeDetails,
} from './ObservationDefinitionQuantitativeDetails'
import {
  ObservationDefinitionQualifiedInterval,
  type TObservationDefinitionQualifiedInterval,
} from './ObservationDefinitionQualifiedInterval'
import { Reference, type TReference } from './Reference'

export type TObservationDefinition = {
  resourceType: 'ObservationDefinition'
  id?: string
  meta?: TMeta
  implicitRules?: TUri
  _implicitRules?: TElement
  language?: TCode
  _language?: TElement
  text?: TNarrative
  contained?: Array<TResourceList>
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  category?: Array<TCodeableConcept>
  code: TCodeableConcept
  identifier?: Array<TIdentifier>
  permittedDataType?: Array<TCode>
  _permittedDataType?: Array<TElement>
  multipleResultsAllowed?: boolean
  _multipleResultsAllowed?: TElement
  method?: TCodeableConcept
  preferredReportName?: string
  _preferredReportName?: TElement
  quantitativeDetails?: TObservationDefinitionQuantitativeDetails
  qualifiedInterval?: Array<TObservationDefinitionQualifiedInterval>
  validCodedValueSet?: TReference
  normalCodedValueSet?: TReference
  abnormalCodedValueSet?: TReference
  criticalCodedValueSet?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IObservationDefinition
  extends z.ZodType<TObservationDefinition> {
  get typeName(): 'ObservationDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZObservationDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ObservationDefinition')
          .describe('This is a ObservationDefinition resource'),
        id: z.string().optional(),
        meta: Meta.optional(),
        implicitRules: Uri.optional(),
        _implicitRules: Element.optional(),
        language: Code.optional(),
        _language: Element.optional(),
        text: Narrative.optional(),
        contained: z
          .array(ResourceList)
          .describe(
            'These resources do not have an independent existence apart from the resource that contains them - they cannot be identified independently, and nor can they have their own independent transaction scope.'
          )
          .optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the resource. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the resource and that modifies the understanding of the element that contains it and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer is allowed to define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        category: z
          .array(CodeableConcept)
          .describe('A code that classifies the general type of observation.')
          .optional(),
        code: CodeableConcept,
        identifier: z
          .array(Identifier)
          .describe(
            'A unique identifier assigned to this ObservationDefinition artifact.'
          )
          .optional(),
        permittedDataType: z
          .array(Code)
          .describe(
            'The data types allowed for the value element of the instance observations conforming to this ObservationDefinition.'
          )
          .optional(),
        _permittedDataType: z
          .array(Element)
          .describe('Extensions for permittedDataType')
          .optional(),
        multipleResultsAllowed: z.boolean().optional(),
        _multipleResultsAllowed: Element.optional(),
        method: CodeableConcept.optional(),
        preferredReportName: z.string().optional(),
        _preferredReportName: Element.optional(),
        quantitativeDetails:
          ObservationDefinitionQuantitativeDetails.optional(),
        qualifiedInterval: z
          .array(ObservationDefinitionQualifiedInterval)
          .describe(
            'Multiple  ranges of results qualified by different contexts for ordinal or continuous observations conforming to this ObservationDefinition.'
          )
          .optional(),
        validCodedValueSet: Reference.optional(),
        normalCodedValueSet: Reference.optional(),
        abnormalCodedValueSet: Reference.optional(),
        criticalCodedValueSet: Reference.optional(),
      })
      .passthrough()
      .describe(
        'Set of definitional characteristics for a kind of observation or measurement produced or consumed by an orderable health care service.'
      )
  )
)
export const ObservationDefinition =
  ZObservationDefinition as unknown as IObservationDefinition

Object.defineProperty(ObservationDefinition, 'typeName', {
  get: () => 'ObservationDefinition',
  enumerable: true,
  configurable: true,
})
