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
import { DateTime, type TDateTime } from './DateTime'
import {
  TestReportParticipant,
  type TTestReportParticipant,
} from './TestReportParticipant'
import { TestReportSetup, type TTestReportSetup } from './TestReportSetup'
import { TestReportTest, type TTestReportTest } from './TestReportTest'
import {
  TestReportTeardown,
  type TTestReportTeardown,
} from './TestReportTeardown'

export type TTestReport = {
  resourceType: 'TestReport'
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
  identifier?: TIdentifier
  name?: string
  _name?: TElement
  status?: TCode
  _status?: TElement
  testScript: TReference
  result?: TCode
  _result?: TElement
  score?: number
  _score?: TElement
  tester?: string
  _tester?: TElement
  issued?: TDateTime
  _issued?: TElement
  participant?: Array<TTestReportParticipant>
  setup?: TTestReportSetup
  test?: Array<TTestReportTest>
  teardown?: TTestReportTeardown
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestReport extends z.ZodType<TTestReport> {
  get typeName(): 'TestReport'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestReport = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('TestReport')
          .describe('This is a TestReport resource'),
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
        identifier: Identifier.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        testScript: Reference,
        result: Code.optional(),
        _result: Element.optional(),
        score: z.number().optional(),
        _score: Element.optional(),
        tester: z.string().optional(),
        _tester: Element.optional(),
        issued: DateTime.optional(),
        _issued: Element.optional(),
        participant: z
          .array(TestReportParticipant)
          .describe(
            'A participant in the test execution, either the execution engine, a client, or a server.'
          )
          .optional(),
        setup: TestReportSetup.optional(),
        test: z
          .array(TestReportTest)
          .describe('A test executed from the test script.')
          .optional(),
        teardown: TestReportTeardown.optional(),
      })
      .passthrough()
      .describe(
        'A summary of information based on the results of executing a TestScript.'
      )
  )
)
export const TestReport = ZTestReport as unknown as ITestReport

Object.defineProperty(TestReport, 'typeName', {
  get: () => 'TestReport',
  enumerable: true,
  configurable: true,
})
