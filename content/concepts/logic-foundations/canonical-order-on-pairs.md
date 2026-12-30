---
title: 순서쌍의 정준 순서
title_en: "The Canonical Order on Pairs"
aliases: [정준 순서, 괴델 순서, canonical ordering, canonical well-ordering of pairs]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "정렬집합의 원소의 순서쌍을 큰 쪽의 크기, 첫째 성분, 둘째 성분의 차례로 비교하는 정준 순서를 정하고, 이것이 정렬이며 시작 마디의 제곱이 시작 마디라는 것을 증명한다. 0 이상인 정수의 순서쌍에서는 이 순서의 번호를 식으로 적는다."
requires: [well-ordered-set, chain-and-initial-segment, finite-set, well-orders-of-products-and-sums, lexicographic-and-ordered-sum, partial-order, well-ordering-principle, order-preserving-map, cardinality-of-products-and-function-sets]
sources:
  - ref: open-logic-project-text
    loc: "Simplifying Addition and Multiplication 절의 정준 순서의 정의와 정렬이라는 보조정리, content/set-theory/card-arithmetic/simp.tex:14–48"
    checked: original
    note: "출처는 서수의 순서쌍에서 정의하고 최소 원소를 세 단계로 찾는다. 여기서는 정렬집합 위에서 정의하고 사전식 곱에서 당겨 와 증명했다."
  - ref: mathlib4-set-theory
    loc: "mul_eq_self 의 증명, SetTheory/Cardinal/Arithmetic.lean:41–67"
    checked: original
    note: "출처는 (x, y) 를 (max x y, x, y) 로 보내 삼중 사전식 곱에 넣는다. (1)의 증명의 단사와 같은 것이다. 앞에 오는 쌍들이 작은 집합의 제곱 안에 든다는 (2)의 생각도 이 증명에 있다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$(W, \preceq)$를 [[well-ordered-set|정렬집합]]이라 하자. $x, y \in W$이면 $\{x, y\}$의 최대 원소가 있고 그것을 $\max(x, y)$로 쓴다. 시작 마디와 $W_{\prec a}$, $W_{\preceq a}$는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이다.

**정준 순서.** $W \times W$ 위의 관계 $\prec_{\mathrm{can}}$을, $(x, y) \prec_{\mathrm{can}} (x', y')$인 것이 정확히 다음 셋 가운데 하나가 성립할 때로 정한다.

- $\max(x, y) \prec \max(x', y')$이다.
- $\max(x, y) = \max(x', y')$이고 $x \prec x'$이다.
- $\max(x, y) = \max(x', y')$이고 $x = x'$이며 $y \prec y'$이다.

$(x, y) \preceq_{\mathrm{can}} (x', y')$는 "$(x, y) \prec_{\mathrm{can}} (x', y')$이거나 $(x, y) = (x', y')$"를 뜻한다. $\preceq_{\mathrm{can}}$을 $W \times W$의 **정준 순서**(canonical order)라 한다.

다음이 성립한다. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : n \ge 0\}$으로 쓴다.

1. (정렬) $\preceq_{\mathrm{can}}$은 $W \times W$ 위의 정렬 순서이고 그 엄격한 부분은 $\prec_{\mathrm{can}}$이다.
2. (앞에 오는 쌍) $(x, y) \in W \times W$이고 $m = \max(x, y)$이면
   $$
   \begin{aligned}
   &\{(u, v) \in W \times W : \\
   &\qquad (u, v) \prec_{\mathrm{can}} (x, y)\} \\
   &\quad \subseteq W_{\preceq m} \times W_{\preceq m}
   \end{aligned}
   $$
   이다.
3. (정사각형은 시작 마디) $S$가 $W$의 시작 마디이면 $S \times S$는 $(W \times W, \preceq_{\mathrm{can}})$의 시작 마디이고, $S \times S$로 제한한 $\preceq_{\mathrm{can}}$은 $S$의 정준 순서이다. $a \in W$이면 $W_{\prec a} \times W_{\prec a}$는 $(\min W, a)$보다 $\prec_{\mathrm{can}}$으로 앞에 오는 쌍 전체이다.
4. (정수의 순서쌍) $(\mathbb{Z}_{\ge 0}, \le)$는 정렬집합이다. $W = \mathbb{Z}_{\ge 0}$일 때 $m = \max(x, y)$로 두고
   $$
   \begin{aligned}
   &N(x, y) \\
   &\ = \begin{cases}
   m^2 + x & (x < m) \\
   m^2 + m + y & (x = m)
   \end{cases}
   \end{aligned}
   $$
   로 정한 함수 $N : \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$은 $\preceq_{\mathrm{can}}$에서 $\le$로의 순서동형사상이다. $(x, y)$보다 앞에 오는 쌍은 정확히 $N(x, y)$개이고, 특히 $(0, m)$보다 앞에 오는 쌍은 정확히 $m^2$개이다.
5. (유한한 경우) $W$가 원소를 $n$개 가지면 $W \times W$는 원소를 $n^2$개 갖는다. 정렬할 수 있다는 가정 없이, 모든 [[finite-set|유한집합]] $A$에 대하여 $A \times A$는 유한집합이다.
:::

:::english
Let $(W, \preceq)$ be a well-ordered set. For $x, y \in W$ the set $\{x, y\}$ has a greatest element, written $\max(x, y)$. Initial segments, $W_{\prec a}$ and $W_{\preceq a}$ are as in the entry on chains and initial segments.

**Canonical order.** Define a relation $\prec_{\mathrm{can}}$ on $W \times W$ by letting $(x, y) \prec_{\mathrm{can}} (x', y')$ hold exactly when one of the following three holds.

- $\max(x, y) \prec \max(x', y')$.
- $\max(x, y) = \max(x', y')$ and $x \prec x'$.
- $\max(x, y) = \max(x', y')$, $x = x'$ and $y \prec y'$.

Let $(x, y) \preceq_{\mathrm{can}} (x', y')$ mean that $(x, y) \prec_{\mathrm{can}} (x', y')$ or $(x, y) = (x', y')$. The relation $\preceq_{\mathrm{can}}$ is called the **canonical order** on $W \times W$.

The following hold. We write $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : n \ge 0\}$.

1. (Well-order) $\preceq_{\mathrm{can}}$ is a well-order on $W \times W$, and its strict part is $\prec_{\mathrm{can}}$.
2. (The pairs that come before) If $(x, y) \in W \times W$ and $m = \max(x, y)$, then
   $$
   \begin{aligned}
   &\{(u, v) \in W \times W : \\
   &\qquad (u, v) \prec_{\mathrm{can}} (x, y)\} \\
   &\quad \subseteq W_{\preceq m} \times W_{\preceq m}.
   \end{aligned}
   $$
3. (Squares are initial segments) If $S$ is an initial segment of $W$, then $S \times S$ is an initial segment of $(W \times W, \preceq_{\mathrm{can}})$, and the restriction of $\preceq_{\mathrm{can}}$ to $S \times S$ is the canonical order of $S$. If $a \in W$, then $W_{\prec a} \times W_{\prec a}$ is the set of all pairs that come before $(\min W, a)$ in $\prec_{\mathrm{can}}$.
4. (Pairs of integers) $(\mathbb{Z}_{\ge 0}, \le)$ is a well-ordered set. For $W = \mathbb{Z}_{\ge 0}$ and $m = \max(x, y)$, the function $N : \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$ given by
   $$
   \begin{aligned}
   &N(x, y) \\
   &\ = \begin{cases}
   m^2 + x & (x < m) \\
   m^2 + m + y & (x = m)
   \end{cases}
   \end{aligned}
   $$
   is an order isomorphism from $\preceq_{\mathrm{can}}$ to $\le$. Exactly $N(x, y)$ pairs come before $(x, y)$; in particular, exactly $m^2$ pairs come before $(0, m)$.
5. (The finite case) If $W$ has $n$ elements, then $W \times W$ has $n^2$ elements. For every finite set $A$, with no assumption of well-orderability, $A \times A$ is finite.
:::

## 직관

순서쌍 $(x, y)$를 평면의 격자점처럼 그려 봅시다. 사전식 순서는 첫째 성분이 같은 점들을 한 줄씩 끝까지 지나가므로, $W = \mathbb{Z}_{\ge 0}$에서 $(1, 0)$에 이르기 전에 이미 $(0, 0), (0, 1), (0, 2), \dots$라는 무한히 많은 점을 지나야 합니다.

정준 순서는 정사각형을 키워 가며 셉니다. 먼저 큰 쪽 성분을 비교하므로 두 성분이 모두 $m$보다 작은 점을 다 센 뒤에야 큰 쪽이 $m$인 점으로 넘어갑니다. $W = \mathbb{Z}_{\ge 0}$이면 $(x, y)$에 이르기까지 지나는 점은 한 변에 $\max(x, y) + 1$개가 있는 정사각형 안에 모두 들어 있으므로 유한 개입니다.

이 성질은 유한한 범위를 넘어서도 남습니다. (2)에 의해 $(x, y)$ 앞에 오는 쌍은 $W_{\preceq m} \times W_{\preceq m}$ 안에 있습니다. $W$의 앞부분들이 $W$보다 작으면 그 제곱도 작은지를 따져서 $W \times W$ 전체의 크기를 잴 수 있게 됩니다.

## 증명

:::idea
$(x, y)$를 $(\max(x, y), (x, y))$로 보내면 정준 순서는 사전식 순서를 당겨 온 것이 됩니다. 사전식 곱이 정렬집합이므로 (1)이 나옵니다. (4)는 큰 쪽이 $m$인 쌍 $2m + 1$개가 $m^2$부터 $(m + 1)^2 - 1$까지의 번호를 차례로 받는 것입니다.
:::

:::proof
$W$의 순서는 전순서이므로 $x \preceq y$이거나 $y \preceq x$이고, $\max(x, y)$가 있다. $x, y \preceq \max(x, y)$이고 $\max(x, y)$는 $x$나 $y$이다.

**1의 증명.** [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (1)을 두 번 쓰면 $W \times W$는 사전식 순서로 정렬집합이고, $W \times (W \times W)$도 사전식 순서로 정렬집합이다. 함수 $f : W \times W \to W \times (W \times W)$를
$$f(x, y) = (\max(x, y), (x, y))$$
로 정하면 둘째 성분에서 $(x, y)$가 되살아나므로 $f$는 단사이다. [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 (1)을 바깥 곱과 안쪽 곱에 차례로 쓰면, $f(x, y)$가 $f(x', y')$보다 엄격하게 작은 것은 정확히 $(x, y) \prec_{\mathrm{can}} (x', y')$일 때이다. [[well-ordered-set|정렬집합]]의 (5)의 (ii)에 의해, $f$로 당겨 온 관계는 $W \times W$ 위의 정렬 순서이고 그 엄격한 부분은 $\prec_{\mathrm{can}}$이다. 부분순서는 엄격한 부분이나 등호가 성립하는 관계이므로([[partial-order|부분순서와 전순서]]의 (1)의 (i)) 이 정렬 순서는 $\preceq_{\mathrm{can}}$이다.

**2의 증명.** $(u, v) \prec_{\mathrm{can}} (x, y)$이면 세 경우 모두 $\max(u, v) \preceq m$이고, $u, v \preceq \max(u, v)$이다.

**3의 증명.** $(x, y) \in S \times S$이고 $(u, v) \prec_{\mathrm{can}} (x, y)$라 하자. $m = \max(x, y)$는 $x$나 $y$이므로 $S$에 속하고, (2)에 의해 $u, v \preceq m$이다. $S$가 시작 마디이므로 $u, v \in S$이다. $x, y \in S$에서 $\max(x, y)$는 $S$에서 정하나 $W$에서 정하나 같으므로, 제한한 $\preceq_{\mathrm{can}}$은 $S$의 정준 순서이다.

$a \in W$이고 $e = \min W$라 하자. $\max(e, a) = a$이다. $u, v \prec a$이면 $\max(u, v) \prec a$이므로 $(u, v) \prec_{\mathrm{can}} (e, a)$이다. 거꾸로 $(u, v) \prec_{\mathrm{can}} (e, a)$라 하자. $\max(u, v) \prec a$이면 $u, v \prec a$이다. $\max(u, v) = a$라 하자. $u \prec e$일 수는 없으므로 $u = e$이고 $v \prec a$이다. $\max(e, v) = a$이고 $v \ne a$이므로 $a = e$인데, 그러면 $v \prec e$가 되어 모순이다. 따라서 $(e, a)$보다 앞에 오는 쌍 전체는 $W_{\prec a} \times W_{\prec a}$이다.

**4의 증명.** $\mathbb{Z}_{\ge 0}$의 부분집합은 아래로 유계인 정수의 집합이므로, 공집합이 아니면 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 최소 원소를 갖는다. 곧 $(\mathbb{Z}_{\ge 0}, \le)$는 정렬집합이다.

$m = \max(x, y)$라 하자. $x < m$이면 $m^2 \le N(x, y) < m^2 + m$이다. $x = m$이면 $0 \le y \le m$이므로 $m^2 + m \le N(x, y) \le m^2 + 2m$이다. 어느 경우에나
$$m^2 \le N(x, y) < (m + 1)^2$$
이다.

$(x, y) \prec_{\mathrm{can}} (x', y')$라 하고 $m' = \max(x', y')$라 하자. $m < m'$이면 $N(x, y) < (m + 1)^2 \le m'^2 \le N(x', y')$이다. $m = m'$이고 $x < x'$이면 $x < x' \le m$이므로 $N(x, y) = m^2 + x$이다. $x' < m$이면 $N(x', y') = m^2 + x'$이고, $x' = m$이면 $N(x', y') \ge m^2 + m$이므로 어느 경우에나 $N(x, y) < N(x', y')$이다. $m = m'$이고 $x = x'$, $y < y'$이면 $y < m$이므로 $x = m$이고, $N(x, y) = m^2 + m + y < m^2 + m + y' = N(x', y')$이다. 따라서 $N$은 엄격하게 순서를 지키는 함수이다.

$k \in \mathbb{Z}_{\ge 0}$이라 하자. $m^2 \le k$인 $m \in \mathbb{Z}_{\ge 0}$ 전체의 집합은 $0$을 원소로 갖고, $m \le m^2 \le k$이므로 위로 유계이다. 정렬 원리의 (4)에 의해 그 최대 원소 $m$이 있고 $m^2 \le k < (m + 1)^2$이다. $r = k - m^2$이라 하면 $0 \le r \le 2m$이다. $r < m$이면 $N(r, m) = m^2 + r = k$이다. $m \le r$이면 $0 \le r - m \le m$이고 $N(m, r - m) = m^2 + r = k$이다. 따라서 $N$은 전사이고, 전순서집합에서 가는 엄격하게 순서를 지키는 함수이므로 순서동형사상이다([[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (1)의 (iii)).

그러므로 $N$은 $(x, y)$보다 앞에 오는 쌍 전체를 $\{k \in \mathbb{Z} : 0 \le k < N(x, y)\}$로 옮기는 전단사를 준다. $k$에 $k + 1$을 대응시키면 이 집합은 $\{1, \dots, N(x, y)\}$와 전단사로 대응하므로 원소를 $N(x, y)$개 갖는다. $m \ge 1$이면 $N(0, m) = m^2 + 0$이고, $m = 0$이면 $N(0, 0) = 0$이다.

**5의 증명.** $A$가 원소를 $n$개 갖는다고 하고 $S = \{k \in \mathbb{Z} : 0 \le k < n\}$이라 하자. $S$도 원소를 $n$개 가지므로 $A$에서 $S$로의 전단사가 있고, [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]의 (1)에 의해 $A \times A$에서 $S \times S$로의 전단사가 있다. $S$는 $\mathbb{Z}_{\ge 0}$에서 $n$보다 작은 원소 전체이므로, (3)과 (4)에 의해 $S \times S$는 $(0, n)$보다 앞에 오는 쌍 전체이고 원소를 $n^2$개 갖는다.
:::

## 예시와 반례

:::example[처음 아홉 쌍]
$W = \mathbb{Z}_{\ge 0}$에서 정준 순서로 처음 아홉 쌍을 적으면 다음과 같습니다.
$$
\begin{aligned}
&(0,0), \\
&(0,1),\ (1,0),\ (1,1), \\
&(0,2),\ (1,2),\ (2,0),\ (2,1),\ (2,2)
\end{aligned}
$$
한 줄에 큰 쪽이 같은 쌍을 모았습니다. 번호 $N$은 앞에서부터 $0$, $1$, $\dots$, $8$입니다. 예를 들어 $N(1, 2) = 2^2 + 1 = 5$이고 $N(2, 1) = 2^2 + 2 + 1 = 7$입니다. 셋째 줄에서 $(1, 2)$ 다음은 $(1, 3)$이 아니라 $(2, 0)$입니다. $(1, 3)$은 큰 쪽이 $3$이어서 다음 줄로 넘어갑니다.
:::

:::counterexample[사전식 순서에서는 앞의 쌍이 무한히 많은 경우]
$\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$의 사전식 순서에서는 모든 $(0, y)$가 $(1, 0)$보다 앞에 옵니다. 따라서 $(1, 0)$보다 앞에 오는 쌍이 무한히 많고, 이 순서는 $(\mathbb{Z}_{\ge 0}, \le)$와 순서동형이 아닙니다. 정준 순서에서는 $(1, 0)$보다 앞에 오는 쌍이 $(0, 0)$과 $(0, 1)$ 둘뿐입니다. 두 순서 모두 정렬이지만 줄의 길이가 다릅니다.
:::

:::counterexample[$W_{\preceq m} \times W_{\preceq m}$이 앞의 쌍 전체와 다른 경우]
(2)의 포함은 등호가 아닙니다. $W = \mathbb{Z}_{\ge 0}$이고 $(x, y) = (0, 1)$이면 $m = 1$이고 오른쪽은 쌍 네 개로 되어 있지만, $(0, 1)$보다 앞에 오는 쌍은 $(0, 0)$ 하나입니다. $(x, y)$ 자신도 오른쪽에 들므로 등호는 어떤 $(x, y)$에서도 성립하지 않습니다.
:::

## 확인 질문

:::check[$N(x, y) = 11$인 쌍은 무엇인가?]
$3^2 \le 11 < 4^2$이므로 큰 쪽은 $3$이고 $r = 11 - 9 = 2$입니다. $r < 3$이므로 쌍은 $(2, 3)$입니다. $N(2, 3) = 9 + 2 = 11$입니다.
:::

:::check[$W = \emptyset$이거나 $W$가 한 점이면 정준 순서는 무엇인가?]
$W = \emptyset$이면 $W \times W = \emptyset$이고 빈 순서입니다. $W = \{a\}$이면 $W \times W = \{(a, a)\}$이고 그 위의 하나뿐인 부분순서입니다. (3)의 둘째 문장에서 $a = \min W$로 두면 양쪽이 모두 공집합입니다.
:::
