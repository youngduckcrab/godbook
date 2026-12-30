---
title: 1차원 다양체의 경계점은 짝수 개
title_en: "A Compact One-Dimensional Manifold Has an Even Number of Boundary Points"
aliases: ["콤팩트 1차원 다양체의 분류", "경계점의 짝", "classification of compact 1-manifolds"]
kind: theorem
field: low-dimensional-topology
msc: ["57R50", "57N65"]
level: undergrad
summary: "콤팩트 1차원 다양체의 연결 성분은 유한 개이고 각각 원이나 닫힌구간과 미분동형이다. 경계점은 구간 성분마다 둘씩 짝을 이루므로 짝수 개이다. 짝끼리 부호가 반대인 수를 경계점마다 매기면 합은 0 이다."
requires: [closed-one-manifold-is-a-circle, one-manifold-with-boundary-is-an-interval, unit-speed-curves-in-a-one-manifold, manifold-with-boundary, components-of-a-manifold, connected-component, counting-by-fibres, sum-over-a-finite-set, number-of-elements-is-unique]
proof: full
sources:
  - ref: allcock-shivkumar-differential-topology
    loc: "Corollary 2.3.7 의 증명, p. 23. Proposition 2.5.2, Lemma 2.5.3 과 옆의 메모, p. 28–29. Lemma 2.6.2 와 그 앞 문단, p. 31"
    checked: original
    note: "출처는 분류에서 경계점이 하나뿐인 다양체는 없다는 것을 끌어내 쓰고(p. 23), 방향이 있는 콤팩트 1차원 다양체의 경계의 부호의 합이 0 이라는 것을 보조정리로 적는다(p. 31). (5)가 앞의 것이고, (4)는 방향을 쓰지 않고 짝끼리 값의 부호가 반대라는 가정만으로 적은 것이다. (3)의 짝은 그 가정을 적으려고 둔 것이다. 콤팩트 1차원 다양체의 경계점이 짝수 개라는 (2)는 p. 28 의 옆의 메모와 Proposition 2.5.2, Lemma 2.5.3 의 증명에서 쓰인다."
  - ref: benedetti-differential-topology
    loc: "9.4절 Compact 1-manifolds, Proposition 9.14 (p.188); 16장, Theorem 16.5 뒤의 글 (p.272)"
    checked: original
    note: "출처는 연결이라고 가정해도 된다고 적고 연결인 경우의 분류만 진술한다. (1)은 그것을 연결 성분마다 쓴 것이다. p.272 는 이 분류에서, 0차원 다양체가 콤팩트 다양체의 경계인 것은 정확히 점이 짝수 개일 때라는 것을 끌어낸다. 그 한쪽이 (2)이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
경계가 있는 다양체, 경계 $\operatorname{bdry} M$, 안쪽 벡터와 바깥쪽 벡터는 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, 연결 성분은 [[connected-component|연결 성분]]의 것이다. $M$ 안의 단위 속력 곡선과 $\mathbb{R}$의 부분집합에서 정의된 매끄러운 미분동형은 [[unit-speed-curves-in-a-one-manifold|1차원 다양체 안의 단위 속력 곡선]]의 것이고, 원소의 개수는 [[number-of-elements-is-unique|원소의 개수]]의 것이다. $N$은 자연수이고 $M \subseteq \mathbb{R}^N$은 경계가 있는 콤팩트 $1$차원 다양체이다. $M = \emptyset$이어도 되고 $\operatorname{bdry} M = \emptyset$이어도 된다. 다음이 성립한다.

1. (분류) $M$의 연결 성분은 유한 개이다. $C$가 $M$의 연결 성분이면 $C$는 $\mathbb{S}^1$과 매끄럽게 미분동형이거나 $[0, 1]$과 매끄럽게 미분동형이고, 둘 가운데 하나만 성립한다. 앞의 경우는 정확히 $C \cap \operatorname{bdry} M = \emptyset$일 때이고, 뒤의 경우에 $C \cap \operatorname{bdry} M$의 원소는 정확히 두 개이다.
2. (경계점의 개수) $\operatorname{bdry} M$은 유한집합이고, 그 원소의 개수는 $\operatorname{bdry} M$과 만나는 연결 성분의 개수의 두 배이다. 특히 경계점의 개수는 짝수이다.
3. (경계점의 짝) $p \in \operatorname{bdry} M$이면 $p$와 같은 연결 성분에 드는 $M$의 경계점 가운데 $p$가 아닌 것이 정확히 하나 있다. 이것을 $p$의 **짝**이라 하고 $p^*$로 쓴다. $p^* \ne p$이고 $(p^*)^* = p$이다. 또 양수 $\ell$과 $M$ 안의 단위 속력 곡선 $\gamma : [0, \ell] \to M$이 있어 $\gamma(0) = p$, $\gamma(\ell) = p^*$이고, $\gamma'(0)$은 안쪽 벡터, $\gamma'(\ell)$은 바깥쪽 벡터이며, $\gamma$는 $p$를 포함하는 연결 성분으로의 매끄러운 미분동형이다.
4. (부호의 합) $\sigma : \operatorname{bdry} M \to \mathbb{R}$가 함수이고 모든 $p \in \operatorname{bdry} M$에서 $\sigma(p^*) = -\sigma(p)$이면
   $$
   \sum_{p \in \operatorname{bdry} M} \sigma(p) = 0
   $$
   이다.
5. (하나뿐일 수 없다) 경계점이 정확히 하나인 콤팩트 $1$차원 다양체는 없다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a compact $1$-dimensional manifold with boundary. Both $M = \emptyset$ and $\operatorname{bdry} M = \emptyset$ are allowed.

1. (Classification) $M$ has finitely many connected components. Each component $C$ is smoothly diffeomorphic to $\mathbb{S}^1$ or to $[0, 1]$, and only one of the two holds. The first case occurs exactly when $C \cap \operatorname{bdry} M = \emptyset$, and in the second case $C \cap \operatorname{bdry} M$ has exactly two elements.
2. (Number of boundary points) $\operatorname{bdry} M$ is finite, and its number of elements is twice the number of components that meet $\operatorname{bdry} M$. In particular the number of boundary points is even.
3. (Partners) If $p \in \operatorname{bdry} M$, there is exactly one boundary point of $M$ other than $p$ in the component of $p$. It is called the **partner** of $p$ and written $p^*$. We have $p^* \ne p$ and $(p^*)^* = p$. There are also $\ell > 0$ and a unit-speed curve $\gamma : [0, \ell] \to M$ in $M$ with $\gamma(0) = p$ and $\gamma(\ell) = p^*$ such that $\gamma'(0)$ is inward, $\gamma'(\ell)$ is outward and $\gamma$ is a smooth diffeomorphism onto the component containing $p$.
4. (Sum of signs) If $\sigma : \operatorname{bdry} M \to \mathbb{R}$ is a function with $\sigma(p^*) = -\sigma(p)$ for all $p \in \operatorname{bdry} M$, then $\sum_{p \in \operatorname{bdry} M} \sigma(p) = 0$.
5. (Never just one) There is no compact $1$-dimensional manifold with exactly one boundary point.
:::

## 직관

콤팩트 $1$차원 다양체는 고리와 끈 몇 개가 서로 떨어져 놓여 있는 것입니다. 고리에는 끝이 없고 끈에는 끝이 둘 있으므로, 끝의 개수를 모두 세면 끈의 개수의 두 배입니다. 끈의 한쪽 끝을 보면 다른 쪽 끝이 어딘가에 꼭 있습니다. 이 단순한 셈이 "끝이 하나뿐인 것이 있다면 모순"이라는 꼴로 쓰입니다.

(4)는 짝수 개라는 것보다 조금 더 말합니다. 끈마다 한쪽 끝에 $+1$, 다른 쪽 끝에 $-1$을 적으면 전부 더한 값은 $0$입니다. 이를테면 끈을 따라 걷는 쪽을 정하고, 나가는 끝에는 $+1$, 들어오는 끝에는 $-1$을 적는 것입니다.

## 증명

:::idea
연결 성분은 유한 개이고 각각 콤팩트 연결 $1$차원 다양체이므로 앞의 두 분류 정리를 성분마다 쓴다. 경계점은 성분마다 없거나 둘이다. 합은 $p$를 $p^*$로 바꾸어도 그대로인데, 그때 부호가 뒤집힌다.
:::

:::hint
경계점마다 그것이 드는 성분을 적는 함수를 생각하라. 한 성분 위의 섬유의 원소는 몇 개인가?
:::

:::proof
**(1).** [[components-of-a-manifold|다양체의 연결 성분]]의 (3)에 의해 $M$의 연결 성분은 유한 개이고 각각 콤팩트이다. $C$가 연결 성분이면 $C$는 공집합이 아니고 연결이며, 같은 항목의 (2)에 의해 경계가 있는 $1$차원 다양체이고 $\operatorname{bdry} C = C \cap \operatorname{bdry} M$이다. $\operatorname{bdry} C = \emptyset$이면 [[closed-one-manifold-is-a-circle|경계가 없는 콤팩트 연결 1차원 다양체]]의 (3)에 의해 $C$는 $\mathbb{S}^1$과 미분동형이다. $\operatorname{bdry} C \ne \emptyset$이면 [[one-manifold-with-boundary-is-an-interval|경계가 있는 콤팩트 연결 1차원 다양체]]의 (3)과 (1)에 의해 $C$는 $[0, 1]$과 미분동형이고 $\operatorname{bdry} C$의 원소는 두 개이다. 거꾸로 $C$가 $\mathbb{S}^1$과 미분동형이면 앞의 (3)에 의해 $\operatorname{bdry} C = \emptyset$이고, $[0, 1]$과 미분동형이면 뒤의 (3)에 의해 $\operatorname{bdry} C \ne \emptyset$이므로, 둘이 함께 성립하지는 않는다.

**(2).** $\operatorname{bdry} M$과 만나는 연결 성분 전체의 집합을 $\mathcal{I}$라 하자. (1)에 의해 $\mathcal{I}$는 유한집합이다. 서로 다른 연결 성분은 만나지 않고 그 합집합은 $M$이므로, $p \in \operatorname{bdry} M$에서의 값이 $p$를 포함하는 연결 성분인 함수 $\operatorname{bdry} M \to \mathcal{I}$가 있다. $C \in \mathcal{I}$ 위의 섬유는 $C \cap \operatorname{bdry} M$이고 (1)에 의해 원소가 두 개이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $\operatorname{bdry} M$은 유한집합이고 원소의 개수는 $\mathcal{I}$의 원소의 개수의 두 배이다.

**(3).** $C$를 $p$를 포함하는 연결 성분이라 하자. $C \cap \operatorname{bdry} M$은 $p$를 원소로 갖는 원소 두 개짜리 집합이므로 $p$가 아닌 원소 $p^*$가 정확히 하나 있다. $p^*$를 포함하는 연결 성분도 $C$이고 그 안의 $p^*$가 아닌 경계점은 $p$이므로 $(p^*)^* = p$이다. 앞 항목 '경계가 있는 콤팩트 연결 1차원 다양체'의 (1)을 $C$와 $p$에 쓰면 $\ell$과 미분동형 $\gamma : [0, \ell] \to C$를 얻고, $\operatorname{bdry} C = \{p, \gamma(\ell)\}$이므로 $\gamma(\ell) = p^*$이다. $\gamma'(0)$과 $\gamma'(\ell)$은 $C$의 안쪽 벡터와 바깥쪽 벡터이다. $C$는 $M$에서 열린집합이므로 $T_pC = T_pM$이고, $\operatorname{bdry} C \subseteq \operatorname{bdry} M$이며 $C$ 안의 곡선은 $M$ 안의 곡선이다. 따라서 이 벡터들은 $M$의 안쪽 벡터와 바깥쪽 벡터이기도 하다($0$차원 다양체 $\operatorname{bdry} M$의 접공간은 $\{0_{\mathbb{R}^N}\}$이다).

**(4).** $p$에서의 값이 $p^*$인 함수 $\operatorname{bdry} M \to \operatorname{bdry} M$은 두 번 합성하면 항등함수이므로 전단사이다. 합을 $S$라 하면 [[sum-over-a-finite-set|유한집합 위의 합]]의 (3)과 (4)의 (i)에 의해
$$
\begin{aligned}
S &= \sum_{p \in \operatorname{bdry} M} \sigma(p^*) \\
&= \sum_{p \in \operatorname{bdry} M} (-\sigma(p)) = -S
\end{aligned}
$$
이고 $S = 0$이다.

**(5).** $1$은 짝수가 아니므로 (2)에 어긋난다.
:::

## 예시와 반례

:::example[고리 하나와 끈 둘]
$\mathbb{R}^2$에서 원 $\{x : \lVert x \rVert = 1\}$과 두 선분 $\{(t, 2) : 0 \le t \le 1\}$, $\{(t, 3) : 0 \le t \le 1\}$의 합집합을 $M$이라 합시다. $M$은 콤팩트 $1$차원 다양체이고 연결 성분은 세 개, 경계점은 $(0, 2)$, $(1, 2)$, $(0, 3)$, $(1, 3)$의 네 개입니다. $(0, 2)$의 짝은 $(1, 2)$이고 $(0, 3)$의 짝은 $(1, 3)$입니다. 원은 경계점의 개수에 아무것도 보태지 않습니다.
:::

:::counterexample[콤팩트가 아니면 홀수 개일 수 있다]
$\{te_1 : 0 \le t < 1\}$은 경계점이 하나인 경계가 있는 $1$차원 다양체입니다. 콤팩트가 아니므로 (5)에 어긋나지 않습니다. 콤팩트가 아니면 연결 성분이 무한히 많을 수도 있습니다. $\{te_1 : t \in \mathbb{R},\ t\text{는 정수가 아니다}\}$가 그렇습니다.
:::

:::counterexample[2차원에서는 짝수가 아닐 수 있다]
닫힌 원판의 경계는 원 하나입니다. 경계의 연결 성분의 개수를 세어도 $2$차원에서는 홀수가 나옵니다. (2)는 $1$차원 다양체에 대한 것입니다.
:::

## 확인 질문

:::check[콤팩트 1차원 다양체 $M$의 경계점을 빨강과 파랑으로 칠했다. 빨간 점이 홀수 개이면 파란 점은 몇 개일 수 있는가?]
홀수 개입니다. (2)에 의해 전체 개수가 짝수이기 때문입니다. 특히 파란 점이 적어도 하나 있습니다.
:::

:::check[(4)에서 $\sigma$의 값이 $1$과 $-1$뿐이면, 값이 $1$인 경계점과 $-1$인 경계점의 개수는 어떤 관계인가?]
같습니다. $\sigma(p) = 1$인 점의 짝에서 $\sigma$의 값은 $-1$이고 그 반대도 그러하므로 짝짓기가 두 집합 사이의 전단사를 줍니다. 합이 $0$이라는 것도 같은 말입니다.
:::
