---
title: 당김과 외미분의 교환
title_en: The Pullback Commutes with the Exterior Derivative
aliases: [외미분의 자연성, 당김과 외미분, naturality of the exterior derivative, pullback commutes with d]
kind: theorem
field: real-analysis
msc: ["58A10"]
level: undergrad
summary: 연속미분가능한 형식 ω 와 두 번 연속미분가능한 사상 φ 에 대하여, ω 를 외미분한 뒤 φ 로 당긴 것과 φ 로 당긴 뒤 외미분한 것은 같다. ω 가 함수이면 φ 는 한 번만 연속미분가능해도 된다. 따라서 외미분은 좌표를 바꾸어 계산해도 같은 형식을 준다.
requires: [function-composition, sum-over-a-finite-set, number-of-subsets-of-given-size, increasing-listing-of-finite-set, open-set-in-metric-space, euclidean-metric-on-rn, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, basis-of-alternating-forms, wedge-product, wedge-of-linear-forms, differential-form, exterior-derivative, rules-for-the-exterior-derivative, pullback-of-a-form]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 3절 Pullbacks, Theorem 3.1 의 (3) 과 그 증명, Exercise 3, p.7; 3. Tensors, 5절 Reconciliation, p.25"
    checked: original
    note: "출처는 당김을 정하는 세 성질 가운데 하나로 g^*(dα) = d(g^*(α)) 를 적고, 그 확인을 'left as an exercise in definition-chasing' 이라 하며 연습문제 3 으로 둔다. 출처의 사상은 smooth map 이다. 이 항목은 사상이 몇 번 연속미분가능해야 하는지를 (1)과 (2)로 나누어 적고 증명한다. 3장 5절은 미분으로 벡터를 옮기는 당김의 정의에서도 같은 식이 나오므로 이 등식이 따라온다고 적는다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, 연습문제, tex/diffgeo/stokes.tex:879–887; Differential forms 장, Exterior derivatives 절, tex/diffgeo/forms.tex:457–458"
    checked: original
    note: "879–887행의 연습문제가 (2)이다. 457–458행은 외미분이 기저를 고르는 데 따르지 않는다고 적는다. (4)는 이것을 선형이 아닌 사상으로 좌표를 바꿀 때까지 넓힌 진술이다."
  - ref: hulak-stokes-singular-cubes
    loc: "2.3절 Proof Strategy, Step 1: Naturality of pullback, pp.6–7"
    checked: original
    note: "모든 횟수로 미분가능한 사상과 형식에서 (2)의 등식을 적고, 형식화 라이브러리 mathlib4 의 정리 extDeriv_pullback 을 인용한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$m$, $n$은 자연수이고 $k$는 $0$ 이상인 정수이다. $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, $U$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]], $W$는 $\mathbb{R}^m$의 열린집합이다. $\varphi : W \to \mathbb{R}^n$은 $\varphi(W) \subseteq U$인 [[continuously-differentiable-map|연속미분가능한 사상]]이다. 형식과 그 제한은 [[differential-form|미분형식]], 외미분은 [[exterior-derivative|외미분]], 당김 $\varphi^*\omega$는 [[pullback-of-a-form|형식의 당김]]의 것이고, 두 번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 $2$번 연속미분가능이다.

다음이 성립한다. $\omega$는 $U$ 위의 연속미분가능한 $k$-형식이다.

1. ($k = 0$) $k = 0$이면 $\varphi^*\omega = \omega \circ \varphi$는 연속미분가능하고
   $$
   \varphi^*(d\omega) = d(\varphi^*\omega)
   $$
   이다.
2. (일반의 $k$) $\varphi$가 두 번 연속미분가능하면 $\varphi^*\omega$는 연속미분가능하고
   $$
   \varphi^*(d\omega) = d(\varphi^*\omega)
   $$
   이다.
3. (외미분이 $0$인 형식과 외미분인 형식)
   - (i) $\varphi$가 두 번 연속미분가능하고 $d\omega = 0$이면 $d(\varphi^*\omega) = 0$이다. $k = 0$이면 $\varphi$는 연속미분가능하기만 하면 된다.
   - (ii) $\varphi$가 두 번 연속미분가능하고 $\eta$가 $U$ 위의 연속미분가능한 $k$-형식이면, $\varphi^*(d\eta)$는 $W$ 위의 연속미분가능한 $k$-형식 $\varphi^*\eta$의 외미분이다.
4. (좌표를 바꾸어 외미분하기) $\varphi$가 두 번 연속미분가능하고, 연속미분가능한 사상 $\psi : U \to \mathbb{R}^m$이 $\psi(U) \subseteq W$이며 모든 $x \in U$에서 $\varphi(\psi(x)) = x$를 만족하면
   $$
   d\omega = \psi^*\bigl(d(\varphi^*\omega)\bigr)
   $$
   이다.
5. (작은 열린집합에서) $W' \subseteq W$가 열린집합이고 제한 $\varphi|_{W'}$이 두 번 연속미분가능하면, $(\varphi^*\omega)|_{W'}$은 연속미분가능하고 $d\bigl((\varphi^*\omega)|_{W'}\bigr) = \bigl(\varphi^*(d\omega)\bigr)|_{W'}$이다.
:::

:::english
Let $m, n$ be natural numbers, $k \ge 0$ an integer, $U \subseteq \mathbb{R}^n$ and $W \subseteq \mathbb{R}^m$ open, and $\varphi : W \to \mathbb{R}^n$ a continuously differentiable map with $\varphi(W) \subseteq U$. Let $\omega$ be a continuously differentiable $k$-form on $U$. (1) If $k = 0$, then $\varphi^*\omega = \omega \circ \varphi$ is continuously differentiable and $\varphi^*(d\omega) = d(\varphi^*\omega)$. (2) For any $k$, if $\varphi$ is twice continuously differentiable, then $\varphi^*\omega$ is continuously differentiable and $\varphi^*(d\omega) = d(\varphi^*\omega)$. (3) (i) If $\varphi$ is twice continuously differentiable and $d\omega = 0$, then $d(\varphi^*\omega) = 0$; for $k = 0$ it is enough that $\varphi$ is continuously differentiable. (ii) If $\varphi$ is twice continuously differentiable and $\eta$ is a continuously differentiable $k$-form on $U$, then $\varphi^*(d\eta)$ is the exterior derivative of the continuously differentiable $k$-form $\varphi^*\eta$ on $W$. (4) If $\varphi$ is twice continuously differentiable and $\psi : U \to \mathbb{R}^m$ is a continuously differentiable map with $\psi(U) \subseteq W$ and $\varphi(\psi(x)) = x$ for all $x \in U$, then $d\omega = \psi^*(d(\varphi^*\omega))$. (5) If $W' \subseteq W$ is open and the restriction $\varphi|_{W'}$ is twice continuously differentiable, then $(\varphi^*\omega)|_{W'}$ is continuously differentiable and $d((\varphi^*\omega)|_{W'}) = (\varphi^*(d\omega))|_{W'}$.
:::

## 직관

당김은 $x_i$ 자리에 $\varphi_i$를, $dx_i$ 자리에 $d\varphi_i$를 넣는 대입입니다. 정리는 대입한 다음 미분하나 미분한 다음 대입하나 같다고 말합니다. 함수에서는 이것이 [[chain-rule-for-total-derivative|연쇄법칙]]입니다.

$k \ge 1$이면 대입한 식에 $d\varphi_i$가 들어 있고, 그것을 한 번 더 외미분해야 합니다. $d(d\varphi_i) = 0$이라 새 항이 생기지 않는데, 이 등식을 쓰려고 $\varphi$가 두 번 연속미분가능하다고 가정합니다. $k = 0$이면 $d\varphi_i$가 나오지 않으므로 한 번이면 됩니다.

(4)는 외미분을 어느 좌표에서 계산해도 된다는 뜻입니다. $\varphi$로 당겨 $y$ 좌표에서 외미분하고 $\psi$로 되돌리면 $x$ 좌표에서 바로 계산한 것과 같습니다.

## 증명

:::idea
$\omega$를 $\omega_I\,dx_{i_1} \wedge \cdots \wedge dx_{i_k}$의 합으로 적어 당기면 $(\omega_I \circ \varphi)\,d\varphi_{i_1} \wedge \cdots \wedge d\varphi_{i_k}$의 합이 된다. 이런 형식의 외미분은 맨 앞의 함수만 미분한 것이다.
:::

:::hint
$d(f_0\,df_1 \wedge \cdots \wedge df_k) = df_0 \wedge df_1 \wedge \cdots \wedge df_k$를 $f_0 = \omega_I \circ \varphi$, $f_p = \varphi_{i_p}$에 쓴다.
:::

:::proof
**(1)** [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 함수와 사상의 계산 규칙]]의 (5)에 의해 $\omega \circ \varphi$는 연속미분가능하고, 등식은 형식의 당김의 (3)의 (i)이다.

**(2)** $k = 0$이면 (1)이다. $k \ge 1$이라 하자. $I \in \mathscr{P}_k(\{1, \dots, n\})$의 크기순 나열을 $i_1 < \cdots < i_k$로 쓴다. 형식의 당김의 (3)의 (ii)에 의해
$$
\varphi^*\omega = \sum_I (\omega_I \circ \varphi)\,d\varphi_{i_1} \wedge \cdots \wedge d\varphi_{i_k}
$$
이다. $\omega_I \circ \varphi$는 (1)에 의해 연속미분가능하고, $\varphi$의 성분 $\varphi_{i_p}$는 두 번 연속미분가능하다. 그러므로 [[rules-for-the-exterior-derivative|외미분의 규칙]]의 (4)에 의해 각 항은 연속미분가능하고, 그 외미분은 $d(\omega_I \circ \varphi) \wedge d\varphi_{i_1} \wedge \cdots \wedge d\varphi_{i_k}$이다. 미분형식의 (2)의 (i)에 의해 $\varphi^*\omega$는 연속미분가능하고, 외미분의 (3)에 의해
$$
\begin{aligned}
&d(\varphi^*\omega) \\
&\ = \sum_I d(\omega_I \circ \varphi) \wedge d\varphi_{i_1} \wedge \cdots \wedge d\varphi_{i_k}
\end{aligned}
$$
이다. 형식의 당김의 (3)의 (i)에 의해 $d(\omega_I \circ \varphi) = \varphi^*(d\omega_I)$, $d\varphi_{i_p} = \varphi^*(dx_{i_p})$이고, 당김은 쐐기곱과 합을 지킨다(형식의 당김의 (2)). [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (2)에 의해 $dx_{i_1} \wedge \cdots \wedge dx_{i_k} = dx_I$이므로
$$
\begin{aligned}
d(\varphi^*\omega) &= \sum_I \varphi^*(d\omega_I \wedge dx_I) \\
&= \varphi^*(d\omega)
\end{aligned}
$$
이다.

**(3)** (i)은 (2)와 (1)이고, $0$의 당김은 $0$이다. (ii)는 $\eta$에 (2)를 쓴 것이다.

**(4)** (2)와 형식의 당김의 (4)의 (i)에 의해 오른쪽은 $\psi^*(\varphi^*(d\omega)) = (\varphi \circ \psi)^*(d\omega)$이다. $\varphi \circ \psi$는 $U$의 항등함수이므로 형식의 당김의 (4)의 (ii)에 의해 이것은 $d\omega$이다.

**(5)** 형식의 당김의 (4)의 (iii)에 의해 $(\varphi^*\omega)|_{W'} = (\varphi|_{W'})^*\omega$이고 $(\varphi^*(d\omega))|_{W'} = (\varphi|_{W'})^*(d\omega)$이다. $\varphi|_{W'}$에 (2)를 쓴다.
:::

## 예시와 반례

:::example[두 순서로 계산하기]
$\varphi : \mathbb{R}^2 \to \mathbb{R}^2$가 $\varphi(y) = (y_1y_2,\ y_1 + y_2^2)$이고 $\omega = x_1\,dx_2$라 합시다. 먼저 외미분하면 $d\omega = dx_1 \wedge dx_2$이고, 이것을 당기면 야코비 행렬의 행렬식이 나옵니다.
$$
\begin{aligned}
&\varphi^*(d\omega) \\
&\quad = (y_2 \cdot 2y_2 - y_1 \cdot 1)\,dy_1 \wedge dy_2 \\
&\quad = (2y_2^2 - y_1)\,dy_1 \wedge dy_2
\end{aligned}
$$
먼저 당기면 $\varphi^*\omega = y_1y_2\,dy_1 + 2y_1y_2^2\,dy_2$이고, 그 외미분의 계수는 $\partial_1(2y_1y_2^2) - \partial_2(y_1y_2) = 2y_2^2 - y_1$입니다. 두 답이 같습니다.
:::

:::counterexample[당긴 뒤에는 외미분할 수 없는 경우]
$\varphi : \mathbb{R}^2 \to \mathbb{R}^2$가 $\varphi(y) = (y_1 + y_2|y_2|,\ y_2)$이고 $\omega = dx_1$이라 합시다. $\varphi$는 연속미분가능하고 $d\omega = 0$이므로 $\varphi^*(d\omega) = 0$입니다. 그런데 $\varphi^*\omega = dy_1 + 2|y_2|\,dy_2$의 계수 $2|y_2|$는 $y_2 = 0$에서 $\partial_2$가 없으므로, $\varphi^*\omega$는 연속미분가능하지 않고 $d(\varphi^*\omega)$는 정의되지 않습니다. (2)의 가정에서 "두 번"을 "한 번"으로 바꾸면 등식의 오른쪽이 뜻을 잃을 수 있습니다. 열린집합 $W' = \{y : y_2 > 0\}$에서는 $\varphi$가 두 번 연속미분가능하므로 (5)를 쓸 수 있습니다.
:::

## 확인 질문

:::check[자리의 수가 정의역의 차원과 같을 때]
$\varphi : W \to \mathbb{R}^n$이 두 번 연속미분가능하고 $\varphi(W) \subseteq U$이며 $W \subseteq \mathbb{R}^m$이라 합시다. $\omega$가 $U$ 위의 연속미분가능한 $m$-형식이면, $d\omega \ne 0$이어도 (2)의 양변은 왜 $0$입니까?

**답.** 왼쪽은 $(m + 1)$-형식을 $\mathbb{R}^m$의 열린집합으로 당긴 것이므로 형식의 당김의 (7)에 의해 $0$입니다. 오른쪽은 $\mathbb{R}^m$의 열린집합 위의 $m$-형식의 외미분이므로 외미분의 (4)에 의해 $0$입니다.
:::

:::check[당긴 함수의 외미분]
$g : U \to \mathbb{R}$가 연속미분가능하고 $dg = 0$이라 합시다. $\varphi$가 연속미분가능하기만 할 때 $d(g \circ \varphi)$는 무엇입니까?

**답.** $0$입니다. $k = 0$인 경우이므로 (3)의 (i)에서 $\varphi$는 한 번만 연속미분가능하면 됩니다.
:::
