---
title: "Smoothing"
description: "Smoothing: Cambridge AS & A Level Physics (9702) Topic 21, Lesson 3, specification 21.2. Notes, worked examples and practice questions."
course: cambridge-a-level-physics-9702
unit: 2
chapter: 21
chapterTitle: "alternating currents"
order: 3
specRange: "21.2"
kind: lesson
minutes: 5
---
<p><strong>Today you will learn to:</strong></p>
<ul><li>explain smoothing with a capacitor</li><li>analyse the effect of C and R</li></ul>
<div class="callout callout-note"><p class="callout-title">BEFORE YOU START</p><p>Lesson 2 and capacitor discharge (Topic 19).</p></div>
<div class="callout callout-think"><p class="callout-title">THINK FIRST</p><p>Rectified current still rises and falls to zero.</p><p><strong>What could fill the gaps?</strong></p></div>
<h2><strong>1. A capacitor in parallel with the load</strong></h2>
<p>The capacitor charges up near each peak. When the supply p.d. falls, it <strong>discharges through the load</strong>, so the output does not fall to zero.</p>
<div class="callout callout-formula"><p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>V</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><msub><mrow><mi>V</mi></mrow><mrow><mn>0</mn></mrow></msub><mspace width="0.25em"></mspace><msup><mrow><mi>e</mi></mrow><mrow><mo>−</mo><mi>t</mi><mo>/</mo><mtext>RC</mtext></mrow></msup></math></p></div>
<p>The variation left in the output is the <strong>ripple</strong>. It is small when RC is much larger than the time between peaks.</p>
<div class="table-wrap"><table><tr><th><strong>Change</strong></th><th><strong>Time constant</strong></th><th><strong>Ripple</strong></th></tr><tr><td>larger C</td><td>larger</td><td>smaller</td></tr><tr><td>larger R</td><td>larger</td><td>smaller</td></tr><tr><td>full-wave instead of half-wave</td><td>same</td><td>smaller (less time to discharge)</td></tr></table></div>
<div class="callout callout-note"><p class="callout-title">REMEMBER IT THIS WAY</p><p><strong>“Big C or big R, small ripple.”</strong></p></div>
<h2><strong>Worked Examples</strong></h2>
<p>These worked examples are original practice questions in exam style, not past-paper questions.</p>
<h3><strong>Worked Example 1 (Level 1: Basic): minimum p.d.</strong></h3>
<p>Peak 12 V, C = 470 μF, R = 100 Ω, discharge lasts 8.0 ms. Find the minimum p.d.</p>
<div class="table-wrap"><table><tr><th><strong>Given</strong></th><th>V₀, R, C, t</th></tr><tr><td><strong>Required</strong></td><td>V</td></tr><tr><td><strong>Equation / idea</strong></td><td>V = V₀ e^(−t/RC)</td></tr><tr><td><strong>Working</strong></td><td>RC = 0.047 s<br>V = 12 × e^(−0.170) = 10.1 V</td></tr></table></div>
<div class="answer"><p><strong>Ans:</strong> 10 V</p></div>
<h3><strong>Worked Example 2 (Level 2: Intermediate): choosing C</strong></h3>
<p>The p.d. must not fall below 90 % of the peak in 10 ms with R = 1.0 kΩ. Find the least C.</p>
<div class="table-wrap"><table><tr><th><strong>Given</strong></th><th>t = 0.010 s, R = 1000 Ω</th></tr><tr><td><strong>Required</strong></td><td>C</td></tr><tr><td><strong>Equation / idea</strong></td><td>0.90 = e^(−t/RC)</td></tr><tr><td><strong>Working</strong></td><td>C = t ÷ (R × 0.105) = 9.5 × 10⁻⁵ F</td></tr></table></div>
<div class="answer"><p><strong>Ans:</strong> 95 μF</p></div>
<h3><strong>Worked Example 3 (Level 3: Advanced): energy</strong></h3>
<p>Find the energy in a 95 μF capacitor at 12 V.</p>
<div class="table-wrap"><table><tr><th><strong>Given</strong></th><th>C, V</th></tr><tr><td><strong>Required</strong></td><td>E</td></tr><tr><td><strong>Equation / idea</strong></td><td>E = ½CV²</td></tr><tr><td><strong>Working</strong></td><td>E = 0.5 × 95 × 10⁻⁶ × 144 = 6.8 × 10⁻³ J</td></tr></table></div>
<div class="answer"><p><strong>Ans:</strong> 6.8 mJ</p></div>
<div class="callout callout-think"><p class="callout-title">QUICK CHECK</p><p><strong>1.</strong> Where is the capacitor connected?</p><p><strong>2.</strong> R is made smaller. What happens to the ripple?</p><p><strong>3.</strong> What supplies the load between peaks?</p><p><strong>4.</strong> Name the time constant.</p></div>
<h2><strong>Common mistakes</strong></h2>
<div class="table-wrap"><table><tr><th><strong>Mistake</strong></th><th><strong>Correct idea</strong></th></tr><tr><td>capacitor in series</td><td>it is in parallel with the load</td></tr><tr><td>straight-line discharge</td><td>it is exponential</td></tr><tr><td>ripple removed completely</td><td>it is only reduced</td></tr></table></div>
<h2><strong>60-Second Recap</strong></h2>
<ul><li>Capacitor in parallel.</li><li>Discharges between peaks.</li><li>Large RC, small ripple.</li></ul>
<h2><strong>Past Paper Questions (2023 to May/June 2025)</strong></h2>
<p>Real 9702 questions, grouped by paper. Try them first. <strong>Code:</strong> 9702/12/M/J/24 Q3 = Paper 1 variant 2, May/June 2024, Question 3. <strong>O/N</strong> = October/November, <strong>F/M</strong> = February/March.</p>
<h3><strong>Paper 4 (A Level Structured Questions)</strong></h3>
<p><strong>Question 1</strong>   <strong>9702/41/M/J/23 Q5</strong>   (May/June 2023, Paper 41, Question 5)<strong>	(9)</strong></p>
<p><img src="@@/notes/3d932644bdd08ed8.webp" loading="lazy" width="1400" height="1792" alt="Diagram"></p>
<p><img src="@@/notes/9bf2d0d953d9d46b.webp" loading="lazy" width="1400" height="1482" alt="Diagram"></p>
<p><strong>Question 2</strong>   <strong>9702/41/O/N/24 Q6</strong>   (October/November 2024, Paper 41, Question 6)<strong>	(11)</strong></p>
<p><img src="@@/notes/647f2f9fe16a71ab.webp" loading="lazy" width="1400" height="1823" alt="Diagram"></p>
<p><img src="@@/notes/2992939291d7ff30.webp" loading="lazy" width="1400" height="1219" alt="Diagram"></p>
<h2><strong>WORKED SOLUTIONS &amp; EXPLANATIONS</strong></h2>
<details class="markscheme"><summary>Show solutions</summary><div>
<p>Mark-by-mark answers to every question in this lesson   |   ✓ = 1 mark</p>
</div></details>
<details class="markscheme"><summary>Past-paper Question 1 (9702/41/M/J/23 Q5)</summary><div>
<p><strong>(a) (i)</strong>  A <strong>diode</strong> symbol in series with the leads, in the dotted box. ✓</p>
<p><strong>(ii)</strong>  It <strong>smooths</strong> V<sub>OUT</sub>. ✓</p>
<p><strong>(b) (i)</strong>  f = 1/0.04 = <strong>25 Hz</strong>. ✓</p>
<p><strong>(ii)</strong>  </p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>V</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><msub><mrow><mi>V</mi></mrow><mrow><mn>0</mn></mrow></msub><mspace width="0.25em"></mspace><msup><mrow><mi>e</mi></mrow><mrow><mo>−</mo><mi>t</mi><mo>/</mo><mi>τ</mi></mrow></msup></math>   ✓</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mn>3.25</mn><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>5.50</mn><mspace width="0.25em"></mspace><msup><mrow><mi>e</mi></mrow><mrow><mo>−</mo><mn>0.020</mn><mo>/</mo><mi>τ</mi></mrow></msup><mo>,</mo><mspace width="0.25em"></mspace><mtext>so</mtext><mspace width="0.25em"></mspace><mi>τ</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>0.038</mn><mspace width="0.25em"></mspace><mi>s</mi></math>   ✓</p>
<p><strong>(iii)</strong>  </p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>τ</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mtext>RC</mtext></math>   ✓</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>C</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mn>0.038</mn></mrow><mrow><mn>14000</mn></mrow></mfrac><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>2.7</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>6</mn></mrow></msup><mspace width="0.25em"></mspace><mi>F</mi></math>   ✓</p>
<p><strong>(c)</strong>  V<sub>IN</sub> has a constant size in both directions ✓, so V<sub>OUT</sub> is now <strong>constant</strong>. ✓</p>
</div></details>
<details class="markscheme"><summary>Past-paper Question 2 (9702/41/O/N/24 Q6)</summary><div>
<p><strong>(a) (i)</strong>  Conversion of a.c. to <strong>d.c.</strong> ✓</p>
<p><strong>(ii)</strong>  Half-wave: one direction is <strong>removed</strong> ✓; full-wave: it is <strong>reversed</strong>. ✓</p>
<p><strong>(b) (i)</strong>  A single diode in one gap, the other gap joined directly ✓, with the correct diode symbol. ✓</p>
<p><strong>(ii)</strong>  <strong>Smoothing</strong>. ✓</p>
<p><strong>(c) (i)</strong>  </p>
<p>E = ½CV² ✓, so C = 2 × 0.041 ÷ 12² = 5.7 × 10⁻⁴ F. ✓</p>
<p><strong>(ii)</strong>  </p>
<p>8.0 = 12.0 e^(−0.010/RC) ✓, so ln(8.0/12.0) = −0.010/(R × 5.7 × 10⁻⁴) ✓ and R = 43 Ω. ✓</p>
</div></details>
<details class="markscheme"><summary>Quick Check answers</summary><div>
<p><strong>1.</strong>  In parallel with the load.      <strong>2.</strong>  It gets larger.      <strong>3.</strong>  The capacitor.      <strong>4.</strong>  RC</p>
</div></details>
