import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Coding, type TCoding } from './Coding'
import { Reference, type TReference } from './Reference'
import { DateTime, type TDateTime } from './DateTime'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Annotation, type TAnnotation } from './Annotation'
import {
  ImagingStudySeries,
  type TImagingStudySeries,
} from './ImagingStudySeries'

export type TImagingStudy = {
  resourceType: 'ImagingStudy'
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
  modality?: Array<TCoding>
  subject: TReference
  encounter?: TReference
  started?: TDateTime
  _started?: TElement
  basedOn?: Array<TReference>
  referrer?: TReference
  interpreter?: Array<TReference>
  endpoint?: Array<TReference>
  numberOfSeries?: TUnsignedInt
  _numberOfSeries?: TElement
  numberOfInstances?: TUnsignedInt
  _numberOfInstances?: TElement
  procedureReference?: TReference
  procedureCode?: Array<TCodeableConcept>
  location?: TReference
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  note?: Array<TAnnotation>
  description?: string
  _description?: TElement
  series?: Array<TImagingStudySeries>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImagingStudy extends z.ZodType<TImagingStudy> {
  get typeName(): 'ImagingStudy'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImagingStudy = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ImagingStudy')
          .describe('This is a ImagingStudy resource'),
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
            'Identifiers for the ImagingStudy such as DICOM Study Instance UID, and Accession Number.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        modality: z
          .array(Coding)
          .describe(
            'A list of all the series.modality values that are actual acquisition modalities, i.e. those in the DICOM Context Group 29 (value set OID 1.2.840.10008.6.1.19).'
          )
          .optional(),
        subject: Reference,
        encounter: Reference.optional(),
        started: DateTime.optional(),
        _started: Element.optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'A list of the diagnostic requests that resulted in this imaging study being performed.'
          )
          .optional(),
        referrer: Reference.optional(),
        interpreter: z
          .array(Reference)
          .describe(
            'Who read the study and interpreted the images or other content.'
          )
          .optional(),
        endpoint: z
          .array(Reference)
          .describe(
            'The network service providing access (e.g., query, view, or retrieval) for the study. See implementation notes for information about using DICOM endpoints. A study-level endpoint applies to each series in the study, unless overridden by a series-level endpoint with the same Endpoint.connectionType.'
          )
          .optional(),
        numberOfSeries: UnsignedInt.optional(),
        _numberOfSeries: Element.optional(),
        numberOfInstances: UnsignedInt.optional(),
        _numberOfInstances: Element.optional(),
        procedureReference: Reference.optional(),
        procedureCode: z
          .array(CodeableConcept)
          .describe('The code for the performed procedure type.')
          .optional(),
        location: Reference.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'Description of clinical condition indicating why the ImagingStudy was requested.'
          )
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Indicates another resource whose existence justifies this Study.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Per the recommended DICOM mapping, this element is derived from the Study Description attribute (0008,1030). Observations or findings about the imaging study should be recorded in another resource, e.g. Observation, and not in this element.'
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        series: z
          .array(ImagingStudySeries)
          .describe(
            'Each study has one or more series of images or other content.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Representation of the content produced in a DICOM imaging study. A study comprises a set of series, each of which includes a set of Service-Object Pair Instances (SOP Instances - images or other data) acquired or produced in a common context.  A series is of only one modality (e.g. X-ray, CT, MR, ultrasound), but a study may have multiple series of different modalities.'
      )
  )
)
export const ImagingStudy = ZImagingStudy as unknown as IImagingStudy

Object.defineProperty(ImagingStudy, 'typeName', {
  get: () => 'ImagingStudy',
  enumerable: true,
  configurable: true,
})
