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
import { Attachment, type TAttachment } from './Attachment'
import { Annotation, type TAnnotation } from './Annotation'

export type TMedia = {
  resourceType: 'Media'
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
  partOf?: Array<TReference>
  status?: TCode
  _status?: TElement
  type?: TCodeableConcept
  modality?: TCodeableConcept
  view?: TCodeableConcept
  subject?: TReference
  encounter?: TReference
  createdDateTime?: string
  _createdDateTime?: TElement
  createdPeriod?: TPeriod
  issued?: TInstant
  _issued?: TElement
  operator?: TReference
  reasonCode?: Array<TCodeableConcept>
  bodySite?: TCodeableConcept
  deviceName?: string
  _deviceName?: TElement
  device?: TReference
  height?: number
  _height?: TElement
  width?: number
  _width?: TElement
  frames?: number
  _frames?: TElement
  duration?: number
  _duration?: TElement
  content: TAttachment
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedia extends z.ZodType<TMedia> {
  get typeName(): 'Media'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedia = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z.literal('Media').describe('This is a Media resource'),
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
            'Identifiers associated with the image - these may include identifiers for the image itself, identifiers for the context of its collection (e.g. series ids) and context ids such as accession numbers or other workflow identifiers.'
          )
          .optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'A procedure that is fulfilled in whole or in part by the creation of this media.'
          )
          .optional(),
        partOf: z
          .array(Reference)
          .describe(
            'A larger event of which this particular event is a component or step.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        type: CodeableConcept.optional(),
        modality: CodeableConcept.optional(),
        view: CodeableConcept.optional(),
        subject: Reference.optional(),
        encounter: Reference.optional(),
        createdDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('The date and time(s) at which the media was collected.')
          .optional(),
        _createdDateTime: Element.optional(),
        createdPeriod: Period.optional(),
        issued: Instant.optional(),
        _issued: Element.optional(),
        operator: Reference.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'Describes why the event occurred in coded or textual form.'
          )
          .optional(),
        bodySite: CodeableConcept.optional(),
        deviceName: z.string().optional(),
        _deviceName: Element.optional(),
        device: Reference.optional(),
        height: z.number().positive().optional(),
        _height: Element.optional(),
        width: z.number().positive().optional(),
        _width: Element.optional(),
        frames: z.number().positive().optional(),
        _frames: Element.optional(),
        duration: z.number().optional(),
        _duration: Element.optional(),
        content: Attachment,
        note: z
          .array(Annotation)
          .describe(
            'Comments made about the media by the performer, subject or other participants.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A photo, video, or audio recording acquired or used in healthcare. The actual content may be inline or provided by direct reference.'
      )
  )
)
export const Media = ZMedia as unknown as IMedia

Object.defineProperty(Media, 'typeName', {
  get: () => 'Media',
  enumerable: true,
  configurable: true,
})
