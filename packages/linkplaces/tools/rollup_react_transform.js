// @ts-check
import * as assert from 'node:assert/strict';

import { createFilter } from '@rollup/pluginutils';
import { transform } from 'oxc-transform-react';

import { IS_DEVELOPMENT_MODE } from './buildconfig.js';
import { getReactCompilerConfig } from './react_compiler_config.js';

/**
 *  @import { FilterPattern } from '@rollup/pluginutils';
 *  @import { TransformOptions, TransformResult } from 'oxc-transform-react';
 *  @import { Plugin } from 'rollup';
 */

/**
 *  @typedef {Object} FilterOption
 *  @property {FilterPattern=} include
 *  @property {FilterPattern=} exclude
 */

/**
 *  @param  {FilterOption}  filterOptions
 *  @returns    {Plugin}
 */
export function reactTransform(filterOptions) {
    assert.ok(!!filterOptions);

    const filter = createFilter(filterOptions.include, filterOptions.exclude);

    const reactCompiler = getReactCompilerConfig();

    /** @type   {TransformOptions} */
    const opt = {
        jsx: {
            runtime: 'automatic',
            development: IS_DEVELOPMENT_MODE,
        },
        sourcemap: true,
        reactCompiler,
    };

    return {
        name: 'react-transform',
        async transform(code, id) {
            if (!filter(id)) {
                return null;
            }

            /**
             *  @type   {TransformResult}
             */
            const transformed = await transform(id, code, opt);
            return transformed;
        },
    };
}
