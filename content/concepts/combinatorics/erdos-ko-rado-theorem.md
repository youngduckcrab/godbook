---
title: 에르되시–고–라도 정리
title_en: The Erdős–Ko–Rado Theorem
aliases: [에르되시–코–라도 정리, 카토나의 원, 원 위의 호, Erdős–Ko–Rado theorem, EKR theorem, Katona's circle method]
kind: theorem
field: combinatorics
msc: ["05D05"]
level: undergrad
summary: k ≥ 1 이고 2k ≤ n 이면, 원소가 n 개인 집합의 원소 k 개인 부분집합들로 이루어진 만나는 집합족은 많아야 C(n − 1, k − 1) 개의 집합을 갖는다. 한 원소를 품는 것 전체가 이 수에 닿는다. 원 위에 이웃한 k 자리로 된 호들 가운데 서로 만나는 것은 k 개 이하라는 보조정리와 두 가지 세기로 증명한다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, even-and-odd, divisibility, prime-number, well-ordering-principle, finite-set, number-of-elements-is-unique, image-of-finite-set, congruence-modulo-n, congruence-arithmetic, residues-modulo-n, order-properties-of-reals, binomial-coefficient, sum-over-a-finite-set, counting-by-fibres, double-counting, number-of-injections, number-of-subsets-of-given-size, combinations-and-permutations, lym-inequality, intersecting-family]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Extremal Set Theory, Erdős, Ko, Rado 의 정리와 증명, source/s_kitchensink_extremal-set-theory.ptx:33–65"
    checked: original
    note: "진술은 (2)와 (3)을 합친 것이다. 증명의 틀(1, …, n 을 원 위에 늘어놓는 방법마다 이웃한 자리를 채우는 집합을 세고 두 가지로 센다)은 이 항목과 같다. 51 은 늘어놓기 하나에서 그런 집합이 k 개 이하라는 것을, 집합들의 합집합이 원 전체가 아니라 한 줄로 이어진 구간이라는 말로 얻는다. n = 6, k = 3 에서 호 A_0, A_2, A_4 는 둘씩 만나지만 합집합이 원 전체여서 그 말이 성립하지 않는다(예시 '여섯 자리의 원에서 만나는 호 셋'). 이 항목은 그 단계를 (1)로 따로 증명한다."
  - ref: frankl-katona-circle
    loc: "1 Introduction, Lemma 1.1 과 Definition 1.2, p. 2; 3 Intersecting families, Theorem 3.1, p. 6; Theorem 3.2 와 증명, p. 7; 등호 경우의 문단과 (3.1)의 증명, p. 8; 4 Multiply intersecting families, Theorem 4.2 뒤의 문단, p. 9"
    checked: original
    note: "Theorem 3.2 가 (1)이고, 증명은 정해진 호와 만나는 다른 호를 서로소인 것끼리 k − 1 쌍으로 묶는 것이다. 이 항목의 (1)도 같은 길이며, 자리를 법 n 의 나머지로 적어 모든 단계를 보인다. 정리는 치환에 대한 평균(Lemma 1.1)으로 얻고, 이 항목은 쌍의 개수를 두 가지로 세어 같은 셈을 한다. p. 8 은 (3.2)의 등호이면 한 원소를 품는 이웃한 호 k 개라고 적는데, 그 근거인 Theorem 3.4 의 등호 문장은 2k < n 일 때의 것이다. 예시 '여섯 자리의 원에서 만나는 호 셋'은 2k = n 인 경우로, 호가 3 개이지만 모두에 드는 자리가 없다. p. 9 는 n = 2k 인 때를 빼면 (3.1)의 등호가 한 원소를 품는 부분집합 전체에서만 성립한다고 적고, 예시 '원소 넷인 집합의 원소 둘인 부분집합'이 그 빠진 경우의 예이다."
  - ref: mathlib4-ramsey-and-extremal
    loc: "erdos_ko_rado, KruskalKatona.lean:346–392"
    checked: original
    note: "(2)의 부등식을 r ≤ n/2 에서 진술한다. 증명은 원을 쓰지 않고 크루스칼–카토나 정리의 로바스 꼴을 쓴다. r = 0 인 경우도 진술에 들고 따로 처리한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
만나는 집합족은 [[intersecting-family|만나는 집합족]]의 것이고, 원소가 $k$개인 부분집합 전체의 집합 $\mathscr{P}_k(X)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]], 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이고, 합동과 나머지는 [[congruence-modulo-n|합동]]과 [[residues-modulo-n|법 n에 대한 나머지]]의 것이다.

아래에서 $n$, $k$는 $k \ge 1$, $n \ge k$인 정수이다.

**원 위의 호.** $Z = \{0, 1, \dots, n - 1\}$이라 하자. 정수 $a$에 대하여, $0 \le j \le k - 1$인 어떤 정수 $j$에서 $x \equiv a + j \pmod n$인 $x \in Z$ 전체의 집합을 $A_a$로 쓴다. $Z$의 원소를 원 위에 차례로 놓인 $n$개의 자리로 보면 $A_a$는 $a$의 자리에서 시작하는 이웃한 $k$개의 자리이다. $A_a$를 길이 $k$인 **호**(arc)라 한다. 호와 기호 $Z$, $A_a$는 이 항목 안에서 쓰는 이름이다. $a \equiv b \pmod n$이면 $A_a = A_b$이다.

다음이 성립한다.

1. (서로 만나는 호) $2k \le n$이고 $I \subseteq Z$이며 모든 $a, b \in I$에서 $A_a \cap A_b \ne \emptyset$이면 $|I| \le k$이다.
2. (**에르되시–고–라도 정리**, Erdős–Ko–Rado theorem) $2k \le n$이고 $X$가 원소를 $n$개 갖는 집합이며 $\mathcal{F} \subseteq \mathscr{P}_k(X)$가 만나는 집합족이면 $|\mathcal{F}| \le C(n - 1, k - 1)$이다.
3. (수가 닿는 집합족) $X$가 원소를 $n$개 갖는 집합이고 $x \in X$이면 $\{F \in \mathscr{P}_k(X) : x \in F\}$는 원소를 $C(n - 1, k - 1)$개 갖는 만나는 집합족이다. 따라서 $2k \le n$이면 $\mathscr{P}_k(X)$의 부분집합인 만나는 집합족의 원소의 개수 가운데 가장 큰 것은 정확히 $C(n - 1, k - 1)$이다.
4. ($2k > n$인 경우) $2k > n$이고 $X$가 원소를 $n$개 갖는 집합이면 $\mathscr{P}_k(X)$ 자신이 만나는 집합족이고 원소를 $C(n, k)$개 갖는다. $k < n$이면 $C(n, k) > C(n - 1, k - 1)$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Intersecting families are as in the entry on them; the set $\mathscr{P}_k(X)$ of all subsets with $k$ elements is as in the entry on the number of subsets of a given size, and the binomial coefficient $C(n, k)$ as in the entry on binomial coefficients. The number of elements $|A|$ is as in the entry on its uniqueness, and congruences and remainders are as in the entries on congruence and on residues modulo $n$.

Below, $n$ and $k$ are integers with $k \ge 1$ and $n \ge k$.

**Arcs on a circle.** Let $Z = \{0, 1, \dots, n - 1\}$. For an integer $a$, we write $A_a$ for the set of all $x \in Z$ such that $x \equiv a + j \pmod n$ for some integer $j$ with $0 \le j \le k - 1$. If the elements of $Z$ are regarded as $n$ places arranged in order on a circle, $A_a$ consists of the $k$ consecutive places starting at the place of $a$. We call $A_a$ an **arc** of length $k$. Arcs and the symbols $Z$, $A_a$ are names used only in this entry. If $a \equiv b \pmod n$, then $A_a = A_b$.

The following hold.

1. (Arcs meeting each other) If $2k \le n$, $I \subseteq Z$ and $A_a \cap A_b \ne \emptyset$ for all $a, b \in I$, then $|I| \le k$.
2. (**Erdős–Ko–Rado theorem**) If $2k \le n$, $X$ is a set with $n$ elements and $\mathcal{F} \subseteq \mathscr{P}_k(X)$ is an intersecting family, then $|\mathcal{F}| \le C(n - 1, k - 1)$.
3. (Families attaining the number) If $X$ is a set with $n$ elements and $x \in X$, then $\{F \in \mathscr{P}_k(X) : x \in F\}$ is an intersecting family with $C(n - 1, k - 1)$ elements. Hence, if $2k \le n$, the largest number of elements of an intersecting family contained in $\mathscr{P}_k(X)$ is exactly $C(n - 1, k - 1)$.
4. (The case $2k > n$) If $2k > n$ and $X$ is a set with $n$ elements, then $\mathscr{P}_k(X)$ itself is an intersecting family with $C(n, k)$ elements. If $k < n$, then $C(n, k) > C(n - 1, k - 1)$.

In the proofs we use, for the arithmetic and order of integers, (Z1) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the well-ordering principle; that sums, differences and products of integers are integers is the fact accepted in the entry on even and odd numbers.
:::

## 직관

원소가 $k$개인 부분집합들을 어느 둘도 만나도록 모읍니다. 한 원소 $x$를 정하고 $x$를 품는 것을 모두 모으면 $C(n - 1, k - 1)$개입니다. $k$가 $n$에 견주어 크지 않으면 이보다 많이 모을 수 없다는 것이 이 정리입니다. 크기에 제한이 없던 [[intersecting-family|만나는 집합족]]의 어림은 여집합과 짝짓는 것으로 끝났지만, 크기가 $k$로 정해지면 여집합의 크기가 보통 $k$가 아니어서 그 방법을 쓸 수 없습니다.

증명은 문제를 원 위로 옮깁니다. $X$의 원소를 원 위에 늘어놓으면 이웃한 $k$개로 된 호가 $n$개 생깁니다. 이 $n$개만 놓고 보면 문제가 쉽습니다. 서로 만나는 호는 $k$개 이하입니다. 곧 어떻게 늘어놓아도 $n$개의 호 가운데 $\mathcal{F}$에 드는 것의 비율은 $k/n$ 이하입니다. 늘어놓는 방법을 모두 생각하면 원소가 $k$개인 부분집합은 모두 똑같은 횟수만큼 호로 나타납니다. 그래서 $\mathcal{F}$가 $\mathscr{P}_k(X)$ 전체에서 차지하는 비율도 $k/n$ 이하이고, $C(n, k)$의 $k/n$배가 바로 $C(n - 1, k - 1)$입니다.

## 증명

:::idea
(1)은 $a \in I$를 하나 정하고 $A_a$와 만나는 다른 호를 $A_{a + d}$와 $A_{a + d - k}$($1 \le d \le k - 1$)의 $k - 1$쌍으로 묶는다. $2k \le n$이면 한 쌍의 두 호는 만나지 않으므로 쌍마다 많아야 하나가 $I$에 든다. (2)는 전단사 $\tau : Z \to X$와 $a \in Z$의 쌍으로서 $\tau(A_a) \in \mathcal{F}$인 것을 두 가지로 센다.
:::

:::hint
(1)에서 $A_{a + d - k}$는 $a + d$의 바로 앞 자리에서 끝나고 $A_{a + d}$는 $a + d$에서 시작합니다. 두 호를 이으면 길이가 $2k$입니다.
:::

:::hint
(2)에서 $a \in Z$와 $F \in \mathcal{F}$를 정하면 $\tau(A_a) = F$인 전단사의 개수는 $a$와 $F$에 따라 달라지지 않습니다.
:::

:::proof
합동은 추이적이므로 $a \equiv b$이면 $A_a = A_b$이다. 이제 $|A_a| = k$임을 보인다. [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 정수 $y$마다 $y \equiv x \pmod n$인 $x \in Z$가 정확히 하나 있으므로, $\{0, \dots, k - 1\}$의 원소 $j$를 $a + j$와 합동인 $Z$의 원소로 보내는 함수가 있고 그 상이 $A_a$이다. $0 \le j \le j' \le k - 1$이고 두 값이 같으면 [[congruence-arithmetic|합동의 덧셈과 곱셈]]의 (4)에 의해 $n \mid (j' - j)$이고 $0 \le j' - j < k \le n$이므로 $j = j'$이다. 곧 이 함수는 단사이고 [[image-of-finite-set|유한집합의 상]]의 2에 의해 $|A_a| = k$이다.

아래에서 합동은 모두 법 $n$이다. 다음 사실 (가)를 되풀이해 쓴다: 정수 $t$가 $0 < t < n$이면 $t \not\equiv 0$이다. $0$과 $t$가 $Z$의 서로 다른 두 원소이므로 나머지의 (1)에서 나온다.

**(1)의 증명.** $I = \emptyset$이면 분명하다. $a \in I$를 하나 정하고 $D = \{1, \dots, k - 1\}$이라 하자($k = 1$이면 $D = \emptyset$).

(나) $b \in I$이고 $b \ne a$이면, $b \equiv a + d$이거나 $b \equiv a + d - k$인 $d \in D$가 있다. $x \in A_a \cap A_b$를 잡으면 $x \equiv a + j \equiv b + j'$이고 $0 \le j, j' \le k - 1$이므로 $b \equiv a + t$, $t = j - j'$이며 $-(k - 1) \le t \le k - 1$이다. $a$, $b$는 $Z$의 서로 다른 원소이므로 합동이 아니고 $t \ne 0$이다. $t > 0$이면 $d = t$로, $t < 0$이면 $d = t + k$로 둔다. 둘 다 $1 \le d \le k - 1$이다.

(다) $d \in D$이면 $A_{a + d - k} \cap A_{a + d} = \emptyset$이다. 공통 원소가 있으면 $a + d - k + j \equiv a + d + j'$이고 $0 \le j, j' \le k - 1$이므로 $k + j' - j \equiv 0$이다. 그런데 $1 \le k + j' - j \le 2k - 1 < n$이므로 (가)에 어긋난다.

$d \in D$라 하자. $a + d$와 합동인 $Z$의 원소와 $a + d - k$와 합동인 $Z$의 원소는 각각 하나이고, 합동인 정수의 호는 같으므로 (다)와 가정에 의해 그 둘이 함께 $I$에 들 수는 없다(둘이 같은 원소일 수도 없다. 호는 공집합이 아니기 때문이다). 따라서
$$
\begin{aligned}
R = \{&(d, b) \in D \times (I - \{a\}) : \\
&b \equiv a + d \text{ 또는} \\
&b \equiv a + d - k\}
\end{aligned}
$$
에서 $d$마다 $(d, b) \in R$인 $b$는 $1$개 이하이고, (나)에 의해 $b$마다 $(d, b) \in R$인 $d$는 $1$개 이상이다. [[double-counting|두 가지로 세기]]의 (3)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii), (iv)에 의해
$$
|I| - 1 \le |R| \le |D| = k - 1
$$
이고, $|I| \le k$이다.

**(2)의 증명.** $Z$는 원소를 $n$개 갖는다([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)). $\mathcal{T}$를 $Z$에서 $X$로의 전단사 전체의 집합이라 하면 [[number-of-injections|단사의 개수와 순열의 수]]의 (8)에 의해 $|\mathcal{T}| = P(n, n)$이다. 여기서 $P(n, k)$는 그 항목의 순열의 수이다.
$$
\begin{aligned}
R = \{&(\tau, a) \in \mathcal{T} \times Z : \\
&\tau(A_a) \in \mathcal{F}\}
\end{aligned}
$$
라 하자.

$\tau \in \mathcal{T}$를 정하고 $I = \{a \in Z : \tau(A_a) \in \mathcal{F}\}$라 하자. $a, b \in I$이면 $\mathcal{F}$가 만나는 집합족이므로 $\tau(A_a) \cap \tau(A_b)$에 원소 $y$가 있고, $\tau$가 단사이므로 $\tau(x) = y$인 하나뿐인 $x$가 $A_a \cap A_b$에 든다. 따라서 (1)에 의해 $|I| \le k$이다. 두 가지로 세기의 (1)과 유한집합 위의 합의 (4)의 (ii), (iv)에 의해 $|R| \le k \cdot P(n, n)$이다.

$a \in Z$를 정하자. $F \in \mathcal{F}$마다 $|A_a| = |F| = k$이므로 [[lym-inequality|반사슬과 LYM 부등식]]의 (2)에 의해 $\tau(A_a) = F$인 $\tau \in \mathcal{T}$는 $p = P(k, k) \cdot P(n - k, n - k)$개이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $\tau(A_a) \in \mathcal{F}$인 $\tau$는 $|\mathcal{F}| \cdot p$개이다. 두 가지로 세기의 (2)에 의해 $|R| = n \cdot |\mathcal{F}| \cdot p$이다.

[[combinations-and-permutations|조합과 순열]]의 (3)에 의해 $P(n, n) = C(n, k) \cdot p$이므로
$$
n \cdot |\mathcal{F}| \cdot p \le k \cdot C(n, k) \cdot p
$$
이다. 단사의 개수와 순열의 수의 (3)에 의해 $p > 0$이고, [[binomial-coefficient|이항계수]]의 (4)에 의해 $k \cdot C(n, k) = n \cdot C(n - 1, k - 1)$이다. $n > 0$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (iv)에 의해 양변에서 $p$와 $n$을 차례로 없애면 $|\mathcal{F}| \le C(n - 1, k - 1)$이다.

**(3)의 증명.** $n \ge k \ge 1$이므로 앞 문장은 [[intersecting-family|만나는 집합족]]의 (3)의 (ii)이다. (2)와 함께 뒤 문장을 얻는다.

**(4)의 증명.** 앞 문장은 만나는 집합족의 (1)의 (iii)과 원소의 개수가 정해진 부분집합의 개수의 (1)이다. $k < n$이면 이항계수의 파스칼 규칙에 의해 $C(n, k) = C(n - 1, k - 1) + C(n - 1, k)$이고, $1 \le k \le n - 1$이므로 같은 항목의 (2)에 의해 $C(n - 1, k) \ge 1$이다.
:::

## 예시와 반례

:::example[원소 넷인 집합의 원소 둘인 부분집합]
$n = 4$, $k = 2$이면 $C(3, 1) = 3$이므로 만나는 집합족은 원소가 $3$개 이하입니다. $1$을 품는 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$가 이 수에 닿습니다. $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$도 둘씩 만나고 $3$개이지만 모두에 공통인 원소는 없습니다. 이처럼 $2k = n$이면 한 원소를 품는 것 전체가 아닌데도 가장 큰 만나는 집합족이 있을 수 있습니다.
:::

:::example[여섯 자리의 원에서 만나는 호 셋]
$n = 6$, $k = 3$이면 $A_0 = \{0, 1, 2\}$, $A_2 = \{2, 3, 4\}$, $A_4 = \{4, 5, 0\}$입니다. 둘씩 $2$, $4$, $0$에서 만나고, 세 호를 합치면 원 전체입니다. 셋을 함께 지나는 자리는 없습니다. (1)은 서로 만나는 호가 $3$개 이하라고 하므로 어떤 호를 더해도 만나지 않는 두 호가 생깁니다. 예를 들어 $A_1 = \{1, 2, 3\}$을 더하면 $A_4$와 만나지 않습니다.
:::

:::counterexample[원소 셋인 집합의 원소 둘인 부분집합]
$2k \le n$이라는 가정을 빼면 (2)는 성립하지 않습니다. $n = 3$, $k = 2$이면 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$은 둘씩 만나고 $3$개이지만 $C(2, 1) = 2$입니다.
:::

## 확인 질문

:::check[k = 1 이면 (2)는 무엇을 말하는가?]
원소가 하나인 두 부분집합이 만나면 두 집합은 같으므로, 만나는 집합족은 원소가 $1$개 이하입니다. $C(n - 1, 0) = 1$과 맞습니다. 이때 $2k \le n$은 $n \ge 2$라는 뜻입니다.
:::

:::check[(1)의 증명에서 2k ≤ n 은 어디에 쓰였는가?]
(다)에 쓰였습니다. 이어진 두 호 $A_{a + d - k}$와 $A_{a + d}$의 길이의 합이 $2k$이고, 이것이 원의 자리 수 $n$을 넘지 않아야 두 호가 반대쪽에서 다시 만나지 않습니다. $n = 3$, $k = 2$이면 $A_0 = \{0, 1\}$, $A_1 = \{1, 2\}$, $A_2 = \{2, 0\}$이 둘씩 만나서 $k = 2$개보다 많습니다.
:::
