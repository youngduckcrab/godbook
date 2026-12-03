---
title: 주기함수
title_en: Periodic Function
aliases: [주기, 주기적 연장, p-주기함수, periodic function, period, periodic extension]
kind: definition
field: harmonic-analysis
msc: ["42A99"]
level: undergrad
summary: "양수 p 에 대하여 모든 실수 x 에서 f(x + p) = f(x) 인 함수 f : ℝ → ℂ 를 p-주기함수라 한다. 정수배만큼 옮겨도 값이 같다는 것, 합·곱·켤레·실수부·허수부·절댓값과 옮기기·뒤집기가 주기를 지킨다는 것, 한 주기 구간 위의 함수의 주기적 연장이 하나뿐이라는 것과 그것이 연속일 조건, 연속인 주기함수가 유계이고 고르게 연속이라는 것을 진술한다."
requires: [function, function-composition, mathematical-induction, natural-numbers-are-infinite, well-ordering-principle, recursion-theorem, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, interval, real-valued-function, continuous-function, extreme-value-theorem, continuous-on-closed-interval-is-uniformly-continuous, continuous-map, pasting-lemma, continuity-agrees-with-analysis, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-plane-as-metric-space, continuity-of-complex-operations]
sources:
  - ref: lebl-diffyqs
    loc: "4.2.1소절 Periodic functions and motivation, Example 4.2.1 (p.198)"
    checked: original
    note: "출처는 모든 t 에서 f(t) = f(t + P) 이면 f 가 주기 P 를 갖는다(P-periodic)고 하고, P-주기함수는 2P-주기, 3P-주기이기도 하며 상수함수는 모든 주기를 갖는다(연습으로 둔다)고 적는다(p.198). 이 항목은 p > 0 을 정의에 넣고, 정수배를 (2)로, 상수함수를 (3)으로 증명한다. 출처는 [−L, L] 위의 함수를 [L, 3L] 에서 f(t − 2L), [−3L, −L] 에서 f(t + 2L) 로 정하는 식으로 '그렇게 계속' 늘이고, 이것이 되려면 f(−L) = f(L) 이 필요하며 (−L, L] 위의 함수에서 시작해도 된다고 적는다. (4)는 한 주기 구간 위의 함수마다 그 연장이 정확히 하나 있음을 아르키메데스 성질의 정수로 보이고, (5)는 끝값이 같을 때 연장이 연속임을 보인다. 예시 '끝값이 같은 이차함수를 늘인 2-주기함수'는 출처의 Example 4.2.1(1 − t² 을 [−1, 1] 에서 2-주기로 늘인다)과 같은 발상이다. 출처는 같은 쪽에서 늘인 함수에 원래의 식을 [−1, 1] 밖에서 쓰면 안 된다고 경고한다. 그 예시의 마지막 문장이 같은 말이다."
  - ref: lebl-basic-analysis
    loc: "3.3.3소절 Exercises, Exercise 3.3.8 (p.136); 3.4.4소절 Exercises, Exercise 3.4.15 (p.144)"
    checked: original
    note: "Exercise 3.3.8 은 연속이고 주기 P > 0 인 f : ℝ → ℝ 가 최댓값과 최솟값을 가짐을, Exercise 3.4.15 는 같은 f 가 고르게 연속임을 보이게 한다. 두 연습문제 모두 주기를 '모든 x ∈ ℝ 에서 f(x + P) = f(x)' 로 풀어 적는다. (6)과 (7)의 실함수판이 이 두 연습문제의 진술이고, 이 항목은 증명을 쓰고 복소수값 함수로 넓힌다."
  - ref: lebl-basic-analysis-2
    loc: "11.4.2소절 Trigonometric functions and π, Proposition 11.4.2 (xii) (p.165); 11.8.2소절 Fourier series, Example 11.8.3 뒤의 문단 (p.195); 11.2절 Swapping limits, 11.2.3소절 Differentiation, Example 11.2.15 (p.150)"
    checked: original
    note: "Proposition 11.4.2 (xii)(p.165)는 사인과 코사인이 2π-periodic 이고 더 작은 주기로는 periodic 이 아니라고 적어, 주기를 가장 작은 것에 한하지 않는 이 항목의 쓰임과 같다. p.195 는 이 맥락의 연속이 끝점 ±π 를 포함한 주기적 연장의 연속이라고 하고, (−π, π] 위의 f(x) = x 를 주기적으로 늘인 함수는 ±π 에서 연속이 아니라고 적는다. 반례 '끝값이 다른 x 의 1-주기적 연장'은 같은 발상이다(구간 [0, 1) 과 주기 1 로 바꾸었다). Example 11.2.15(p.150)는 [−1, 1] 위의 |x| 를 2-주기로 늘인 함수가 연속이라고 적는다. 예시 '끝값이 같은 이차함수를 늘인 2-주기함수'와 (5)가 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 메모와 수치를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레 $\overline{z}$는 [[complex-conjugate]], 절댓값 $|z|$는 [[modulus-of-complex-number]]의 것이다. 함수 $f, g : \mathbb{R} \to \mathbb{C}$와 복소수 $c$에 대한 $\operatorname{Re} f$, $\operatorname{Im} f$, $|f| : \mathbb{R} \to \mathbb{R}$와 $f + g$, $f - g$, $fg$, $cf$, $\overline{f} : \mathbb{R} \to \mathbb{C}$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 머리말에서 $Z = \mathbb{R}$로 둔 것이다. 구간과 그 기호 $[a, b]$, $[a, b)$는 [[interval]]의 것이고, 실함수와 제한은 [[real-valued-function]]의 것이다. $\mathbb{R}$와 그 부분집합에는 보통 거리의 부분공간 거리와 그 거리위상을, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]와 그 거리위상을 주고, 함수 $\mathbb{R} \to \mathbb{C}$의 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 실함수의 연속은 [[continuous-function|연속함수]]의 것이다.

**주기와 주기함수.** $p$를 양의 실수라 하자. 함수 $f : \mathbb{R} \to \mathbb{C}$가 **$p$-주기**($p$-periodic)라는 것은 정확히 모든 실수 $x$에서 $f(x + p) = f(x)$일 때이다. 이때 $f$를 **$p$-주기함수**라 하고, $p$를 $f$의 **주기**(period)라 한다. 어떤 양의 실수 $p$에 대하여 $p$-주기인 함수를 **주기함수**(periodic function)라 한다. 실함수 $u : \mathbb{R} \to \mathbb{R}$에 대해서도, 모든 실수 $x$에서 $u(x + p) = u(x)$일 때 같은 말을 쓴다. 주기는 양수만 말하며, 가장 작은 것을 뜻하지 않는다.

다음이 성립한다. 아래에서 $p$는 양의 실수, $f, g : \mathbb{R} \to \mathbb{C}$와 $u : \mathbb{R} \to \mathbb{R}$는 함수, $c$는 복소수, $s$와 $a$는 실수이다.

1. (실숫값과 복소수값) $u$가 $p$-주기인 것은 정확히 [[function-composition|합성]] $\iota \circ u : \mathbb{R} \to \mathbb{C}$가 $p$-주기일 때이다. $f$가 $p$-주기인 것은 정확히 $\operatorname{Re} f$와 $\operatorname{Im} f$가 둘 다 $p$-주기일 때이다.
2. (정수배만큼 옮기기) $f$가 $p$-주기이면 모든 실수 $x$와 모든 정수 $k$에서 $f(x + kp) = f(x)$이다. 따라서 모든 자연수 $k$에서 $kp$도 $f$의 주기이다. $u$에 대해서도 같다.
3. (연산, 옮기기, 뒤집기) $f$와 $g$가 $p$-주기이면 $f + g$, $f - g$, $fg$, $cf$, $\overline{f}$는 $p$-주기이고, 실함수 $\operatorname{Re} f$, $\operatorname{Im} f$, $|f|$도 $p$-주기이다. 값이 하나의 복소수인 상수함수 $\mathbb{R} \to \mathbb{C}$와 값이 하나의 실수인 상수함수 $\mathbb{R} \to \mathbb{R}$는 모든 양의 실수 $p$에 대하여 $p$-주기이다. 또 $f$가 $p$-주기이면, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $x$에서의 값이 $f(x + s)$인 함수와 $f(-x)$인 함수 $\mathbb{R} \to \mathbb{C}$가 있고, 이 둘도 $p$-주기이다. $u$에 대해서도 같다.
4. (주기적 연장)
   - (i) 모든 실수 $x$에 대하여 $a + kp \le x < a + (k + 1)p$인 정수 $k$가 정확히 하나 있다.
   - (ii) $g_0 : [a, a + p) \to \mathbb{C}$가 함수이면, $[a, a + p)$의 모든 $x$에서 $F(x) = g_0(x)$인 $p$-주기함수 $F : \mathbb{R} \to \mathbb{C}$가 정확히 하나 있다. 그 값은, 실수 $x$에 대하여 (i)의 정수를 $k$라 할 때 $F(x) = g_0(x - kp)$이다. 이 $F$를 $g_0$의 **$p$-주기적 연장**($p$-periodic extension)이라 한다. $g_0$의 값이 모두 실수인 함수 $[a, a + p) \to \mathbb{R}$이면 같은 식으로 실함수인 $p$-주기적 연장 $\mathbb{R} \to \mathbb{R}$가 정확히 하나 있다.
   - (iii) $g_0 : [a, a + p] \to \mathbb{C}$가 닫힌구간 위의 함수이면, $g_0$의 $p$-주기적 연장은 제한 $g_0|_{[a, a + p)}$의 $p$-주기적 연장을 뜻한다. 이 연장 $F$는 $[a, a + p)$의 모든 $x$에서 $F(x) = g_0(x)$이고, $F(a + p) = g_0(a + p)$인 것은 정확히 $g_0(a) = g_0(a + p)$일 때이다. $g_0(a) \ne g_0(a + p)$이면 $[a, a + p]$의 모든 $x$에서 $g_0$와 값이 같은 $p$-주기함수 $\mathbb{R} \to \mathbb{C}$는 없다.
5. (연속인 연장) $g_0 : [a, a + p] \to \mathbb{C}$가 연속이고 $g_0(a) = g_0(a + p)$이면, $g_0$의 $p$-주기적 연장 $F$는 연속이고 $[a, a + p]$의 모든 $x$에서 $F(x) = g_0(x)$이다. 거꾸로 $f$가 연속인 $p$-주기함수이면 제한 $f|_{[a, a + p]}$는 연속이고 $f(a) = f(a + p)$이다.
6. (유계와 최댓값) $f$가 연속인 $p$-주기함수이면 $0 \le c_0 \le p$인 실수 $c_0$이 있어 모든 실수 $x$에서 $|f(x)| \le |f(c_0)|$이다. 특히 모든 실수 $x$에서 $|f(x)| \le B$인 실수 $B$가 있다. $u$가 연속인 $p$-주기함수이면 $0 \le c_1 \le p$, $0 \le d_1 \le p$인 실수 $c_1$, $d_1$이 있어 모든 실수 $x$에서 $u(d_1) \le u(x) \le u(c_1)$이다.
7. (고른 연속) $f$가 연속인 $p$-주기함수이면, 모든 실수 $\varepsilon > 0$에 대하여 실수 $\delta > 0$이 있어 $|x - y| < \delta$인 모든 실수 $x$, $y$에서 $|f(x) - f(y)| < \varepsilon$이다. $u$가 연속인 $p$-주기함수이면, 모든 실수 $\varepsilon > 0$에 대하여 실수 $\delta > 0$이 있어 $|x - y| < \delta$인 모든 실수 $x$, $y$에서 $|u(x) - u(y)| < \varepsilon$이다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field; the conjugate $\overline{z}$ and the modulus $|z|$ are those of the corresponding entries. For functions $f, g : \mathbb{R} \to \mathbb{C}$ and a complex number $c$, the functions $\operatorname{Re} f$, $\operatorname{Im} f$, $|f| : \mathbb{R} \to \mathbb{R}$ and $f + g$, $f - g$, $fg$, $cf$, $\overline{f} : \mathbb{R} \to \mathbb{C}$ are those of the preamble of the entry on continuity of complex operations with $Z = \mathbb{R}$. Intervals and the symbols $[a, b]$, $[a, b)$ are those of the entry on intervals, and real-valued functions and restrictions are those of the entry on real-valued functions. $\mathbb{R}$ and its subsets carry the subspace metric of the usual metric and its metric topology, $\mathbb{C}$ carries the metric of the complex plane and its metric topology, and continuity of functions $\mathbb{R} \to \mathbb{C}$ is that of continuous maps between topological spaces. Continuity of real-valued functions is that of the entry on continuous functions.

**Periods and periodic functions.** Let $p$ be a positive real number. A function $f : \mathbb{R} \to \mathbb{C}$ is **$p$-periodic** precisely when $f(x + p) = f(x)$ for every real number $x$. In that case $f$ is called a **$p$-periodic function** and $p$ is called a **period** of $f$. A function that is $p$-periodic for some positive real number $p$ is called a **periodic function**. For a real-valued function $u : \mathbb{R} \to \mathbb{R}$ we use the same words when $u(x + p) = u(x)$ for every real number $x$. Periods are always positive, and a period need not be the smallest one.

The following hold. Below, $p$ is a positive real number, $f, g : \mathbb{R} \to \mathbb{C}$ and $u : \mathbb{R} \to \mathbb{R}$ are functions, $c$ is a complex number, and $s$ and $a$ are real numbers.

1. (Real and complex values) $u$ is $p$-periodic precisely when the composition $\iota \circ u : \mathbb{R} \to \mathbb{C}$ is $p$-periodic. $f$ is $p$-periodic precisely when $\operatorname{Re} f$ and $\operatorname{Im} f$ are both $p$-periodic.
2. (Shifting by integer multiples) If $f$ is $p$-periodic, then $f(x + kp) = f(x)$ for every real number $x$ and every integer $k$. Hence $kp$ is also a period of $f$ for every natural number $k$. The same holds for $u$.
3. (Operations, shifts, reflection) If $f$ and $g$ are $p$-periodic, then $f + g$, $f - g$, $fg$, $cf$, $\overline{f}$ are $p$-periodic, and so are the real-valued functions $\operatorname{Re} f$, $\operatorname{Im} f$, $|f|$. A constant function $\mathbb{R} \to \mathbb{C}$ whose value is a single complex number and a constant function $\mathbb{R} \to \mathbb{R}$ whose value is a single real number are $p$-periodic for every positive real number $p$. Moreover, if $f$ is $p$-periodic, then by item (1) of the recursion theorem there are functions $\mathbb{R} \to \mathbb{C}$ whose values at $x$ are $f(x + s)$ and $f(-x)$, and these are $p$-periodic too. The same holds for $u$.
4. (Periodic extension)
   - (i) For every real number $x$ there is exactly one integer $k$ with $a + kp \le x < a + (k + 1)p$.
   - (ii) If $g_0 : [a, a + p) \to \mathbb{C}$ is a function, then there is exactly one $p$-periodic function $F : \mathbb{R} \to \mathbb{C}$ with $F(x) = g_0(x)$ for all $x$ in $[a, a + p)$. Its values are $F(x) = g_0(x - kp)$, where $k$ is the integer of (i) for the real number $x$. This $F$ is called the **$p$-periodic extension** of $g_0$. If $g_0$ is a function $[a, a + p) \to \mathbb{R}$ with real values, then by the same formula there is exactly one real-valued $p$-periodic extension $\mathbb{R} \to \mathbb{R}$.
   - (iii) If $g_0 : [a, a + p] \to \mathbb{C}$ is a function on the closed interval, its $p$-periodic extension means the $p$-periodic extension of the restriction $g_0|_{[a, a + p)}$. This extension $F$ satisfies $F(x) = g_0(x)$ for all $x$ in $[a, a + p)$, and $F(a + p) = g_0(a + p)$ precisely when $g_0(a) = g_0(a + p)$. If $g_0(a) \ne g_0(a + p)$, then there is no $p$-periodic function $\mathbb{R} \to \mathbb{C}$ that agrees with $g_0$ at every $x$ in $[a, a + p]$.
5. (Continuous extension) If $g_0 : [a, a + p] \to \mathbb{C}$ is continuous and $g_0(a) = g_0(a + p)$, then the $p$-periodic extension $F$ of $g_0$ is continuous and $F(x) = g_0(x)$ for every $x$ in $[a, a + p]$. Conversely, if $f$ is a continuous $p$-periodic function, then the restriction $f|_{[a, a + p]}$ is continuous and $f(a) = f(a + p)$.
6. (Boundedness and maximum) If $f$ is a continuous $p$-periodic function, then there is a real number $c_0$ with $0 \le c_0 \le p$ such that $|f(x)| \le |f(c_0)|$ for every real number $x$. In particular there is a real number $B$ with $|f(x)| \le B$ for every real number $x$. If $u$ is a continuous $p$-periodic function, then there are real numbers $c_1$, $d_1$ with $0 \le c_1 \le p$, $0 \le d_1 \le p$ such that $u(d_1) \le u(x) \le u(c_1)$ for every real number $x$.
7. (Uniform continuity) If $f$ is a continuous $p$-periodic function, then for every real number $\varepsilon > 0$ there is a real number $\delta > 0$ such that $|f(x) - f(y)| < \varepsilon$ for all real numbers $x$, $y$ with $|x - y| < \delta$. If $u$ is a continuous $p$-periodic function, then for every real number $\varepsilon > 0$ there is a real number $\delta > 0$ such that $|u(x) - u(y)| < \varepsilon$ for all real numbers $x$, $y$ with $|x - y| < \delta$.
:::

## 직관

시계의 바늘은 열두 시간마다 같은 자리로 돌아옵니다. 시각 $x$에서 바늘의 자리를 $f(x)$라 하면 $f(x + 12) = f(x)$이고, 이것이 "$12$-주기"입니다. 비유에서 "같은 자리로 돌아온다"가 정의의 "모든 $x$에서 $f(x + p) = f(x)$"에 해당하고, 어느 시각에서 시작해도 된다는 것이 "모든 $x$"의 한정 기호입니다. 열두 시간마다 돌아오면 스물네 시간마다도 돌아오므로 주기는 하나가 아니고((2)), 멈춘 시계는 몇 시간마다든 같은 자리이므로 상수함수는 모든 양수를 주기로 가집니다((3)).

한 주기 동안의 값만 정하면 나머지는 저절로 정해집니다. 실수 $x$가 몇 번째 주기 구간에 있는지가 정수 $k$ 하나로 정해지고((4)의 (i)), 그 구간을 첫 구간으로 옮긴 점의 값을 쓰면 되기 때문입니다((4)의 (ii)). 닫힌 첫 구간 위의 연속함수에서 시작하면, 늘인 함수가 그 함수와 맞고 연속이려면 두 끝값이 같아야 합니다. 끝값이 다르면 구간의 이음매마다 값이 뛰기 때문입니다((4)의 (iii), (5)와 아래 반례).

연속인 주기함수는 한 주기 구간이 닫힌구간이라는 덕을 봅니다. 닫힌구간 위의 연속함수에 대한 최대·최소 정리와 고른 연속을 한 주기에서 얻으면, 모든 점이 그 구간으로 옮겨지므로 $\mathbb{R}$ 전체에서 성립합니다((6), (7)). 고른 연속에서는 가까운 두 점을 같은 정수만큼 옮겨야 하므로, 구간을 앞뒤로 한 주기씩 넓힌 $[-p, 2p]$에서 고른 연속을 얻습니다.

## 증명

:::idea
(1)–(3)은 정의를 점마다 쓰는 계산이고, (2)의 음의 정수는 옮긴 점에서 양의 경우를 쓴다. (4)는 실수 $x$가 들어가는 주기 구간을 아르키메데스 성질의 정수 하나로 정하는 것이다. (5)–(7)은 모든 점을 한 주기 구간으로 옮겨 닫힌구간 위의 정리를 쓰는 것이다.
:::

:::hint
(5)에서 연속성이 문제가 되는 곳은 이음매 $a + kp$입니다. 그 왼쪽은 $g_0$의 오른쪽 끝 근처, 오른쪽은 $g_0$의 왼쪽 끝 근처의 값입니다.
:::

:::hint
(7)에서 가까운 두 점을 같은 정수만큼 옮기면 한 점은 $[0, p)$에, 다른 점은 $(-p, 2p)$에 들어갑니다.
:::

:::proof
"복소수 연산 (n)"은 [[continuity-of-complex-operations|복소수 연산의 연속]], "같다 (n)"은 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]], "복소수체 (n)"은 [[complex-field]]의 번호이다.

**1의 증명.** 모든 실수 $x$에서 $(\iota \circ u)(x + p) = \iota(u(x + p))$이고 $(\iota \circ u)(x) = \iota(u(x))$이다. 복소수체 (2)에 의해 $\iota$는 단사이므로 두 값이 같은 것은 정확히 $u(x + p) = u(x)$일 때이다. 또 [[complex-number]]의 (1)에 의해 $f(x + p) = f(x)$인 것은 정확히 두 값의 실수부와 허수부가 각각 같을 때, 곧 $\operatorname{Re} f(x + p) = \operatorname{Re} f(x)$이고 $\operatorname{Im} f(x + p) = \operatorname{Im} f(x)$일 때이다. 이것이 모든 $x$에서 성립하는 것을 비교하면 두 문장이 나온다.

**2의 증명.** 먼저 $0$ 이상인 정수 $k$를 보자. $k = 0$이면 $x + 0p = x$이다. [[mathematical-induction|수학적 귀납법]]으로 모든 자연수 $k$에서 "모든 실수 $x$에서 $f(x + kp) = f(x)$"를 보인다. $k = 1$은 정의이다. $k$에서 성립하면 $f(x + (k + 1)p) = f((x + kp) + p) = f(x + kp) = f(x)$이다. 다음으로 $k$가 음의 정수이면 $m = -k$는 양의 정수, 곧 자연수이고([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]), 실수 $y = x + kp$에 앞의 경우를 쓰면 $f(x) = f(y + mp) = f(y) = f(x + kp)$이다. [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 모든 정수는 $k > 0$, $k = 0$, $k < 0$ 가운데 하나이므로 모든 정수 $k$에서 성립한다. 자연수 $k$에서 $kp > 0$이므로([[order-properties-of-reals|실수의 순서의 성질]]) $kp$는 주기이다. $u$에 대한 증명도 같다.

**3의 증명.** 모든 실수 $x$에서 $(f + g)(x + p) = f(x + p) + g(x + p) = f(x) + g(x) = (f + g)(x)$이고, 같은 계산으로 $f - g$, $fg$, $cf$, $\overline{f}$도 $p$-주기이다. $\operatorname{Re} f(x + p) = \operatorname{Re} f(x)$, $\operatorname{Im} f(x + p) = \operatorname{Im} f(x)$, $|f(x + p)| = |f(x)|$도 $f(x + p) = f(x)$에서 바로 나온다. 상수함수는 모든 $x$에서 두 값이 같은 상수이다. $x$에서의 값이 $f(x + s)$인 함수는 $f((x + p) + s) = f((x + s) + p) = f(x + s)$이다. $x$에서의 값이 $f(-x)$인 함수는 (2)를 $k = -1$로 쓰면 $f(-(x + p)) = f((-x) + (-1)p) = f(-x)$이다. $u$에 대한 증명도 같다.

**4의 증명.** (i) $t = (x - a)/p$는 실수이므로 [[archimedean-property|아르키메데스 성질]]의 (4)에 의해 $n - 1 \le t < n$인 정수 $n$이 정확히 하나 있다. $p > 0$이므로 정수 $k$에 대하여 $k \le t < k + 1$인 것은 양변에 $p$를 곱하고 $a$를 더한 $a + kp \le x < a + (k + 1)p$와 같다([[order-properties-of-reals|실수의 순서의 성질]]). 따라서 $k = n - 1$이 그런 정수이고, 그런 정수 $k$가 둘이면 $k + 1$이 모두 앞의 $n$의 조건을 만족하므로 같다.

(ii) **있다.** 실수 $x$마다 (i)의 정수 $k$는 하나로 정해지고 $a \le x - kp < a + p$이므로, $g_0(x - kp)$는 $x$에 대하여 하나로 정해진 복소수이다. [[recursion-theorem|재귀 정리]]의 (1)에 의해 $F(x) = g_0(x - kp)$로 정한 함수 $F : \mathbb{R} \to \mathbb{C}$가 있다. $x \in [a, a + p)$이면 $k = 0$이 (i)의 조건을 만족하므로 유일성에 의해 $k = 0$이고 $F(x) = g_0(x)$이다. $x$의 정수가 $k$이면 $a + (k + 1)p \le x + p < a + (k + 2)p$이므로 $x + p$의 정수는 $k + 1$이고, $F(x + p) = g_0(x + p - (k + 1)p) = g_0(x - kp) = F(x)$이다. 따라서 $F$는 $p$-주기이다.

**하나뿐이다.** $G : \mathbb{R} \to \mathbb{C}$가 $p$-주기이고 $[a, a + p)$에서 $g_0$와 값이 같다고 하자. 실수 $x$의 정수를 $k$라 하면 (2)에 의해 $G(x) = G((x - kp) + kp) = G(x - kp)$이고, $x - kp \in [a, a + p)$이므로 이것은 $g_0(x - kp) = F(x)$이다. 따라서 $G = F$이다. 값이 실수인 $g_0$에 대해서는 같은 식이 실수를 값으로 갖고, 같은 논증이 실함수에서 그대로 된다.

(iii) 첫 문장은 (ii)이다. $F$는 $p$-주기이므로 $F(a + p) = F(a) = g_0(a)$이고, 따라서 $F(a + p) = g_0(a + p)$인 것은 정확히 $g_0(a) = g_0(a + p)$일 때이다. $G$가 $[a, a + p]$에서 $g_0$와 값이 같은 $p$-주기함수이면 $g_0(a + p) = G(a + p) = G(a) = g_0(a)$이므로, $g_0(a) \ne g_0(a + p)$이면 그런 $G$는 없다.

**5의 증명.** (4)의 (iii)에 의해 $F$는 $[a, a + p]$에서 $g_0$와 값이 같다. 실수 $x_0$을 잡고 (4)의 (i)의 정수를 $k$라 하며 $b = a + kp$로 두면 $b \le x_0 < b + p$이다. 먼저 다음을 보인다.

- (가) $[b, b + p]$의 모든 $x$에서 $F(x) = g_0(x - kp)$이다. $x < b + p$이면 $x$의 정수가 $k$이므로 정의이다. $x = b + p$이면 $F(b + p) = F(b) = g_0(a) = g_0(a + p) = g_0((b + p) - kp)$이다.
- (나) $[b - p, b]$의 모든 $x$에서 $F(x) = g_0(x - (k - 1)p)$이다. $x < b$이면 $x$의 정수가 $k - 1$이므로 정의이다. $x = b$이면 $F(b) = g_0(a) = g_0(a + p) = g_0(b - (k - 1)p)$이다.

$[a, a + p]$에 부분공간 거리를 주면 복소수 연산 (6)의 (i)에 의해, $[a, a + p]$의 각 점 $q$와 양수 $\varepsilon$마다 양수 $\delta_q$가 있어 $y \in [a, a + p]$이고 $|y - q| < \delta_q$이면 $|g_0(y) - g_0(q)| < \varepsilon$이다. 양수 $\varepsilon$을 잡는다.

$b < x_0$인 경우. $q = x_0 - kp$는 $a < q < a + p$이다. $\delta = \min\{\delta_q,\ x_0 - b,\ b + p - x_0\}$로 두면 $\delta > 0$이고, $|x - x_0| < \delta$인 실수 $x$는 $b < x < b + p$이며 $x - kp \in [a, a + p]$, $|(x - kp) - q| = |x - x_0| < \delta_q$이다. (가)에 의해 $|F(x) - F(x_0)| = |g_0(x - kp) - g_0(q)| < \varepsilon$이다.

$x_0 = b$인 경우. $\delta = \min\{\delta_a,\ \delta_{a + p},\ p\}$로 두고 $|x - b| < \delta$라 하자. $b \le x$이면 $x \in [b, b + p]$이고 $x - kp \in [a, a + p]$, $|(x - kp) - a| = |x - b| < \delta_a$이므로 (가)와 $F(b) = g_0(a)$에 의해 $|F(x) - F(b)| = |g_0(x - kp) - g_0(a)| < \varepsilon$이다. $x < b$이면 $x \in [b - p, b]$이고 $x - (k - 1)p \in [a, a + p]$, $|(x - (k - 1)p) - (a + p)| = |x - b| < \delta_{a + p}$이므로 (나)와 $F(b) = g_0(a + p)$에 의해 $|F(x) - F(b)| < \varepsilon$이다.

두 경우 모두 복소수 연산 (6)의 (i)에 의해 $F$는 $x_0$에서 연속이다. $x_0$은 아무 실수였으므로 $F$는 연속이다.

거꾸로, $f$가 연속이면 [[pasting-lemma|붙이기 보조정리]]의 (4)에 의해 제한 $f|_{[a, a + p]}$는 연속이고, $f$가 $p$-주기이므로 $f(a + p) = f(a)$이다.

**6의 증명.** 실함수 $v : \mathbb{R} \to \mathbb{R}$가 연속인 $p$-주기함수이면, [[extreme-value-theorem|최대·최소 정리]]의 (3)을 $S = \mathbb{R}$와 $[0, p]$에 써서 $[0, p]$의 모든 $x$에서 $v(d) \le v(x) \le v(c)$인 $c, d \in [0, p]$를 얻는다. 실수 $x$마다 (4)의 (i)을 $a = 0$으로 써서 $kp \le x < (k + 1)p$인 정수 $k$를 잡으면 $x - kp \in [0, p]$이고 (2)에 의해 $v(x) = v(x - kp)$이므로, 모든 실수 $x$에서 $v(d) \le v(x) \le v(c)$이다. 이것을 $v = u$에 쓰면 둘째 문장이 나온다.

$f$가 연속이면 복소수 연산 (3)에 의해 $|f|$는 위상의 뜻으로 연속이고, 같다 (3)에 의해 실함수로서 연속이다. (3)에 의해 $|f|$는 $p$-주기이다. 앞 문단을 $v = |f|$에 쓰면 모든 실수 $x$에서 $|f(x)| \le |f(c)|$인 $c \in [0, p]$가 있다. $B = |f(c)|$로 두면 된다.

**7의 증명.** 먼저 실함수 $v : \mathbb{R} \to \mathbb{R}$가 연속인 $p$-주기함수일 때 보인다. 양수 $\varepsilon$을 잡는다. [[continuous-on-closed-interval-is-uniformly-continuous|닫힌구간 위의 연속함수는 고르게 연속이다]]의 (2)를 $S = \mathbb{R}$와 $[-p, 2p]$에 쓰면, 양수 $\delta_1$이 있어 $x', y' \in [-p, 2p]$이고 $|x' - y'| < \delta_1$이면 $|v(x') - v(y')| < \varepsilon$이다. $\delta = \min\{\delta_1, p\}$로 두고 $|x - y| < \delta$라 하자. (4)의 (i)을 $a = 0$으로 써서 $kp \le x < (k + 1)p$인 정수 $k$를 잡고 $x' = x - kp$, $y' = y - kp$로 두면 $0 \le x' < p$이고 $|x' - y'| = |x - y| < p$이므로 $-p < y' < 2p$이다. 따라서 $x', y' \in [-p, 2p]$이고 $|x' - y'| < \delta_1$이므로, (2)에 의해 $|v(x) - v(y)| = |v(x') - v(y')| < \varepsilon$이다. 이것을 $v = u$에 쓰면 둘째 문장이 나온다.

$f$가 연속이면 복소수 연산 (1)과 같다 (3)에 의해 $\operatorname{Re} f$와 $\operatorname{Im} f$는 연속인 실함수이고, (3)에 의해 $p$-주기이다. 앞 문단을 둘에 $\varepsilon/2$로 써서 얻은 양수를 $\delta_2$, $\delta_3$이라 하고 $\delta = \min\{\delta_2, \delta_3\}$로 두자. $|x - y| < \delta$이면, $z = f(x) - f(y)$에 대하여 복소수체 (1)에 의해 $\operatorname{Re} z = \operatorname{Re} f(x) - \operatorname{Re} f(y)$이고 $\operatorname{Im} z = \operatorname{Im} f(x) - \operatorname{Im} f(y)$이므로, [[modulus-of-complex-number|복소수의 절댓값]]의 (6)에 의해
$$
\begin{aligned}
|f(x) - f(y)| &\le |\operatorname{Re} z| + |\operatorname{Im} z| \\
&< \tfrac{\varepsilon}{2} + \tfrac{\varepsilon}{2} = \varepsilon
\end{aligned}
$$
이다. $\blacksquare$
:::

## 예시와 반례

:::example[끝값이 같은 이차함수를 늘인 2-주기함수]
$g_0(x) = x^2 - 2x$로 정한 $g_0 : [0, 2] \to \mathbb{R}$를 생각합니다. $g_0(0) = 0$이고 $g_0(2) = 4 - 4 = 0$이므로 두 끝값이 같습니다. $\iota \circ g_0$은 [[continuous-function|연속함수]]인 다항함수를 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)의 연속함수 $\iota$와 합성한 것이라 연속이고, (5)에 의해 그 $2$-주기적 연장 $F$는 연속이며 $[0, 2]$에서 $g_0$와 값이 같습니다.

값을 몇 개 구해 봅니다. $x = 5$이면 $0 + 2 \cdot 2 \le 5 < 0 + 3 \cdot 2$이므로 (4)의 (i)의 정수는 $k = 2$이고 $F(5) = g_0(5 - 4) = g_0(1) = 1 - 2 = -1$입니다. $x = -0.5$이면 $0 + (-1) \cdot 2 \le -0.5 < 0 + 0 \cdot 2$이므로 $k = -1$이고 $F(-0.5) = g_0(1.5) = 2.25 - 3 = -0.75$입니다. 식 $x^2 - 2x$에 $x = 5$를 넣으면 $15$이므로, $F$의 값은 $[0, 2]$ 밖에서는 이 식으로 구하지 않습니다.
:::

:::counterexample[끝값이 다른 x 의 1-주기적 연장]
$g_0(x) = x$로 정한 $g_0 : [0, 1] \to \mathbb{R}$는 연속이지만 $g_0(0) = 0 \ne 1 = g_0(1)$입니다. (4)의 (ii)에 의해 그 $1$-주기적 연장 $F$는 $F(x) = x - k$이고($k$는 $k \le x < k + 1$인 정수), (4)의 (iii)에 의해 $F(1) = 0 \ne g_0(1)$입니다.

$F$는 $1$에서 연속이 아닙니다. $\varepsilon = 1/2$로 두고 양수 $\delta$가 아무것이든, $x = \max\{1/2,\ 1 - \delta/2\}$는 $1/2 \le x < 1$이고 $|x - 1| < \delta$이며, $0 \le x < 1$이므로 $F(x) = x$입니다. 그러면 $|F(x) - F(1)| = x \ge 1/2$이므로 [[continuous-function|연속함수]]의 정의의 부등식이 깨집니다. 그래서 (5)의 가정 $g_0(a) = g_0(a + p)$는 뺄 수 없습니다.
:::

:::counterexample[1/x 를 늘인 유계가 아닌 주기함수]
$g_0(0) = 0$이고 $0 < x < 1$에서 $g_0(x) = 1/x$로 정한 $g_0 : [0, 1) \to \mathbb{R}$의 $1$-주기적 연장 $F$는 주기함수이지만 유계가 아닙니다. 양수 $M$이 아무것이든 $x = 1/(M + 1)$은 $0 < x < 1$이므로 $F(x) = g_0(x) = M + 1 > M$입니다. 따라서 (6)의 결론이 이 $F$에서 깨지고, (6)의 대우에 의해 $F$는 연속이 아닙니다. (6)과 (7)에서 연속이라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[함수 f 가 2-주기이고 3-주기이면 1 도 f 의 주기인가?]
그렇습니다. 모든 실수 $x$에서 $3$-주기이므로 $f(x + 3) = f(x)$이고, $2$-주기이므로 $f((x + 1) + 2) = f(x + 1)$입니다. 두 식의 왼쪽은 같은 수 $f(x + 3)$이므로 $f(x + 1) = f(x)$입니다.
:::

:::check[f 가 p-주기이면 x 에서의 값이 f(2x) 인 함수의 주기로 무엇을 들 수 있는가?]
$p/2$가 주기입니다. 모든 실수 $x$에서 $f(2(x + p/2)) = f(2x + p) = f(2x)$이기 때문입니다. (2)에 의해 $p$도 주기입니다($f(2(x + p)) = f(2x + 2p) = f(2x)$).
:::
