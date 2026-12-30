---
title: 보르수크–울람 정리
title_en: "Borsuk–Ulam Theorem"
aliases: ["일반 차원의 보르수크–울람 정리", "Borsuk–Ulam theorem", "Borsuk-Ulam theorem"]
kind: theorem
field: low-dimensional-topology
msc: ["55M20", "57R35"]
level: undergrad
summary: "k차원 구면에서 k차원 유클리드 공간으로 가는 연속함수는 어떤 점과 그 대척점에서 같은 값을 갖는다. 같은 말로, 그런 연속인 홀함수는 0 을 값으로 갖는다. 따라서 차원이 높은 유클리드 공간의 열린집합에서 차원이 낮은 유클리드 공간으로 가는 단사인 연속함수는 없다."
requires: [unit-sphere-in-rn, odd-maps-have-odd-winding-number, continuous-map, homeomorphism, euclidean-metric-on-rn, heine-borel-in-rn, smooth-approximation-on-compact-sets, mod-2-winding-number, mod-2-degree, rn-identifications-and-concatenation, intermediate-value-theorem, continuity-of-maps-into-rn]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§12.7, Proposition 12.10 and Corollary 12.11, p. 223–225"
    checked: original
    note: "Corollary 12.11 이 (2)이고, 출처는 대척점에서의 값의 차를 노름으로 나누어 차원이 하나 낮은 구면으로의 홀함수가 없다는 Proposition 12.10 에서 이끌어 낸다. (3)에서 l = k − 1 인 경우가 Proposition 12.10 이다. 출처는 이 명제를 n = 1 이면 연결성으로, n = 2 이면 기본군으로, n > 2 이면 코보디즘 환으로 증명하고, 이 항목은 홀함수의 법 2 감음수가 1 이라는 것에서 (1)을 먼저 얻는다."
  - ref: carbery-brouwer-borsuk-ulam
    loc: "§2, p. 2–8"
    checked: original
    note: "출처는 (2)를 진술하고, 매끄러운 함수의 경우로 돌린 다음 값의 차를 노름으로 나누어 홀함수의 문제로 바꾸고 n = 2 와 n = 3 은 스토크스 정리로, n ≥ 4 는 차원 줄이기로 증명한다. 이 항목도 홀함수로 바꾸고 매끄러운 경우로 돌리지만, 순서가 반대이고 근사를 부분수열 대신 최솟값보다 작은 오차로 한 번만 한다. 매끄러운 경우의 증명은 다르다. 예시 'k = 1 일 때'처럼 출처도 n = 1 이면 사잇값 정리에서 바로 나온다고 적는다(p. 2)."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{S}^k$는 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이고, 구면에서 정의된 홀함수는 [[odd-maps-have-odd-winding-number|구면 위의 홀함수의 법 2 감음수]]의 것, 곧 모든 $x$에서 $f(-x) = -f(x)$인 함수이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 위상동형은 [[homeomorphism|위상동형사상]]의 것이고, $\mathbb{R}^k$와 그 부분집합에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상과 부분공간위상을 준다. $k$는 자연수이다. 다음이 성립한다.

1. (홀함수의 영점) $f : \mathbb{S}^k \to \mathbb{R}^k$가 연속인 홀함수이면 $f(x) = 0_{\mathbb{R}^k}$인 $x \in \mathbb{S}^k$가 있다.
2. (**보르수크–울람 정리**) $f : \mathbb{S}^k \to \mathbb{R}^k$가 연속이면 $f(x) = f(-x)$인 $x \in \mathbb{S}^k$가 있다.
3. (낮은 차원의 구면으로) $l$이 $0 \le l < k$인 정수이면 연속인 홀함수 $\mathbb{S}^k \to \mathbb{S}^l$은 없다.
4. (단사인 연속함수)
   - (i) 연속함수 $\mathbb{S}^k \to \mathbb{R}^k$는 단사가 아니다.
   - (ii) $n$이 $k < n$인 정수이고 $U$가 $\mathbb{R}^n$의 공집합이 아닌 열린집합이면, 단사인 연속함수 $U \to \mathbb{R}^k$는 없다. 따라서 $U$는 $\mathbb{R}^k$의 어떤 부분집합과도 위상동형이 아니다.
:::

:::english
Let $k \ge 1$. A function $f$ on $\mathbb{S}^k$ is odd if $f(-x) = -f(x)$ for all $x$.

1. If $f : \mathbb{S}^k \to \mathbb{R}^k$ is continuous and odd, then there is $x \in \mathbb{S}^k$ with $f(x) = 0_{\mathbb{R}^k}$.
2. (**Borsuk–Ulam theorem**) If $f : \mathbb{S}^k \to \mathbb{R}^k$ is continuous, then there is $x \in \mathbb{S}^k$ with $f(x) = f(-x)$.
3. If $0 \le l < k$, there is no continuous odd map $\mathbb{S}^k \to \mathbb{S}^l$.
4. (i) No continuous function $\mathbb{S}^k \to \mathbb{R}^k$ is injective. (ii) If $n > k$ and $U$ is a nonempty open subset of $\mathbb{R}^n$, then there is no injective continuous function $U \to \mathbb{R}^k$. Hence $U$ is not homeomorphic to any subset of $\mathbb{R}^k$.
:::

## 직관

고무로 된 공의 바람을 빼고, 찢지 않은 채 마음대로 구기고 늘여 책상 위에 납작하게 눌러 놓는다고 합시다. 정리는 $k = 2$일 때, 처음에 정반대에 있던 어떤 두 점이 책상의 같은 자리에 놓인다고 말합니다. 책상이 평면이라는 것이 중요합니다. 공을 공간에 그대로 두면 어떤 두 점도 겹치지 않습니다.

핵심은 (1)입니다. 대척점에서의 값의 차 $f(x) - f(-x)$는 홀함수이므로, (2)는 홀함수가 영벡터를 값으로 갖는다는 말이 됩니다. 영벡터를 피하는 홀함수가 있다면 어떻게 될까요? $\mathbb{R}^k$을 $\mathbb{R}^{k+1}$의 납작한 부분공간으로 보면, 이 함수는 원점을 피하면서 위쪽 방향 $e_{k+1}$로는 한 번도 가지 않습니다. 그러면 원점에서 본 방향의 사상이 전사가 아니므로 법 2 감음수가 $0$입니다. 그런데 홀함수의 법 2 감음수는 $1$이어야 합니다.

$k = 1$일 때의 (2)는 [[odd-maps-of-circle|원 위의 홀함수]]의 (3)에서 원 $\mathbb{T}$에 대해 이미 증명한 것과 같은 내용입니다. 여기의 증명은 모든 차원에 통하는 다른 증명입니다. 평면의 부분집합이 평면을 나누는지를 연속 로그로 가리는 정리에도 보르수크의 이름이 붙지만, 그것은 이 정리와 다른 정리입니다.

(4)의 (ii)는 차원이 다르면 열린집합끼리 위상동형일 수 없다는 것까지 말해 줍니다. [[spheres-of-different-dimension|차원이 다른 구면과 ℝⁿ]]의 (3)은 호몰로지로 $\mathbb{R}^m$과 $\mathbb{R}^n$ 전체를 구별했습니다.

## 증명

:::idea
영벡터를 피하는 연속인 홀함수가 있으면, 가까운 매끄러운 홀함수도 영벡터를 피한다. 마지막 성분에 $0$을 붙여 $\mathbb{R}^{k+1}$으로 보내면 법 2 감음수가 $0$이 되어 홀함수의 법 2 감음수가 $1$이라는 것에 어긋난다. 나머지는 (1)에서 나온다.
:::

:::hint
$f$가 영벡터를 피하면 $\lVert f \rVert$는 양수인 최솟값 $\mu$를 갖는다. $f$에서 거리가 $\mu$보다 작은 함수는 영벡터를 값으로 가질 수 있는가?
:::

:::hint
$\mathbb{R}^n$의 열린집합 안에 $\mathbb{S}^k$의 닮은꼴을 넣을 수 있는 것은 $k$와 $n$이 어떤 관계일 때인가?
:::

:::proof
**(1).** 모든 $x \in \mathbb{S}^k$에서 $f(x) \ne 0_{\mathbb{R}^k}$이라 하자. $\mathbb{S}^k$는 공집합이 아닌 콤팩트 집합이고 $\lVert f \rVert$는 연속이므로([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)) [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 양수인 최솟값 $\mu$를 갖는다. [[smooth-approximation-on-compact-sets|콤팩트 집합 위의 연속 사상의 매끄러운 근사]]의 (2)에 의해, 모든 $x \in \mathbb{S}^k$에서 $\lVert F(x) - f(x) \rVert < \mu$이고 $F(-x) = -F(x)$인 매끄러운 $F : \mathbb{S}^k \to \mathbb{R}^k$이 있다. $\lVert F(x) \rVert \ge \lVert f(x) \rVert - \lVert F(x) - f(x) \rVert > 0$이므로 $F$는 영벡터를 값으로 갖지 않는다.

$G(x) = F(x) \frown 0_{\mathbb{R}^1}$([[rn-identifications-and-concatenation|이어 붙인 벡터]])로 정한 $G : \mathbb{S}^k \to \mathbb{R}^{k+1}$은 매끄러운 홀함수이고 영벡터를 값으로 갖지 않는다. [[odd-maps-have-odd-winding-number|구면 위의 홀함수의 법 2 감음수]]의 (1)에 의해 $W_2(G, 0_{\mathbb{R}^{k+1}}) = 1$이다. 한편 $x$에서의 값이 $\lVert G(x) \rVert^{-1}G(x)$인 사상 $\mathbb{S}^k \to \mathbb{S}^k$의 $k + 1$번째 성분은 늘 $0$이므로 $e_{k+1}$은 그 값이 아니다. 전사가 아닌 사상의 법 2 차수는 $0$이므로([[mod-2-degree|법 2 차수]]의 (5)) [[mod-2-winding-number|법 2 감음수]]의 정의에 의해 $W_2(G, 0_{\mathbb{R}^{k+1}}) = 0$이다. 이것은 모순이다.

**(2).** $g(x) = f(x) - f(-x)$로 정한 $g : \mathbb{S}^k \to \mathbb{R}^k$은 연속이고 $g(-x) = -g(x)$이다. (1)에 의해 $g(x) = 0_{\mathbb{R}^k}$인 $x$가 있고, 그 $x$에서 $f(x) = f(-x)$이다.

**(3).** 연속인 홀함수 $h : \mathbb{S}^k \to \mathbb{S}^l$이 있다고 하자. $l + 1 \le k$이다. $l + 1 = k$이면 $f = h$로, $l + 1 < k$이면 $f(x) = h(x) \frown 0_{\mathbb{R}^{k-l-1}}$로 두자. $f : \mathbb{S}^k \to \mathbb{R}^k$은 연속인 홀함수이고 모든 $x$에서 $\lVert f(x) \rVert = 1$이다. 이것은 (1)에 어긋난다.

**(4).** (i) (2)의 $x$에서 $x \ne -x$이고 $f(x) = f(-x)$이다. (ii) 단사인 연속함수 $f : U \to \mathbb{R}^k$이 있다고 하자. $p \in U$와 $C(p, r) \subseteq U$인 양수 $r$를 잡는다. $n = k + 1$이면 $\lambda(x) = p + rx$로, $n > k + 1$이면 $\lambda(x) = p + r(x \frown 0_{\mathbb{R}^{n-k-1}})$로 두면 $\lambda : \mathbb{S}^k \to U$는 연속이고 단사이다. $\lVert \lambda(x) - p \rVert = r$이기 때문이다. 그러면 $f \circ \lambda : \mathbb{S}^k \to \mathbb{R}^k$은 연속이고 단사이므로 (i)에 어긋난다. $U$에서 $\mathbb{R}^k$의 부분집합으로의 위상동형사상이 있으면 그것은 단사인 연속함수 $U \to \mathbb{R}^k$을 준다.
:::

## 예시와 반례

:::example[k = 1 일 때]
$k = 1$이면 (2)는 [[intermediate-value-theorem|사잇값 정리]]로도 보일 수 있습니다. 연속함수 $f : \mathbb{S}^1 \to \mathbb{R}$에 대해 $u(\theta) = f(\cos\theta, \sin\theta) - f(-\cos\theta, -\sin\theta)$로 두면 $u(\pi) = -u(0)$입니다. 따라서 $0 \le \theta \le \pi$인 어떤 $\theta$에서 $u(\theta) = 0$입니다.
:::

:::example[높이를 버리는 사상]
$f : \mathbb{S}^2 \to \mathbb{R}^2$, $f(x) = (x_1, x_2)$는 홀함수입니다. $0$이 되는 점은 $e_3$과 $-e_3$이고, 이 둘은 서로 대척점입니다. 다른 점에서는 $f(x) \ne f(-x)$이므로 (2)의 대척점의 쌍이 하나뿐인 예입니다.
:::

:::counterexample[과녁의 차원이 하나 크면]
포함사상 $\mathbb{S}^k \to \mathbb{R}^{k+1}$은 연속인 홀함수이고 영벡터를 값으로 갖지 않습니다. 단사이기도 합니다. 따라서 (1), (2), (4)의 (i)에서 과녁을 $\mathbb{R}^{k+1}$로 바꾸면 성립하지 않습니다.
:::

:::counterexample[연속이 아니면]
$\mathbb{S}^1$에서 $x_2 > 0$이거나 $x = e_1$이면 $f(x) = 1$, 그 밖의 점에서는 $f(x) = -1$이라 합시다. 모든 $x$에서 $f(-x) = -f(x)$이고 $f$는 $0$을 값으로 갖지 않습니다. $f$는 $e_1$과 $-e_1$에서 연속이 아닙니다.
:::

## 확인 질문

:::check[(1)과 (2)는 왜 같은 정리인가?]
(2)는 (1)을 $f(x) - f(-x)$에 써서 얻습니다. 거꾸로 (2)를 알 때 $f$가 홀함수이면, $f(x) = f(-x)$인 $x$에서 $f(x) = -f(x)$이므로 $f(x)$는 영벡터입니다.
:::

:::check[(4)의 (ii)에서 $n = k$이면 결론이 성립하는가?]
성립하지 않습니다. $U = \mathbb{R}^k$의 항등함수가 단사인 연속함수입니다. 이때는 $\mathbb{S}^k$의 닮은꼴을 $\mathbb{R}^k$ 안에 넣을 수 없어 증명도 멈춥니다. 그런 단사가 없다는 것이 바로 (i)입니다.
:::
