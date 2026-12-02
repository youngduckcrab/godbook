---
title: 음함수 정리의 예
title_en: Examples for the Implicit Function Theorem
aliases: [음함수의 도함수 계산, examples for the implicit function theorem]
kind: proposition
field: real-analysis
msc: ["26B10"]
level: undergrad
summary: "y exp y = x 꼴의 식은 원점 둘레에서 y 를 x 의 연속미분가능한 함수로 정하고 그 도함수는 1/((1 + y) exp y) 이다. 지수함수가 든 두 식은 원점 둘레에서 두 미지수를 나머지 하나로 정한다. (y − x)² = 0 은 가정이 깨져도 결론이 성립하는 예이고, 단위원의 점 (1, 0) 에서는 가정도 결론도 깨진다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, exponential-function, standard-basis, matrix-vector-product, matrix-of-a-linear-map, open-ball, open-set-in-metric-space, euclidean-metric-on-rn, rn-identifications-and-concatenation, invertible-linear-maps, total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, continuously-differentiable-rules, linear-implicit-function-theorem, inverse-function-theorem-examples, implicit-function-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.5절 Inverse and implicit function theorems, 8.5.1소절 Implicit function theorem, 첫 두 문단 (pp.54–55), Example 8.5.7 (p.57); 8.5.2소절 연습문제 8.5.1, 8.5.5 (p.58)"
    checked: original
    note: "(4)는 출처 8.5.1소절 첫머리(p.55)의 단위원 문단('we can locally solve for y in terms of x when 1) we are near a point on the unit circle and 2) we are not at a point where the circle has a vertical tangency, that is, where ∂f/∂y = 0')이 가리키는 세로 접선의 점에서 결론이 깨진다는 것을 점 (1, 0) 에서 보인 것이다. 확인 질문 '(4)의 원에서 점 $(0, 1)$, 곧 $p = 0_{\\mathbb{R}^1}$, $q = e_1$에서는 정리가 쓰이는가?'는 출처 연습문제 8.5.1 a)(p.58: 단위원의 점 (0, 1) 근처에서 y 를 x 로 풀어라)와 같은 점을 다룬다. 같은 연습문제의 c)(p.58)는 (4)의 점 (1, 0) 과 같은 세로 접선의 점 (−1, 0) 근처에서 y 대신 x 를 y 로 풀게 한다. (2)는 출처 Example 8.5.7(p.57: 다항식과 eˣ + eʸ + eᶻ = 3 의 두 식이 원점 근처에서 y, z 를 x 의 C¹ 함수로 정한다)과 같은 발상이다. 예시 '이차방정식의 근을 계수의 함수로'는 출처 연습문제 8.5.5(p.58: z² + xz + y = 0 의 두 근이 판별식이 0 이 아닌 점 근처에서 연속미분가능한 함수라는 것)와 같은 대상이다. (3)과 (4)는 출처 p.54 의 'In general, the equation f(x, y) = 0 is not solvable for y in terms of x in every case' 와 함께 읽을 수 있다."
  - ref: trench-real-analysis
    loc: "6.4 The Implicit Function Theorem, 절 첫머리의 구면 문단, trench_real_analysis.tex:29960–29996; Example 6.4.1, tex:30363–30387; Example 6.4.3, tex:30439–30502; 연습문제 6.4.3, 6.4.6, tex:30912–30932, 30946–30957"
    checked: original
    note: "(1)은 출처 연습문제 6.4.6 (a)(tex:30946: 2x² + y² + ueᵘ = 6 에서 u 와 그 편도함수를 구하라)와 같은 발상(ueᵘ 꼴의 항을 u 에 대해 푼다)이다. (2)는 출처 Example 6.4.3(tex:30439: 두 식으로 (u, v) 를 (x, y, z) 의 함수로 정하고 한 점에서 도함수를 구한다)과 같은 종류의 계산이다. (3)은 출처 연습문제 6.4.3 (a)(tex:30912: F_U 가 singular 인데도 U 가 X 의 연속미분가능한 함수로 정해지는 예를 들라)의 한 답과 같은 발상이다. (4)는 같은 연습문제의 (c)(F_U 가 singular 이고 F = 0 이 U 를 X 의 함수로 정하지 않는 예를 들라)의 한 답과 같은 발상이고, (4)에서 해가 없는 x 가 있다는 것은 출처 6.4절 첫머리(tex:29960–29996: 1 − x² − y² − u² = 0 은 x² + y² > 1 이면 u 가 없다)와 같은 현상이다. 확인 질문 '(4)의 원에서 점 $(0, 1)$, 곧 $p = 0_{\\mathbb{R}^1}$, $q = e_1$에서는 정리가 쓰이는가?'는 출처 Example 6.4.1(tex:30363: 단위구면 위의 f_u ≠ 0 인 점에서 u 를 (x, y) 로 푼다)과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(예의 계산 재확인, 출처 빈틈 메모). 자기 검토에서 경계 경우의 일반 문장 4건과 loc 넷을 고쳤다."
added: 2026-12-02
---

:::statement
$m$, $n$은 자연수이고, 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 것이다. 음함수 정리와 그 $W$, $W'$, $g$는 [[implicit-function-theorem|음함수 정리]]의 것이고, $\exp$는 [[exponential-function|지수함수]]의 것이며, $e_1$은 $\mathbb{R}^1$의 [[standard-basis|표준기저]]이다. 편도함수 $\partial_j$와 성분 함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다.

1. ($y\exp y = x$) $n = m = 1$이고 $f(z) = \bigl(z_2 \exp(z_2) - z_1\bigr)e_1$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^1$에 대하여 다음이 성립한다.
   - (i) $f$는 연속미분가능하고 $\partial_1 f_1 = -1$, $\partial_2 f_1(z) = (1 + z_2)\exp(z_2)$이다.
   - (ii) $p = 0_{\mathbb{R}^1}$, $q = 0_{\mathbb{R}^1}$이면 음함수 정리가 쓰이고, 그 $g$는 모든 $x \in W$에서 $\partial_1 g_1(x)$가 $(1 + g_1(x))\exp(g_1(x))$의 역수라는 것을 만족한다. 특히 $\partial_1 g_1(p) = 1$이다.
   - (iii) $f(z) = 0_{\mathbb{R}^1}$이고 $\partial_2 f_1(z) = 0$인 점 $z$는 $\bigl(-\exp(-1), -1\bigr)$ 하나뿐이다.
2. (지수함수가 든 두 식) $n = 1$, $m = 2$이고 $f(z) = \bigl(z_1 + z_2 + z_3 + z_2 z_3,\ \exp(z_1) + 2z_2 - z_3 - 1\bigr)$로 정한 $f : \mathbb{R}^3 \to \mathbb{R}^2$, $p = 0_{\mathbb{R}^1}$, $q = (0, 0)$에 대하여, 음함수 정리가 쓰이고 그 $g$는 $Dg(p)e_1 = \bigl(-\tfrac{2}{3}, -\tfrac{1}{3}\bigr)$을 만족한다.
3. (가정이 깨져도 결론이 성립하는 예) $n = m = 1$이고 $f(z) = (z_2 - z_1)^2 e_1$, $p = 0_{\mathbb{R}^1}$, $q = 0_{\mathbb{R}^1}$이라 하자. $A = Df(p \frown q)$로 두면 $A_y$는 가역이 아니다. 그래도 $W = W' = \mathbb{R}^1$과 $g(x) = x$는 음함수 정리의 (1)의 결론을 모두 만족한다.
4. (원의 세로 접선) $n = m = 1$이고 $f(z) = (z_1^2 + z_2^2 - 1)e_1$, $p = e_1$, $q = 0_{\mathbb{R}^1}$이라 하자. $f(p \frown q) = 0_{\mathbb{R}^1}$이고 $\partial_2 f_1(p \frown q) = 0$이다. 음함수 정리의 (1)의 결론을 만족하는 $W$, $W'$, $g$는 없다. 곧 $p$를 품는 어떤 열린집합 $W$에도 $f(x \frown y) = 0_{\mathbb{R}^1}$인 $y \in \mathbb{R}^1$이 없는 $x \in W$가 있다.
:::

:::english
Let $m$ and $n$ be natural numbers; the concatenation $x \frown y$ is that of (4) in the entry on $\mathbb{R}^1$, $\mathbb{R}^2$ and concatenation. The implicit function theorem and its $W$, $W'$, $g$ are those of the implicit function theorem entry, $\exp$ is the exponential function, and $e_1$ is the standard basis vector of $\mathbb{R}^1$. Partial derivatives $\partial_j$ and component functions are as in the entry on partial derivatives.

1. ($y \exp y = x$) Let $n = m = 1$ and let $f : \mathbb{R}^2 \to \mathbb{R}^1$ be defined by $f(z) = \bigl(z_2 \exp(z_2) - z_1\bigr)e_1$. Then:
   - (i) $f$ is continuously differentiable, $\partial_1 f_1 = -1$ and $\partial_2 f_1(z) = (1 + z_2)\exp(z_2)$.
   - (ii) For $p = 0_{\mathbb{R}^1}$, $q = 0_{\mathbb{R}^1}$ the implicit function theorem applies, and its $g$ satisfies, for every $x \in W$, that $\partial_1 g_1(x)$ is the reciprocal of $(1 + g_1(x))\exp(g_1(x))$.
     In particular $\partial_1 g_1(p) = 1$.
   - (iii) The only point $z$ with $f(z) = 0_{\mathbb{R}^1}$ and $\partial_2 f_1(z) = 0$ is $\bigl(-\exp(-1), -1\bigr)$.
2. (Two equations with an exponential) Let $n = 1$, $m = 2$, let $f : \mathbb{R}^3 \to \mathbb{R}^2$ be defined by $f(z) = \bigl(z_1 + z_2 + z_3 + z_2 z_3,\ \exp(z_1) + 2z_2 - z_3 - 1\bigr)$, and let $p = 0_{\mathbb{R}^1}$, $q = (0, 0)$. Then the implicit function theorem applies, and its $g$ satisfies $Dg(p)e_1 = \bigl(-\tfrac{2}{3}, -\tfrac{1}{3}\bigr)$.
3. (The conclusion without the hypothesis) Let $n = m = 1$, $f(z) = (z_2 - z_1)^2 e_1$ and $p = 0_{\mathbb{R}^1}$, $q = 0_{\mathbb{R}^1}$. With $A = Df(p \frown q)$, the map $A_y$ is not invertible. Nevertheless $W = W' = \mathbb{R}^1$ and $g(x) = x$ satisfy all the conclusions of (1) of the implicit function theorem.
4. (Vertical tangent of a circle) Let $n = m = 1$, $f(z) = (z_1^2 + z_2^2 - 1)e_1$, $p = e_1$ and $q = 0_{\mathbb{R}^1}$. Then $f(p \frown q) = 0_{\mathbb{R}^1}$ and $\partial_2 f_1(p \frown q) = 0$. There are no $W$, $W'$, $g$ satisfying the conclusions of (1) of the implicit function theorem; indeed every open set $W$ containing $p$ contains some $x$ for which no $y \in \mathbb{R}^1$ satisfies $f(x \frown y) = 0_{\mathbb{R}^1}$.
:::

## 직관

[[implicit-function-theorem|음함수 정리]]는 해를 식으로 주지 않고 해가 있다는 것과 그 도함수만 줍니다. (1)의 $y\exp y = x$는 $y$를 $x$의 식으로 풀 수 없지만, 정리의 (4)의 식에 $g$ 자신을 넣으면 도함수를 얻습니다. (2)도 같은 일을 미지수가 둘인 경우에 하고, 계산은 [[linear-implicit-function-theorem|선형 음함수 정리]]의 연립방정식 하나로 줄어듭니다.

(3)과 (4)는 가정 "$A_y$가 가역"을 따로 봅니다. (3)의 식은 $y = x$와 같은 해를 가지므로 결론이 성립하지만, 식을 제곱했기 때문에 $y$에 관한 도함수가 해 위에서 늘 $0$입니다. 그래서 정리의 가정은 결론의 필요조건이 아닙니다. (4)의 단위원은 점 $(1, 0)$에서 세로로 서 있어, 그 점 오른쪽으로는 원 위의 점이 없고 왼쪽으로는 위아래 두 점이 있습니다. 가정이 깨진 점에서 결론도 깨지는 경우입니다.

## 증명

:::idea
각 식이 연속미분가능하다는 것과 편도함수는 연속미분가능한 사상의 규칙과 한 좌표의 지수함수의 연속미분가능성으로 얻는다. 가정은 $A_y$의 행렬을 보고 확인하고, 도함수는 음함수 정리의 (2)–(4)로 구한다.
:::

:::hint
(2)에서 $Dg(p)e_1 = v$는 $A_y v = -A_x e_1$의 해입니다. $A_y$의 두 열은 $[Df(0_{\mathbb{R}^3})]$의 둘째, 셋째 열입니다.
:::

:::proof
"정리 (n)"은 [[implicit-function-theorem|음함수 정리]]의 번호이고, "규칙 (n)"은 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 번호, "지수 예 (1)"은 [[inverse-function-theorem-examples|다변수 역함수 정리의 예]]의 (1)이다. 실숫값 함수의 연속미분가능에 $e_1$을 곱하는 것은 [[continuously-differentiable-map|연속미분가능한 사상]]의 정의이고, 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)과 지수 예 (1)로 구한다. $\exp$의 값이 양수라는 것은 [[exponential-function|지수함수]]의 (1)이다.

**(1).** (i) 지수 예 (1)과 규칙 (1), (3), (4)에 의해 실숫값 함수 $z_2\exp(z_2) - z_1$이 연속미분가능하다. 곱의 편도함수에 의해 $\partial_2 f_1(z) = 1 \cdot \exp(z_2) + z_2 \exp(z_2)$이고 $\partial_1 f_1 = -1$이다.

(ii) $f(p \frown q) = (0 \cdot 1 - 0)e_1 = 0_{\mathbb{R}^1}$이고 $\partial_2 f_1(p \frown q) = 1 \ne 0$이므로 정리 (4)에 의해 $A_y$가 가역이고 정리 (1)의 $W$, $W'$, $g$가 있다. $x \in W$, $z = x \frown g(x)$이면 정리 (4)에 의해 $\partial_2 f_1(z) \ne 0$이고 $\partial_1 g_1(x) = -(-1)\bigl((1 + g_1(x))\exp(g_1(x))\bigr)^{-1}$이다. $g(p) = q$이므로 $\partial_1 g_1(p) = (1 \cdot 1)^{-1} = 1$이다.

(iii) $\exp(z_2) > 0$이므로 $\partial_2 f_1(z) = 0$인 것은 정확히 $z_2 = -1$일 때이다. 이때 $f(z) = 0_{\mathbb{R}^1}$인 것은 정확히 $z_1 = -\exp(-1)$일 때이다.

**(2).** 지수 예 (1)과 규칙 (1), (3), (4), [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $f$는 연속미분가능하다. $\exp(0) = 1$이므로 $f(0_{\mathbb{R}^3}) = (0, 1 - 1) = 0_{\mathbb{R}^2}$이다. 편도함수는 $\partial_1 f_1 = 1$, $\partial_2 f_1(z) = 1 + z_3$, $\partial_3 f_1(z) = 1 + z_2$, $\partial_1 f_2(z) = \exp(z_1)$, $\partial_2 f_2 = 2$, $\partial_3 f_2 = -1$이므로, [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 $[Df(0_{\mathbb{R}^3})]$의 두 행은 $(1, 1, 1)$과 $(1, 2, -1)$이다. $A = Df(p \frown q)$로 두면 [[linear-implicit-function-theorem|선형 음함수 정리]]의 (1)과 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해 $A_x e_1 = (1, 1)$이고 $A_y k = (k_1 + k_2,\ 2k_1 - k_2)$이다. $A_y k = 0_{\mathbb{R}^2}$이면 두 성분을 더해 $3k_1 = 0$이므로 $k_1 = 0$이고 $k_2 = 0$이다. [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $A_y$는 가역이고, 음함수 정리가 쓰인다. 정리 (2)에 의해 $v = Dg(p)e_1$은 $v = (-1)A_y^{-1}(A_x e_1)$, 곧 $A_y v = (-1, -1)$을 만족한다. $v_1 + v_2 = -1$, $2v_1 - v_2 = -1$을 풀면 $v_1 = -\tfrac{2}{3}$, $v_2 = -\tfrac{1}{3}$이다.

**(3).** 규칙 (1), (3), (4)에 의해 $f$는 연속미분가능하고, $\partial_2 f_1(z) = 2(z_2 - z_1)$이므로 $\partial_2 f_1(0_{\mathbb{R}^2}) = 0$이다. 정리 (4)에 의해 $A_y$는 가역이 아니다. 한편 [[open-set-in-metric-space]]의 (1)에 의해 $W = W' = \mathbb{R}^1$은 열린집합이고 $p \in W$, $q \in W'$이며 $\{x \frown y : x \in W,\ y \in W'\} = \mathbb{R}^2$이다. 실수의 제곱이 $0$인 것은 정확히 그 수가 $0$일 때이므로, $f(x \frown y) = 0_{\mathbb{R}^1}$인 것은 정확히 $y_1 = x_1$, 곧 $y = x$일 때이다. 따라서 $g(x) = x$로 정한 $g$는 $f(x \frown g(x)) = 0_{\mathbb{R}^1}$을 만족하고 그런 $y$는 $g(x)$뿐이며, $g(p) = q$이고, 규칙 (1)에 의해 $g$는 연속미분가능하다.

**(4).** $f(p \frown q) = (1 + 0 - 1)e_1 = 0_{\mathbb{R}^1}$이고 $\partial_2 f_1(z) = 2z_2$이므로 $\partial_2 f_1(p \frown q) = 0$이다. $W$가 $p$를 품는 열린집합이면 $B(p, \rho) \subseteq W$인 $\rho > 0$이 있고, $x = (1 + \rho/2)e_1$은 그 공에 든다([[open-ball]], [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (4)). 모든 $y \in \mathbb{R}^1$에서 $x_1^2 + y_1^2 - 1 \ge x_1^2 - 1 > 0$이므로($1 < x_1$이면 $1 < x_1^2$, [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (ii)) $f(x \frown y) \ne 0_{\mathbb{R}^1}$이다. 정리 (1)의 결론은 $W$의 모든 $x$에서 $f(x \frown g(x)) = 0_{\mathbb{R}^1}$일 것을 요구하므로, 그런 $W$, $W'$, $g$는 없다.
:::

## 예시와 반례

:::example[이차방정식의 근을 계수의 함수로]
$n = 2$, $m = 1$이고 $f(z) = (z_3^2 + z_1 z_3 + z_2)e_1$로 정한 $f : \mathbb{R}^3 \to \mathbb{R}^1$을 생각합니다. $x \frown y = (x_1, x_2, y_1)$이고 $f(x \frown y) = 0_{\mathbb{R}^1}$은 $y_1$에 대한 이차방정식 $y_1^2 + x_1 y_1 + x_2 = 0$입니다. $p = (3, 2)$에서 근은 $-1$과 $-2$입니다($1 - 3 + 2 = 0$, $4 - 6 + 2 = 0$). 편도함수는 $\partial_1 f_1(z) = z_3$, $\partial_2 f_1 = 1$, $\partial_3 f_1(z) = 2z_3 + z_1$입니다.

$q = -e_1$이면 $\partial_3 f_1(p \frown q) = -2 + 3 = 1 \ne 0$이므로 음함수 정리의 (4)에 의해 $g(p) = q$인 $g$가 있고, $\partial_1 g_1(p) = -(-1) \cdot 1^{-1} = 1$, $\partial_2 g_1(p) = -1 \cdot 1^{-1} = -1$입니다. $q = -2e_1$이면 $\partial_3 f_1(p \frown q) = -4 + 3 = -1 \ne 0$이므로 다른 $g$가 있고, $\partial_1 g_1(p) = -(-2)(-1)^{-1} = -2$, $\partial_2 g_1(p) = -1 \cdot (-1)^{-1} = 1$입니다. 두 근 각각이 $p$ 둘레에서 계수 $(x_1, x_2)$의 연속미분가능한 함수입니다.
:::

## 확인 질문

:::check[(1)의 식에서 $p = \exp(1)e_1$, $q = e_1$이면 음함수 정리가 쓰이는가, 그리고 $\partial_1 g_1(p)$는?]
$f(p \frown q) = (1 \cdot \exp(1) - \exp(1))e_1 = 0_{\mathbb{R}^1}$이고 $\partial_2 f_1(p \frown q) = 2\exp(1) \ne 0$이므로 쓰입니다. (1)의 (ii)와 같은 계산, 곧 음함수 정리의 (4)에 의해 $\partial_1 g_1(p) = \bigl(2\exp(1)\bigr)^{-1}$입니다.
:::

:::check[(4)의 원에서 점 $(0, 1)$, 곧 $p = 0_{\mathbb{R}^1}$, $q = e_1$에서는 정리가 쓰이는가?]
쓰입니다. $f(p \frown q) = (0 + 1 - 1)e_1 = 0_{\mathbb{R}^1}$이고 $\partial_2 f_1(p \frown q) = 2 \ne 0$입니다. 음함수 정리의 (4)에 의해 $\partial_1 g_1(x) = -2x_1\bigl(2g_1(x)\bigr)^{-1}$이고, $p$에서는 $0$입니다. 원의 꼭대기에서 접선이 가로로 놓인다는 것과 맞습니다.
:::
