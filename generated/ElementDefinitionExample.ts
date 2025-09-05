import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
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

export type TElementDefinitionExample = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  label?: string
  _label?: TElement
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
export interface IElementDefinitionExample
  extends z.ZodType<TElementDefinitionExample> {
  get typeName(): 'ElementDefinitionExample'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZElementDefinitionExample = z.lazy(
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
        label: z.string().optional(),
        _label: Element.optional(),
        valueBase64Binary: z
          .string()
          .regex(new RegExp('^(\\s*([0-9a-zA-Z\\+/=]){4}\\s*)+$'))
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valueBase64Binary: Element.optional(),
        valueBoolean: z
          .boolean()
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valueBoolean: Element.optional(),
        valueCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valueCanonical: Element.optional(),
        valueCode: z
          .string()
          .regex(new RegExp('^[^\\s]+(\\s[^\\s]+)*$'))
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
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
            'The actual value for the element, which must be one of the types allowed for this element.'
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
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valueDateTime: Element.optional(),
        valueDecimal: z
          .number()
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valueDecimal: Element.optional(),
        valueId: z
          .string()
          .regex(new RegExp('^[A-Za-z0-9\\-\\.]{1,64}$'))
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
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
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valueInstant: Element.optional(),
        valueInteger: z
          .number()
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valueInteger: Element.optional(),
        valueMarkdown: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valueMarkdown: Element.optional(),
        valueOid: z
          .string()
          .regex(new RegExp('^urn:oid:[0-2](\\.(0|[1-9][0-9]*))+$'))
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valueOid: Element.optional(),
        valuePositiveInt: z
          .number()
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valuePositiveInt: Element.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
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
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valueTime: Element.optional(),
        valueUnsignedInt: z
          .number()
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valueUnsignedInt: Element.optional(),
        valueUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
          )
          .optional(),
        _valueUri: Element.optional(),
        valueUrl: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'The actual value for the element, which must be one of the types allowed for this element.'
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
            'The actual value for the element, which must be one of the types allowed for this element.'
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
      .describe(
        'Captures constraints on each element within the resource, profile, or extension.'
      )
  )
)
export const ElementDefinitionExample =
  ZElementDefinitionExample as unknown as IElementDefinitionExample

Object.defineProperty(ElementDefinitionExample, 'typeName', {
  get: () => 'ElementDefinitionExample',
  enumerable: true,
  configurable: true,
})
