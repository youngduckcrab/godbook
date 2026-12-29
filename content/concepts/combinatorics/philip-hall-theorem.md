---
title: 필립 홀의 정리 (사슬을 세어 구하는 뫼비우스 함수)
title_en: Philip Hall's Theorem on the Möbius Function
aliases: [필립 홀의 정리, 뫼비우스 함수의 사슬 공식, Philip Hall's theorem, Hall's formula for the Möbius function]
kind: theorem
field: combinatorics
msc: ["06A07"]
level: undergrad
summary: 유한 부분순서집합의 뫼비우스 함수의 값은 x 에서 y 까지 엄격히 올라가는 열을 길이에 따라 세어, 길이가 짝수이면 더하고 홀수이면 뺀 것이다. 이분 그래프의 매칭에 관한 홀의 정리와는 다른 정리이다.
requires: [set, function, finite-set, number-of-elements-is-unique, partial-order, prime-power-divisors, ring, ring-examples, sum-over-a-finite-set-in-an-abelian-group, covering-relation-and-hasse-diagram, incidence-algebra, mobius-function-of-a-poset]
proof: full
sources:
  - ref: godsil-introduction-to-the-moebius-function
    loc: "5 Posets and Chains, Lemma 5.1 과 증명, Lemma 5.2 (P. Hall), p.7; 6 Simplicial Complexes, p.8"
    checked: original
    note: "Lemma 5.2 가 이 정리이며, Lemma 5.1 (c)를 다시 적은 것이다. Lemma 5.1 (a)는 제타 행렬에서 단위행렬을 뺀 것의 거듭제곱의 성분이 사슬의 개수라는 것이고, 이 항목은 그것을 입사대수 항목의 (4)로 인용한다. (c)의 증명은 제타 행렬의 역행렬을 그 거듭제곱들의 부호 붙은 합으로 펴는 것으로, 이 항목의 증명과 같은 길이다. 이 글은 6 에서 이 값을 단체 복합체의 오일러 지표로 읽는데 이 항목은 다루지 않는다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.5.4 Proposition 4.5.8 과 그 뒤의 문단, p.77; 4.5.3 의 제타 함수와 사슬 세기, p.74"
    checked: original
    note: "Proposition 4.5.8 은 최소 원소에서 최대 원소까지의 값에 대한 이 정리이다. 증명은 자세히 적지 않고, 앞의 다른 식과 같은 말이라는 것과 입사대수에서 바로 증명할 수도 있다는 것을 적는다. 이 항목의 증명은 뒤의 길이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[set|집합]], [[function|함수]]는 각 항목의 것이고, [[finite-set|유한집합]] $A$의 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 부분순서집합과 엄격한 부분 $\prec$는 [[partial-order|부분순서와 전순서]], 유한 부분순서집합은 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], $\mu_P$는 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 것이다. 정수의 거듭제곱 $(-1)^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이고, 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 $(\mathbb{Z}, +)$에서의 합이다.

$(P, \preceq)$가 공집합이 아닌 유한 부분순서집합이라 하자. $x \preceq y$인 $x, y \in P$와 정수 $k \ge 0$에 대하여
$$
x = x_0 \prec x_1 \prec \dots \prec x_k = y
$$
인 $P$의 원소의 열 $x_0, x_1, \dots, x_k$의 개수를 $c_k(x, y)$라 하자. $k$를 이런 열의 길이라 한다. $k = 0$이면 열은 $x_0$ 하나이므로 $c_0(x, y)$는 $x = y$이면 $1$, $x \ne y$이면 $0$이다.

그러면 $k \ge |P|$일 때 $c_k(x, y) = 0$이고
$$
\mu_P(x, y) = \sum_{k=0}^{|P|} (-1)^k\, c_k(x, y)
$$
이다. 여기서 $\sum_{k=0}^{|P|}$은 $0 \le k \le |P|$인 정수 $k$의 집합 위의 합이다.
:::

:::english
Sets and functions are as in their entries, and the number of elements $|A|$ of a finite set $A$ is as in the entry on its uniqueness. Partially ordered sets and the strict part $\prec$ are as in the entry on partial and total orders, finite partially ordered sets as in the entry on the covering relation and Hasse diagrams, and $\mu_P$ as in the entry on the Möbius function of a partially ordered set. The integer powers $(-1)^k$ are as in the entry on divisors of prime powers, and sums are sums in $(\mathbb{Z}, +)$ as in the entry on sums over a finite set with values in an abelian group.

Let $(P, \preceq)$ be a nonempty finite partially ordered set. For $x, y \in P$ with $x \preceq y$ and an integer $k \ge 0$, let $c_k(x, y)$ be the number of sequences $x_0, x_1, \dots, x_k$ of elements of $P$ with
$$
x = x_0 \prec x_1 \prec \dots \prec x_k = y.
$$
We call $k$ the length of such a sequence. If $k = 0$, the sequence consists of $x_0$ alone, so $c_0(x, y)$ is $1$ if $x = y$ and $0$ if $x \ne y$.

Then $c_k(x, y) = 0$ for $k \ge |P|$, and
$$
\mu_P(x, y) = \sum_{k=0}^{|P|} (-1)^k\, c_k(x, y).
$$
Here $\sum_{k=0}^{|P|}$ is the sum over the set of integers $k$ with $0 \le k \le |P|$.
:::

## 직관

뫼비우스 함수의 값은 점화식으로 하나씩 구할 수 있지만, 그 수가 무엇을 세는지는 점화식만 보아서는 알기 어렵습니다. 이 정리는 답을 줍니다. $x$에서 $y$로 올라가는 길을 모두 찾아, 걸음 수가 짝수인 길의 수에서 홀수인 길의 수를 뺀 것입니다. 걸음은 바로 위로 가지 않고 몇 칸을 건너뛰어도 되고, 반드시 올라가야 합니다.

까닭은 등비급수입니다. 제타 함수는 "제자리"를 뜻하는 $\delta_P$와 "올라가는 한 걸음"을 뜻하는 $\nu$의 합입니다. 그 역원은 $1 - \nu + \nu^2 - \cdots$이고, $\nu^k$의 값은 올라가는 $k$걸음의 길의 수입니다. 올라가는 길은 원소를 되풀이하지 않으므로 $|P|$걸음 이상은 갈 수 없고, 합은 유한한 곳에서 끝납니다.

이 식에서는 순서를 뒤집어도 값이 같다는 것이 바로 보입니다. 길을 거꾸로 읽으면 걸음 수가 같기 때문입니다.

## 증명

:::idea
$\nu = \zeta_P - \delta_P$는 대각선의 값이 $0$이다. 입사대수에서 $\delta_P + \nu$의 역원을 유한한 등비급수로 쓰고, $\nu^k$의 값이 $c_k$라는 것을 쓴다.
:::

:::hint
$\zeta_P = \delta_P + \nu$로 쓰고 $(\delta_P + \nu)^{-1}$을 펴 보세요.
:::

:::proof
$\operatorname{Inc}(P, \mathbb{Z})$에서 $\nu = \zeta_P - \delta_P$로 둔다. 모든 $x \in P$에서 $\nu(x, x) = 1 - 1 = 0$이다. [[incidence-algebra|입사대수]]의 (4)의 (ii)를 $R = \mathbb{Z}$([[ring-examples|환의 예]]의 (1))에 쓰면 $x \preceq y$인 모든 $x$, $y$와 정수 $k \ge 0$에서 $\nu^k(x, y) = c_k(x, y)$이다. $\mathbb{Z}$에서 정수 $n$의 $1$배는 $n$이기 때문이다. 입사대수의 (2)의 (i)에 의해 $k \ge |P|$이면 $\nu^k = 0$이므로 $c_k(x, y) = 0$이다.

$\zeta_P = \delta_P + \nu$이고 $\mu_P$는 $\zeta_P$의 역원이므로 입사대수의 (2)의 (ii)에 의해
$$
\mu_P = \sum_{k=0}^{|P|} (-1)^k \cdot \nu^k
$$
이다. $\operatorname{Inc}(P, \mathbb{Z})$의 덧셈은 값마다의 덧셈이므로, 원소를 $(x, y)$에서의 값으로 보내는 함수는 $(\mathbb{Z}, +)$로의 군 준동형이다. 양변의 $(x, y)$에서의 값을 읽으면([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)) 진술의 등식이다.
:::

## 예시와 반례

:::example[부분집합 네 개의 순서]
$P = \mathscr{P}(\{1, 2\})$에 포함을 순서로 주고 $x = \emptyset$, $y = \{1, 2\}$라 합시다. 길이가 $1$인 열은 $\emptyset \prec \{1, 2\}$ 하나, 길이가 $2$인 열은 가운데에 $\{1\}$이나 $\{2\}$를 끼운 둘이고 더 긴 열은 없습니다. $x \ne y$이므로 $c_0 = 0$입니다. 따라서 $\mu_P(x, y) = 0 - 1 + 2 = 1$입니다.
:::

:::example[원소가 셋인 사슬]
$P = \{1, 2, 3\}$에 수의 순서를 주고 $x = 1$, $y = 3$이라 하면 $c_1 = 1$이고, $2$를 거치는 열이 하나이므로 $c_2 = 1$입니다. $\mu_P(1, 3) = -1 + 1 = 0$입니다. 바로 위로 가는 열만 세면 $c_2$만 남아 답이 $1$이 되므로, 건너뛰는 열도 함께 세어야 합니다.
:::

:::counterexample[제자리걸음을 허락하고 세기]
$\prec$ 대신 $\preceq$로 이은 열을 세면 이 식을 쓸 수 없습니다. $P = \{1\}$이고 $x = y = 1$이면 $1 \preceq 1 \preceq \dots \preceq 1$인 열이 길이마다 하나씩 있어 $k = 0$부터 $1$까지 더하면 $1 - 1 = 0$이지만 $\mu_P(1, 1) = 1$입니다.
:::

## 확인 질문

:::check[$x \lessdot y$이면 이 정리는 어떤 값을 주는가?]
$x$와 $y$ 사이에 원소가 없으므로 올라가는 열은 $x \prec y$ 하나입니다. $c_1 = 1$이고 나머지는 $0$이어서 값은 $-1$입니다.
:::

:::check[사이에 서로 비교할 수 없는 원소가 $k$개 있을 때의 값 $k - 1$은 이 정리에서 어떻게 나오는가?]
길이가 $1$인 열이 하나, 길이가 $2$인 열이 $k$개이고 더 긴 열은 없으므로 $-1 + k$입니다.
:::
