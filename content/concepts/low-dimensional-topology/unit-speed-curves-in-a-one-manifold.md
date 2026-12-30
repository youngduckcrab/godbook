---
title: 1차원 다양체 안의 단위 속력 곡선
title_en: "Unit-Speed Curves in a One-Dimensional Manifold"
aliases: ["단위 속력 국소 매개화", "단위 속력 곡선의 유일성", "단위 속력 최대 곡선", "maximal unit-speed curve"]
kind: theorem
field: low-dimensional-topology
msc: ["57R50", "53A04"]
level: undergrad
summary: "경계가 있는 1차원 다양체 안에 머무는 단위 속력 곡선은 한 시각의 위치와 속도로 정해지고, 서로 맞는 것끼리 이어 붙일 수 있다. 가장 넓은 구간에서 정의된 단위 속력 곡선의 상은 다양체의 연결 성분이고, 다양체가 콤팩트이면 그 곡선은 경계점에서만 멈춘다."
requires: [smooth-map-on-a-subset, manifold-with-boundary, interval, curves-and-mean-value-inequality, arc-length-parametrization-of-regular-curve, tangent-space-of-a-manifold, local-parametrization-of-a-manifold, derivative-of-a-map-between-manifolds, connected-component, connected-space, connected-subsets-of-reals, continuous-image-of-connected, heine-borel-in-rn, convergence-and-completeness-of-rn, chain-rule, intermediate-value-theorem, derivative-and-monotonicity]
proof: full
sources:
  - ref: allcock-shivkumar-differential-topology
    loc: "Theorem 2.3.6, p. 23"
    checked: original
    note: "출처는 콤팩트 연결 1차원 다양체의 분류를 모스 함수로 증명하는 줄거리만 적는다. 이 항목은 같은 분류를 단위 속력 곡선으로 증명하기 위한 준비이고, (4)–(7)의 증명은 이 사이트의 도구로 짠 것이다."
  - ref: petrunin-curves-and-surfaces
    loc: "2 Length, D Arc-length parametrization, Proposition 2.11, p.19–20, length-new.tex:216–273"
    checked: original
    note: "출처는 매끄러운 정칙 곡선을 호의 길이로 다시 매기면 매끄러운 단위 속력 곡선이 된다는 것을 역함수 정리로 증명한다. (2)는 이것을 국소 매개화에 쓴다. 출처는 이어서 호의 길이 매개화들이 부호와 더하는 상수만큼만 다르다고 적고(p.20), (3)이 그 꼴이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 경계가 있는 다양체, 경계 $\operatorname{bdry} M$, 접공간 $T_pM$, 안쪽 벡터와 바깥쪽 벡터는 [[manifold-with-boundary|경계가 있는 다양체]]의 것이다. [[interval|구간]]은 서로 다른 두 점을 가지며, 구간 위의 곡선의 미분계수 $\gamma'(t)$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것으로 구간의 끝점에서도 정한다. $A \subseteq \mathbb{R}$에서 정의된 함수가 매끄러운 미분동형이라는 것은 $te_1$에서의 값이 그 함수의 $t$에서의 값인 $\{te_1 : t \in A\} \subseteq \mathbb{R}^1$ 위의 함수가 그렇다는 뜻이다. $N$은 자연수이고 $M \subseteq \mathbb{R}^N$은 경계가 있는 $1$차원 다양체이다.

**$M$ 안의 단위 속력 곡선.** $J$가 구간이고 $\gamma : J \to \mathbb{R}^N$이 매끄러우며, 모든 $t \in J$에서 $\gamma(t) \in M$이고 $\lVert \gamma'(t) \rVert = 1$이면 $\gamma$를 $M$ 안의 단위 속력 곡선이라 하고 $\gamma : J \to M$으로 쓴다. 이것은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 단위 속력 곡선 가운데 매끄럽고 $M$ 안에 머무는 것이다.

**단위 속력 국소 매개화.** $M$ 안의 단위 속력 곡선 $\psi : I \to M$의 상 $\psi(I)$가 $M$에서 열린집합이고, $s$에서의 값이 $\psi(s)$인 함수 $I \to \psi(I)$가 매끄러운 미분동형이면 $\psi$를 $M$의 **단위 속력 국소 매개화**라 한다.

다음이 성립한다. (1), (3), (5), (6)에서 $\gamma : J \to M$은 $M$ 안의 단위 속력 곡선이다.

1. (속도, 옮기기와 뒤집기) 모든 $t \in J$에서 $\gamma'(t) \in T_{\gamma(t)}M$이고, $T_{\gamma(t)}M$의 단위벡터는 $\gamma'(t)$와 $-\gamma'(t)$뿐이다. $\varepsilon \in \{1, -1\}$이고 $c$가 실수이면 $K = \{t \in \mathbb{R} : \varepsilon t + c \in J\}$는 구간이고, $t$에서의 값이 $\gamma(\varepsilon t + c)$인 곡선 $K \to M$은 $M$ 안의 단위 속력 곡선이며 $t$에서의 미분계수는 $\varepsilon\gamma'(\varepsilon t + c)$이다.
2. (단위 속력 국소 매개화가 있다) $p \in M$이라 하자. $p \notin \operatorname{bdry} M$이면 $\psi(0) = p$인 $M$의 단위 속력 국소 매개화 $\psi : (-r, r) \to M$이 어떤 양수 $r$에 대하여 있다. $p \in \operatorname{bdry} M$이면 $\psi(0) = p$인 $M$의 단위 속력 국소 매개화 $\psi : [0, r) \to M$이 어떤 양수 $r$에 대하여 있다.
3. (비교) $\psi : I \to M$이 $M$의 단위 속력 국소 매개화이고 $\gamma(J) \subseteq \psi(I)$이면, $\varepsilon \in \{1, -1\}$과 실수 $c$가 있어 모든 $t \in J$에서 $\varepsilon t + c \in I$이고 $\gamma(t) = \psi(\varepsilon t + c)$이다.
4. (유일성과 이어 붙이기) $\gamma_1 : J_1 \to M$과 $\gamma_2 : J_2 \to M$이 $M$ 안의 단위 속력 곡선이고, $t_0 \in J_1 \cap J_2$에서 $\gamma_1(t_0) = \gamma_2(t_0)$이고 $\gamma_1'(t_0) = \gamma_2'(t_0)$이라 하자.
   - (i) 모든 $t \in J_1 \cap J_2$에서 $\gamma_1(t) = \gamma_2(t)$이고 $\gamma_1'(t) = \gamma_2'(t)$이다.
   - (ii) $J_1 \cup J_2$는 구간이고, $J_1$에서 $\gamma_1$과 같고 $J_2$에서 $\gamma_2$와 같은 함수 $J_1 \cup J_2 \to M$은 $M$ 안의 단위 속력 곡선이다.
5. (경계점은 끝에서만 만난다) $t \in J$이고 $\gamma(t) \in \operatorname{bdry} M$이면 $t$는 $J$의 가장 작은 원소이거나 가장 큰 원소이다. $t$가 가장 작은 원소이면 $\gamma'(t)$는 안쪽 벡터이고, 가장 큰 원소이면 $\gamma'(t)$는 바깥쪽 벡터이다.
6. (되돌아가지 않는다)
   - (i) $s, t \in J$, $s < t$이고 $\gamma(s) = \gamma(t)$이면 $\gamma'(s) = \gamma'(t)$이다. 또 $T = t - s$로 쓰면, $x \in J$이고 $x + T \in J$인 모든 $x$에서 $\gamma(x + T) = \gamma(x)$이다.
   - (ii) $\gamma(a) \in \operatorname{bdry} M$인 $a \in J$가 있으면 $\gamma$는 단사이다.
7. (최대 곡선) $q \in M$이고 $v \in T_qM$이 단위벡터라 하자. $0 \in J$이고 $\gamma(0) = q$, $\gamma'(0) = v$인 $M$ 안의 단위 속력 곡선 $\gamma : J \to M$을 $(q, v)$에서 출발하는 단위 속력 곡선이라 한다.
   - (i) $(q, v)$에서 출발하는 단위 속력 곡선 $\gamma : J \to M$으로서, $(q, v)$에서 출발하는 모든 단위 속력 곡선 $\delta : J' \to M$에 대하여 $J' \subseteq J$이고 $\delta = \gamma|_{J'}$인 것이 정확히 하나 있다. 이것을 $(q, v)$의 **단위 속력 최대 곡선**이라 한다.
   - (ii) $\gamma : J \to M$이 $(q, v)$의 단위 속력 최대 곡선이면 $\gamma(J)$는 $q$를 포함하는 $M$의 [[connected-component|연결 성분]]이다. 모든 $t \in J$에 대하여, $t$를 원소로 갖고 $J$에서 열린 구간 $K \subseteq J$가 있어 $\gamma|_K$는 $M$의 단위 속력 국소 매개화이다. $\gamma$가 단사이면 $\gamma$ 자신이 $M$의 단위 속력 국소 매개화이다.
   - (iii) $M$이 $\mathbb{R}^N$에서 닫힌집합이라 하자($M$이 콤팩트이면 그렇다). $(q, v)$의 단위 속력 최대 곡선 $\gamma : J \to M$에서, $J$가 위로 유계이면 $J$에 가장 큰 원소 $b$가 있고 $\gamma(b) \in \operatorname{bdry} M$이다. $J$가 아래로 유계이면 $J$에 가장 작은 원소 $a$가 있고 $\gamma(a) \in \operatorname{bdry} M$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a $1$-dimensional manifold with boundary. Intervals have at least two points, and derivatives of curves are also taken at endpoints. A function on $A \subseteq \mathbb{R}$ is called a smooth diffeomorphism if the corresponding function on $\{te_1 : t \in A\} \subseteq \mathbb{R}^1$ is one. A smooth curve $\gamma : J \to \mathbb{R}^N$ on an interval $J$ with $\gamma(t) \in M$ and $\lVert \gamma'(t) \rVert = 1$ for all $t \in J$ is called a unit-speed curve in $M$. A unit-speed curve $\psi : I \to M$ in $M$ is a **unit-speed local parametrization** of $M$ if $\psi(I)$ is open in $M$ and $I \to \psi(I)$, $s$ going to $\psi(s)$, is a smooth diffeomorphism. In (1), (3), (5), (6), $\gamma : J \to M$ is a unit-speed curve in $M$.

1. (Velocity, shifting and reversing) For all $t \in J$ we have $\gamma'(t) \in T_{\gamma(t)}M$, and the only unit vectors in $T_{\gamma(t)}M$ are $\gamma'(t)$ and $-\gamma'(t)$. If $\varepsilon \in \{1, -1\}$ and $c$ is real, then $K = \{t \in \mathbb{R} : \varepsilon t + c \in J\}$ is an interval and the curve $K \to M$ with value $\gamma(\varepsilon t + c)$ at $t$ is a unit-speed curve in $M$ with derivative $\varepsilon\gamma'(\varepsilon t + c)$ at $t$.
2. (Existence of unit-speed local parametrizations) Let $p \in M$. If $p \notin \operatorname{bdry} M$, there are $r > 0$ and a unit-speed local parametrization $\psi : (-r, r) \to M$ with $\psi(0) = p$. If $p \in \operatorname{bdry} M$, there are $r > 0$ and a unit-speed local parametrization $\psi : [0, r) \to M$ with $\psi(0) = p$.
3. (Comparison) If $\psi : I \to M$ is a unit-speed local parametrization and $\gamma(J) \subseteq \psi(I)$, there are $\varepsilon \in \{1, -1\}$ and a real $c$ with $\varepsilon t + c \in I$ and $\gamma(t) = \psi(\varepsilon t + c)$ for all $t \in J$.
4. (Uniqueness and gluing) Let $\gamma_1 : J_1 \to M$ and $\gamma_2 : J_2 \to M$ be unit-speed curves in $M$ with $\gamma_1(t_0) = \gamma_2(t_0)$ and $\gamma_1'(t_0) = \gamma_2'(t_0)$ for some $t_0 \in J_1 \cap J_2$. (i) Then $\gamma_1(t) = \gamma_2(t)$ and $\gamma_1'(t) = \gamma_2'(t)$ for all $t \in J_1 \cap J_2$. (ii) $J_1 \cup J_2$ is an interval, and the function $J_1 \cup J_2 \to M$ equal to $\gamma_1$ on $J_1$ and to $\gamma_2$ on $J_2$ is a unit-speed curve in $M$.
5. (Boundary points are met only at the ends) If $t \in J$ and $\gamma(t) \in \operatorname{bdry} M$, then $t$ is the least or the greatest element of $J$. In the first case $\gamma'(t)$ is inward, in the second it is outward.
6. (No turning back) (i) If $s, t \in J$, $s < t$ and $\gamma(s) = \gamma(t)$, then $\gamma'(s) = \gamma'(t)$, and with $T = t - s$ we have $\gamma(x + T) = \gamma(x)$ for all $x$ with $x \in J$ and $x + T \in J$. (ii) If $\gamma(a) \in \operatorname{bdry} M$ for some $a \in J$, then $\gamma$ is injective.
7. (Maximal curves) Let $q \in M$ and let $v \in T_qM$ be a unit vector. A unit-speed curve $\gamma : J \to M$ in $M$ with $0 \in J$, $\gamma(0) = q$ and $\gamma'(0) = v$ is said to start at $(q, v)$.
   - (i) There is exactly one unit-speed curve $\gamma : J \to M$ starting at $(q, v)$ such that every unit-speed curve $\delta : J' \to M$ starting at $(q, v)$ satisfies $J' \subseteq J$ and $\delta = \gamma|_{J'}$. It is called the **maximal unit-speed curve** of $(q, v)$.
   - (ii) If $\gamma : J \to M$ is the maximal unit-speed curve of $(q, v)$, then $\gamma(J)$ is the connected component of $M$ containing $q$. Every $t \in J$ lies in an interval $K \subseteq J$, open in $J$, such that $\gamma|_K$ is a unit-speed local parametrization of $M$. If $\gamma$ is injective, then $\gamma$ itself is a unit-speed local parametrization of $M$.
   - (iii) Let $M$ be closed in $\mathbb{R}^N$, as is the case when $M$ is compact, and let $\gamma : J \to M$ be the maximal unit-speed curve of $(q, v)$. If $J$ is bounded above, then $J$ has a greatest element $b$ and $\gamma(b) \in \operatorname{bdry} M$. If $J$ is bounded below, then $J$ has a least element $a$ and $\gamma(a) \in \operatorname{bdry} M$.
:::

## 직관

외길을 일정한 빠르기로 걷는다고 생각해 봅시다. 갈림길이 없으므로, 지금 어디에 있고 어느 쪽을 보고 있는지만 정해지면 앞으로와 지금까지의 위치가 모두 정해집니다. 이것이 (4)의 유일성입니다. 길에서 몸을 돌리려면 잠깐 멈추어야 하는데 빠르기가 늘 $1$이므로 돌아설 수도 없습니다. 그래서 전에 지난 곳을 다시 지난다면 같은 쪽을 보고 지납니다. 이것이 (6)입니다.

(7)은 걸을 수 있는 데까지 걸었을 때의 이야기입니다. 길이 닫힌집합이면 유한한 시간에 걸음이 끊기는 까닭은 하나, 길의 끝인 경계점에 닿았다는 것뿐입니다. 또 지나간 자리는 연결 성분 전체입니다. 지나간 자리와 만나는 작은 호가 있으면 그 호를 따라 더 걸을 수 있고, 이미 걸을 수 있는 데까지 걸었으므로 그 호는 지나간 자리에 들어 있어야 합니다.

$1$차원이라는 가정은 한 점의 접공간에 단위벡터가 둘뿐이라는 것으로 쓰입니다. 평면에서는 같은 위치와 속도로 출발해도 직선으로 갈 수도, 원을 그리며 갈 수도 있습니다.

## 증명

:::idea
국소 매개화를 호의 길이로 다시 매기면 단위 속력 국소 매개화가 된다. 그 안에서 단위 속력 곡선은 시각을 옮기거나 뒤집은 것뿐이다. 이 비교에서 유일성과 이어 붙이기가 나오고, 이어 붙이기로 최대 곡선을 만든다. 최대 곡선은 더 늘릴 수 없으므로 상과 만나는 모든 국소 매개화의 상을 품는다.
:::

:::hint
두 단위 속력 곡선이 같은 위치와 속도를 갖는 시각 전체의 집합은 두 정의역의 교집합에서 닫혀 있다. 열려 있기도 한지 (3)으로 확인해 보라.
:::

:::hint
$\gamma(s) = \gamma(t)$인데 $\gamma'(s) = -\gamma'(t)$라면 $x$에서의 값이 $\gamma(s + t - x)$인 곡선과 $\gamma$를 견주어 보라. 가운데 시각 $\frac{1}{2}(s + t)$에서 무엇이 어긋나는가?
:::

:::proof
구간 $J$ 위의 매끄러운 곡선 $\gamma$는 각 $t \in J$의 근방에서 열린구간 위의 매끄러운 곡선을 $J$로 제한한 것이므로, $J$에서 미분가능하고 $\gamma' : J \to \mathbb{R}^N$은 연속이다. 특히 $\gamma$는 연속이다. $u : J \to I$가 구간 사이의 미분가능한 함수이고 $\psi : I \to \mathbb{R}^N$이 미분가능한 곡선이면, 성분마다 [[chain-rule|연쇄 법칙]]의 (1)을 써서 $(\psi \circ u)'(t) = u'(t)\psi'(u(t))$를 얻는다.

**(1).** $p = \gamma(t)$라 하자. $t$가 $J$의 가장 큰 원소가 아니면 $[t, t + \eta) \subseteq J$인 $\eta > 0$이 있고, $x$에서의 값이 $\gamma(t + x)$인 곡선 $[0, \eta) \to M$은 $p$에서 출발하므로 $\gamma'(t)$는 출발 속도이다. $t$가 $J$의 가장 작은 원소가 아니면 같은 식으로 $x$에서의 값이 $\gamma(t - x)$인 곡선을 써서 $-\gamma'(t)$가 출발 속도이다. $J$는 두 점 이상을 가지므로 둘 가운데 하나는 성립하고, $\gamma'(t) \in T_pM$이다. $T_pM$은 $1$차원 부분공간이므로(경계가 있는 다양체의 (4)) 그 원소는 $\alpha\gamma'(t)$ 꼴이고, 노름이 $1$인 것은 $\alpha = \pm 1$일 때뿐이다. 나머지는 연쇄 법칙에서 나온다.

**(2).** 먼저 $1$차원 다양체 $L \subseteq \mathbb{R}^N$과 매끄러운 미분동형 $\hat\varphi : \{te_1 : -1 < t < 1\} \to L$을 다음과 같이 잡는다. $p \notin \operatorname{bdry} M$이면 $M - \operatorname{bdry} M$은 $M$에서 열린 $1$차원 다양체이므로([[manifold-with-boundary|경계가 있는 다양체]]의 (2)의 (i)), [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (6)의 국소 매개화를 $\hat\varphi$로, 그 상을 $L$로 둔다. $\hat\varphi(0_{\mathbb{R}^1}) = p$이고 $L$은 $M$에서 열린집합이며, 같은 항목의 (3)에 의해 $\hat\varphi$는 매끄러운 미분동형이다. $p \in \operatorname{bdry} M$이면 경계가 있는 다양체의 (3)의 늘린 매개화를 $\hat\varphi$로 둔다. 이때 $\hat\varphi(0_{\mathbb{R}^1}) = p$이고 $\{te_1 : 0 \le t < 1\}$의 상은 $L \cap M$이며 이것은 $M$에서 열린집합이다.

$t \in (-1, 1)$에서 $\varphi(t) = \hat\varphi(te_1)$로 두자. $\hat\varphi$의 미분은 동형사상이므로([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (4)) $\varphi'(t) \ne 0_{\mathbb{R}^N}$이고, $\varphi$는 모든 자연수 $k$에서 $k$번 연속미분가능한 정칙 곡선이다. $s$를 $\varphi$의 $0$에서 잰 호의 길이 함수라 하고 $J_0 = s((-1, 1))$, $h = s^{-1} : J_0 \to (-1, 1)$이라 하자. [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 (1)과 (2)에 의해 $J_0$은 $0$을 원소로 갖는 구간이고, $s$와 $h$는 모든 $k$에서 $k$번 연속미분가능하고 순증가이며, $\varphi \circ h$는 단위 속력 곡선이다. $(-1, 1)$에 가장 큰 원소와 가장 작은 원소가 없으므로 $J_0$에도 없고, 따라서 $J_0$은 $\mathbb{R}$의 열린집합이다. 부분집합 위의 매끄러운 사상의 (8)의 (i)에 의해 $s$와 $h$는 매끄럽고, $\beta = \varphi \circ h : J_0 \to L$은 매끄러운 미분동형이다. $\beta(0) = p$이다.

$p \notin \operatorname{bdry} M$이면 $(-r, r) \subseteq J_0$인 $r > 0$을 잡고 $\psi = \beta|_{(-r, r)}$로 둔다. $\beta$는 $J_0$에서 $L$로의 위상동형사상이므로 $\psi$의 상은 $L$에서, 따라서 $M$에서 열린집합이다. $p \in \operatorname{bdry} M$이면 $[0, r) \subseteq J_0$인 $r > 0$을 잡고 $\psi = \beta|_{[0, r)}$로 둔다. $h$는 순증가이고 $h(0) = 0$이므로 $\beta$는 $\{x \in J_0 : 0 \le x\}$를 $L \cap M$ 위로 보내고, $[0, r)$는 $\{x \in J_0 : 0 \le x\}$에서 열린집합이므로 $\psi$의 상은 $L \cap M$에서, 따라서 $M$에서 열린집합이다. 두 경우 모두 $\psi$는 매끄러운 미분동형의 제한이므로 $M$의 단위 속력 국소 매개화이다.

**(3).** $\psi^{-1} : \psi(I) \to I$가 매끄러우므로 $u = \psi^{-1} \circ \gamma : J \to I$는 매끄럽고 $\gamma = \psi \circ u$이다. $\gamma'(t) = u'(t)\psi'(u(t))$의 노름을 재면 모든 $t \in J$에서 $|u'(t)| = 1$이다. $u'$은 구간 $J$에서 연속이고 $0$이 되지 않으므로 [[intermediate-value-theorem|사잇값 정리]]의 (1)과 (3)에 의해 부호가 일정하다. 곧 $u'$은 값이 $\varepsilon \in \{1, -1\}$인 상수함수이다. $t$에서의 값이 $u(t) - \varepsilon t$인 함수의 도함수는 $0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $u(t) = \varepsilon t + c$인 실수 $c$가 있다.

**(4)의 (i).** $K = J_1 \cap J_2$가 한 점이면 가정뿐이다. 아니면 $K$는 구간이다. $\gamma_1(t) = \gamma_2(t)$이고 $\gamma_1'(t) = \gamma_2'(t)$인 $t \in K$ 전체의 집합을 $A$라 하자. $t_0 \in A$이고, 네 함수가 연속이므로 $A$는 $K$에서 닫혀 있다. $t_1 \in A$라 하고 (2)에 의해 $\psi(x_1) = \gamma_1(t_1)$인 $M$의 단위 속력 국소 매개화 $\psi : I \to M$과 $x_1 \in I$를 잡는다. $\psi(I)$가 $M$에서 열려 있고 $\gamma_1$, $\gamma_2$가 연속이므로, $\eta > 0$이 있어 $K_1 = K \cap (t_1 - \eta, t_1 + \eta)$의 $\gamma_1$과 $\gamma_2$에 의한 상은 모두 $\psi(I)$에 포함된다. $K_1$은 구간이므로 (3)에 의해 $K_1$에서 $\gamma_i(t) = \psi(\varepsilon_i t + c_i)$이다($i = 1, 2$). $\psi$가 단사이므로 $\varepsilon_1t_1 + c_1 = x_1 = \varepsilon_2t_1 + c_2$이고, $t_1$에서의 속도가 같으므로 $\varepsilon_1\psi'(x_1) = \varepsilon_2\psi'(x_1)$이다. 따라서 $\varepsilon_1 = \varepsilon_2$이고 $c_1 = c_2$이며 $K_1 \subseteq A$이다. 곧 $A$는 $K$에서 열려 있기도 하다. $K$는 연결공간이므로([[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)) [[connected-space|연결공간]]의 (1)에 의해 $A = K$이다.

**(4)의 (ii).** $K = J_1 \cup J_2$라 하자. 두 구간이 $t_0$을 공유하므로 $K$는 구간이고, (i)에 의해 함수 $\gamma : K \to M$이 정해진다. $t \in K$라 하고, $t$를 원소로 갖고 $K$에서 열린 어떤 집합 위에서 $\gamma$가 단위 속력 곡선임을 보인다.

$t \in J_1 \cap J_2$이면 $\gamma_1$과 $\gamma_2$는 $t$에서 값과 속도가 같다((i)). $\psi : I \to M$을 $\psi(x_0) = \gamma(t)$인 단위 속력 국소 매개화라 하면, (i)의 증명에서와 같이 $\eta > 0$이 있어 $i = 1, 2$에서 $J_i \cap (t - \eta, t + \eta)$의 $\gamma_i$에 의한 상은 $\psi(I)$에 포함되고, 그 위에서 $\gamma_i(x) = \psi(\varepsilon_i(x - t) + x_0)$이며, 속도를 견주면 $\varepsilon_1 = \varepsilon_2$이다. 이 값을 $\varepsilon$이라 하면 $K \cap (t - \eta, t + \eta)$의 모든 $x$에서 $\gamma(x) = \psi(\varepsilon(x - t) + x_0)$이고, 이것은 단위 속력 곡선이다.

$t \in J_1$이고 $t \notin J_2$라 하자. $t < t_0$이면 $J_2$는 구간이고 $t \notin J_2$이므로 $J_2$의 원소는 모두 $t$보다 크다. $x \in K$이고 $x < t_0$이면, $x \in J_1$이거나, $x \in J_2$이고 $t < x < t_0$이므로 역시 $x \in J_1$이다. 따라서 $\{x \in K : x < t_0\}$은 $t$를 원소로 갖고 $K$에서 열려 있으며 그 위에서 $\gamma = \gamma_1$이다. $t_0 < t$이면 부등호를 뒤집어 $\{x \in K : t_0 < x\}$에서 같은 결론을 얻는다. $t \in J_2$이고 $t \notin J_1$이면 두 곡선의 이름을 바꾼다. 매끄러움은 국소적으로 판정되므로(부분집합 위의 매끄러운 사상의 (7)) $\gamma$는 $M$ 안의 단위 속력 곡선이다.

**(5).** $p = \gamma(t) \in \operatorname{bdry} M$이라 하자. $\operatorname{bdry} M$은 $0$차원 다양체이므로 $T_p(\operatorname{bdry} M) = \{0_{\mathbb{R}^N}\}$이고([[tangent-space-of-a-manifold|다양체의 접공간]]의 (5)), 영벡터가 아닌 출발 속도는 안쪽 벡터이다. (1)의 증명에서 본 대로, $t$가 $J$의 가장 큰 원소가 아니면 $\gamma'(t)$가 출발 속도이므로 안쪽 벡터이고, 가장 작은 원소가 아니면 $-\gamma'(t)$가 출발 속도이므로 $\gamma'(t)$는 바깥쪽 벡터이다. 한 벡터가 안쪽이면서 바깥쪽일 수는 없으므로(경계가 있는 다양체의 (6)) $t$는 가장 큰 원소이거나 가장 작은 원소이고, $J$가 두 점 이상을 가지므로 둘 다일 수는 없다. 나머지 주장도 여기서 나온다.

**(6)의 (i).** (1)에 의해 $\gamma'(t) = \pm\gamma'(s)$이다. $\gamma'(t) = -\gamma'(s)$라 하자. $x$에서의 값이 $\gamma(s + t - x)$인 단위 속력 곡선 $\delta$는 $\delta(s) = \gamma(t) = \gamma(s)$이고 $\delta'(s) = -\gamma'(t) = \gamma'(s)$이다. (4)의 (i)에 의해 $[s, t]$의 모든 $x$에서 $\gamma'(x) = \delta'(x) = -\gamma'(s + t - x)$이다. $x = \frac{1}{2}(s + t)$를 넣으면 $\gamma'(x) = -\gamma'(x)$, 곧 $\gamma'(x) = 0_{\mathbb{R}^N}$이 되어 $\lVert \gamma'(x) \rVert = 1$에 어긋난다. 따라서 $\gamma'(t) = \gamma'(s)$이다. 이제 $x$에서의 값이 $\gamma(x + T)$인 단위 속력 곡선 $\delta_T$는 $\{x \in \mathbb{R} : x + T \in J\}$에서 정의되고 $\delta_T(s) = \gamma(s)$, $\delta_T'(s) = \gamma'(s)$이므로, (4)의 (i)에 의해 두 정의역의 교집합에서 $\gamma$와 같다.

**(6)의 (ii).** (5)에 의해 $a$는 $J$의 가장 작은 원소이거나 가장 큰 원소이다. 뒤의 경우에는 $t$에서의 값이 $\gamma(-t)$인 곡선을 생각하면 되므로 $a$가 가장 작은 원소라 하자. $\gamma$가 단사가 아니면 $\gamma(s) = \gamma(t)$, $s < t$인 $s, t \in J$가 있다. $T = t - s$라 하면 $a < a + T \le s + T = t$이므로 $a + T \in J$이고, (i)에 의해 $\gamma(a + T) = \gamma(a) \in \operatorname{bdry} M$이다. $a + T$는 가장 작은 원소가 아니므로 (5)에 의해 가장 큰 원소이고 $\gamma'(a + T)$는 바깥쪽 벡터이다. 한편 $\gamma'(a)$는 안쪽 벡터이고, (i)을 $a$와 $a + T$에 쓰면 $\gamma'(a + T) = \gamma'(a)$이다. 이것은 경계가 있는 다양체의 (6)에 어긋난다.

**(7)의 (i).** (2)의 $\psi : I \to M$을 $\psi(0) = q$로 잡으면 (1)에 의해 $v = \varepsilon\psi'(0)$인 $\varepsilon \in \{1, -1\}$이 있고, $t$에서의 값이 $\psi(\varepsilon t)$인 곡선은 $(q, v)$에서 출발한다. $(q, v)$에서 출발하는 단위 속력 곡선 전체의 집합을 $\mathcal{F}$라 하고 그 정의역들의 합집합을 $J$라 하자. $\mathcal{F}$의 곡선의 정의역은 모두 $0$을 원소로 갖는 구간이므로 $J$는 구간이고, (4)의 (i)에 의해 $\mathcal{F}$의 두 곡선은 정의역의 교집합에서 같으므로 $\mathcal{F}$의 모든 곡선의 연장인 함수 $\gamma : J \to M$이 정해진다.

$t \in J$라 하자. $t$가 $J$의 가장 작은 원소가 아니면 $t_- < t$인 $t_- \in J$를, 가장 작은 원소이면 $t_- = t$를 잡고, 같은 식으로 $t$가 가장 큰 원소가 아니면 $t < t_+$인 $t_+ \in J$를, 가장 큰 원소이면 $t_+ = t$를 잡는다. $t_-$, $t_+$를 각각 정의역에 갖는 $\mathcal{F}$의 두 곡선을 (4)의 (ii)로 $0$에서 이어 붙이면 $\mathcal{F}$의 곡선이고 그 정의역은 $t_-$, $t$, $t_+$를 모두 원소로 갖는다. 이 정의역은 $t$를 원소로 갖고 $J$에서 열린 어떤 집합을 포함하므로, 그 위에서 $\gamma$는 매끄럽고 속력이 $1$이다. 따라서 $\gamma \in \mathcal{F}$이고 $\gamma$는 요구한 성질을 갖는다. 그런 곡선이 둘이면 서로가 서로의 제한이므로 같다.

**(보조 사실).** $\gamma : J \to M$이 $(q, v)$의 단위 속력 최대 곡선이고 $\psi : I \to M$이 (2)에서 얻은 꼴의 단위 속력 국소 매개화, 곧 $I = (-r, r)$이거나, $I = [0, r)$이고 $\psi(0) \in \operatorname{bdry} M$이라 하자. $t_0 \in J$, $x_0 \in I$이고 $\gamma(t_0) = \psi(x_0)$이면, $\varepsilon \in \{1, -1\}$이 있어 $K = \{t \in \mathbb{R} : \varepsilon(t - t_0) + x_0 \in I\}$에 대하여 다음이 성립한다. $K \subseteq J$이고, 모든 $t \in K$에서 $\gamma(t) = \psi(\varepsilon(t - t_0) + x_0)$이며, $K$는 $t_0$을 원소로 갖고 $J$에서 열린 구간이다. 따라서 $\gamma(K) = \psi(I)$이고 $\gamma|_K$는 $M$의 단위 속력 국소 매개화이다.

증명한다. (1)에 의해 $\gamma'(t_0) = \varepsilon\psi'(x_0)$인 $\varepsilon \in \{1, -1\}$이 있다. $t$에서의 값이 $\psi(\varepsilon(t - t_0) + x_0)$인 단위 속력 곡선 $\delta : K \to M$은 $t_0$에서 $\gamma$와 값과 속도가 같으므로, (4)의 (ii)에 의해 둘을 이어 붙인 $J \cup K \to M$은 $(q, v)$에서 출발하는 단위 속력 곡선이다. $\gamma$가 최대이므로 $K \subseteq J$이고 $K$에서 $\gamma = \delta$이다. $I = (-r, r)$이면 $K$는 $\mathbb{R}$의 열린집합이다. $I = [0, r)$이면 $\varepsilon(t_1 - t_0) + x_0 = 0$인 $t_1$에 대하여 $K$는 $[t_1, t_1 + r)$이거나 $(t_1 - r, t_1]$이고, $\gamma(t_1) = \psi(0) \in \operatorname{bdry} M$이다. (5)에 의해 $t_1$은 $J$의 가장 작은 원소이거나 가장 큰 원소이고, $K$가 두 점 이상을 가지므로 앞의 꼴에서는 가장 작은 원소, 뒤의 꼴에서는 가장 큰 원소이다. 따라서 $K$는 $\{t \in J : t < t_1 + r\}$이거나 $\{t \in J : t_1 - r < t\}$이고 $J$에서 열려 있다.

**(7)의 (ii).** $t \in J$이면 (2)에 의해 $\psi(0) = \gamma(t)$인 $\psi$가 있으므로 둘째 문장은 보조 사실이다. $\gamma$가 단사라 하자. $C = \gamma(J)$는 위와 같은 $\gamma(K)$들의 합집합이므로 $M$에서 열려 있고, $J \to C$의 역함수는 $C$에서 열린 각 $\gamma(K)$에서 매끄러우므로 매끄럽다(부분집합 위의 매끄러운 사상의 (7)). 따라서 $\gamma$는 단위 속력 국소 매개화이다.

이제 $\gamma$가 단사라는 가정 없이 $C = \gamma(J)$가 연결 성분임을 보인다. $C$는 구간의 연속 상이므로 연결이다([[continuous-image-of-connected|연결공간의 연속 상]]의 (1)). $p \in M$이라 하고 (2)의 $\psi : I \to M$을 $\psi(0) = p$로 잡는다. $\psi(I)$가 $C$와 만나면 보조 사실에 의해 $\psi(I) \subseteq C$이다. 따라서 $p \in C$이면 $\psi(I) \subseteq C$이고, $p \notin C$이면 $\psi(I) \cap C = \emptyset$이다. 곧 $C$와 $M - C$는 모두 $M$에서 열린집합이다. $q$를 포함하는 $M$의 연결 성분을 $D$라 하자. $C$는 $q$를 원소로 갖는 연결집합이므로 $C \subseteq D$이고([[connected-component|연결 성분]]의 (1)), $C$는 연결공간 $D$에서 열려 있으면서 닫혀 있고 공집합이 아니므로 연결공간의 (1)에 의해 $C = D$이다.

**(7)의 (iii).** $M$이 콤팩트이면 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $M$은 $\mathbb{R}^N$에서 닫혀 있다. $J$가 위로 유계이고 $b = \sup J$라 하자. 먼저 $b \in J$임을 보인다. $b \notin J$라 하고 $x_1 \in J$를 하나 잡으면 $x_1 < b$이고 $[x_1, b) \subseteq J$이다. 자연수 $n$에 대하여 $t_n = b - (b - x_1)/n$으로 두면 $t_n \in J$이고, 평균값 부등식(곡선의 미분과 평균값 부등식의 (6))에 의해 모든 $s, t \in J$에서
$$
\lVert \gamma(s) - \gamma(t) \rVert \le |s - t|
$$
이므로 $(\gamma(t_n))$은 코시 수열이다. [[convergence-and-completeness-of-rn|ℝⁿ 의 성분별 수렴과 완비성]]의 (5)에 의해 이 수열은 $M$의 점 $q'$으로 수렴하고, 위 부등식에서 $s = t_n$으로 두고 극한을 잡으면 모든 $t \in J$에서 $\lVert \gamma(t) - q' \rVert \le b - t$이다.

(2)의 $\psi : I \to M$을 $\psi(0) = q'$으로 잡는다. $\psi(I)$는 $q'$을 품고 $M$에서 열려 있으므로 $[x_2, b) \subseteq J$이고 $\gamma([x_2, b)) \subseteq \psi(I)$인 $x_2 < b$가 있다. (3)에 의해 $\varepsilon \in \{1, -1\}$과 실수 $c$가 있어 $[x_2, b)$의 모든 $t$에서 $\gamma(t) = \psi(\varepsilon t + c)$이다. $\psi^{-1} : \psi(I) \to I$는 $q'$에서 연속이고 $\gamma(t_n)$은 $q'$으로 수렴하므로 $\varepsilon t_n + c$는 $\psi^{-1}(q') = 0$으로 수렴하고, 따라서 $\varepsilon b + c = 0$이다. $t$에서의 값이 $\psi(\varepsilon(t - b))$인 단위 속력 곡선의 정의역은 $b$를 원소로 갖고, 이 곡선은 $[x_2, b)$에서 $\gamma$와 같으므로 (4)의 (ii)로 이어 붙일 수 있다. $\gamma$가 최대이므로 $b \in J$가 되어 가정에 어긋난다.

따라서 $b \in J$이고 $b$는 $J$의 가장 큰 원소이다. $\gamma(b) \notin \operatorname{bdry} M$이면 (2)의 $\psi : (-r, r) \to M$을 $\psi(0) = \gamma(b)$로 잡고 보조 사실을 $t_0 = b$, $x_0 = 0$에 쓸 때 $(b - r, b + r) \subseteq J$가 되어 $b = \sup J$에 어긋난다. 따라서 $\gamma(b) \in \operatorname{bdry} M$이다.

$J$가 아래로 유계이면 $t$에서의 값이 $\gamma(-t)$인 곡선이 $(q, -v)$의 단위 속력 최대 곡선이고 그 정의역은 위로 유계이므로, 여기에 지금까지의 결과를 쓴다.
:::

## 예시와 반례

:::example[반지름이 2 인 원]
$M = \{x \in \mathbb{R}^2 : \lVert x \rVert = 2\}$에서 $q = (2, 0)$, $v = (0, 1)$이라 합시다. $t$에서의 값이 $(2\cos\frac{t}{2},\ 2\sin\frac{t}{2})$인 곡선은 $\mathbb{R}$ 전체에서 정의된 $M$ 안의 단위 속력 곡선이고 $(q, v)$에서 출발합니다. 정의역을 더 늘릴 수 없으므로 이것이 단위 속력 최대 곡선입니다. $\gamma(0) = \gamma(4\pi)$이고, (6)이 말하는 대로 모든 $x$에서 $\gamma(x + 4\pi) = \gamma(x)$입니다. 원은 콤팩트이고 경계가 없으므로, 정의역이 어느 쪽으로도 유계가 아닌 것은 (7)의 (iii)과 맞습니다.
:::

:::example[경계점에서 출발하기]
$M = \{te_1 : 0 \le t \le 3\} \subseteq \mathbb{R}^1$에서 $(0_{\mathbb{R}^1}, e_1)$의 단위 속력 최대 곡선은 $[0, 3]$에서 정의되고 $t$에서의 값이 $te_1$입니다. $(0_{\mathbb{R}^1}, -e_1)$의 것은 $[-3, 0]$에서 정의되고 $t$에서의 값이 $-te_1$입니다. $(e_1, e_1)$의 것은 $[-1, 2]$에서 정의됩니다. 어느 경우에도 두 끝에서 경계점을 만납니다.
:::

:::counterexample[닫힌집합이 아니면 경계점이 아닌 곳에서 끊길 수 있다]
$M = \{te_1 : 0 < t < 1\}$은 경계가 없는 $1$차원 다양체입니다. $(\frac{1}{2}e_1, e_1)$의 단위 속력 최대 곡선은 구간 $(-\frac{1}{2}, \frac{1}{2})$에서 정의됩니다. 정의역이 유계인데 가장 큰 원소가 없습니다. $M$이 $\mathbb{R}^1$에서 닫혀 있지 않으므로 (7)의 (iii)을 쓸 수 없는 경우입니다.
:::

:::counterexample[2차원에서는 위치와 속도로 정해지지 않는다]
$\mathbb{R}^2$에서 $t$에서의 값이 $(t, 0)$인 곡선과 $(\sin t, 1 - \cos t)$인 곡선은 모두 속력이 $1$이고, $t = 0$에서 위치는 원점, 속도는 $(1, 0)$입니다. 그런데 $t = \pi$에서의 값은 $(\pi, 0)$과 $(0, 2)$로 다릅니다. (4)의 (i)은 $1$차원 다양체에 대한 것입니다.
:::

## 확인 질문

:::check[$M$ 안의 단위 속력 곡선 $\gamma : \mathbb{R} \to M$의 상에 $\operatorname{bdry} M$의 점이 있을 수 있는가?]
없습니다. $\gamma(t) \in \operatorname{bdry} M$이면 (5)에 의해 $t$는 정의역의 가장 작은 원소이거나 가장 큰 원소여야 하는데 $\mathbb{R}$에는 그런 원소가 없습니다.
:::

:::check[$M$이 연결이고 $\gamma$와 $\delta$가 각각 $(q, v)$와 $(q', v')$의 단위 속력 최대 곡선이면 둘은 어떤 관계인가?]
시각을 옮기거나 뒤집은 것입니다. (7)의 (ii)에 의해 $\gamma$의 상은 $M$ 전체이므로 $\gamma(t_0) = q'$인 $t_0$이 있고, (1)에 의해 $v' = \varepsilon\gamma'(t_0)$인 $\varepsilon \in \{1, -1\}$이 있습니다. $t$에서의 값이 $\gamma(\varepsilon t + t_0)$인 곡선은 $(q', v')$에서 출발하고 더 늘릴 수 없으므로 $\delta$와 같습니다.
:::
