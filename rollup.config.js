import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';

export default {
  input: 'src/index.tsx',
  output: { file: 'dist/index.js', format: 'es' },
  plugins: [
    peerDepsExternal(),
    resolve(),
    typescript(),
    postcss({ modules: true }),
  ],
};
