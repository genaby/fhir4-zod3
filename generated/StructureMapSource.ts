import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Id, type TId } from './Id'
import { Element, type TElement } from './Element'
import { Address, type TAddress } from './Address'
import { Age, type TAge } from './Age'
import { Annotation, type TAnnotation } from './Annotation'
import { Attachment, type TAttachment } from './Attachment'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Coding, type TCoding } from './Coding'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { Count, type TCount } from './Count'
import { Distance, type TDistance } from './Distance'
import { Duration, type TDuration } from './Duration'
import { HumanName, type THumanName } from './HumanName'
import { Identifier, type TIdentifier } from './Identifier'
import { Money, type TMoney } from './Money'
import { Period, type TPeriod } from './Period'
import { Quantity, type TQuantity } from './Quantity'
import { Range, type TRange } from './Range'
import { Ratio, type TRatio } from './Ratio'
import { Reference, type TReference } from './Reference'
import { SampledData, type TSampledData } from './SampledData'
import { Signature, type TSignature } from './Signature'
import { Timing, type TTiming } from './Timing'
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { Contributor, type TContributor } from './Contributor'
import { DataRequirement, type TDataRequirement } from './DataRequirement'
import { Expression, type TExpression } from './Expression'
import {
  ParameterDefinition,
  type TParameterDefinition,
} from './ParameterDefinition'
import { RelatedArtifact, type TRelatedArtifact } from './RelatedArtifact'
import { TriggerDefinition, type TTriggerDefinition } from './TriggerDefinition'
import { UsageContext, type TUsageContext } from './UsageContext'
import { Dosage, type TDosage } from './Dosage'
import { Meta, type TMeta } from './Meta'
import { Code, type TCode } from './Code'

export type TStructureMapSource = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  context?: TId
  _context?: TElement
  min?: number
  _min?: TElement
  max?: string
  _max?: TElement
  type?: string
  _type?: TElement
  defaultValueBase64Binary?: string
  _defaultValueBase64Binary?: TElement
  defaultValueBoolean?: boolean
  _defaultValueBoolean?: TElement
  defaultValueCanonical?: string
  _defaultValueCanonical?: TElement
  defaultValueCode?: string
  _defaultValueCode?: TElement
  defaultValueDate?: string
  _defaultValueDate?: TElement
  defaultValueDateTime?: string
  _defaultValueDateTime?: TElement
  defaultValueDecimal?: number
  _defaultValueDecimal?: TElement
  defaultValueId?: string
  _defaultValueId?: TElement
  defaultValueInstant?: string
  _defaultValueInstant?: TElement
  defaultValueInteger?: number
  _defaultValueInteger?: TElement
  defaultValueMarkdown?: string
  _defaultValueMarkdown?: TElement
  defaultValueOid?: string
  _defaultValueOid?: TElement
  defaultValuePositiveInt?: number
  _defaultValuePositiveInt?: TElement
  defaultValueString?: string
  _defaultValueString?: TElement
  defaultValueTime?: string
  _defaultValueTime?: TElement
  defaultValueUnsignedInt?: number
  _defaultValueUnsignedInt?: TElement
  defaultValueUri?: string
  _defaultValueUri?: TElement
  defaultValueUrl?: string
  _defaultValueUrl?: TElement
  defaultValueUuid?: string
  _defaultValueUuid?: TElement
  defaultValueAddress?: TAddress
  defaultValueAge?: TAge
  defaultValueAnnotation?: TAnnotation
  defaultValueAttachment?: TAttachment
  defaultValueCodeableConcept?: TCodeableConcept
  defaultValueCoding?: TCoding
  defaultValueContactPoint?: TContactPoint
  defaultValueCount?: TCount
  defaultValueDistance?: TDistance
  defaultValueDuration?: TDuration
  defaultValueHumanName?: THumanName
  defaultValueIdentifier?: TIdentifier
  defaultValueMoney?: TMoney
  defaultValuePeriod?: TPeriod
  defaultValueQuantity?: TQuantity
  defaultValueRange?: TRange
  defaultValueRatio?: TRatio
  defaultValueReference?: TReference
  defaultValueSampledData?: TSampledData
  defaultValueSignature?: TSignature
  defaultValueTiming?: TTiming
  defaultValueContactDetail?: TContactDetail
  defaultValueContributor?: TContributor
  defaultValueDataRequirement?: TDataRequirement
  defaultValueExpression?: TExpression
  defaultValueParameterDefinition?: TParameterDefinition
  defaultValueRelatedArtifact?: TRelatedArtifact
  defaultValueTriggerDefinition?: TTriggerDefinition
  defaultValueUsageContext?: TUsageContext
  defaultValueDosage?: TDosage
  defaultValueMeta?: TMeta
  element?: string
  _element?: TElement
  listMode?: TCode
  _listMode?: TElement
  variable?: TId
  _variable?: TElement
  condition?: string
  _condition?: TElement
  check?: string
  _check?: TElement
  logMessage?: string
  _logMessage?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStructureMapSource extends z.ZodType<TStructureMapSource> {
  get typeName(): 'StructureMapSource'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStructureMapSource = z.lazy(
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
        context: Id.optional(),
        _context: Element.optional(),
        min: z.number().int().optional(),
        _min: Element.optional(),
        max: z.string().optional(),
        _max: Element.optional(),
        type: z.string().optional(),
        _type: Element.optional(),
        defaultValueBase64Binary: z
          .string()
          .regex(new RegExp('^(\\s*([0-9a-zA-Z\\+/=]){4}\\s*)+$'))
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueBase64Binary: Element.optional(),
        defaultValueBoolean: z
          .boolean()
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueBoolean: Element.optional(),
        defaultValueCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueCanonical: Element.optional(),
        defaultValueCode: z
          .string()
          .regex(new RegExp('^[^\\s]+(\\s[^\\s]+)*$'))
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueCode: Element.optional(),
        defaultValueDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueDate: Element.optional(),
        defaultValueDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueDateTime: Element.optional(),
        defaultValueDecimal: z
          .number()
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueDecimal: Element.optional(),
        defaultValueId: z
          .string()
          .regex(new RegExp('^[A-Za-z0-9\\-\\.]{1,64}$'))
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueId: Element.optional(),
        defaultValueInstant: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00))$'
            )
          )
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueInstant: Element.optional(),
        defaultValueInteger: z
          .number()
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueInteger: Element.optional(),
        defaultValueMarkdown: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueMarkdown: Element.optional(),
        defaultValueOid: z
          .string()
          .regex(new RegExp('^urn:oid:[0-2](\\.(0|[1-9][0-9]*))+$'))
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueOid: Element.optional(),
        defaultValuePositiveInt: z
          .number()
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValuePositiveInt: Element.optional(),
        defaultValueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueString: Element.optional(),
        defaultValueTime: z
          .string()
          .regex(
            new RegExp(
              '^([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?$'
            )
          )
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueTime: Element.optional(),
        defaultValueUnsignedInt: z
          .number()
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueUnsignedInt: Element.optional(),
        defaultValueUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueUri: Element.optional(),
        defaultValueUrl: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueUrl: Element.optional(),
        defaultValueUuid: z
          .string()
          .regex(
            new RegExp(
              '^urn:uuid:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
            )
          )
          .describe(
            'A value to use if there is no existing value in the source object.'
          )
          .optional(),
        _defaultValueUuid: Element.optional(),
        defaultValueAddress: Address.optional(),
        defaultValueAge: Age.optional(),
        defaultValueAnnotation: Annotation.optional(),
        defaultValueAttachment: Attachment.optional(),
        defaultValueCodeableConcept: CodeableConcept.optional(),
        defaultValueCoding: Coding.optional(),
        defaultValueContactPoint: ContactPoint.optional(),
        defaultValueCount: Count.optional(),
        defaultValueDistance: Distance.optional(),
        defaultValueDuration: Duration.optional(),
        defaultValueHumanName: HumanName.optional(),
        defaultValueIdentifier: Identifier.optional(),
        defaultValueMoney: Money.optional(),
        defaultValuePeriod: Period.optional(),
        defaultValueQuantity: Quantity.optional(),
        defaultValueRange: Range.optional(),
        defaultValueRatio: Ratio.optional(),
        defaultValueReference: Reference.optional(),
        defaultValueSampledData: SampledData.optional(),
        defaultValueSignature: Signature.optional(),
        defaultValueTiming: Timing.optional(),
        defaultValueContactDetail: ContactDetail.optional(),
        defaultValueContributor: Contributor.optional(),
        defaultValueDataRequirement: DataRequirement.optional(),
        defaultValueExpression: Expression.optional(),
        defaultValueParameterDefinition: ParameterDefinition.optional(),
        defaultValueRelatedArtifact: RelatedArtifact.optional(),
        defaultValueTriggerDefinition: TriggerDefinition.optional(),
        defaultValueUsageContext: UsageContext.optional(),
        defaultValueDosage: Dosage.optional(),
        defaultValueMeta: Meta.optional(),
        element: z.string().optional(),
        _element: Element.optional(),
        listMode: Code.optional(),
        _listMode: Element.optional(),
        variable: Id.optional(),
        _variable: Element.optional(),
        condition: z.string().optional(),
        _condition: Element.optional(),
        check: z.string().optional(),
        _check: Element.optional(),
        logMessage: z.string().optional(),
        _logMessage: Element.optional(),
      })
      .passthrough()
      .describe(
        'A Map of relationships between 2 structures that can be used to transform data.'
      )
  )
)
export const StructureMapSource =
  ZStructureMapSource as unknown as IStructureMapSource

Object.defineProperty(StructureMapSource, 'typeName', {
  get: () => 'StructureMapSource',
  enumerable: true,
  configurable: true,
})
