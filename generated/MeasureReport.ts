import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Canonical, type TCanonical } from './Canonical'
import { Reference, type TReference } from './Reference'
import { DateTime, type TDateTime } from './DateTime'
import { Period, type TPeriod } from './Period'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  MeasureReportGroup,
  type TMeasureReportGroup,
} from './MeasureReportGroup'

export type TMeasureReport = {
  resourceType: 'MeasureReport'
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
  identifier?: Array<TIdentifier>
  status?: TCode
  _status?: TElement
  type?: TCode
  _type?: TElement
  measure: TCanonical
  subject?: TReference
  date?: TDateTime
  _date?: TElement
  reporter?: TReference
  period: TPeriod
  improvementNotation?: TCodeableConcept
  group?: Array<TMeasureReportGroup>
  evaluatedResource?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMeasureReport extends z.ZodType<TMeasureReport> {
  get typeName(): 'MeasureReport'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMeasureReport = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('MeasureReport')
          .describe('This is a MeasureReport resource'),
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
        identifier: z
          .array(Identifier)
          .describe(
            'A formal identifier that is used to identify this MeasureReport when it is represented in other formats or referenced in a specification, model, design or an instance.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        type: Code.optional(),
        _type: Element.optional(),
        measure: Canonical,
        subject: Reference.optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
        reporter: Reference.optional(),
        period: Period,
        improvementNotation: CodeableConcept.optional(),
        group: z
          .array(MeasureReportGroup)
          .describe(
            'The results of the calculation, one for each population group in the measure.'
          )
          .optional(),
        evaluatedResource: z
          .array(Reference)
          .describe(
            'A reference to a Bundle containing the Resources that were used in the calculation of this measure.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The MeasureReport resource contains the results of the calculation of a measure; and optionally a reference to the resources involved in that calculation.'
      )
  )
)
export const MeasureReport = ZMeasureReport as unknown as IMeasureReport

Object.defineProperty(MeasureReport, 'typeName', {
  get: () => 'MeasureReport',
  enumerable: true,
  configurable: true,
})
