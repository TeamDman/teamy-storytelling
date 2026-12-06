import {makeProject} from '@motion-canvas/core';

import intro from './scenes/intro?scene';
import energyProgress from './scenes/energyProgress?scene';
import tunnelledRelay from './scenes/tunnelledRelay?scene';
import recipesAndLoot from './scenes/recipesAndLoot?scene';
import uxAndLocalization from './scenes/uxAndLocalization?scene';
import outro from './scenes/outro?scene';

export default makeProject({
  name: 'sfm-4.35.0-changelog',
  scenes: [
    intro,
    energyProgress,
    tunnelledRelay,
    recipesAndLoot,
    uxAndLocalization,
    outro,
  ],
});
