export const studyTemplates = [
  {
    id: 'focus-session-plan',
    title: 'Focus session plan',
    description: 'Pick one specific result, then record what you actually finished.',
    sections: [
      'Topic:', 'What must be done by the end?', 'Time limit:',
      'One distraction to remove:', 'What did I finish?', 'Next step:'
    ]
  },
  {
    id: 'problem-dry-run',
    title: 'Problem dry run',
    description: 'Trace a small case by hand before writing or changing code.',
    sections: [
      'Problem:', 'Input and constraints:', 'Expected output for a tiny example:',
      'State before the first step:', 'For each step: what changed, and why?',
      'Edge case to test:', 'Time and space costs:'
    ]
  },
  {
    id: 'lab-write-up',
    title: 'Lab write-up',
    description: 'Keep an objective, a repeatable procedure, and the observed result together.',
    sections: [
      'Objective:', 'Tools and inputs:', 'Procedure:', 'Expected result:',
      'Actual result:', 'What did not work and why?', 'Conclusion:'
    ]
  }
] as const;

export type StudyTemplate = typeof studyTemplates[number];

export function templateText(template: StudyTemplate): string {
  return [template.title, ...template.sections].join('\n\n') + '\n';
}

export function templateDownload(template: StudyTemplate) {
  return {
    filename: template.id + '.txt',
    href: 'data:text/plain;charset=utf-8,' + encodeURIComponent(templateText(template))
  };
}
