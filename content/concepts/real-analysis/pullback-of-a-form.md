---
title: 형식의 당김
title_en: Pullback of a Differential Form
aliases: [미분형식의 당김, 미분형식의 끌어당김, 사상에 의한 형식의 당김, pullback of a differential form, pullback of a form]
kind: definition
field: real-analysis
msc: ["58A10"]
level: undergrad
summary: 연속미분가능한 사상 φ 로 점과 벡터를 옮긴 뒤 형식 ω 로 재면 원래 공간의 형식이 된다. 이것이 φ 에 의한 ω 의 당김이다. 당김은 합과 쐐기곱을 지키고, dx_i 를 φ 의 i번째 성분의 외미분으로 바꾸며, 차원이 같을 때 가장 높은 차수의 형식에는 야코비 행렬의 행렬식을 곱한다.
requires: [set-operations, function-composition, inverse-function, standard-basis, linear-map, kernel-and-range, dimension, rank-and-nullity, matrix, matrix-of-a-linear-map, determinant, standard-inner-product, number-of-subsets-of-given-size, increasing-listing-of-finite-set, sum-over-a-finite-set, open-set-in-metric-space, euclidean-metric-on-rn, continuity-of-maps-into-rn, partial-derivative, total-derivative, jacobian-matrix, chain-rule-for-total-derivative, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, alternating-form, basis-of-alternating-forms, wedge-product, wedge-product-properties, wedge-of-linear-forms, pullback-of-an-alternating-form, differential-form, exterior-derivative]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 3절 Pullbacks, Theorem 3.1 과 식 (6), Exercise 4, 5, 6, pp.7–8; 3. Tensors, 4절 Cotangent bundles and forms, Exercise 15, p.23, 5절 Reconciliation, p.25"
    checked: original
    note: "출처의 1장은 함수의 당김이 합성이고 쐐기곱과 외미분을 지키는 선형사상으로 당김을 정하고, 식 (6)을 얻는다. 3장 5절은 미분으로 벡터를 옮겨 재는 정의에서 같은 식을 얻는다. 이 항목은 뒤의 정의를 쓴다. 식 (6)이 (3)의 (ii)이고, 증명에 나오는 g^*(dy^i) = dg^i 가 (3)의 (i)의 특수한 경우이다. Theorem 3.1 의 (1)은 k = 0 인 당김의 정의이고, 그 (2)는 이 항목의 (2)의 셋째 등식이다. Theorem 3.1 의 (3), 곧 당김과 외미분의 순서 바꾸기는 여기서 함수에 대해서만 보인다. 연습문제 4 는 (5)에서 f = 1 인 경우이다. 연습문제 5 와 3장의 연습문제 15 는 (4)의 합성이다. 연습문제 6 은 극좌표 사상과 그 역사상으로 형식을 당기는 계산이다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Pullbacks 절, tex/diffgeo/stokes.tex:96–196; Cells 절, tex/diffgeo/stokes.tex:232–251; Back to Earth: A comparison to what you learned in vector calculus 절, Change of variables, tex/diffgeo/stokes.tex:832–844; 연습문제, tex/diffgeo/stokes.tex:879–887, 911–953"
    checked: original
    note: "150–157행의 정의가 이 항목의 정의와 같다. 169–173행이 (3)의 (ii)의 식이고, 출처는 두 정의가 같다는 확인을 'A diligent reader can check these definitions are equivalent.' 라는 말로 독자에게 맡긴다. 188–194행은 선형성, 쐐기곱, 합성의 순서를 적고 증명하지 않는다. (2)와 (4)이다. 175–185행은 ℝ² 에서 ℝ³ 으로 가는 사상으로 2-형식을 당기는 계산이고, 예시 '평면에서 공간으로 가는 사상으로 당기기'와 같은 종류의 계산이다. 232–251행과 연습문제(911–953행)는 극좌표와 구면 좌표로 부피 형식을 당기는 계산이고 (5)의 경우이다. 879–887행의 연습문제는 당김과 외미분의 순서를 바꾸는 것이고, (3)의 (i)은 0-형식인 경우이다. 832–844행은 2차원에서 f · e_1^∨ ∧ e_2^∨ 의 당김을 (f ∘ φ) det(Dφ) du ∧ dv 로 적고, 극좌표에서 이 행렬식이 r 이라고 한다. (5)에서 n = 2 인 경우이다. 출처는 적분에 방향이 있으므로 절댓값이 필요 없다고 적고, 이 항목의 직관도 변수 바꾸기 정리의 절댓값과 견준다."
  - ref: hulak-stokes-singular-cubes
    loc: "2.2절 True Pullback via Fréchet Derivative, Definition 2.5, p.6; 2.4절, p.8"
    checked: original
    note: "ℝ^d 에서 ℝ^m 으로 가는 매끄러운 사상에 의한 k-형식의 당김을 이 항목과 같은 식으로 정의한다. p.8 은 원환을 매개하는 사상 σ(r, θ) = ((1 + r) cos 2πθ, (1 + r) sin 2πθ) 로 dx ∧ dy 를 당긴 계수가 det Dσ = 2π(1 + r) 이라고 계산한다. (5)에서 n = 2 인 경우의 예이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$l$, $m$, $n$은 자연수이고 $k$, $r$은 $0$ 이상인 정수이다. $\mathbb{R}^n$ 등에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, $U$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]], $W$는 $\mathbb{R}^m$의 열린집합이다. $e_1, \dots, e_m$은 $\mathbb{R}^m$의 [[standard-basis|표준기저]]이다. $\varphi : W \to \mathbb{R}^n$은 $\varphi(W) \subseteq U$인 [[continuously-differentiable-map|연속미분가능한 사상]]이고, $\varphi_i$는 $\varphi$의 $i$번째 [[continuity-of-maps-into-rn|성분 함수]], $D\varphi(y)$와 $[D\varphi(y)]$는 [[total-derivative|전미분]]과 [[jacobian-matrix|야코비 행렬]], $\partial_j\varphi$는 [[partial-derivative|편도함수]]이다. 형식과 그 연산, 계수함수, 제한, 상수 형식, $r$번 연속미분가능한 형식은 [[differential-form|미분형식]]의 것이고 외미분은 [[exterior-derivative|외미분]]의 것이다. 선형사상 $T$에 의한 교대형식 $\alpha$의 당김 $T^*\alpha$는 [[pullback-of-an-alternating-form|교대형식의 당김]]의 것이다. $\mathbb{R}^n$의 형식 $dx_i$와 구별하려고 $\mathbb{R}^m$의 것은 $dy_1, \dots, dy_m$과 $dy_J$로 쓴다.

**형식의 당김.** $\omega$가 $U$ 위의 $k$-형식일 때, $y \in W$에서의 값이
$$
(\varphi^*\omega)(y) = \bigl(D\varphi(y)\bigr)^*\bigl(\omega(\varphi(y))\bigr)
$$
인 $W$ 위의 $k$-형식 $\varphi^*\omega$를 $\varphi$에 의한 $\omega$의 **당김**(pullback)이라 한다. 곧 $k \ge 1$이면 $v_1, \dots, v_k \in \mathbb{R}^m$에서
$$
\begin{aligned}
&(\varphi^*\omega)(y)(v_1, \dots, v_k) \\
&\ = \omega(\varphi(y))\bigl(D\varphi(y)v_1, \\
&\qquad\qquad \dots, D\varphi(y)v_k\bigr)
\end{aligned}
$$
이고, $k = 0$이면 $\varphi^*\omega = \omega \circ \varphi$이다. 기호 $\varphi^*$는 늘 형식 앞에 붙여 쓰고 혼자 쓰지 않는다.

다음이 성립한다. $\omega$, $\omega'$은 $U$ 위의 $k$-형식이다.

1. (매끄러움) $\omega$가 $r$번 연속미분가능하고 $\varphi$가 $r + 1$번 연속미분가능하면 $\varphi^*\omega$는 $r$번 연속미분가능하다. 특히 $\omega$가 연속이면 $\varphi^*\omega$는 연속이다.
2. (연산) $c$가 실수이고 $f : U \to \mathbb{R}$가 함수이며 $\eta$가 $U$ 위의 형식이면
   $$
   \begin{aligned}
   \varphi^*(c\,\omega + \omega') &= c\,\varphi^*\omega + \varphi^*\omega', \\
   \varphi^*(f\omega) &= (f \circ \varphi)\,\varphi^*\omega, \\
   \varphi^*(\omega \wedge \eta) &= \varphi^*\omega \wedge \varphi^*\eta
   \end{aligned}
   $$
   이다. 여러 형식의 쐐기곱의 당김도 당김들의 쐐기곱이다.
3. (좌표로 쓴 식)
   - (i) $f : U \to \mathbb{R}$가 연속미분가능하면 $\varphi^*(df) = d(f \circ \varphi)$이다. 특히 $i \in \{1, \dots, n\}$이면 $\varphi^*(dx_i) = d\varphi_i$이다.
   - (ii) $k \ge 1$이고 $I \in \mathscr{P}_k(\{1, \dots, n\})$의 크기순 나열을 $i_1 < \cdots < i_k$로 쓰면
     $$
     \begin{aligned}
     &\varphi^*\omega = \sum_I (\omega_I \circ \varphi) \\
     &\qquad\qquad \cdot d\varphi_{i_1} \wedge \cdots \wedge d\varphi_{i_k}
     \end{aligned}
     $$
     이다. 합은 $I \in \mathscr{P}_k(\{1, \dots, n\})$ 위의 것이다.
4. (합성, 항등함수, 제한)
   - (i) $V$가 $\mathbb{R}^l$의 열린집합이고 $\psi : V \to \mathbb{R}^m$이 $\psi(V) \subseteq W$인 연속미분가능한 사상이면
     $$
     (\varphi \circ \psi)^*\omega = \psi^*(\varphi^*\omega)
     $$
     이다.
   - (ii) $m = n$이고 $W \subseteq U$이며 모든 $y \in W$에서 $\varphi(y) = y$이면 $\varphi^*\omega = \omega|_W$이다. 특히 $U$의 항등함수에 의한 당김은 $\omega$이다.
   - (iii) $W' \subseteq W$가 열린집합이면 $(\varphi|_{W'})^*\omega = (\varphi^*\omega)|_{W'}$이다.
5. ($m = n = k$) $m = n$이고 $f : U \to \mathbb{R}$가 함수이면
   $$
   \begin{aligned}
   &\varphi^*(f\,dx_1 \wedge \cdots \wedge dx_n) \\
   &\ = (f \circ \varphi)\,\det[D\varphi] \\
   &\qquad \cdot dy_1 \wedge \cdots \wedge dy_n
   \end{aligned}
   $$
   이다. $\det[D\varphi]$는 $y$에서의 값이 $\det[D\varphi(y)]$인 함수이다.
6. (계수) $k \ge 1$이고 $J \in \mathscr{P}_k(\{1, \dots, m\})$의 크기순 나열이 $j_1 < \cdots < j_k$이면 모든 $y \in W$에서
   $$
   \begin{aligned}
   &(\varphi^*\omega)_J(y) \\
   &\ = \omega(\varphi(y))\bigl(\partial_{j_1}\varphi(y), \\
   &\qquad\qquad \dots, \partial_{j_k}\varphi(y)\bigr) \\
   &\ = \sum_I \omega_I(\varphi(y))\,\det[\partial_{j_q}\varphi_{i_p}(y)]
   \end{aligned}
   $$
   이다. 합은 $I = \{i_1 < \cdots < i_k\} \in \mathscr{P}_k(\{1, \dots, n\})$ 위의 것이고, $[\partial_{j_q}\varphi_{i_p}(y)]$는 $(p, q)$ 성분이 $\partial_{j_q}\varphi_{i_p}(y)$인 $k \times k$ [[matrix|행렬]]이다.
7. ($0$이 되는 경우) $y \in W$이고 $k > \dim \operatorname{Ran} D\varphi(y)$이면 $(\varphi^*\omega)(y) = 0$이다. 특히 $k > m$이면 $\varphi^*\omega = 0$이고, $\varphi$가 상수 사상이고 $k \ge 1$이면 $\varphi^*\omega = 0$이다.
8. (아핀 사상과 상수 형식) $T : \mathbb{R}^m \to \mathbb{R}^n$이 [[linear-map|선형사상]], $b \in \mathbb{R}^n$이고 모든 $y \in W$에서 $\varphi(y) = Ty + b$이며 $\omega$가 상수 형식 $\alpha$이면, $\varphi^*\omega$는 상수 형식 $T^*\alpha$이다.
:::

:::english
Let $l, m, n$ be natural numbers, $k, r \ge 0$ integers, $U \subseteq \mathbb{R}^n$ and $W \subseteq \mathbb{R}^m$ open, and $\varphi : W \to \mathbb{R}^n$ a continuously differentiable map with $\varphi(W) \subseteq U$. Write $dy_1, \dots, dy_m$ for the basic $1$-forms on $\mathbb{R}^m$. The **pullback** of a $k$-form $\omega$ on $U$ by $\varphi$ is the $k$-form $\varphi^*\omega$ on $W$ whose value at $y$ is the pullback of the alternating form $\omega(\varphi(y))$ by the linear map $D\varphi(y)$: for $k \ge 1$ its value on $v_1, \dots, v_k$ is $\omega(\varphi(y))(D\varphi(y)v_1, \dots, D\varphi(y)v_k)$, and $\varphi^*\omega = \omega \circ \varphi$ for $k = 0$. Let $\omega, \omega'$ be $k$-forms on $U$. (1) If $\omega$ is $r$ times and $\varphi$ is $r + 1$ times continuously differentiable, then $\varphi^*\omega$ is $r$ times continuously differentiable; in particular $\varphi^*\omega$ is continuous if $\omega$ is. (2) $\varphi^*(c\,\omega + \omega') = c\,\varphi^*\omega + \varphi^*\omega'$, $\varphi^*(f\omega) = (f \circ \varphi)\,\varphi^*\omega$ and $\varphi^*(\omega \wedge \eta) = \varphi^*\omega \wedge \varphi^*\eta$ for real $c$, functions $f$ and forms $\eta$ on $U$; the same holds for products of several forms. (3) (i) $\varphi^*(df) = d(f \circ \varphi)$ for continuously differentiable $f : U \to \mathbb{R}$; in particular $\varphi^*(dx_i) = d\varphi_i$. (ii) For $k \ge 1$, $\varphi^*\omega$ is the sum of $(\omega_I \circ \varphi)\,d\varphi_{i_1} \wedge \cdots \wedge d\varphi_{i_k}$ over the subsets $I = \{i_1 < \cdots < i_k\}$ of $\{1, \dots, n\}$. (4) (i) If $V \subseteq \mathbb{R}^l$ is open and $\psi : V \to \mathbb{R}^m$ is continuously differentiable with $\psi(V) \subseteq W$, then $(\varphi \circ \psi)^*\omega = \psi^*(\varphi^*\omega)$. (ii) If $m = n$, $W \subseteq U$ and $\varphi(y) = y$ on $W$, then $\varphi^*\omega = \omega|_W$; in particular the pullback by the identity of $U$ is $\omega$. (iii) $(\varphi|_{W'})^*\omega = (\varphi^*\omega)|_{W'}$ for open $W' \subseteq W$. (5) If $m = n$ and $f : U \to \mathbb{R}$, then $\varphi^*(f\,dx_1 \wedge \cdots \wedge dx_n) = (f \circ \varphi)\,\det[D\varphi]\,dy_1 \wedge \cdots \wedge dy_n$. (6) For $k \ge 1$ and $J = \{j_1 < \cdots < j_k\} \subseteq \{1, \dots, m\}$, $(\varphi^*\omega)_J(y) = \omega(\varphi(y))(\partial_{j_1}\varphi(y), \dots, \partial_{j_k}\varphi(y))$, which is the sum of $\omega_I(\varphi(y))\,\det[\partial_{j_q}\varphi_{i_p}(y)]$ over the subsets $I = \{i_1 < \cdots < i_k\}$ of $\{1, \dots, n\}$. (7) If $k > \dim \operatorname{Ran} D\varphi(y)$, then $(\varphi^*\omega)(y) = 0$. In particular $\varphi^*\omega = 0$ if $k > m$, or if $\varphi$ is constant and $k \ge 1$. (8) If $\varphi(y) = Ty + b$ on $W$ with $T$ linear and $\omega$ is the constant form $\alpha$, then $\varphi^*\omega$ is the constant form $T^*\alpha$.
:::

## 직관

$\omega$는 $U$의 점마다 놓인 자입니다. $W$의 점 $y$에서 벡터 $v$를 재고 싶으면 점은 $\varphi(y)$로, 벡터는 $y$에서의 미분 $D\varphi(y)$로 옮긴 뒤 그곳의 자로 재면 됩니다. 사상은 $W$에서 $U$로 가지만 형식은 $U$의 것에서 $W$의 것이 만들어집니다.

계산은 (3)이 말하는 대로 "대입"입니다. $\omega$를 $x_1, \dots, x_n$과 $dx_1, \dots, dx_n$으로 적은 다음 $x_i$ 자리에 $\varphi_i$를, $dx_i$ 자리에 $d\varphi_i$를 넣고 펼칩니다. 차원이 같고 자리의 수도 그 차원이면 (5)에 의해 $\det[D\varphi]$가 저절로 나옵니다. [[change-of-variables-theorem|변수 바꾸기 정리]]에 나오는 것은 이 행렬식의 절댓값이고, 당김에는 절댓값이 없습니다. 형식은 부호 있는 부피를 재기 때문입니다.

(1)에서 $\varphi$가 $\omega$보다 한 번 더 미분가능해야 하는 까닭은 당김의 식에 $\varphi$의 편도함수가 들어 있기 때문입니다. $0$-형식의 당김은 합성일 뿐이라 편도함수가 나오지 않습니다.

## 증명

:::idea
점 $y$를 정하면 대부분 선형사상 $D\varphi(y)$에 의한 교대형식의 당김의 성질이다. 합성은 연쇄법칙이고, $\varphi^*(df) = d(f \circ \varphi)$는 실숫값 함수의 연쇄법칙이다. 매끄러움은 계수의 식 (6)에서 읽는다.
:::

:::hint
$D\varphi(y)e_j = \partial_j\varphi(y)$이다.
:::

:::proof
교대형식의 당김의 (1)의 (i)에 의해 $(\varphi^*\omega)(y) \in \operatorname{Alt}^k(\mathbb{R}^m)$이므로 $\varphi^*\omega$는 $W$ 위의 $k$-형식이다. $k = 0$일 때 그 항목의 정의에 의해 $(\varphi^*\omega)(y)$는 실수 $\omega(\varphi(y))$이다.

**(2)** $y$에서 $T = D\varphi(y)$로 두고 교대형식의 당김의 (1)의 (ii)와 (2)를 쓴다. 둘째 등식은 $\omega(\varphi(y))$에 실수 $f(\varphi(y))$를 곱한 것의 당김이다.

**(6)** 야코비 행렬의 (1)에 의해 $D\varphi(y)e_j = \partial_j\varphi(y)$이므로 당김의 정의에 $e_{j_1}, \dots, e_{j_k}$를 넣으면 첫째 등식이 나온다. $\omega(\varphi(y)) = \sum_I \omega_I(\varphi(y))\,dx_I$이고, [[basis-of-alternating-forms|교대형식의 기저]]의 $dx_I$의 정의에 의해 $dx_I(\partial_{j_1}\varphi(y), \dots, \partial_{j_k}\varphi(y))$는 $(p, q)$ 성분이 $\partial_{j_q}\varphi(y)$의 $i_p$번째 값, 곧 $\partial_{j_q}\varphi_{i_p}(y)$인 행렬의 [[determinant|행렬식]]이다.

**(1)** $k = 0$이면 $\varphi$가 $r$번 연속미분가능하므로([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (ii)) $\omega \circ \varphi$는 [[rules-for-k-times-continuously-differentiable-maps|계산 규칙]]의 (5)에 의해 $r$번 연속미분가능하다. $k \ge 1$이라 하자. k번 연속미분가능한 함수의 (2)의 (i)에 의해 $\partial_j\varphi : W \to \mathbb{R}^n$은 $r$번 연속미분가능하다. (6)의 첫째 등식과 미분형식의 (3)의 (iii)에 의해 모든 $(\varphi^*\omega)_J$가 $r$번 연속미분가능하다. 특히 부분은 $r = 0$인 경우이다.

**(3)** (i) $y \in W$, $v \in \mathbb{R}^m$이라 하고, $f$의 $\varphi(y)$에서의 벡터를 $c$, 곧 $c = (\partial_1f(\varphi(y)), \dots, \partial_nf(\varphi(y)))$라 하자(야코비 행렬의 (4)). [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (5)에 의해 $f \circ \varphi$는 $y$에서 미분가능하고, 그 벡터 $b$는 $\langle b, v \rangle = \langle c, D\varphi(y)v \rangle$를 만족한다. 계산 규칙의 (5)에 의해 $f \circ \varphi$는 연속미분가능하다. 외미분의 정의와 야코비 행렬의 (4)에 의해
$$
\begin{aligned}
&\varphi^*(df)(y)(v) \\
&\quad = df(\varphi(y))(D\varphi(y)v) \\
&\quad = \langle c, D\varphi(y)v \rangle = \langle b, v \rangle \\
&\quad = d(f \circ \varphi)(y)(v)
\end{aligned}
$$
이다. $f$가 $i$번째 좌표 함수이면 $f \circ \varphi = \varphi_i$이고, 외미분의 (6)의 (i)에 의해 $df = dx_i$이다.

(ii) $\omega = \sum_I \omega_I\,dx_I$이고 [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (2)에 의해 $dx_I = dx_{i_1} \wedge \cdots \wedge dx_{i_k}$이다. (2)와 (i)을 쓴다.

**(4)** (i) $z \in V$라 하자. 전미분의 연쇄법칙의 (1)에 의해 $D(\varphi \circ \psi)(z) = D\varphi(\psi(z)) \circ D\psi(z)$이고, 계산 규칙의 (5)에 의해 $\varphi \circ \psi$는 연속미분가능하다. 교대형식의 당김의 (3)에 의해 $(\varphi \circ \psi)^*\omega$의 $z$에서의 값은
$$
\begin{aligned}
&\bigl(D\psi(z)\bigr)^* \\
&\quad \Bigl(\bigl(D\varphi(\psi(z))\bigr)^*\omega(\varphi(\psi(z)))\Bigr) \\
&\ = \bigl(D\psi(z)\bigr)^*\bigl((\varphi^*\omega)(\psi(z))\bigr)
\end{aligned}
$$
이고, 이것은 $\psi^*(\varphi^*\omega)$의 $z$에서의 값이다. (ii) 전미분의 (3)에 의해 $D\varphi(y)$는 $\mathbb{R}^n$의 항등함수이므로 교대형식의 당김의 (3)에 의해 $(\varphi^*\omega)(y) = \omega(y)$이다. (iii) 전미분의 (4)의 (i)에 의해 $W'$의 점에서 $D(\varphi|_{W'}) = D\varphi$이다.

**(5)** 교대형식의 당김의 (5)를 $T = D\varphi(y)$와 $\alpha = f(\varphi(y))\,dx_1 \wedge \cdots \wedge dx_n$에 쓴다. $m = n$이므로 $dx_1 \wedge \cdots \wedge dx_n$과 $dy_1 \wedge \cdots \wedge dy_n$은 같은 $n$-교대형식을 달리 적은 것이다.

**(7)** 교대형식의 당김의 (6)이다. [[rank-and-nullity|계수와 퇴화차수]]의 (2)에 의해 $\dim \operatorname{Ran} D\varphi(y) \le m$이다. $\varphi$가 상수 사상이면 전미분의 (3)에 의해 $D\varphi(y)$가 영사상이므로 [[kernel-and-range|상]]의 차원이 $0$이다.

**(8)** 전미분의 (3)에 의해 모든 $y \in W$에서 $D\varphi(y) = T$이다.
:::

## 예시와 반례

:::example[평면에서 공간으로 가는 사상으로 당기기]
$\varphi : \mathbb{R}^2 \to \mathbb{R}^3$이 $\varphi(y) = (y_1 + y_2^2,\ y_1y_2,\ y_2)$이고 $\omega = x_3\,dx_1 \wedge dx_2$라 합시다. (3)에 의해 $x_3$ 자리에 $y_2$를 넣고 $dx_1$, $dx_2$ 자리에 $d\varphi_1 = dy_1 + 2y_2\,dy_2$, $d\varphi_2 = y_2\,dy_1 + y_1\,dy_2$를 넣습니다.
$$
\begin{aligned}
\varphi^*\omega &= y_2\,(dy_1 + 2y_2\,dy_2) \\
&\qquad \wedge (y_2\,dy_1 + y_1\,dy_2) \\
&= y_2(y_1 - 2y_2^2)\,dy_1 \wedge dy_2
\end{aligned}
$$
(6)으로도 $\partial_1\varphi_1 \cdot \partial_2\varphi_2 - \partial_2\varphi_1 \cdot \partial_1\varphi_2 = y_1 - 2y_2^2$이라 같은 답이 나옵니다.
:::

:::example[차원이 같을 때 나오는 행렬식]
$\varphi : \mathbb{R}^2 \to \mathbb{R}^2$가 $\varphi(y) = (y_1^2,\ y_1y_2)$이면
$$
[D\varphi(y)] = \begin{pmatrix} 2y_1 & 0 \\ y_2 & y_1 \end{pmatrix}
$$
이고 $\det[D\varphi(y)] = 2y_1^2$입니다. (5)에 의해 $\varphi^*(x_1\,dx_1 \wedge dx_2) = y_1^2 \cdot 2y_1^2\,dy_1 \wedge dy_2 = 2y_1^4\,dy_1 \wedge dy_2$입니다.
:::

:::counterexample[0 이 아닌 형식의 당김이 0 인 경우]
$\varphi : \mathbb{R}^1 \to \mathbb{R}^2$가 $\varphi(y) = (y_1, y_1)$이고 $\omega = dx_1 - dx_2$라 합시다. $\omega$는 $0$이 아니지만 $\varphi^*\omega = dy_1 - dy_1 = 0$입니다. 이 사상으로 옮긴 벡터는 모두 $(1, 1)$의 실수배이고, $\omega$는 그 방향의 벡터를 $0$으로 재기 때문입니다.
:::

:::counterexample[연속미분가능한 φ 로 당긴 dx₁]
$\varphi : \mathbb{R}^1 \to \mathbb{R}^1$의 성분 함수가 $\varphi_1(y) = y_1|y_1|$이라 합시다. $\partial_1\varphi_1(y) = 2|y_1|$이고 이것은 연속이므로 $\varphi$는 연속미분가능합니다. 상수 형식 $dx_1$은 모든 $r$에서 $r$번 연속미분가능하지만, 당김 $\varphi^*(dx_1) = 2|y_1|\,dy_1$은 연속일 뿐 연속미분가능하지 않습니다. (1)에서 $\varphi$에 $r + 1$번을 요구하는 것이 여기서 쓰입니다.
:::

## 확인 질문

:::check[곡선으로 당긴 2-형식]
$W$가 $\mathbb{R}^1$의 열린집합이고 $\varphi : W \to \mathbb{R}^3$이 연속미분가능할 때 $\mathbb{R}^3$ 위의 $2$-형식 $\omega$의 당김은 무엇입니까? $\mathbb{R}^3$ 위의 $0$-형식 $g$의 당김은 무엇입니까?

**답.** $2 > 1$이므로 (7)에 의해 $\varphi^*\omega = 0$입니다. $\varphi^*g$는 함수 $g \circ \varphi$입니다.
:::

:::check[되돌아오는 사상]
연속미분가능한 $\psi : U \to \mathbb{R}^m$이 있어 $\psi(U) \subseteq W$이고 모든 $x \in U$에서 $\varphi(\psi(x)) = x$라 합시다. $\varphi^*\omega = 0$이면 $\omega = 0$입니까?

**답.** 그렇습니다. (4)의 (i)과 (ii)에 의해 $\psi^*(\varphi^*\omega) = (\varphi \circ \psi)^*\omega = \omega$이고, $0$의 당김은 (2)에 의해 $0$입니다.
:::
