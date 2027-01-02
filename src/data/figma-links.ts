/**
 * "View in Figma": one public file with one page per case study (2027-01-02). Each link opens the cover of its page.
 * The file is a curated copy. The working files of each product are never linked.
 */
const cover = (node: string) => `https://www.figma.com/design/MOVsi7PhDhm7hgJArxmNDK/Matias-Pitters-Case-studies?node-id=${node}`;

export const figmaLinks = {
  centiment: cover('10-2'),
  centimentSurveyBuilder: cover('7-388'),
  centimentCollaboration: cover('8-492'),
  centimentDesignSystem: cover('9-27'),
  socialRadar: cover('11-2'),
  socialRadarAi: cover('11-372'),
  appical: cover('12-14'),
};
