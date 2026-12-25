import test from 'node:test';import assert from 'node:assert/strict';import {parsePoints,bounds,project} from './points.mjs';
test('parses Cartesian points and exponents',()=>{const p=parsePoints("#1=CARTESIAN_POINT('',(1.,-2.5,3D+1));\n#2 = CARTESIAN_POINT('example',(4,0,0));");assert.equal(p.length,2);assert.deepEqual(p[0].xyz,[1,-2.5,30]);assert.equal(bounds(p)[2].extent,30);});
test('ignores comments and 2D points',()=>assert.equal(parsePoints("/* #1=CARTESIAN_POINT('',(1,2,3)); */ #2=CARTESIAN_POINT('',(1,2));").length,0));
test('identity projection',()=>assert.deepEqual(project([1,2,3],[0,0,0],0,0),[1,2,3]));

import {pointDistance,toCSV} from './points.mjs';
test('3D distance and CSV export with source IDs',()=>{const a={id:'1',xyz:[0,0,0]},b={id:'2',xyz:[3,4,12]};assert.equal(pointDistance(a,b),13);assert.equal(toCSV([a,b]),'entity_id,x,y,z\n1,0,0,0\n2,3,4,12\n');assert.throws(()=>pointDistance(a,{xyz:[1,2,Infinity]}));});
