---
title: 곡선의 쌍곡 길이
title_en: Hyperbolic Length of a Curve
aliases: [쌍곡 길이, hyperbolic length, hyperbolic arc length]
kind: definition
field: geometry
msc: ["51M10", "30F45"]
level: undergrad
summary: "상반평면 안의 곡선열의 쌍곡 길이를, 그 곡선열을 따라 허수부의 역수를 호의 길이로 적분한 수로 정의한다. 이어 붙이기, 뒤집기, 다시 매기기에 관한 성질을 적고, 일차분수변환과 허수축에 대한 대칭으로 옮겨도 쌍곡 길이가 같다는 것과 정칙함수로 옮기면 늘지 않는다는 것을 보인다."
requires: [interval, real-number-arithmetic, order-properties-of-reals, real-function-space, norm-in-inner-product-space, continuous-map, riemann-integral, monotonicity-of-the-integral, curve-on-a-closed-interval, chain-of-curves, reparametrization-of-a-curve, length-of-a-curve, line-integral-of-a-function, natural-logarithm, complex-number, modulus-of-complex-number, complex-conjugate, complex-derivative, hyperbolic-distance, hyperbolic-tangent-and-inverses, derivative-of-complex-valued-function, primitive-and-path-integral, holomorphic-derivatives-and-cauchy-estimates, plane-and-complex-plane, upper-half-plane, half-plane-automorphisms, hyperbolic-isometry]
sources:
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, Definition, p.91, Example 1, p.92–93, p.94–95"
    checked: original
    note: "출처는 상반평면 {(u, v) : v > 0} 에 제1 기본형식 E = G = 1/v², F = 0 을 주고 곡선의 길이를 그것으로 잰다. 곡선 (u(t), v(t)) 의 길이는 √(u′² + v′²)/v 의 적분이고, (1)과 같다. Example 1 은 세로 선분과 반원의 호의 길이를 구한다. 일차분수변환이 이 형식을 보존한다는 계산(p.95)이 (3)의 앞부분과 같다. 예시 '세로 선분과 가로 선분'의 앞의 값은 Example 1 의 것이다."
  - ref: martelli-geometric-topology
    loc: "2.1.8 The half-space model, Proposition 2.1.23, p.54–55; 2.1.10 Isometries of the conformal models, Proposition 2.1.27, p.56; 2.2.1 Points at infinity, Figure 2.9, p.59"
    checked: original
    note: "출처는 반공간 모형의 리만 계량이 유클리드 계량을 x_n² 으로 나눈 것임을 보이고, 가로 이동과 확대와 반전이 그것을 보존한다고 증명한다. 접벡터의 길이를 마지막 좌표로 나누어 잰다는 점이 이 항목의 정의와 같다. Figure 2.9 는 두 세로선 사이의 높이 x_n 인 가로 선분의 쌍곡 길이가 유클리드 거리를 x_n 으로 나눈 것이라고 적는다. 예시 '세로 선분과 가로 선분'의 뒤의 값과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 전단사 $\varpi : \mathbb{R}^2 \to \mathbb{C}$, $\varpi(x) = x_1 + x_2i$를 쓴다. 연속미분가능한 곡선, 뒤집은 곡선 $\gamma^-$, 선분 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], 곡선열, 그 상, 이은 곡선열, 뒤집은 곡선열 $\Gamma^-$는 [[chain-of-curves|곡선열]], 선적분 $\int_\Gamma f\,ds$는 [[line-integral-of-a-function|함수의 선적분]], 길이 $\ell(\Gamma)$는 [[length-of-a-curve|곡선의 길이]]의 것이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 함수 $h_A$와 $\operatorname{ref}_0$은 [[hyperbolic-isometry|쌍곡 등거리사상]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다.

**𝔥 안의 곡선열.** $\mathbb{R}^2$의 곡선열 $\Gamma$의 상이 $\{x \in \mathbb{R}^2 : 0 < x_2\} = \varpi^{-1}(\mathfrak{H})$의 부분집합일 때 $\Gamma$를 **$\mathfrak{H}$ 안의 곡선열**이라 한다. 이때 $\Gamma$의 점은 $\varpi$로 옮긴 복소수로 말한다. 곧 "$z$에서 $w$로 가는 $\mathfrak{H}$ 안의 곡선열"은 시작점이 $\varpi^{-1}(z)$이고 끝점이 $\varpi^{-1}(w)$인 것이고, "$\Gamma$의 $\mathfrak{H}$에서의 상"은 $\Gamma$의 상을 $\varpi$로 옮긴 $\mathfrak{H}$의 부분집합이다. 곡선 하나 $\gamma$도 곡선열 $(\gamma)$로 보아 같이 말한다.

**쌍곡 길이.** $\Gamma$가 $\mathfrak{H}$ 안의 곡선열이면, $x$에서의 값이 $1/x_2$인 함수는 $\varpi^{-1}(\mathfrak{H})$ 위에서 연속이다. 실수
$$
\ell_{\mathfrak{H}}(\Gamma) = \int_\Gamma \frac{1}{x_2}\,ds
$$
를 $\Gamma$의 **쌍곡 길이**(hyperbolic length)라 한다. $\ell_{\mathfrak{H}}((\gamma))$를 $\ell_{\mathfrak{H}}(\gamma)$로도 쓴다. 구별할 때는 $\ell(\Gamma)$를 유클리드 길이라 부른다.

**함수로 옮긴 곡선열.** $F : \mathfrak{H} \to \mathfrak{H}$가 정칙함수이거나 $\operatorname{ref}_0$이고 $\Gamma = (\gamma_1, \dots, \gamma_k)$가 $\mathfrak{H}$ 안의 곡선열이면, $j$번째 곡선이 $\varpi^{-1} \circ F \circ \varpi \circ \gamma_j$인 열은 $\mathfrak{H}$ 안의 곡선열이다(아래 증명). 이것을 $\Gamma$를 **$F$로 옮긴 곡선열**이라 한다. $\Gamma$가 $z$에서 $w$로 가면 이것은 $F(z)$에서 $F(w)$로 간다.

다음이 성립한다. 아래에서 $\Gamma = (\gamma_1, \dots, \gamma_k)$와 $\Delta$는 $\mathfrak{H}$ 안의 곡선열이다.

1. (적분으로) $\gamma : [a, b] \to \mathbb{R}^2$가 $\mathfrak{H}$ 안의 연속미분가능한 곡선이고 $g = \varpi \circ \gamma$이면
   $$
   \ell_{\mathfrak{H}}(\gamma) = \int_a^b \frac{|g'(t)|}{\operatorname{Im} g(t)}\,dt
   $$
   이다. $\ell_{\mathfrak{H}}(\Gamma)$는 $\ell_{\mathfrak{H}}(\gamma_1), \dots, \ell_{\mathfrak{H}}(\gamma_k)$의 합이다.
2. (이어 붙이기, 뒤집기, 쪼개기, 다시 매기기)
   - (i) $\Gamma$의 끝점이 $\Delta$의 시작점이면, 둘을 이은 곡선열의 쌍곡 길이는 $\ell_{\mathfrak{H}}(\Gamma) + \ell_{\mathfrak{H}}(\Delta)$이다.
   - (ii) $\ell_{\mathfrak{H}}(\Gamma^-) = \ell_{\mathfrak{H}}(\Gamma)$이다.
   - (iii) $\gamma : [a, b] \to \mathbb{R}^2$가 $\mathfrak{H}$ 안의 연속미분가능한 곡선이고 $a < c < b$이면 $\ell_{\mathfrak{H}}(\gamma) = \ell_{\mathfrak{H}}(\gamma|_{[a, c]}) + \ell_{\mathfrak{H}}(\gamma|_{[c, b]})$이다.
   - (iv) $h : [c, d] \to [a, b]$가 연속미분가능하고 끝점을 지키며 $0 \le h'$이거나, 끝점을 맞바꾸며 $h' \le 0$이면 $\ell_{\mathfrak{H}}(\gamma \circ h) = \ell_{\mathfrak{H}}(\gamma)$이다.
3. (**등거리사상으로 옮기기**) $A$의 성분이 실수이고 $\det A > 0$이면, $\Gamma$를 $h_A$로 옮긴 곡선열과 $\operatorname{ref}_0$으로 옮긴 곡선열의 쌍곡 길이는 모두 $\ell_{\mathfrak{H}}(\Gamma)$이다.
4. (유클리드 길이와 견주기) $m$, $M$이 양의 실수이고 $\Gamma$의 $\mathfrak{H}$에서의 상의 모든 점 $z$에서 $m \le \operatorname{Im} z \le M$이면
   $$
   \frac{1}{M}\,\ell(\Gamma) \le \ell_{\mathfrak{H}}(\Gamma) \le \frac{1}{m}\,\ell(\Gamma)
   $$
   이다. 이런 $m$, $M$은 언제나 있다.
5. (길이 $0$) $0 \le \ell_{\mathfrak{H}}(\Gamma)$이고, $\ell_{\mathfrak{H}}(\Gamma) = 0$인 것은 정확히 $\Gamma$의 상이 한 점일 때이다.
6. (정칙함수로 옮기기) $f : \mathfrak{H} \to \mathfrak{H}$가 정칙함수이면, $\Gamma$를 $f$로 옮긴 곡선열의 쌍곡 길이는 $\ell_{\mathfrak{H}}(\Gamma)$ 이하이다.
:::

:::english
We use the bijection $\varpi : \mathbb{R}^2 \to \mathbb{C}$, $\varpi(x) = x_1 + x_2i$. Continuously differentiable curves, reversed curves $\gamma^-$, segment curves, chains of curves, their images, concatenated chains, reversed chains $\Gamma^-$, line integrals $\int_\Gamma f\,ds$ and lengths $\ell(\Gamma)$ are those of their entries, as are the upper half-plane $\mathfrak{H}$, the functions $h_A$ and $\operatorname{ref}_0$, and holomorphic functions.

**Chains of curves in 𝔥.** If the image of a chain $\Gamma$ of curves in $\mathbb{R}^2$ is a subset of $\{x \in \mathbb{R}^2 : 0 < x_2\} = \varpi^{-1}(\mathfrak{H})$, we call $\Gamma$ a **chain of curves in $\mathfrak{H}$**. We then name its points by the complex numbers to which $\varpi$ carries them: "a chain of curves in $\mathfrak{H}$ from $z$ to $w$" has initial point $\varpi^{-1}(z)$ and terminal point $\varpi^{-1}(w)$, and "the image of $\Gamma$ in $\mathfrak{H}$" is the subset of $\mathfrak{H}$ to which $\varpi$ carries the image of $\Gamma$. A single curve $\gamma$ is treated as the chain $(\gamma)$.

**Hyperbolic length.** If $\Gamma$ is a chain of curves in $\mathfrak{H}$, the function whose value at $x$ is $1/x_2$ is continuous on $\varpi^{-1}(\mathfrak{H})$. The real number
$$
\ell_{\mathfrak{H}}(\Gamma) = \int_\Gamma \frac{1}{x_2}\,ds
$$
is called the **hyperbolic length** of $\Gamma$. We also write $\ell_{\mathfrak{H}}(\gamma)$ for $\ell_{\mathfrak{H}}((\gamma))$. To distinguish it, $\ell(\Gamma)$ is called the Euclidean length.

**Moving a chain by a function.** If $F : \mathfrak{H} \to \mathfrak{H}$ is holomorphic or is $\operatorname{ref}_0$, and $\Gamma = (\gamma_1, \dots, \gamma_k)$ is a chain of curves in $\mathfrak{H}$, then the list whose $j$-th curve is $\varpi^{-1} \circ F \circ \varpi \circ \gamma_j$ is a chain of curves in $\mathfrak{H}$ (see the proof). We call it the chain obtained by **moving $\Gamma$ by $F$**. If $\Gamma$ goes from $z$ to $w$, it goes from $F(z)$ to $F(w)$.

The following hold. Below, $\Gamma = (\gamma_1, \dots, \gamma_k)$ and $\Delta$ are chains of curves in $\mathfrak{H}$.

1. (As an integral) If $\gamma : [a, b] \to \mathbb{R}^2$ is a continuously differentiable curve in $\mathfrak{H}$ and $g = \varpi \circ \gamma$, then
   $$
   \ell_{\mathfrak{H}}(\gamma) = \int_a^b \frac{|g'(t)|}{\operatorname{Im} g(t)}\,dt.
   $$
   $\ell_{\mathfrak{H}}(\Gamma)$ is the sum of $\ell_{\mathfrak{H}}(\gamma_1), \dots, \ell_{\mathfrak{H}}(\gamma_k)$.
2. (Concatenation, reversal, splitting, reparametrization)
   - (i) If the terminal point of $\Gamma$ is the initial point of $\Delta$, the hyperbolic length of their concatenation is $\ell_{\mathfrak{H}}(\Gamma) + \ell_{\mathfrak{H}}(\Delta)$.
   - (ii) $\ell_{\mathfrak{H}}(\Gamma^-) = \ell_{\mathfrak{H}}(\Gamma)$.
   - (iii) If $\gamma : [a, b] \to \mathbb{R}^2$ is a continuously differentiable curve in $\mathfrak{H}$ and $a < c < b$, then $\ell_{\mathfrak{H}}(\gamma) = \ell_{\mathfrak{H}}(\gamma|_{[a, c]}) + \ell_{\mathfrak{H}}(\gamma|_{[c, b]})$.
   - (iv) If $h : [c, d] \to [a, b]$ is continuously differentiable and either preserves endpoints with $0 \le h'$ or exchanges endpoints with $h' \le 0$, then $\ell_{\mathfrak{H}}(\gamma \circ h) = \ell_{\mathfrak{H}}(\gamma)$.
3. (**Moving by isometries**) If $A$ is a real matrix with $\det A > 0$, the chains obtained by moving $\Gamma$ by $h_A$ and by $\operatorname{ref}_0$ both have hyperbolic length $\ell_{\mathfrak{H}}(\Gamma)$.
4. (Comparison with Euclidean length) If $m$, $M$ are positive real numbers with $m \le \operatorname{Im} z \le M$ for every point $z$ of the image of $\Gamma$ in $\mathfrak{H}$, then
   $$
   \frac{1}{M}\,\ell(\Gamma) \le \ell_{\mathfrak{H}}(\Gamma) \le \frac{1}{m}\,\ell(\Gamma).
   $$
   Such $m$, $M$ always exist.
5. (Length $0$) $0 \le \ell_{\mathfrak{H}}(\Gamma)$, and $\ell_{\mathfrak{H}}(\Gamma) = 0$ if and only if the image of $\Gamma$ is a single point.
6. (Moving by holomorphic functions) If $f : \mathfrak{H} \to \mathfrak{H}$ is holomorphic, the chain obtained by moving $\Gamma$ by $f$ has hyperbolic length at most $\ell_{\mathfrak{H}}(\Gamma)$.
:::

## 직관

같은 걸음을 걸어도 높은 곳에서는 조금 간 것으로 치고 실수축 가까이에서는 많이 간 것으로 치는 자를 생각하면 됩니다. 높이가 $y$인 곳에서 유클리드 길이가 $\varepsilon$인 짧은 걸음은 쌍곡 길이로 거의 $\varepsilon/y$입니다. 이런 걸음을 곡선을 따라 모두 더한 것이 쌍곡 길이입니다.

상반평면을 $2$배로 늘리면 걸음도 $2$배가 되고 높이도 $2$배가 되므로 비율은 그대로입니다. 더 일반인 일차분수변환 $h_A$에서도 점 $z$ 가까이의 짧은 걸음은 $|h_A'(z)|$배가 되는데, 이 배율이 정확히 높이가 바뀐 비율 $\operatorname{Im} h_A(z)/\operatorname{Im} z$와 같습니다. 그래서 걸음 하나하나의 쌍곡 길이가 보존됩니다. 정칙함수에서는 이 배율이 높이의 비율을 넘지 못하므로 길이가 늘지 않습니다.

곡선은 $\mathbb{R}^2$의 값을 갖는 함수이고 상반평면은 복소수의 집합이라, 두 말을 잇는 $\varpi$가 정의에 들어갑니다. 한 번 정해 둔 뒤에는 곡선의 점을 그냥 복소수로 부릅니다.

## 성질의 증명

:::proof
"선적분 (3)"처럼 쓴 것은 [[line-integral-of-a-function|함수의 선적분]]의 번호이다.

**함수로 옮긴 것이 곡선열이라는 증명.** $\gamma_j$의 정의역을 $[a_j, b_j]$라 하고 $g_j = \varpi \circ \gamma_j$로 두자. ℝ² 와 ℂ, 직각 회전의 (8)의 (i)에 의해 $g_j$는 연속미분가능하고 $g_j'(t) = \varpi(\gamma_j'(t))$이다. $F$가 정칙함수이면 $F'$은 연속이므로([[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)) [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)에 의해 $F \circ g_j$는 연속미분가능하고
$$
(F \circ g_j)'(t) = F'(g_j(t))\,g_j'(t)
$$
이다. $F = \operatorname{ref}_0$이면 $F \circ g_j$의 실수부는 $-\operatorname{Re} g_j$, 허수부는 $\operatorname{Im} g_j$이므로 연속미분가능하고, 그 미분계수는 $-\overline{g_j'(t)}$이다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]). 어느 경우에나 같은 번호 (8)의 (i)에 의해 $\varpi^{-1} \circ F \circ g_j$는 $[a_j, b_j]$ 위의 연속미분가능한 곡선이다. $F$의 값은 $\mathfrak{H}$에 들고, $\gamma_j(b_j) = \gamma_{j+1}(a_{j+1})$이면 옮긴 곡선들도 그 점에서 이어지므로 이것은 $\mathfrak{H}$ 안의 곡선열이다. 시작점과 끝점에 관한 말도 나온다.

**1의 증명.** $\lVert \gamma'(t) \rVert = |\varpi(\gamma'(t))| = |g'(t)|$이고(ℝ² 와 ℂ, 직각 회전의 (3)의 (i)과 (8)의 (i)) $\gamma(t)$의 둘째 좌표는 $\operatorname{Im} g(t)$이다. 선적분의 정의에 넣으면 첫 문장이다. 둘째 문장은 곡선열을 따른 선적분의 정의이다.

**2의 증명.** 차례로 선적분 (7)의 (ii), (7)의 (iii), (6), (5)의 (ii)이다.

**3의 증명.** 곡선 하나마다 보면 된다. $g = \varpi \circ \gamma$라 하자. [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]]의 (1)에 의해 $\mathfrak{H}$의 모든 $z = g(t)$에서
$$
|h_A'(z)| = \frac{\det A}{|cz + d|^2} = \frac{\operatorname{Im} h_A(z)}{\operatorname{Im} z}
$$
이다($c$, $d$는 $A$의 둘째 행의 성분). 따라서
$$
\begin{aligned}
\frac{|(h_A \circ g)'(t)|}{\operatorname{Im} h_A(g(t))} &= \frac{|h_A'(g(t))|\,|g'(t)|}{\operatorname{Im} h_A(g(t))} \\
&= \frac{|g'(t)|}{\operatorname{Im} g(t)}
\end{aligned}
$$
이고, (1)에 의해 두 쌍곡 길이가 같다. $\operatorname{ref}_0$에서는 $|-\overline{g'(t)}| = |g'(t)|$이고 허수부가 바뀌지 않으므로 같다.

**4의 증명.** 상의 모든 점에서 $1/M \le 1/x_2 \le 1/m$이다. 곡선마다 선적분 (3)의 단조성과 (1)을 쓰면 $\ell(\gamma_j)/M \le \ell_{\mathfrak{H}}(\gamma_j) \le \ell(\gamma_j)/m$이고, $j$에 대해 더하면 진술의 부등식이다. 곡선열의 (2)에 의해 $\Gamma$의 상은 콤팩트이고, $\varpi$는 거리를 보존하므로 $\Gamma$의 $\mathfrak{H}$에서의 상 $K$는 $\mathbb{C}$의 콤팩트 부분집합이다. 상반평면의 (6)에 의해 $K$의 모든 점에서 $y_0 \le \operatorname{Im} z$이고 $|z| \le R$인 $y_0 > 0$과 $R \ge 1$이 있으므로 $m = y_0$, $M = R$이면 된다.

**5의 증명.** 선적분 (3)에 의해 $0 \le \ell_{\mathfrak{H}}(\gamma_j)$이므로 $0 \le \ell_{\mathfrak{H}}(\Gamma)$이다. $\ell_{\mathfrak{H}}(\Gamma) = 0$이면 (4)에 의해 $\ell(\Gamma) = 0$이고, 모든 $j$에서 $\ell(\gamma_j) = 0$이므로 곡선의 길이의 (3)에 의해 $\gamma_j$는 상수 곡선이다. 이웃한 곡선은 끝점과 시작점이 같으므로 상은 한 점이다. 거꾸로 상이 한 점이면 모든 $\gamma_j$가 상수 곡선이어서 $g_j' = 0$이고 (1)에 의해 쌍곡 길이는 $0$이다.

**6의 증명.** 상반평면의 쌍정칙 자기동형의 (6)의 둘째 부등식에 의해 $\mathfrak{H}$의 모든 $z$에서 $|f'(z)|/\operatorname{Im} f(z) \le 1/\operatorname{Im} z$이다. 곡선 하나에서 $g = \varpi \circ \gamma$이면
$$
\frac{|(f \circ g)'(t)|}{\operatorname{Im} f(g(t))} \le \frac{|g'(t)|}{\operatorname{Im} g(t)}
$$
이므로 (1)과 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)에 의해 쌍곡 길이는 늘지 않는다. $j$에 대해 더한다.
:::

## 예시와 반례

:::example[세로 선분과 가로 선분]
$0 < a < b$이고 $x$가 실수이면, $x + ia$에서 $x + ib$로 가는 선분 곡선은 $g(t) = x + i(a + t(b - a))$로 적히고 쌍곡 길이는
$$
\int_0^1 \frac{b - a}{a + t(b - a)}\,dt = \ln b - \ln a
$$
입니다. 높이가 $h$인 두 점 $ih$와 $c + ih$를 잇는 가로 선분의 쌍곡 길이는 $\tfrac{|c|}{h}$입니다. 높이를 두 배로 하면 가로 선분의 쌍곡 길이는 절반이 됩니다.
:::

:::example[같은 두 점을 잇는 두 곡선]
$i$에서 $2 + i$로 가는 가로 선분의 쌍곡 길이는 $2$입니다. $i$에서 $2i$로, $2 + 2i$로, $2 + i$로 차례로 가는 꺾은선의 쌍곡 길이는 $\ln 2 + \tfrac{2}{2} + \ln 2 = 1 + 2\ln 2 \approx 2.3863$입니다. 높이 $\tfrac{3}{2}$까지만 올라가면 $2\ln\tfrac{3}{2} + \tfrac{4}{3} \approx 2.1443$입니다. 두 꺾은선은 모두 가로 선분보다 깁니다. 세 곡선의 쌍곡 길이는 모두 [[hyperbolic-distance|쌍곡 거리]] $d_{\mathfrak{H}}(i, 2 + i) = 2\operatorname{arsinh} 1 \approx 1.7627$보다 큽니다.
:::

:::counterexample[z + i 로 옮기면 쌍곡 길이가 줄어드는 곡선이 있다]
$i$에서 $2i$로 가는 선분 곡선의 쌍곡 길이는 $\ln 2$입니다. $f(z) = z + i$로 옮기면 $2i$에서 $3i$로 가는 선분 곡선이 되고 쌍곡 길이는 $\ln\tfrac{3}{2}$입니다. $f$는 유클리드 길이를 보존하지만 쌍곡 길이를 보존하지 않습니다. (6)이 말하는 부등호가 순부등호인 예입니다.
:::

## 확인 질문

:::check[한 점에 머무는 상수 곡선의 쌍곡 길이는 얼마인가?]
$0$입니다. (1)에서 $g' = 0$이기 때문입니다. (5)에 의해 상이 한 점보다 많은 곡선열의 쌍곡 길이는 양수입니다.
:::

:::check[유클리드 길이가 $1$인 선분의 쌍곡 길이는 얼마나 커질 수 있는가?]
한계가 없습니다. 높이가 $h$인 가로 선분의 쌍곡 길이는 $\tfrac{1}{h}$이고, $h$를 작게 하면 얼마든지 커집니다. 거꾸로 $h$를 크게 하면 얼마든지 작아지지만 (5)에 의해 $0$이 되지는 않습니다.
:::
