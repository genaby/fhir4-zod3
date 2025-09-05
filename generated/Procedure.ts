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
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'
import { Age, type TAge } from './Age'
import { Range, type TRange } from './Range'
import {
  ProcedurePerformer,
  type TProcedurePerformer,
} from './ProcedurePerformer'
import { Annotation, type TAnnotation } from './Annotation'
import {
  ProcedureFocalDevice,
  type TProcedureFocalDevice,
} from './ProcedureFocalDevice'

export type TProcedure = {
  resourceType: 'Procedure'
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
  instantiatesCanonical?: Array<TCanonical>
  instantiatesUri?: Array<TUri>
  _instantiatesUri?: Array<TElement>
  basedOn?: Array<TReference>
  partOf?: Array<TReference>
  status?: TCode
  _status?: TElement
  statusReason?: TCodeableConcept
  category?: TCodeableConcept
  code?: TCodeableConcept
  subject: TReference
  encounter?: TReference
  performedDateTime?: string
  _performedDateTime?: TElement
  performedPeriod?: TPeriod
  performedString?: string
  _performedString?: TElement
  performedAge?: TAge
  performedRange?: TRange
  recorder?: TReference
  asserter?: TReference
  performer?: Array<TProcedurePerformer>
  location?: TReference
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  bodySite?: Array<TCodeableConcept>
  outcome?: TCodeableConcept
  report?: Array<TReference>
  complication?: Array<TCodeableConcept>
  complicationDetail?: Array<TReference>
  followUp?: Array<TCodeableConcept>
  note?: Array<TAnnotation>
  focalDevice?: Array<TProcedureFocalDevice>
  usedReference?: Array<TReference>
  usedCode?: Array<TCodeableConcept>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IProcedure extends z.ZodType<TProcedure> {
  get typeName(): 'Procedure'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZProcedure = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Procedure')
          .describe('This is a Procedure resource'),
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
            'Business identifiers assigned to this procedure by the performer or other systems which remain constant as the resource is updated and is propagated from server to server.'
          )
          .optional(),
        instantiatesCanonical: z
          .array(Canonical)
          .describe(
            'The URL pointing to a FHIR-defined protocol, guideline, order set or other definition that is adhered to in whole or in part by this Procedure.'
          )
          .optional(),
        instantiatesUri: z
          .array(Uri)
          .describe(
            'The URL pointing to an externally maintained protocol, guideline, order set or other definition that is adhered to in whole or in part by this Procedure.'
          )
          .optional(),
        _instantiatesUri: z
          .array(Element)
          .describe('Extensions for instantiatesUri')
          .optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'A reference to a resource that contains details of the request for this procedure.'
          )
          .optional(),
        partOf: z
          .array(Reference)
          .describe(
            'A larger event of which this particular procedure is a component or step.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusReason: CodeableConcept.optional(),
        category: CodeableConcept.optional(),
        code: CodeableConcept.optional(),
        subject: Reference,
        encounter: Reference.optional(),
        performedDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'Estimated or actual date, date-time, period, or age when the procedure was performed.  Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.'
          )
          .optional(),
        _performedDateTime: Element.optional(),
        performedPeriod: Period.optional(),
        performedString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Estimated or actual date, date-time, period, or age when the procedure was performed.  Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.'
          )
          .optional(),
        _performedString: Element.optional(),
        performedAge: Age.optional(),
        performedRange: Range.optional(),
        recorder: Reference.optional(),
        asserter: Reference.optional(),
        performer: z
          .array(ProcedurePerformer)
          .describe('Limited to "real" people rather than equipment.')
          .optional(),
        location: Reference.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'The coded reason why the procedure was performed. This may be a coded entity of some type, or may simply be present as text.'
          )
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe('The justification of why the procedure was performed.')
          .optional(),
        bodySite: z
          .array(CodeableConcept)
          .describe(
            'Detailed and structured anatomical location information. Multiple locations are allowed - e.g. multiple punch biopsies of a lesion.'
          )
          .optional(),
        outcome: CodeableConcept.optional(),
        report: z
          .array(Reference)
          .describe(
            'This could be a histology result, pathology report, surgical report, etc.'
          )
          .optional(),
        complication: z
          .array(CodeableConcept)
          .describe(
            "Any complications that occurred during the procedure, or in the immediate post-performance period. These are generally tracked separately from the notes, which will typically describe the procedure itself rather than any 'post procedure' issues."
          )
          .optional(),
        complicationDetail: z
          .array(Reference)
          .describe(
            'Any complications that occurred during the procedure, or in the immediate post-performance period.'
          )
          .optional(),
        followUp: z
          .array(CodeableConcept)
          .describe(
            'If the procedure required specific follow up - e.g. removal of sutures. The follow up may be represented as a simple note or could potentially be more complex, in which case the CarePlan resource can be used.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe('Any other notes and comments about the procedure.')
          .optional(),
        focalDevice: z
          .array(ProcedureFocalDevice)
          .describe(
            'A device that is implanted, removed or otherwise manipulated (calibration, battery replacement, fitting a prosthesis, attaching a wound-vac, etc.) as a focal portion of the Procedure.'
          )
          .optional(),
        usedReference: z
          .array(Reference)
          .describe(
            'Identifies medications, devices and any other substance used as part of the procedure.'
          )
          .optional(),
        usedCode: z
          .array(CodeableConcept)
          .describe(
            'Identifies coded items that were used as part of the procedure.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'An action that is or was performed on or for a patient. This can be a physical intervention like an operation, or less invasive like long term services, counseling, or hypnotherapy.'
      )
  )
)
export const Procedure = ZProcedure as unknown as IProcedure

Object.defineProperty(Procedure, 'typeName', {
  get: () => 'Procedure',
  enumerable: true,
  configurable: true,
})
