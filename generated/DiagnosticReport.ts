import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'
import { Instant, type TInstant } from './Instant'
import {
  DiagnosticReportMedia,
  type TDiagnosticReportMedia,
} from './DiagnosticReportMedia'
import { Attachment, type TAttachment } from './Attachment'

export type TDiagnosticReport = {
  resourceType: 'DiagnosticReport'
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
  basedOn?: Array<TReference>
  status?: TCode
  _status?: TElement
  category?: Array<TCodeableConcept>
  code: TCodeableConcept
  subject?: TReference
  encounter?: TReference
  effectiveDateTime?: string
  _effectiveDateTime?: TElement
  effectivePeriod?: TPeriod
  issued?: TInstant
  _issued?: TElement
  performer?: Array<TReference>
  resultsInterpreter?: Array<TReference>
  specimen?: Array<TReference>
  result?: Array<TReference>
  imagingStudy?: Array<TReference>
  media?: Array<TDiagnosticReportMedia>
  conclusion?: string
  _conclusion?: TElement
  conclusionCode?: Array<TCodeableConcept>
  presentedForm?: Array<TAttachment>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDiagnosticReport extends z.ZodType<TDiagnosticReport> {
  get typeName(): 'DiagnosticReport'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDiagnosticReport = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('DiagnosticReport')
          .describe('This is a DiagnosticReport resource'),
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
            'Identifiers assigned to this report by the performer or other systems.'
          )
          .optional(),
        basedOn: z
          .array(Reference)
          .describe('Details concerning a service requested.')
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'A code that classifies the clinical discipline, department or diagnostic service that created the report (e.g. cardiology, biochemistry, hematology, MRI). This is used for searching, sorting and display purposes.'
          )
          .optional(),
        code: CodeableConcept,
        subject: Reference.optional(),
        encounter: Reference.optional(),
        effectiveDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The time or time-period the observed values are related to. When the subject of the report is a patient, this is usually either the time of the procedure or of specimen collection(s), but very often the source of the date/time is not known, only the date/time itself.'
          )
          .optional(),
        _effectiveDateTime: Element.optional(),
        effectivePeriod: Period.optional(),
        issued: Instant.optional(),
        _issued: Element.optional(),
        performer: z
          .array(Reference)
          .describe(
            'The diagnostic service that is responsible for issuing the report.'
          )
          .optional(),
        resultsInterpreter: z
          .array(Reference)
          .describe(
            "The practitioner or organization that is responsible for the report's conclusions and interpretations."
          )
          .optional(),
        specimen: z
          .array(Reference)
          .describe(
            'Details about the specimens on which this diagnostic report is based.'
          )
          .optional(),
        result: z
          .array(Reference)
          .describe(
            '[Observations](observation.html)  that are part of this diagnostic report.'
          )
          .optional(),
        imagingStudy: z
          .array(Reference)
          .describe(
            'One or more links to full details of any imaging performed during the diagnostic investigation. Typically, this is imaging performed by DICOM enabled modalities, but this is not required. A fully enabled PACS viewer can use this information to provide views of the source images.'
          )
          .optional(),
        media: z
          .array(DiagnosticReportMedia)
          .describe(
            'A list of key images associated with this report. The images are generally created during the diagnostic process, and may be directly of the patient, or of treated specimens (i.e. slides of interest).'
          )
          .optional(),
        conclusion: z.string().optional(),
        _conclusion: Element.optional(),
        conclusionCode: z
          .array(CodeableConcept)
          .describe(
            'One or more codes that represent the summary conclusion (interpretation/impression) of the diagnostic report.'
          )
          .optional(),
        presentedForm: z
          .array(Attachment)
          .describe(
            'Rich text representation of the entire result as issued by the diagnostic service. Multiple formats are allowed but they SHALL be semantically equivalent.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The findings and interpretation of diagnostic  tests performed on patients, groups of patients, devices, and locations, and/or specimens derived from these. The report includes clinical context such as requesting and provider information, and some mix of atomic results, images, textual and coded interpretations, and formatted representation of diagnostic reports.'
      )
  )
)
export const DiagnosticReport =
  ZDiagnosticReport as unknown as IDiagnosticReport

Object.defineProperty(DiagnosticReport, 'typeName', {
  get: () => 'DiagnosticReport',
  enumerable: true,
  configurable: true,
})
