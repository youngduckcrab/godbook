---
title: 시에르핀스키의 평면 분할
title_en: "Sierpiński's Decomposition of the Plane"
aliases: [시에르핀스키 분할, 연속체 가설과 평면의 분할, Sierpinski decomposition]
kind: theorem
field: logic-foundations
msc: ["03E50"]
level: undergrad
proof: full
summary: "ℝ 을 정렬할 수 있다고 가정하면, 가산 서수 전체와 실수 전체의 크기가 같다는 것은 평면 ℝ × ℝ 이 가로 단면이 모두 가산인 집합과 세로 단면이 모두 가산인 집합의 합집합이라는 것과 서로 같다는 것을 증명한다."
requires: [continuum-hypothesis, countably-infinite-set, cartesian-product, set-operations, well-ordered-set, comparing-cardinalities, countable-ordinals, countable-ordinals-and-the-reals, operations-on-countable-sets, unions-of-subsets-of-a-well-ordered-set, cantor-bernstein-theorem]
sources:
  - ref: tornquist-weiss-ch-equivalents
    loc: "1절, p.1; Theorem 3.1 과 그 증명, p.6"
    checked: original
    note: "출처는 CH 가 평면을 'each horizontal section of A is countable, and each vertical section of B is countable' 인 두 집합 A, B 의 합집합으로 쓸 수 있다는 것과 동치임을 시에르핀스키의 결과로 적고, 이런 동치에서 CH 로부터의 방향은 대개 앞부분이 가산인 실수의 정렬을 쓴다고 설명한다. p.1 은 이 동치를 증명 없이 적는다. Theorem 3.1 은 Σ¹₂ 집합에 관한 짝이고, 그 증명의 (2)에서 (3)으로 가는 부분은 앞부분이 가산인 순서 < 에서 두 집합을 {(x, y) : y < x} 와 {(x, y) : x ≤ y} 로 잡는다. (1)의 구성과 같은 방법이다. (2)의 증명은 이 사이트가 썼다. 선택 공리를 받아들이지 않으므로 ℝ 의 정렬을 (2)의 가정에 드러냈다."
  - ref: mathlib4-set-theory
    loc: "exists_rel_mk_fibers_lt, SetTheory/Cardinal/Arithmetic.lean:380–384"
    checked: original
    note: "출처는 무한집합 α 마다 관계 r 이 있어, x 마다 r(x, y) 가 아닌 y 전체와 y 마다 r(x, y) 인 x 전체의 크기가 모두 α 보다 작다는 것을 정렬의 < 로 증명한다. (1)의 증명의 구성과 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
문장 (CHω), 곧 "$|H(\mathbb{N})| = |\mathbb{R}|$이다"는 [[continuum-hypothesis|연속체 가설]]의 것이고, 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 곧 유한집합과 공집합도 가산이다. $\mathbb{R} \times \mathbb{R}$은 [[cartesian-product|곱집합]], 합집합은 [[set-operations|집합 연산]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], 크기의 표기는 [[comparing-cardinalities|크기의 비교]]의 것이다.

**시에르핀스키 분할.** $\mathbb{R} \times \mathbb{R}$의 부분집합 $A$, $B$의 순서쌍 $(A, B)$가 **시에르핀스키 분할**(Sierpiński decomposition)인 것은 정확히 다음 셋이 모두 성립할 때이다. $A$와 $B$가 서로소일 것은 요구하지 않는다.

- (가) $A \cup B = \mathbb{R} \times \mathbb{R}$이다.
- (나) (가로 단면) 모든 $y \in \mathbb{R}$에서 $\{x \in \mathbb{R} : (x, y) \in A\}$는 가산이다.
- (다) (세로 단면) 모든 $x \in \mathbb{R}$에서 $\{y \in \mathbb{R} : (x, y) \in B\}$는 가산이다.

다음이 성립한다.

1. (CHω)가 성립하면 시에르핀스키 분할이 있다.
2. $\mathbb{R}$을 정렬할 수 있고 시에르핀스키 분할이 있으면 (CHω)가 성립한다.
3. (CHω)가 성립하는 것은 정확히 $\mathbb{R}$을 정렬할 수 있고 시에르핀스키 분할이 있을 때이다. 따라서 $\mathbb{R}$을 정렬할 수 있으면, (CH)가 성립하는 것과 (CHω)가 성립하는 것과 시에르핀스키 분할이 있는 것은 서로 같다.
:::

:::english
The sentence (CHω), that is, "$|H(\mathbb{N})| = |\mathbb{R}|$", countability, $\mathbb{R} \times \mathbb{R}$, unions, well-orderability and the notation for sizes are as in the earlier entries. Thus finite sets and the empty set are also countable.

**Sierpiński decompositions.** A pair $(A, B)$ of subsets of $\mathbb{R} \times \mathbb{R}$ is a **Sierpiński decomposition** if and only if the following three all hold. $A$ and $B$ are not required to be disjoint.

- (a) $A \cup B = \mathbb{R} \times \mathbb{R}$.
- (b) (Horizontal sections) $\{x \in \mathbb{R} : (x, y) \in A\}$ is countable for every $y \in \mathbb{R}$.
- (c) (Vertical sections) $\{y \in \mathbb{R} : (x, y) \in B\}$ is countable for every $x \in \mathbb{R}$.

The following hold.

1. If (CHω) holds, then there is a Sierpiński decomposition.
2. If $\mathbb{R}$ is well-orderable and there is a Sierpiński decomposition, then (CHω) holds.
3. (CHω) holds if and only if $\mathbb{R}$ is well-orderable and there is a Sierpiński decomposition. Hence, if $\mathbb{R}$ is well-orderable, then (CH), (CHω) and the existence of a Sierpiński decomposition are equivalent.
:::

## 직관

평면의 점을 두 색으로 칠합니다. 가로줄마다 빨간 점은 가산 개뿐이고, 세로줄마다 파란 점은 가산 개뿐이게 할 수 있을까요? 가로줄만 보면 평면은 거의 모두 파랗고, 세로줄만 보면 거의 모두 빨갛습니다. 이런 칠은 불가능해 보입니다.

자연수의 격자에서는 쉽습니다. $x \le y$인 점을 빨강, $y < x$인 점을 파랑으로 칠하면 가로줄의 빨간 점도 세로줄의 파란 점도 유한 개입니다. 자연수는 어디서 멈추어도 앞에 유한 개만 있기 때문입니다. 실수를 "어디서 멈추어도 앞에 가산 개만 있게" 줄 세울 수 있으면 같은 방법이 통합니다. 그런 줄이 있다는 것이 (CHω)입니다.

거꾸로 칠이 되어 있다고 합시다. 세로줄을 $H(\mathbb{N})$개만 골라도 그 위의 파란 점들의 높이가 모든 실수를 덮습니다. 가로줄 하나의 빨간 점은 가산 개뿐이라 고른 세로줄을 모두 피할 수 없기 때문입니다. 그래서 실수는 "가산 개씩 $H(\mathbb{N})$번"보다 많을 수 없습니다.

## 증명

:::idea
(1)은 앞부분이 모두 가산인 정렬로 평면을 대각선 위아래로 가릅니다. (2)는 크기가 $H(\mathbb{N})$인 $D \subseteq \mathbb{R}$을 잡아, $D$에 놓인 세로 단면들이 $\mathbb{R}$을 덮는다는 것을 보이고 합집합의 크기를 누릅니다.
:::

:::hint
$D \subseteq \mathbb{R}$이 비가산이고 $y \in \mathbb{R}$일 때, 모든 $x \in D$에서 $(x, y) \in A$일 수 있을까요?
:::

:::proof
**1의 증명.** (CHω)를 가정하자. [[continuum-hypothesis|연속체 가설]]의 (4)에 의해 $\mathbb{R}$ 위의 정렬 순서 $\sqsubseteq$로서 모든 $x \in \mathbb{R}$에서 $\mathbb{R}_{\sqsubset x}$가 가산인 것이 있다.
$$
\begin{aligned}
A &= \{(x, y) \in \mathbb{R} \times \mathbb{R} : x \sqsubseteq y\}, \\
B &= \{(x, y) \in \mathbb{R} \times \mathbb{R} : y \sqsubset x\}
\end{aligned}
$$
라 하자. $\sqsubseteq$는 전순서이므로 $A \cup B = \mathbb{R} \times \mathbb{R}$이다. $y \in \mathbb{R}$이면 $\{x : (x, y) \in A\} = \mathbb{R}_{\sqsubset y} \cup \{y\}$이고, 두 가산집합의 합집합은 가산이다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (5), (6)). $x \in \mathbb{R}$이면 $\{y : (x, y) \in B\} = \mathbb{R}_{\sqsubset x}$는 가산이다. 따라서 $(A, B)$는 시에르핀스키 분할이다.

**2의 증명.** $\mathbb{R}$ 위의 정렬 순서를 하나 잡고 $(A, B)$를 시에르핀스키 분할이라 하자. [[countable-ordinals-and-the-reals|가산 서수와 실수]]의 (4)에 의해 단사 $g : H(\mathbb{N}) \to \mathbb{R}$이 있다. $D = g(H(\mathbb{N}))$이라 하면 $|D| = |H(\mathbb{N})|$이고, $H(\mathbb{N})$이 비가산이므로([[countable-ordinals|가산 서수 전체의 집합]]의 (1)) $D$도 비가산이다.

$x \in D$에 대하여 $B_x = \{y \in \mathbb{R} : (x, y) \in B\}$라 하자. (다)에 의해 $B_x$는 가산이다. $y \in \mathbb{R}$이라 하자. (나)에 의해 $\{x \in \mathbb{R} : (x, y) \in A\}$는 가산이고, 가산집합의 부분집합은 가산이므로([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1)) 비가산인 $D$는 이 집합에 포함되지 않는다. 따라서 $(x, y) \notin A$인 $x \in D$가 있고, (가)에 의해 $(x, y) \in B$, 곧 $y \in B_x$이다. 그러므로
$$
\mathbb{R} = \bigcup_{x \in D} B_x
$$
이다.

$D$는 정렬집합 $\mathbb{R}$의 부분집합이므로 정렬할 수 있고 $|D| \le |H(\mathbb{N})|$이며, $B_x$는 모두 정렬집합 $\mathbb{R}$의 가산 부분집합이다. [[unions-of-subsets-of-a-well-ordered-set|정렬집합의 부분집합들의 합집합]]의 (5)에 의해 $|\mathbb{R}| \le |H(\mathbb{N})|$이다. $g$에 의해 $|H(\mathbb{N})| \le |\mathbb{R}|$이므로 [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|H(\mathbb{N})| = |\mathbb{R}|$이다.

**3의 증명.** (CHω)가 성립하면 [[continuum-hypothesis|연속체 가설]]의 (3)에 의해 $\mathbb{R}$을 정렬할 수 있고, (1)에 의해 시에르핀스키 분할이 있다. 거꾸로는 (2)이다. $\mathbb{R}$을 정렬할 수 있으면 [[continuum-hypothesis|연속체 가설]]의 (2)에 의해 (CH)와 (CHω)가 서로 같으므로 둘째 문장이 성립한다.
:::

## 예시와 반례

:::example[자연수의 격자]
$\mathbb{N} \times \mathbb{N}$에서 $A = \{(m, n) : m \le n\}$, $B = \{(m, n) : n < m\}$이라 합시다. $A \cup B = \mathbb{N} \times \mathbb{N}$이고, $n$마다 $\{m : (m, n) \in A\} = \{1, \dots, n\}$의 원소는 $n$개, $m$마다 $\{n : (m, n) \in B\} = \{1, \dots, m - 1\}$의 원소는 $m - 1$개입니다. (1)의 증명은 이 그림에서 "유한"을 "가산"으로, $\mathbb{N}$의 순서를 $\mathbb{R}$의 정렬로 바꾼 것입니다.
:::

:::counterexample["가산"을 "유한"으로 바꾸면]
$\mathbb{R} \times \mathbb{R} = A \cup B$이고 (나)와 (다)의 단면이 모두 유한집합인 $A$, $B$는 없습니다. 있다고 합시다. 자연수 $n$마다 $B_n = \{y \in \mathbb{R} : (n, y) \in B\}$는 유한집합입니다. $\bigcup_{n} B_n$의 원소 $y$에 "$y \in B_n$인 가장 작은 $n$"과 "그 $B_n$에서 $y$보다 작은 원소의 개수"의 순서쌍을 짝지으면 단사이므로 $\bigcup_{n} B_n$은 가산입니다. $\mathbb{R}$은 비가산이므로 여기에 들지 않는 실수 $y$가 있습니다. 그러면 모든 자연수 $n$에서 $(n, y) \notin B$이고 $(n, y) \in A$입니다. 가로 단면 $\{x : (x, y) \in A\}$가 $\mathbb{N}$을 포함하므로 유한집합이 아닙니다. 이 논증에는 $\mathbb{R}$의 정렬이 쓰이지 않습니다.
:::

:::counterexample[두 집합의 가로 단면을 모두 가산으로 하면]
(다)를 "모든 $y$에서 $\{x : (x, y) \in B\}$가 가산이다"로 바꾸면 그런 $A$, $B$는 없습니다. $y = 0$에서 두 가로 단면의 합집합은 $\mathbb{R}$인데, 두 가산집합의 합집합은 가산이고 $\mathbb{R}$은 비가산입니다. $A$는 가로로, $B$는 세로로 잰다는 것이 이 정리의 핵심입니다.
:::

## 역사와 맥락

퇴른크비스트와 바이스의 논문은 이 동치를 시에르핀스키의 결과로 소개합니다. 같은 자리에서 연속체 가설과 동치인 문장이 여럿 알려져 있다고 하면서, 연속체 가설에서 나오는 방향은 대개 앞부분이 가산인 실수의 정렬을 써서 곧바로 증명되고 반대 방향은 자주 상당한 재치가 필요하다고 적습니다.

## 확인 질문

:::check[(1)의 진술에 "$\mathbb{R}$을 정렬할 수 있으면"이라는 가정이 없는 까닭은 무엇인가?]
(CHω)가 $\mathbb{R}$과 $H(\mathbb{N})$ 사이의 전단사를 주고, $H(\mathbb{N})$은 정렬집합이기 때문입니다. 정렬은 (CHω)에서 따라옵니다. (2)에서는 (CHω)가 결론이므로 정렬을 따로 가정합니다.
:::

:::check[(2)의 증명에서 $D = \mathbb{R}$로 두지 않고 크기가 $H(\mathbb{N})$인 $D$를 잡은 까닭은 무엇인가?]
$D = \mathbb{R}$로 두어도 $\mathbb{R} = \bigcup_{x \in D} B_x$는 성립하지만 크기에 관하여 새로 알게 되는 것이 없습니다. 합집합을 $H(\mathbb{N})$ 이하로 누르려면 모으는 집합의 개수가 $H(\mathbb{N})$ 이하여야 합니다. 한편 $D$가 가산이면 가로줄의 빨간 점이 $D$를 모두 덮을 수도 있으므로 덮는다는 주장이 깨집니다. 비가산이면서 크기가 $H(\mathbb{N})$인 것이 꼭 맞습니다.
:::
