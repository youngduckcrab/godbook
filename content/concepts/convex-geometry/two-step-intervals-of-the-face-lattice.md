---
title: 두 단 구간의 네 원소
title_en: Two-Step Intervals of the Face Lattice
aliases: [면 순서격자의 다이아몬드 성질, 차원이 2만큼 차이 나는 두 면, 사이의 두 면, diamond property of face lattices, intervals of length two]
kind: corollary
field: convex-geometry
msc: ["52B05", "06A07"]
level: undergrad
summary: "다포체의 면 F가 면 G에 포함되고 차원의 차가 2이면 F와 G 사이에 놓인 다른 면은 정확히 둘이다. F는 이 두 면의 교집합이고 G는 이 두 면을 품는 가장 작은 면이다."
requires: [polytope, face-of-a-polytope, faces-by-active-inequalities, incidence-algebra, order-lattice, order-lattice-examples, order-preserving-map, covering-relation-and-hasse-diagram, face-lattice-of-a-polytope, vertex-figure-of-a-polytope]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, 'The face lattice', p.83"
    checked: original
    note: "출처는 면 순서격자의 모든 구간이 어떤 다포체의 면 순서격자와 순서동형이라고 증명 없이 적는다. 이 항목은 그 가운데 차원의 차가 2인 구간을 따로 진술한 것이다. 이때 그 다포체는 선분이다."
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "3.2 절, Definition 3.4 뒤의 문단, p.39"
    checked: original
    note: "출처는 4차원 다포체에서 2차원 면이 두 패싯에 들므로 그 면에서 다포체까지의 구간이 언제나 boolean 이라고 적는다. (1)에서 G 가 다포체 자신이고 F 가 2차원 면인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $P \subseteq \mathbb{R}^n$은 [[polytope|다포체]]이다. 면과 그 차원은 [[face-of-a-polytope|다포체의 면]], 면 순서격자 $\mathscr{F}(P)$와 그 위의 $\vee$는 [[face-lattice-of-a-polytope|면 순서격자]], 구간 $[F, G]$는 [[incidence-algebra|입사대수]]의 것이다. $\emptyset$은 차원이 $-1$인 면이다.

$F$, $G$가 $P$의 면이고 $F \subseteq G$, $\dim G = \dim F + 2$라 하자. $F = \emptyset$이어도 되고 $G = P$여도 된다.

1. $F \subseteq K \subseteq G$이고 $K \ne F$, $K \ne G$인 $P$의 면 $K$는 정확히 둘이다. 곧 구간 $[F, G]$의 원소는 정확히 넷이다.
2. 그 두 면을 $K_1$, $K_2$라 하면 $\dim K_1 = \dim K_2 = \dim F + 1$이고, $F = K_1 \cap K_2$, $G = K_1 \vee K_2$이다.
:::

:::english
$n$ is a natural number and $P \subseteq \mathbb{R}^n$ is a polytope. Faces and their dimensions, the face lattice $\mathscr{F}(P)$ with its operation $\vee$, and intervals $[F, G]$ are those of the respective entries. $\emptyset$ is a face of dimension $-1$.

Let $F$, $G$ be faces of $P$ with $F \subseteq G$ and $\dim G = \dim F + 2$; $F = \emptyset$ and $G = P$ are allowed.

1. There are exactly two faces $K$ of $P$ with $F \subseteq K \subseteq G$, $K \ne F$ and $K \ne G$. That is, the interval $[F, G]$ has exactly four elements.
2. If these two faces are $K_1$ and $K_2$, then $\dim K_1 = \dim K_2 = \dim F + 1$, $F = K_1 \cap K_2$ and $G = K_1 \vee K_2$.
:::

## 직관

면 순서격자를 층층이 그려 놓고 한 원소에서 두 층 위의 원소로 올라간다고 합시다. 둘 사이에 포함 관계가 있으면 올라가는 길은 언제나 정확히 두 갈래입니다. 갈래가 하나뿐이거나 셋인 일은 없습니다. 두 갈래는 아래에서 갈라져 위에서 다시 만나므로 그림에는 마름모가 생깁니다.

차원이 낮을 때 이 말은 익숙한 사실들입니다. $F = \emptyset$이고 $G$가 모서리이면 "모서리에는 끝점이 둘 있다"입니다. $F$가 꼭짓점이고 $G$가 볼록다각형이면 "꼭짓점마다 변이 둘 모인다"입니다. $F$가 $3$차원 다포체의 모서리이고 $G$가 다포체 전체이면 "모서리마다 면이 둘 만난다"입니다. 세 문장은 차원만 다른 한 문장이었습니다.

## 증명

:::idea
[[vertex-figure-of-a-polytope|꼭짓점 도형]]의 (4)에 의해 구간 $[F, G]$는 $1$차원 다포체, 곧 선분의 면 순서격자와 같은 모양이다. 선분의 면은 공집합, 두 끝점, 선분 자신이다.
:::

:::hint
$[F, G]$와 순서동형인 면 순서격자를 갖는 다포체의 차원은 $\dim G - \dim F - 1$입니다. 이 수는 지금 얼마입니까?
:::

:::proof
**(1)의 증명.** 차원이 다르므로 $F \ne G$이다. 꼭짓점 도형의 (4)에 의해 $\dim Q = \dim G - \dim F - 1 = 1$인 다포체 $Q$와 [[order-preserving-map|순서동형사상]] $\psi : [F, G] \to \mathscr{F}(Q)$가 있다. 다포체의 (2)에 의해 $Q = \operatorname{conv}\{x, y\}$이고 $x \ne y$, $\operatorname{ext} Q = \{x, y\}$인 $x$, $y$가 있다. 다포체의 면의 (3)에 의해 $Q$의 진면은 차원이 $0$이므로 한 점 집합이고, [[faces-by-active-inequalities|등호로 정하는 면]]의 (5)에 의해 그것은 $\{x\}$와 $\{y\}$이다. 따라서 $\mathscr{F}(Q) = \{\emptyset, \{x\}, \{y\}, Q\}$의 원소는 정확히 넷이고, 전단사 $\psi$에 의해 $[F, G]$의 원소도 넷이다. $F$와 $G$를 빼면 둘이다.

**(2)의 증명.** [[order-lattice|순서격자]]의 (6)의 (ii)에 의해 순서동형사상 $\psi$는 최소 원소 $F$를 $\emptyset$으로, 최대 원소 $G$를 $Q$로 옮긴다. 따라서 $\psi(K_1)$과 $\psi(K_2)$는 $\{x\}$와 $\{y\}$이고 차원이 $0$이다. 꼭짓점 도형의 (4)의 끝 문장에 의해 $\dim K_i - \dim F - 1 = 0$이다.

$K_1 \cap K_2$는 면 순서격자의 (1)에 의해 면이고 $F$를 품고 $G$에 포함된다. 곧 $[F, G]$의 원소이다. $K_1$과 $K_2$는 차원이 같고 서로 다르므로, 면 순서격자의 (2)의 (ii)에 의해 어느 쪽도 다른 쪽에 포함되지 않는다. 따라서 $K_1 \cap K_2$는 $K_1$과도 $K_2$와도 다르고, $K_1$에 포함되므로 $G$와도 다르다. 남는 것은 $F$이다. $K_1 \vee K_2$는 $K_1$과 $K_2$를 품고 $G$에 포함되는 면이므로 역시 $[F, G]$의 원소이다. $K_1$과도 $K_2$와도 다르고, $K_1$을 품으므로 $F$와도 다르다. 남는 것은 $G$이다.
:::

## 예시와 반례

:::example[삼각기둥의 네 구간]
$P$를 $(0, 0, t)$, $(1, 0, t)$, $(0, 1, t)$($t \in \{0, 1\}$)의 여섯 점의 볼록 껍질, 곧 삼각기둥이라 하고 $v = (0, 0, 0)$이라 합시다. $v$를 품는 모서리는 다른 끝이 $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$인 셋입니다.

- $\{v\}$와 밑면 $x_3 = 0$ 사이에는 다른 끝이 $(1, 0, 0)$, $(0, 1, 0)$인 두 모서리가 있습니다.
- $\{v\}$와 옆면 $x_2 = 0$ 사이에는 다른 끝이 $(1, 0, 0)$, $(0, 0, 1)$인 두 모서리가 있습니다.
- 모서리 $\operatorname{conv}\{v, (0, 0, 1)\}$과 $P$ 사이에는 두 옆면 $x_1 = 0$, $x_2 = 0$이 있습니다.
- $\emptyset$과 모서리 $\operatorname{conv}\{v, (0, 0, 1)\}$ 사이에는 두 끝점이 있습니다.
:::

:::counterexample[면 순서격자가 아닌 순서격자]
유한 순서격자라고 모두 어떤 다포체의 면 순서격자와 순서동형인 것은 아닙니다. [[order-lattice-examples|순서격자의 예]]의 (5)의 $M_3$은 최소 원소와 최대 원소 사이에 서로 비교 가능하지 않은 원소가 셋 있는 순서격자입니다. $M_3$이 $\mathscr{F}(P)$와 순서동형이라 합시다. $M_3$의 최소 원소에서 최대 원소까지 $\lessdot$로 이은 열의 길이는 $2$이고 순서동형사상은 $\lessdot$를 옮기므로([[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (5)의 (i)), [[face-lattice-of-a-polytope|면 순서격자]]의 (2)의 (ii)에 의해 $\dim P = 1$입니다. 그러면 (1)에 의해 $\mathscr{F}(P) = [\emptyset, P]$의 원소가 넷이어야 하는데 $M_3$의 원소는 다섯입니다.
:::

:::counterexample[차원의 차가 3인 구간]
차원의 차가 $3$이면 사이에 있는 면의 수가 정해지지 않습니다. $\emptyset$과 $2$차원 면 사이에는 꼭짓점과 모서리가 모두 있습니다. 삼각형이면 $3 + 3 = 6$개, 사각형이면 $4 + 4 = 8$개입니다.
:::

## 확인 질문

:::check[면이 정확히 세 개인 다포체]
$\emptyset$과 자신을 넣어 면이 정확히 세 개인 다포체가 있습니까?

---

없습니다. $\dim P = 0$이면 면은 $\emptyset$과 $P$ 둘뿐입니다. $\dim P \ge 1$이면 [[face-lattice-of-a-polytope|면 순서격자]]의 (2)의 (iii)에 의해 차원이 $1$인 면 $E$가 있고, (1)에 의해 구간 $[\emptyset, E]$에 이미 면이 넷 있습니다.
:::

:::check[두 모서리를 함께 품는 면]
$v$가 다포체 $P$의 꼭짓점이고 $E_1$, $E_2$가 $v$를 품는 서로 다른 두 모서리입니다. $E_1 \vee E_2$는 반드시 $2$차원입니까?

---

아닙니다. (2)는 $2$차원 면 $G$를 먼저 정했을 때 그 사이의 두 모서리에 대한 말입니다. 밑면이 정사각형인 각뿔에서 $v$를 꼭대기 $(0, 0, 1)$, 밑면을 $[0, 1]^2 \times \{0\}$이라 하고, $E_1$, $E_2$를 $v$와 $(0, 0, 0)$, $v$와 $(1, 1, 0)$을 잇는 모서리라 하면 둘을 함께 품는 옆면은 없습니다. 이때 $E_1 \vee E_2 = P$이고 $3$차원입니다.
:::
