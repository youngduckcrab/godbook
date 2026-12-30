---
title: 자리–운동량 부피의 보존
title_en: Conservation of Phase Volume
aliases: [위상 부피의 보존, 리우빌의 부피 정리, 해밀턴 흐름의 부피 보존, Liouville's theorem on phase volume, incompressible flow]
kind: theorem
field: mechanics
msc: ["70H05", "37A05", "37C10"]
level: undergrad
summary: 자율 연립 방정식의 흐름은 한 시각을 고정하면 열린집합 사이의 연속미분가능한 일대일 대응이고, 그 야코비 행렬식은 발산을 해를 따라 적분한 것의 지수이다. 그래서 해밀턴 방정식의 흐름은 자리–운동량 공간의 부피를 보존한다. 해가 모든 시각에서 있지 않아도 성립하도록 적는다.
requires: [hamiltonian-system-in-phase-space, flow-of-an-autonomous-system, equilibrium-and-stability, continuously-differentiable-map, continuously-differentiable-maps-are-locally-lipschitz, open-set-in-metric-space, vector-fields-and-forms, jacobian-matrix, trace, determinant, oriented-integral, exponential-function, differentiable-dependence-on-initial-values, matrix-valued-functions, liouville-formula, compact-space, heine-borel-in-rn, interior-and-closure, boundary, jordan-measurable-set, jordan-measurable-set-operations, set-of-content-zero, image-of-content-zero-under-c1-map, change-of-variables-theorem, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, k-times-continuously-differentiable, injective-surjective-bijective, inverse-function]
proof: full
sources:
  - ref: dunajski-integrable-systems
    loc: "1.1절, 식 (1.1.2) 다음의 문장, p.6"
    checked: original
    note: "출처는 해밀턴 방정식에서 자리–운동량 공간의 부피가 보존된다는 것이 나온다고 증명 없이 적는다."
  - ref: zubelevich-integral-invariants
    loc: "4절, 리우빌 공식, p.8; 7절 Integral Invariants of the Hamilton Equations, Corollary 2, 식 (23), p.13"
    checked: original
    note: "출처는 해밀턴계의 흐름이 심플렉틱 형식을 보존한다는 것에서 부피의 보존을 얻는다. 이 항목은 발산과 리우빌 공식으로 증명한다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.2절, Lemma 8.8, 식 (8.28), pp.236–237; 8.3절, Theorem 8.10, p.241"
    checked: original
    note: "Lemma 8.8은 유계인 열린집합의 부피가 변하는 빠르기를 발산의 적분으로 적고, 리우빌 공식과 변수 바꾸기로 증명한다. (1), (2)와 같은 길이다. Theorem 8.10은 발산이 0 이라는 것에서 얻는 (3)이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$N$은 자연수이고 $U$는 $\mathbb{R}^N$의 [[open-set-in-metric-space|열린집합]]이며 $f : U \to \mathbb{R}^N$은 [[continuously-differentiable-map|연속미분가능]]하다. $x \in U$에서 출발한 $x' = f(x)$의 최대 해 $\varphi_x : I_x \to \mathbb{R}^N$과 흐름은 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 것이고, 발산 $\operatorname{div} f$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다. 실수 $t$마다
$$
\begin{aligned}
U_t &= \{x \in U : t \in I_x\}, \\
\varphi_t(x) &= \varphi_x(t) \quad (x \in U_t)
\end{aligned}
$$
로 쓴다. $U_t$는 시각 $t$까지 해가 있는 점의 집합이고, 공집합일 수도 있다. 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이고 $\overline{S}$는 $\mathbb{R}^N$에서의 [[interior-and-closure|폐포]]이다. 다음이 성립한다.

1. (시각 $t$의 사상) $t$가 실수이면 $U_t$는 열린집합이고 $\varphi_t$는 $U_t$에서 $U_{-t}$로 가는 연속미분가능한 [[injective-surjective-bijective|전단사]]이며 그 역은 $\varphi_{-t}$이다. $0$과 $t$ 사이의 모든 $s$와 모든 $x \in U_t$에서 $s \in I_x$이고
   $$
   \begin{aligned}
   &\det\,[D\varphi_t(x)] \\
   &\quad = \exp\Bigl(\int_0^t \operatorname{div} f(\varphi_x(s))\,ds\Bigr)
   \end{aligned}
   $$
   이다. 특히 이 값은 양수이다.
2. (부피의 변화) $t$가 실수이고 $S \subseteq U_t$가 조르당 가측이며 $\overline{S} \subseteq U_t$이면, $\varphi_t(S)$도 조르당 가측이고
   $$
   \operatorname{vol}(\varphi_t(S)) = \int_S \det\,[D\varphi_t(x)]\,dx
   $$
   이다. $c$가 실수이고 $U$에서 $\operatorname{div} f = c$이면 $\operatorname{vol}(\varphi_t(S)) = \exp(ct)\operatorname{vol}(S)$이다. $U$에서 $\operatorname{div} f = 0$이면
   $$
   \operatorname{vol}(\varphi_t(S)) = \operatorname{vol}(S)
   $$
   이다.
3. (해밀턴 방정식) $H$가 $\mathbb{R}^{2n}$의 열린집합 $\mathcal{D}$에서 두 번 연속미분가능하고 $f = X_H$가 그 [[hamiltonian-system-in-phase-space|해밀턴 벡터장]]이라 하자. 모든 실수 $t$와 $x \in \mathcal{D}_t$에서 $\det\,[D\varphi_t(x)] = 1$이고, $S \subseteq \mathcal{D}_t$가 조르당 가측이고 $\overline{S} \subseteq \mathcal{D}_t$이면 $\operatorname{vol}(\varphi_t(S)) = \operatorname{vol}(S)$이다.
4. (마찰) $V$가 $\mathbb{R}^n$의 열린집합, $W : V \to \mathbb{R}$가 두 번 연속미분가능한 함수, $c$가 실수이고, $q \in V$, $p \in \mathbb{R}^n$인 $(q, p)$ 전체의 집합 $\mathcal{D}$에서
   $$
   q' = p, \quad p' = -\operatorname{grad} W(q) - cp
   $$
   라 하자. 모든 실수 $t$와 $x \in \mathcal{D}_t$에서 $\det\,[D\varphi_t(x)] = \exp(-nct)$이고, (3)과 같은 $S$에서 $\operatorname{vol}(\varphi_t(S)) = \exp(-nct)\operatorname{vol}(S)$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^N$ be open and $f : U \to \mathbb{R}^N$ continuously differentiable. For $x \in U$ let $\varphi_x : I_x \to \mathbb{R}^N$ be the maximal solution of $x' = f(x)$ starting at $x$. For real $t$ let $U_t = \{x \in U : t \in I_x\}$ (possibly empty) and $\varphi_t(x) = \varphi_x(t)$ for $x \in U_t$. (1) $U_t$ is open, and $\varphi_t$ is a continuously differentiable bijection from $U_t$ to $U_{-t}$ with inverse $\varphi_{-t}$. For $x \in U_t$, $I_x$ contains every $s$ between $0$ and $t$, and $\det[D\varphi_t(x)] = \exp\int_0^t \operatorname{div} f(\varphi_x(s))\,ds$; in particular it is positive. (2) If $S \subseteq U_t$ is Jordan measurable and $\overline{S} \subseteq U_t$, then $\varphi_t(S)$ is Jordan measurable and $\operatorname{vol}(\varphi_t(S)) = \int_S \det[D\varphi_t(x)]\,dx$. If $\operatorname{div} f = c$ on $U$, this is $\exp(ct)\operatorname{vol}(S)$; if $\operatorname{div} f = 0$, then $\operatorname{vol}(\varphi_t(S)) = \operatorname{vol}(S)$. (3) For $f = X_H$ with $H$ twice continuously differentiable on an open $\mathcal{D} \subseteq \mathbb{R}^{2n}$, $\det[D\varphi_t(x)] = 1$ for all $t$ and $x \in \mathcal{D}_t$, and $\operatorname{vol}(\varphi_t(S)) = \operatorname{vol}(S)$ for $S$ as in (2). (4) For $q' = p$, $p' = -\operatorname{grad} W(q) - cp$ with $q \in V \subseteq \mathbb{R}^n$, $\det[D\varphi_t(x)] = \exp(-nct)$ and $\operatorname{vol}(\varphi_t(S)) = \exp(-nct)\operatorname{vol}(S)$.
:::

## 직관

처음 상태를 정확히 알지 못하고 자리–운동량 공간의 작은 덩어리 $S$ 안에 있다는 것만 안다고 합시다. 시각이 흐르면 덩어리의 점들이 저마다 움직여 덩어리의 모양이 바뀝니다. 길게 늘어나거나 구부러질 수 있습니다. 해밀턴 방정식에서는 그래도 부피가 그대로입니다. 한 방향으로 늘어나면 다른 방향으로는 그만큼 줄어듭니다.

부피가 변하는 빠르기는 발산이 정합니다. 점마다의 부피 배율은 야코비 행렬식이고, 이 배율은 해를 따라 $\operatorname{div} f$의 비율로 늘거나 줍니다. 해밀턴 벡터장에서는 $q_i$ 방향으로 벌어지는 빠르기 $H_{p_iq_i}$와 $p_i$ 방향으로 오므라드는 빠르기가 짝마다 지워집니다. 마찰이 있으면 운동량이 줄어드는 만큼 부피가 일정한 비율로 줍니다.

해가 유한한 시각에 끝날 수도 있으므로 $\varphi_t$를 $U$ 전체에서 말할 수는 없습니다. 그래서 시각 $t$까지 해가 살아 있는 점의 집합 $U_t$를 따로 둡니다. $S$의 폐포가 $U_t$에 들기만 하면 됩니다.

## 증명

:::idea
$\varphi_t$의 야코비 행렬은 $t$의 함수로 선형 방정식 $\Phi' = [Df]\Phi$의 해이다. 리우빌 공식이 그 행렬식을 준다. 부피는 변수 바꾸기 정리로 구하고, 콤팩트가 아닌 $S$는 폐포에서 부피가 $0$인 집합을 뺀 것으로 다룬다.
:::

:::hint
$x \in U_t$이고 $y = \varphi_t(x)$일 때 $I_y$를 $I_x$로 적어 본다.
:::

:::proof
**(1)** $f$는 연속미분가능하므로 흐름의 항목의 가정을 만족한다. $x \in U_t$이면 흐름의 (4)의 (ii)에 의해 $x$를 중심으로 하는 어떤 열린 공이 $U_t$에 포함되므로 $U_t$는 열린집합이다. $y = \varphi_t(x)$라 하면 흐름의 (2)에 의해 $-t \in I_y$이고 $\varphi_y(-t) = x$이다. 곧 $\varphi_t(x) \in U_{-t}$이고 $\varphi_{-t}(\varphi_t(x)) = x$이다. $t$를 $-t$로 바꾸면 $y \in U_{-t}$마다 $\varphi_{-t}(y) \in U_t$이고 $\varphi_t(\varphi_{-t}(y)) = y$이다. 따라서 $\varphi_t$는 $U_t$에서 $U_{-t}$로 가는 전단사이고 역은 $\varphi_{-t}$이다.

$\mathbb{R} \times U$에서 $F(t, x) = f(x)$로 두면 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 가정이 성립한다. $t_0 = 0$으로 두면 그 항목의 $\varphi(t; x)$가 여기의 $\varphi_x(t)$이다. 그 항목의 (4)에 의해 $\varphi_t$는 $U_t$에서 연속미분가능하다. $x \in U_t$를 고정하고 $s \in I_x$에서 $\Phi(s) = [D\varphi_s(x)]$, $A(s) = [Df(\varphi_x(s))]$라 하자. 그 항목의 (3)에 의해 모든 $v \in \mathbb{R}^N$에서 $w(s) = \Phi(s)v$는 $w' = A(s)w$, $w(0) = v$의 해이다. $v$에 표준기저의 벡터를 넣으면 $\Phi$의 열마다 이 식이 성립하므로, $\Phi$는 $w' = A(s)w$의 행렬해이고 $\Phi(0) = I_N$이다. $I_x$는 구간이므로 $0$과 $t$ 사이의 모든 $s$를 품는다. $\operatorname{tr} A(s) = \operatorname{div} f(\varphi_x(s))$이므로 [[liouville-formula|리우빌 공식]]의 (3)에 의해
$$
\det \Phi(t) = \exp\Bigl(\int_0^t \operatorname{div} f(\varphi_x(s))\,ds\Bigr)
$$
이다. 지수함수의 값은 양수이다.

**(2)** $K = \overline{S}$라 하자. 조르당 가측 집합은 유계이므로 $K$는 유계인 닫힌집합이고 [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 콤팩트이며, [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 조르당 가측이다. $K \subseteq U_t$이고, (1)에 의해 $\varphi_t$는 $U_t$에서 연속미분가능한 단사이며 야코비 행렬식이 양수이므로 전미분이 모든 점에서 가역이다. [[change-of-variables-theorem|변수 바꾸기 정리]]의 (2)에 의해 $\varphi_t(K)$는 조르당 가측이고
$$
\operatorname{vol}(\varphi_t(K)) = \int_K \det\,[D\varphi_t(x)]\,dx
$$
이다. $Z = K - S$라 하면 $Z \subseteq \partial S$이고, $\partial S$는 부피가 $0$이며(조르당 가측 집합과 부피의 (5)) $\partial S \subseteq K$는 콤팩트이다. [[image-of-content-zero-under-c1-map|연속미분가능한 사상과 부피가 0 인 집합]]의 (1)에 의해 $\varphi_t(\partial S)$는 부피가 $0$이고, 그 부분집합 $\varphi_t(Z)$도 그렇다. $\varphi_t$가 단사이므로 $\varphi_t(S) = \varphi_t(K) - \varphi_t(Z)$이고, 조르당 가측 집합의 연산의 (6)에 의해 $\varphi_t(S)$는 조르당 가측이고 $\operatorname{vol}(\varphi_t(S)) = \operatorname{vol}(\varphi_t(K))$이다. $S = K - Z$이므로 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (6)의 (ii)에 의해 위 식의 오른쪽도 $S$ 위의 적분과 같다.

$\operatorname{div} f = c$이면 (1)에 의해 $\det\,[D\varphi_t(x)] = \exp(ct)$는 상수이고, 상수함수의 적분은 상수에 부피를 곱한 것이다(적분의 성질의 (2)). $c = 0$이면 마지막 식이다.

**(3)** 자리–운동량 공간의 해밀턴계의 (3)에 의해 $\operatorname{div} X_H = 0$이다. (1)과 (2)를 쓴다.

**(4)** 오른쪽의 벡터장은 연속미분가능하다. 처음 $n$개의 성분 $p_i$는 $q_i$에 의존하지 않고, 나머지 $n$개의 성분의 $p_i$에 대한 편도함수는 $-c$이므로 발산은 $-nc$이다. (1)과 (2)를 쓴다. $\square$
:::

## 예시와 반례

:::example[자유 입자]
$n = 1$이고 $H = \tfrac{1}{2}p^2$이면 $\varphi_t(q, p) = (q + tp, p)$입니다. $[0, 1] \times [0, 1]$은 네 꼭짓점이 $(0, 0)$, $(1, 0)$, $(1 + t, 1)$, $(t, 1)$인 평행사변형으로 갑니다. $t$가 커질수록 길게 기울어지지만 넓이는 늘 $1$입니다. 모양이 보존된다는 말이 아닙니다.
:::

:::example[유한한 시각에 끝나는 해]
$n = 1$이고 $\mathbb{R}^2$에서 $H = q^2p$라 합시다. 방정식 $q' = q^2$, $p' = -2qp$의 $(a, b)$에서 출발한 해는
$$
\begin{aligned}
q(t) &= \frac{a}{1 - at}, \\
p(t) &= b(1 - at)^2
\end{aligned}
$$
이고, $1 - at > 0$인 동안만 있습니다. 따라서 $U_t$는 $at < 1$인 $(a, b)$ 전체의 집합입니다. $t \ne 0$이면 이것은 평면 전체가 아닙니다. $\varphi_t$의 야코비 행렬은 아래삼각행렬이고 대각성분이 $(1 - at)^{-2}$과 $(1 - at)^2$이므로 행렬식은 $1$입니다.
:::

:::example[마찰이 있는 진동자]
$c$가 양수이고 $q' = p$, $p' = -q - cp$이면 넓이는 $\exp(-ct)$배가 되어 $0$으로 갑니다. 모든 해가 원점으로 다가가는 것과 어울립니다. $t < 0$이면 넓이가 커집니다.
:::

:::counterexample[발산이 어떤 점에서만 0 인 경우]
$N = 1$이고 $f(x) = x^2$이면 $x = 0$에서 $\operatorname{div} f = 0$입니다. $\varphi_t(x) = x/(1 - tx)$이고 도함수는 $(1 - tx)^{-2}$이므로 $x = 0$에서 $1$입니다. 그러나 $[0, a]$의 길이는 $a/(1 - ta)$가 되어 보존되지 않습니다($a > 0$, $t \ne 0$, $ta < 1$). (2)의 가정은 $U$ 전체에서 발산이 $0$이라는 것입니다.
:::

## 확인 질문

:::check[해밀턴 방정식의 해가 모두 한 점으로 모이는 일이 있을 수 있는가?]
작은 닫힌 공 $S$에서 출발한 해가 모두 시각 $t$까지 있고 그 시각에 반지름이 더 작은 공 안으로 들어간다고 합시다. 그러면 $\varphi_t(S)$의 부피가 $S$보다 작아야 하는데, (3)에 의해 두 부피는 같습니다. 그래서 그런 일은 없습니다. 점근 안정인 평형점이 없다는 것과 통하는 이야기입니다.
:::

:::check[φ_t(S) 의 부피를 말할 때 S 의 폐포가 U_t 에 든다는 가정은 어디에 쓰이는가?]
변수 바꾸기 정리를 콤팩트 집합 $\overline{S}$에 쓰는 데 필요합니다. 폐포가 $U_t$를 벗어나면 $\varphi_t(S)$가 유계가 아닐 수도 있고, 그러면 조르당 가측이 아닙니다. 위의 $H = q^2p$에서 $t = 1$이고 $S$가 $0 < q < 1$, $0 < p < 1$인 점의 집합이면 $q$의 새 값 $q/(1 - q)$는 얼마든지 커집니다.
:::
