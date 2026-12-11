import * as acorn from "acorn";
import {parse as parseDoc} from "comment-parser";
import * as z from "zod/v4";

export const TAG = 'anmcp';

//JSDoc schema to Zod schema conversion

const TYPE_MAP = {
    string:()=> z.string(),
    number:()=> z.number(),
    boolean:()=> z.boolean(),
    'string[]':()=> z.array(z.string()),
    'number[]':()=> z.array(z.number()),
    'boolean[]':()=> z.array(z.boolean()),
    'object':()=> z.object({}),
    'any':()=> z.any(),
    object: ()=> z.record(z.string(), z.any()),
};

