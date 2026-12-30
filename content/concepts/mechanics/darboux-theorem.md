---
title: 다르부 정리
title_en: Darboux's Theorem
aliases: [심플렉틱 형식의 다르부 정리, 다르부 좌표, Darboux theorem, Darboux coordinates]
kind: theorem
field: mechanics
msc: ["53D05", "58A10"]
level: undergrad
summary: 짝수 차원의 열린집합 위의 매끄러운 닫힌 2-형식이 한 점에서 비퇴화이면, 그 점의 둘레에서 매끄러운 좌표를 잘 고를 때 표준 심플렉틱 형식과 같은 꼴이 된다. 두 형식을 직선으로 잇고 그 길을 따라가는 시각 의존 벡터장의 흐름으로 옮기는 모저의 방법으로 증명한다.
requires: [canonical-transformation, symplectic-matrix, skew-symmetric-normal-form, differential-form, exterior-derivative, closed-and-exact-forms, pullback-of-a-form, pullback-commutes-with-exterior-derivative, poincare-lemma-for-forms, differentiable-dependence-on-initial-values, maximal-solution, open-set-in-metric-space, open-ball, smooth-map-on-a-subset, diffeomorphism-of-open-sets, rules-for-k-times-continuously-differentiable-maps, star-shaped-open-set-in-rn, determinant, invertible-matrix, transpose, standard-inner-product, chain-rule-along-a-curve, total-derivative, injective-surjective-bijective, wedge-product, fundamental-theorem-of-calculus-first-form, parameter-integral-on-an-open-set, cosine-and-sine]
proof: full
sources:
  - ref: zubelevich-integral-invariants
    loc: "6절, Theorem 9, pp.10–11"
    checked: original
    note: "출처도 두 형식을 직선으로 잇고 푸앵카레 보조정리로 얻은 1-형식에서 벡터장을 정한다. 출처는 흐름을 따른 형식의 변화율을 카르탕 공식으로 계산한다. 여기서는 두 벡터를 변분방정식으로 옮기며 직접 계산한다."
  - ref: cannas-symplectic-geometry
    loc: "1.2절, 구면의 예, p.7; 1.4절 Moser's Trick, pp.10–12; 1.5절, Theorem 1.8, p.12; Theorem 1.9 와 그 뒤의 문단, p.13"
    checked: original
    note: "출처는 다양체 위에서 콤팩트 부분다양체의 둘레에 대한 상대 모저 정리를 거쳐 증명한다. 예시 '구면의 넓이'의 좌표는 출처 p.7 에, '한 점에서 퇴화하면'의 형식은 출처 p.13 에 있다. 출처는 2차원의 경우를 1-형식의 국소 꼴로 따로 증명하고, 예시 '평면에서는 적분 하나로 된다'는 적분으로 좌표를 적는다."
  - ref: brauner-analytical-mechanics
    loc: "6.2.1 소절, Example 6.5 의 뒤와 Example 6.6, pp.113–114"
    checked: original
    note: "출처는 다르부 정리를 증명 없이 적고, 구면에서 cos θ 와 경도의 상수배를 다르부 좌표로 든다. 예시 '구면의 넓이'와 같은 좌표이다. 출처는 구면 전체에서 정의된 다르부 좌표는 없다는 것도 적는다."
  - ref: dunajski-integrable-systems
    loc: "1.3절, p.18"
    checked: original
    note: "출처는 정리를 적고, 괄호가 1 인 함수의 짝을 하나씩 찾아 차원에 대한 귀납으로 좌표를 만드는 증명의 줄거리를 준다. 이 항목의 증명과 다른 길이다. 구면의 좌표 −cos θ, φ 는 예시 '구면의 넓이'의 좌표와 순서와 부호만 다르다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호·수치 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $O$는 $\mathbb{R}^{2n}$의 [[open-set-in-metric-space|열린집합]]이며 $a \in O$이다. 형식과 닫힌 형식, 당김은 [[differential-form|미분형식]], [[closed-and-exact-forms|닫힌 형식과 완전 형식]], [[pullback-of-a-form|형식의 당김]]의 것이고, 모든 자연수 $r$에서 $r$번 연속미분가능한 형식을 매끄러운 형식이라 한다. $\omega_0$은 [[symplectic-matrix|심플렉틱 행렬]]의 표준 심플렉틱 형식을 상수 형식으로 본 것이고, 열린 공 $B(0, r)$는 [[open-ball|열린 공]]의 것이다. [[smooth-map-on-a-subset|매끄러운 미분동형]]은 부분집합 위의 매끄러운 사상의 것이다.

$O$ 위의 $2$-형식 $\omega$와 $x \in O$에 대하여, 모든 $w \in \mathbb{R}^{2n}$에서 $\omega(x)(v, w) = 0$인 $v$가 $0$뿐일 때, 정확히 그때 $\omega$가 $x$에서 **비퇴화**라 한다. $O$의 모든 점에서 비퇴화인 매끄러운 닫힌 $2$-형식을 $O$ 위의 **심플렉틱 형식**이라 한다. 다음이 성립한다.

1. (**다르부 정리**) $\omega$가 $O$ 위의 매끄러운 닫힌 $2$-형식이고 $a$에서 비퇴화이면, $r > 0$과 매끄러운 미분동형 $\rho : B(0, r) \to \rho(B(0, r))$가 있어, $\rho(B(0, r))$는 $O$에 포함된 열린집합이고 $\rho(0) = a$이며
   $$
   \rho^*\omega = \omega_0
   $$
   이다.
2. (좌표로 쓰면) (1)의 가정에서, $a$를 품는 열린집합 $V \subseteq O$와 매끄러운 함수 $Q_1, \dots, Q_n, P_1, \dots, P_n : V \to \mathbb{R}$가 있어, 이 함수들을 차례로 성분으로 하는 사상은 $V$에서 열린집합으로의 매끄러운 미분동형이고 $V$에서
   $$
   \omega = \sum_{j=1}^{n} dQ_j \wedge dP_j
   $$
   이다. 이런 함수들을 $\omega$의 **다르부 좌표**라 한다.
3. (조건은 필요하다) $\omega$가 $O$ 위의 매끄러운 $2$-형식이고, $\mathbb{R}^{2n}$의 열린집합 $U$에서 $a$를 품는 열린집합 $V \subseteq O$로의 매끄러운 미분동형 $\rho$가 $\rho^*\omega = \omega_0$을 만족하면, $\omega|_V$는 $V$ 위의 심플렉틱 형식이다.
4. (다르부 좌표는 정준변환만큼 다르다) $\omega$가 $O$ 위의 $2$-형식이고, 열린집합 사이의 매끄러운 미분동형 $\rho : U \to V$와 $\tilde{\rho} : \tilde{U} \to \tilde{V}$가 $V, \tilde{V} \subseteq O$이고 $\rho^*\omega = \omega_0$, $\tilde{\rho}^*\omega = \omega_0$을 만족한다고 하자. 그러면 $x$에서의 값이 $\rho^{-1}(\tilde{\rho}(x))$인 함수는 $\tilde{\rho}^{-1}(V \cap \tilde{V})$에서 $\rho^{-1}(V \cap \tilde{V})$로의 매끄러운 [[canonical-transformation|정준변환]]이다.
:::

:::english
Let $n$ be a natural number, let $O$ be an open subset of $\mathbb{R}^{2n}$, and let $a \in O$. Forms, closed forms and pullbacks are as defined earlier, and a form that is $r$ times continuously differentiable for every natural number $r$ is called smooth. We regard the standard symplectic form $\omega_0$ as a constant form, $B(0, r)$ is the open ball, and smooth diffeomorphisms are as defined earlier.

For a 2-form $\omega$ on $O$ and $x \in O$, we say that $\omega$ is **nondegenerate** at $x$ if and only if $0$ is the only $v$ with $\omega(x)(v, w) = 0$ for all $w \in \mathbb{R}^{2n}$. A smooth closed 2-form that is nondegenerate at every point of $O$ is called a **symplectic form** on $O$. The following hold.

1. (**Darboux's theorem**) If $\omega$ is a smooth closed 2-form on $O$ that is nondegenerate at $a$, then there are $r > 0$ and a smooth diffeomorphism $\rho : B(0, r) \to \rho(B(0, r))$ such that $\rho(B(0, r))$ is an open set contained in $O$, $\rho(0) = a$ and
   $$
   \rho^*\omega = \omega_0.
   $$
2. (In coordinates) Under the assumptions of (1), there are an open set $V \subseteq O$ containing $a$ and smooth functions $Q_1, \dots, Q_n, P_1, \dots, P_n : V \to \mathbb{R}$ such that the map with these functions as its components, in this order, is a smooth diffeomorphism from $V$ to an open set and on $V$ we have
   $$
   \omega = \sum_{j=1}^{n} dQ_j \wedge dP_j.
   $$
   Such functions are called **Darboux coordinates** of $\omega$.
3. (The conditions are necessary) If $\omega$ is a smooth 2-form on $O$ and a smooth diffeomorphism $\rho$ from an open subset $U$ of $\mathbb{R}^{2n}$ to an open set $V \subseteq O$ containing $a$ satisfies $\rho^*\omega = \omega_0$, then $\omega|_V$ is a symplectic form on $V$.
4. (Darboux coordinates differ by canonical transformations) Let $\omega$ be a 2-form on $O$, and let the smooth diffeomorphisms of open sets $\rho : U \to V$ and $\tilde{\rho} : \tilde{U} \to \tilde{V}$ satisfy $V, \tilde{V} \subseteq O$, $\rho^*\omega = \omega_0$ and $\tilde{\rho}^*\omega = \omega_0$. Then the function with value $\rho^{-1}(\tilde{\rho}(x))$ at $x$ is a smooth canonical transformation from $\tilde{\rho}^{-1}(V \cap \tilde{V})$ to $\rho^{-1}(V \cap \tilde{V})$.
:::

## 직관

바닥에 깐 천이 군데군데 구겨져 있으면, 천을 조금씩 밀어 평평하게 만들 수 있습니다. 한 번에 펴는 대신 구겨진 모양에서 평평한 모양까지 이어지는 중간 모양을 정해 두고, 순간마다 어느 쪽으로 밀어야 다음 모양이 되는지를 정합니다. 증명이 바로 이렇게 합니다. $\omega_0$에서 $\omega$까지를 직선 $\omega_t$로 잇고, 순간마다의 미는 방향을 벡터장 $X$로 정해 시각 $0$부터 $1$까지 따라갑니다.

미는 방향은 형식이 닫혀 있다는 것과 비퇴화라는 것에서 나옵니다. 닫혀 있으면 $\omega - \omega_0$이 어떤 $1$-형식의 외미분이고, 비퇴화이면 그 $1$-형식에 맞는 벡터가 점마다 꼭 하나 있습니다.

이 정리가 말하는 것은 심플렉틱 형식에는 가까이에서 볼 수 있는 개성이 없다는 것입니다. 길이를 재는 구조는 다릅니다. 구면의 작은 조각은 평면에 길이를 지키며 펼 수 없고, 곡률이 그것을 막습니다. 짝지은 넓이를 재는 구조에는 그런 방해가 없습니다. 그래서 $\omega_0$으로 전개한 푸아송 괄호와 정준변환의 이론은 작은 열린집합에서는 모든 심플렉틱 형식에 그대로 통합니다.

이름이 비슷한 다르부 틀은 곡면 위의 곡선을 따라 움직이는 기저이고, 다르부 합은 적분을 어림하는 합입니다. 여기의 정리와는 다른 것입니다.

## 증명

:::idea
아핀 변환으로 $a = 0$이고 $\omega(0) = \omega_0$인 경우로 옮긴다. $\omega_t = \omega_0 + t(\omega - \omega_0)$이라 하고 $\omega - \omega_0 = d\mu$, $\mu(0) = 0$인 $\mu$를 잡아 $\omega_t(X, \cdot) = -\mu$인 $X$를 따라 흐르면 $\omega_t$를 당긴 형식이 $t$에 따라 변하지 않는다. $X$가 $0$에서 $0$이므로 $0$ 가까이의 해는 시각 $1$까지 있다.
:::

:::hint
$\mu$는 [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 $\operatorname{K}_0(\omega - \omega_0)$으로 잡는다. $0$에서의 값이 $0$이다.
:::

:::hint
$0$에서 출발한 해는 상수이고 모든 시각에서 있다. 초깃값을 조금 바꾸어도 $[0, 1]$에서는 해가 있다.
:::

:::hint
흐름의 미분으로 옮긴 두 벡터 $V(t)$, $W(t)$를 $\omega_t$에 넣은 값을 $t$로 미분하고, $d\omega_t = 0$과 $\omega_t(X, \cdot) = -\mu$를 미분한 식을 넣는다.
:::

:::proof
**(1)** 첫째, 옮기기. $\omega(a)$는 비퇴화인 $2$-교대형식이므로 [[skew-symmetric-normal-form|반대칭행렬의 표준꼴]]의 (5)에 의해 $j$번째 열이 $a_j$, $n + j$번째 열이 $b_j$인 가역행렬 $T$가 있어 모든 $v, w \in \mathbb{R}^{2n}$에서 $\omega(a)(Tv, Tw) = \omega_0(v, w)$이다. $L(x) = a + Tx$로 두고 $R > 0$을 $B(0, R)$의 $L$에 의한 상이 $O$에 포함되게 잡는다. $\sigma = L^*\omega$는 $B(0, R)$ 위의 매끄러운 닫힌 형식이고(형식의 당김의 (1), 닫힌 형식과 완전 형식의 (4)의 (i)) $\sigma(0) = \omega_0$이다.

둘째, 벡터장. $\tau = \sigma - \omega_0$은 $B(0, R)$ 위의 매끄러운 닫힌 $2$-형식이고 $\tau(0) = 0$이다. 열린 공은 중심에 대해 별 모양이므로 $\mu = \operatorname{K}_0\tau$로 두면 미분형식의 푸앵카레 보조정리의 (1)과 (3)에 의해 $\mu$는 매끄러운 $1$-형식이고
$$
d\mu = \tau, \qquad \mu(0) = 0
$$
이다. $x \in B(0, R)$에서 $\tau(x)(v, w) = \langle v, N(x)w \rangle$인 반대칭행렬을 $N(x)$, $\mu(x)(w) = \langle m(x), w \rangle$인 벡터를 $m(x)$라 하면 그 성분은 $\tau$와 $\mu$의 값에 기저벡터를 넣은 것이므로 매끄럽다. $N(0) = O$, $m(0) = 0$이다. 실수 $t$에 대하여
$$
\begin{aligned}
\omega_t &= \omega_0 + t\tau, \\
M(t, x) &= \mathbb{J} + tN(x)
\end{aligned}
$$
로 두면 $\omega_t(x)(v, w) = \langle v, M(t, x)w \rangle$이고 $\omega_1 = \sigma$이다. $\det M(t, x) \ne 0$이고 $\lVert x \rVert < R$인 $(t, x)$ 전체의 집합을 $\mathcal{G}_0$이라 하자. $\det M$은 연속이므로 $\mathcal{G}_0$은 $\mathbb{R}^{1+2n}$의 열린집합이고, $M(t, 0) = \mathbb{J}$이므로 모든 실수 $t$에서 $(t, 0) \in \mathcal{G}_0$이다. $\mathcal{G}_0$에서
$$
X(t, x) = M(t, x)^{-1}m(x)
$$
로 정하면 $X$는 매끄럽고([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (8)) $X(t, 0) = 0$이다. $M^T = -M$이므로 모든 $w$에서
$$
\begin{aligned}
&\omega_t(x)(X(t, x), w) \\
&\quad = \langle X, Mw \rangle = -\langle MX, w \rangle \\
&\quad = -\mu(x)(w) \qquad (1)
\end{aligned}
$$
이다.

셋째, 시각 $1$까지의 해. 방정식 $x' = X(t, x)$, $x(0) = \xi$의 최대 해를 $\varphi(t; \xi)$, 최대 구간을 $J_\xi$라 하자. $X(t, 0) = 0$이므로 $\varphi(t; 0) = 0$이고 $J_0 = \mathbb{R}$이다. $[0, 1] \subseteq J_0$이므로 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 (2)에 의해 $0 < r \le R$인 $r$이 있어 $\lVert \xi \rVert < r$이면 $[0, 1] \subseteq J_\xi$이다. 그 (5)에 의해 $\theta(\xi) = \varphi(1; \xi)$로 정한 $\theta : B(0, r) \to B(0, R)$는 매끄럽고 $\theta(0) = 0$이다.

넷째, 당긴 형식은 변하지 않는다. $\xi \in B(0, r)$와 $v, w \in \mathbb{R}^{2n}$을 고정하고 $t \in [0, 1]$에서 $x = \varphi(t; \xi)$, $V = D_\xi\varphi(t; \xi)v$, $W = D_\xi\varphi(t; \xi)w$라 하자. $X$를 $x$로 미분한 야코비 행렬을 $[DX]$로 쓰면 초깃값에 대한 미분가능성의 (3)에 의해 $V' = [DX]V$, $W' = [DX]W$이다. 벡터 $u$ 방향의 미분계수를 $\partial_u$로 쓰고, 형식에 넣는 벡터는 고정하고 형식의 계수만 미분한다고 약속하자. $\omega_t(x)(V, W)$를 $t$로 미분하면
$$
\begin{aligned}
&\tau(V, W) + (\partial_X\omega_t)(V, W) \\
&\; + \omega_t([DX]V, W) \\
&\; + \omega_t(V, [DX]W)
\end{aligned} \qquad (2)
$$
이다. 모든 형식의 값은 $x$에서의 것이고 $X$는 $X(t, x)$이다. $\omega_t$는 닫힌 형식이므로 [[exterior-derivative|외미분]]의 (2)의 (i)에 의해
$$
\begin{aligned}
&(\partial_X\omega_t)(V, W) \\
&\; = (\partial_V\omega_t)(X, W) \\
&\qquad - (\partial_W\omega_t)(X, V)
\end{aligned} \qquad (3)
$$
이다. 식 (1)을 $x$에 대하여 $V$ 방향으로 미분하고 $w = W$를 넣은 것과, $W$ 방향으로 미분하고 $w = V$를 넣은 것은
$$
\begin{aligned}
&(\partial_V\omega_t)(X, W) + \omega_t([DX]V, W) \\
&\quad = -(\partial_V\mu)(W), \\
&(\partial_W\omega_t)(X, V) + \omega_t([DX]W, V) \\
&\quad = -(\partial_W\mu)(V)
\end{aligned}
$$
이다. 식 (3)을 식 (2)에 넣고 $\omega_t(V, [DX]W) = -\omega_t([DX]W, V)$를 쓰면 식 (2)는
$$
\begin{aligned}
&\tau(V, W) - (\partial_V\mu)(W) + (\partial_W\mu)(V) \\
&\quad = \tau(V, W) - d\mu(V, W) = 0
\end{aligned}
$$
이다. 따라서 $\omega_t(x)(V, W)$는 $[0, 1]$에서 상수이고, $t = 0$에서는 $\omega_0(v, w)$, $t = 1$에서는 $\sigma(\theta(\xi))(D\theta(\xi)v, D\theta(\xi)w)$이다. 곧 $\theta^*\sigma = \omega_0$이다.

다섯째, 미분동형. $D\theta(\xi)v = 0$이면 모든 $w$에서 $\omega_0(v, w) = 0$이므로 $v = 0$이다. 곧 $D\theta(\xi)$는 가역이다. $\theta(\xi) = \theta(\eta)$이면 두 최대 해가 시각 $1$에서 같은 값을 가지므로 [[maximal-solution|최대 해]]의 (4)와 (1)에 의해 같은 곡선이고 $\xi = \eta$이다. [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (2)의 (i)을 모든 $k$에서 쓰면 $\theta$는 $B(0, r)$에서 열린집합 $\theta(B(0, r))$로의 매끄러운 미분동형이다. $L$은 가역 아핀 사상이므로 $\rho = L \circ \theta$도 열린집합인 그 상으로의 매끄러운 미분동형이고, $\rho(0) = a$이며
$$
\rho^*\omega = \theta^*(L^*\omega) = \theta^*\sigma = \omega_0
$$
이다(형식의 당김의 (4)의 (i)).

**(2)** (1)의 $\rho$에 대하여 $V = \rho(B(0, r))$라 하고 $\rho^{-1} : V \to B(0, r)$의 성분을 차례로 $Q_1, \dots, Q_n, P_1, \dots, P_n$이라 하자. $\rho \circ \rho^{-1}$은 $V$의 항등함수이므로 $V$에서 $\omega = (\rho^{-1})^*(\rho^*\omega) = (\rho^{-1})^*\omega_0$이고, $\omega_0 = \sum_{j=1}^{n} dq_j \wedge dp_j$의 당김은 형식의 당김의 (2)와 (3)의 (i)에 의해 $\sum_{j=1}^{n} dQ_j \wedge dP_j$이다.

**(3)** $V$에서 $\omega = (\rho^{-1})^*\omega_0$이다. $\omega_0$은 상수 형식이므로 닫힌 형식이고, [[pullback-commutes-with-exterior-derivative|당김과 외미분의 교환]]의 (3)의 (i)에 의해 $\omega|_V$도 그렇다. $y \in V$이고 모든 $w$에서 $\omega(y)(v, w) = 0$이면 $S = D(\rho^{-1})(y)$에 대하여 모든 $w$에서 $\omega_0(Sv, Sw) = 0$이다. $S$는 가역이므로 $Sw$는 $\mathbb{R}^{2n}$의 모든 벡터가 되고, $\omega_0$은 비퇴화이므로 $Sv = 0$, 곧 $v = 0$이다.

**(4)** 주어진 함수를 $\Psi$라 하면 $\Psi$는 매끄러운 미분동형의 제한과 합성이므로 두 열린집합 사이의 매끄러운 미분동형이다. $\rho \circ \Psi = \tilde{\rho}$이므로
$$
\begin{aligned}
\Psi^*\omega_0 &= \Psi^*(\rho^*\omega) \\
&= (\rho \circ \Psi)^*\omega \\
&= \tilde{\rho}^*\omega = \omega_0
\end{aligned}
$$
이다. 정준변환의 (1)에서 (나)이면 (가)이므로 $\Psi$는 정준변환이다.
:::

## 예시와 반례

:::example[평면에서는 적분 하나로 된다]
$n = 1$이고 $f$가 평면의 열린집합에서 매끄러우며 $f(a) \ne 0$이라 하고 $\omega = f\,dq \wedge dp$라 합시다. 평면의 $2$-형식은 늘 닫힌 형식입니다. $a = (a_1, a_2)$를 중심으로 하고 $f$가 $0$이 되지 않는 열린 공에서
$$
\begin{aligned}
Q(q, p) &= q, \\
P(q, p) &= \int_{a_2}^{p} f(q, s)\,ds
\end{aligned}
$$
로 두면 $P_p = f$이므로 $dQ \wedge dP = f\,dq \wedge dp$입니다. 이 사상은 단사이고 야코비 행렬식이 $f \ne 0$이므로 $Q$, $P$는 다르부 좌표입니다. $f$가 음수여도 됩니다.
:::

:::example[구면의 넓이]
단위구면에서 두 극과 이들을 잇는 경선 하나를 뺀 곳을, 극에서 잰 각 $0 < \theta < \pi$와 경도 $0 < \phi < 2\pi$로 나타내면 넓이는 $\omega = \sin\theta\,d\theta \wedge d\phi$라는 형식으로 잽니다. $Q = \phi$, $P = \cos\theta$로 두면
$$
\begin{aligned}
dQ \wedge dP &= d\phi \wedge (-\sin\theta\,d\theta) \\
&= \sin\theta\,d\theta \wedge d\phi
\end{aligned}
$$
입니다. $P$는 높이입니다. 경도와 높이를 가로와 세로로 하는 지도는 넓이를 지킵니다. 길이는 지키지 않습니다.
:::

:::counterexample[닫힌 형식이 아니면]
$n = 2$이고 원점의 둘레에서
$$
\begin{aligned}
\omega = {} &(1 + q_2)\,dq_1 \wedge dp_1 \\
&+ dq_2 \wedge dp_2
\end{aligned}
$$
라 합시다. 원점에서 $\omega_0$과 같으므로 비퇴화입니다. 그러나 $d\omega = dq_2 \wedge dq_1 \wedge dp_1 \ne 0$이므로 (3)에 의해 원점의 둘레에는 다르부 좌표가 없습니다. 한 점에서 표준꼴로 만드는 것은 선형대수만으로 되지만, 둘레에서 만드는 데에는 닫힌 형식이라는 조건이 필요합니다.
:::

:::counterexample[한 점에서 퇴화하면]
$n = 1$이고 $\omega = q\,dq \wedge dp$이면 닫힌 형식이지만 $q = 0$인 점에서 $0$입니다. (3)에 의해 이런 점의 둘레에는 다르부 좌표가 없습니다. $q \ne 0$인 점의 둘레에서는 $Q = \tfrac{1}{2}q^2$, $P = p$가 다르부 좌표입니다.
:::

## 확인 질문

:::check[비퇴화를 a 한 점에서만 가정했는데 왜 a 의 둘레에서도 비퇴화인가?]
$\omega(x)(v, w) = \langle v, A(x)w \rangle$로 쓰면 비퇴화라는 것은 $\det A(x) \ne 0$이라는 것과 같습니다. 행렬식은 $x$의 연속함수이므로 $a$에서 $0$이 아니면 $a$의 가까이에서도 $0$이 아닙니다. (3)을 (1)의 $\rho$에 써도 같은 결론이 나옵니다.
:::

:::check[증명의 셋째 단계에서 μ(0) = 0 이 아니었다면 무엇이 문제가 되는가?]
$X(t, 0)$이 $0$이 아닐 수 있으므로 $0$에서 출발한 해가 움직이고, 시각 $1$이 되기 전에 $X$가 정의된 집합을 벗어날 수 있습니다. $0$에서 출발한 해가 멈추어 있으면 가까운 해도 시각 $1$까지 가까이 머뭅니다. $\mu$에 상수 $1$-형식을 더해도 $d\mu = \tau$는 그대로이므로, $\mu(0) = 0$은 스스로 고른 조건입니다.
:::
