---
title: 제곱의 크기와 정렬
title_en: "Sizes of Squares and Well-Orderability"
aliases: [타르스키의 정리, 제곱과 선택 공리, "Tarski's theorem on squares"]
kind: theorem
field: logic-foundations
msc: ["03E25", "03E10"]
level: undergrad
proof: full
summary: "집합 A 와 H(A) 를 서로소로 합친 집합에 A × H(A) 가 단사로 들어가면 A 를 정렬할 수 있다는 것을 증명한다. 이것으로 모든 무한집합이 자기 제곱과 크기가 같다는 문장이 선택 공리와 서로 같다는 것을 얻는다."
requires: [hartogs-theorem, comparing-cardinalities, equal-cardinality, well-ordered-set, finite-set, choice-function, comparability-implies-well-orderability, subset-of-finite-set, well-orders-of-products-and-sums, square-of-an-infinite-well-orderable-set, choice-and-well-ordering-equivalence, properties-of-cardinality-comparison]
sources:
  - ref: halbeisen-shelah-cardinals-without-choice
    loc: "Proposition 4.1 (2)와 Proposition 4.2 의 증명, p.5–6"
    checked: original
    note: "출처는 모든 무한 기수 m 에서 m = m² 이라는 문장이 선택 공리와 동치라는 것을 타르스키가 1924년에 증명한 것으로 적고 증명은 다른 문헌으로 넘긴다. Proposition 4.2 의 증명에는 m + ℵ(m) = m · ℵ(m) 이면 m < ℵ(m) 이라는 타르스키의 관계를 m + ℵ(m) 의 제곱에 쓰는 길이 있다. (1)이 그 관계에 해당하고, (3)의 증명이 그 길이다. (1)의 증명은 이 사이트가 썼다."
  - ref: open-logic-project-text
    loc: "Hartogs' Lemma 와 비교 가능성 정리, content/set-theory/choice/hartogs.tex:12–74"
    checked: original
    note: "출처는 모든 두 집합의 크기를 비교할 수 있다는 것에서, A 로 단사로 들어가지 못하는 서수를 A 와 견주어 A 의 정렬을 얻는다. (1)의 증명도 하르톡스 정리를 같은 자리에서 쓴다."
  - ref: mathlib4-set-theory
    loc: "mul_eq_self, SetTheory/Cardinal/Arithmetic.lean:42"
    checked: original
    note: "모든 무한 기수 c 에서 c · c = c 라는 정리이다. 출처는 선택 공리를 쓰며, 크기가 c 인 집합의 가장 짧은 정렬을 잡아 증명한다. (3)의 (가)에서 (나)로 가는 방향에 대응한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$H(A)$와 그 순서는 [[hartogs-theorem|하르톡스 정리]]의 것이고, 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], 무한집합은 [[finite-set|유한집합과 원소의 개수]], 선택 공리는 [[choice-function|선택함수]]의 것이다. $A$를 집합이라 하고, 꼬리표를 붙여 $A$와 $H(A)$를 서로소로 합친 집합을
$$
T = (A \times \{0\}) \cup (H(A) \times \{1\})
$$
로 쓴다. 다음이 성립한다.

1. (곱이 합에 들어가면) $|A \times H(A)| \le |T|$이면 $A$를 정렬할 수 있고 $|A| < |H(A)|$이다. 여기서는 $A$가 무한집합이라고 가정하지 않는다.
2. (무한집합 하나에서) $A$가 무한집합이면 다음 셋은 서로 같다.
   - (가) $A$를 정렬할 수 있다.
   - (나) $|A \times H(A)| \le |T|$이다.
   - (다) $|T \times T| = |T|$이다.
3. (전역 꼴) 다음 두 문장은 서로 같다. 곧 한쪽을 받아들이면 다른 쪽을 증명할 수 있다.
   - (가) 선택 공리: 모든 집합에 선택함수가 있다.
   - (나) 모든 무한집합 $B$에서 $|B \times B| = |B|$이다.

   이 사이트는 두 문장 가운데 어느 것도 받아들이지 않는다.
:::

:::english
$H(A)$ and its order, the notation for sizes, well-orderability, infinite sets and the axiom of choice are as in the earlier entries. Let $A$ be a set, and write
$$
T = (A \times \{0\}) \cup (H(A) \times \{1\})
$$
for the tagged disjoint union of $A$ and $H(A)$. The following hold.

1. (If the product fits into the sum) If $|A \times H(A)| \le |T|$, then $A$ is well-orderable and $|A| < |H(A)|$. Here $A$ is not assumed to be infinite.
2. (For a single infinite set) If $A$ is an infinite set, then the following three are equivalent.
   - (a) $A$ is well-orderable.
   - (b) $|A \times H(A)| \le |T|$.
   - (c) $|T \times T| = |T|$.
3. (Global form) The following two sentences are equivalent; that is, if one is accepted, the other can be proved.
   - (a) The axiom of choice: every set has a choice function.
   - (b) $|B \times B| = |B|$ for every infinite set $B$.

   This site accepts neither of the two sentences.
:::

## 직관

$A$와 $H(A)$를 두 색의 구슬이라고 합시다. $T$는 두 색의 구슬을 한 통에 담은 것이고, $A \times H(A)$는 $A$의 원소마다 $H(A)$만큼 긴 줄이 하나씩 있는 표입니다. 이 표를 통 $T$에 겹치지 않게 넣었다고 합시다. 한 줄은 $H(A)$만큼 길어서 $A$ 색 구슬만으로는 다 받을 수 없습니다. 이것이 하르톡스 정리입니다. 그래서 줄마다 $H(A)$ 색 구슬을 적어도 하나 씁니다. $H(A)$는 정렬되어 있으므로 줄마다 가장 작은 것을 고를 수 있고, 겹치지 않게 넣었으므로 다른 줄은 다른 구슬을 고릅니다. 이렇게 $A$의 원소가 서수로 번호를 받습니다.

비유가 맞지 않는 곳은 개수입니다. 구슬은 유한 개라 넣기 전에 셀 수 있지만, 여기서는 $A$의 크기를 미리 알 수 없고 넣는 방법이 있다는 것만 압니다.

## 증명

:::idea
$A \times H(A)$에서 $T$로의 단사를 $a$마다의 줄로 나누어 봅니다. 줄 하나가 $A \times \{0\}$ 안에만 머물면 $H(A)$에서 $A$로의 단사가 생기므로 그럴 수 없습니다. 줄마다 $H(A) \times \{1\}$에 닿는 가장 작은 서수를 적으면 $A$에서 $H(A)$로의 단사입니다. 전역 꼴은 $B = T$로 두고 이것을 씁니다.
:::

:::hint
$h : A \times H(A) \to T$가 단사이고 $a \in A$일 때, 모든 $\alpha \in H(A)$에서 $h(a, \alpha)$의 둘째 성분이 $0$일 수 있을까요?
:::

:::hint
(2)의 (다)에서 (나)로 갈 때, 순서쌍 $(a, \alpha)$를 $T$의 원소 두 개의 순서쌍으로 바꾸어 봅니다.
:::

:::proof
**1의 증명.** $h : A \times H(A) \to T$를 단사라 하자. $a \in A$에 대하여
$$
\begin{aligned}
E_a = \{&\beta \in H(A) : \\
&h(a, \alpha) = (\beta, 1) \text{인} \\
&\alpha \in H(A) \text{가 있다}\}
\end{aligned}
$$
라 하자. $E_a = \emptyset$이라 하면 모든 $\alpha \in H(A)$에서 $h(a, \alpha) \in A \times \{0\}$이므로, $h(a, \alpha) = (p(\alpha), 0)$인 $p(\alpha) \in A$가 하나씩 정해진다. $p(\alpha) = p(\alpha')$이면 $h(a, \alpha) = h(a, \alpha')$이고 $h$가 단사이므로 $\alpha = \alpha'$이다. 곧 $p : H(A) \to A$는 단사이다. 이것은 [[hartogs-theorem|하르톡스 정리]]의 (3)에 어긋난다. 따라서 $E_a \ne \emptyset$이다.

하르톡스 정리의 (1)에 의해 $H(A)$는 정렬집합이므로 $m(a) = \min E_a$로 함수 $m : A \to H(A)$를 정한다. $m(a) = m(a') = \beta$이면 $h(a, \alpha) = (\beta, 1) = h(a', \alpha')$인 $\alpha, \alpha' \in H(A)$가 있고, $h$가 단사이므로 $a = a'$이다. 따라서 $m$은 단사이고 $|A| \le |H(A)|$이다. [[comparability-implies-well-orderability|크기 비교 가능성과 정렬]]의 (1)에 의해 $A$를 정렬할 수 있고 $|A| < |H(A)|$이다.

**2의 증명.** $A$를 무한집합이라 하자. $a$에 $(a, 0)$을 대응시키는 함수는 $A$에서 $T$로의 단사이다. $T$가 유한집합이면 그 부분집합 $A \times \{0\}$도 유한집합이고([[subset-of-finite-set|유한집합의 부분집합]]의 (1)), $A$는 이것과 크기가 같으므로 [[finite-set|유한집합과 원소의 개수]]의 (F3), (F4)에 의해 유한집합이 되어 모순이다. 따라서 $T$는 무한집합이다.

(가)를 가정하자. $A$ 위의 정렬 순서를 하나 잡는다. $H(A)$는 정렬집합이므로 [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (2)에 의해 $T$에 정렬 순서가 있다. $T$는 정렬할 수 있는 무한집합이므로 [[square-of-an-infinite-well-orderable-set|정렬할 수 있는 무한집합의 제곱]]의 (2)에 의해 $|T \times T| = |T|$, 곧 (다)이다.

(다)를 가정하자. $(a, \alpha) \in A \times H(A)$에 $((a, 0), (\alpha, 1)) \in T \times T$를 대응시키는 함수는 단사이다. 따라서 $|A \times H(A)| \le |T \times T|$이고, (다)와 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (1), (3)에 의해 (나)를 얻는다.

(나)를 가정하면 (1)에 의해 (가)이다.

**3의 증명.** (가)를 가정하면 [[choice-and-well-ordering-equivalence|선택 공리와 정렬 정리의 동치]]의 (4)에 의해 모든 집합을 정렬할 수 있다. 따라서 무한집합 $B$마다 [[square-of-an-infinite-well-orderable-set|정렬할 수 있는 무한집합의 제곱]]의 (2)에 의해 $|B \times B| = |B|$이다.

(나)를 가정하고 $A$를 집합이라 하자. $A$가 유한집합이면 [[choice-function|선택함수]]의 (4)에 의해 $A$에 선택함수가 있다. $A$가 무한집합이면 (2)의 증명의 첫 문단에 의해 $T$는 무한집합이므로 $B = T$로 둔 (나)에서 $|T \times T| = |T|$이다. (2)에 의해 $A$를 정렬할 수 있고, [[choice-and-well-ordering-equivalence|선택 공리와 정렬 정리의 동치]]의 (1)에 의해 $A$에 선택함수가 있다. 따라서 선택 공리가 성립한다.
:::

## 예시와 반례

:::example[$A = \mathbb{N}$일 때의 $T$]
$\mathbb{N}$은 정렬할 수 있는 무한집합이므로 (2)에 의해 $\mathbb{N} \times H(\mathbb{N})$은 $T = (\mathbb{N} \times \{0\}) \cup (H(\mathbb{N}) \times \{1\})$에 단사로 들어갑니다. 증명의 함수 $m$은 자연수마다 가산 서수를 하나씩 서로 다르게 붙입니다. 예컨대 단사 $h$가 모든 $(n, \alpha)$를 $(\beta, 1)$ 꼴로만 보내면 $m(n)$은 $n$번째 줄에 쓰인 $\beta$ 가운데 가장 작은 것입니다.
:::

:::counterexample[유한집합에서 (2)의 (가)와 (나)]
$A = \{1, 2\}$이면 $H(A)$의 원소는 $0$, $1$, $2$ 셋입니다. $T$의 원소는 $2 + 3 = 5$개이고 $A \times H(A)$의 원소는 $2 \cdot 3 = 6$개이므로 (나)는 거짓입니다. 그러나 $A$는 유한집합이라 정렬할 수 있습니다. 그래서 (2)에는 $A$가 무한집합이라는 가정이 있습니다. (1)은 "(나)이면 정렬할 수 있다"는 쪽만 말하므로 이 예와 어긋나지 않습니다.
:::

:::counterexample[자기 자신의 제곱만 알 때]
[[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (5)에 의해 $|\mathbb{R} \times \mathbb{R}| = |\mathbb{R}|$입니다. 이 증명은 $\mathbb{R}$의 정렬을 쓰지 않습니다. 이 등식에서 (2)로 $\mathbb{R}$을 정렬할 수는 없습니다. (2)의 (다)는 $A$ 자신의 제곱이 아니라 $A$와 $H(A)$를 합친 $T$의 제곱에 관한 등식입니다.
:::

## 역사와 맥락

할바이젠과 셸라흐의 논문은 "모든 무한 기수 $\mathfrak{m}$에서 $\mathfrak{m} = \mathfrak{m}^2$"이 선택 공리와 동치라는 것을 타르스키가 1924년에 증명했다고 적습니다. 같은 자리에는 기수의 합과 곱에 관한 다른 동치들도 함께 적혀 있습니다.

## 확인 질문

:::check[(1)의 증명에서 $E_a$의 원소를 고를 때 선택 공리가 필요하지 않은 까닭은 무엇인가?]
$E_a$가 $H(A)$의 부분집합이고 $H(A)$에는 이미 정해진 정렬이 있기 때문입니다. $a$마다 $E_a$의 최소 원소를 고르면 되므로 고르는 규칙이 식 하나로 주어집니다.
:::

:::check[(3)의 (나)를 무한집합 $A$ 하나에만 가정하면 $A$를 정렬할 수 있다고 할 수 있는가?]
이 증명으로는 그렇게 말할 수 없습니다. $A$를 정렬하려면 $A$ 자신이 아니라 $T = (A \times \{0\}) \cup (H(A) \times \{1\})$의 제곱에 관한 등식을 씁니다. (나)가 모든 무한집합에 관한 문장이어서 $B = T$로 둘 수 있습니다.
:::
