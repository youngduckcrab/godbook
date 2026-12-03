---
title: 포함배제의 예
title_en: Examples of Inclusion-Exclusion
aliases: [배수의 개수, 두 소수로 나누어지지 않는 수의 개수, 정해진 글자가 모두 들어 있는 열의 개수, examples of inclusion-exclusion, counting multiples]
kind: proposition
field: combinatorics
msc: ["05A15", "11A25"]
level: undergrad
summary: 포함배제를 세 가지 셈에 쓴다. 1 부터 N 까지의 수 가운데 d 의 배수는 N 을 d 로 나눈 몫만큼 있고, N 을 나누는 서로 다른 소수 p, q 로 나누어지지 않는 수는 (p − 1)(q − 1)·N/(pq) 개이며 N 을 나누는 소수가 p, q 뿐이면 이것이 φ(N) 이다. 원소가 m 개인 집합의 원소로 된 길이 n 인 열 가운데 정해진 원소 r 개가 모두 들어 있는 것은 Σ (−1)^j C(r, j)(m − j)^n 개이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, divisibility, divisibility-is-transitive, division-theorem, integer-cancellation, greatest-common-divisor, coprime-divisors-product-divides, euclids-lemma, prime-factorization-exists, euler-phi-function, real-number-arithmetic, number-groups, finite-sums-in-a-ring, binomial-coefficient, prime-power-divisors, number-of-functions, number-of-subsets-of-given-size, inclusion-exclusion-principle]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.3 Non-Disjoint Outcomes, 소절 The Principle of Inclusion/Exclusion, Example 3.3.8, source/sec_counting-non-disjoint.ptx:562–595; 3.8 Advanced Counting Using PIE, 소절 Counting Functions, Example 3.8.11, source/sec_counting-advPIE.ptx:413–432"
    checked: original
    note: "Example 3.3.8 은 {1, 2, …, 50} 에서 2, 3, 5 의 배수를 세며, 배수의 개수를 나눗셈으로 구한다고 적고(50/3 = 16.66 이므로 3 의 배수는 16 개) 6, 10, 15, 30 의 배수로 교집합을 센다. 이 항목의 (1)은 그 '나눗셈으로 구한다'를 나눗셈 정리의 몫으로 진술해 증명하고, 예시 '1 부터 100 까지의 2, 3, 7 의 배수'는 같은 발상이다. 출처는 2 와 3 의 배수인 수를 6, 12, 18, … 처럼 6 의 배수 전체라고 적는다. 이 항목은 이것을 서로소인 두 수에 대한 coprime-divisors-product-divides 로 보인다. (3)은 Example 3.8.11 의 셈(공역의 원소를 치역에서 빼는 함수를 집합으로 두기)을 정해진 원소 r 개에만 한 것이고, r = m 이면 전사의 개수이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "2.1 The Inclusion-Exclusion Formula, 식 (2.1.1), p.47"
    checked: original
    note: "(3)의 증명은 식 (2.1.1)(k 개의 교집합의 크기가 모두 m_k 일 때의 포함배제)을 쓰는 경우이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(d₀–d₄ 와 점화식·고정점 분할 재계산, φ(72) 와 N = 30 대입, (1)의 전단사 증명 통독). 독립 검토 없음."
added: 2026-12-02
---

:::statement
집합, 부분집합, 차집합, 함수, 전단사, 상은 [[set]], [[subset]], [[set-operations|집합 연산]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[image-and-preimage|상과 역상]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 나누어떨어짐 $d \mid x$는 [[divisibility|나누어떨어짐]], 소수는 [[prime-number|소수]], 몫과 나머지는 [[division-theorem|나눗셈 정리]], 최대공약수는 [[greatest-common-divisor|최대공약수]], 오일러 피 함수 $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. 함수 전체의 집합 $B^A$와 길이 $n$인 열은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 이항계수 $C(r, j)$는 [[binomial-coefficient|이항계수]]의 것이며, $0$ 이상인 지수의 정수의 거듭제곱 $a^k$($0^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. 합의 기호 $\sum_{j=0}^{r}$은 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다.

1. (배수의 개수) $N$과 $d$가 자연수이고 $N = td + s$, $0 \le s < d$라 하자($t$는 $N$을 $d$로 나눈 몫). $M_d(N) = \{x \in \{1, \dots, N\} : d \mid x\}$로 두면, $j$를 $dj$로 보내는 함수는 $\{1, \dots, t\}$에서 $M_d(N)$으로의 전단사이고, 따라서 $M_d(N)$은 원소를 $t$개 갖는다.
2. (두 소수로 나누어지지 않는 수) $N$이 자연수이고 $p$, $q$가 $N$을 나누는 서로 다른 소수라 하자.
   - (i) $\gcd(p, q) = 1$이고 $pq \mid N$이다. 따라서 $N = pqc$인 자연수 $c$가 있다.
   - (ii) $\{1, \dots, N\}$의 원소 $x$ 가운데 $p \nmid x$이고 $q \nmid x$인 것은 정확히 $N - qc - pc + c = (p - 1)(q - 1)\,c$개이다.
   - (iii) $N$을 나누는 소수가 $p$와 $q$뿐이면, $1 \le x \le N$인 정수 $x$에 대하여 $\gcd(x, N) = 1$인 것은 정확히 $p \nmid x$이고 $q \nmid x$일 때이다. 따라서 이때 $\varphi(N) = (p - 1)(q - 1)\,c$이다.
3. (정해진 원소가 모두 들어 있는 열) $B$가 원소를 $m$개 갖는 집합이고 $R \subseteq B$가 원소를 $r$개 가지며 $n$이 $0$ 이상인 정수라 하자. $B$의 원소의 길이 $n$인 열 $g$ 가운데 $R \subseteq g(\{1, \dots, n\})$인 것, 곧 $R$의 모든 원소가 항으로 나오는 것은
   $$
   \sum_{j=0}^{r} (-1)^j\, C(r, j)\, (m - j)^n
   $$
   개이다.

(1)의 $M_d(N)$은 이 항목 안에서 쓰는 이름이다. 증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)을, 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. 정수는 [[real-number-arithmetic]]의 (K7)에 의해 실수이다.
:::

:::english
Sets, subsets, set differences, functions, bijections and images are as in the entries on sets, subsets, set operations, functions, injections, surjections and bijections, and images and preimages. Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. Divisibility $d \mid x$, primes, quotients and remainders, greatest common divisors and Euler's phi function $\varphi$ are as in the entries on divisibility, prime numbers, the division theorem, greatest common divisors and Euler's phi function. The set of all functions $B^A$ and sequences of length $n$ are as in the entry on the number of functions and the number of subsets, binomial coefficients $C(r, j)$ are as in the entry on binomial coefficients, and integer powers $a^k$ with exponents at least $0$ ($0^0 = 1$) are those of the entry on prime-power divisors. The summation symbol $\sum_{j=0}^{r}$ is the finite sum in a ring taken in the additive group $(\mathbb{Z}, +)$ (by (1) of the entry on groups of numbers).

1. (Number of multiples) Let $N$ and $d$ be natural numbers with $N = td + s$, $0 \le s < d$ (so $t$ is the quotient of $N$ by $d$). If $M_d(N) = \{x \in \{1, \dots, N\} : d \mid x\}$, then the function sending $j$ to $dj$ is a bijection from $\{1, \dots, t\}$ to $M_d(N)$, and hence $M_d(N)$ has $t$ elements.
2. (Numbers divisible by neither of two primes) Let $N$ be a natural number and let $p$, $q$ be distinct primes dividing $N$.
   - (i) $\gcd(p, q) = 1$ and $pq \mid N$. Hence there is a natural number $c$ with $N = pqc$.
   - (ii) Exactly $N - qc - pc + c = (p - 1)(q - 1)\,c$ elements $x$ of $\{1, \dots, N\}$ satisfy $p \nmid x$ and $q \nmid x$.
   - (iii) If $p$ and $q$ are the only primes dividing $N$, then for an integer $x$ with $1 \le x \le N$ we have $\gcd(x, N) = 1$ exactly when $p \nmid x$ and $q \nmid x$. Hence in this case $\varphi(N) = (p - 1)(q - 1)\,c$.
3. (Sequences containing prescribed elements) Let $B$ be a set with $m$ elements, let $R \subseteq B$ have $r$ elements, and let $n$ be an integer at least $0$. The number of sequences $g$ of length $n$ of elements of $B$ with $R \subseteq g(\{1, \dots, n\})$, that is, in which every element of $R$ occurs as a term, is
   $$
   \sum_{j=0}^{r} (-1)^j\, C(r, j)\, (m - j)^n.
   $$

The name $M_d(N)$ in (1) is used only in this entry. In the proofs we use (Z1)–(Z3) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5)–(Z7), (L1) of the entry on the well-ordering principle, and the accepted fact that sums, differences and products of integers are integers. Integers are real numbers by (K7) of the entry on real-number arithmetic.
:::

## 직관

이 항목에서 포함배제를 쓰는 셈은 두 단계입니다. 피하고 싶은 성질마다 "그 성질을 가진 것"의 집합을 정하고, 그 집합들의 교집합의 크기를 셉니다. 교집합의 크기를 쉽게 셀 수 있으면 나머지는 포함배제 원리가 해 줍니다.

(2)에서 피하고 싶은 성질은 "$p$로 나누어진다"와 "$q$로 나누어진다"입니다. 두 성질을 함께 가진 수는 $pq$의 배수이고, 배수의 개수는 (1)에 의해 나눗셈의 몫입니다. 오일러 피 함수는 $N$과 공약수가 $1$뿐인 수의 개수인데, $N$을 나누는 소수가 $p$, $q$뿐이면 그것은 $p$로도 $q$로도 나누어지지 않는 수입니다.

(3)에서 피하고 싶은 성질은 "$R$의 원소 $b$가 한 번도 나오지 않는다"입니다. 정해 둔 $j$개가 모두 나오지 않는 열은 나머지 $m - j$개만으로 만든 열이라서 $(m - j)^n$개입니다. $R = B$이면 이것은 전사의 개수입니다.

## 증명

:::idea
(1)은 배수 $x = dj$에서 $j$가 $1$과 $t$ 사이에 있다는 부등식이다. (2)는 두 소수가 서로소라서 두 배수 집합의 교집합이 $pq$의 배수 집합이 된다는 것과 두 집합의 합집합의 셈이다. (3)은 $R$의 원소마다 그것이 나오지 않는 열의 집합을 두고 포함배제 원리의 (4)를 쓴다.
:::

:::hint
(1)에서 $x = dj$이고 $j \ge t + 1$이면 $x \ge dt + d > dt + s = N$입니다.
:::

:::hint
(2)의 (iii)에서 $\gcd(x, N) \ge 2$이면 그 수를 나누는 소수가 있습니다. 그 소수는 $N$도 나눕니다.
:::

:::proof
**(1)의 증명.** $j \in \{1, \dots, t\}$이면 $d \ge 1$이므로 (Z3)에 의해 $dj \ge d \cdot 1 \ge 1$이고, $j \le t$와 (Z3)에 의해 $dj \le dt \le dt + s = N$이며, $d \mid dj$이다. 따라서 $dj \in M_d(N)$이다. $dj = dj'$이면 $d \ne 0$이므로 [[integer-cancellation|정수의 소거 법칙]]의 2에 의해 $j = j'$이다. $x \in M_d(N)$이면 $x = dj$인 정수 $j$가 있다. $j \le 0$이면 (Z2)에 의해 $x = dj \le 0$이어서 $1 \le x$와 (L1)에 어긋나므로 $j > 0$이고 (Z1)에 의해 $j \ge 1$이다. $j \ge t + 1$이면 (Z3)에 의해 $x = dj \ge d(t + 1) = dt + d$이고, $s < d$이므로 (Z7)에 의해 $dt + s < dt + d$, 곧 $N < x$가 되어 $x \le N$과 (L1)에 어긋난다. 따라서 (Z5), (Z1)에 의해 $j \le t$이다. 그러므로 $j$를 $dj$로 보내는 함수는 전단사이고, [[finite-set]]의 (F2), (F4)에 의해 $M_d(N)$은 원소를 $t$개 갖는다.

**(2)의 증명.** (i) $g = \gcd(p, q)$로 두면 [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $g \ge 1$이고 $g$는 $p$의 양의 약수이므로 [[prime-number|소수]]의 정의에 의해 $g = 1$이거나 $g = p$이다. $g = p$이면 $p \mid q$이므로 $p$는 $q$의 양의 약수이고 $p = 1$이거나 $p = q$이다. $p$는 양의 약수가 둘이므로 $p \ne 1$이고, $p \ne q$이므로 어긋난다. 따라서 $g = 1$이다. [[coprime-divisors-product-divides|서로소인 두 약수의 곱에 관한 정리]]에 의해 $pq \mid N$이므로 $N = pqc$인 정수 $c$가 있고, $pq > 0$, $N > 0$이므로 (Z2)에 의해 $c \le 0$일 수 없어 $c$는 자연수이다.

(가) 정수 $x$에 대하여 $p \mid x$이고 $q \mid x$인 것은 정확히 $pq \mid x$일 때이다. 앞쪽은 [[coprime-divisors-product-divides|서로소인 두 약수의 곱에 관한 정리]]이고, 뒤쪽은 $p \mid pq$, $q \mid pq$와 [[divisibility-is-transitive|나누어떨어짐의 추이성]]이다.

(ii) $X = \{1, \dots, N\}$, $A = M_p(N)$, $B' = M_q(N)$으로 둔다. $N = (qc)p + 0$, $N = (pc)q + 0$, $N = c(pq) + 0$이므로 (1)과 나눗셈 정리의 몫의 유일성에 의해 $|A| = qc$, $|B'| = pc$, $|M_{pq}(N)| = c$이고, (가)에 의해 $A \cap B' = M_{pq}(N)$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 $|A \cup B'| = qc + pc - c$이고, $A \cup B' \subseteq X$이므로 같은 항목의 (2)에 의해
$$
\begin{aligned}
|X - (A \cup B')| &= N - qc - pc + c \\
&= pqc - qc - pc + c \\
&= (p - 1)(q - 1)\,c
\end{aligned}
$$
이다. $X - (A \cup B')$은 $p \nmid x$이고 $q \nmid x$인 $x \in X$ 전체이다.

(iii) $1 \le x \le N$이라 하자. $p \mid x$이면 $p$는 $x$와 $N$의 공약수이므로 최대공약수의 정의에 의해 $p \le \gcd(x, N)$이고, $p \ge 2$이므로 $\gcd(x, N) \ne 1$이다. $q \mid x$일 때도 같다. 거꾸로 $\gcd(x, N) = e \ne 1$이면 $e \ge 1$이므로 $e \ge 2$이고, [[prime-factorization-exists|소인수분해의 존재]]에 의해 $e = p_1 p_2 \cdots p_\ell$인 소수 $p_1, \dots, p_\ell$이 있다. 나머지 인수의 곱이 정수이므로 $p_1 \mid e$이고, $e \mid x$, $e \mid N$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $p_1 \mid x$이고 $p_1 \mid N$이다. 가정에 의해 $p_1 = p$이거나 $p_1 = q$이므로 $p \mid x$이거나 $q \mid x$이다. 따라서 [[euler-phi-function|오일러 피 함수]]의 $P_N$은 $X - (A \cup B')$과 같고, (ii)에 의해 $\varphi(N) = (p - 1)(q - 1)c$이다.

**(3)의 증명.** $X = B^{\{1, \dots, n\}}$으로 두면 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $X$는 유한집합이다. 전단사 $h : \{1, \dots, r\} \to R$를 잡고 $i \in \{1, \dots, r\}$마다
$$
A_i = \{g \in X : h(i) \notin g(\{1, \dots, n\})\}
$$
로 두어 [[inclusion-exclusion-principle|포함배제 원리]]를 첨자 $r$개로 쓴다. 그 기호로 $J \subseteq \{1, \dots, r\}$이면 $g \in A_J$인 것은 정확히 모든 $j \in J$에서 $h(j)$가 $g$의 값이 아닐 때, 곧 $g$의 값이 모두 $B - h(J)$에 있을 때이다. 값이 모두 $B - h(J)$에 있는 $g \in X$와 $(B - h(J))^{\{1, \dots, n\}}$의 원소는 같은 순서쌍의 집합이므로 두 집합은 같다. $h$가 단사이므로 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|h(J)| = |J|$이고, $h(J) \subseteq R \subseteq B$이므로 서로소인 합집합의 원소의 개수의 (2)에 의해 $|B - h(J)| = m - |J|$이다. 함수의 개수의 (3)에 의해 $|A_J| = (m - |J|)^n$이다.

$g \in X - U$인 것은 정확히 모든 $i$에서 $h(i) \in g(\{1, \dots, n\})$일 때이고, $h$가 전사이므로 이것은 $R \subseteq g(\{1, \dots, n\})$일 때이다. $j \in \{0, \dots, r\}$이면 $j \le r \le m$([[subset-of-finite-set|유한집합의 부분집합]]의 (1))이므로 $m_j = (m - j)^n$은 정수이고, 포함배제 원리의 (4)에 의해 그런 열은 $\sum_{j=0}^{r} (-1)^j C(r, j) (m - j)^n$개이다. $\blacksquare$
:::

## 예시와 반례

:::example[1 부터 100 까지의 2, 3, 7 의 배수]
$100 = 50 \cdot 2 = 33 \cdot 3 + 1 = 14 \cdot 7 + 2$이므로 (1)에 의해 $2$, $3$, $7$의 배수는 $50$, $33$, $14$개입니다. 두 소수의 배수인 수는 [[coprime-divisors-product-divides|서로소인 두 약수의 곱에 관한 정리]]와 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 곱의 배수이고(서로 다른 소수는 (2)의 (i)처럼 서로소이다), $100 = 16 \cdot 6 + 4 = 7 \cdot 14 + 2 = 4 \cdot 21 + 16$이므로 $16$, $7$, $4$개입니다. 세 소수의 배수인 수는 $42$의 배수이고 $100 = 2 \cdot 42 + 16$이므로 $2$개입니다. [[inclusion-exclusion-principle|포함배제 원리]]의 (5)에 의해 $2$, $3$, $7$ 가운데 하나의 배수인 수는
$$
\begin{aligned}
&50 + 33 + 14 - 16 - 7 - 4 + 2 \\
&\quad = 72
\end{aligned}
$$
개입니다.
:::

:::example[φ(72) 를 두 소수로 세기]
$72 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3$을 나누는 소수 $r$는 [[euclids-lemma|유클리드의 보조정리]]의 2에 의해 $2$나 $3$을 나누고, $2$와 $3$은 소수이므로 $r = 2$이거나 $r = 3$입니다. 곧 $72$를 나누는 소수는 $2$와 $3$뿐입니다. $72 = 2 \cdot 3 \cdot 12$이므로 $c = 12$이고, (2)의 (iii)에 의해 $\varphi(72) = (2 - 1)(3 - 1) \cdot 12 = 24$입니다. (2)의 (ii)의 꼴로는 $72 - 36 - 24 + 12 = 24$입니다.
:::

:::counterexample[다른 소인수가 있을 때]
(2)의 (iii)에서 "$N$을 나누는 소수가 $p$와 $q$뿐"을 빼면 $\varphi(N)$과 같지 않을 수 있습니다. $N = 30$, $p = 2$, $q = 3$이면 $c = 5$이고 (2)의 (ii)의 수는 $(1)(2) \cdot 5 = 10$입니다. 실제로 $2$로도 $3$으로도 나누어지지 않는 수는 $1, 5, 7, 11, 13, 17, 19, 23, 25, 29$의 열 개입니다. 그러나 이 가운데 $5$와 $25$는 $30$과 공약수 $5$를 가지므로 $\varphi(30) = 8$입니다.
:::

## 확인 질문

:::check[1 부터 30 까지의 수 가운데 4 의 배수는 몇 개인가?]
$30 = 7 \cdot 4 + 2$이므로 (1)에 의해 $7$개입니다($4, 8, \dots, 28$).
:::

:::check[a, b, c 로 만든 길이 4 인 열 가운데 a 와 b 가 모두 들어 있는 것은 몇 개인가?]
(3)을 $m = 3$, $r = 2$, $n = 4$로 쓰면 $3^4 - 2 \cdot 2^4 + 1 \cdot 1^4 = 81 - 32 + 1 = 50$개입니다.
:::
