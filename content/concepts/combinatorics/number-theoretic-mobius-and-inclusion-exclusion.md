---
title: 정수의 뫼비우스 함수와 포함배제를 부분순서집합에서 보기
title_en: The Number-Theoretic Möbius Function and Inclusion–Exclusion from Partially Ordered Sets
aliases: [약수의 순서의 뫼비우스 함수, 정수의 뫼비우스 반전과 부분순서집합, 포함배제와 뫼비우스 반전, Möbius function of the divisor poset, inclusion-exclusion via Möbius inversion]
kind: theorem
field: combinatorics
msc: ["06A07", "11A25", "05A19"]
level: undergrad
summary: 자연수 n 의 양의 약수 전체에 나누어떨어짐을 순서로 주면 그 뫼비우스 함수의 d, e 에서의 값은 정수론의 μ(e/d) 이다. 그래서 정수론의 뫼비우스 반전은 약수의 순서에서, 포함배제의 원리는 첨자 집합의 부분집합의 순서에서 부분순서집합의 뫼비우스 반전을 쓴 것이다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, counting-by-fibres, partial-order, prime-number, divisibility, divisibility-is-transitive, prime-power-divisors, divisor-pairs, arithmetic-function, mobius-function, mobius-inversion, inclusion-exclusion-principle, number-of-functions, group, power-in-a-group, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, covering-relation-and-hasse-diagram, incidence-algebra, mobius-function-of-a-poset, mobius-inversion-on-a-poset, mobius-function-of-a-product-poset]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.4 Theorem 4.4.1, Theorem 4.4.2, p.69; 4.5.1 Theorem 4.5.1 의 3, p.71; 4.5.2 Example 4.5.3, p.73; 4.5.4 의 곱에 관한 문단의 3, p.75"
    checked: original
    note: "4.4 는 포함배제를 두 꼴로 적고, Theorem 4.5.1 의 3 이 약수의 순서의 뫼비우스 함수로 (1)이며, Example 4.5.3 이 포함배제와 정수론의 뫼비우스 반전을 부분순서집합의 반전의 특별한 경우로 읽는다. 이 책은 약수의 순서를 사슬의 곱으로 보아 값을 얻는다. 이 항목의 (1)의 증명은 정수론의 뫼비우스 함수의 약수 위의 합을 쓴다. Theorem 4.4.2 의 1 은 S 의 성질을 모두 갖는 원소의 수에서 S 의 성질만 정확히 갖는 원소의 수를 되찾는 식으로 읽히며, (3)과 같은 식이다. 예시 '정확히 하나에만 들어가는 원소의 수'도 그런 수를 구한다."
  - ref: godsil-introduction-to-the-moebius-function
    loc: "3 Products, Lemma 3.1 과 그다음 문단, p.5; 4 Derangements, p.5–6"
    checked: original
    note: "3 은 부분집합의 순서의 뫼비우스 함수를 적는다. (3)은 그 값을 위쪽 합의 반전에 넣은 것이다. 4 는 같은 계산으로 S 의 점만 정확히 고정하는 순열의 수를 S 의 점을 모두 고정하는 순열의 수에서 구하고, 고정점이 없는 순열을 센다. (3)을 순열의 집합에 쓴 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합, 부분집합, 차집합, 멱집합, 함수는 [[set]], [[subset]], [[set-operations|집합의 연산]], [[power-set]], [[function|함수]]의 것이고, [[finite-set|유한집합]] $A$의 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 부분순서집합은 [[partial-order|부분순서와 전순서]], 유한 부분순서집합은 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], $\mu_P$는 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 것이다. 나누어떨어짐 $a \mid b$는 [[divisibility|나누어떨어짐]], $\operatorname{Div}(n)$과 $\sum_{d \mid n}$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]], 자연수에서 정의된 정수론의 뫼비우스 함수 $\mu$는 [[mobius-function|뫼비우스 함수]]의 것이다. 정수의 거듭제곱 $(-1)^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]], 정수배 $n \cdot a$는 [[power-in-a-group|군의 거듭제곱]]의 (4), 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $\mu(n)$은 정수이다(뫼비우스 함수의 (4)의 (iii)). 첨자가 없는 $\mu$는 정수론의 것이고, 부분순서집합의 것에는 늘 아래 첨자를 붙인다.

다음이 성립한다.

1. (약수의 순서) $n$이 자연수이면 $\operatorname{Div}(n)$은 나누어떨어짐 $\mid$를 순서로 하여 공집합이 아닌 유한 부분순서집합이다. $d, e \in \operatorname{Div}(n)$이고 $d \mid e$이면
   $$
   \mu_{\operatorname{Div}(n)}(d, e) = \mu(e/d)
   $$
   이다.
2. (정수론의 뫼비우스 반전) $G$가 덧셈 표기로 쓰는 [[group|아벨군]]이고 $f, F : \mathbb{N} \to G$가 함수라 하자. 다음 두 조건은 서로 같다.
   - (i) 모든 자연수 $n$에서 $F(n) = \sum_{d \mid n} f(d)$이다.
   - (ii) 모든 자연수 $n$에서 $f(n) = \sum_{d \mid n} \mu(n/d) \cdot F(d)$이다.
   
   $G$가 실수의 덧셈군이면 이것은 [[mobius-inversion|뫼비우스 반전]]의 (2)이다. 여기서 $\sum_{d \mid n}$은 $\operatorname{Div}(n)$ 위의 $G$에서의 합이다.
3. (포함배제) $X$가 유한집합이고 $n \ge 0$이 정수이며 $A_1, \dots, A_n$이 $X$의 부분집합이라 하자. $A_J$, $U$, $T(x)$, $\mathcal{Q}_n = \mathscr{P}(\{1, \dots, n\})$은 [[inclusion-exclusion-principle|포함배제의 원리]]의 것이다. $K \in \mathcal{Q}_n$이면
   $$
   \begin{aligned}
   &|\{x \in X : T(x) = K\}| \\
   &\quad = \sum_{J \in \mathcal{Q}_n,\ K \subseteq J} (-1)^{|J - K|}\, |A_J|
   \end{aligned}
   $$
   이다. $K = \emptyset$이면 왼쪽은 $|X - U|$이고, 이것은 포함배제의 원리의 (3)의 (i)의 첫째 등식이다.
:::

:::english
Sets, subsets, differences, power sets and functions are as in their entries, and the number of elements $|A|$ of a finite set $A$ is as in the entry on its uniqueness. Partially ordered sets are as in the entry on partial and total orders, finite partially ordered sets as in the entry on the covering relation and Hasse diagrams, and $\mu_P$ as in the entry on the Möbius function of a partially ordered set. Divisibility $a \mid b$ is as in its entry, $\operatorname{Div}(n)$ and $\sum_{d \mid n}$ are as in the entry on divisor pairs, and the number-theoretic Möbius function $\mu$ defined on the natural numbers is as in the entry on the Möbius function. The integer powers $(-1)^k$ are as in the entry on divisors of prime powers, integer multiples $n \cdot a$ as in part (4) of the entry on powers in a group, and sums over a finite set as in the entry on sums over a finite set with values in an abelian group. The value $\mu(n)$ is an integer (part (4)(iii) of the entry on the Möbius function). The symbol $\mu$ without a subscript is the number-theoretic one, and the one for partially ordered sets always carries a subscript.

The following hold.

1. (The order on divisors) If $n$ is a natural number, then $\operatorname{Div}(n)$ with divisibility $\mid$ as its order is a nonempty finite partially ordered set. If $d, e \in \operatorname{Div}(n)$ and $d \mid e$, then
   $$
   \mu_{\operatorname{Div}(n)}(d, e) = \mu(e/d).
   $$
2. (Möbius inversion in number theory) Let $G$ be an abelian group written additively, and let $f, F : \mathbb{N} \to G$ be functions. The following two conditions are equivalent.
   - (i) $F(n) = \sum_{d \mid n} f(d)$ for every natural number $n$.
   - (ii) $f(n) = \sum_{d \mid n} \mu(n/d) \cdot F(d)$ for every natural number $n$.
   
   When $G$ is the additive group of the real numbers, this is part (2) of the entry on Möbius inversion. Here $\sum_{d \mid n}$ is the sum in $G$ over $\operatorname{Div}(n)$.
3. (Inclusion–exclusion) Let $X$ be a finite set, $n \ge 0$ an integer, and $A_1, \dots, A_n$ subsets of $X$. The notations $A_J$, $U$, $T(x)$ and $\mathcal{Q}_n = \mathscr{P}(\{1, \dots, n\})$ are as in the entry on the inclusion–exclusion principle. If $K \in \mathcal{Q}_n$, then
   $$
   \begin{aligned}
   &|\{x \in X : T(x) = K\}| \\
   &\quad = \sum_{J \in \mathcal{Q}_n,\ K \subseteq J} (-1)^{|J - K|}\, |A_J|.
   \end{aligned}
   $$
   If $K = \emptyset$, the left-hand side is $|X - U|$, and this is the first equation of (i) of part (3) of the entry on the inclusion–exclusion principle.
:::

## 직관

정수론의 뫼비우스 반전과 포함배제의 원리는 따로 배운 두 공식이지만 하는 일이 같습니다. 둘 다 "모두 더한 값"에서 처음 값을 되찾습니다. 하나는 약수 위에서 더하고, 하나는 겹친 정도를 나타내는 첨자 집합 위에서 더합니다. 순서만 다르게 잡으면 부분순서집합 위의 뫼비우스 반전 하나로 두 공식이 모두 나옵니다.

약수의 순서에서 $d$와 $e$ 사이의 구간은 모양이 $e/d$의 약수 전체와 같습니다. $d$로 모두 나누면 $d$가 $1$로, $e$가 $e/d$로 가기 때문입니다. 그래서 두 인수를 갖는 뫼비우스 함수의 값이 $e/d$ 하나로 정해집니다.

포함배제에서는 $x \in X$마다 $x$가 들어 있는 집합의 번호를 모은 $T(x)$를 봅니다. 우리가 쉽게 셀 수 있는 $|A_J|$는 "번호가 적어도 $J$를 품는 원소"의 수이고, 알고 싶은 것은 "번호가 정확히 $K$인 원소"의 수입니다. 적어도와 정확히 사이를 오가는 것이 위쪽 합의 반전입니다.

자연수 전체에 나누어떨어짐을 순서로 주면 무한집합이어서 앞의 정리를 바로 쓸 수 없습니다. 그러나 $n$에 관한 등식에는 $n$의 약수만 나오므로 $\operatorname{Div}(n)$마다 따로 쓰면 됩니다.

## 증명

:::idea
(1)은 $c$를 $e/c$로 보내는 전단사로 뫼비우스 함수의 합의 조건을 정수론의 약수 위의 합으로 바꾼다. (2)는 $n$마다 $\operatorname{Div}(n)$에 아래쪽 합의 반전을, (3)은 $\mathcal{Q}_n$에 위쪽 합의 반전을 쓴다.
:::

:::hint
(3)에서 $h(K) = |\{x \in X : T(x) = K\}|$로 두고, $|A_J|$를 $h$의 값들의 합으로 써 보세요. $x \in A_J$인 것은 정확히 $J \subseteq T(x)$일 때입니다.
:::

:::proof
**(1)의 증명.** $\operatorname{Div}(n)$은 $1$을 원소로 갖는 유한집합이다([[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 (1)의 (i)). $a = a \cdot 1$이므로 $\mid$는 반사적이고, [[divisibility-is-transitive]]에 의해 추이적이다. $a, b \in \operatorname{Div}(n)$이고 $a \mid b$, $b \mid a$이면 자연수의 양의 약수는 그 수 이하이므로([[prime-number]]) $a \le b$이고 $b \le a$여서 $a = b$이다. 따라서 $\mid$는 부분순서이다.

$d \mid e$에서 $u(d, e) = \mu(e/d)$로 $u \in \operatorname{Inc}(\operatorname{Div}(n), \mathbb{Z})$를 정한다. $e/d$는 자연수이다. $d, e \in \operatorname{Div}(n)$이고 $d \mid e$라 하자. $e$의 양의 약수는 $n$의 양의 약수이므로 구간은 $[d, e] = \{c \in \mathbb{N} : d \mid c \text{이고 } c \mid e\}$이다. $c \in [d, e]$이면 $c = dk$, $e = cl$인 자연수 $k$, $l$이 있고 $e/c = l$, $e/d = kl$이므로 $e/c \in \operatorname{Div}(e/d)$이다. 거꾸로 $l \in \operatorname{Div}(e/d)$이면 $e/d = kl$인 자연수 $k$가 있고 $e = (dk) l$이므로 $e/l = dk \in [d, e]$이다. $e/(e/c) = c$이고 $e/(e/l) = l$이므로 $c$를 $e/c$로 보내는 함수는 $[d, e]$에서 $\operatorname{Div}(e/d)$로의 전단사이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)과 [[mobius-function|뫼비우스 함수]]의 (1)에 의해
$$
\begin{aligned}
\sum_{c \in [d, e]} u(c, e) &= \sum_{c \in [d, e]} \mu(e/c) \\
&= \sum_{b \mid e/d} \mu(b)
\end{aligned}
$$
는 $e/d = 1$, 곧 $d = e$이면 $1$이고 아니면 $0$이다(정수의 합은 $\mathbb{Z}$에서 셈하나 $\mathbb{R}$에서 셈하나 같다. 합 항목의 (2)의 (ii)와 (5)의 (ii)). [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (1)의 (ii)에 의해 $u = \mu_{\operatorname{Div}(n)}$이다.

**(2)의 증명.** $n$을 하나 정하고 $P = \operatorname{Div}(n)$으로 둔다. $m \in P$이면 $P$에서 $m$의 아래쪽 원소, 곧 $d \mid m$인 $d \in P$ 전체의 집합은 $\operatorname{Div}(m)$이다. $m$의 약수는 $n$의 약수이기 때문이다. 따라서 (i)이 성립하면 $f$와 $F$를 $P$로 제한한 함수는 $P$에서 [[mobius-inversion-on-a-poset|부분순서집합 위의 뫼비우스 반전]]의 (1)의 (i)을 만족하고, 그 (ii)를 $x = n$에서 쓰면 이 항목의 (1)에 의해
$$
\begin{aligned}
f(n) &= \sum_{d \mid n} \mu_P(d, n) \cdot F(d) \\
&= \sum_{d \mid n} \mu(n/d) \cdot F(d)
\end{aligned}
$$
이다. $n$은 임의이므로 (ii)가 성립한다. 거꾸로 (ii)가 모든 자연수에서 성립하면 $m \in P$에서도 성립하고 $\mu(m/d) = \mu_P(d, m)$이므로, 반전 정리의 (1)의 (ii)가 $P$에서 성립하고 그 (i)을 $x = n$에서 쓰면 $F(n) = \sum_{d \mid n} f(d)$이다. $G = \mathbb{R}$이면 정수배 $\mu(n/d) \cdot F(d)$는 실수의 곱이고 합은 실수의 유한집합 위의 합이므로(합 항목의 (2)의 (ii)) 뫼비우스 반전의 (2)의 두 조건이 된다.

**(3)의 증명.** $K \in \mathcal{Q}_n$에서 $h(K) = |\{x \in X : T(x) = K\}|$로 두자. $J \in \mathcal{Q}_n$이면 포함배제의 원리의 (1)의 (i)에 의해 $A_J = \{x \in X : J \subseteq T(x)\}$이다. $x \in A_J$를 $T(x)$로 보내는 함수의 값은 $J$를 품는 $\mathcal{Q}_n$의 원소이고, $J \subseteq K$이면 $K$ 위의 섬유는 $\{x \in X : T(x) = K\}$이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해
$$
|A_J| = \sum_{K \in \mathcal{Q}_n,\ J \subseteq K} h(K)
$$
이다(여기서도 정수의 합은 $\mathbb{Z}$에서의 합으로 읽는다). 이것은 포함을 순서로 하는 유한 부분순서집합 $\mathcal{Q}_n$과 $G = \mathbb{Z}$에서, $J$에서의 값이 $|A_J|$인 함수와 $h$가 반전 정리의 (2)의 (i)을 만족한다는 것이다. 그 (ii)와 [[mobius-function-of-a-product-poset|곱의 뫼비우스 함수와 부분집합의 뫼비우스 함수]]의 (2)에 의해
$$
\begin{aligned}
h(K) &= \sum_{J \in \mathcal{Q}_n,\ K \subseteq J} \mu_{\mathcal{Q}_n}(K, J)\, |A_J| \\
&= \sum_{J \in \mathcal{Q}_n,\ K \subseteq J} (-1)^{|J - K|}\, |A_J|
\end{aligned}
$$
이다. $T(x) = \emptyset$인 것은 정확히 $x \notin U$일 때이므로(포함배제의 원리의 (1)의 (i)) $h(\emptyset) = |X - U|$이다.
:::

## 예시와 반례

:::example[12 의 약수의 순서]
$\operatorname{Div}(12) = \{1, 2, 3, 4, 6, 12\}$입니다. $\mu_{\operatorname{Div}(12)}(1, 12) = \mu(12) = 0$이고 $\mu_{\operatorname{Div}(12)}(2, 12) = \mu(6) = 1$입니다. $2$와 $12$ 사이에는 $4$와 $6$이 있고 이 둘은 서로를 나누지 않으므로, 사이에 비교할 수 없는 원소가 둘인 구간의 값 $2 - 1 = 1$과 맞습니다.
:::

:::example[정확히 하나에만 들어가는 원소의 수]
$n = 2$이고 $K = \{1\}$이면 (3)은 $A_1$에만 들어 있는 원소의 수가 $|A_1| - |A_1 \cap A_2|$라는 것입니다. $K = \emptyset$이면 $|X| - |A_1| - |A_2| + |A_1 \cap A_2|$이고, $K = \{1, 2\}$이면 항이 하나여서 $|A_1 \cap A_2|$입니다.
:::

:::counterexample[약수 하나에서만 성립하는 합]
(2)의 (i)을 $n = 2$에서만 가정하면 $f(2)$를 알 수 없습니다. $F(1) = 0$, $F(2) = 1$, $f(1) = 1$, $f(2) = 0$이면 $F(2) = f(1) + f(2)$이지만 $\mu(2) F(1) + \mu(1) F(2) = 1$은 $f(2)$가 아닙니다. $n = 1$에서도 성립해야 합니다.
:::

## 확인 질문

:::check[$\operatorname{Div}(8)$의 뫼비우스 함수를 사슬의 값으로 구하면 정수론의 값과 맞는가?]
맞습니다. $\operatorname{Div}(8) = \{1, 2, 4, 8\}$은 사슬입니다. 사슬의 값은 같은 원소에서 $1$, 바로 위에서 덮으면 $-1$, 더 멀면 $0$이고, $\mu(1) = 1$, $\mu(2) = -1$, $\mu(4) = \mu(8) = 0$과 같습니다.
:::

:::check[$n = 0$이면 (3)은 무엇을 말하는가?]
$\mathcal{Q}_0 = \{\emptyset\}$이고 $K = J = \emptyset$뿐입니다. $A_\emptyset = X$이고 모든 $x$에서 $T(x) = \emptyset$이므로 양쪽이 $|X|$입니다.
:::
