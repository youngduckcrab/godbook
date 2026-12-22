---
title: 딕슨 보조정리
title_en: "Dickson's Lemma"
aliases: [딕슨의 보조정리, 지수 벡터의 극소 원소, Dickson lemma, minimal exponent vectors]
kind: lemma
field: ring-theory
msc: ["13P10", "06A07"]
level: undergrad
proof: full
summary: 지수 벡터의 집합 S 에서 성분별 순서로 극소인 원소는 유한 개뿐이고, S 의 모든 원소는 그 가운데 어떤 것 이상이다. 그래서 지수 벡터의 무한 열에는 앞의 항이 뒤의 항 이하인 두 자리가 있다.
requires: [set, subset, set-operations, function, mathematical-induction, proof-by-contradiction, well-ordering-principle, finite-set, subset-of-finite-set, image-of-finite-set, disjoint-union-count, partial-order, bounds-in-a-partially-ordered-set, well-ordered-set, exponent-vectors]
sources:
  - ref: li-groebner-solvable-polynomial-algebras
    loc: "1.3절 The Noetherianess, 1.3.1. Lemma (Dickson's Lemma), p.16"
    checked: original
    note: "출처는 자연수의 n중쌍의 집합 S 마다 유한 부분집합 B 가 있어 S 의 모든 원소가 B 의 어떤 원소 이상(성분마다)이라고 진술하고, 증명은 싣지 않으며 자세한 논의는 책 [BW] 4.4절을 보라고 한다. 보조정리의 이름에 관하여 'is usually attributed to the American algebraist L. E. Dickson' 이라고 적는다. 이 항목의 (1)과 (2)에서 B = Min(S) 로 두면 출처의 진술이 된다. 이 항목은 B 를 극소 원소의 집합으로 정하고, 조건을 만족하는 B 가 모두 Min(S) 를 품는다는 (3)을 함께 진술한다. 출처는 바로 뒤의 1.3.2. Theorem 에서 극소인 원소 전체가 유한집합이라는 꼴로 이 보조정리를 쓴다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/Order/WellFoundedSet.lean:371–376 (Set.PartiallyWellOrderedOn.pi), 436–440 (Set.IsPWO.pi); Mathlib/Order/WellQuasiOrder.lean:84–89 (WellQuasiOrdered.pi), 214–218 (Pi.wellQuasiOrderedLE)"
    checked: original
    note: "출처는 이 정리들을 'A version of Dickson's lemma' 라고(굵은 글씨 표시는 뺐다) 부른다. 진술은 이 항목의 (5)와 같은 꼴이고 더 넓다: 무한 열마다 앞의 항이 뒤의 항 이하인 두 자리가 있는 순서를 유한 개 곱한 것이 같은 성질을 갖는다. 출처의 증명은 성분을 하나씩 더하면서 그 성분이 줄어들지 않는 부분열을 거듭 뽑는다. 이 항목의 증명은 그 길이 아니라, 마지막 성분을 떼어 내는 n 에 대한 귀납으로 (2)를 먼저 보이고 (5)를 거기서 이끈다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수이다. 지수 벡터의 집합 $\mathbb{Z}_{\ge 0}^n$과 그 성분별 순서 $\le$는 [[exponent-vectors|지수 벡터]]의 것이다. $S \subseteq \mathbb{Z}_{\ge 0}^n$일 때, 부분순서집합 $(\mathbb{Z}_{\ge 0}^n, \le)$에서 $S$의 [[bounds-in-a-partially-ordered-set|극소 원소]] 전체의 집합을 $\operatorname{Min}(S)$로 쓴다. 곧 $\mu \in \operatorname{Min}(S)$인 것은 정확히 $\mu \in S$이고, $\beta \le \mu$이면서 $\beta \ne \mu$인 $\beta \in S$가 없을 때이다. 다음이 성립한다.

1. (아래에 극소 원소가 있다) 모든 $\alpha \in S$에 대하여 $\mu \le \alpha$인 $\mu \in \operatorname{Min}(S)$가 있다.
2. (딕슨 보조정리) $\operatorname{Min}(S)$는 [[finite-set|유한집합]]이다.
3. (가장 작은 집합) $B \subseteq S$이고, 모든 $\alpha \in S$에 대하여 $b \le \alpha$인 $b \in B$가 있다고 하자. 그러면 $\operatorname{Min}(S) \subseteq B$이다.
4. (빈 경우) $S = \emptyset$인 것은 정확히 $\operatorname{Min}(S) = \emptyset$일 때이다.
5. (열의 꼴) $\mathbb{Z}_{\ge 0}^n$의 원소의 무한 열 $\alpha^{(1)}, \alpha^{(2)}, \alpha^{(3)}, \dots$에는 $i < j$이고 $\alpha^{(i)} \le \alpha^{(j)}$인 자연수 $i$, $j$가 있다.
:::

:::english
Let $n \ge 0$ be an integer. The set $\mathbb{Z}_{\ge 0}^n$ of exponent vectors and its componentwise order $\le$ are those of the entry on exponent vectors. For $S \subseteq \mathbb{Z}_{\ge 0}^n$, write $\operatorname{Min}(S)$ for the set of all minimal elements of $S$ in the partially ordered set $(\mathbb{Z}_{\ge 0}^n, \le)$; that is, $\mu \in \operatorname{Min}(S)$ exactly when $\mu \in S$ and there is no $\beta \in S$ with $\beta \le \mu$ and $\beta \ne \mu$. Then:

1. (A minimal element below) For every $\alpha \in S$ there is $\mu \in \operatorname{Min}(S)$ with $\mu \le \alpha$.
2. (Dickson's lemma) $\operatorname{Min}(S)$ is a finite set.
3. (The smallest such set) Let $B \subseteq S$, and suppose that for every $\alpha \in S$ there is $b \in B$ with $b \le \alpha$. Then $\operatorname{Min}(S) \subseteq B$.
4. (The empty case) $S = \emptyset$ exactly when $\operatorname{Min}(S) = \emptyset$.
5. (Sequence form) In every infinite sequence $\alpha^{(1)}, \alpha^{(2)}, \alpha^{(3)}, \dots$ of elements of $\mathbb{Z}_{\ge 0}^n$ there are natural numbers $i$, $j$ with $i < j$ and $\alpha^{(i)} \le \alpha^{(j)}$.
:::

## 직관

$n = 2$이고 $S$가 공집합이 아닐 때 $S$를 격자점의 집합으로 그려 봅시다. $S$의 점 $\mu$마다 그 오른쪽 위의 점들을 모두 칠하면, 칠해진 부분의 왼쪽 아래 경계는 왼쪽 위에서 오른쪽 아래로 내려가는 계단 모양이 됩니다(점이 하나뿐이면 계단은 한 칸입니다). 극소 원소는 이 계단의 왼쪽 아래 모서리에 놓인 점들입니다. 딕슨 보조정리는 모서리가 유한 개라는 말입니다. $S$가 무한집합이어도 마찬가지입니다.

모서리가 유한 개인 까닭은 다음과 같습니다. 모서리 하나 $(a, m)$을 잡으면, 첫째 성분이 $a$ 이상이고 둘째 성분이 $m$ 이상인 점들은 $(a, m)$ 하나로 해결됩니다. $a$를 $S$의 점의 첫째 성분 가운데 가장 작은 것으로 잡으면 남는 점은 둘째 성분이 $m$보다 작은 점들뿐이고, 이것들은 $m$개의 가로줄에 놓입니다. 줄마다 가장 왼쪽 점 하나면 충분하므로 모두 $m + 1$개 이하의 점으로 해결됩니다. 성분이 더 많을 때에는 가로줄이 한 차원 낮은 같은 문제가 되고, 그래서 증명은 $n$에 대한 귀납입니다.

성분이 $0$ 이상의 정수라는 것은 두 곳에서 쓰입니다. 아래로 끝없이 내려갈 수 없다는 것이 (1)과 가장 낮은 높이 $m$을 주고, $m$보다 작은 값이 유한 개뿐이라는 것이 (2)에서 남는 줄의 개수를 유한하게 합니다.

## 증명

:::idea
마지막 성분을 떼어 낸 그림자 $T$의 극소 원소는 귀납 가정에 의해 유한 개이다. 그 각각을 $S$의 점으로 가장 낮게 들어 올리고 그 높이의 최댓값을 $M$이라 하면, 높이가 $M$ 이상인 점은 모두 해결된다. 높이가 $M$보다 작은 점은 유한 개의 층에 있고, 층마다 다시 귀납 가정을 쓴다.
:::

:::hint
(2)를 직접 보이지 말고 (3)을 먼저 보이세요. 그러면 (3)의 조건을 만족하는 유한집합 $B$를 하나 만드는 것으로 충분합니다.
:::

:::hint
$n = 2$에서 $S$의 점의 첫째 성분의 최솟값이 $a$이고 $(a, m) \in S$라고 합시다. $(a, m)$ 이상이 아닌 $S$의 점의 둘째 성분은 얼마보다 작아야 하나요?
:::

:::proof
아래에서 "지수 (4)"처럼 쓴 것은 [[exponent-vectors|지수 벡터]]의 번호이고, $|\alpha|$는 그 항목의 전체 차수이다. 정수의 순서에 관하여 [[well-ordering-principle|정렬 원리]]의 3번, (Z5), (Z6), (L1), (L3)을 쓴다. (1), (3), (4)를 먼저 보이고, 그것으로 (2)를, 끝으로 (5)를 보인다.

**1의 증명.** $\alpha \in S$라 하자. 정수의 집합 $D = \{|\beta| : \beta \in S,\ \beta \le \alpha\}$는 $|\alpha|$를 원소로 가지므로 공집합이 아니고 그 원소는 지수 (4)의 (i)에 의해 모두 $0$ 이상이다. 정렬 원리의 3번에 의해 $D$는 최소 원소 $m$을 갖고, $m = |\mu|$, $\mu \le \alpha$인 $\mu \in S$가 있다. $\mu$가 $S$의 극소 원소임을 보인다. $\beta \le \mu$이고 $\beta \ne \mu$인 $\beta \in S$가 있다고 하자. 지수 (4)의 (iii)에 의해 $|\beta| < |\mu| = m$이다. $\le$의 추이성에 의해 $\beta \le \alpha$이므로 $|\beta| \in D$이고 $m \le |\beta|$이다. 이는 (L1)에 어긋난다. 따라서 $\mu \in \operatorname{Min}(S)$이다.

**3의 증명.** $\mu \in \operatorname{Min}(S)$라 하자. $\mu \in S$이므로 조건에 의해 $b \le \mu$인 $b \in B$가 있다. $b \in S$이므로 $b \ne \mu$이면 $\mu$가 극소 원소라는 것에 어긋난다. 따라서 $\mu = b \in B$이다.

**4의 증명.** $\operatorname{Min}(S) \subseteq S$이므로 $S = \emptyset$이면 $\operatorname{Min}(S) = \emptyset$이다. $S \ne \emptyset$이면 (1)에 의해 $\operatorname{Min}(S) \ne \emptyset$이다.

**2의 증명.** 먼저 다음 (가)를 보인다.

(가) $N \ge 0$이 정수이고, $X$가 집합이며, $0 \le k < N$인 정수 $k$마다 $X$의 유한 부분집합 $C_k$가 정해져 있으면, 어떤 $C_k$ ($0 \le k < N$)에 속하는 원소 전체의 집합 $U_N$은 유한집합이다.

$N$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $N = 0$이면 $0 \le k < 0$인 $k$가 없으므로 $U_0 = \emptyset$이고, 이것은 유한집합이다. $N$에서 성립한다고 하면 $U_{N+1} = U_N \cup C_N$이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3번에 의해 유한집합 두 개의 합집합은 유한집합이다.

이제 $n$에 대한 귀납법으로 다음을 보인다. $\mathbb{Z}_{\ge 0}^n$의 모든 부분집합 $S$에 대하여 $\operatorname{Min}(S)$는 유한집합이다.

*$n = 0$일 때.* $\mathbb{Z}_{\ge 0}^0$은 원소가 하나인 집합이다. [[subset-of-finite-set|유한집합의 부분집합]]의 1번에 의해 그 부분집합 $\operatorname{Min}(S)$는 유한집합이다.

*$n \ge 1$이고 $n - 1$에서 성립할 때.* $\beta \in \mathbb{Z}_{\ge 0}^{n-1}$과 정수 $k \ge 0$에 대하여, $\beta \frown k$는 처음 $n - 1$개의 성분이 $\beta$의 것이고 $n$번째 성분이 $k$인 지수 벡터이다. 지수 (7)에 의해 $\mathbb{Z}_{\ge 0}^n$의 원소는 모두 정확히 한 가지로 $\beta \frown k$ 꼴로 쓰이고, $\beta \frown k \le \beta' \frown k'$인 것은 정확히 $\beta \le \beta'$이고 $k \le k'$일 때이다.

$S \subseteq \mathbb{Z}_{\ge 0}^n$라 하자. $S = \emptyset$이면 (4)에 의해 $\operatorname{Min}(S) = \emptyset$은 유한집합이다. $S \ne \emptyset$이라 하고
$$
\begin{aligned}
T = \{&\beta \in \mathbb{Z}_{\ge 0}^{n-1} : \\
&\beta \frown k \in S\text{인} \\
&\text{정수 } k \ge 0\text{이 있다}\}
\end{aligned}
$$
로 둔다. $T \ne \emptyset$이다. (4)와 귀납 가정에 의해 $\operatorname{Min}(T)$는 공집합이 아닌 유한집합이다.

*높이 $M$.* $b \in \operatorname{Min}(T)$이면 $b \in T$이므로 $b \frown k \in S$인 정수 $k \ge 0$이 있고, 정렬 원리의 3번에 의해 그런 $k$ 가운데 가장 작은 것이 있다. 이것을 $m_b$로 쓴다. $b \frown m_b \in S$이다. $\{m_b : b \in \operatorname{Min}(T)\}$는 유한집합 $\operatorname{Min}(T)$의 상이므로 [[image-of-finite-set|유한집합의 상]]의 1번에 의해 유한집합이고 공집합이 아니다. 전순서집합 $(\mathbb{Z}, \le)$의 거꾸로 된 순서([[partial-order|부분순서와 전순서]]의 (5), (6)의 (i))에 [[well-ordered-set|정렬집합]]의 (7)의 (iii)을 쓰면 이 집합은 최대 원소를 갖는다([[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (1)). 이것을 $M$이라 하자. 모든 $b \in \operatorname{Min}(T)$에서 $0 \le m_b \le M$이다.

*집합 $B$.* $0 \le k < M$인 정수 $k$마다
$$
\begin{aligned}
S_k &= \{\beta \in \mathbb{Z}_{\ge 0}^{n-1} : \beta \frown k \in S\}, \\
C_k &= \{\beta \frown k : \beta \in \operatorname{Min}(S_k)\}
\end{aligned}
$$
로 둔다. 귀납 가정에 의해 $\operatorname{Min}(S_k)$는 유한집합이고, $C_k$는 그 상이므로 유한집합이다. $A = \{b \frown m_b : b \in \operatorname{Min}(T)\}$도 유한집합 $\operatorname{Min}(T)$의 상이므로 유한집합이다. $A$와, 어떤 $C_k$ ($0 \le k < M$)에 속하는 원소 전체의 집합의 합집합을 $B$라 하자. (가)와 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3번에 의해 $B$는 유한집합이다. $b \frown m_b \in S$이고, $\beta \in \operatorname{Min}(S_k) \subseteq S_k$이면 $\beta \frown k \in S$이므로 $B \subseteq S$이다.

*$B$는 (3)의 조건을 만족한다.* $\alpha = \beta \frown k \in S$라 하자. (Z5)에 의해 $M \le k$이거나 $k < M$이다.

- $M \le k$일 때. $\beta \in T$이므로 (1)에 의해 $b \le \beta$인 $b \in \operatorname{Min}(T)$가 있다. $m_b \le M \le k$이므로 $b \frown m_b \le \beta \frown k = \alpha$이고, $b \frown m_b \in A \subseteq B$이다.
- $k < M$일 때. $\beta \in S_k$이므로 (1)에 의해 $\beta' \le \beta$인 $\beta' \in \operatorname{Min}(S_k)$가 있다. $\beta' \frown k \le \beta \frown k = \alpha$이고 $\beta' \frown k \in C_k \subseteq B$이다.

따라서 (3)에 의해 $\operatorname{Min}(S) \subseteq B$이고, 유한집합의 부분집합이므로 $\operatorname{Min}(S)$는 유한집합이다.

**5의 증명.** $S = \{\alpha^{(i)} : i \in \mathbb{N}\}$로 두자. $S \ne \emptyset$이므로 (2)와 (4)에 의해 $\operatorname{Min}(S)$는 공집합이 아닌 유한집합이다. $\mu \in \operatorname{Min}(S)$마다 $\alpha^{(i)} = \mu$인 자연수 $i$가 있고, 그 가운데 가장 작은 것을 $i_\mu$라 하자. $\{i_\mu : \mu \in \operatorname{Min}(S)\}$는 위의 $\{m_b\}$와 같은 까닭으로 최대 원소 $q$를 갖는다. $j = q + 1$로 두자. $\alpha^{(j)} \in S$이므로 (1)에 의해 $\mu \le \alpha^{(j)}$인 $\mu \in \operatorname{Min}(S)$가 있다. $i = i_\mu$로 두면 $i \le q < j$이고 $\alpha^{(i)} = \mu \le \alpha^{(j)}$이다.
:::

(1)–(5)의 증명은 아무것도 고르지 않습니다. $m_b$와 $i_\mu$는 조건을 만족하는 정수 가운데 가장 작은 것으로 정해지고, 층마다 쓰는 집합 $\operatorname{Min}(S_k)$는 $S$에서 바로 정해집니다.

## 예시와 반례

:::example[곱이 4 이상인 격자점]
$n = 2$이고 $S = \{(a, b) \in \mathbb{Z}_{\ge 0}^2 : ab \ge 4\}$일 때 증명을 그대로 따라가 봅시다. $a = 0$이면 $ab = 0$이므로 $S$의 점의 첫째 성분은 $1$ 이상이고, $(1, 4) \in S$입니다. 그래서 $T$(여기서는 길이 $1$인 지수 벡터를 그 하나뿐인 성분으로 적습니다)의 극소 원소는 $1$ 하나입니다. $b = 1$에서 $(1, k) \in S$인 가장 작은 $k$는 $4$이므로 $m_b = 4$, $M = 4$입니다.

$k = 0, 1, 2, 3$의 층은 차례로 $S_0 = \emptyset$, $S_1 = \{a : a \ge 4\}$, $S_2 = \{a : 2a \ge 4\} = \{a : a \ge 2\}$, $S_3 = \{a : 3a \ge 4\} = \{a : a \ge 2\}$입니다. 따라서
$$
\begin{aligned}
B = \{&(1, 4),\ (4, 1), \\
&(2, 2),\ (2, 3)\}
\end{aligned}
$$
입니다. $(2, 2) \le (2, 3)$이므로 $(2, 3)$은 극소 원소가 아니고, $(1, 4)$, $(2, 2)$, $(4, 1)$은 어느 하나도 다른 하나 이하가 아니므로 (1)에 의해 모두 극소 원소입니다. 곧 $\operatorname{Min}(S) = \{(1, 4), (2, 2), (4, 1)\}$이고, $B$는 이것보다 큽니다.
:::

:::example[극소 원소가 많은 집합]
$d \ge 0$이 정수이고 $S = \{(a, b) \in \mathbb{Z}_{\ge 0}^2 : a + b = d\}$이면, $S$의 서로 다른 두 점은 하나의 성분이 커지면 다른 성분이 작아지므로 성분별 순서로 비교할 수 없습니다. 따라서 $\operatorname{Min}(S) = S$이고 원소는 $(0, d), (1, d - 1), \dots, (d, 0)$의 $d + 1$개입니다. (2)는 $\operatorname{Min}(S)$가 유한집합이라고 말할 뿐이고, $n = 2$로 정해 두어도 그 원소의 개수에는 $S$와 상관없는 한계가 없습니다.
:::

:::counterexample[음수 성분을 허락한 경우]
$\mathbb{Z}^2$ 위에도 같은 방법으로 성분별 순서를 정할 수 있습니다. $S = \{(k, -k) : k \in \mathbb{Z}\}$의 서로 다른 두 원소는 비교할 수 없으므로 $S$의 원소는 모두 극소 원소이고, $S$는 무한집합입니다. 그래서 $\mathbb{Z}_{\ge 0}^2$를 $\mathbb{Z}^2$로 바꾸면 (2)가 깨집니다. 또 $S = \mathbb{Z}^2$에는 극소 원소가 하나도 없으므로 (1)과 (4)도 깨집니다.
:::

:::counterexample[길이가 유한한 열]
네 항짜리 열 $(3, 0), (2, 1), (1, 2), (0, 3)$에는 앞의 항이 뒤의 항 이하인 두 자리가 없습니다. (5)는 무한 열에 대한 것이고, 이 네 항 뒤에 지수 벡터를 어떻게 이어 붙여 무한 열을 만들더라도 어딘가에 그런 두 자리가 생긴다는 뜻입니다.
:::

## 확인 질문

:::check[$S = \{(a, b) \in \mathbb{Z}_{\ge 0}^2 : a + 2b \ge 3\}$의 극소 원소를 모두 구하면?]
$(3, 0)$, $(1, 1)$, $(0, 2)$입니다. $b = 0$이면 $a \ge 3$이고, $b = 1$이면 $a \ge 1$이며, $b \ge 2$이면 $a \ge 0$입니다. 따라서 $S$의 모든 점은 세 점 가운데 어느 하나 이상이고, (3)에 의해 $\operatorname{Min}(S)$는 이 세 점의 집합에 들어갑니다. 세 점은 서로 비교할 수 없으므로 (1)에 의해 모두 극소 원소입니다.
:::

:::check[$S$가 영벡터가 아닌 지수 벡터 전체의 집합이면 $\operatorname{Min}(S)$의 원소는 몇 개인가?]
$n$개입니다. $\alpha \ne \mathbf{0}$이면 $\alpha_k \ge 1$인 $k$가 있으므로, $\alpha$는 단위 지수 $\mathbf{u}_k$ 이상이고, (3)에 의해 $\operatorname{Min}(S)$의 원소는 모두 단위 지수입니다. 거꾸로 $\mathbf{u}_k$ 이하인 지수 벡터는 $\mathbf{0}$과 $\mathbf{u}_k$뿐이므로 단위 지수는 모두 극소 원소입니다. 단위 지수는 $\mathbf{u}_1, \dots, \mathbf{u}_n$의 $n$개입니다. $n = 0$이면 $S = \emptyset$이고 극소 원소도 없습니다.
:::
