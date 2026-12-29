---
title: 파노 매트로이드
title_en: The Fano Matroid
aliases: [파노 매트로이드, 파노 평면의 매트로이드, F7, Fano matroid, matroid of the Fano plane]
kind: proposition
field: combinatorics
msc: ["05B35", "51E20"]
level: undergrad
summary: 원소가 둘인 체 위의 3차원 공간에서 영이 아닌 벡터 일곱 개의 선형 매트로이드를 파노 매트로이드라 한다. 랭크가 3 이고 단순하며 기저가 28개, 원소가 셋인 회로가 7개이다. 이 매트로이드는 정확히 1 + 1 = 0 인 체 위에서만 표현 가능하고, 따라서 어떤 그래프에서도 나오지 않는다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, integers-modulo-n, field, finite-integral-domain-is-a-field, characteristic-of-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, number-of-subsets-of-given-size, matroid, bases-of-a-matroid, circuits-of-a-matroid, rank-function-of-a-matroid, closure-in-a-matroid, loops-and-parallel-elements, vector-matroid, graphic-matroid, graphic-matroid-is-linear]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.5 A few structural results, Non-representability, p.117–118 과 Figure 7.3 의 왼쪽 그림"
    checked: original
    note: "파노 매트로이드를 원소가 둘인 체 위의 3차원 공간의 영이 아닌 벡터 일곱 개로 정하고, 'representable over k if and only if char(k) = 2' 라고 증명 없이 적는다. 같은 0 과 1 의 벡터를 실수에서 읽은 매트로이드가 다른 것이라는 것도 바로 뒤에 있다. 반례 '같은 숫자를 실수로 읽으면 다른 매트로이드가 된다'와 같은 대상이고, 출처는 그 매트로이드가 표수가 2 가 아닌 체 위에서만 표현된다고 적는다. p.118 의 목록에는 그래프 매트로이드가 파노 매트로이드를 마이너로 갖지 않는다는 말도 있다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Section 4, Example 4.5, p.11–12 와 Figure 1; 6.1, p.22"
    checked: original
    note: "점 일곱과 직선 일곱의 그림으로 정하고, 표수가 2 인 체 위에서만 표현된다는 것을 증명 없이 적는다. 이 항목은 (2)를 표현하는 벡터의 스칼라배를 골라 계수를 맞추는 방법으로 증명한다. 같은 예에 가운데 직선을 뺀 매트로이드가 표수가 2 가 아닌 체 위에서만 표현된다는 말이 있고, p.22 에도 두 매트로이드가 다시 나온다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 독립과 종속, 매트로이드의 동형은 [[matroid]]의 것이고, 기저는 [[bases-of-a-matroid|매트로이드의 기저]], 회로는 [[circuits-of-a-matroid|매트로이드의 회로]], 랭크는 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 단순은 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]], 선형 매트로이드와 표현 가능은 [[vector-matroid|선형 매트로이드]], 그래프 매트로이드 $M(G)$는 [[graphic-matroid|그래프 매트로이드]]의 것이다. $\mathbb{Z}_2 = \{[0], [1]\}$은 원소가 $2$개인 [[field|체]]이고([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (2)), $\mathbb{Z}_2^3$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 것이다. $i, j, k \in \{0, 1\}$일 때 벡터 $([i], [j], [k]) \in \mathbb{Z}_2^3$을 세 숫자를 이어 $ijk$로 쓴다. 예를 들어 $110 = ([1], [1], [0])$이다.

$E = \mathbb{Z}_2^3 - \{000\}$이라 하자. $E$의 원소는 $100$, $010$, $001$, $110$, $101$, $011$, $111$의 일곱 개이다. $x$에서의 값이 $x$인 함수 $E \to \mathbb{Z}_2^3$의 선형 매트로이드를 **파노 매트로이드**(Fano matroid)라 하고 $F_7$로 쓴다. 다음이 성립한다.

1. (기저와 회로) $F_7$은 랭크가 $3$인 단순 매트로이드이다. 서로 다른 $x, y, z \in E$에 대하여 $\{x, y, z\}$가 종속인 것은 정확히 $x + y + z = 000$일 때이고, 그런 부분집합은 다음 일곱 개이다. 이것이 $F_7$의 크기가 $3$인 회로의 전부이다.
   $$
   \begin{gathered}
   \{100, 010, 110\}, \\
   \{100, 001, 101\}, \\
   \{010, 001, 011\}, \\
   \{100, 011, 111\}, \\
   \{010, 101, 111\}, \\
   \{001, 110, 111\}, \\
   \{110, 101, 011\}
   \end{gathered}
   $$
   기저는 $28$개이다.
2. (표현 가능한 체) $K$가 체라 하자. $F_7$이 $K$ 위에서 표현 가능한 것은 정확히 $K$에서 $1 + 1 = 0$일 때, 곧 $K$의 [[characteristic-of-a-ring|표수]]가 $2$일 때이다.
3. (그래프에서 나오지 않는다) $F_7$은 어떤 그래프 $G$의 $M(G)$와도 동형이 아니다.
:::

:::english
Matroids, independent and dependent sets and isomorphisms of matroids are as in the entry on matroids; bases, circuits, the rank, simple matroids, vector matroids and representability, and the graphic matroid $M(G)$ are as in their entries. $\mathbb{Z}_2 = \{[0], [1]\}$ is the field with $2$ elements, and $\mathbb{Z}_2^3$ is as in the entry on vector spaces over a field. For $i, j, k \in \{0, 1\}$ we write the vector $([i], [j], [k]) \in \mathbb{Z}_2^3$ as $ijk$, putting the three digits together. For example, $110 = ([1], [1], [0])$.

Let $E = \mathbb{Z}_2^3 - \{000\}$. The elements of $E$ are the seven vectors $100$, $010$, $001$, $110$, $101$, $011$, $111$. The vector matroid of the function $E \to \mathbb{Z}_2^3$ whose value at $x$ is $x$ is called the **Fano matroid** and is written $F_7$. The following hold.

1. (Bases and circuits) $F_7$ is a simple matroid of rank $3$. For distinct $x, y, z \in E$, the set $\{x, y, z\}$ is dependent exactly when $x + y + z = 000$, and such subsets are the following seven. These are all the circuits of $F_7$ of size $3$.
   $$
   \begin{gathered}
   \{100, 010, 110\}, \\
   \{100, 001, 101\}, \\
   \{010, 001, 011\}, \\
   \{100, 011, 111\}, \\
   \{010, 101, 111\}, \\
   \{001, 110, 111\}, \\
   \{110, 101, 011\}
   \end{gathered}
   $$
   There are $28$ bases.
2. (Fields over which it is representable) Let $K$ be a field. Then $F_7$ is representable over $K$ exactly when $1 + 1 = 0$ in $K$, that is, when the characteristic of $K$ is $2$.
3. (It does not come from a graph) $F_7$ is not isomorphic to $M(G)$ for any graph $G$.
:::

## 직관

일곱 원소를 점, 합이 $0$인 세 원소의 모임을 직선이라 부르면 점 일곱 개와 직선 일곱 개로 된 그림을 얻습니다. 어느 두 점도 정확히 한 직선 위에 있습니다. 두 점 $x$, $y$를 지나는 직선의 셋째 점은 $x + y$이기 때문입니다. 이 그림을 파노 평면이라 부르기도 하고, 유한 사영평면 가운데 가장 작은 것입니다.

$F_7$은 이 그림에서 "세 점이 한 직선 위에 있는가"만 기억합니다. 이 무늬를 다른 체의 벡터로 다시 그릴 수 있는지가 (2)의 물음입니다. 네 벡터 $100$, $010$, $001$, $111$의 자리를 정하면 나머지 세 점의 자리는 두 직선의 교점으로 저절로 정해집니다. 그렇게 정해진 세 점이 다시 한 직선 위에 있어야 한다는 마지막 조건이 $1 + 1 = 0$을 요구합니다. 실수 위에서는 이 마지막 직선이 휘어 버립니다.

## 증명

:::idea
$\mathbb{Z}_2$의 스칼라는 둘뿐이므로 종속 관계는 "몇 개를 더하면 $000$"이라는 꼴뿐이다. (2)에서 표현이 주어지면 벡터에 스칼라를 곱해 $111$의 벡터가 앞의 셋의 합이 되게 맞춘다. 그러면 나머지 세 벡터가 두 개씩의 합의 스칼라배로 정해지고, 마지막 회로가 $1 + 1 = 0$을 준다.
:::

:::hint
(2)에서 $w_{110}$은 $w_{100}$, $w_{010}$의 일차결합이면서 $w_{001}$, $w_{111}$의 일차결합입니다. 두 표현의 계수를 견주어 보십시오.
:::

:::hint
$p(a + b) + q(a + c) + s(b + c) = 0$이고 $a$, $b$, $c$가 일차독립이면 $p$, $q$, $s$ 사이에 어떤 식이 성립합니까?
:::

:::proof
**(1)의 증명.** $\mathbb{Z}_2$의 원소는 $[0]$과 $[1]$이고 모든 $x \in \mathbb{Z}_2^3$에서 $x + x = 000$이다. $x, y \in E$가 서로 다르면 $x \ne 000$, $y \ne 000$이고 $x + y \ne 000$이므로, 계수가 모두 $[0]$은 아닌 일차결합은 $000$이 아니다. 따라서 $E$의 부분집합 가운데 크기가 $2$ 이하인 것은 모두 독립이고, [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (4)에 의해 $F_7$은 단순하다. $x, y, z \in E$가 서로 다르면, 계수가 $[1]$인 것이 하나나 둘인 일차결합은 $000$이 아니므로 $\{x, y, z\}$가 종속인 것은 $x + y + z = 000$인 것과 같다. $100$, $010$, $001$은 $\mathbb{Z}_2^3$의 표준기저이므로([[basis-over-a-field|체 위의 기저와 좌표]]의 (4)) $E$의 벡터가 생성하는 부분공간의 차원은 $3$이고, [[vector-matroid|선형 매트로이드]]의 (3)의 (i)에 의해 랭크는 $3$이다.

적힌 일곱 부분집합은 서로 다르고, 각각의 세 원소를 더하면 $000$이다. 거꾸로 이런 부분집합이 이뿐임을 보인다. $x \ne y$이면 $x + y + z = 000$인 $z$는 $x + y$ 하나이므로, 합이 $000$인 서로 다른 두 부분집합은 원소를 둘 이상 함께 갖지 않는다. 따라서 적힌 일곱 부분집합에 들어 있는 크기 $2$인 부분집합은 모두 $7 \cdot 3 = 21$개이고, 이것은 $E$의 크기 $2$인 부분집합의 개수 $C(7, 2) = 21$과 같다([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]). $\{x, y, z\}$가 서로 다른 세 원소로 되어 있고 합이 $000$이면 $\{x, y\}$는 적힌 일곱 개 가운데 하나에 들어 있고, 그 셋째 원소도 $x + y = z$이다. 크기가 $2$ 이하인 부분집합이 독립이므로 크기 $3$인 종속집합은 회로이다. 기저는 크기가 $3$인 독립집합이므로 $C(7, 3) - 7 = 35 - 7 = 28$개이다.

**(2)의 증명.** *$K$에서 $1 + 1 = 0$이라 하자.* $\theta : \mathbb{Z}_2 \to K$를 $\theta([0]) = 0$, $\theta([1]) = 1$로 정하면 $1 + 1 = 0$이므로 $\theta$는 합과 곱을 보존한다. $\Theta : \mathbb{Z}_2^3 \to K^3$을 성분마다 $\theta$를 쓰는 함수라 하면 $\Theta(x + y) = \Theta(x) + \Theta(y)$이고 $\Theta(\gamma x) = \theta(\gamma)\Theta(x)$이다. $w_x = \Theta(x)$인 함수 $w : E \to K^3$의 선형 매트로이드가 $F_7$임을 보인다.

- 서로 다른 $x, y \in E$에서 $w_x$, $w_y$는 영벡터가 아니다. $w_y = \lambda w_x$라고 가정하면 $\lambda \ne 0$이고, $w_x$의 값이 $1$인 성분을 보면 $\lambda$는 $w_y$의 성분이므로 $\lambda = 1$이다. $\theta$는 단사이므로 $x = y$가 되어 모순이다. 따라서 $\{x, y\}$는 $w$에 관하여 일차독립이고, 크기가 $1$ 이하인 부분집합도 그렇다.
- 서로 다른 $x, y, z \in E$에 대하여 $x + y + z = 000$이면 $w_x + w_y + w_z = 0$이므로 일차종속이다. $x + y + z \ne 000$이면 (1)에 의해 $x$, $y$, $z$는 일차독립이고 $\dim \mathbb{Z}_2^3 = 3$이므로 기저이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)). 따라서 $100$, $010$, $001$은 이 셋의 일차결합이다. $\Theta$를 쓰면 $K^3$의 표준기저의 세 벡터가 $w_x$, $w_y$, $w_z$의 일차결합이다. 곧 이 셋은 $K^3$을 생성하고, 같은 (3)에 의해 일차독립이다.
- 크기가 $4$ 이상인 부분집합은 $\dim_K K^3 = 3$이므로 일차종속이고, $F_7$에서도 종속이다.

따라서 $F_7$은 $K$ 위에서 표현 가능하다.

*거꾸로 $K$ 위의 유한차원 벡터공간 $V$로의 함수 $w$로 $F_7 = M(w)$라 하자.* $a = w_{100}$, $b = w_{010}$, $c = w_{001}$은 일차독립이고, 랭크가 $3$이므로 [[vector-matroid|선형 매트로이드]]의 (3)의 (ii)에 의해 모든 $w_x$는 $a$, $b$, $c$의 일차결합이다. $w_{111} = \alpha a + \beta b + \gamma c$로 쓰자. $\alpha = 0$이면 $\{010, 001, 111\}$이 종속이 되는데 $010 + 001 + 111 = 100 \ne 000$이므로 모순이다. 같은 방법으로 $\beta \ne 0$, $\gamma \ne 0$이다. 같은 항목의 (4)의 (ii)에 의해 $w_{100}$, $w_{010}$, $w_{001}$을 $\alpha a$, $\beta b$, $\gamma c$로 바꾸어도 선형 매트로이드가 같으므로, 처음부터 $w_{111} = a + b + c$라 해도 된다.

$\{100, 010, 110\}$과 $\{001, 111, 110\}$은 회로이고 크기 $2$인 부분집합은 독립이므로 $110$은 $\{100, 010\}$의 폐포와 $\{001, 111\}$의 폐포에 속한다. 따라서 $w_{110} = \lambda a + \mu b$이고
$$
\begin{aligned}
w_{110} &= \nu c + \rho(a + b + c) \\
&= \rho a + \rho b + (\nu + \rho)c
\end{aligned}
$$
인 스칼라가 있다. $a$, $b$, $c$가 일차독립이므로 $\lambda = \mu = \rho$이고 $w_{110} = \rho(a + b)$이다. $110$이 고리가 아니므로 $\rho \ne 0$이다. $\{100, 001, 101\}$과 $\{010, 111, 101\}$, 그리고 $\{010, 001, 011\}$과 $\{100, 111, 011\}$에 같은 논법을 쓰면 $w_{101}$은 $a + c$의, $w_{011}$은 $b + c$의 $0$이 아닌 스칼라배이다. 다시 (4)의 (ii)에 의해 스칼라를 모두 $1$로 바꾸어도 된다.

$\{110, 101, 011\}$은 종속이므로 모두 $0$은 아닌 $p, q, s \in K$가 있어
$$
p(a + b) + q(a + c) + s(b + c) = 0
$$
이다. $a$, $b$, $c$의 계수를 보면 $p + q = 0$, $p + s = 0$, $q + s = 0$이다. $q = s = -p$이고 $q + s = -(1 + 1)p = 0$이다. $p = 0$이면 $q = s = 0$이 되어 모순이므로 $p \ne 0$이고, 따라서 $1 + 1 = 0$이다.

$1 + 1 = 0$인 것이 표수가 $2$인 것과 같다는 것은 [[characteristic-of-a-ring|환의 표수]]의 (1)과 (6)이다.

**(3)의 증명.** $\mathbb{R}$에서 $1 + 1 \ne 0$이므로 (2)에 의해 $F_7$은 $\mathbb{R}$ 위에서 표현 가능하지 않다. [[graphic-matroid-is-linear|그래프 매트로이드의 벡터 표현]]의 (3)에 의해 $F_7$은 어떤 $M(G)$와도 동형이 아니다.
:::

## 예시와 반례

:::example[크기가 넷인 회로]
$\{100, 010, 001, 111\}$은 네 원소를 모두 더하면 $000$이므로 종속이고, 어느 셋을 더해도 $000$이 아니므로 크기 $3$인 부분집합은 모두 독립입니다. 곧 이것은 크기가 $4$인 회로입니다. 직선의 여집합이 이런 모양입니다. 이 집합의 여집합은 직선 $\{110, 101, 011\}$입니다.
:::

:::example[원소가 넷인 체]
원소가 $4$개인 체에서도 $1 + 1 = 0$이므로 $F_7$은 그 위에서 표현 가능합니다. 중요한 것은 체의 원소의 개수가 $2$라는 것이 아니라 $1 + 1 = 0$이라는 것입니다.
:::

:::counterexample[같은 숫자를 실수로 읽으면 다른 매트로이드가 된다]
일곱 벡터의 $0$과 $1$을 실수로 읽어 $\mathbb{R}^3$의 벡터로 봅시다. $(1, 1, 0) + (1, 0, 1) = (2, 1, 1)$은 $(0, 1, 1)$과 다르고, 실제로 $(1, 1, 0)$, $(1, 0, 1)$, $(0, 1, 1)$은 일차독립입니다. 나머지 여섯 직선은 그대로 종속이므로 기저가 $29$개인 다른 매트로이드를 얻습니다.
:::

## 확인 질문

:::check[$F_7$에서 $\{100, 111\}$의 폐포는?]
$\{100, 111, 011\}$입니다. 두 점을 지나는 직선이며, $100 + 111 = 011$이 셋째 점입니다. 여기에 $000$은 $E$의 원소가 아니므로 들어가지 않습니다.
:::

:::check[표수가 $3$인 체 위에서 $F_7$이 표현 가능한가?]
아닙니다. 표수가 $3$이면 $1 + 1 \ne 0$입니다. $1 + 1 = 0$이면 $1 = 1 + 1 + 1 = 0$이 되기 때문입니다.
:::
