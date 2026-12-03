---
title: 교란순열과 그 개수
title_en: Derangements and Their Number
aliases: [교란순열, 완전순열, 고정점이 없는 치환, 교란순열의 개수, derangement, number of derangements, subfactorial, hat check problem]
kind: theorem
field: combinatorics
msc: ["05A05", "05A15"]
level: undergrad
summary: 고정점이 없는 치환을 교란순열이라 하고, 원소가 n 개인 집합의 교란순열의 개수 d_n 을 포함배제로 구해 정수 꼴 Σ (−1)^j P(n, n − j) 로 나타낸다. d₀ = 1 은 정의에서 나오고, 점화식 d_{n+1} = (n + 1)d_n + (−1)^{n+1} 과 d_{n+2} = (n + 1)(d_{n+1} + d_n), 실수 꼴 d_n / n! = Σ (−1)^j / j!, 고정점의 집합으로 나눈 n! = Σ C(n, k) d_{n−k} 를 증명한다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, inverse-function, image-and-preimage, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, number-groups, ring-examples, finite-sums-in-a-ring, binomial-coefficient, prime-power-divisors, factorial-from-zero, symmetric-group, sum-over-a-finite-set, counting-by-fibres, number-of-injections, number-of-subsets-of-given-size, combinations-and-permutations, inclusion-exclusion-principle]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.8 Advanced Counting Using PIE, 소절 Counting Derangements, source/sec_counting-advPIE.ptx:296–330 (문단 302–304, 306, Example 3.8.6, 308–316, Example 3.8.7, 320–328); 소절 Counting Functions 의 Investigate!, 338–360; 3.8 Additional Exercises 2번, source/exercises/counting-advPIE.ptx:20–34, 3번, 38–59"
    checked: original
    note: "출처(302–304)는 {1, 2, …, n} 의 교란순열을 어느 원소도 고정하지 않는 순열로 정의하고, 원소 셋의 교란순열이 231 과 312 뿐이라고 적는다. 예시 '원소 셋의 교란순열'은 같은 대상이다. 이 항목은 아무 집합 Y 위의 치환으로 정의하고 개수가 원소의 개수에만 달린다는 것을 (2)로 증명한다. Example 3.8.6 은 포함배제로 4! − [C(4,1)3! − C(4,2)2! + C(4,3)1! − C(4,4)0!] = 9 를 계산하고(0! = 1 을 쓴다), Example 3.8.7 은 모자 다섯 개에 같은 식을 쓴다. 이 항목의 (2)는 같은 계산을 일반 n 에 한 것이며, 0! 대신 정수 P(n − j, n − j) 를 쓴다. 출처 본문은 일반 n 의 식을 진술하지 않고 원본의 주석(329)이 그것을 할 일로 남긴다. Additional Exercises 2번의 풀이(31–33)는 {1, 2, 3, 4} 의 교란순열 아홉 개를 늘어놓고, 3번은 d_n 이라는 기호로 d_3 = 3!(1 − 1/1 + 1/2 − 1/6) 을 보인 뒤 일반 꼴을 찾으라고 하는데, 그 일반 꼴이 (4)이다. 확인 질문 'd₄ 와 그 비율을 (3)과 (4)로 구하라.'의 d₄ = 9 는 Example 3.8.6 의 값이다. 소절 Counting Functions 의 Investigate!(338–360)의 둘째 물음은 f(x) ≠ x 인 단사 {1, …, 5} → {1, …, 5} 의 개수가 5! − [C(5,1)4! − ⋯ + C(5,5)0!] 인 까닭을 묻는다. 기호 d_n 은 출처의 것이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "2.2 Forbidden Position Permutations, p.48–50; Exercises 2.2 의 1번, 2번, 6번, 7번, p.51; 3.4 Recurrence Relations, 첫 부분, p.62–63"
    checked: original
    note: "출처는 [n] 의 교란순열을 정의하고, i 를 제자리에 둔 순열의 집합 A_i 에서 |A_{i_1} ∩ ⋯ ∩ A_{i_k}| = (n − k)! 와 식 (2.1.1)로 D_n = n! Σ_{k=0}^{n} (−1)^k / k! 를 얻는다(p.48–49). 이 항목의 (1)은 고정점을 정한 치환이 나머지 원소의 치환과 짝지어진다는 이 단계를 전단사로 진술한다. 출처는 n = 0 을 넣어 D_0 = 1 을 얻은 뒤 '공집합의 교란순열은 뜻이 잘 통하지 않지만 D_0 = 1 로 약속하면 쓸모 있다'고 적는다(p.49). 이 항목에서는 빈 집합 위의 치환이 빈 함수 하나이고 고정점이 없으므로 d_0 = 1 이 정의에서 나온다. 출처는 D_n = (n − 1)(D_{n−1} + D_{n−2}) 를 1 과 i 를 맞바꾸는 셈으로 이끌고, D_n = nD_{n−1} + (−1)^n 은 계산으로 추측한 뒤 귀납법으로 증명할 수 있다고 하며 증명을 Exercises 2.2 의 1번으로 둔다(p.50). 이 항목의 (3)은 두 점화식을 (2)의 정수 꼴과 순열의 수의 성질로 증명하고, 둘째 식은 첫째 식에서 계산으로 얻는다. 3.4절 첫 부분(p.63)은 두 점화식을 D_1 = 0 에서 시작하는 꼴로 다시 적는다. 출처가 D_0 = 1, D_1 = 0 에서 D_2 = 1, D_3 = 2 를 점화식으로 계산하는 것(p.50)은 예시 'd₆ 을 세 가지로'의 첫 계산과 같은 발상이다. 출처는 D_n / n! 이 Σ (−1)^k / k! 이고 n 이 6 보다 크면 e^{−1} 에 가깝다고 적는다(p.49). 이 항목은 극한을 다루지 않는다. Exercises 2.2 의 7번은 n! = Σ_{k=0}^{n} C(n, k) D_{n−k} 의 조합적 증명을 묻고 이 항목의 (5)와 같은 등식이다. 6번은 고정점이 정확히 k 개인 순열의 개수를 묻고, (5)의 (i)이 같은 셈이다. 2번은 D_n 의 홀짝을 묻는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(d₀–d₄ 와 점화식·고정점 분할 재계산, φ(72) 와 N = 30 대입, (1)의 전단사 증명 통독). 독립 검토 없음."
added: 2026-12-02
---

:::statement
집합, 부분집합, 차집합, 멱집합, 함수와 그 제한, 단사와 전단사, 역함수, 상은 [[set]], [[subset]], [[set-operations|집합 연산]], [[power-set|멱집합]], [[function]], [[adding-or-removing-an-element]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[image-and-preimage|상과 역상]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 집합 $Y$의 치환 전체의 집합 $S_Y$와 항등함수 $i_Y$는 [[symmetric-group|대칭군]]의 것이다. 순열의 수 $P(n, k)$는 [[number-of-injections|단사의 개수와 순열의 수]]의 것이고, 이항계수 $C(n, j)$는 [[binomial-coefficient|이항계수]]의 것이며, $\mathscr{P}_k(Y)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다. $0$ 이상인 지수의 정수의 거듭제곱 $(-1)^j$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이고, $0$ 이상인 정수 $j$의 실수 계승 $j!$은 [[factorial-from-zero|0부터의 계승]]의 것이다. 합의 기호 $\sum_{j=0}^{n}$은 덧셈군 $(\mathbb{Z}, +)$나 $(\mathbb{R}, +)$([[number-groups|수로 이루어진 군]]의 (1), (2))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이고, 어느 군에서의 합인지 밝혀 쓴다.

**교란순열.** $Y$가 집합이고 $\sigma \in S_Y$일 때 $\sigma(y) = y$인 $y \in Y$를 $\sigma$의 **고정점**(fixed point)이라 한다. 고정점이 없는 치환, 곧 모든 $y \in Y$에서 $\sigma(y) \ne y$인 $\sigma \in S_Y$를 $Y$의 **교란순열**(derangement)이라 하고, $Y$의 교란순열 전체의 집합을 $D(Y)$로 쓴다. $0$ 이상인 정수 $n$에 대하여
$$
d_n = |D(\{1, \dots, n\})|
$$
로 두고 **교란순열의 개수**라 한다. $D(\{1, \dots, n\}) \subseteq S_{\{1, \dots, n\}}$이고 [[number-of-injections|단사의 개수와 순열의 수]]의 (8)에 의해 $S_{\{1, \dots, n\}}$은 유한집합이므로 $d_n$이 정해진다. 기호 $D(Y)$는 이 항목 안에서 쓰는 이름이다.

다음이 성립한다. (1), (2), (5)에서 $n$은 $0$ 이상인 정수이고 $Y$는 원소를 $n$개 갖는 집합이다.

1. (고정점을 정한 치환)
   - (i) $K \subseteq Y$이고 $F_K = \{\sigma \in S_Y : \text{모든 } y \in K\text{에서 } \sigma(y) = y\}$라 하자. $\sigma \in F_K$이면 $\sigma$의 $Y - K$로의 제한은 $Y - K$의 치환이고, $\sigma$에 그 제한을 대응시키는 함수 $F_K \to S_{Y - K}$는 전단사이다. 따라서 $F_K$는 원소를 $P(n - |K|, n - |K|)$개 갖는다.
   - (ii) $D(\emptyset) = S_\emptyset = \{i_\emptyset\}$이고, 따라서 $d_0 = 1$이다.
2. (교란순열의 개수) $D(Y)$는 유한집합이고 $(\mathbb{Z}, +)$에서
   $$
   \begin{aligned}
   &|D(Y)| \\
   &\quad = \sum_{j=0}^{n} (-1)^j\, C(n, j) \\
   &\qquad\quad \cdot P(n - j, n - j) \\
   &\quad = \sum_{j=0}^{n} (-1)^j\, P(n, n - j)
   \end{aligned}
   $$
   이다. 특히 $d_n$은 이 수이고, 원소를 $n$개 갖는 모든 집합 $Y$에서 $|D(Y)| = d_n$이다.
3. (점화식) $d_0 = 1$, $d_1 = 0$이고, $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{gathered}
   d_{n+1} = (n + 1)\, d_n + (-1)^{n+1}, \\
   d_{n+2} = (n + 1)\, (d_{n+1} + d_n)
   \end{gathered}
   $$
   이다.
4. (실수 꼴) $0$ 이상인 모든 정수 $n$에서 $P(n, n)$은 실수 계승 $n!$과 같고, $(\mathbb{R}, +)$에서
   $$
   d_n \cdot P(n, n)^{-1} = \sum_{j=0}^{n} (-1)^j\, (j!)^{-1}
   $$
   이다. 곧 $d_n (n!)^{-1} = \sum_{j=0}^{n} (-1)^j (j!)^{-1}$이다.
5. (고정점의 집합으로 나누기)
   - (i) $K \subseteq Y$이면 고정점 전체의 집합이 정확히 $K$인 $\sigma \in S_Y$는 $d_{n - |K|}$개이다.
   - (ii) $(\mathbb{Z}, +)$에서 $P(n, n) = \sum_{k=0}^{n} C(n, k)\, d_{n-k}$이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. 정수는 [[real-number-arithmetic]]의 (K7)에 의해 실수이다.
:::

:::english
Sets, subsets, set differences, power sets, functions and their restrictions, injections and bijections, inverse functions and images are as in the entries on sets, subsets, set operations, power sets, functions, adding or removing one element, injections, surjections and bijections, inverse relations and inverse functions, and images and preimages. Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. The set $S_Y$ of all permutations of a set $Y$ and the identity function $i_Y$ are as in the entry on symmetric groups. The number of permutations $P(n, k)$ is as in the entry on the number of injections and the number of permutations, binomial coefficients $C(n, j)$ are as in the entry on binomial coefficients, and $\mathscr{P}_k(Y)$ is as in the entry on the number of subsets of a given size. Integer powers $(-1)^j$ with exponents at least $0$ are those of the entry on prime-power divisors, and the real factorial $j!$ of an integer $j$ at least $0$ is that of the entry on factorials from zero. The summation symbol $\sum_{j=0}^{n}$ is the finite sum in a ring taken in the additive group $(\mathbb{Z}, +)$ or $(\mathbb{R}, +)$ (by (1), (2) of the entry on groups of numbers), and we say which group is meant.

**Derangements.** For a set $Y$ and $\sigma \in S_Y$, an element $y \in Y$ with $\sigma(y) = y$ is called a **fixed point** of $\sigma$. A permutation without fixed points, that is, $\sigma \in S_Y$ with $\sigma(y) \ne y$ for every $y \in Y$, is called a **derangement** of $Y$, and we write $D(Y)$ for the set of all derangements of $Y$. For an integer $n$ at least $0$ we put
$$
d_n = |D(\{1, \dots, n\})|
$$
and call it the **number of derangements**. Since $D(\{1, \dots, n\}) \subseteq S_{\{1, \dots, n\}}$ and $S_{\{1, \dots, n\}}$ is finite by (8) of the entry on the number of injections, $d_n$ is defined. The notation $D(Y)$ is used only in this entry.

The following hold. In (1), (2) and (5), $n$ is an integer at least $0$ and $Y$ is a set with $n$ elements.

1. (Permutations with prescribed fixed points)
   - (i) Let $K \subseteq Y$ and $F_K = \{\sigma \in S_Y : \sigma(y) = y \text{ for every } y \in K\}$. If $\sigma \in F_K$, then the restriction of $\sigma$ to $Y - K$ is a permutation of $Y - K$, and the function $F_K \to S_{Y - K}$ sending $\sigma$ to this restriction is a bijection. Hence $F_K$ has $P(n - |K|, n - |K|)$ elements.
   - (ii) $D(\emptyset) = S_\emptyset = \{i_\emptyset\}$, and hence $d_0 = 1$.
2. (Number of derangements) $D(Y)$ is a finite set and, in $(\mathbb{Z}, +)$,
   $$
   \begin{aligned}
   &|D(Y)| \\
   &\quad = \sum_{j=0}^{n} (-1)^j\, C(n, j) \\
   &\qquad\quad \cdot P(n - j, n - j) \\
   &\quad = \sum_{j=0}^{n} (-1)^j\, P(n, n - j).
   \end{aligned}
   $$
   In particular $d_n$ is this number, and $|D(Y)| = d_n$ for every set $Y$ with $n$ elements.
3. (Recurrences) $d_0 = 1$, $d_1 = 0$, and for every integer $n$ at least $0$
   $$
   \begin{gathered}
   d_{n+1} = (n + 1)\, d_n + (-1)^{n+1}, \\
   d_{n+2} = (n + 1)\, (d_{n+1} + d_n).
   \end{gathered}
   $$
4. (Real form) For every integer $n$ at least $0$, $P(n, n)$ equals the real factorial $n!$, and in $(\mathbb{R}, +)$
   $$
   d_n \cdot P(n, n)^{-1} = \sum_{j=0}^{n} (-1)^j\, (j!)^{-1}.
   $$
   That is, $d_n (n!)^{-1} = \sum_{j=0}^{n} (-1)^j (j!)^{-1}$.
5. (Splitting by the set of fixed points)
   - (i) If $K \subseteq Y$, then there are $d_{n - |K|}$ permutations $\sigma \in S_Y$ whose set of fixed points is exactly $K$.
   - (ii) In $(\mathbb{Z}, +)$, $P(n, n) = \sum_{k=0}^{n} C(n, k)\, d_{n-k}$.

In the proof we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5)–(Z7) of the entry on the well-ordering principle, and the accepted fact that sums, differences and products of integers are integers. Integers are real numbers by (K7) of the entry on real-number arithmetic.
:::

## 직관

사람 $n$명이 모자를 맡겼다가 돌려받는데 아무도 자기 모자를 받지 못하는 경우의 수가 $d_n$입니다. 사람마다 받은 모자의 주인을 대응시키면 치환이 되고, 자기 모자를 받은 사람이 고정점입니다.

고정점이 있는 치환을 빼는 셈은 [[inclusion-exclusion-principle|포함배제 원리]]가 맡습니다. 정해 둔 $j$명이 모두 자기 모자를 받는 경우는 나머지 $n - j$명이 남은 모자를 아무렇게나 받는 경우와 같아서 $P(n - j, n - j)$가지이고, 누구 $j$명인지에 달려 있지 않습니다. 이것이 (1)이고, 그래서 포함배제의 (4)를 쓸 수 있습니다.

이 항목은 $0!$을 쓰지 않으려고 $(n - j)!$ 대신 정수 $P(n - j, n - j)$를 씁니다. $n = 0$이면 사람이 없고, 아무도 자기 모자를 받지 않는다는 조건이 저절로 성립하므로 경우는 "아무 일도 하지 않는 것" 하나입니다. 그래서 $d_0 = 1$은 약속이 아니라 정의에서 나옵니다. 실수로 나누면 (4)가 되고, 이것은 아무렇게나 돌려줄 때 아무도 자기 모자를 받지 않는 경우가 전체에서 차지하는 비율입니다.

## 증명

:::idea
(1)은 $K$를 고정하는 치환이 $Y - K$를 $Y - K$로 보내므로 제한하면 $Y - K$의 치환이 되고, 거꾸로 $Y - K$의 치환에 $K$ 위의 항등함수를 붙이면 $F_K$의 원소가 된다는 것이다. (2)는 $A_i$를 $i$번째 원소를 고정하는 치환 전체로 두고 포함배제의 (4)를 쓴다. (3)은 (2)의 둘째 꼴의 마지막 항을 떼고 $P(n + 1, k + 1) = (n + 1) P(n, k)$를 쓰는 계산이고, (4)는 $P(n, n - j) \cdot P(j, j) = P(n, n)$으로 항마다 나누는 계산이다. (5)는 치환을 고정점의 집합으로 묶어 센다.
:::

:::hint
$\sigma \in F_K$이고 $y \notin K$인데 $\sigma(y) \in K$라면 $\sigma(\sigma(y)) = \sigma(y)$입니다. 단사라는 것과 함께 쓰면 무엇이 나옵니까?
:::

:::hint
(3)에서는 $d_{n+1} = \sum_{j=0}^{n+1} (-1)^j P(n + 1, n + 1 - j)$의 $j = n + 1$인 항을 떼어 내세요. 남은 항에서 $n + 1 - j = (n - j) + 1$입니다.
:::

:::proof
**(1)의 증명.** (i) $\sigma \in F_K$라 하자.

(가) $y \in Y - K$이면 $\sigma(y) \in Y - K$이다. $\sigma(y) \in K$라면 $F_K$의 정의에 의해 $\sigma(\sigma(y)) = \sigma(y)$이고, $\sigma$가 단사이므로 $\sigma(y) = y$이다. 그러면 $y = \sigma(y) \in K$가 되어 어긋난다.

(나) $z \in Y - K$이면 $\sigma(y) = z$인 $y \in Y - K$가 있다. $\sigma$가 전사이므로 $\sigma(y) = z$인 $y \in Y$가 있고, $y \in K$라면 $z = \sigma(y) = y \in K$가 되어 어긋난다.

(가)에 의해 $\sigma$의 $Y - K$로의 제한을 공역이 $Y - K$인 함수 $\rho(\sigma)$로 볼 수 있다. [[adding-or-removing-an-element]]의 제한에 관한 문장에 의해 단사이고, (나)에 의해 전사이므로 $\rho(\sigma) \in S_{Y - K}$이다.

$\rho$는 단사이다. $\rho(\sigma) = \rho(\sigma')$이면 $Y - K$에서 $\sigma$와 $\sigma'$의 값이 같고, $K$에서는 둘 다 $\sigma(y) = y = \sigma'(y)$이므로 [[function]]의 함수의 같음에 의해 $\sigma = \sigma'$이다. $\rho$는 전사이다. $\tau \in S_{Y - K}$이면 $\sigma = \tau \cup \{(y, y) : y \in K\}$로 둔다. $Y$의 원소는 $K$와 $Y - K$ 가운데 정확히 하나에 들므로 $\sigma$는 $Y$에서 $Y$로의 함수이고, $K$에서는 항등이며 $Y - K$에서는 $\tau$와 같다. $\sigma(y) = \sigma(y')$이면 그 값이 $K$에 들 때 $y$, $y'$이 둘 다 $K$에 들어($Y - K$의 원소의 값은 $\tau$의 값이므로 $Y - K$에 든다) $y = y'$이고, 값이 $Y - K$에 들 때 둘 다 $Y - K$에 들어 $\tau$가 단사이므로 $y = y'$이다. $z \in K$이면 $\sigma(z) = z$이고, $z \in Y - K$이면 $\tau$가 전사이므로 $z$는 $\sigma$의 값이다. 따라서 $\sigma \in F_K$이고 $\rho(\sigma) = \tau$이다.

$K \subseteq Y$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $Y - K$는 원소를 $n - |K|$개 갖고, [[number-of-injections|단사의 개수와 순열의 수]]의 (8)에 의해 $S_{Y - K}$는 원소를 $P(n - |K|, n - |K|)$개 갖는다. $\rho$의 역함수([[finite-set]]의 (F3))에 (F4)를 쓰면 $F_K$도 원소를 그만큼 갖는다.

(ii) [[symmetric-group|대칭군]]의 (2)에 의해 $S_\emptyset = \{i_\emptyset\}$이다. $\emptyset$에는 원소가 없으므로 $i_\emptyset$에는 고정점이 없고 $i_\emptyset \in D(\emptyset)$이다. $D(\emptyset) \subseteq S_\emptyset$이므로 $D(\emptyset) = \{i_\emptyset\}$이고, $\{1, \dots, 0\} = \emptyset$((F1))이므로 $d_0 = 1$이다.

**(2)의 증명.** 전단사 $h : \{1, \dots, n\} \to Y$를 잡고 $X = S_Y$로 둔다. $X$는 유한집합이다(단사의 개수의 (8)). $i \in \{1, \dots, n\}$마다 $A_i = F_{\{h(i)\}}$로 두고 [[inclusion-exclusion-principle|포함배제 원리]]의 기호 $A_J$, $U$를 쓴다. $J \subseteq \{1, \dots, n\}$이면, $\sigma \in A_J$인 것은 정확히 모든 $j \in J$에서 $\sigma(h(j)) = h(j)$일 때, 곧 $\sigma \in F_{h(J)}$일 때이다. $h$가 단사이므로 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|h(J)| = |J|$이고, (1)에 의해 $|A_J| = P(n - |J|, n - |J|)$이다. $\sigma \in U$인 것은 정확히 $\sigma(h(i)) = h(i)$인 $i$가 있을 때이고, $h$가 전사이므로 이것은 $\sigma$에 고정점이 있을 때이다. 따라서 $X - U = D(Y)$이다. $j \in \{0, \dots, n\}$에서 $m_j = P(n - j, n - j)$로 두고 포함배제 원리의 (4)를 쓰면 첫 등식을 얻는다.

둘째 등식. $j \in \{0, \dots, n\}$이면 [[binomial-coefficient|이항계수]]의 (3)에 의해 $C(n, j) = C(n, n - j)$이고, [[combinations-and-permutations|조합의 수와 순열의 수]]의 (1)의 (ii)를 $k = n - j$에 쓰면 $C(n, n - j) \cdot P(n - j, n - j) = P(n, n - j)$이다. 두 합은 항마다 같으므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (3)에 의해 같다.

$Y = \{1, \dots, n\}$이면 왼쪽은 $d_n$이므로 $d_n$은 이 수이다. 오른쪽은 $n$에만 달려 있으므로 원소를 $n$개 갖는 모든 $Y$에서 $|D(Y)| = d_n$이다.

**(3)의 증명.** $d_0 = 1$은 (1)의 (ii)이다. (2)와 단사의 개수의 (1)($P(1, 1) = 1$, $P(1, 0) = 1$)에 의해 $d_1 = P(1, 1) - P(1, 0) = 0$이다.

$n \ge 0$이라 하자. (2)에 의해 $d_{n+1} = \sum_{j=0}^{n+1} (-1)^j P(n + 1, n + 1 - j)$이고, 환의 유한 합의 (2)로 끝항을 떼면
$$
\begin{aligned}
d_{n+1} &= \sum_{j=0}^{n} (-1)^j P(n + 1, n + 1 - j) \\
&\quad + (-1)^{n+1} P(n + 1, 0)
\end{aligned}
$$
이다. $P(n + 1, 0) = 1$이다. $0 \le j \le n$이면 $n - j \ge 0$이고 $n + 1 - j = (n - j) + 1$이므로 단사의 개수의 (4)에 의해 $P(n + 1, n + 1 - j) = (n + 1) P(n, n - j)$이다. 환의 유한 합의 (3)과 (6)의 (iii)에 의해 첫째 합은 $(n + 1) \sum_{j=0}^{n} (-1)^j P(n, n - j) = (n + 1) d_n$이다. 따라서 $d_{n+1} = (n + 1) d_n + (-1)^{n+1}$이다.

둘째 식. 방금 보인 식을 $n + 1$에 쓰면 $d_{n+2} = (n + 2) d_{n+1} + (-1)^{n+2}$이다. [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)의 (i)에 의해 $(-1)^{n+2} = (-1)^{n+1} \cdot (-1) = -(-1)^{n+1}$이고, 첫째 식에 의해 $(-1)^{n+1} = d_{n+1} - (n + 1) d_n$이다. 따라서
$$
\begin{aligned}
d_{n+2} &= (n + 2) d_{n+1} - d_{n+1} \\
&\quad + (n + 1) d_n \\
&= (n + 1)(d_{n+1} + d_n)
\end{aligned}
$$
이다.

**(4)의 증명.** 단사의 개수의 (5)의 (i)에 의해 $P(n, n)$은 실수 계승 $n!$과 같고, [[factorial-from-zero|0부터의 계승]]의 (3)에 의해 $n! \ne 0$이다. $j \in \{0, \dots, n\}$이면 단사의 개수의 (5)의 (ii)를 $k = n - j$에 쓸 때 $n - k = j$이므로 $P(n, n - j) \cdot P(j, j) = P(n, n)$이고, $P(j, j) = j! \ne 0$이다. 양변에 $P(n, n)^{-1} (j!)^{-1}$을 곱하면 [[real-number-arithmetic]]의 계산 법칙에 의해
$$
P(n, n - j) \cdot P(n, n)^{-1} = (j!)^{-1}
$$
이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 $(\mathbb{Z}, +)$에서의 합 $d_n = \sum_{j=0}^{n} (-1)^j P(n, n - j)$은 같은 항으로 $(\mathbb{R}, +)$에서 만든 합과 같다. [[ring-examples|환의 예]]에 의해 $\mathbb{R}$는 환이므로 환의 유한 합의 (9)에 의해
$$
\begin{aligned}
&d_n \cdot P(n, n)^{-1} \\
&\quad = \sum_{j=0}^{n} (-1)^j P(n, n - j)\, P(n, n)^{-1} \\
&\quad = \sum_{j=0}^{n} (-1)^j\, (j!)^{-1}
\end{aligned}
$$
이다. 마지막 등호는 환의 유한 합의 (3)이다.

**(5)의 증명.** (i) $E_K = \{\sigma \in S_Y : \sigma\text{의 고정점 전체의 집합이 } K\}$로 두면 $E_K \subseteq F_K$이다. (1)의 전단사 $\rho$를 $E_K$로 제한하면 $D(Y - K)$로의 전단사임을 보인다. $\sigma \in E_K$이면 $Y - K$의 원소는 $\sigma$의 고정점이 아니므로 $\rho(\sigma)$에는 고정점이 없어 $\rho(\sigma) \in D(Y - K)$이다. 거꾸로 $\tau \in D(Y - K)$이면 (1)의 증명에서 만든 $\sigma \in F_K$는 $\rho(\sigma) = \tau$이고, $K$의 원소는 고정점이며 $Y - K$의 원소 $y$에서는 $\sigma(y) = \tau(y) \ne y$이므로 $\sigma \in E_K$이다. $\rho$가 단사이므로 제한도 단사이다. (2)를 원소 $n - |K|$개인 $Y - K$에 쓰면 $|E_K| = |D(Y - K)| = d_{n - |K|}$이다.

(ii) $\sigma \in S_Y$에 그 고정점 전체의 집합을 대응시키는 함수 $\theta : S_Y \to \mathscr{P}(Y)$의 $K$ 위의 섬유는 $E_K$이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)와 (i)에 의해 $P(n, n) = |S_Y| = \sum_{K \in \mathscr{P}(Y)} d_{n - |K|}$이다. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $0 \le |K| \le n$이므로 $K$에 $|K|$를 대응시키는 함수 $\mathscr{P}(Y) \to \{0, \dots, n\}$이 있고, 그 $k$ 위의 섬유 $\mathscr{P}_k(Y)$는 원소를 $C(n, k)$개 가지며(원소의 개수가 정해진 부분집합의 개수의 (1)) 그 위에서 항은 상수 $d_{n-k}$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)과 (4)의 (iv), 원소의 개수가 정해진 부분집합의 개수의 (4)에 의해 $P(n, n) = \sum_{k=0}^{n} C(n, k)\, d_{n-k}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[원소 셋의 교란순열]
$Y = \{1, 2, 3\}$의 치환을 $(\sigma(1), \sigma(2), \sigma(3))$으로 적으면 여섯 개입니다. 고정점이 없는 것은 $(2, 3, 1)$과 $(3, 1, 2)$뿐이고, $(1, 2, 3)$은 셋 모두, $(1, 3, 2)$는 $1$, $(3, 2, 1)$은 $2$, $(2, 1, 3)$은 $3$을 고정합니다. 따라서 $d_3 = 2$입니다. (2)의 둘째 꼴로 계산하면
$$
\begin{aligned}
d_3 &= P(3, 3) - P(3, 2) \\
&\quad + P(3, 1) - P(3, 0) \\
&= 6 - 6 + 3 - 1 = 2
\end{aligned}
$$
입니다.
:::

:::example[d₆ 을 세 가지로]
(3)의 첫째 점화식으로 차례로 계산하면 $d_1 = 1 \cdot 1 - 1 = 0$, $d_2 = 2 \cdot 0 + 1 = 1$, $d_3 = 3 \cdot 1 - 1 = 2$, $d_4 = 4 \cdot 2 + 1 = 9$, $d_5 = 5 \cdot 9 - 1 = 44$, $d_6 = 6 \cdot 44 + 1 = 265$입니다. 둘째 점화식으로는 $d_6 = 5 \cdot (d_5 + d_4) = 5 \cdot 53 = 265$입니다. (2)의 둘째 꼴로는 $P(6, 6), P(6, 5), \dots, P(6, 0)$이 $720, 720, 360, 120, 30, 6, 1$이므로
$$
\begin{aligned}
d_6 &= 720 - 720 + 360 - 120 \\
&\quad + 30 - 6 + 1 = 265
\end{aligned}
$$
입니다.
:::

:::counterexample[교란순열 둘의 합성]
교란순열끼리 합성하면 교란순열이 아닐 수 있습니다. $Y = \{1, 2\}$에서 $t(1) = 2$, $t(2) = 1$인 $t$는 교란순열이지만 $t \circ t$는 $1$을 $1$로, $2$를 $2$로 보내는 항등함수이고 두 원소가 모두 고정점입니다. 그래서 $D(Y)$는 [[symmetric-group|대칭군]]의 합성에 대해 닫혀 있지 않을 수 있습니다.
:::

## 확인 질문

:::check[d₄ 와 그 비율을 (3)과 (4)로 구하라.]
(3)에 의해 $d_4 = 4 d_3 + 1 = 9$이고 $P(4, 4) = 24$입니다. (4)의 오른쪽은 $1 - 1 + 2^{-1} - 6^{-1} + 24^{-1} = (12 - 4 + 1) \cdot 24^{-1} = 9 \cdot 24^{-1}$이고, 왼쪽 $9 \cdot 24^{-1}$과 같습니다.
:::

:::check[n = 3 일 때 (5)의 (ii)의 양변을 계산하라.]
왼쪽은 $P(3, 3) = 6$입니다. 오른쪽은 $C(3, 0) d_3 + C(3, 1) d_2 + C(3, 2) d_1 + C(3, 3) d_0 = 1 \cdot 2 + 3 \cdot 1 + 3 \cdot 0 + 1 \cdot 1 = 6$입니다. 고정점이 셋인 것($K = Y$, $d_0 = 1$)은 항등함수 하나입니다.
:::
