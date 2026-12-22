---
title: 외미분의 규칙
title_en: Rules for the Exterior Derivative
aliases: [외미분의 곱의 규칙, 외미분을 두 번 하면 0, 쐐기곱의 외미분, product rule for the exterior derivative, graded Leibniz rule, d squared equals zero]
kind: theorem
field: real-analysis
msc: ["58A10"]
level: undergrad
summary: 쐐기곱의 외미분은 부호가 붙은 곱의 규칙을 따르고, 두 번 연속미분가능한 형식을 두 번 외미분하면 0 이다. 두 번째 사실은 혼합 편도함수의 순서를 바꾸어도 된다는 것의 다른 모습이다. 두 규칙을 합치면 f₀ df₁ ∧ ⋯ ∧ df_k 꼴의 형식은 맨 앞의 함수만 미분하면 된다.
requires: [set-operations, standard-basis, mathematical-induction, sum-over-a-finite-set, power-of-a-real-number, number-of-subsets-of-given-size, open-set-in-metric-space, euclidean-metric-on-rn, partial-derivative, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, mixed-partials-not-symmetric-example, k-times-continuously-differentiable, alternating-form, basis-of-alternating-forms, wedge-product, wedge-product-properties, differential-form, exterior-derivative]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 2절 Derivatives of forms, Theorem 2.1 과 식 (3), (4), (5), pp.5–6; 3. Tensors, 5절 Reconciliation, 식 (20), p.25; 5. de Rham Cohomology, 1. Closed and exact forms, p.33"
    checked: original
    note: "Theorem 2.1 의 (1), (2)가 이 항목의 (1), (2)이다. 증명의 길도 같다. 출처의 이 절은 형식이 몇 번 미분가능한지 따로 적지 않고, 이 항목은 (1)에 연속미분가능, (2)에 두 번 연속미분가능을 가정한다. 출처의 증명은 두 형식이 항 하나씩인 경우를 계산하고 일반의 경우는 선형성에 맡긴다. 식 (4)의 d(df) 계산은 부호가 반대인 두 합이 같다는 꼴이고, 이 항목의 (3)은 i < j 인 항끼리 묶는다. 식 (20)의 d(dx^i ∧ dx^j) = 0 은 (4)에서 f_0 이 상수인 경우이다. 5장 1절은 닫힌 두 형식의 쐐기곱이 닫혀 있음을 곱의 규칙으로 계산하고, 확인 질문 '외미분이 0 인 두 형식의 곱'과 같은 계산이다."
  - ref: chen-napkin
    loc: "Differential forms 장, Exterior derivatives 절, tex/diffgeo/forms.tex:413–459; 연습문제, tex/diffgeo/forms.tex:763–770"
    checked: original
    note: "431–436행이 (2)이고 증명은 연습문제로 돌린다. 763–770행의 연습문제의 힌트는 혼합 편도함수가 대칭이라는 것이 필요하다고 적는다. 447–448행이 (1)이다. 출처는 'one can show that' 이라 적고 증명을 싣지 않는다. 451–456행은 이 성질들을 만족하는 사상이 외미분 하나뿐이라고 말한다. 이 항목은 그 유일성을 다루지 않는다. 413–429행은 ℝ³ 의 다항함수 하나를 두 번 외미분해 0 을 얻는 계산이고, (2)의 k = 0 인 경우의 예이다."
  - ref: lebl-basic-analysis-2
    loc: "9.3.1소절 Path independent integrals, Theorem 9.3.6 뒤 문단, p.87; 8.6.1소절 Exercises, Exercise 8.6.2, p.62"
    checked: original
    note: "출처는 두 번 연속미분가능한 f 에서 df = ω 이면 ∂ω_j/∂x_k = ∂ω_k/∂x_j 임을 이계 편도함수의 순서 바꾸기로 설명한다. (2)와 (3)의 함수인 경우이다. Exercise 8.6.2 는 원점에서 두 혼합 편도함수가 다른 함수 xy(x² − y²)/(x² + y²) 을 다룬다. 반례 '두 번 연속미분가능하지 않은 함수'와 같은 현상을 다른 함수로 보인다."
  - ref: hulak-stokes-singular-cubes
    loc: "8절, Proposition 8.2 (Product Rule / Leibniz), p.15; 10절 The d² = 0 Identity from mathlib4, p.16"
    checked: original
    note: "함수와 (n − 1)-형식의 곱의 외미분을 좌표로 적은 식이다. (1)의 특히 부분에서 η 가 (n − 1)-형식인 경우이다. 10절은 매끄러운 n-형식에서 d(dω) = 0 을 mathlib4 의 정리를 인용해 적는다. (2)이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $k$, $l$은 $0$ 이상인 정수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 $U$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다. 형식과 그 연산, 계수함수, $r$번 연속미분가능한 형식은 [[differential-form|미분형식]]의 것이고, 외미분 $d\omega$는 [[exterior-derivative|외미분]]의 것이다. 쐐기곱은 [[wedge-product|쐐기곱]]과 [[wedge-product-properties|쐐기곱의 성질]]의 것이고, 편도함수 $\partial_j$와 이계 편도함수 $\partial_i\partial_j$는 [[partial-derivative|편도함수와 방향 미분계수]]와 [[second-partial-derivatives|이계 편도함수]]의 것이다.

다음이 성립한다.

1. (곱의 규칙) $\omega$가 $U$ 위의 연속미분가능한 $k$-형식이고 $\eta$가 $U$ 위의 연속미분가능한 $l$-형식이면 $\omega \wedge \eta$는 연속미분가능하고
   $$
   \begin{aligned}
   d(\omega \wedge \eta) &= d\omega \wedge \eta \\
   &\quad + (-1)^k\,\omega \wedge d\eta
   \end{aligned}
   $$
   이다. 특히 $f : U \to \mathbb{R}$가 연속미분가능하면 $d(f\eta) = df \wedge \eta + f\,d\eta$이다.
2. (두 번 외미분하기) $\omega$가 $U$ 위의 두 번 연속미분가능한 $k$-형식이면 $d\omega$는 연속미분가능하고
   $$
   d(d\omega) = 0
   $$
   이다.
3. (혼합 편도함수와의 관계) $g : U \to \mathbb{R}$가 두 번 연속미분가능하면
   $$
   \begin{aligned}
   d(dg) &= \sum_{(i, j) \in Q} \bigl(\partial_i\partial_jg - \partial_j\partial_ig\bigr) \\
   &\qquad\qquad \cdot dx_i \wedge dx_j
   \end{aligned}
   $$
   이다. $Q$는 $1 \le i < j \le n$인 순서쌍 $(i, j)$ 전체의 집합이다. 그러므로 $d(dg) = 0$이라는 것은 모든 $i$, $j$에서 $\partial_i\partial_jg = \partial_j\partial_ig$라는 것과 같은 말이다.
4. (함수의 외미분의 곱) $f_0 : U \to \mathbb{R}$가 연속미분가능하고 $f_1, \dots, f_k : U \to \mathbb{R}$가 두 번 연속미분가능하면, $f_0\,df_1 \wedge \cdots \wedge df_k$는 연속미분가능한 $k$-형식이고
   $$
   \begin{aligned}
   &d(f_0\,df_1 \wedge \cdots \wedge df_k) \\
   &\quad = df_0 \wedge df_1 \wedge \cdots \wedge df_k
   \end{aligned}
   $$
   이다. $k = 0$이면 왼쪽의 형식은 $f_0$이고 양변은 $df_0$이다.
:::

:::english
Let $n$ be a natural number, $k, l \ge 0$ integers and $U \subseteq \mathbb{R}^n$ open. (1) If $\omega$ is a continuously differentiable $k$-form and $\eta$ a continuously differentiable $l$-form on $U$, then $\omega \wedge \eta$ is continuously differentiable and $d(\omega \wedge \eta) = d\omega \wedge \eta + (-1)^k\,\omega \wedge d\eta$. In particular $d(f\eta) = df \wedge \eta + f\,d\eta$ for a continuously differentiable function $f$. (2) If $\omega$ is a twice continuously differentiable $k$-form on $U$, then $d\omega$ is continuously differentiable and $d(d\omega) = 0$. (3) If $g : U \to \mathbb{R}$ is twice continuously differentiable, then $d(dg)$ is the sum of $(\partial_i\partial_jg - \partial_j\partial_ig)\,dx_i \wedge dx_j$ over the pairs $1 \le i < j \le n$. Thus $d(dg) = 0$ says the same as $\partial_i\partial_jg = \partial_j\partial_ig$ for all $i, j$. (4) If $f_0 : U \to \mathbb{R}$ is continuously differentiable and $f_1, \dots, f_k : U \to \mathbb{R}$ are twice continuously differentiable, then $f_0\,df_1 \wedge \cdots \wedge df_k$ is a continuously differentiable $k$-form and $d(f_0\,df_1 \wedge \cdots \wedge df_k) = df_0 \wedge df_1 \wedge \cdots \wedge df_k$. For $k = 0$ the form is $f_0$ and both sides are $df_0$.
:::

## 직관

(1)은 함수의 곱의 규칙에 부호가 붙은 것입니다. 부호는 외미분이 새 $1$-형식을 맨 앞에 붙인다는 데서 생깁니다. $\eta$를 미분해 나온 $1$-형식이 제자리인 $\eta$ 앞으로 가려면 $\omega$의 $k$개 자리를 지나야 하고, 한 자리를 지날 때마다 부호가 바뀝니다.

(2)에서는 두 번 미분할 때 나오는 $1$-형식 $dx_i$와 $dx_j$의 곱은 순서를 바꾸면 부호가 바뀌는데, 앞에 붙는 이계 편도함수는 순서를 바꾸어도 같습니다. 그래서 항이 둘씩 지워집니다. (3)이 그것을 식으로 보여 줍니다. 여기에 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]이 쓰이고, 그래서 두 번 연속미분가능하다는 가정이 있습니다.

(4)는 계산에 자주 쓰는 꼴입니다. $df_1, \dots, df_k$는 외미분에 대해 상수처럼 움직이므로 맨 앞의 $f_0$만 미분하면 됩니다. 정의의 $d(\omega_I\,dx_I) = d\omega_I \wedge dx_I$에서 좌표 함수를 다른 함수로 바꾸어도 같은 식이 성립한다는 말이기도 합니다.

## 증명

:::idea
(1)은 선형성으로 두 형식이 $f\,dx_I$, $g\,dx_J$인 경우로 줄이고 함수의 곱의 규칙을 쓴다. (3)은 (2)의 함수인 경우의 계산이고, 일반의 $k$는 (1)로 함수인 경우에 옮긴다. (4)는 $k$에 대한 귀납이다.
:::

:::hint
$1$-형식 $dg$와 $k$-형식 $dx_I$에서 $dg \wedge dx_I = (-1)^k\,dx_I \wedge dg$이다.
:::

:::proof
**(1)** 연속미분가능하다는 것은 미분형식의 (2)의 (i)이다. $\omega = \sum_I \omega_I\,dx_I$, $\eta = \sum_J \eta_J\,dx_J$이고, 외미분의 (3)과 미분형식의 (2)의 (iii)에 의해 등식의 세 항은 모두 $\omega$와 $\eta$ 각각에 대해 합을 지킨다. 그러므로 $\omega = f\,dx_I$, $\eta = g\,dx_J$이고 $f$, $g$가 연속미분가능한 함수인 경우만 보이면 된다. 이때 $\omega \wedge \eta = (fg)\,dx_I \wedge dx_J$이고 $dx_I \wedge dx_J$는 상수 형식이다. 편도함수와 방향 미분계수의 (5)에 의해 $d(fg) = g\,df + f\,dg$이므로, 외미분의 (6)의 (iii)에 의해
$$
\begin{aligned}
&d(\omega \wedge \eta) \\
&\ = (g\,df + f\,dg) \wedge dx_I \wedge dx_J \\
&\ = (df \wedge dx_I) \wedge (g\,dx_J) \\
&\quad + f\,dg \wedge dx_I \wedge dx_J
\end{aligned}
$$
이다. 첫째 항은 $d\omega \wedge \eta$이다. 쐐기곱의 성질의 (2)에 의해 $dg \wedge dx_I = (-1)^k\,dx_I \wedge dg$이므로 둘째 항은
$$
\begin{aligned}
&(-1)^k\,(f\,dx_I) \wedge (dg \wedge dx_J) \\
&\quad = (-1)^k\,\omega \wedge d\eta
\end{aligned}
$$
이다. 특히 부분은 $k = 0$이고 $\omega = f$인 경우이다.

**(3)** 외미분의 (1)에 의해 $dg$는 연속미분가능한 $1$-형식이고 그 계수함수는 $\partial_1g, \dots, \partial_ng$이다. 외미분의 (2)의 (iii)에 의해 $i < j$일 때 $d(dg)$의 계수함수는 $\partial_i(\partial_jg) - \partial_j(\partial_ig)$이다. $Q$의 원소 $(i, j)$에 $\{i, j\}$를 대응시키는 함수는 $\mathscr{P}_2(\{1, \dots, n\})$으로의 전단사이므로 원하는 등식을 얻는다. 계수함수가 모두 $0$인 것이 $d(dg) = 0$이고, $i = j$이면 두 이계 편도함수는 같은 함수이다.

**(2)** 외미분의 (1)에 의해 $d\omega$는 연속미분가능하다. $k = 0$이면 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 (3)의 계수가 모두 $0$이다. $k \ge 1$이라 하자. $\omega_I$는 두 번 연속미분가능하므로 $d\omega_I$는 연속미분가능한 $1$-형식이고, 외미분의 (3)과 (1)에 의해
$$
\begin{aligned}
d(d\omega) &= \sum_I d(d\omega_I \wedge dx_I) \\
&= \sum_I \bigl(d(d\omega_I) \wedge dx_I \\
&\qquad\quad - d\omega_I \wedge d(dx_I)\bigr)
\end{aligned}
$$
이다. 함수인 경우에 의해 $d(d\omega_I) = 0$이고, 외미분의 (6)의 (ii)에 의해 $d(dx_I) = 0$이다.

**(4)** $k$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $k = 0$이면 진술에 적은 대로이다. $k \ge 1$이고 $k - 1$에서 성립한다고 하자. $\theta = f_0\,df_1 \wedge \cdots \wedge df_{k-1}$로 두면($k = 1$이면 $\theta = f_0$) $\theta$는 연속미분가능한 $(k - 1)$-형식이다. $f_k$가 두 번 연속미분가능하므로 $df_k$도 연속미분가능하고, 문제의 형식은 $\theta \wedge df_k$이다. (1)에 의해 이것은 연속미분가능하고
$$
\begin{aligned}
d(\theta \wedge df_k) &= d\theta \wedge df_k \\
&\quad + (-1)^{k-1}\,\theta \wedge d(df_k)
\end{aligned}
$$
이다. (2)에 의해 $d(df_k) = 0$이고, 귀납 가정에 의해 $d\theta = df_0 \wedge df_1 \wedge \cdots \wedge df_{k-1}$이다.
:::

## 예시와 반례

:::example[맨 앞의 함수만 미분하기]
$\mathbb{R}^3$에서 $f_0 = x_3$, $f_1 = x_1x_2$, $f_2 = x_1 + x_3^2$이라 합시다. $df_1 = x_2\,dx_1 + x_1\,dx_2$이고 $df_2 = dx_1 + 2x_3\,dx_3$입니다. (4)에 의해 $d(f_0\,df_1 \wedge df_2) = dx_3 \wedge df_1 \wedge df_2$입니다. $dx_3$이 두 번 나오는 항은 $0$이므로 $df_2$에서 $dx_1$만 남고, 그러면 $df_1$에서는 $dx_2$만 남습니다. 따라서
$$
\begin{aligned}
&d(f_0\,df_1 \wedge df_2) \\
&\quad = x_1\,dx_3 \wedge dx_2 \wedge dx_1 \\
&\quad = -x_1\,dx_1 \wedge dx_2 \wedge dx_3
\end{aligned}
$$
입니다. $f_0\,df_1 \wedge df_2$를 먼저 펼친 뒤 정의로 외미분해도 같은 답이 나옵니다.
:::

:::counterexample[곱의 규칙에서 부호를 빼고 계산한 경우]
$\mathbb{R}^3$에서 $\omega = dx_1$, $\eta = x_2\,dx_3$이면 $\omega \wedge \eta = x_2\,dx_1 \wedge dx_3$이므로 정의에 의해
$$
\begin{aligned}
d(\omega \wedge \eta) &= dx_2 \wedge dx_1 \wedge dx_3 \\
&= -dx_1 \wedge dx_2 \wedge dx_3
\end{aligned}
$$
입니다. $d\omega = 0$이고 $\omega \wedge d\eta = dx_1 \wedge dx_2 \wedge dx_3$이므로 부호 $(-1)^1$이 있어야 맞습니다.
:::

:::counterexample[두 번 연속미분가능하지 않은 함수]
[[mixed-partials-not-symmetric-example|혼합 편도함수가 다른 예]]의 함수 $g : \mathbb{R}^2 \to \mathbb{R}$에서는 그 (3)에 의해 이계 편도함수 $\partial_1\partial_2g$가 원점에서 연속이 아닙니다. 그래서 $g$는 두 번 연속미분가능하지 않고, (2)를 쓸 수 없습니다. (3)의 오른쪽의 계수를 원점에서 그대로 계산하면 그 항목의 (2)에 의해 $\partial_1\partial_2g(0) - \partial_2\partial_1g(0) = 1$이라 $0$이 되지 않습니다.
:::

## 확인 질문

:::check[외미분이 0 인 두 형식의 곱]
$\omega$와 $\eta$가 연속미분가능하고 $d\omega = 0$, $d\eta = 0$이면 $d(\omega \wedge \eta)$는 무엇입니까?

**답.** $0$입니다. (1)의 오른쪽의 두 항에 각각 $d\omega$와 $d\eta$가 들어 있습니다.
:::

:::check[자기 자신과의 곱의 외미분]
$\omega$가 연속미분가능한 $2$-형식일 때 $d(\omega \wedge \omega)$를 $\omega$와 $d\omega$로 적으면 무엇입니까?

**답.** $2\,\omega \wedge d\omega$입니다. (1)에 의해 $d(\omega \wedge \omega) = d\omega \wedge \omega + \omega \wedge d\omega$이고, $d\omega$는 $3$-형식이므로 쐐기곱의 성질의 (2)에 의해 $d\omega \wedge \omega = (-1)^{6}\,\omega \wedge d\omega = \omega \wedge d\omega$입니다.
:::
