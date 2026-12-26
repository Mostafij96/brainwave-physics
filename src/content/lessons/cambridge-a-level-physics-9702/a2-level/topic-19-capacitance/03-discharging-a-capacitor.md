---
title: "Discharging a capacitor"
description: "Discharging a capacitor: Cambridge AS & A Level Physics (9702) Topic 19, Lesson 3, specification 19.3. Notes, worked examples and practice questions."
course: cambridge-a-level-physics-9702
unit: 2
chapter: 19
chapterTitle: "capacitance"
order: 3
specRange: "19.3"
kind: lesson
minutes: 5
---
<p><strong>Today you will learn to:</strong></p>
<ul><li>analyse graphs of p.d., charge and current during discharge</li><li>use x = x₀ e^(−t/RC)</li><li>use the time constant τ = RC</li></ul>
<div class="callout callout-note"><p class="callout-title">BEFORE YOU START</p><p>Lessons 1 and 2; logarithms.</p></div>
<div class="callout callout-think"><p class="callout-title">THINK FIRST</p><p>A charger light fades slowly after you unplug it.</p><p><strong>Why does it fade fast at first and then slowly?</strong></p></div>
<h2><strong>1. Exponential decay</strong></h2>
<p>The current depends on the p.d., which depends on the remaining charge. So the rate of loss of charge is proportional to the charge.</p>
<div class="callout callout-formula"><p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>x</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><msub><mrow><mi>x</mi></mrow><mrow><mn>0</mn></mrow></msub><mspace width="0.25em"></mspace><msup><mrow><mi>e</mi></mrow><mrow><mo>−</mo><mi>t</mi><mo>/</mo><mtext>RC</mtext></mrow></msup></math></p></div>
<p>x may be charge Q, p.d. V or current I.</p>
<div class="callout callout-definition"><p class="callout-title">KEY DEFINITION</p><p><strong>Time constant τ = RC:</strong> the time for the charge to fall to 1/e (about 37%) of its starting value.</p></div>
<div class="callout callout-formula"><p><math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>ln</mtext><mspace width="0.25em"></mspace><mi>x</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mtext>ln</mtext><mspace width="0.25em"></mspace><msub><mrow><mi>x</mi></mrow><mrow><mn>0</mn></mrow></msub><mspace width="0.25em"></mspace><mo>−</mo><mspace width="0.25em"></mspace><mfrac><mrow><mi>t</mi></mrow><mrow><mtext>RC</mtext></mrow></mfrac></math></p></div>
<p><img src="@@/notes/5a8093e344c92c29.webp" loading="lazy" width="1400" height="495" alt="Diagram"></p>
<p>Figure 1: Exponential decay, and the straight-line ln graph.</p>
<div class="callout callout-note"><p class="callout-title">REMEMBER IT THIS WAY</p><p><strong>“One time constant leaves 37%.”</strong></p></div>
<h2><strong>Worked Examples</strong></h2>
<p>These worked examples are original practice questions in exam style, not past-paper questions.</p>
<h3><strong>Worked Example 1 (Level 1: Basic): time constant</strong></h3>
<p>C = 220 μF discharges through 47 kΩ. Find τ.</p>
<div class="table-wrap"><table><tr><th><strong>Given</strong></th><th>R, C</th></tr><tr><td><strong>Required</strong></td><td>τ</td></tr><tr><td><strong>Equation / idea</strong></td><td>τ = RC</td></tr><tr><td><strong>Working</strong></td><td>τ = 47 000 × 220 × 10⁻⁶ = 10.3 s</td></tr></table></div>
<div class="answer"><p><strong>Ans:</strong> 10 s</p></div>
<h3><strong>Worked Example 2 (Level 2: Intermediate): after a time</strong></h3>
<p>V₀ = 6.0 V and τ = 2.0 s. Find V after 5.0 s.</p>
<div class="table-wrap"><table><tr><th><strong>Given</strong></th><th>V₀, τ, t</th></tr><tr><td><strong>Required</strong></td><td>V</td></tr><tr><td><strong>Equation / idea</strong></td><td>V = V₀ e^(−t/τ)</td></tr><tr><td><strong>Working</strong></td><td>V = 6.0 × e^(−2.5) = 0.49 V</td></tr></table></div>
<div class="answer"><p><strong>Ans:</strong> 0.49 V</p></div>
<h3><strong>Worked Example 3 (Level 3: Advanced): half value</strong></h3>
<p>With τ = 8.0 s, how long until the charge halves?</p>
<div class="table-wrap"><table><tr><th><strong>Given</strong></th><th>τ = 8.0 s</th></tr><tr><td><strong>Required</strong></td><td>t</td></tr><tr><td><strong>Equation / idea</strong></td><td>0.5 = e^(−t/τ)</td></tr><tr><td><strong>Working</strong></td><td>t = τ ln 2 = 5.5 s</td></tr></table></div>
<div class="answer"><p><strong>Ans:</strong> 5.5 s</p></div>
<div class="callout callout-think"><p class="callout-title">QUICK CHECK</p><p><strong>1.</strong> Define time constant.</p><p><strong>2.</strong> R is doubled. What happens to τ?</p><p><strong>3.</strong> What is the gradient of ln V against t?</p><p><strong>4.</strong> What fraction remains after 2τ?</p></div>
<h2><strong>Common mistakes</strong></h2>
<div class="table-wrap"><table><tr><th><strong>Mistake</strong></th><th><strong>Correct idea</strong></th></tr><tr><td>half-life equals τ</td><td>half-life = 0.69τ</td></tr><tr><td>using log₁₀</td><td>use natural log ln</td></tr><tr><td>current assumed constant</td><td>it decays too</td></tr></table></div>
<h2><strong>60-Second Recap</strong></h2>
<ul><li>x = x₀ e^(−t/RC).</li><li>τ = RC.</li><li>ln graph gradient −1/RC.</li></ul>
<h2><strong>Past Paper Questions (2023 to May/June 2025)</strong></h2>
<p>Real 9702 questions, grouped by paper. Try them first. <strong>Code:</strong> 9702/12/M/J/24 Q3 = Paper 1 variant 2, May/June 2024, Question 3. <strong>O/N</strong> = October/November, <strong>F/M</strong> = February/March.</p>
<h3><strong>Paper 4 (A Level Structured Questions)</strong></h3>
<p><strong>Question 1</strong>   <strong>9702/42/O/N/23 Q6</strong>   (October/November 2023, Paper 42, Question 6)<strong>	(9)</strong></p>
<p><img src="@@/notes/bdb1224ac5ec39b1.webp" loading="lazy" width="1400" height="1473" alt="Diagram"></p>
<p><img src="@@/notes/5f3669f71be0926f.webp" loading="lazy" width="1400" height="1148" alt="Diagram"></p>
<p><strong>Question 2</strong>   <strong>9702/42/M/J/25 Q7</strong>   (May/June 2025, Paper 42, Question 7)<strong>	(10)</strong></p>
<p><img src="@@/notes/da79f4981f6bc1fe.webp" loading="lazy" width="1400" height="1650" alt="Diagram"></p>
<p><img src="@@/notes/586104446ab1f836.webp" loading="lazy" width="1400" height="826" alt="Diagram"></p>
<h2><strong>WORKED SOLUTIONS &amp; EXPLANATIONS</strong></h2>
<details class="markscheme"><summary>Show solutions</summary><div>
<p>Mark-by-mark answers to every question in this lesson   |   ✓ = 1 mark</p>
</div></details>
<details class="markscheme"><summary>Past-paper Question 1 (9702/42/O/N/23 Q6)</summary><div>
<p><strong>(a) (i)</strong>  The energy is the area under the graph. ✓</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>E</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><mn>450</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>6</mn></mrow></msup><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><mn>8.0</mn><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>1.8</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>3</mn></mrow></msup><mspace width="0.25em"></mspace><mi>J</mi></math>   ✓</p>
<p><strong>(ii)</strong>  </p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>C</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mi>Q</mi></mrow><mrow><mi>V</mi></mrow></mfrac></math>   ✓</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>C</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mn>450</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>6</mn></mrow></msup></mrow><mrow><mn>8.0</mn></mrow></mfrac><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>5.6</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>5</mn></mrow></msup><mspace width="0.25em"></mspace><mi>F</mi></math>   ✓</p>
<p><strong>(b) (i)</strong>  </p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>V</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><msub><mrow><mi>V</mi></mrow><mrow><mn>0</mn></mrow></msub><mspace width="0.25em"></mspace><msup><mrow><mi>e</mi></mrow><mrow><mo>−</mo><mi>t</mi><mo>/</mo><mi>τ</mi></mrow></msup></math>   ✓</p>
<p>At t = τ, V/8.0 = e⁻¹, so −ln(V/8.0) = 1.0. ✓</p>
<p><strong>(ii)</strong>  From the graph, τ = <strong>3.2 s</strong>. ✓</p>
<p><strong>(iii)</strong>  </p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>τ</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mtext>RC</mtext></math>   ✓</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>R</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mn>3.2</mn></mrow><mrow><mn>5.6</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>5</mn></mrow></msup></mrow></mfrac><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>5.7</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><msup><mrow><mn>10</mn></mrow><mrow><mn>4</mn></mrow></msup><mspace width="0.25em"></mspace><mi>Ω</mi></math>   ✓</p>
</div></details>
<details class="markscheme"><summary>Past-paper Question 2 (9702/42/M/J/25 Q7)</summary><div>
<p><strong>(a)</strong>  V<sub>C</sub> = V<sub>R</sub>. ✓</p>
<p><strong>(b) (i)</strong>  </p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>C</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mi>Q</mi></mrow><mrow><mi>V</mi></mrow></mfrac></math>   ✓</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>C</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mn>7.2</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>3</mn></mrow></msup></mrow><mrow><mn>12</mn></mrow></mfrac><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>6.0</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>4</mn></mrow></msup><mspace width="0.25em"></mspace><mi>F</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>600</mn><mspace width="0.25em"></mspace><mtext>μF</mtext></math>   ✓</p>
<p><strong>(ii)</strong>  </p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>R</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mi>V</mi></mrow><mrow><mi>I</mi></mrow></mfrac></math>   ✓</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>R</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mn>12</mn></mrow><mrow><mn>1.5</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>3</mn></mrow></msup></mrow></mfrac><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>8.0</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><msup><mrow><mn>10</mn></mrow><mrow><mn>3</mn></mrow></msup><mspace width="0.25em"></mspace><mi>Ω</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>8.0</mn><mspace width="0.25em"></mspace><mtext>kΩ</mtext></math>   ✓</p>
<p><strong>(iii)</strong>  </p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>τ</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mtext>RC</mtext></math>   ✓</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>τ</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>8000</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><mn>6.0</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>4</mn></mrow></msup><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>4.8</mn><mspace width="0.25em"></mspace><mi>s</mi></math>   ✓</p>
<p><strong>(c)</strong>  Any two, one mark each:</p>
<ul><li>Q is proportional to V and I is proportional to V, so Q is proportional to I ✓</li><li>the current is the rate of change of charge ✓</li></ul>
<p>Then:</p>
<p>The rate of change of Q is proportional to Q, so the change is exponential. ✓</p>
</div></details>
<details class="markscheme"><summary>Quick Check answers</summary><div>
<p><strong>1.</strong>  See the key definition.      <strong>2.</strong>  It doubles.      <strong>3.</strong>  −1/RC      <strong>4.</strong>  About 14 %.</p>
</div></details>
