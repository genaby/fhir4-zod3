import { z } from 'zod'
import { Uri, type TUri } from './Uri'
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

export type TExtension = {
  id?: string
  extension?: Array<TExtension>
  url?: TUri
  _url?: TElement
  valueBase64Binary?: string
  _valueBase64Binary?: TElement
  valueBoolean?: boolean
  _valueBoolean?: TElement
  valueCanonical?: string
  _valueCanonical?: TElement
  valueCode?: string
  _valueCode?: TElement
  valueDate?: string
  _valueDate?: TElement
  valueDateTime?: string
  _valueDateTime?: TElement
  valueDecimal?: number
  _valueDecimal?: TElement
  valueId?: string
  _valueId?: TElement
  valueInstant?: string
  _valueInstant?: TElement
  valueInteger?: number
  _valueInteger?: TElement
  valueMarkdown?: string
  _valueMarkdown?: TElement
  valueOid?: string
  _valueOid?: TElement
  valuePositiveInt?: number
  _valuePositiveInt?: TElement
  valueString?: string
  _valueString?: TElement
  valueTime?: string
  _valueTime?: TElement
  valueUnsignedInt?: number
  _valueUnsignedInt?: TElement
  valueUri?: string
  _valueUri?: TElement
  valueUrl?: string
  _valueUrl?: TElement
  valueUuid?: string
  _valueUuid?: TElement
  valueAddress?: TAddress
  valueAge?: TAge
  valueAnnotation?: TAnnotation
  valueAttachment?: TAttachment
  valueCodeableConcept?: TCodeableConcept
  valueCoding?: TCoding
  valueContactPoint?: TContactPoint
  valueCount?: TCount
  valueDistance?: TDistance
  valueDuration?: TDuration
  valueHumanName?: THumanName
  valueIdentifier?: TIdentifier
  valueMoney?: TMoney
  valuePeriod?: TPeriod
  valueQuantity?: TQuantity
  valueRange?: TRange
  valueRatio?: TRatio
  valueReference?: TReference
  valueSampledData?: TSampledData
  valueSignature?: TSignature
  valueTiming?: TTiming
  valueContactDetail?: TContactDetail
  valueContributor?: TContributor
  valueDataRequirement?: TDataRequirement
  valueExpression?: TExpression
  valueParameterDefinition?: TParameterDefinition
  valueRelatedArtifact?: TRelatedArtifact
  valueTriggerDefinition?: TTriggerDefinition
  valueUsageContext?: TUsageContext
  valueDosage?: TDosage
  valueMeta?: TMeta
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExtension extends z.ZodType<TExtension> {
  get typeName(): 'Extension'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExtension = z.lazy(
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
        url: Uri.optional(),
        _url: Element.optional(),
        valueBase64Binary: z
          .string()
          .regex(new RegExp('^(\\s*([0-9a-zA-Z\\+/=]){4}\\s*)+$'))
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueBase64Binary: Element.optional(),
        valueBoolean: z
          .boolean()
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueBoolean: Element.optional(),
        valueCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueCanonical: Element.optional(),
        valueCode: z
          .string()
          .regex(new RegExp('^[^\\s]+(\\s[^\\s]+)*$'))
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueCode: Element.optional(),
        valueDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueDate: Element.optional(),
        valueDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueDateTime: Element.optional(),
        valueDecimal: z
          .number()
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueDecimal: Element.optional(),
        valueId: z
          .string()
          .regex(new RegExp('^[A-Za-z0-9\\-\\.]{1,64}$'))
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueId: Element.optional(),
        valueInstant: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00))$'
            )
          )
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueInstant: Element.optional(),
        valueInteger: z
          .number()
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueInteger: Element.optional(),
        valueMarkdown: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueMarkdown: Element.optional(),
        valueOid: z
          .string()
          .regex(new RegExp('^urn:oid:[0-2](\\.(0|[1-9][0-9]*))+$'))
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueOid: Element.optional(),
        valuePositiveInt: z
          .number()
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valuePositiveInt: Element.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueString: Element.optional(),
        valueTime: z
          .string()
          .regex(
            new RegExp(
              '^([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?$'
            )
          )
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueTime: Element.optional(),
        valueUnsignedInt: z
          .number()
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueUnsignedInt: Element.optional(),
        valueUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueUri: Element.optional(),
        valueUrl: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueUrl: Element.optional(),
        valueUuid: z
          .string()
          .regex(
            new RegExp(
              '^urn:uuid:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
            )
          )
          .describe(
            'Value of extension - must be one of a constrained set of the data types (see [Extensibility](extensibility.html) for a list).'
          )
          .optional(),
        _valueUuid: Element.optional(),
        valueAddress: Address.optional(),
        valueAge: Age.optional(),
        valueAnnotation: Annotation.optional(),
        valueAttachment: Attachment.optional(),
        valueCodeableConcept: CodeableConcept.optional(),
        valueCoding: Coding.optional(),
        valueContactPoint: ContactPoint.optional(),
        valueCount: Count.optional(),
        valueDistance: Distance.optional(),
        valueDuration: Duration.optional(),
        valueHumanName: HumanName.optional(),
        valueIdentifier: Identifier.optional(),
        valueMoney: Money.optional(),
        valuePeriod: Period.optional(),
        valueQuantity: Quantity.optional(),
        valueRange: Range.optional(),
        valueRatio: Ratio.optional(),
        valueReference: Reference.optional(),
        valueSampledData: SampledData.optional(),
        valueSignature: Signature.optional(),
        valueTiming: Timing.optional(),
        valueContactDetail: ContactDetail.optional(),
        valueContributor: Contributor.optional(),
        valueDataRequirement: DataRequirement.optional(),
        valueExpression: Expression.optional(),
        valueParameterDefinition: ParameterDefinition.optional(),
        valueRelatedArtifact: RelatedArtifact.optional(),
        valueTriggerDefinition: TriggerDefinition.optional(),
        valueUsageContext: UsageContext.optional(),
        valueDosage: Dosage.optional(),
        valueMeta: Meta.optional(),
      })
      .passthrough()
      .describe('Optional Extension Element - found in all resources.')
  )
)
export const Extension = ZExtension as unknown as IExtension

Object.defineProperty(Extension, 'typeName', {
  get: () => 'Extension',
  enumerable: true,
  configurable: true,
})
