def justitia(fill, ink):
    # box 0..260 x 0..320; silhouette in `fill`, detail lines cut in `ink`
    return f'''
<g stroke-linecap="round" stroke-linejoin="round">
  <!-- sword (behind the figure) -->
  <path d="M60 168 L44 292" stroke="{fill}" stroke-width="7"/>
  <path d="M44 292 L41 304 L50 294 Z" fill="{fill}"/>
  <path d="M47 166 L76 176" stroke="{fill}" stroke-width="6"/>
  <path d="M63 160 L66 146" stroke="{fill}" stroke-width="6"/>
  <circle cx="67" cy="142" r="5.5" fill="{fill}"/>
  <!-- robe -->
  <path d="M90 84 Q110 78 132 84 L136 104 Q128 124 126 140 Q140 200 156 296 L64 296 Q82 200 96 140 Q92 120 86 104 Z" fill="{fill}"/>
  <!-- left arm down to the sword -->
  <path d="M92 90 Q74 120 64 162" stroke="{fill}" stroke-width="13" fill="none"/>
  <circle cx="63" cy="166" r="8" fill="{fill}"/>
  <!-- raised right arm -->
  <path d="M128 90 Q160 66 184 26" stroke="{fill}" stroke-width="12" fill="none"/>
  <circle cx="186" cy="22" r="7.5" fill="{fill}"/>
  <!-- head, bun, neck -->
  <path d="M104 66 L104 84 L118 84 L118 66 Z" fill="{fill}"/>
  <ellipse cx="111" cy="52" rx="16" ry="19" fill="{fill}"/>
  <circle cx="95" cy="44" r="9.5" fill="{fill}"/>
  <!-- blindfold -->
  <path d="M95 50 L128 47" stroke="{ink}" stroke-width="5"/>
  <path d="M95 50 L84 60" stroke="{ink}" stroke-width="2.5"/>
  <!-- belt and drapery -->
  <path d="M97 138 Q111 143 125 138" stroke="{ink}" stroke-width="3" fill="none"/>
  <path d="M101 98 L111 112 L121 98" stroke="{ink}" stroke-width="2.2" fill="none"/>
  <path d="M92 96 Q108 118 124 136" stroke="{ink}" stroke-width="2.2" fill="none"/>
  <path d="M104 150 Q98 220 84 292" stroke="{ink}" stroke-width="2.2" fill="none"/>
  <path d="M114 150 Q114 220 108 292" stroke="{ink}" stroke-width="2.2" fill="none"/>
  <path d="M120 150 Q130 220 136 292" stroke="{ink}" stroke-width="2.2" fill="none"/>
  <!-- scales hanging from the raised hand: an outline in the background colour keeps them apart from the arm -->
  <g stroke="{ink}" stroke-width="5" fill="{ink}">
    <path d="M141 44 L127 86 M141 44 L155 86 M231 44 L217 86 M231 44 L245 86" fill="none"/>
    <path d="M124 86 H158 Q155 100 141 100 Q127 100 124 86 Z"/>
    <path d="M140 42 Q186 32 232 42" fill="none" stroke-width="9"/>
  </g>
  <path d="M186 22 L186 40" stroke="{fill}" stroke-width="4"/>
  <path d="M140 42 Q186 32 232 42" stroke="{fill}" stroke-width="4.5" fill="none"/>
  <circle cx="186" cy="38" r="4" fill="{fill}"/>
  <path d="M141 44 L127 86 M141 44 L155 86 M231 44 L217 86 M231 44 L245 86" stroke="{fill}" stroke-width="1.8"/>
  <path d="M124 86 H158 Q155 100 141 100 Q127 100 124 86 Z" fill="{fill}"/>
  <path d="M214 86 H248 Q245 100 231 100 Q217 100 214 86 Z" fill="{fill}"/>
  <circle cx="186" cy="22" r="7.5" fill="{fill}"/>
  <!-- pedestal -->
  <path d="M58 296 H162 V306 H58 Z" fill="{fill}"/>
  <path d="M50 306 H170 V316 H50 Z" fill="{fill}"/>
</g>'''
