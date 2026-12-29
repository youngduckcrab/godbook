---
title: 연속 로그
title_en: Continuous Logarithm
aliases: [연속인 로그, 로그를 갖는 연속함수, 연속함수의 로그, continuous logarithm, continuous branch of the logarithm, inessential map]
kind: definition
field: algebraic-topology
msc: ["55M25", "54C15"]
level: undergrad
summary: 위상공간 X 에서 복소평면으로 가고 0 을 값으로 갖지 않는 연속함수 f 에 대하여, 지수함수와 합성하면 f 가 되는 연속함수 L 을 f 의 연속 로그라 한다. 연속 로그가 있는 것은 f/|f| 를 원의 피복 사상으로 들어올릴 수 있는 것과 같고, 연결공간에서는 2πi 의 정수배를 더하는 것만큼만 자유롭다. 가까운 두 함수와 콤팩트 거리공간 위에서 0 을 지나지 않고 이어지는 두 함수는 함께 연속 로그를 갖거나 함께 갖지 않으며, 원 위의 함수가 연속 로그를 갖는 것은 정확히 0 둘레의 감는 수가 0 일 때이다.
requires: [complex-plane-as-metric-space, subspace-topology, complex-field, modulus-of-complex-number, complex-exponential-function, continuous-map, continuous-path, circle-from-interval, winding-number, connected-space, contractible-space, simply-connected-space, locally-path-connected-space, continuity-of-complex-operations, subspace-and-continuity, addition-law-of-complex-exponential, unit-circle-parametrization, natural-logarithm, complex-exponential-is-onto, exponential-covering-of-circle, principal-logarithm, max-metric-and-product-topology, closed-interval-is-compact, product-of-compact-spaces, extreme-value-theorem-for-compact-spaces, continuous-on-compact-is-uniformly-continuous, archimedean-property, maps-into-a-product, lifting-criterion, compact-subsets-of-complex-plane, open-connected-sets-are-path-connected, properties-of-winding-number, universal-property-of-quotient-maps, continuous-image-of-compact]
sources:
  - ref: isabelle-hol-plane-topology
    loc: "inessential_eq_continuous_logarithm, Further_Topology.thy:3626–3648; continuous_logarithm_on_contractible, continuous_logarithm_on_simply_connected, continuous_logarithm_on_cball, Further_Topology.thy:3972–3996; Borsukian 의 정의, Further_Topology.thy:4291–4299; Borsukian_continuous_logarithm, Further_Topology.thy:4354–4359"
    checked: original
    note: "출처 inessential_eq_continuous_logarithm 은 0 을 뺀 복소평면으로 가는 함수 f 가 상수함수와 호모토픽인 것과 f x = exp(g x) 인 연속함수 g 가 있는 것이 같다는 진술이고, continuous_logarithm_on_contractible 과 continuous_logarithm_on_simply_connected 는 축약가능한 집합과 단일연결이고 국소 경로연결인 집합 위에서 그런 g 가 있다는 진술이다. 출처의 증명은 지수함수가 0 을 뺀 평면의 피복이라는 정리(covering_space_exp_punctured_plane)와 피복의 들어올림을 쓴다. 이 항목의 (6)의 (i)과 (ii)가 그 두 진술에 대응한다. (i)은 콤팩트 거리공간으로 좁혀 (4)와 (5)로 증명했고, (ii)는 원의 피복 사상 e 의 들어올림으로 증명했다. 출처는 모든 연속함수가 이렇게 되는 집합을 Borsukian 이라 부르고, 표준 이름이 없다고 적는다. 정의는 호모토피로 하고, 그것이 연속 로그가 있다는 말과 같다는 것은 Borsukian_continuous_logarithm 이 진술한다."
  - ref: lebl-guide-complex-analysis
    loc: "4.1절, Proposition 4.1.2 의 증명 (pp.94–95), Exercise 4.1.9 (p.96); 4.3절, Corollary 4.3.4 (p.100); 4.5절, Lemma 4.5.3 과 그 증명 (p.110)"
    checked: original
    note: "출처 Exercise 4.1.9 의 힌트(Use the principal branch)는 주 로그로 감는 수를 세는 것이다. 이 항목의 (4)도 주 로그를 쓴다. Proposition 4.1.2 와 Lemma 4.5.3 의 증명은 경로의 상을 p 를 품지 않는 원판 유한 개로 덮고 log(z − p) 의 가지를 끝점마다 맞춰 가며 고르는 것이다. Lemma 4.5.3 이 만드는 연속인 편각은 [0, 1] 위의 연속 로그의 허수부와 같은 것이고, 이 항목의 (6)에서 X = [0, 1] 인 경우와 이어진다. Corollary 4.3.4 는 단일연결 영역에서 0 이 되지 않는 정칙함수가 정칙인 로그를 갖는다는 진술이고, 이 항목의 (6)의 (ii)는 정칙 대신 연속만 가정한다."
  - ref: isabelle-hol-complex-analysis
    loc: "winding_number_as_continuous_log, Riemann_Mapping.thy:1413–1417; winding_number_homotopic_loops_null_eq, Riemann_Mapping.thy:1522–1524"
    checked: original
    note: "앞의 것은 상이 ζ 를 지나지 않는 경로 p 에 대하여 p(t) = ζ + exp(q(t)) 이고 q 의 끝값과 처음 값의 차가 2πi 곱하기 p 의 감는 수인 경로 q 가 있다는 진술이고, 뒤의 것은 감는 수가 0 인 것이 ζ 를 뺀 평면에서 상수인 닫힌 경로와 호모토픽인 것과 같다는 진술이다. 이 항목의 (7)의 (iii)은 원 위의 함수에 대해 감는 수가 0 인 것과 연속 로그가 있는 것이 같다고 말하며, 증명에서 [0, 1] 위의 로그의 두 끝값을 비교하는 것은 앞의 진술과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
복소수 전체 $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], $\exp$는 [[complex-exponential-function|복소 지수함수]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 연속 경로는 [[continuous-path]], 함수 $e : \mathbb{R} \to \mathbb{T}$와 $e_0 : [0, 1] \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]], 감는 수 $W(\gamma, a)$는 [[winding-number|감는 수]]의 것이다. 복소수값 함수의 곱, 역수, 정수 거듭제곱은 값마다 정한다. 아래에서 $X$는 위상공간이다.

**연속 로그.** $f : X \to \mathbb{C}$가 연속이고 $0$을 값으로 갖지 않는다고 하자. 연속함수 $L : X \to \mathbb{C}$가 모든 $x \in X$에서
$$
\exp(L(x)) = f(x)
$$
를 만족하면 $L$을 $f$의 **연속 로그**(continuous logarithm)라 한다. 그런 $L$이 있으면 $f$가 **연속 로그를 갖는다**고 한다. 부분집합 $A \subseteq X$에 대하여 $f$의 제한 $f|_A$가 연속 로그를 가지면 "$f$는 $A$ 위에서 연속 로그를 갖는다"고 한다. $f$가 $A$에서만 정해진 함수일 때도 같은 말을 쓴다.

아래 (1)–(4)에서 $f, g : X \to \mathbb{C}$는 연속이고 $0$을 값으로 갖지 않는다. 다음이 성립한다.

1. (들어올림) $x$에서의 값이 $f(x)/|f(x)|$인 함수 $u_f : X \to \mathbb{T}$는 연속이다.
   - (i) $L$이 $f$의 연속 로그이면 $\operatorname{Re} L(x) = \ln|f(x)|$이고, $x$에서의 값이 $\operatorname{Im} L(x)/(2\pi)$인 함수는 $e$를 통한 $u_f$의 들어올림이다.
   - (ii) $\tilde u$가 $e$를 통한 $u_f$의 들어올림이면 $x$에서의 값이 $\ln|f(x)| + 2\pi i\,\tilde u(x)$인 함수는 $f$의 연속 로그이다.

   따라서 $f$가 연속 로그를 갖는 것은 정확히 $e$를 통한 $u_f$의 들어올림이 있을 때이다.
2. (유일성) $L$이 $f$의 연속 로그이고 $k$가 정수이면 $L + 2\pi i k$도 $f$의 연속 로그이다. $X$가 [[connected-space|연결공간]]이고 $L_1$, $L_2$가 $f$의 연속 로그이면, 정수 $k$가 있어 모든 $x \in X$에서 $L_2(x) = L_1(x) + 2\pi i k$이다.
3. (연산) $f$와 $g$가 각각 연속 로그 $L$과 $M$을 가지면 다음이 성립한다.
   - (i) $L + M$은 $fg$의, $-L$은 $1/f$의, 정수 $n$에 대하여 $nL$은 $f^n$의 연속 로그이다.
   - (ii) $Z$가 위상공간이고 $h : Z \to X$가 연속이면 $L \circ h$는 $f \circ h$의 연속 로그이다. 특히 $f$는 $X$의 모든 부분집합 위에서 연속 로그를 갖는다.
   - (iii) $0$이 아닌 복소수를 값으로 갖는 상수함수는 상수함수인 연속 로그를 갖는다.
4. (가까운 함수) 모든 $x \in X$에서 $|f(x) - g(x)| < |g(x)|$이면 $f/g$는 연속 로그를 갖는다. 따라서 이때 $f$가 연속 로그를 갖는 것은 정확히 $g$가 연속 로그를 가질 때이다.
5. (이어지는 두 함수) $(X, d)$가 콤팩트 거리공간이고, 곱위상을 준 $X \times [0, 1]$에서 $F : X \times [0, 1] \to \mathbb{C}$가 연속이며 $0$을 값으로 갖지 않는다고 하자. $t \in [0, 1]$마다 $F_t(x) = F(x, t)$로 두면, $F_0$이 연속 로그를 갖는 것은 정확히 $F_1$이 연속 로그를 가질 때이다.
6. (모든 함수가 연속 로그를 갖는 공간) 다음 가운데 하나가 성립하면, $X$에서 $\mathbb{C}$로 가고 $0$을 값으로 갖지 않는 모든 연속함수는 연속 로그를 갖는다.
   - (i) $X$는 콤팩트 거리공간이고 [[contractible-space|축약가능]]하다.
   - (ii) $X$는 [[simply-connected-space|단일연결]]이고 [[locally-path-connected-space|국소 경로연결]]이다.

   특히 $X$가 닫힌구간 $[0, 1]$, 정사각형 $[0, 1] \times [0, 1]$, 닫힌 공 $C(a, r)$, 열린 공 $B(a, r)$($r > 0$), $\mathbb{C}$ 가운데 하나이면 그렇다.
7. (감는 수)
   - (i) $f : X \to \mathbb{C}$가 연속이고 $0$을 값으로 갖지 않으며 연속 로그를 갖는다고 하자. $\gamma$가 $\gamma(0) = \gamma(1)$인 $X$의 연속 경로이면 $W(f \circ \gamma, 0) = 0$이다.
   - (ii) $S \subseteq \mathbb{C}$이고 $a \in \mathbb{C} - S$이며, $z$에서의 값이 $z - a$인 함수가 $S$ 위에서 연속 로그를 가지면, $\gamma(0) = \gamma(1)$이고 상이 $S$에 포함되는 $\mathbb{C}$의 모든 연속 경로 $\gamma$에서 $W(\gamma, a) = 0$이다.
   - (iii) $f : \mathbb{T} \to \mathbb{C}$가 연속이고 $0$을 값으로 갖지 않을 때, $f$가 연속 로그를 갖는 것은 정확히 $W(f \circ e_0, 0) = 0$일 때이다.
:::

:::english
The set $\mathbb{C}$ of complex numbers carries the metric topology of the entry on the complex plane as a metric space, and its subsets carry the subspace topology. The convention of writing real numbers in place of complex numbers is as in the entry on the complex field, the modulus as in the entry on the modulus, and $\exp$ is the complex exponential function. Continuity is that of maps between topological spaces; paths are as in the entry on continuous paths, the functions $e : \mathbb{R} \to \mathbb{T}$ and $e_0 : [0, 1] \to \mathbb{T}$ as in the entry on the circle from an interval, and the winding number $W(\gamma, a)$ as in the entry on the winding number. Products, reciprocals and integer powers of complex-valued functions are taken value by value. Below, $X$ is a topological space.

**Continuous logarithm.** Let $f : X \to \mathbb{C}$ be continuous without the value $0$. If a continuous function $L : X \to \mathbb{C}$ satisfies
$$
\exp(L(x)) = f(x)
$$
for all $x \in X$, then $L$ is called a **continuous logarithm** of $f$. If such an $L$ exists, we say that $f$ **has a continuous logarithm**. For a subset $A \subseteq X$, if the restriction $f|_A$ has a continuous logarithm, we say that $f$ has a continuous logarithm on $A$. The same phrase is used when $f$ is defined only on $A$.

In (1)–(4) below, $f, g : X \to \mathbb{C}$ are continuous without the value $0$. The following hold.

1. (Lifts) The function $u_f : X \to \mathbb{T}$ whose value at $x$ is $f(x)/|f(x)|$ is continuous.
   - (i) If $L$ is a continuous logarithm of $f$, then $\operatorname{Re} L(x) = \ln|f(x)|$, and the function whose value at $x$ is $\operatorname{Im} L(x)/(2\pi)$ is a lift of $u_f$ through $e$.
   - (ii) If $\tilde u$ is a lift of $u_f$ through $e$, then the function whose value at $x$ is $\ln|f(x)| + 2\pi i\,\tilde u(x)$ is a continuous logarithm of $f$.

   Hence $f$ has a continuous logarithm if and only if $u_f$ has a lift through $e$.
2. (Uniqueness) If $L$ is a continuous logarithm of $f$ and $k$ is an integer, then $L + 2\pi i k$ is also a continuous logarithm of $f$. If $X$ is connected and $L_1$, $L_2$ are continuous logarithms of $f$, then there is an integer $k$ with $L_2(x) = L_1(x) + 2\pi i k$ for all $x \in X$.
3. (Operations) If $f$ and $g$ have continuous logarithms $L$ and $M$ respectively, the following hold.
   - (i) $L + M$ is a continuous logarithm of $fg$, $-L$ of $1/f$, and $nL$ of $f^n$ for every integer $n$.
   - (ii) If $Z$ is a topological space and $h : Z \to X$ is continuous, then $L \circ h$ is a continuous logarithm of $f \circ h$. In particular $f$ has a continuous logarithm on every subset of $X$.
   - (iii) A constant function with a nonzero complex value has a constant continuous logarithm.
4. (Nearby functions) If $|f(x) - g(x)| < |g(x)|$ for all $x \in X$, then $f/g$ has a continuous logarithm. Hence in this case $f$ has a continuous logarithm if and only if $g$ does.
5. (Two functions joined by a deformation) Let $(X, d)$ be a compact metric space, give $X \times [0, 1]$ the product topology, and let $F : X \times [0, 1] \to \mathbb{C}$ be continuous without the value $0$. Put $F_t(x) = F(x, t)$ for $t \in [0, 1]$. Then $F_0$ has a continuous logarithm if and only if $F_1$ does.
6. (Spaces on which all functions have continuous logarithms) If one of the following holds, then every continuous function from $X$ to $\mathbb{C}$ without the value $0$ has a continuous logarithm.
   - (i) $X$ is a compact metric space and is contractible.
   - (ii) $X$ is simply connected and locally path-connected.

   In particular this is so if $X$ is the closed interval $[0, 1]$, the square $[0, 1] \times [0, 1]$, a closed ball $C(a, r)$, an open ball $B(a, r)$ ($r > 0$), or $\mathbb{C}$.
7. (Winding numbers)
   - (i) Let $f : X \to \mathbb{C}$ be continuous without the value $0$, and suppose that it has a continuous logarithm. If $\gamma$ is a path in $X$ with $\gamma(0) = \gamma(1)$, then $W(f \circ \gamma, 0) = 0$.
   - (ii) Let $S \subseteq \mathbb{C}$ and $a \in \mathbb{C} - S$, and suppose that the function whose value at $z$ is $z - a$ has a continuous logarithm on $S$. Then $W(\gamma, a) = 0$ for every path $\gamma$ in $\mathbb{C}$ with $\gamma(0) = \gamma(1)$ whose image is contained in $S$.
   - (iii) Let $f : \mathbb{T} \to \mathbb{C}$ be continuous without the value $0$. Then $f$ has a continuous logarithm if and only if $W(f \circ e_0, 0) = 0$.
:::

## 직관

나선 계단이 있는 탑을 생각합시다. 탑을 위에서 내려다보면 계단 위의 사람은 기둥 둘레를 돌고, 옆에서 보면 층을 오르내립니다. $0$이 아닌 복소수 $f(x)$는 위에서 내려다본 자리이고, 로그는 거기에 층수까지 붙인 자리입니다. 한 자리 위에는 $2\pi i$씩 떨어진 층이 무한히 많이 있으므로 로그의 값은 하나로 정해지지 않습니다. 연속 로그를 갖는다는 것은, $x$가 $X$ 안을 어떻게 돌아다녀도 층수가 끊기지 않게 층을 고를 수 있다는 뜻입니다.

$X$가 원 $\mathbb{T}$이고 $f$가 기둥 둘레를 한 바퀴 돌면 출발점으로 돌아왔을 때 층이 하나 달라져 있으므로 연속 로그가 없습니다((7)의 (iii)). 증명의 바탕은 (4)입니다. $f(x)$가 $g(x)$에서 $|g(x)|$보다 덜 떨어져 있으면 몫 $f(x)/g(x)$는 $1$을 중심으로 한 반지름 $1$인 원판 안에 있어 기둥을 돌 수 없고, 거기서는 주 로그가 층을 정해 줍니다. (5)는 $F_0$에서 $F_1$까지를 이런 작은 걸음 유한 번으로 나누는 것입니다.

## 성질의 증명

:::idea
(1)은 $\exp(L)$의 절댓값과 방향을 나누어 읽는 것이고, (2)는 $2\pi i$의 정수배만 다른 두 연속함수의 차가 연결공간에서 상수라는 것입니다. (4)는 주 로그로, (5)는 고른 연속으로 $[0, 1]$을 잘게 나누어 (4)를 유한 번 쓰는 것으로 합니다. (6)의 (i)은 (5)에서, (ii)는 피복 사상의 들어올림에서 나옵니다. (7)의 (iii)에서는 $[0, 1]$ 위의 들어올림의 두 끝값이 같을 때 그것이 원 위의 함수로 내려온다는 것을 씁니다.
:::

:::hint
(4)에서 $f/g$의 값과 $1$ 사이의 거리는 얼마보다 작습니까?
:::

:::hint
(5)에서 $|F|$의 최솟값을 $m$이라 할 때, $F_s$와 $F_t$의 차가 늘 $m$보다 작으려면 $s$와 $t$가 얼마나 가까우면 됩니까?
:::

:::proof
아래에서 "연산 (3)"처럼 쓰는 번호는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 번호이다.

**(1).** 연산 (3), (4)에 의해 $u_f$는 $\mathbb{C}$로의 함수로서 연속이고, $|f(x)/|f(x)|| = 1$이므로 값이 $\mathbb{T}$에 든다. 따라서 [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)에 의해 $u_f : X \to \mathbb{T}$는 연속이다.

(i) $L$이 $f$의 연속 로그이고 $x \in X$라 하자. $a = \operatorname{Re} L(x)$, $b = \operatorname{Im} L(x)$로 두면 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]에 의해 $f(x) = \exp(a)\exp(ib)$이다. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (2)에 의해 $|\exp(ib)| = 1$이고 $\exp(a)$는 양수([[complex-exponential-function|복소 지수함수]]의 (2))이므로 $|f(x)| = \exp(a)$, 곧 $a = \ln|f(x)|$이고, $u_f(x) = \exp(ib) = e(b/(2\pi))$이다. $\operatorname{Im} L$은 연산 (1)에 의해 연속이므로 $\operatorname{Im} L/(2\pi)$는 $u_f$의 들어올림이다.

(ii) $L(x) = \ln|f(x)| + 2\pi i\,\tilde u(x)$로 두자. $|f|$는 값이 양수인 연속함수이고(연산 (3)) $\ln$은 연속이며([[natural-logarithm|자연로그]]의 (2)) $\tilde u$가 연속이므로 $L$의 실수부와 허수부는 연속이고, 연산 (1)에 의해 $L$은 연속이다. 또 $\exp(L(x)) = |f(x)|\,e(\tilde u(x)) = |f(x)|\,u_f(x) = f(x)$이다. 마지막 문장은 (i)과 (ii)에서 나온다.

**(2).** $\exp(L(x) + 2\pi i k) = \exp(L(x))$([[complex-exponential-is-onto|복소 지수함수의 상]]의 (3))이므로 첫 문장이 성립한다. $X$가 연결공간이고 $L_1$, $L_2$가 $f$의 연속 로그라 하자. 모든 $x$에서 $\exp(L_1(x)) = \exp(L_2(x))$이므로 같은 (3)에 의해 $L_2(x) - L_1(x) = 2\pi i\,h(x)$인 정수 $h(x)$가 있다. $h = \operatorname{Im}(L_2 - L_1)/(2\pi)$는 연속이고 값이 모두 정수이므로 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (3)의 (i)에 의해 상수이다. $X = \emptyset$이면 $L_1 = L_2$이고 $k = 0$이면 된다.

**(3).** (i) $L + M$, $-L$, $nL$은 연산 (3)에 의해 연속이고, [[addition-law-of-complex-exponential|덧셈 법칙]]에 의해 $\exp(L + M) = fg$, $\exp(-L) = 1/f$이다. $n \ge 0$이면 $n$에 대한 귀납으로 $\exp(nL) = f^n$이고, $n < 0$이면 $\exp(nL) = 1/\exp((-n)L) = f^n$이다. (ii) $L \circ h$는 연속이고 $\exp(L(h(z))) = f(h(z))$이다. $Z$가 $X$의 부분집합이고 $h$가 포함함수인 경우가 마지막 문장이다. (iii) $c \ne 0$이면 [[complex-exponential-is-onto|복소 지수함수의 상]]의 (1)에 의해 $\exp(w) = c$인 복소수 $w$가 있고, 값이 $w$인 상수함수가 연속 로그이다.

**(4).** $q = f/g$는 연산 (4)에 의해 연속이고, 모든 $x$에서 $|q(x) - 1| = |f(x) - g(x)|/|g(x)| < 1$이다. 곧 $q(x) \in B(1, 1)$이다. [[principal-logarithm|주 로그]]의 (7)에 의해 $B(1, 1) \subseteq \Omega$이므로 $\operatorname{Log} \circ q$가 정해지고, 그 항목의 (2)와 (3)에 의해 이것은 연속이며 $\exp(\operatorname{Log} q(x)) = q(x)$이다. 따라서 $q$는 연속 로그를 갖는다. $f = qg$이고 $g = q^{-1}f$이므로 나머지는 (3)의 (i)이다.

**(5).** $X = \emptyset$이면 $F_0 = F_1$이다. $X \ne \emptyset$이라 하자. [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 $X \times [0, 1]$의 곱위상은 최대 거리의 거리위상이고, [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)과 [[product-of-compact-spaces|두 콤팩트 공간의 곱]]의 (2)에 의해 이 거리공간은 콤팩트이다. $|F|$는 연속이고 값이 양수이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소]]의 (2)에 의해 최솟값 $m > 0$을 갖는다. [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상의 고른 연속]]의 (1)에 의해 $F$는 고르게 연속이므로, 실수 $\delta > 0$이 있어 $x \in X$이고 $s, t \in [0, 1]$이며 $|s - t| < \delta$이면 $|F(x, s) - F(x, t)| < m$이다. [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $1/n < \delta$인 자연수 $n$이 있다.

$1 \le j \le n$인 정수 $j$마다 모든 $x \in X$에서
$$
\begin{aligned}
&|F_{j/n}(x) - F_{(j-1)/n}(x)| \\
&\quad < m \le |F_{(j-1)/n}(x)|
\end{aligned}
$$
이다. 단면 $F_t$는 [[maps-into-a-product|곱으로 가는 함수]]의 (4)의 (iv)에 의해 연속이므로, (4)에 의해 $F_{j/n}$이 연속 로그를 갖는 것은 정확히 $F_{(j-1)/n}$이 연속 로그를 가질 때이다. $j$에 대한 귀납으로, $0 \le j \le n$인 모든 $j$에서 $F_{j/n}$이 연속 로그를 갖는 것은 정확히 $F_0$이 연속 로그를 가질 때이다. $j = n$이 결론이다.

**(6).** $f : X \to \mathbb{C}$가 연속이고 $0$을 값으로 갖지 않는다고 하자.

(i) 축약가능의 정의에 의해 $X \ne \emptyset$이고 $X$의 항등함수는 어떤 점 $p$로의 상수함수와 호모토픽이다. 그 호모토피를 $H : X \times [0, 1] \to X$라 하고 $F = f \circ H$로 두면, $F$는 연속이고 $0$을 값으로 갖지 않으며 $F_0 = f$이고 $F_1$은 값이 $f(p)$인 상수함수이다. $F_1$은 (3)의 (iii)에 의해 연속 로그를 가지므로 (5)에 의해 $f$도 갖는다.

(ii) $X = \emptyset$이면 빈 함수가 $f$의 연속 로그이다. $X \ne \emptyset$이면 점 $z_0 \in X$를 잡고 $e(y_0) = u_f(z_0)$인 실수 $y_0$을 잡는다([[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (iv)). [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (iii)과 [[lifting-criterion|들어올림 판정법]]의 (4)에 의해 $e$를 통한 $u_f$의 들어올림이 있고, (1)에 의해 $f$는 연속 로그를 갖는다.

예를 보자. $[0, 1]$과 $C(a, r)$은 콤팩트이고([[closed-interval-is-compact|닫힌구간의 콤팩트성]], [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)) [[contractible-space|축약가능]]하다(그 항목의 (6)의 (ii), (iii)). $[0, 1] \times [0, 1]$은 위에서 본 대로 콤팩트이고, $\mathbb{C} = \mathbb{R} \times \mathbb{R}$의 부분집합으로서 두 점을 잇는 선분을 모두 품으므로 같은 (6)의 (ii)에 의해 축약가능하다. 이 셋에는 (i)을 쓴다. $\mathbb{C}$와 $B(a, r)$은 [[simply-connected-space|단일연결]]이고(그 항목의 (4)의 (iii)), $\mathbb{C}$가 국소 경로연결이므로([[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (3)) 그 열린집합 $B(a, r)$도 [[locally-path-connected-space|국소 경로연결]]이다(그 항목의 (3)). 이 둘에는 (ii)를 쓴다.

**(7).** (i) $L$이 $f$의 연속 로그라 하자. $L \circ \gamma : [0, 1] \to \mathbb{C}$는 연속이고 모든 $t$에서 $\exp(L(\gamma(t))) = f(\gamma(t)) - 0$이다. [[winding-number|감는 수]]의 (3)에 의해
$$
\begin{aligned}
&2\pi i\,W(f \circ \gamma, 0) \\
&\ = L(\gamma(1)) - L(\gamma(0)) \\
&\ = 0
\end{aligned}
$$
이다.

(ii) (i)을 $X = S$와 $f(z) = z - a$에 쓰면 $W(\gamma - a, 0) = 0$이고, [[properties-of-winding-number|감는 수의 성질]]의 (1)에 의해 $W(\gamma, a) = W(\gamma - a, 0)$이다.

(iii) 연속 로그가 있으면 (i)을 $\gamma = e_0$에 써서 감는 수가 $0$이다($e_0(0) = e_0(1)$). 거꾸로 $W(f \circ e_0, 0) = 0$이라 하자. 감는 수의 정의에 의해 $u_f \circ e_0$의 $e$를 통한 들어올림 $\tilde u : [0, 1] \to \mathbb{R}$가 있고 $\tilde u(1) - \tilde u(0) = W(f \circ e_0, 0) = 0$이다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (2)와 (3)에 의해 $e_0$은 몫사상이고, $e_0(s) = e_0(t)$이면 $s = t$이거나 $s, t \in \{0, 1\}$이다. 어느 경우에나 $\tilde u(s) = \tilde u(t)$이므로, [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (2)에 의해 $v \circ e_0 = \tilde u$인 연속함수 $v : \mathbb{T} \to \mathbb{R}$가 있다. $e \circ v \circ e_0 = e \circ \tilde u = u_f \circ e_0$이고 $e_0$은 전사이므로 $e \circ v = u_f$이다. 곧 $v$는 $u_f$의 들어올림이고, (1)에 의해 $f$는 연속 로그를 갖는다.
:::

## 예시와 반례

:::example[원 위의 세 함수]
원 $\mathbb{T}$에서 $f_1(z) = z$, $f_2(z) = z - 2$, $f_3(z) = (2z - 1)/(z + 3)$이라 합시다. 셋 다 $\mathbb{T}$에서 $0$을 값으로 갖지 않습니다. $W(f_1 \circ e_0, 0) = W(e_0, 0) = 1$이므로 $f_1$은 연속 로그가 없습니다. $f_2$는 모든 $z \in \mathbb{T}$에서 $|(z - 2) - (-2)| = 1 < 2$이므로 (4)와 (3)의 (iii)에 의해 연속 로그를 갖습니다. $f_3$은 분모만 보면 같은 까닭으로 연속 로그가 있지만, 분자는 $|(2z - 1) - 2z| = 1 < |2z|$이므로 $2z$와 함께 갖거나 함께 갖지 않고, $2z$는 $f_1$처럼 갖지 않습니다. 따라서 $f_3$은 연속 로그가 없습니다. 만일 있다면 (3)에 의해 분자 $f_3(z)(z + 3)$에도 있어야 하기 때문입니다.
:::

:::counterexample[원 위의 상수함수 $1$과 $z$]
$X = \mathbb{T}$에서 $g(z) = 1$, $f(z) = z$라 합시다. $g$는 상수함수인 연속 로그 $0$을 갖고, $f$는 (7)의 (iii)에 의해 연속 로그가 없습니다. (4)의 가정은 $z = -1$에서 $|f - g| = 2 > 1 = |g|$이므로 깨집니다. 두 함수를 $F(z, t) = (1 - t) + tz$로 이으면 $F_0 = g$, $F_1 = f$이고 $F$는 연속이지만 $F(-1, \tfrac{1}{2}) = 0$이므로 (5)의 가정도 깨집니다. $0$을 지나는 순간에 도는 횟수가 바뀔 수 있기 때문입니다. 한편 (4)의 부등식은 충분한 조건일 뿐입니다. $g(z) = z$, $f(z) = -z$이면 $|f - g| = 2|g|$이지만 두 함수는 함께 연속 로그가 없습니다.
:::

## 확인 질문

:::check[$X = \{0, 1\}$에 이산위상을 줄 때 $f(0) = 1$, $f(1) = -1$의 연속 로그 둘은 늘 상수만큼 다른가?]
그렇지 않습니다. $L_1(0) = 0$, $L_1(1) = \pi i$와 $L_2(0) = 2\pi i$, $L_2(1) = \pi i$는 둘 다 $f$의 연속 로그인데, 차는 $0$에서 $2\pi i$이고 $1$에서 $0$입니다. $X$가 연결공간이 아니므로 (2)의 둘째 문장의 가정이 깨집니다.
:::

:::check[$z$에서의 값이 $z$인 함수는 원의 위쪽 반 $\{z \in \mathbb{T} : 0 \le \operatorname{Im} z\}$ 위에서 연속 로그를 갖는가?]
갖습니다. 이 집합은 $e_0([0, \tfrac{1}{2}])$이고 $e_0$을 $[0, \tfrac{1}{2}]$로 제한한 함수는 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 단사이므로 [[continuous-image-of-compact|위상동형 판정]]의 (3)에 의해 그 역함수 $h$가 연속입니다. $L(z) = 2\pi i\,h(z)$로 두면 $\exp(L(z)) = e(h(z)) = z$입니다. 원 전체에서는 (7)의 (iii)에 의해 연속 로그가 없으므로, 부분집합 위에 연속 로그가 있다고 해서 전체에 있는 것은 아닙니다.
:::
