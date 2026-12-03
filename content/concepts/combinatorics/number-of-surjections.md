---
title: 전사의 개수
title_en: Number of Surjections
aliases: [전사 함수의 개수, 위로의 함수의 개수, number of surjective functions, number of onto functions, counting surjections]
kind: theorem
field: combinatorics
msc: ["05A15"]
level: undergrad
summary: 원소가 k 개인 집합에서 원소가 n 개인 집합으로의 전사는 Σ (−1)^j C(n, j)(n − j)^k 개이다(j 는 0 부터 n 까지). k < n 이면 전사가 없어 이 합은 0 이고, k = n 이면 전사는 전단사뿐이라 이 합은 P(n, n) 이다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, number-groups, finite-sums-in-a-ring, binomial-coefficient, prime-power-divisors, sum-over-a-finite-set, number-of-functions, number-of-injections, number-of-subsets-of-given-size, generalized-pigeonhole-principle, inclusion-exclusion-principle]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.8 Advanced Counting Using PIE, 소절 Counting Functions, source/sec_counting-advPIE.ptx:332–469 (Investigate! 338–360, Example 3.8.9, 363–392, 문단 394, Example 3.8.10, 398–409, Example 3.8.11, 413–432, 문단 434, Example 3.8.12, 436–469); 5.2 Functions, Exercises 6번, source/exercises/intro-functions.ptx:24–87"
    checked: original
    note: "출처는 전사의 개수를 공역의 원소가 2, 3, 4, 5 개인 예(Example 3.8.10–3.8.12, 정의역은 모두 {1, 2, 3, 4, 5})로 센다. 방법은 이 항목과 같다. 공역의 원소를 치역에서 빼는 함수들을 집합으로 두고, 원소 j 개를 빼는 함수가 (n − j)^5 개로 어느 j 개를 빼든 같다는 것(문단 434)을 써서 C(n, j) 를 곱한다. 일반 n, k 의 식은 출처에 진술되어 있지 않다(원본 전체를 'surject', 'onto', 'how many' 로 찾아 나온 3장의 곳을 모두 읽었다). 문단 394 와 3.4 Combinations and Permutations 의 Example 3.4.8 의 풀이(source/sec_counting-combperm.ptx:504)는 공역이 정의역보다 크면 전사가 없다고 적고, 이것은 (2)의 (i)이다. 3.9 Chapter Summary 의 Chapter Review 2번(source/exercises/counting-conc.ptx:10–338)은 {1, …, 10} 에서 {a, b, c, d} 로의 전사의 개수를 묻는다. Example 3.8.12 의 둘째 풀이(462–464)는 원소가 같은 수인 유한집합 사이의 전사는 전단사라는 것으로 5^5 − [⋯] = 5! 를 설명하고 n^n − [C(n,1)(n − 1)^n − ⋯] = n! 을 적는데, 이것은 (2)의 둘째 문장과 같은 등식이다. 이 항목은 0^0 = 1 을 정수의 거듭제곱의 약속(prime-power-divisors)에서 가져와 k = 0 과 j = n 의 항도 같은 식으로 다룬다. 예시 '원소 넷에서 원소 셋으로'는 Example 3.8.11 과 같은 발상이다(정의역의 원소의 개수가 다르다). Investigate!(338–360)의 셋째 물음은 {1, …, 5} 에서 자기 자신으로의 전사를 포함배제로 세게 하는데, (2)의 (ii)의 n = 5 인 경우이다. 확인 질문 '원소가 3 개인 집합에서 자기 자신으로의 전사는 몇 개인가? (1)의 식과 (2)로 각각 구하라.'는 같은 물음의 n = 3 인 경우이다. 예시 '원소 셋에서 원소 둘로'는 Example 3.8.10({1, …, 5} 에서 {a, b} 로의 함수 2^5 개에서 모든 값이 같은 함수 둘을 빼는 셈)과 같은 발상이다. 5.2절 Exercises 6번은 {1, 2} 에서 {a, b, c, d} 로의 함수 16 개 가운데 전사가 0 개라고 답하는데, (2)의 (i)의 경우이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "2.1 The Inclusion-Exclusion Formula, Exercises 2.1 의 4번, p.48; 1.8 Stirling numbers, Definition 1.8.1, p.39"
    checked: original
    note: "Exercises 2.1 의 4번은 둘째 종류 스털링 수(Definition 1.8.1: {1, …, n} 을 정확히 k 개의 조각으로 나누는 분할의 개수)가 n ≥ k ≥ 0 에서 (1/k!) Σ_{i=0}^{k} (−1)^{k−i} C(k, i) i^n 이라는 것을 포함배제로 보이라고 하고, 0^0 = 1 을 약속으로 쓰라고 한다. 그 합은 첨자를 j = k − i 로 바꾸고 이항계수의 대칭을 쓰면 이 항목의 (1)의 오른쪽에서 n 과 k 의 자리를 바꾼 꼴이다. 이 항목은 스털링 수를 다루지 않는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(d₀–d₄ 와 점화식·고정점 분할 재계산, φ(72) 와 N = 30 대입, (1)의 전단사 증명 통독). 독립 검토 없음."
added: 2026-12-02
---

:::statement
집합, 부분집합, 차집합, 멱집합, 함수, 전사와 전단사, 상 $f(A)$는 [[set]], [[subset]], [[set-operations|집합 연산]], [[power-set|멱집합]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[image-and-preimage|상과 역상]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 함수 전체의 집합 $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 순열의 수 $P(n, k)$는 [[number-of-injections|단사의 개수와 순열의 수]]의 것이며, 이항계수 $C(n, j)$는 [[binomial-coefficient|이항계수]]의 것이다. $0$ 이상인 지수의 정수의 거듭제곱 $a^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이고, 특히 $0^0 = 1$이다. 합의 기호 $\sum_{j=0}^{n}$은 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다.

**전사 전체의 집합.** 집합 $A$, $B$에 대하여 $A$에서 $B$로의 전사 전체의 집합 $\{f \in B^A : f\text{는 전사}\}$를 $\operatorname{Surj}(A, B)$로 쓴다. 이 기호는 이 항목 안에서 쓰는 이름이다.

다음이 성립한다. 아래에서 $k$, $n$은 $0$ 이상인 정수이고, $A$는 원소를 $k$개, $B$는 원소를 $n$개 갖는 집합이다.

1. (전사의 개수) $\operatorname{Surj}(A, B)$는 유한집합이고
   $$
   \begin{aligned}
   &|\operatorname{Surj}(A, B)| \\
   &\quad = \sum_{j=0}^{n} (-1)^j\, C(n, j)\, (n - j)^k
   \end{aligned}
   $$
   이다.
2. (전사가 없는 경우와 전단사뿐인 경우)
   - (i) $k < n$이면 $\operatorname{Surj}(A, B) = \emptyset$이고, 따라서 $\sum_{j=0}^{n} (-1)^j C(n, j) (n - j)^k = 0$이다.
   - (ii) $k = n$이면 $\operatorname{Surj}(A, B)$는 $A$에서 $B$로의 전단사 전체의 집합이고, 따라서 $\sum_{j=0}^{n} (-1)^j C(n, j) (n - j)^n = P(n, n)$이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)을, 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. 정수와 그 합은 [[real-number-arithmetic]]의 (K7)에 의해 실수로도 본다.
:::

:::english
Sets, subsets, set differences, power sets, functions, surjections and bijections, and images $f(A)$ are as in the entries on sets, subsets, set operations, power sets, functions, injections, surjections and bijections, and images and preimages. Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. The set of all functions $B^A$ is as in the entry on the number of functions and the number of subsets, the number of permutations $P(n, k)$ is as in the entry on the number of injections and the number of permutations, and binomial coefficients $C(n, j)$ are as in the entry on binomial coefficients. Integer powers $a^k$ with exponents at least $0$ are those of the entry on prime-power divisors; in particular $0^0 = 1$. The summation symbol $\sum_{j=0}^{n}$ is the finite sum in a ring taken in the additive group $(\mathbb{Z}, +)$ (by (1) of the entry on groups of numbers).

**The set of surjections.** For sets $A$ and $B$ we write $\operatorname{Surj}(A, B)$ for the set $\{f \in B^A : f \text{ is surjective}\}$ of all surjections from $A$ to $B$. This notation is used only in this entry.

The following hold. Below, $k$ and $n$ are integers at least $0$, $A$ is a set with $k$ elements and $B$ is a set with $n$ elements.

1. (Number of surjections) $\operatorname{Surj}(A, B)$ is a finite set and
   $$
   \begin{aligned}
   &|\operatorname{Surj}(A, B)| \\
   &\quad = \sum_{j=0}^{n} (-1)^j\, C(n, j)\, (n - j)^k.
   \end{aligned}
   $$
2. (No surjections, and only bijections)
   - (i) If $k < n$, then $\operatorname{Surj}(A, B) = \emptyset$, and hence $\sum_{j=0}^{n} (-1)^j C(n, j) (n - j)^k = 0$.
   - (ii) If $k = n$, then $\operatorname{Surj}(A, B)$ is the set of all bijections from $A$ to $B$, and hence $\sum_{j=0}^{n} (-1)^j C(n, j) (n - j)^n = P(n, n)$.

In the proof we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5)–(Z7), (L1) of the entry on the well-ordering principle, and the accepted fact that sums, differences and products of integers are integers. Integers and their sums are also regarded as real numbers by (K7) of the entry on real-number arithmetic.
:::

## 직관

전사가 아닌 함수는 공역의 어떤 원소를 치역에서 빠뜨린 함수입니다. 그래서 공역의 원소 $b$마다 "$b$를 빠뜨린 함수"의 집합을 두면, 전사는 그 어느 집합에도 들지 않는 함수입니다. 이것은 [[inclusion-exclusion-principle|포함배제 원리]]가 세는 것입니다.

정해 둔 원소 $j$개를 모두 빠뜨린 함수는 값을 나머지 $n - j$개 가운데서만 고르는 함수이므로 $(n - j)^k$개이고, 이 수는 어느 $j$개를 빠뜨리는지에 달려 있지 않습니다. 그래서 포함배제의 (4)를 쓸 수 있고, 원소 $j$개인 첨자 집합이 $C(n, j)$개이므로 위의 식이 나옵니다.

(2)는 같은 식을 다른 방법으로 센 결과입니다. 정의역이 공역보다 작으면 전사가 없고, 크기가 같으면 전사는 전단사뿐입니다. 그래서 식을 계산하지 않고도 그 값이 $0$이거나 $P(n, n)$이라는 것을 압니다.

## 증명

:::idea
공역을 $h(1), \dots, h(n)$으로 늘어놓고 $A_i$를 $h(i)$를 치역에서 빠뜨린 함수 전체로 둔다. 첨자 집합 $J$에 대한 $A_J$는 값이 모두 $B - h(J)$에 있는 함수 전체이고 원소가 $(n - |J|)^k$개이다. 전사 전체는 어느 $A_i$에도 들지 않는 함수 전체이므로 포함배제의 (4)로 센다.
:::

:::hint
$f(A) \subseteq B'$인 $f \in B^A$와 $B'^A$의 원소는 같은 순서쌍의 집합입니다. 그러니 두 집합은 같고, 원소의 개수는 함수의 개수의 (3)으로 셉니다.
:::

:::hint
(2)의 (ii)에서는 [[image-of-finite-set|유한집합의 상]]의 (2)로, 전사 $f$의 치역 $f(A) = B$가 $A$와 원소의 개수가 같으므로 $f$가 단사라는 것을 얻습니다.
:::

:::proof
$B$가 원소를 $n$개 가지므로 전단사 $h : \{1, \dots, n\} \to B$가 있다. $X = B^A$로 두면 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $X$는 유한집합이다. $i \in \{1, \dots, n\}$마다
$$
A_i = \{f \in X : h(i) \notin f(A)\}
$$
로 두고, [[inclusion-exclusion-principle|포함배제 원리]]의 기호 $A_J$, $U$를 쓴다.

(가) $J \subseteq \{1, \dots, n\}$이면 $A_J = \{f \in X : f(A) \subseteq B - h(J)\}$이다. $f \in A_J$이면 모든 $j \in J$에서 $h(j) \notin f(A)$이므로, $f(A)$의 원소 $b$는 $h(J)$의 원소일 수 없어 $b \in B - h(J)$이다. 거꾸로 $f(A) \subseteq B - h(J)$이면 $j \in J$에서 $h(j) \in h(J)$이므로 $h(j) \notin f(A)$이고 $f \in A_j$이다.

(나) $B' \subseteq B$이면 $\{f \in X : f(A) \subseteq B'\} = B'^A$이다. $f(A) \subseteq B'$이면 $f$의 순서쌍 $(a, f(a))$는 모두 $A \times B'$의 원소이고 $A$의 원소마다 값이 하나뿐이므로 $f$는 $A$에서 $B'$로의 함수이다. 거꾸로 $g \in B'^A$이면 $g \subseteq A \times B' \subseteq A \times B$이고 $g$는 $A$에서 $B$로의 함수이며 $g(A) \subseteq B'$이다.

(다) $J \subseteq \{1, \dots, n\}$이면 $|A_J| = (n - |J|)^k$이다. $h$가 단사이므로 $h$는 $J$ 위에서 단사이고, [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|h(J)| = |J|$이다. $h(J) \subseteq B$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|B - h(J)| = n - |J|$이다. (가), (나)와 함수의 개수의 (3)에 의해 $|A_J| = |(B - h(J))^A| = (n - |J|)^k$이다.

(라) $X - U = \operatorname{Surj}(A, B)$이다. $f \in X - U$이면 모든 $i$에서 $h(i) \in f(A)$이다. $b \in B$이면 $h$가 전사이므로 $b = h(i)$인 $i$가 있어 $b \in f(A)$이고, 따라서 $f$는 전사이다. 거꾸로 $f$가 전사이면 $f(A) = B$이므로 어느 $i$에서도 $h(i) \notin f(A)$가 아니어서 $f \notin U$이다.

**(1)의 증명.** $j \in \{0, \dots, n\}$이면 $n - j \ge 0$이므로 $m_j = (n - j)^k$는 정수이다. (다)에 의해 모든 $J$에서 $|A_J| = m_{|J|}$이므로, 포함배제 원리의 (4)와 (라)에 의해 $\operatorname{Surj}(A, B)$는 유한집합 $X$의 부분집합으로서 유한집합이고
$$
\begin{aligned}
&|\operatorname{Surj}(A, B)| = |X - U| \\
&\quad = \sum_{j=0}^{n} (-1)^j\, C(n, j)\, (n - j)^k
\end{aligned}
$$
이다.

**(2)의 증명.** (i) $k < n$이면 [[generalized-pigeonhole-principle|일반화한 비둘기집 원리]]의 (3)의 둘째 문장에 의해 $A$에서 $B$로의 함수는 전사가 아니므로 $\operatorname{Surj}(A, B) = \emptyset$이다. 그러면 [[finite-set]]의 (F2)에 의해 왼쪽의 개수는 $0$이고, (1)에 의해 그 합은 $0$이다.

(ii) $k = n$이라 하자. 전단사는 전사이다. 거꾸로 $f \in \operatorname{Surj}(A, B)$이면 $f(A) = B$이므로 $|f(A)| = n = |A|$이고, 유한집합의 상의 (2)에 의해 $f$는 $A$ 위에서 단사, 곧 단사이며 전사이므로 전단사이다. 따라서 $\operatorname{Surj}(A, B)$는 $A$에서 $B$로의 전단사 전체의 집합이고, [[number-of-injections|단사의 개수와 순열의 수]]의 (8)에 의해 원소를 $P(n, n)$개 갖는다. (1)과 [[number-of-elements-is-unique|원소의 개수의 유일성]]에 의해 그 합은 $P(n, n)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[원소 넷에서 원소 셋으로]
$A = \{1, 2, 3, 4\}$, $B = \{1, 2, 3\}$이면 $k = 4$, $n = 3$이고
$$
\begin{aligned}
&|\operatorname{Surj}(A, B)| \\
&\quad = 3^4 - 3 \cdot 2^4 + 3 \cdot 1^4 - 1 \cdot 0^4 \\
&\quad = 81 - 48 + 3 - 0 = 36
\end{aligned}
$$
입니다. 다른 방법으로 세어 보면, 전사에서는 $B$의 한 원소만 두 원소의 값이고 나머지 둘은 한 원소의 값입니다. 두 번 쓰이는 값을 고르는 방법이 $3$가지, 그 값을 갖는 정의역의 두 원소를 고르는 방법이 $C(4, 2) = 6$가지, 남은 두 원소에 남은 두 값을 하나씩 주는 방법이 $2$가지이므로 $3 \cdot 6 \cdot 2 = 36$입니다.
:::

:::example[원소 셋에서 원소 둘로]
$A = \{1, 2, 3\}$, $B = \{1, 2\}$이면 $|\operatorname{Surj}(A, B)| = 2^3 - 2 \cdot 1^3 + 1 \cdot 0^3 = 8 - 2 + 0 = 6$입니다. $B^A$의 함수 $8$개 가운데 전사가 아닌 것은 모든 값이 $1$인 함수와 모든 값이 $2$인 함수 둘뿐이므로 $8 - 2 = 6$이 맞습니다.
:::

:::counterexample[첫 두 항에서 멈춘 셈]
$b$를 빠뜨린 함수를 $b$마다 빼기만 하면 두 원소를 함께 빠뜨린 함수를 두 번 빼게 됩니다. 예시 '원소 넷에서 원소 셋으로'에서 $3^4 - 3 \cdot 2^4 = 33$이지만 전사는 $36$개입니다. 빠진 $3$은 값이 모두 같은 세 함수의 몫이고, 이 셋은 두 원소를 함께 빠뜨려 두 번씩 빠졌습니다.
:::

## 확인 질문

:::check[원소가 3 개인 집합에서 자기 자신으로의 전사는 몇 개인가? (1)의 식과 (2)로 각각 구하라.]
(1)의 식으로는 $3^3 - 3 \cdot 2^3 + 3 \cdot 1^3 - 1 \cdot 0^3 = 27 - 24 + 3 - 0 = 6$입니다. (2)의 (ii)로는 전사가 전단사뿐이므로 $P(3, 3) = 3 \cdot 2 \cdot 1 = 6$입니다.
:::

:::check[k = n = 0 이면 (1)의 식은 무엇을 주는가?]
합은 $j = 0$의 항 하나이고 $(-1)^0 C(0, 0) \cdot 0^0 = 1$입니다. 실제로 $\emptyset$에서 $\emptyset$으로의 함수는 빈 함수 하나이고, 공역의 모든 원소(원소가 없습니다)가 치역에 들므로 전사입니다.
:::
