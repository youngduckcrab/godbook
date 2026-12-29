---
title: 사슬과 반사슬의 예
title_en: Examples of Chains and Antichains
aliases: [높이와 너비의 예, 사슬과 반사슬의 예, 부분집합의 높이와 너비, examples of height and width]
kind: proposition
field: combinatorics
msc: ["06A07", "05D05"]
level: undergrad
summary: 유한 부분순서집합의 원소의 개수는 높이와 너비의 곱을 넘지 않는다. 이것을 서로 다른 실수의 열에 쓰면 에르되시–세케레시의 단조 부분열 정리가 나온다. 원소가 n개인 집합의 부분집합 전체의 높이는 n+1이고 너비는 가장 큰 이항계수이며, 12의 약수의 높이는 4, 너비는 2이다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, pigeonhole-principle, power-set, prime-number, well-ordering-principle, even-and-odd, divisibility, order-properties-of-reals, sum-over-a-finite-set, counting-by-fibres, partial-order, chain-and-initial-segment, order-preserving-map, examples-of-partial-orders, binomial-coefficient, lym-inequality, sperner-theorem, erdos-szekeres-monotone-subsequence, divisor-pairs, covering-relation-and-hasse-diagram, linear-extension, mirsky-theorem, dilworth-theorem]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "The Subset Lattice, source/s_posets_subset-lattice.ptx:5–40; Basic Notation and Terminology, source/s_posets_intro.ptx:128–155"
    checked: original
    note: "The Subset Lattice 는 {1, …, t} 의 부분집합 전체를 포함 관계로 본 부분순서집합의 높이가 t + 1 이라고 적고, 스퍼너의 정리를 너비가 t 를 2 로 나눈 몫 자리의 이항계수와 같다는 꼴로 진술한다. (3)과 같은 내용이다. 그 자리에서 높이에 관한 문장에는 증명을 붙이지 않는다. 부분순서집합을 만드는 방법을 든 Example(source/s_posets_intro.ptx:128–155)은 자연수의 집합을 나눔으로 순서를 주는 것과, 전순서 여럿의 공통 부분으로 부분순서를 만드는 것을 든다. (4)는 앞의 것의 한 경우이고, (2)의 순서는 자리의 순서와 값의 순서라는 두 전순서의 공통 부분이므로 뒤의 것의 한 경우이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.7 Sperner's Theorem, Definition 1.7.3, Example 1.7.4, Theorem 1.7.6 과 증명, p.36–38"
    checked: original
    note: "집합 [n] 의 부분집합 전체에서 사슬과 anti-chain 을 정하고, 가장 큰 anti-chain 은 크기가 n/2 를 내림하거나 올림한 수인 부분집합 전체뿐임을 증명한다. (3)의 너비는 그 크기이고, 가장 큰 반사슬이 어떤 것인지까지는 (3)이 말하지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이다. 부분순서집합은 [[partial-order|부분순서와 전순서]], 유한 부분순서집합은 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]], 반사슬은 [[lym-inequality|반사슬과 LYM 부등식]], 높이 $h(P)$는 [[mirsky-theorem|높이와 미르스키의 정리]], 너비 $w(P)$는 [[dilworth-theorem|너비와 딜워스의 정리]]의 것이다. 실수의 열과 그 순증가 부분열, 순감소 부분열은 [[erdos-szekeres-monotone-subsequence|에르되시–세케레시의 단조 부분열 정리]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]], $n$의 양의 약수의 집합 $\operatorname{Div}(n)$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 것이다. 다음이 성립한다.

1. (높이와 너비의 곱) $(P, \preceq)$가 유한 부분순서집합이면 $|P| \le h(P) \cdot w(P)$이다. 따라서 $r$, $s$가 $0$ 이상인 정수이고 $|P| \ge rs + 1$이면, $P$에는 원소가 $r + 1$개인 사슬이 있거나 원소가 $s + 1$개인 반사슬이 있다.
2. (수의 열에서 만든 순서) $N$이 자연수이고 $x_1, \dots, x_N$이 서로 다른 실수의 열이라 하자. $\{1, \dots, N\}$ 위에서 "$i \le j$이고 $x_i \le x_j$"일 때 $i \sqsubseteq j$로 정하면 $\sqsubseteq$는 부분순서이다. $k$가 자연수일 때, 길이 $k$인 순증가 부분열이 있는 것은 정확히 $(\{1, \dots, N\}, \sqsubseteq)$에 원소가 $k$개인 사슬이 있을 때이고, 길이 $k$인 순감소 부분열이 있는 것은 정확히 원소가 $k$개인 반사슬이 있을 때이다. 따라서 (1)에서 에르되시–세케레시의 단조 부분열 정리의 (1)이 나온다.
3. (부분집합 전체) $X$가 원소를 $n$개 갖는 집합이면 $(\mathscr{P}(X), \subseteq)$의 높이는 $n + 1$이고 너비는 $C(n, m)$이다. 여기서 $m$은 $n$을 $2$로 나눈 몫이다.
4. ($12$의 약수) $\operatorname{Div}(12) = \{1, 2, 3, 4, 6, 12\}$에 "나눈다"로 순서를 주면 높이는 $4$이고 너비는 $2$이다. $\{\{1, 2, 4, 12\}, \{3, 6\}\}$은 원소가 $2$개인 사슬 분할이고, $\{\{1\}, \{2, 3\}, \{4, 6\}, \{12\}\}$는 원소가 $4$개인 반사슬 분할이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1), (Z3)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. 정수의 순서와 실수의 순서가 같다는 것은 [[order-properties-of-reals]]의 (10)이다.
:::

:::english
Finite sets and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements. Partially ordered sets are as in the entry on partial orders, finite partially ordered sets as in the entry on the covering relation, chains as in the entry on chains and initial segments, antichains as in the entry on antichains and the LYM inequality, the height $h(P)$ as in the entry on height and Mirsky's theorem, and the width $w(P)$ as in the entry on width and Dilworth's theorem. Sequences of real numbers with their strictly increasing and strictly decreasing subsequences are as in the entry on the Erdős–Szekeres theorem, binomial coefficients $C(n, k)$ as in the entry on them, and the set $\operatorname{Div}(n)$ of positive divisors of $n$ as in the entry on divisor pairs. The following hold.

1. (The product of height and width) If $(P, \preceq)$ is a finite partially ordered set, then $|P| \le h(P) \cdot w(P)$. Hence if $r$, $s$ are integers at least $0$ and $|P| \ge rs + 1$, then $P$ has a chain with $r + 1$ elements or an antichain with $s + 1$ elements.
2. (The order made from a sequence of numbers) Let $N$ be a natural number and $x_1, \dots, x_N$ a sequence of distinct real numbers. Setting $i \sqsubseteq j$ on $\{1, \dots, N\}$ when "$i \le j$ and $x_i \le x_j$" makes $\sqsubseteq$ a partial order. For a natural number $k$, there is a strictly increasing subsequence of length $k$ exactly when $(\{1, \dots, N\}, \sqsubseteq)$ has a chain with $k$ elements, and a strictly decreasing subsequence of length $k$ exactly when it has an antichain with $k$ elements. Hence (1) of the entry on the Erdős–Szekeres theorem follows from (1).
3. (All subsets) If $X$ is a set with $n$ elements, then $(\mathscr{P}(X), \subseteq)$ has height $n + 1$ and width $C(n, m)$, where $m$ is the quotient of $n$ divided by $2$.
4. (The divisors of $12$) Order $\operatorname{Div}(12) = \{1, 2, 3, 4, 6, 12\}$ by divisibility. Its height is $4$ and its width is $2$. $\{\{1, 2, 4, 12\}, \{3, 6\}\}$ is a chain partition with $2$ members, and $\{\{1\}, \{2, 3\}, \{4, 6\}, \{12\}\}$ is an antichain partition with $4$ members.

In the proofs we use (Z1) and (Z3) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7) and (L1)–(L3) of the entry on the well-ordering principle, and the fact accepted in the entry on even and odd numbers that sums and products of integers are integers. That the order of the integers agrees with the order of the reals is (10) of the entry on order properties of the reals.
:::

## 직관

높이가 $h$이고 너비가 $w$인 부분순서집합은 층이 $h$개인 건물과 같습니다. 층마다 원소가 $w$개까지만 들어가므로 전체는 $hw$개를 넘지 못합니다. 거꾸로 말하면 원소가 많은 부분순서집합에는 긴 사슬이나 큰 반사슬이 반드시 있습니다.

(2)는 이 사실을 수의 열에 옮긴 것입니다. 수의 열의 항마다 자리와 값이라는 두 수가 있습니다. 자리도 앞이고 값도 작으면 더 작은 원소로 봅니다. 두 항이 비교되면 앞의 것이 더 작은 값이고, 비교되지 않으면 앞의 것이 더 큰 값입니다. 그래서 사슬은 커지는 부분열이고 반사슬은 작아지는 부분열입니다. 단조 부분열 정리의 증명에서 항마다 붙인 이름표는, 이 부분순서집합에서 그 항의 높이입니다.

(3)과 (4)는 높이와 너비를 실제로 구하는 방법을 보여 줍니다. 하나의 수를 정할 때마다 두 가지를 내놓습니다. 그만큼 큰 사슬(반사슬) 하나와, 그보다 클 수 없게 하는 반사슬(사슬) 분할 하나입니다.

## 증명

:::idea
(1)은 미르스키의 정리의 반사슬 분할의 원소를 센다. (2)는 사슬과 반사슬을 자리의 순서로 늘어놓는다. (3)의 높이는 사슬에서 원소의 개수가 모두 다르다는 것으로, 너비는 스퍼너 정리로 얻는다.
:::

:::proof
**(1)의 증명.** $h = h(P)$, $w = w(P)$라 하자. $x$에 $h_P(x)$를 대응시키는 함수 $p : P \to \{1, \dots, h\}$의 섬유는 [[mirsky-theorem|높이와 미르스키의 정리]]의 (3)의 $A_1, \dots, A_h$이고, 이것들은 반사슬이므로 원소가 $w$개 이하이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii), (iv)에 의해
$$
|P| = \sum_{i \in \{1, \dots, h\}} |A_i| \le h w
$$
이다. $P = \emptyset$이면 양변이 $0$이다.

$|P| \ge rs + 1$이라 하자. $h \le r$이고 $w \le s$라면 (Z3)에 의해 $hw \le rw \le rs$이므로 $|P| \le rs$가 되어 모순이다. 따라서 $h \ge r + 1$이거나 $w \ge s + 1$이다. 앞의 경우 원소가 $h$개인 사슬이 있고, 그 부분집합은 사슬이므로([[chain-and-initial-segment|사슬과 시작 마디]]의 (1)의 (i)) 원소가 $r + 1$개인 사슬이 있다. 뒤의 경우 원소가 $w$개인 반사슬의 부분집합은 반사슬이므로 원소가 $s + 1$개인 반사슬이 있다.

**(2)의 증명.** 정수의 $\le$와 실수의 $\le$가 부분순서이므로 $\sqsubseteq$는 반사적이고 추이적이며, $i \sqsubseteq j$이고 $j \sqsubseteq i$이면 $i \le j$이고 $j \le i$이므로 $i = j$이다. $i < j$라 하자. $j \sqsubseteq i$는 성립하지 않으므로, $i$와 $j$가 비교 가능한 것은 정확히 $x_i \le x_j$일 때이다. $x_i \ne x_j$이므로

(ㄱ) $i < j$이면, $i$와 $j$가 비교 가능한 것은 정확히 $x_i < x_j$일 때이고, 비교 가능하지 않은 것은 정확히 $x_i > x_j$일 때이다.

$s : \{1, \dots, k\} \to \{1, \dots, N\}$이 순증가이고 $x_{s(1)}, \dots, x_{s(k)}$가 순증가 부분열이면, $s$는 단사이므로 $\{s(1), \dots, s(k)\}$는 원소가 $k$개이고 (ㄱ)에 의해 사슬이다. 순감소 부분열이면 (ㄱ)에 의해 반사슬이다. 거꾸로 $K \subseteq \{1, \dots, N\}$이 원소를 $k$개 갖는다고 하자. [[linear-extension|선형 확장]]의 (5)를 사슬 $(K, \le)$에 쓰면 $a < b$일 때 $s(a) < s(b)$인 전단사 $s : \{1, \dots, k\} \to K$가 있다. $K$가 사슬이면 (ㄱ)에 의해 $x_{s(1)}, \dots, x_{s(k)}$는 순증가 부분열이고, $K$가 반사슬이면 순감소 부분열이다.

$m$, $n$이 자연수이고 $N \ge mn + 1$이면 (1)을 $r = m$, $s = n$으로 써서 원소가 $m + 1$개인 사슬이나 원소가 $n + 1$개인 반사슬을 얻고, 방금 보인 것에 의해 길이 $m + 1$인 순증가 부분열이 있거나 길이 $n + 1$인 순감소 부분열이 있다.

**(3)의 증명.** $\mathcal{K}$가 $(\mathscr{P}(X), \subseteq)$의 사슬이라 하자. $A, B \in \mathcal{K}$이고 $|A| = |B|$이면 $A \subseteq B$이거나 $B \subseteq A$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $A = B$이다. 따라서 $A$를 $|A| + 1$로 보내는 함수 $\mathcal{K} \to \{1, \dots, n + 1\}$은 단사이고, [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 $|\mathcal{K}| \le n + 1$이다. 한편 $g : \{1, \dots, n\} \to X$를 전단사라 하면 $0 \le i \le n$인 정수 $i$마다 $B_i = g(\{1, \dots, i\})$는 원소가 $i$개이고 $i \le j$이면 $B_i \subseteq B_j$이므로 $\{B_0, \dots, B_n\}$은 원소가 $n + 1$개인 사슬이다. 따라서 높이는 $n + 1$이다. 너비에 관한 문장은 [[sperner-theorem|스퍼너 정리]]의 (3)이다.

**(4)의 증명.** $12$ 이하인 자연수를 나누어 보면 $\operatorname{Div}(12) = \{1, 2, 3, 4, 6, 12\}$이다. [[examples-of-partial-orders|부분순서의 예]]의 (1)의 (i)과 부분순서와 전순서의 (4)에 의해 나눔은 이 집합 위의 부분순서이다. $1 \mid 2$, $2 \mid 4$, $4 \mid 12$이므로 $\{1, 2, 4, 12\}$는 사슬이고, $3 \mid 6$이므로 $\{3, 6\}$은 사슬이다. 이 둘은 서로소이고 합집합이 전체이므로 사슬 분할이다. $2 \nmid 3$, $3 \nmid 2$, $4 \nmid 6$, $6 \nmid 4$이므로 $\{1\}$, $\{2, 3\}$, $\{4, 6\}$, $\{12\}$는 반사슬이고, 서로소이며 합집합이 전체이므로 반사슬 분할이다. 높이와 미르스키의 정리의 (1)에 의해 원소가 $4$개인 반사슬 분할이 있으면 사슬의 원소는 $4$개 이하이고, $\{1, 2, 4, 12\}$가 있으므로 높이는 $4$이다. 사슬 분할의 원소가 $2$개이고 $\{4, 6\}$이 원소가 $2$개인 반사슬이므로 [[dilworth-theorem|너비와 딜워스의 정리]]의 (3)에 의해 너비는 $2$이다.
:::

## 예시와 반례

:::example[수의 열을 부분순서집합으로 보기]
열 $3, 5, 1, 4, 2$에서는 자리 $1, 2, 3, 4, 5$에 순서를 줍니다. $1 \sqsubseteq 2$($3 < 5$), $1 \sqsubseteq 4$($3 < 4$), $3 \sqsubseteq 4$($1 < 4$), $3 \sqsubseteq 5$($1 < 2$)이고 다른 쌍은 비교되지 않습니다. 원소가 셋인 사슬은 없으므로 높이는 $2$이고, 자리 $\{2, 4, 5\}$는 반사슬이며 값 $5, 4, 2$로 된 순감소 부분열입니다. 원소가 $5 = 2 \cdot 2 + 1$개이므로 (1)에 의해 원소가 셋인 사슬이나 반사슬이 있어야 하고, 여기서는 뒤의 것이 있습니다.
:::

:::example[곱이 정확히 원소의 개수가 되는 경우와 아닌 경우]
원소가 $6$개인 $\operatorname{Div}(12)$에서는 $h \cdot w = 4 \cdot 2 = 8$로 원소의 개수보다 큽니다. 층마다 원소의 개수가 $1, 2, 2, 1$이기 때문입니다. $\operatorname{Div}(4) = \{1, 2, 4\}$는 사슬이어서 $h \cdot w = 3 \cdot 1 = 3$으로 원소의 개수와 같습니다. 서로 다른 두 묶음의 원소가 모두 비교되지 않도록 원소가 $r$개인 사슬 $s$개를 나란히 놓으면 높이는 $r$, 너비는 $s$, 원소는 $rs$개입니다($r, s \ge 1$). 그래서 (1)의 뒷부분에서 $rs + 1$을 $rs$로 바꿀 수 없습니다.
:::

:::counterexample[높이와 너비가 같아도 순서는 다를 수 있다]
원소가 넷인 두 부분순서집합을 견주어 봅니다. 하나는 $a \prec b$, $c \prec d$뿐이고, 다른 하나는 여기에 $a \prec d$를 더한 것입니다. 둘 다 높이가 $2$이고 너비가 $2$이지만 비교 가능한 쌍의 개수가 다르므로 순서동형이 아닙니다. 둘째에서 $\{a, c\}$와 $\{b, d\}$는 반사슬이고 원소가 셋인 반사슬은 없습니다.
:::

## 확인 질문

:::check[$n$의 약수에 "나눈다"로 순서를 주었을 때 높이는 얼마인가?]
$n$의 소인수를 겹쳐 센 개수에 $1$을 더한 것입니다. 약수의 사슬에서 다음 약수로 갈 때마다 $2$ 이상인 수를 곱해야 하고, 소수를 하나씩 곱해 가는 것이 가장 느리게 올라가는 길입니다. $12 = 2 \cdot 2 \cdot 3$이면 $3 + 1 = 4$이고, $30 = 2 \cdot 3 \cdot 5$도 $4$이며, $n = 1$이면 $1$입니다.
:::

:::check[원소가 $10$개인 부분순서집합에 원소가 $4$개인 사슬이 없다면 무엇을 알 수 있는가?]
$10 = 3 \cdot 3 + 1$이므로 (1)을 $r = s = 3$으로 쓰면 원소가 $4$개인 반사슬이 있습니다.
:::
