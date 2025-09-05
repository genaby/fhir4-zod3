import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Coding, type TCoding } from './Coding'
import {
  ElementDefinitionSlicing,
  type TElementDefinitionSlicing,
} from './ElementDefinitionSlicing'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'
import {
  ElementDefinitionBase,
  type TElementDefinitionBase,
} from './ElementDefinitionBase'
import { Uri, type TUri } from './Uri'
import {
  ElementDefinitionType,
  type TElementDefinitionType,
} from './ElementDefinitionType'
import { Address, type TAddress } from './Address'
import { Age, type TAge } from './Age'
import { Annotation, type TAnnotation } from './Annotation'
import { Attachment, type TAttachment } from './Attachment'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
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
import {
  ElementDefinitionExample,
  type TElementDefinitionExample,
} from './ElementDefinitionExample'
import { Id, type TId } from './Id'
import {
  ElementDefinitionConstraint,
  type TElementDefinitionConstraint,
} from './ElementDefinitionConstraint'
import {
  ElementDefinitionBinding,
  type TElementDefinitionBinding,
} from './ElementDefinitionBinding'
import {
  ElementDefinitionMapping,
  type TElementDefinitionMapping,
} from './ElementDefinitionMapping'

export type TElementDefinition = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  path?: string
  _path?: TElement
  representation?: Array<
    'xmlAttr' | 'xmlText' | 'typeAttr' | 'cdaText' | 'xhtml'
  >
  _representation?: Array<TElement>
  sliceName?: string
  _sliceName?: TElement
  sliceIsConstraining?: boolean
  _sliceIsConstraining?: TElement
  label?: string
  _label?: TElement
  code?: Array<TCoding>
  slicing?: TElementDefinitionSlicing
  short?: string
  _short?: TElement
  definition?: string
  _definition?: TElement
  comment?: string
  _comment?: TElement
  requirements?: string
  _requirements?: TElement
  alias?: Array<string>
  _alias?: Array<TElement>
  min?: TUnsignedInt
  _min?: TElement
  max?: string
  _max?: TElement
  base?: TElementDefinitionBase
  contentReference?: TUri
  _contentReference?: TElement
  type?: Array<TElementDefinitionType>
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
  meaningWhenMissing?: string
  _meaningWhenMissing?: TElement
  orderMeaning?: string
  _orderMeaning?: TElement
  fixedBase64Binary?: string
  _fixedBase64Binary?: TElement
  fixedBoolean?: boolean
  _fixedBoolean?: TElement
  fixedCanonical?: string
  _fixedCanonical?: TElement
  fixedCode?: string
  _fixedCode?: TElement
  fixedDate?: string
  _fixedDate?: TElement
  fixedDateTime?: string
  _fixedDateTime?: TElement
  fixedDecimal?: number
  _fixedDecimal?: TElement
  fixedId?: string
  _fixedId?: TElement
  fixedInstant?: string
  _fixedInstant?: TElement
  fixedInteger?: number
  _fixedInteger?: TElement
  fixedMarkdown?: string
  _fixedMarkdown?: TElement
  fixedOid?: string
  _fixedOid?: TElement
  fixedPositiveInt?: number
  _fixedPositiveInt?: TElement
  fixedString?: string
  _fixedString?: TElement
  fixedTime?: string
  _fixedTime?: TElement
  fixedUnsignedInt?: number
  _fixedUnsignedInt?: TElement
  fixedUri?: string
  _fixedUri?: TElement
  fixedUrl?: string
  _fixedUrl?: TElement
  fixedUuid?: string
  _fixedUuid?: TElement
  fixedAddress?: TAddress
  fixedAge?: TAge
  fixedAnnotation?: TAnnotation
  fixedAttachment?: TAttachment
  fixedCodeableConcept?: TCodeableConcept
  fixedCoding?: TCoding
  fixedContactPoint?: TContactPoint
  fixedCount?: TCount
  fixedDistance?: TDistance
  fixedDuration?: TDuration
  fixedHumanName?: THumanName
  fixedIdentifier?: TIdentifier
  fixedMoney?: TMoney
  fixedPeriod?: TPeriod
  fixedQuantity?: TQuantity
  fixedRange?: TRange
  fixedRatio?: TRatio
  fixedReference?: TReference
  fixedSampledData?: TSampledData
  fixedSignature?: TSignature
  fixedTiming?: TTiming
  fixedContactDetail?: TContactDetail
  fixedContributor?: TContributor
  fixedDataRequirement?: TDataRequirement
  fixedExpression?: TExpression
  fixedParameterDefinition?: TParameterDefinition
  fixedRelatedArtifact?: TRelatedArtifact
  fixedTriggerDefinition?: TTriggerDefinition
  fixedUsageContext?: TUsageContext
  fixedDosage?: TDosage
  fixedMeta?: TMeta
  patternBase64Binary?: string
  _patternBase64Binary?: TElement
  patternBoolean?: boolean
  _patternBoolean?: TElement
  patternCanonical?: string
  _patternCanonical?: TElement
  patternCode?: string
  _patternCode?: TElement
  patternDate?: string
  _patternDate?: TElement
  patternDateTime?: string
  _patternDateTime?: TElement
  patternDecimal?: number
  _patternDecimal?: TElement
  patternId?: string
  _patternId?: TElement
  patternInstant?: string
  _patternInstant?: TElement
  patternInteger?: number
  _patternInteger?: TElement
  patternMarkdown?: string
  _patternMarkdown?: TElement
  patternOid?: string
  _patternOid?: TElement
  patternPositiveInt?: number
  _patternPositiveInt?: TElement
  patternString?: string
  _patternString?: TElement
  patternTime?: string
  _patternTime?: TElement
  patternUnsignedInt?: number
  _patternUnsignedInt?: TElement
  patternUri?: string
  _patternUri?: TElement
  patternUrl?: string
  _patternUrl?: TElement
  patternUuid?: string
  _patternUuid?: TElement
  patternAddress?: TAddress
  patternAge?: TAge
  patternAnnotation?: TAnnotation
  patternAttachment?: TAttachment
  patternCodeableConcept?: TCodeableConcept
  patternCoding?: TCoding
  patternContactPoint?: TContactPoint
  patternCount?: TCount
  patternDistance?: TDistance
  patternDuration?: TDuration
  patternHumanName?: THumanName
  patternIdentifier?: TIdentifier
  patternMoney?: TMoney
  patternPeriod?: TPeriod
  patternQuantity?: TQuantity
  patternRange?: TRange
  patternRatio?: TRatio
  patternReference?: TReference
  patternSampledData?: TSampledData
  patternSignature?: TSignature
  patternTiming?: TTiming
  patternContactDetail?: TContactDetail
  patternContributor?: TContributor
  patternDataRequirement?: TDataRequirement
  patternExpression?: TExpression
  patternParameterDefinition?: TParameterDefinition
  patternRelatedArtifact?: TRelatedArtifact
  patternTriggerDefinition?: TTriggerDefinition
  patternUsageContext?: TUsageContext
  patternDosage?: TDosage
  patternMeta?: TMeta
  example?: Array<TElementDefinitionExample>
  minValueDate?: string
  _minValueDate?: TElement
  minValueDateTime?: string
  _minValueDateTime?: TElement
  minValueInstant?: string
  _minValueInstant?: TElement
  minValueTime?: string
  _minValueTime?: TElement
  minValueDecimal?: number
  _minValueDecimal?: TElement
  minValueInteger?: number
  _minValueInteger?: TElement
  minValuePositiveInt?: number
  _minValuePositiveInt?: TElement
  minValueUnsignedInt?: number
  _minValueUnsignedInt?: TElement
  minValueQuantity?: TQuantity
  maxValueDate?: string
  _maxValueDate?: TElement
  maxValueDateTime?: string
  _maxValueDateTime?: TElement
  maxValueInstant?: string
  _maxValueInstant?: TElement
  maxValueTime?: string
  _maxValueTime?: TElement
  maxValueDecimal?: number
  _maxValueDecimal?: TElement
  maxValueInteger?: number
  _maxValueInteger?: TElement
  maxValuePositiveInt?: number
  _maxValuePositiveInt?: TElement
  maxValueUnsignedInt?: number
  _maxValueUnsignedInt?: TElement
  maxValueQuantity?: TQuantity
  maxLength?: number
  _maxLength?: TElement
  condition?: Array<TId>
  _condition?: Array<TElement>
  constraint?: Array<TElementDefinitionConstraint>
  mustSupport?: boolean
  _mustSupport?: TElement
  isModifier?: boolean
  _isModifier?: TElement
  isModifierReason?: string
  _isModifierReason?: TElement
  isSummary?: boolean
  _isSummary?: TElement
  binding?: TElementDefinitionBinding
  mapping?: Array<TElementDefinitionMapping>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IElementDefinition extends z.ZodType<TElementDefinition> {
  get typeName(): 'ElementDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZElementDefinition = z.lazy(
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
        path: z.string().optional(),
        _path: Element.optional(),
        representation: z
          .array(z.enum(['xmlAttr', 'xmlText', 'typeAttr', 'cdaText', 'xhtml']))
          .describe(
            'Codes that define how this element is represented in instances, when the deviation varies from the normal case.'
          )
          .optional(),
        _representation: z
          .array(Element)
          .describe('Extensions for representation')
          .optional(),
        sliceName: z.string().optional(),
        _sliceName: Element.optional(),
        sliceIsConstraining: z.boolean().optional(),
        _sliceIsConstraining: Element.optional(),
        label: z.string().optional(),
        _label: Element.optional(),
        code: z
          .array(Coding)
          .describe(
            'A code that has the same meaning as the element in a particular terminology.'
          )
          .optional(),
        slicing: ElementDefinitionSlicing.optional(),
        short: z.string().optional(),
        _short: Element.optional(),
        definition: z.string().optional(),
        _definition: Element.optional(),
        comment: z.string().optional(),
        _comment: Element.optional(),
        requirements: z.string().optional(),
        _requirements: Element.optional(),
        alias: z
          .array(z.string())
          .describe(
            'Identifies additional names by which this element might also be known.'
          )
          .optional(),
        _alias: z.array(Element).describe('Extensions for alias').optional(),
        min: UnsignedInt.optional(),
        _min: Element.optional(),
        max: z.string().optional(),
        _max: Element.optional(),
        base: ElementDefinitionBase.optional(),
        contentReference: Uri.optional(),
        _contentReference: Element.optional(),
        type: z
          .array(ElementDefinitionType)
          .describe(
            'The data type or resource that the value of this element is permitted to be.'
          )
          .optional(),
        defaultValueBase64Binary: z
          .string()
          .regex(new RegExp('^(\\s*([0-9a-zA-Z\\+/=]){4}\\s*)+$'))
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValueBase64Binary: Element.optional(),
        defaultValueBoolean: z
          .boolean()
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValueBoolean: Element.optional(),
        defaultValueCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValueCanonical: Element.optional(),
        defaultValueCode: z
          .string()
          .regex(new RegExp('^[^\\s]+(\\s[^\\s]+)*$'))
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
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
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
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
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValueDateTime: Element.optional(),
        defaultValueDecimal: z
          .number()
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValueDecimal: Element.optional(),
        defaultValueId: z
          .string()
          .regex(new RegExp('^[A-Za-z0-9\\-\\.]{1,64}$'))
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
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
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValueInstant: Element.optional(),
        defaultValueInteger: z
          .number()
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValueInteger: Element.optional(),
        defaultValueMarkdown: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValueMarkdown: Element.optional(),
        defaultValueOid: z
          .string()
          .regex(new RegExp('^urn:oid:[0-2](\\.(0|[1-9][0-9]*))+$'))
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValueOid: Element.optional(),
        defaultValuePositiveInt: z
          .number()
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValuePositiveInt: Element.optional(),
        defaultValueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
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
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValueTime: Element.optional(),
        defaultValueUnsignedInt: z
          .number()
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValueUnsignedInt: Element.optional(),
        defaultValueUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
          )
          .optional(),
        _defaultValueUri: Element.optional(),
        defaultValueUrl: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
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
            "The value that should be used if there is no value stated in the instance (e.g. 'if not otherwise specified, the abstract is false')."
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
        meaningWhenMissing: z.string().optional(),
        _meaningWhenMissing: Element.optional(),
        orderMeaning: z.string().optional(),
        _orderMeaning: Element.optional(),
        fixedBase64Binary: z
          .string()
          .regex(new RegExp('^(\\s*([0-9a-zA-Z\\+/=]){4}\\s*)+$'))
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedBase64Binary: Element.optional(),
        fixedBoolean: z
          .boolean()
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedBoolean: Element.optional(),
        fixedCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedCanonical: Element.optional(),
        fixedCode: z
          .string()
          .regex(new RegExp('^[^\\s]+(\\s[^\\s]+)*$'))
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedCode: Element.optional(),
        fixedDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedDate: Element.optional(),
        fixedDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedDateTime: Element.optional(),
        fixedDecimal: z
          .number()
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedDecimal: Element.optional(),
        fixedId: z
          .string()
          .regex(new RegExp('^[A-Za-z0-9\\-\\.]{1,64}$'))
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedId: Element.optional(),
        fixedInstant: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00))$'
            )
          )
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedInstant: Element.optional(),
        fixedInteger: z
          .number()
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedInteger: Element.optional(),
        fixedMarkdown: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedMarkdown: Element.optional(),
        fixedOid: z
          .string()
          .regex(new RegExp('^urn:oid:[0-2](\\.(0|[1-9][0-9]*))+$'))
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedOid: Element.optional(),
        fixedPositiveInt: z
          .number()
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedPositiveInt: Element.optional(),
        fixedString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedString: Element.optional(),
        fixedTime: z
          .string()
          .regex(
            new RegExp(
              '^([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?$'
            )
          )
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedTime: Element.optional(),
        fixedUnsignedInt: z
          .number()
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedUnsignedInt: Element.optional(),
        fixedUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedUri: Element.optional(),
        fixedUrl: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedUrl: Element.optional(),
        fixedUuid: z
          .string()
          .regex(
            new RegExp(
              '^urn:uuid:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
            )
          )
          .describe(
            'Specifies a value that SHALL be exactly the value  for this element in the instance. For purposes of comparison, non-significant whitespace is ignored, and all values must be an exact match (case and accent sensitive). Missing elements/attributes must also be missing.'
          )
          .optional(),
        _fixedUuid: Element.optional(),
        fixedAddress: Address.optional(),
        fixedAge: Age.optional(),
        fixedAnnotation: Annotation.optional(),
        fixedAttachment: Attachment.optional(),
        fixedCodeableConcept: CodeableConcept.optional(),
        fixedCoding: Coding.optional(),
        fixedContactPoint: ContactPoint.optional(),
        fixedCount: Count.optional(),
        fixedDistance: Distance.optional(),
        fixedDuration: Duration.optional(),
        fixedHumanName: HumanName.optional(),
        fixedIdentifier: Identifier.optional(),
        fixedMoney: Money.optional(),
        fixedPeriod: Period.optional(),
        fixedQuantity: Quantity.optional(),
        fixedRange: Range.optional(),
        fixedRatio: Ratio.optional(),
        fixedReference: Reference.optional(),
        fixedSampledData: SampledData.optional(),
        fixedSignature: Signature.optional(),
        fixedTiming: Timing.optional(),
        fixedContactDetail: ContactDetail.optional(),
        fixedContributor: Contributor.optional(),
        fixedDataRequirement: DataRequirement.optional(),
        fixedExpression: Expression.optional(),
        fixedParameterDefinition: ParameterDefinition.optional(),
        fixedRelatedArtifact: RelatedArtifact.optional(),
        fixedTriggerDefinition: TriggerDefinition.optional(),
        fixedUsageContext: UsageContext.optional(),
        fixedDosage: Dosage.optional(),
        fixedMeta: Meta.optional(),
        patternBase64Binary: z
          .string()
          .regex(new RegExp('^(\\s*([0-9a-zA-Z\\+/=]){4}\\s*)+$'))
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternBase64Binary: Element.optional(),
        patternBoolean: z
          .boolean()
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternBoolean: Element.optional(),
        patternCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternCanonical: Element.optional(),
        patternCode: z
          .string()
          .regex(new RegExp('^[^\\s]+(\\s[^\\s]+)*$'))
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternCode: Element.optional(),
        patternDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternDate: Element.optional(),
        patternDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternDateTime: Element.optional(),
        patternDecimal: z
          .number()
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternDecimal: Element.optional(),
        patternId: z
          .string()
          .regex(new RegExp('^[A-Za-z0-9\\-\\.]{1,64}$'))
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternId: Element.optional(),
        patternInstant: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00))$'
            )
          )
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternInstant: Element.optional(),
        patternInteger: z
          .number()
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternInteger: Element.optional(),
        patternMarkdown: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternMarkdown: Element.optional(),
        patternOid: z
          .string()
          .regex(new RegExp('^urn:oid:[0-2](\\.(0|[1-9][0-9]*))+$'))
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternOid: Element.optional(),
        patternPositiveInt: z
          .number()
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternPositiveInt: Element.optional(),
        patternString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternString: Element.optional(),
        patternTime: z
          .string()
          .regex(
            new RegExp(
              '^([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?$'
            )
          )
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternTime: Element.optional(),
        patternUnsignedInt: z
          .number()
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternUnsignedInt: Element.optional(),
        patternUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternUri: Element.optional(),
        patternUrl: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternUrl: Element.optional(),
        patternUuid: z
          .string()
          .regex(
            new RegExp(
              '^urn:uuid:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
            )
          )
          .describe(
            'Specifies a value that the value in the instance SHALL follow - that is, any value in the pattern must be found in the instance. Other additional values may be found too. This is effectively constraint by example.  \n\nWhen pattern[x] is used to constrain a primitive, it means that the value provided in the pattern[x] must match the instance value exactly.\n\nWhen pattern[x] is used to constrain an array, it means that each element provided in the pattern[x] array must (recursively) match at least one element from the instance array.\n\nWhen pattern[x] is used to constrain a complex object, it means that each property in the pattern must be present in the complex object, and its value must recursively match -- i.e.,\n\n1. If primitive: it must match exactly the pattern value\n2. If a complex object: it must match (recursively) the pattern value\n3. If an array: it must match (recursively) the pattern value.'
          )
          .optional(),
        _patternUuid: Element.optional(),
        patternAddress: Address.optional(),
        patternAge: Age.optional(),
        patternAnnotation: Annotation.optional(),
        patternAttachment: Attachment.optional(),
        patternCodeableConcept: CodeableConcept.optional(),
        patternCoding: Coding.optional(),
        patternContactPoint: ContactPoint.optional(),
        patternCount: Count.optional(),
        patternDistance: Distance.optional(),
        patternDuration: Duration.optional(),
        patternHumanName: HumanName.optional(),
        patternIdentifier: Identifier.optional(),
        patternMoney: Money.optional(),
        patternPeriod: Period.optional(),
        patternQuantity: Quantity.optional(),
        patternRange: Range.optional(),
        patternRatio: Ratio.optional(),
        patternReference: Reference.optional(),
        patternSampledData: SampledData.optional(),
        patternSignature: Signature.optional(),
        patternTiming: Timing.optional(),
        patternContactDetail: ContactDetail.optional(),
        patternContributor: Contributor.optional(),
        patternDataRequirement: DataRequirement.optional(),
        patternExpression: Expression.optional(),
        patternParameterDefinition: ParameterDefinition.optional(),
        patternRelatedArtifact: RelatedArtifact.optional(),
        patternTriggerDefinition: TriggerDefinition.optional(),
        patternUsageContext: UsageContext.optional(),
        patternDosage: Dosage.optional(),
        patternMeta: Meta.optional(),
        example: z
          .array(ElementDefinitionExample)
          .describe(
            'A sample value for this element demonstrating the type of information that would typically be found in the element.'
          )
          .optional(),
        minValueDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'The minimum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _minValueDate: Element.optional(),
        minValueDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The minimum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _minValueDateTime: Element.optional(),
        minValueInstant: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00))$'
            )
          )
          .describe(
            'The minimum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _minValueInstant: Element.optional(),
        minValueTime: z
          .string()
          .regex(
            new RegExp(
              '^([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?$'
            )
          )
          .describe(
            'The minimum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _minValueTime: Element.optional(),
        minValueDecimal: z
          .number()
          .describe(
            'The minimum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _minValueDecimal: Element.optional(),
        minValueInteger: z
          .number()
          .describe(
            'The minimum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _minValueInteger: Element.optional(),
        minValuePositiveInt: z
          .number()
          .describe(
            'The minimum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _minValuePositiveInt: Element.optional(),
        minValueUnsignedInt: z
          .number()
          .describe(
            'The minimum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _minValueUnsignedInt: Element.optional(),
        minValueQuantity: Quantity.optional(),
        maxValueDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'The maximum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _maxValueDate: Element.optional(),
        maxValueDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The maximum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _maxValueDateTime: Element.optional(),
        maxValueInstant: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00))$'
            )
          )
          .describe(
            'The maximum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _maxValueInstant: Element.optional(),
        maxValueTime: z
          .string()
          .regex(
            new RegExp(
              '^([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?$'
            )
          )
          .describe(
            'The maximum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _maxValueTime: Element.optional(),
        maxValueDecimal: z
          .number()
          .describe(
            'The maximum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _maxValueDecimal: Element.optional(),
        maxValueInteger: z
          .number()
          .describe(
            'The maximum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _maxValueInteger: Element.optional(),
        maxValuePositiveInt: z
          .number()
          .describe(
            'The maximum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _maxValuePositiveInt: Element.optional(),
        maxValueUnsignedInt: z
          .number()
          .describe(
            'The maximum allowed value for the element. The value is inclusive. This is allowed for the types date, dateTime, instant, time, decimal, integer, and Quantity.'
          )
          .optional(),
        _maxValueUnsignedInt: Element.optional(),
        maxValueQuantity: Quantity.optional(),
        maxLength: z.number().int().optional(),
        _maxLength: Element.optional(),
        condition: z
          .array(Id)
          .describe(
            'A reference to an invariant that may make additional statements about the cardinality or value in the instance.'
          )
          .optional(),
        _condition: z
          .array(Element)
          .describe('Extensions for condition')
          .optional(),
        constraint: z
          .array(ElementDefinitionConstraint)
          .describe(
            'Formal constraints such as co-occurrence and other constraints that can be computationally evaluated within the context of the instance.'
          )
          .optional(),
        mustSupport: z.boolean().optional(),
        _mustSupport: Element.optional(),
        isModifier: z.boolean().optional(),
        _isModifier: Element.optional(),
        isModifierReason: z.string().optional(),
        _isModifierReason: Element.optional(),
        isSummary: z.boolean().optional(),
        _isSummary: Element.optional(),
        binding: ElementDefinitionBinding.optional(),
        mapping: z
          .array(ElementDefinitionMapping)
          .describe(
            'Identifies a concept from an external specification that roughly corresponds to this element.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Captures constraints on each element within the resource, profile, or extension.'
      )
  )
)
export const ElementDefinition =
  ZElementDefinition as unknown as IElementDefinition

Object.defineProperty(ElementDefinition, 'typeName', {
  get: () => 'ElementDefinition',
  enumerable: true,
  configurable: true,
})
