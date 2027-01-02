/**
 * "View in Figma": the real working files, each with a "Start here" guide next to its cover (Matías, 2027-01-02).
 * PENDIENTE: links to the working files of the other cases. Until then they open their page of the curated file "Matías Pitters · Case studies".
 */
const real = (file: string, node: string) => `https://www.figma.com/design/${file}?node-id=${node}`;
const cover = (node: string) => `https://www.figma.com/design/MOVsi7PhDhm7hgJArxmNDK/Matias-Pitters-Case-studies?node-id=${node}`;

export const figmaLinks = {
  centiment: cover('10-2'),
  centimentSurveyBuilder: real('T3OwasGSEwrGbvwJznqG2Q', '8591-26'),
  centimentCollaboration: cover('8-492'),
  centimentDesignSystem: cover('9-27'),
  socialRadar: cover('11-2'),
  socialRadarAi: cover('11-372'),
  appical: cover('12-14'),
};
