---
title: 정수의 덧셈집합
title_en: Sumsets of Integers
aliases: [정수 집합의 덧셈집합의 크기, sumsets of integers, sumsets in the integers]
kind: theorem
field: number-theory
msc: ["11B13", "11P70"]
level: undergrad
summary: 공집합이 아닌 두 유한 정수 집합의 덧셈집합은 원소를 적어도 |A| + |B| − 1 개 가지며, 두 집합이 원소를 둘 이상 가질 때 등호가 성립하는 것은 정확히 공차가 같은 등차수열일 때이다. 여러 겹 덧셈집합에 대한 같은 꼴의 어림과 등호 조건도 증명한다.
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, injective-surjective-bijective, mathematical-induction, well-ordering-principle, number-groups, infinite-subsets-of-naturals, van-der-waerden-theorem, sumset, iterated-sumset]
proof: full
sources:
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/CauchyDavenport.lean:25–27 (증명 방법의 설명), 209–213 (cauchy_davenport_mul_of_linearOrder_isCancelMul)"
    checked: original
    note: "순서가 있고 소거법칙이 성립하는 반군에서 |A + B| ≥ |A| + |B| − 1 을 증명한다. 정수에서는 (1)이다. 25–27줄은 원소를 크기순으로 놓고 a₁ + b₁ < … < a_k + b₁ < … < a_k + b_l 이 서로 다른 원소라는 것을 쓰는 방법을 적고, 이 항목의 (1)의 증명이 그 방법이다. 209–213줄에 있는 형식 증명은 A 의 최댓값과 B 의 최솟값의 합을 지나는 두 평행이동의 합집합을 센다."
  - ref: afp-additive-combinatorics
    loc: "Pluennecke_Ruzsa_Inequality.thy:711–756 (card_sumset_geq1, card_sumset_geq2)"
    checked: original
    note: "card_sumset_geq1 이 (1)과 같은 진술이고, card_sumset_geq2 는 A = B 인 경우이다. 증명은 A 에서 가장 큰 원소를 하나씩 떼는 귀납법이다."
  - ref: sanders-structure-of-set-addition
    loc: "1. Introduction, p. 2"
    checked: original
    note: "정수의 유한 등차수열 A 에서 |A + A| 가 |A| 의 2 − 1/|A| 배라는 문장이 있다. (2)에서 A = B 로 둔 등호의 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$A$와 $B$가 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이라 하자. 덧셈집합 $A + B$는 아벨군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 [[sumset|덧셈집합]]이고, $A^{+k}$는 [[iterated-sumset|여러 겹 덧셈집합]]의 것이다. $m$, $d$가 자연수일 때 $\mathbb{Z}$의 부분집합이 **길이 $m$, 공차 $d$인 등차수열**이라는 것은, 그것이 [[van-der-waerden-theorem|판데르바르던 정리]]의 진술에서 정한 등차수열의 항 전체의 집합, 곧 어떤 정수 $a$에 대하여
$$
\{a + id : i \in \mathbb{Z},\ 0 \le i \le m - 1\}
$$
이라는 것이다. 그러면 원소의 개수는 $m$이다. 다음이 성립한다.

1. (아래 어림) $|A + B| \ge |A| + |B| - 1$이다.
2. (등호의 경우)
   - (i) $A$가 길이 $m$, 공차 $d$인 등차수열이고 $B$가 길이 $n$, 공차 $d$인 등차수열이면 $A + B$는 길이 $m + n - 1$, 공차 $d$인 등차수열이다. 따라서 $|A + B| = |A| + |B| - 1$이다.
   - (ii) $|A| \ge 2$이고 $|B| \ge 2$라 하자. $|A + B| = |A| + |B| - 1$인 것은 정확히 $A$와 $B$가 공차가 같은 등차수열일 때이다.
   - (iii) $|A| = 1$이거나 $|B| = 1$이면 언제나 $|A + B| = |A| + |B| - 1$이다.
3. (여러 겹) $k$가 자연수이면 $|A^{+k}| \ge k|A| - k + 1$이다. $k \ge 2$이고 $|A| \ge 2$이면, 등호가 성립하는 것은 정확히 $A$가 등차수열일 때이다.
:::

:::english
Let $A$ and $B$ be nonempty finite subsets of $\mathbb{Z}$. The sumset $A + B$ is taken in the abelian group $(\mathbb{Z}, +)$ of (1) of the entry on groups of numbers, and $A^{+k}$ is as in the entry on iterated sumsets. For natural numbers $m$, $d$, a subset of $\mathbb{Z}$ is called an **arithmetic progression of length $m$ and common difference $d$** if it is the set of all terms of an arithmetic progression as defined in the statement of van der Waerden's theorem, that is, if it is
$$
\{a + id : i \in \mathbb{Z},\ 0 \le i \le m - 1\}
$$
for some integer $a$. It then has $m$ elements. The following hold.

1. (Lower bound) $|A + B| \ge |A| + |B| - 1$.
2. (The case of equality)
   - (i) If $A$ is an arithmetic progression of length $m$ and common difference $d$, and $B$ is one of length $n$ and common difference $d$, then $A + B$ is an arithmetic progression of length $m + n - 1$ and common difference $d$. Hence $|A + B| = |A| + |B| - 1$.
   - (ii) Let $|A| \ge 2$ and $|B| \ge 2$. Then $|A + B| = |A| + |B| - 1$ exactly when $A$ and $B$ are arithmetic progressions with the same common difference.
   - (iii) If $|A| = 1$ or $|B| = 1$, then always $|A + B| = |A| + |B| - 1$.
3. (Iterated sumsets) If $k$ is a natural number, then $|A^{+k}| \ge k|A| - k + 1$. If $k \ge 2$ and $|A| \ge 2$, equality holds exactly when $A$ is an arithmetic progression.
:::

## 직관

두 집합의 원소를 각각 작은 것부터 늘어놓고, 합 $a_i + b_j$를 바둑판의 $(i, j)$ 칸에 적습니다. 오른쪽이나 위로 한 칸 가면 수가 커집니다. 왼쪽 아래 구석에서 오른쪽 위 구석까지 한 칸씩 가는 길은 $m + n - 1$칸을 지나고, 그 길에 적힌 수는 계속 커지므로 모두 다릅니다. 이것이 (1)입니다.

구석에서 구석으로 가는 길은 여러 가지입니다. 덧셈집합의 원소가 꼭 $m + n - 1$개뿐이라면 어느 길로 가도 같은 수들을 같은 순서로 만나야 합니다. 한 칸에서 오른쪽으로 먼저 가든 위로 먼저 가든 다음에 만나는 수가 같다는 것은, $A$의 이웃한 두 원소의 간격과 $B$의 이웃한 두 원소의 간격이 같다는 뜻입니다. 그래서 모든 간격이 하나로 정해지고 두 집합은 공차가 같은 등차수열이 됩니다.

## 증명

:::idea
원소를 크기순으로 놓고 합의 표에서 한 칸씩 오르는 길을 봅니다. 길 하나가 아래 어림을 주고, 한 칸에서만 다른 두 길을 견주면 등호의 경우를 얻습니다.
:::

:::hint
$a_1 < \dots < a_m$, $b_1 < \dots < b_n$일 때 $A + B$에서 커지는 순서로 놓인 원소 $m + n - 1$개를 찾아보세요.
:::

:::hint
등호가 성립하면 길마다 $A + B$의 모든 원소를 크기순으로 지납니다. $(i, j)$에서 $(i+1, j+1)$로 가는 두 방법을 견주어 보세요.
:::

:::proof
**크기순으로 놓기.** $S$가 원소를 $N \ge 1$개 갖는 정수의 집합이면, $h(\{1, \dots, N\}) = S$이고 $i < j$일 때 늘 $h(i) < h(j)$인 함수 $h$가 정확히 하나 있다. $S \subseteq \mathbb{N}$이면 이것은 [[infinite-subsets-of-naturals|자연수의 무한 부분집합과 크기가 k 인 부분집합]]의 (5)이다. 일반적으로는 $S$가 아래로 유계이므로 $t + S \subseteq \mathbb{N}$인 정수 $t$가 있고, $t + S$에 대한 함수에서 $t$를 빼면 된다. $S$에 속하는 정수 $N$개를 $s_1 < \dots < s_N$으로 늘어놓은 것이 있으면, 이들은 서로 다르므로 $S$의 원소 전부이고([[subset-of-finite-set|유한집합의 부분집합]]의 (2)), 유일성에 의해 $s_i = h(i)$이다. 이것을 (가)라 하자.

$m = |A|$, $n = |B|$라 하고, $A$의 원소를 $a_1 < \dots < a_m$, $B$의 원소를 $b_1 < \dots < b_n$으로 놓자.

**(1)** 다음 $m + n - 1$개의 정수는 $A + B$에 속하고 앞에서부터 커진다.
$$
\begin{aligned}
&a_1 + b_1 < a_2 + b_1 < \dots < a_m + b_1 \\
&\quad < a_m + b_2 < \dots < a_m + b_n
\end{aligned}
$$
서로 다르므로 $|A + B| \ge m + n - 1$이다.

**(2)** (i) $A = \{a + id : 0 \le i \le m - 1\}$, $B = \{b + jd : 0 \le j \le n - 1\}$이라 하자. $A + B$의 원소는 $a + b + (i + j)d$ 꼴이고 $0 \le i + j \le m + n - 2$이다. 거꾸로 $0 \le l \le m + n - 2$이면, $l \le m - 1$일 때 $i = l$, $j = 0$으로, $l \ge m$일 때 $i = m - 1$, $j = l - m + 1$로 두어 $l = i + j$로 쓸 수 있다. 따라서 $A + B = \{a + b + ld : 0 \le l \le m + n - 2\}$이다. $d \ge 1$이므로 이 수들은 서로 다르다.

(ii) (i)에 의해 한쪽은 증명되었다. $m, n \ge 2$이고 $|A + B| = m + n - 1$이라 하자. $1 \le i \le m - 1$이고 $1 \le j \le n - 1$인 $i$, $j$를 하나 정한다. $(1, 1)$에서 시작하여 첫째 자리나 둘째 자리를 $1$씩 늘려 $(m, n)$에 이르는 길을 둘 고른다. 두 길 모두 $(1, 1)$에서 첫째 자리만 늘려 $(i, 1)$로, 이어서 둘째 자리만 늘려 $(i, j)$로 간다. 그다음 첫째 길은 $(i + 1, j)$를, 둘째 길은 $(i, j + 1)$을 지나 $(i + 1, j + 1)$로 간다. 그 뒤로는 두 길 모두 첫째 자리만 늘려 $(m, j + 1)$로, 이어서 둘째 자리만 늘려 $(m, n)$으로 간다. 두 길은 각각 $m + n - 1$개의 자리를 지나고, 자리 $(p, q)$에 $a_p + b_q$를 놓으면 길을 따라 커진다. $A + B$의 원소는 $m + n - 1$개이므로 (가)에 의해 두 길이 주는 두 줄은 자리마다 같다. 두 길은 $i + j$번째 자리에서만 다르므로
$$
a_{i+1} + b_j = a_i + b_{j+1}
$$
이고, 곧 $a_{i+1} - a_i = b_{j+1} - b_j$이다. 이것이 모든 $1 \le i \le m - 1$, $1 \le j \le n - 1$에서 성립한다. $d = b_2 - b_1$이라 하면 $d \ge 1$이고, $j = 1$로 두면 모든 $i$에서 $a_{i+1} - a_i = d$이며, 이어서 $i = 1$로 두면 모든 $j$에서 $b_{j+1} - b_j = a_2 - a_1 = d$이다. 따라서 $a_i = a_1 + (i - 1)d$이고 $b_j = b_1 + (j - 1)d$이다.

(iii) $B = \{b\}$이면 $A + B = b + A$이므로 덧셈집합의 (3)의 (iii)에 의해 $|A + B| = |A| = |A| + 1 - 1$이다. $|A| = 1$인 경우도 같다.

**(3)** $k$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $k = 1$이면 $A^{+1} = A$이다. $k$에서 성립하면 여러 겹 덧셈집합의 (1)과 이 정리의 (1)에 의해
$$
\begin{aligned}
|A^{+(k+1)}| &= |A^{+k} + A| \\
&\ge (k|A| - k + 1) + |A| - 1 \\
&= (k+1)|A| - (k+1) + 1
\end{aligned}
$$
이다.

$k \ge 2$, $|A| = m \ge 2$라 하자. $A$가 공차 $d$인 등차수열이면 (2)의 (i)을 되풀이하여 $A^{+k}$가 공차 $d$, 길이 $km - k + 1$인 등차수열임을 얻는다. 이 길이는 $k = 1$일 때 $m$이고, $k$가 $1$ 늘 때마다 $m - 1$씩 커지기 때문이다. $A$가 등차수열이 아니면 (2)의 (ii)에 의해 $|A^{+2}| \ge 2m$이다. $k = 2$이면 $2m > 2m - 1$이므로 등호가 아니다. $k \ge 3$이면 여러 겹 덧셈집합의 (2)에 의해 $A^{+k} = A^{+2} + A^{+(k-2)}$이므로 (1)과 방금 증명한 어림에 의해
$$
\begin{aligned}
&|A^{+k}| \\
&\quad \ge 2m + \bigl((k-2)m \\
&\qquad - (k-2) + 1\bigr) - 1 \\
&\quad = km - k + 2
\end{aligned}
$$
이고 등호가 아니다.
:::

## 예시와 반례

:::example[두 길로 확인하기]
$A = \{0, 3, 6\}$, $B = \{1, 4\}$는 공차가 $3$인 등차수열이고 $A + B = \{1, 4, 7, 10\}$은 원소가 $4 = 3 + 2 - 1$개입니다. $A' = \{0, 1, 3\}$과 $B' = \{0, 1\}$은 간격이 맞지 않는 곳이 있습니다. $a_2 = 1$에서 $a_3 = 3$으로 갈 때는 $2$가 늘고 $b_1 = 0$에서 $b_2 = 1$로 갈 때는 $1$이 늘어, $a_3 + b_1 = 3$과 $a_2 + b_2 = 2$가 다릅니다. 실제로 $A' + B' = \{0, 1, 2, 3, 4\}$는 원소가 $5$개로 $4$보다 많습니다.
:::

:::example[1부터 10까지의 정수]
$A = \{1, 2, \dots, 10\}$이면 $A + A = \{2, 3, \dots, 20\}$이므로 $|A + A| = 19 = 2 \cdot 10 - 1$입니다. (3)에 의해 $|A^{+3}| = 3 \cdot 10 - 3 + 1 = 28$이고, 실제로 $A^{+3} = \{3, 4, \dots, 30\}$입니다.
:::

:::counterexample[공차가 다른 두 등차수열]
$A = \{0, 1, 2\}$와 $B = \{0, 2, 4\}$는 각각 등차수열이지만 공차가 $1$과 $2$로 다릅니다. $A + B = \{0, 1, 2, 3, 4, 5, 6\}$은 원소가 $7$개이고 $|A| + |B| - 1 = 5$보다 많습니다. 두 집합이 등차수열이라는 것만으로는 등호가 나오지 않습니다.
:::

:::counterexample[원소가 하나인 집합]
(2)의 (ii)에서 두 집합의 크기가 $2$ 이상이라는 조건은 뺄 수 없습니다. $A = \{0, 1, 3\}$이고 $B = \{5\}$이면 $A + B = \{5, 6, 8\}$이므로 $|A + B| = 3 = |A| + |B| - 1$이지만, $A$는 등차수열이 아닙니다.
:::

## 확인 질문

:::check[$|A| = 5$이고 $|A + A| = 9$이면 $A$에 대해 무엇을 알 수 있나요?]
$9 = 5 + 5 - 1$이므로 (2)의 (ii)에서 $B = A$로 두면 $A$는 길이가 $5$인 등차수열입니다. 첫 항과 공차는 정해지지 않습니다.
:::

:::check[같은 어림이 $\mathbb{Z}_n$에서도 언제나 성립할까요?]
그렇지 않습니다. $\mathbb{Z}_n$ 전체를 $A$와 $B$로 두면 $|A + B| = n$인데, $n \ge 2$이면 $|A| + |B| - 1 = 2n - 1 > n$입니다. 증명에서 쓴 "더 큰 것을 더하면 합이 커진다"는 순서가 $\mathbb{Z}_n$에는 없습니다.
:::
