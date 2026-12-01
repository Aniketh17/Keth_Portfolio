import type { Project } from '../../data/types';
import { LiveDemo } from '../../mock/LiveDemo';
import { ProjectArtifact } from '../Artifact';
import { FINTREE_SCREENS, GRU_SCREENS } from '../../data/artifacts';
import { PhoneInspector } from './PhoneInspector';
import { JourneyInspector } from './Journey';
import type { InspectorProps } from './shared';

/** Each project gets the inspection that suits its real evidence; a project without one falls back to its flow. */
export function Inspector({ project, ...props }: InspectorProps & { project: Project }) {
  switch (project.id) {
    case 'fintree':
      return <PhoneInspector key="fintree" {...props} screens={FINTREE_SCREENS} title="Fintree on an iPhone" />;
    case 'gru':
      return <PhoneInspector key="gru" {...props} screens={GRU_SCREENS} title="GRU on a phone" />;
    case 'imac-advisor':
      return <LiveDemo demo="imac" />;
    case 'fit-check':
      return <LiveDemo demo="fit" />;
    case 'transaction-coding':
      return <LiveDemo demo="transactions" />;
    case 'tiny-paws':
      return <JourneyInspector {...props} />;
    default:
      return <ProjectArtifact project={project} />;
  }
}
