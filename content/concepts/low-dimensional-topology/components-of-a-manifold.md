---
title: 다양체의 연결 성분
title_en: "Components of a Manifold"
aliases: ["components of a manifold"]
kind: theorem
field: low-dimensional-topology
msc: ["57R40", "54D05"]
level: undergrad
summary: "다양체는 국소 경로연결이므로 연결 성분은 경로 성분과 같고 열린집합이면서 닫힌집합이며 그 자신이 같은 차원의 다양체이다. 콤팩트이면 성분은 유한 개이고, 연결인 0차원 다양체는 공집합이거나 한 점이다."
requires: [manifold-with-boundary, connected-component, path-component, subspace-topology, locally-path-connected-space, connected-space, compact-space, smooth-manifold-in-rn, convex-set, continuous-image-of-path-connected, path-components-equal-components, closed-subset-of-compact]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Lemma 2.2, p. 42–43; 2장 첫머리, p. 41; Remark 2.20, p. 61"
    checked: original
    note: "출처는 다양체가 연결인 것과 경로연결인 것이 같고 성분이 같은 차원의 다양체라고 적는다. 이 항목은 경계가 있는 경우까지 쓰고, 콤팩트일 때와 0차원일 때를 함께 적는다. 0차원 다양체가 고립점의 집합이고 콤팩트이면 유한하다는 것은 p. 41 에, 연결인 0차원 다양체가 한 점이라는 것은 p. 61 에 있다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
다양체와 경계가 있는 다양체, 경계 $\operatorname{bdry} M$은 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, 연결 성분은 [[connected-component|연결 성분]], 경로 성분은 [[path-component|경로 성분]]의 것이다. $N$은 자연수, $m$은 $0$ 이상인 정수이고, $M \subseteq \mathbb{R}^N$은 경계가 있는 $m$차원 다양체이며, 그 부분집합에는 [[subspace-topology|부분공간위상]]을 준다. 다양체는 $\operatorname{bdry} M = \emptyset$인 경우이다. 다음이 성립한다.

1. (국소 경로연결) $M$은 [[locally-path-connected-space|국소 경로연결공간]]이다. 따라서 $M$의 연결 성분은 경로 성분과 같고, $M$이 [[connected-space|연결공간]]이면 $M$의 어느 두 점도 $M$ 안의 연속 경로로 이을 수 있다.
2. (성분은 열린 다양체이다) $C$가 $M$의 연결 성분이면, $C$는 $M$에서 열린집합이면서 닫힌집합이고, 경계가 있는 $m$차원 다양체이며, $\operatorname{bdry} C = C \cap \operatorname{bdry} M$이다. $M$이 다양체이면 $C$도 다양체이다.
3. (콤팩트일 때) $M$이 [[compact-space|콤팩트]]이면 $M$의 연결 성분은 유한 개이고 각각 콤팩트이다. $M$은 서로 만나지 않는 이 성분들의 합집합이다.
4. ($0$차원일 때) $m = 0$이면 $M$의 연결 성분은 모두 한 점 집합이다. 따라서 연결인 $0$차원 다양체는 공집합이거나 한 점 집합이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be an $m$-dimensional manifold with boundary. Manifolds are the case $\operatorname{bdry} M = \emptyset$.

1. (Local path-connectedness) $M$ is locally path-connected. Hence its connected components are its path components, and if $M$ is connected, any two of its points are joined by a continuous path in $M$.
2. (Components are open manifolds) A connected component $C$ of $M$ is both open and closed in $M$, is an $m$-dimensional manifold with boundary, and $\operatorname{bdry} C = C \cap \operatorname{bdry} M$. If $M$ is a manifold, so is $C$.
3. (Compact case) If $M$ is compact, it has finitely many connected components, each of them compact, and $M$ is the disjoint union of these.
4. (Dimension zero) If $m = 0$, all connected components of $M$ are single points. Hence a connected $0$-dimensional manifold is empty or a single point.
:::

## 직관

아무 위상공간에서나 연결 성분이 열린집합인 것은 아닙니다. 유리수의 집합에서는 성분이 한 점씩이고 어느 것도 열려 있지 않습니다. 다양체에서는 이런 일이 없습니다. 점마다 둘레가 공이나 반쪽 공처럼 생겨서 그 안의 점끼리는 바로 이어지기 때문입니다. 그래서 다양체는 서로 떨어진 연결 조각으로 깨끗하게 나뉘고, 다양체에 대한 질문은 대개 연결인 다양체에 대한 질문으로 바뀝니다.

콤팩트이면 조각이 유한 개입니다. 조각 하나하나가 열린집합이므로 조각 전체가 열린 덮개가 되고, 서로 만나지 않으므로 하나도 뺄 수 없기 때문입니다.

## 증명

:::idea
점마다 공이나 반쪽 공의 연속 상인 작은 근방이 있어 $M$은 국소 경로연결이다. 나머지는 국소 경로연결공간의 성분에 대한 사실과 콤팩트의 정의에서 나온다.
:::

:::hint
경로연결인 열린 근방이 점마다 있으면 한 점의 성분은 왜 열린집합인가? 성분 전체가 이루는 덮개에서 유한 개만 골라도 되는 까닭은 무엇인가?
:::

:::proof
**(1).** $p \in M$이고 $O \subseteq \mathbb{R}^N$이 $p$를 품는 열린집합이라 하자. $p \in M - \operatorname{bdry} M$이면 $M - \operatorname{bdry} M$은 $M$에서 열린 $m$차원 다양체이므로, [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (5)에 의해 $p$를 품고 $M$에서 열려 있으며 $O$에 포함되는 경로연결 집합이 있다. $p \in \operatorname{bdry} M$이면 경계가 있는 다양체의 (3)에 의해 $p$ 근방의 늘린 매개화 $\psi : B \to L$을 $L \subseteq O$로 잡는다. $\{u \in B : u_1 \ge 0\}$은 [[convex-set|볼록집합]]이므로 경로연결이고, 그 연속 상 $L \cap M$은 경로연결이며([[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (2)) $p$를 품고 $M$에서 열려 있다. 따라서 $M$은 국소 경로연결이다. [[path-components-equal-components|국소 경로연결 공간의 경로 성분과 연결 성분]]의 (1)과 (2)에서 나머지가 나온다.

**(2).** 국소 경로연결공간의 (1)에 의해 $M$의 경로 성분은 $M$에서 열린집합이면서 닫힌집합이고, (1)에 의해 $C$는 경로 성분이다. $C$가 $M$에서 열려 있으므로 경계가 있는 다양체의 (2)의 (ii)에 의해 $C$는 경계가 있는 $m$차원 다양체이고 $\operatorname{bdry} C = C \cap \operatorname{bdry} M$이다. $\operatorname{bdry} M = \emptyset$이면 $\operatorname{bdry} C = \emptyset$이다.

**(3).** $M$의 연결 성분 전체는 (2)에 의해 $M$의 열린 덮개이므로 그 가운데 유한 개가 $M$을 덮는다. 성분은 공집합이 아니고 서로 다른 성분은 만나지 않으므로(연결 성분의 (4)), 이 유한 개에 들지 않는 성분은 없다. 각 성분은 $M$에서 닫혀 있으므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)에 의해 콤팩트이다.

**(4).** $C$가 $M$의 연결 성분이고 $p \in C$라 하자. $m = 0$이면 $\{p\}$는 $M$에서 열려 있고, 한 점 집합이므로 닫혀 있기도 하다. $C$가 연결이고 $\{p\}$는 $C$에서 열려 있고 닫혀 있으며 공집합이 아니므로 $C = \{p\}$이다. $M$이 연결이고 공집합이 아니면 $M$ 자신이 $M$의 연결 성분이다(연결 성분의 (7)).
:::

## 예시와 반례

:::example[쌍곡선]
$M = \{x \in \mathbb{R}^2 : x_1^2 - x_2^2 = 1\}$은 $1$차원 다양체이고 연결 성분은 $x_1 > 0$인 부분과 $x_1 < 0$인 부분 둘입니다. 각 부분은 $x_1 = \pm\sqrt{1 + x_2^2}$으로 주어지는 그래프이므로 경로연결이고, $x_1$은 $M$에서 $0$이 되지 않으므로 두 부분은 $M$에서 열려 있습니다. $M$은 콤팩트가 아니지만 성분은 유한 개입니다.
:::

:::counterexample[콤팩트가 아니면 성분이 무한히 많을 수 있다]
$\mathbb{Z}$의 원소 $k$마다 $ke_1$을 모은 $\mathbb{R}^1$의 부분집합은 $0$차원 다양체이고 성분이 무한히 많습니다. $\mathbb{R}^1$에서 이 집합을 뺀 것은 $1$차원 다양체이고 성분은 길이가 $1$인 열린구간들로 역시 무한히 많습니다.
:::

:::counterexample[다양체가 아닌 콤팩트 집합]
$X = \{0_{\mathbb{R}^1}\} \cup \{k^{-1}e_1 : k \in \mathbb{N}\}$은 콤팩트이지만 연결 성분이 모두 한 점이고 무한히 많습니다. $0_{\mathbb{R}^1}$의 성분은 $X$에서 열려 있지 않습니다. $X$는 어떤 차원의 다양체도 아니므로 (2)와 (3)에 어긋나지 않습니다.
:::

## 확인 질문

:::check[$M$이 연결인 경계가 있는 다양체이면 $\operatorname{bdry} M$도 연결인가?]
아닐 수 있습니다. $\{te_1 : 0 \le t \le 1\}$은 연결이지만 경계는 두 점 $0_{\mathbb{R}^1}$과 $e_1$이고 연결이 아닙니다.
:::

:::check[$M$이 연결인 다양체이고 $f : M \to \mathbb{R}$가 국소 상수이면 $f$는 상수인가?]
상수입니다. 연결공간 위의 국소 상수 함수는 상수이기 때문입니다. $M$이 연결이 아니면 $f$는 성분마다 상수이고 성분마다 다른 값을 가질 수 있습니다.
:::
