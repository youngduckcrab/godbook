---
title: 면 순서격자의 뫼비우스 함수
title_en: Möbius Function of the Face Lattice
aliases: [다포체의 면 순서격자의 뫼비우스 함수, 구간의 오일러 관계, 두 면 사이의 교대합, Möbius function of a face lattice, Eulerian poset]
kind: theorem
field: combinatorics
msc: ["06A07", "52B05"]
level: undergrad
summary: "다포체의 면 F가 면 G에 포함되면 면 순서격자의 뫼비우스 함수의 값은 G의 차원에서 F의 차원을 뺀 수가 짝수일 때 1, 홀수일 때 −1 이다. 두 면 사이에 낀 면들에 오일러 관계를 쓴 것이다."
requires: [even-and-odd, finite-set, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, covering-relation-and-hasse-diagram, incidence-algebra, mobius-function-of-a-poset, polytope, face-of-a-polytope, polytope-face-examples, face-lattice-of-a-polytope, vertex-figure-of-a-polytope, simple-and-simplicial-polytopes, euler-relation-for-polytopes]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.5.1 절 Theorem 4.5.1 의 2, p.70, 10, p.71; 4.5.4 절의 증명 10, p.78; 4.6 절 'Eulerian posets', p.79"
    checked: original
    note: "Theorem 4.5.1 의 10 이 (2)의 식이다. 같은 정리의 2 는 부분집합의 순서에서 뫼비우스 함수의 값을 적으며, 예시 '단체와 부분집합의 순서'의 값과 같다. 출처는 무게중심 세분이 구와 위상동형이라는 것과 뫼비우스 함수를 축소 오일러 지표로 읽는 정리로 최소 원소에서 최대 원소까지의 값을 얻고, 구간이 다시 다포체의 면 순서격자라는 것으로 일반의 경우를 끌어내는 개요를 적는다. 이 항목은 구간에 대한 같은 사실을 쓰지만 위상동형 대신 오일러 관계를 쓴다. 출처 p.78 의 증명은 최소 원소에서 최대 원소까지의 값을 (−1)^{dim P} 로 적는다. 같은 증명의 끝 식 µ(F, G) = (−1)^{dim G − dim F} 에 공집합과 P 를 넣으면 공집합의 차원이 −1 이므로 (−1)^{dim P + 1} 이고, (3)은 이 값을 적는다. 출처 p.79 는 뫼비우스 함수의 값이 랭크의 차로 이렇게 정해지는 부분순서집합을 Eulerian 이라 부른다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $P \subseteq \mathbb{R}^n$은 [[polytope|다포체]]이다. 면과 그 차원은 [[face-of-a-polytope|다포체의 면]]의 것이고 $\emptyset$은 차원이 $-1$인 면이다. $\mathscr{F}(P)$는 $P$의 [[face-lattice-of-a-polytope|면 순서격자]], 구간 $[F, G]$는 [[incidence-algebra|입사대수]], $\mu_{\mathscr{F}(P)}$는 유한 부분순서집합 $\mathscr{F}(P)$의 [[mobius-function-of-a-poset|뫼비우스 함수]]이다. 정수 $k$에 대한 $(-1)^k$는 [[euler-relation-for-polytopes|다포체의 오일러 관계]]의 것으로, $k$가 [[even-and-odd|짝수]]이면 $1$, 홀수이면 $-1$이다. 합은 덧셈군 $(\mathbb{Z}, +)$에서의 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이다.

$F$, $G$가 $P$의 면이고 $F \subseteq G$라 하자. $F = \emptyset$이어도 되고 $G = P$여도 된다.

1. (구간의 오일러 관계) $F \ne G$이면
   $$
   \sum_{K \in [F, G]} (-1)^{\dim K} = 0
   $$
   이다. 곧 $F \subseteq K \subseteq G$인 면 $K$ 가운데 차원이 짝수인 것과 홀수인 것의 개수가 같다.
2. (뫼비우스 함수)
   $$
   \mu_{\mathscr{F}(P)}(F, G) = (-1)^{\dim G - \dim F}
   $$
   이다.
3. (공집합에서 시작하는 값) $\mu_{\mathscr{F}(P)}(\emptyset, G) = (-1)^{\dim G + 1}$이다. 특히 $\mu_{\mathscr{F}(P)}(\emptyset, P) = (-1)^{\dim P + 1}$이다.
:::

:::english
$n$ is a natural number and $P \subseteq \mathbb{R}^n$ is a polytope. Faces and their dimensions are those of the entry on faces of a polytope, and $\emptyset$ is a face of dimension $-1$. $\mathscr{F}(P)$ is the face lattice of $P$, the interval $[F, G]$ is that of the entry on the incidence algebra, and $\mu_{\mathscr{F}(P)}$ is the Möbius function of the finite poset $\mathscr{F}(P)$. For an integer $k$, $(-1)^k$ is that of Euler's relation for polytopes: it is $1$ if $k$ is even and $-1$ if $k$ is odd. Sums are sums over finite sets in the additive group $(\mathbb{Z}, +)$.

Let $F$ and $G$ be faces of $P$ with $F \subseteq G$. Both $F = \emptyset$ and $G = P$ are allowed.

1. (Euler's relation on an interval) If $F \ne G$, then
   $$
   \sum_{K \in [F, G]} (-1)^{\dim K} = 0.
   $$
   That is, among the faces $K$ with $F \subseteq K \subseteq G$ there are as many of even dimension as of odd dimension.
2. (Möbius function)
   $$
   \mu_{\mathscr{F}(P)}(F, G) = (-1)^{\dim G - \dim F}.
   $$
3. (Values starting at the empty face) $\mu_{\mathscr{F}(P)}(\emptyset, G) = (-1)^{\dim G + 1}$. In particular, $\mu_{\mathscr{F}(P)}(\emptyset, P) = (-1)^{\dim P + 1}$.
:::

## 직관

뫼비우스 함수는 순서를 따라 쌓은 합을 되돌릴 때 쓰는 계수입니다. 일반의 유한 부분순서집합에서는 아래에서부터 한 칸씩 셈해야 하고, 값이 $0$일 수도 있고 클 수도 있습니다. 다포체의 면 순서격자에서는 그럴 필요가 없습니다. 값은 언제나 $1$이거나 $-1$이고, 차원의 차만 보면 압니다.

까닭은 오일러 관계입니다. 뫼비우스 함수를 정하는 조건은 구간마다 값을 더하면 $0$이 된다는 것인데, 면마다 차원에 따라 $1$과 $-1$을 번갈아 준 합이 바로 그 조건을 만족합니다. 다포체 전체에 대한 오일러 관계만으로는 모자라고, 두 면 사이에 낀 구간마다 같은 관계가 있어야 합니다. 여기에 구간이 다시 어떤 다포체의 면 순서격자와 같은 모양이라는 [[vertex-figure-of-a-polytope|꼭짓점 도형]]의 결과가 쓰입니다.

저울에 견주면, 구간 하나는 짝수 차원의 면을 왼쪽에, 홀수 차원의 면을 오른쪽에 올린 저울입니다. (1)은 두 면이 다르기만 하면 어느 구간을 올려도 저울이 평형이라는 말입니다. $F = G$이면 면이 하나뿐이어서 한쪽으로 기웁니다.

## 증명

:::idea
구간 $[F, G]$를 다포체 $Q$의 면 순서격자로 옮기면 차원이 모두 같은 수만큼 바뀐다. $Q$의 모든 면에 걸친 교대합은 $0$이므로 (1)이 나온다. (1)은 $(-1)^{\dim G - \dim F}$가 뫼비우스 함수를 정하는 합의 조건을 만족한다는 말이다.
:::

:::hint
$\psi : [F, G] \to \mathscr{F}(Q)$가 순서동형사상이면 $\dim K$와 $\dim \psi(K)$의 차는 $K$에 따라 달라집니까?
:::

:::hint
뫼비우스 함수는 구간마다의 합의 조건으로 하나뿐으로 정해집니다. $(-1)^{\dim K - \dim F}$를 $K \in [F, G]$에 걸쳐 더해 보십시오.
:::

:::proof
**부호.** 두 정수 $j$, $k$의 합 $j + k$가 짝수인 것은 정확히 $j$와 $k$가 둘 다 짝수이거나 둘 다 홀수일 때이다. 따라서 $(-1)^{j+k} = (-1)^j(-1)^k$이다. $k$와 $-k$는 함께 짝수이거나 함께 홀수이므로 $(-1)^{-k} = (-1)^k$이다.

**합의 일치.** 오일러 관계의 합은 [[sum-over-a-finite-set|실수의 합]]이다. $\mathbb{Z}$는 덧셈군 $\mathbb{R}$의 부분군이므로, 아벨군 값의 유한집합 위의 합의 (2)의 (ii)와 (5)의 (ii)에 의해 정수를 더한 값은 $\mathbb{R}$에서 더해도 $\mathbb{Z}$에서 더해도 같다.

**(1)의 증명.** $F \ne G$라 하자. 꼭짓점 도형의 (4)에 의해 다포체 $Q \subseteq \mathbb{R}^n$과 순서동형사상 $\psi : [F, G] \to \mathscr{F}(Q)$가 있고, 모든 $K \in [F, G]$에서 $\dim K = \dim \psi(K) + \dim F + 1$이다. $\psi$는 전단사이므로 아벨군 값의 유한집합 위의 합의 (3)과 (6)의 (i)에 의해
$$
\begin{aligned}
&\sum_{K \in [F, G]} (-1)^{\dim K} \\
&\quad = (-1)^{\dim F + 1} \sum_{L \in \mathscr{F}(Q)} (-1)^{\dim L}
\end{aligned}
$$
이다. $Q$는 다포체이므로 공집합이 아니다. 오일러 관계의 (2)를 다포체 $Q$와 그 면 $Q$에 쓰면 오른쪽의 합은 $0$이다. $1$과 $-1$을 더한 합이 $0$이므로 $1$의 개수와 $-1$의 개수는 같다.

**(2)의 증명.** $F \subseteq G$인 면의 순서쌍 $(F, G)$에 정수 $u(F, G) = (-1)^{\dim G - \dim F}$를 주면 $u \in \operatorname{Inc}(\mathscr{F}(P), \mathbb{Z})$이다. $F = G$이면
$$
\sum_{K \in [F, G]} u(F, K) = u(F, F) = 1
$$
이다. $F \ne G$이면 부호의 성질과 (1)에 의해
$$
\begin{aligned}
&\sum_{K \in [F, G]} u(F, K) \\
&\quad = (-1)^{\dim F} \sum_{K \in [F, G]} (-1)^{\dim K} \\
&\quad = 0
\end{aligned}
$$
이다. 부분순서집합의 뫼비우스 함수의 (1)의 (ii)에 의해 $u = \mu_{\mathscr{F}(P)}$이다.

**(3)의 증명.** $\dim \emptyset = -1$이므로 (2)에 $F = \emptyset$을 넣은 것이다.
:::

## 예시와 반례

:::example[정육면체의 꼭짓점과 모서리에서 시작하는 구간]
$P = [0, 1]^3$이라 합시다. [[simple-and-simplicial-polytopes|단순 다포체와 단체 다포체]]의 예에서처럼 꼭짓점 $v$를 품는 패싯은 좌표마다 하나씩 셋이므로 $v$는 단순 꼭짓점입니다. 그 항목의 (2)의 (i)에 의해 $v$를 품는 면은 $v$ 자신, 모서리 셋, 패싯 셋, $P$입니다. 교대합은 $1 - 3 + 3 - 1 = 0$이고 $\mu_{\mathscr{F}(P)}(\{v\}, P) = (-1)^3 = -1$입니다.

모서리 $K$에서 $P$까지의 구간은 $K$, 패싯 둘, $P$의 넷이고 교대합은 $-1 + 2 - 1 = 0$입니다. 값은 $\mu_{\mathscr{F}(P)}(K, P) = (-1)^2 = 1$입니다. $\emptyset$에서 시작하면 [[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (2)에 의해 $-1 + 8 - 12 + 6 - 1 = 0$이고 $\mu_{\mathscr{F}(P)}(\emptyset, P) = 1$입니다.
:::

:::example[단체와 부분집합의 순서]
$P$가 꼭짓점의 집합이 $A$인 기하적 단체이면, 단체, 정육면체, 교차다포체의 면의 (1)에 의해 면은 $B \subseteq A$에 대한 $\operatorname{conv} B$이고 차원은 $|B| - 1$입니다. (2)에 의해 $B \subseteq C \subseteq A$이면 $\operatorname{conv} B$에서 $\operatorname{conv} C$까지의 값은 $(-1)^{|C| - |B|}$입니다. 포함배제에서 나타나는 부호와 같습니다.
:::

:::counterexample[반직선의 면]
$K = \{x \in \mathbb{R} : x \ge 0\}$은 유계가 아니므로 다포체가 아닙니다. 다포체의 면과 같은 식으로 $K$의 면을 정하면 $\emptyset$, $\{0\}$, $K$의 셋이고 차원은 $-1$, $0$, $1$입니다. 이 셋은 사슬을 이루므로 부분순서집합의 뫼비우스 함수의 (4)에 의해 $\emptyset$에서 $K$까지의 값은 $0$입니다. $(-1)^{1 - (-1)} = 1$과 다릅니다. 교대합도 $-1 + 1 - 1 = -1$이어서 $0$이 아닙니다. 반직선에는 선분과 달리 끝점이 하나 모자랍니다.
:::

## 확인 질문

:::check[다각형의 두 값]
$P$가 볼록다각형이고 $v$가 $P$의 꼭짓점입니다. $\mu_{\mathscr{F}(P)}(\emptyset, P)$와 $\mu_{\mathscr{F}(P)}(\{v\}, P)$는 꼭짓점의 수에 따라 달라집니까?

---

달라지지 않습니다. $\dim P = 2$이므로 (2)와 (3)에 의해 앞의 값은 $(-1)^3 = -1$이고 뒤의 값은 $(-1)^2 = 1$입니다.
:::

:::check[면 순서격자가 될 수 없는 순서]
원소가 다섯이고 최소 원소 $a$, 최대 원소 $b$, 그리고 서로 비교 가능하지 않은 세 원소로 된 부분순서집합이 있습니다. 이것과 순서동형인 면 순서격자를 갖는 다포체가 있습니까?

---

없습니다. 부분순서집합의 뫼비우스 함수의 (2)에 의해 $a$에서 $b$까지의 값은 $3 - 1 = 2$입니다. 뫼비우스 함수의 값은 순서동형사상으로 옮겨도 같은데(그 항목의 (3)의 (ii)), (2)에 의해 면 순서격자에서는 $1$이나 $-1$만 나옵니다.
:::
