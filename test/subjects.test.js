import {test} from 'node:test'
import assert from 'node:assert/strict'
import {subjectFor} from '../src/subjects.js'
import {sample} from '../src/sample.js'

test('the certification group uses five distinct icons',()=>{
  const courses=sample().courses.filter(([code])=>code.startsWith('23CC')||code==='23UC1202L')
  assert.deepEqual(courses.map(([code,title])=>subjectFor(code,title)),
    ['aws','azure','language','javascript','salesforce'])
})
test('specific subjects take precedence over a broad discipline',()=>{
  assert.equal(subjectFor('','Engineering Physics'),'physics')
  assert.equal(subjectFor('','Engineering Chemistry'),'chemistry')
  assert.equal(subjectFor('','DATA STRUCTURES'),'tree')
  assert.equal(subjectFor('','Microsoft Certified Azure AI Engineer Associate'),'azure')
  assert.equal(subjectFor('','Cloud Based Security Speciality'),'security')
  assert.equal(subjectFor('',''),'books')
})
