---
title: 단사의 개수와 순열의 수
title_en: Number of Injections and Permutation Numbers
aliases: [순열의 수, k-순열, 내림 곱, 단사의 개수, 전단사의 개수, number of injections, k-permutations, falling factorial, "P(n, k)"]
kind: theorem
field: combinatorics
msc: ["05A05", "05A10"]
level: undergrad
summary: 0 이상인 정수 n, k 에 대하여 순열의 수 P(n, k) 를 P(n, 0) = 1, P(n, k + 1) = P(n, k)·(n − k) 로 재귀적으로 정의한다. 원소가 k 개인 집합에서 원소가 n 개인 집합으로의 단사는 정확히 P(n, k) 개이고, k > n 이면 P(n, k) = 0 이다. P(n, n) 은 n ≥ 1 이면 n! 이고 P(0, 0) = 1 이어서 0! = 1 로 정한 실수의 계승과 같으며, P(n, k)·(n − k)! = n! 이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, image-and-preimage, adding-or-removing-an-element, mathematical-induction, recursion-theorem, natural-numbers-are-infinite, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, finite-product, factorial, factorial-from-zero, symmetric-group, order-of-symmetric-group, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, double-counting, number-of-functions, pigeonhole-principle]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.4 Combinations and Permutations, 계승의 문단 source/sec_counting-combperm.ptx:313–321, Theorem 3.4.3, 323–331, Example 3.4.4, 333–376, Example 3.4.5, 382–414, 문단 416–452, Definition 3.4.6, 455–470, Theorem 3.4.7, 472–481, 문단 483–487, Example 3.4.8, 490–525; 3.4 Additional Exercises 2번, source/exercises/counting-combperm.ptx:54–83; 3.3 Non-Disjoint Outcomes, Example 3.3.9, source/sec_counting-non-disjoint.ptx:632–655; 3.8 Advanced Counting Using PIE, Example 3.8.9, source/sec_counting-advPIE.ptx:363–392, Example 3.8.13, 479–488; 1.5 Proofs about Discrete Structures, 소절 Proofs about Functions, Proposition 1.5.8, source/sec_logic-structures.ptx:458–469"
    checked: original
    note: "출처는 n! 을 n 이하인 양의 정수 전체의 곱으로 정하고 편의를 위해 0! = 1 로 둔다(313–321). Theorem 3.4.3 은 서로 다른 n 개의 원소의 순열이 n! 개라고 진술하고 증명은 붙어 있지 않다. 바로 앞 문단(313–321)이 Example 3.4.2 의 여섯 글자의 순열의 수 6·5·4·3·2·1 = 720 을 6! 로 적은 뒤 'This generalizes' 라고 이어 간다. Example 3.4.4 의 풀이는 {1, …, 8} 에서 자신으로의 전단사를 세며 '순열'은 유한집합에서 자신으로의 전단사를 가리키는 다른 이름이라고 적는다. 문단 416–452 는 k 개를 늘어놓는 순열의 수를 P(n, k) 로 쓰고 n 부터 거꾸로 k 개를 곱한 것이라 하며, Definition 3.4.6 은 P(n, k) 를 '서로 다른 n 개에서 고른 k 개를 늘어놓는 방법의 수'로 정의한다. Theorem 3.4.7 은 P(n, k) = n!/(n − k)! = n(n − 1)⋯(n − (k − 1)) 로 진술하고 증명은 붙어 있지 않으며 k ≤ n 이라는 조건을 적지 않는다(k > n 이면 (n − k)! 이 정의되지 않는다). 문단 483–487 은 0! = 1 이므로 P(n, n) = n! 이라고 적는다. Example 3.4.8 의 풀이 끝(521–522)은 |A| = k, |B| = n 이면 단사 A → B 의 개수가 P(n, k) 라고 적는다. 이 항목은 P(n, k) 를 개수가 아니라 재귀로 정한 정수로 정의하고((1)), 단사의 개수를 (7)에서 정리로 증명하며, n!/(n − k)! 꼴은 (5)의 (ii)에서 계승 없이 P(n − k, n − k) 와의 곱으로, (iii)에서 0! = 1 을 포함하는 0부터의 계승의 실수 계승과 그 역수로 진술한다. 'k-순열'은 출처 Definition 3.4.6 의 k-permutation 의 번역이다. '내림 곱'(falling factorial)이라는 이름과 기호 n^{\\underline{k}}, (n)_k 는 출처에서 찾지 못했다(검색어 falling, underline, (n)_k). 예시 '두 원소 집합에서 세 원소 집합으로의 단사'는 Example 3.4.8({1, 2, 3} 에서 {1, …, 8} 로의 단사가 8·7·6 개)과 같은 발상이고, 예시 'n = 5 일 때의 순열의 수'의 P(5, 3) = 60 은 Example 3.8.9 의 첫 물음의 답과 같은 수이다. 확인 질문 '$P(6, 3)$과 $P(3, 3)$의 곱은 무엇인가?'는 Additional Exercises 2번(P(12, 5) 를 12! 과 7! 로 설명하기)과 같은 발상이다. 반례 '원소가 넷인 집합에서 셋인 집합으로'의 결론(단사가 없다)은 1.5절 Proposition 1.5.8(유한집합 사이의 함수에서 |A| > |B| 이면 단사가 아니다)의 |A| = 4, |B| = 3 인 경우이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(예의 셈 2m², b(b−1)ⁿ⁻¹ 재계산). 자기 검토에서 출처를 틀리게 옮긴 직관 문장 1건, 부정 주장 1건, 범위가 넓던 일반 문장 2곳을 고쳤다."
added: 2026-12-02
---

:::statement
집합, 함수, 단사와 전단사, 상 $f(X)$, 제한 $f|_X$는 [[set]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[image-and-preimage|상과 역상]], [[adding-or-removing-an-element]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 함수 전체의 집합 $B^A$, 길이 $n$인 열, (2)의 전단사 $\Phi$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. 정수의 열의 곱은 [[finite-product|유한 곱]]의 것이고, 자연수 $n$의 계승 $n!$은 [[factorial|계승]]의 것이다. $\mathbb{N}$은 ([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 진술에 의해) 양의 정수의 집합이다.

**순열의 수.** $n$이 $0$ 이상인 정수이면 [[recursion-theorem|재귀 정리]]에 의해 함수 $x_n : \mathbb{N} \to \mathbb{Z}$로서 $x_n(1) = n$이고 모든 자연수 $j$에서 $x_n(j + 1) = x_n(j) \cdot (n - j)$인 것이 정확히 하나 있다. $0$ 이상인 정수 $n$, $k$에 대하여 정수 $P(n, k)$를
$$
\begin{gathered}
P(n, 0) = 1, \\
P(n, k) = x_n(k) \quad (k \ge 1)
\end{gathered}
$$
로 정하고 **순열의 수**(number of $k$-permutations of $n$)라 한다. 재귀 정리의 (1)에 의해 $(n, k)$에 $P(n, k)$를 대응시키는 함수가 있다. 집합 $B$의 원소의 길이 $k$인 열 가운데 단사인 것, 곧 단사 $\{1, \dots, k\} \to B$를 $B$의 **$k$-순열**($k$-permutation)이라 한다. 집합 $A$, $B$에 대하여 $A$에서 $B$로의 단사 전체의 집합 $\{f \in B^A : f\text{는 단사}\}$를 $\operatorname{Inj}(A, B)$로 쓴다. 이 기호는 이 항목 안에서 쓰는 이름이다.

다음이 성립한다. 아래에서 $n$, $k$는 $0$ 이상인 정수이다.

1. (점화식) $P(n, 0) = 1$, $P(n, 1) = n$이고 모든 $k \ge 0$에서 $P(n, k + 1) = P(n, k) \cdot (n - k)$이다. 거꾸로 $0$ 이상인 정수 전체의 집합에서 $\mathbb{Z}$로의 함수 $q$가 $q(0) = 1$이고 모든 $k \ge 0$에서 $q(k + 1) = q(k) \cdot (n - k)$이면, 모든 $k \ge 0$에서 $q(k) = P(n, k)$이다.
2. (곱의 꼴) $k \ge 1$이면 $P(n, k)$는 $i$번째 항이 $n - i + 1$인 길이 $k$인 정수의 열의 곱 $n(n - 1) \cdots (n - k + 1)$이다.
3. (크기) $k \le n$이면 $P(n, k)$는 자연수이다. $k > n$이면 $P(n, k) = 0$이다.
4. (첫 인수 떼기) $P(n + 1, k + 1) = (n + 1) \cdot P(n, k)$이다.
5. (계승과의 관계)
   - (i) $n \ge 1$이면 $P(n, n) = n!$이고, $P(0, 0) = 1$이다. 따라서 모든 $n \ge 0$에서 $P(n, n)$은 [[factorial-from-zero|0부터의 계승]]의 실수 $n!$과 같다([[real-number-arithmetic]]의 (K7)에 의해 정수는 실수이다).
   - (ii) $k \le n$이면 $P(n, k) \cdot P(n - k, n - k) = P(n, n)$이다.
   - (iii) $k \le n$이면 [[factorial-from-zero|0부터의 계승]]의 실수 계승으로 $P(n, k) \cdot (n - k)! = n!$이고 $P(n, k) = n! \, \bigl((n - k)!\bigr)^{-1}$이다. $k < n$이면 첫째 등식의 두 계승은 [[factorial]]의 정수 계승이다.
6. (단사와 원소 하나 더하기) $A$, $B$가 집합이고 $x \notin A$이며 $f \in B^{A \cup \{x\}}$라 하자. $f$가 단사인 것은 정확히 $f|_A$가 단사이고 $f(x) \notin f(A)$일 때이다. 따라서 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (2)의 $\Phi$를 $\operatorname{Inj}(A \cup \{x\}, B)$로 제한하면
   $$
   \begin{aligned}
   &\{(g, b) \in \operatorname{Inj}(A, B) \times B : \\
   &\qquad b \notin g(A)\}
   \end{aligned}
   $$
   으로의 전단사이다.
7. (단사의 개수) $A$가 원소를 $k$개 갖고 $B$가 원소를 $n$개 가지면 $\operatorname{Inj}(A, B)$는 유한집합이고 $|\operatorname{Inj}(A, B)| = P(n, k)$이다. 특히 원소가 $n$개인 집합 $B$의 $k$-순열은 $P(n, k)$개이고, $k > n$이면 $A$에서 $B$로의 단사가 없다.
8. (전단사의 개수) $A$와 $B$가 둘 다 원소를 $n$개 가지면 $A$에서 $B$로의 단사는 모두 전단사이고, $A$에서 $B$로의 전단사는 $P(n, n)$개이다. 특히 $X$가 원소를 $n$개 갖는 집합이면 [[symmetric-group|대칭군]] $S_X$는 원소를 $P(n, n)$개 갖고, 이것은 [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)과 (4)와 같은 수이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1), (Z3)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z6), (Z7), (L3)을, 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, functions, injections and bijections, the image $f(X)$ and the restriction $f|_X$ are as in the entries on sets, functions, injections, surjections and bijections, images and preimages, and adding or removing an element. Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. The set of all functions $B^A$, sequences of length $n$ and the bijection $\Phi$ of (2) are those of the entry on the number of functions and the number of subsets. Products of sequences of integers are those of the entry on finite products, and the factorial $n!$ of a natural number $n$ is that of the entry on factorials. $\mathbb{N}$ is the set of positive integers (by the statement of the entry on the set of natural numbers).

**Permutation numbers.** If $n$ is an integer at least $0$, by the recursion theorem there is exactly one function $x_n : \mathbb{N} \to \mathbb{Z}$ with $x_n(1) = n$ and $x_n(j + 1) = x_n(j) \cdot (n - j)$ for every natural number $j$. For integers $n, k \ge 0$ define the integer $P(n, k)$ by
$$
\begin{gathered}
P(n, 0) = 1, \\
P(n, k) = x_n(k) \quad (k \ge 1),
\end{gathered}
$$
and call it the **number of $k$-permutations of $n$**. By (1) of the recursion theorem there is a function sending $(n, k)$ to $P(n, k)$. A sequence of length $k$ of elements of a set $B$ that is injective, that is, an injection $\{1, \dots, k\} \to B$, is called a **$k$-permutation** of $B$. For sets $A$ and $B$, the set $\{f \in B^A : f \text{ is injective}\}$ of all injections from $A$ to $B$ is written $\operatorname{Inj}(A, B)$. This symbol is a name used only in this entry.

The following hold. Below, $n$ and $k$ are integers at least $0$.

1. (Recurrence) $P(n, 0) = 1$, $P(n, 1) = n$, and $P(n, k + 1) = P(n, k) \cdot (n - k)$ for every $k \ge 0$. Conversely, if $q$ is a function from the set of integers at least $0$ to $\mathbb{Z}$ with $q(0) = 1$ and $q(k + 1) = q(k) \cdot (n - k)$ for every $k \ge 0$, then $q(k) = P(n, k)$ for every $k \ge 0$.
2. (Product form) If $k \ge 1$, then $P(n, k)$ is the product $n(n - 1) \cdots (n - k + 1)$ of the sequence of integers of length $k$ whose $i$-th term is $n - i + 1$.
3. (Size) If $k \le n$, then $P(n, k)$ is a natural number. If $k > n$, then $P(n, k) = 0$.
4. (Removing the first factor) $P(n + 1, k + 1) = (n + 1) \cdot P(n, k)$.
5. (Relation to factorials)
   - (i) If $n \ge 1$, then $P(n, n) = n!$, and $P(0, 0) = 1$. Hence for every $n \ge 0$, $P(n, n)$ equals the real number $n!$ of the entry on factorials from zero (integers are real numbers by (K7) of the entry on real-number arithmetic).
   - (ii) If $k \le n$, then $P(n, k) \cdot P(n - k, n - k) = P(n, n)$.
   - (iii) If $k \le n$, then with the real factorials of the entry on factorials from zero, $P(n, k) \cdot (n - k)! = n!$ and $P(n, k) = n! \, \bigl((n - k)!\bigr)^{-1}$. If $k < n$, the two factorials in the first equality are the integer factorials of the entry on factorials.
6. (Injections and adding one element) Let $A$ and $B$ be sets, $x \notin A$ and $f \in B^{A \cup \{x\}}$. Then $f$ is injective exactly when $f|_A$ is injective and $f(x) \notin f(A)$. Consequently the restriction of $\Phi$ of (2) of the entry on the number of functions to $\operatorname{Inj}(A \cup \{x\}, B)$ is a bijection onto
   $$
   \begin{aligned}
   &\{(g, b) \in \operatorname{Inj}(A, B) \times B : \\
   &\qquad b \notin g(A)\}.
   \end{aligned}
   $$
7. (Number of injections) If $A$ has $k$ elements and $B$ has $n$ elements, then $\operatorname{Inj}(A, B)$ is a finite set and $|\operatorname{Inj}(A, B)| = P(n, k)$. In particular, a set $B$ with $n$ elements has $P(n, k)$ $k$-permutations, and if $k > n$ there is no injection from $A$ to $B$.
8. (Number of bijections) If $A$ and $B$ both have $n$ elements, then every injection from $A$ to $B$ is a bijection, and there are $P(n, n)$ bijections from $A$ to $B$. In particular, if $X$ is a set with $n$ elements, then the symmetric group $S_X$ has $P(n, n)$ elements, the same number as in (3) and (4) of the entry on the order of the symmetric group.

In the proof we use (Z1), (Z3) from the entry on prime numbers, the accepted laws of integer arithmetic and (Z6), (Z7), (L3) from the entry on the well-ordering principle, and the accepted fact that sums, differences and products of integers are integers.
:::

## 직관

서로 다른 색의 공 $n$개 가운데 $k$개를 골라 한 줄로 늘어놓는다고 생각해 봅시다. 첫 자리에 놓을 공은 $n$가지, 둘째 자리는 이미 쓴 하나를 빼고 $n - 1$가지, …, $k$번째 자리는 $n - k + 1$가지입니다. 그래서 늘어놓는 방법은 $n(n - 1) \cdots (n - k + 1)$가지이고, 이것이 순열의 수입니다. 늘어놓은 줄은 자리 번호 $\{1, \dots, k\}$에서 공의 집합으로 가는 단사입니다. 같은 공을 두 자리에 놓을 수 없다는 것이 단사의 조건입니다.

$k$가 $n$보다 크면 어느 자리에선가 남은 공이 없어 가짓수가 $0$이 됩니다. 정의의 점화식 $P(n, k + 1) = P(n, k) \cdot (n - k)$에서는 $k = n$일 때 곱하는 수 $n - n$이 $0$이 되어 그 뒤가 모두 $0$입니다. 순열의 수를 $n!/(n - k)!$로 정의하면 $k > n$에서 $(n - k)!$이 뜻을 갖지 않고 $0!$도 따로 정해야 하지만, 재귀로 정의하면 $0!$이 필요 없고 $P(n, 0) = 1$(아무것도 늘어놓지 않는 방법 하나)이 정의에 들어 있습니다.

## 증명

:::idea
(1)–(5)는 정의의 점화식에 대한 귀납법이다. (7)은 정의역의 원소를 하나씩 더하는 귀납법이다. 새 원소의 값은 이미 쓴 $k$개의 값을 피해야 하므로 $n - k$가지이고, (6)과 [[double-counting|두 가지로 세기]]의 곱의 원리가 $P(n, k) \cdot (n - k) = P(n, k + 1)$을 준다.
:::

:::hint
(4)는 $n$을 고정하지 말고 $k$에 대한 귀납법으로 보이세요. $P(n + 1, k + 2) = P(n + 1, k + 1) \cdot (n - k)$입니다.
:::

:::hint
(7)의 귀납 단계에서 $g \in \operatorname{Inj}(A', B)$마다 새 원소에 줄 수 있는 값의 집합은 $B - g(A')$이고, [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $g(A')$는 원소를 $|A'|$개 갖습니다.
:::

:::proof
**정의가 뜻을 갖는 것.** $n \ge 0$을 고정하면 $j \in \mathbb{N}$, $t \in \mathbb{Z}$에 $t \cdot (n - j)$를 대응시키는 것은 ([[even-and-odd]]에서 받아들인 사실에 의해 값이 정수이므로) 재귀 정리의 (1)에 의해 함수 $\mathbb{N} \times \mathbb{Z} \to \mathbb{Z}$이고, 재귀 정리가 $x_n$을 준다.

**(1)의 증명.** $P(n, 0) = 1$은 정의이고 $P(n, 1) = x_n(1) = n$이다. $k = 0$이면 $P(n, 1) = n = 1 \cdot (n - 0) = P(n, 0) \cdot (n - 0)$이다. $k \ge 1$이면 $k$는 자연수이고 $P(n, k + 1) = x_n(k + 1) = x_n(k) \cdot (n - k) = P(n, k) \cdot (n - k)$이다. 거꾸로 $q$가 그 조건을 만족하면, $k$에 대한 귀납법(시작점 $0$)으로 $q(0) = 1 = P(n, 0)$이고 $q(k) = P(n, k)$이면 $q(k + 1) = q(k) \cdot (n - k) = P(n, k) \cdot (n - k) = P(n, k + 1)$이다.

**(2)의 증명.** $k \ge 1$에 대한 귀납법이다. $k = 1$이면 길이 $1$인 열의 곱은 그 항 $n - 1 + 1 = n$이고([[finite-product|유한 곱]]의 정의) $P(n, 1) = n$이다. $k$에서 성립하면, $i$번째 항이 $n - i + 1$인 길이 $k + 1$인 열의 처음 $k$개는 길이 $k$인 같은 꼴의 열이고 $(k+1)$번째 항은 $n - k$이므로, 유한 곱의 정의와 귀납 가정과 (1)에 의해 그 곱은 $P(n, k) \cdot (n - k) = P(n, k + 1)$이다.

**(3)의 증명.** 먼저 $k \le n$이면 $P(n, k) \ge 1$임을 $k$에 대한 귀납법으로 보인다. $P(n, 0) = 1$이다. $k + 1 \le n$이면 [[well-ordering-principle]]의 (Z6)과 (L3)에 의해 $k \le n$이므로 귀납 가정 $P(n, k) \ge 1$을 쓸 수 있고, (Z7)에 의해 $n - k \ge 1 > 0$이다. [[prime-number]]의 (Z3)에 의해 $P(n, k) \cdot (n - k) \ge 1 \cdot (n - k) = n - k \ge 1$이고, (1)에 의해 이것이 $P(n, k + 1)$이다. 따라서 $k \le n$이면 $P(n, k)$는 양의 정수, 곧 자연수이다.

다음으로 $k \ge n + 1$이면 $P(n, k) = 0$임을 시작점이 $n + 1$인 귀납법으로 보인다. (1)에 의해 $P(n, n + 1) = P(n, n) \cdot (n - n) = 0$이다. $P(n, k) = 0$이면 $P(n, k + 1) = 0 \cdot (n - k) = 0$이다. $k > n$이면 (Z1)에 의해 $k \ge n + 1$이므로 $P(n, k) = 0$이다.

**(4)의 증명.** $n$을 고정하고 $k$에 대한 귀납법을 쓴다. $k = 0$이면 (1)에 의해 $P(n + 1, 1) = n + 1 = (n + 1) \cdot 1 = (n + 1) \cdot P(n, 0)$이다. $P(n + 1, k + 1) = (n + 1) \cdot P(n, k)$이면 (1)을 두 번 쓰고 $(n + 1) - (k + 1) = n - k$를 써서
$$
\begin{aligned}
&P(n + 1, k + 2) \\
&\quad = P(n + 1, k + 1) \cdot (n - k) \\
&\quad = (n + 1) \cdot P(n, k) \cdot (n - k) \\
&\quad = (n + 1) \cdot P(n, k + 1)
\end{aligned}
$$
이다.

**(5)의 증명.** (i) $n \ge 1$에 대한 귀납법이다. (1)에 의해 $P(1, 1) = 1$이고 [[factorial|계승]]의 (1)에 의해 $1! = 1$이다. $P(n, n) = n!$이면 (4)를 $k = n$으로 써서 $P(n + 1, n + 1) = (n + 1) \cdot P(n, n) = (n + 1) \cdot n! = (n + 1)!$이다(계승의 (1)). $P(0, 0) = 1$은 정의이다. [[factorial-from-zero|0부터의 계승]]의 정의에 의해 실수 계승은 $n \ge 1$에서 정수론 입문의 $n!$이고 $0! = 1$이므로, 모든 $n \ge 0$에서 $P(n, n)$과 같다.

(ii) $n$을 고정하고 $0 \le k \le n$에서 $k$에 대한 귀납법을 쓴다. $k = 0$이면 $P(n, 0) \cdot P(n, n) = P(n, n)$이다. $k + 1 \le n$이고 $k$에서 성립한다고 하자. $m = n - k - 1$로 두면 (Z7)에 의해 $m \ge 0$이고 $m + 1 = n - k$이다. (1)과 (4)(를 $m$과 $m$에 쓴 것)에 의해
$$
\begin{aligned}
&P(n, k + 1) \cdot P(m, m) \\
&\quad = P(n, k) \cdot (m + 1) \cdot P(m, m) \\
&\quad = P(n, k) \cdot P(m + 1, m + 1) \\
&\quad = P(n, k) \cdot P(n - k, n - k)
\end{aligned}
$$
이고, 귀납 가정에 의해 이것은 $P(n, n)$이다.

(iii) (ii)와 (i)에 의해 $P(n, k) \cdot (n - k)! = n!$이다($n - k \ge 0$). [[factorial-from-zero|0부터의 계승]]의 (3)에 의해 $(n - k)! \ne 0$이므로 [[real-number-arithmetic]]의 (K6)과 (K8)의 역수 $\bigl((n - k)!\bigr)^{-1}$이 있고, 양변에 곱하면 $P(n, k) = n! \, \bigl((n - k)!\bigr)^{-1}$이다. $k < n$이면 $n - k \ge 1$(Z1)이고 $n \ge 1$이므로 두 계승은 [[factorial]]의 것이다.

**(6)의 증명.** $f|_A$는 $A$에서 $B$로의 함수이고 모든 $y \in A$에서 $f|_A(y) = f(y)$이므로 $f(A) = f|_A(A)$이다.

$f$가 단사라 하자. [[adding-or-removing-an-element]]에 의해 단사의 제한은 단사이므로 $f|_A$는 단사이다. $f(x) \in f(A)$라면 $f(x) = f(y)$인 $y \in A$가 있고, $f$가 단사이므로 $x = y \in A$가 되어 $x \notin A$에 어긋난다. 따라서 $f(x) \notin f(A)$이다.

거꾸로 $f|_A$가 단사이고 $f(x) \notin f(A)$라 하자. $u, v \in A \cup \{x\}$이고 $f(u) = f(v)$라 하자. $u, v \in A$이면 $f|_A$가 단사이므로 $u = v$이다. $u = x$이고 $v \in A$이면 $f(x) = f(v) \in f(A)$가 되어 가정에 어긋나고, $u \in A$이고 $v = x$일 때도 마찬가지로 $f(x) = f(u) \in f(A)$가 되어 어긋난다. $u = v = x$이면 $u = v$이다. 따라서 $f$는 단사이다.

이제 $R = \{(g, b) \in \operatorname{Inj}(A, B) \times B : b \notin g(A)\}$라 하자. $f \in \operatorname{Inj}(A \cup \{x\}, B)$이면 앞 문단에 의해 $\Phi(f) = (f|_A, f(x)) \in R$이다. $\Phi$는 단사이므로([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (2)) 그 제한도 단사이다. $(g, b) \in R$이면 같은 (2)에 의해 $h = g \cup \{(x, b)\} \in B^{A \cup \{x\}}$이고 $\Phi(h) = (g, b)$, 곧 $h|_A = g$이고 $h(x) = b$이다. 그러면 $h|_A = g$는 단사이고 $h(x) = b \notin g(A) = h(A)$이므로 앞 문단에 의해 $h$는 단사이다. 따라서 $h \in \operatorname{Inj}(A \cup \{x\}, B)$이고, 제한한 $\Phi$는 $R$로의 전사이다.

**(7)의 증명.** $B$를 원소가 $n$개인 집합으로 고정하고, 정수 $k \ge 0$에 대하여 $T(k)$를 "원소를 $k$개 갖는 모든 집합 $A$에 대하여 $\operatorname{Inj}(A, B)$는 원소를 $P(n, k)$개 갖는다"로 두고 시작점이 $0$인 [[mathematical-induction]]으로 보인다.

*기초 단계.* $A$가 원소를 $0$개 가지면 [[finite-set]]의 (F2)에 의해 $A = \emptyset$이고, 함수의 개수 항목의 (1)에 의해 $B^{\emptyset} = \{\emptyset\}$이다. 단사의 조건은 "$\emptyset$의 모든 원소 $u$, $v$에 대하여"로 시작하므로 $\emptyset$은 단사이다. 따라서 $\operatorname{Inj}(\emptyset, B) = \{\emptyset\}$은 원소를 $1 = P(n, 0)$개 갖는다.

*귀납 단계.* $T(k)$가 참이라 하자. $A$가 원소를 $k + 1$개 가지면 전단사 $g_0 : \{1, \dots, k+1\} \to A$를 잡아 $a = g_0(k+1) \in A$로 두고, $A' = A - \{a\}$로 두면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $A'$은 원소를 $k$개 갖는다. $a \notin A'$이고 $A' \cup \{a\} = A$이다. 귀납 가정에 의해 $\operatorname{Inj}(A', B)$는 원소를 $P(n, k)$개 갖는다. (6)에 의해 $\operatorname{Inj}(A, B)$는 $R = \{(g, b) \in \operatorname{Inj}(A', B) \times B : b \notin g(A')\}$와 전단사로 짝지어진다.

$\operatorname{Inj}(A', B) = \emptyset$이면 $R = \emptyset$이므로 $\operatorname{Inj}(A, B)$는 원소를 $0$개 갖고, 이때 $P(n, k) = |\operatorname{Inj}(A', B)| = 0$이므로 (1)에 의해 $P(n, k + 1) = 0 \cdot (n - k) = 0$이다.

$\operatorname{Inj}(A', B) \ne \emptyset$이라 하자. $g \in \operatorname{Inj}(A', B)$이면 [[double-counting|두 가지로 세기]]의 기호로 $R_g = \{b \in B : (g, b) \in R\} = B - g(A')$이다. [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $g$가 $A'$ 위에서 단사이므로 $g(A')$는 원소를 $k$개 갖고, $g(A') \subseteq B$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $B - g(A')$는 원소를 $n - k$개 갖는다. 개수이므로 $n - k \ge 0$이다. $\operatorname{Inj}(A', B)$는 유한집합이고 모든 $R_g$가 원소를 $n - k$개 가지므로, 두 가지로 세기의 (4)에 의해 $R$은 유한집합이고 $|R| = P(n, k) \cdot (n - k) = P(n, k + 1)$이다((1)). (6)의 전단사와 [[finite-set]]의 (F3), (F4)에 의해 $\operatorname{Inj}(A, B)$도 원소를 $P(n, k + 1)$개 갖는다. 따라서 $T(k + 1)$이 참이다.

귀납법의 원리에 의해 모든 $k \ge 0$에서 $T(k)$가 참이다. 둘째 문장은 $A = \{1, \dots, k\}$로 둔 경우이고((F2)), 셋째 문장은 (3)에 의해 $P(n, k) = 0$이어서 $\operatorname{Inj}(A, B)$가 원소를 $0$개 가지므로 (F2)에 의해 공집합이라는 것이다.

**(8)의 증명.** $f : A \to B$가 단사이면 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $f(A)$는 원소를 $n$개 갖는다. $f(A) \subseteq B$이고 $B$가 원소를 $n$개 가지므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $f(A) = B$이고, $f$는 전사이므로 전단사이다. 전단사는 단사이므로 $A$에서 $B$로의 전단사 전체의 집합은 $\operatorname{Inj}(A, B)$이고, (7)에 의해 원소를 $P(n, n)$개 갖는다.

[[symmetric-group|대칭군]]의 정의에 의해 $S_X$는 $X$에서 $X$로의 함수 가운데 전단사인 것 전체이므로 $X$에서 $X$로의 전단사 전체의 집합이고, 앞 문단에 의해 원소를 $P(n, n)$개 갖는다. (5)의 (i)에 의해 이 수는 $n \ge 1$이면 $n!$이고 $n = 0$이면 $1$이며, [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)과 (4)가 주는 수와 같다. $\blacksquare$
:::

## 예시와 반례

:::example[n = 5 일 때의 순열의 수]
(1)의 점화식을 $n = 5$에 쓰면
$$
\begin{aligned}
&P(5, 0) = 1, \quad P(5, 1) = 5, \\
&P(5, 2) = 5 \cdot 4 = 20, \\
&P(5, 3) = 20 \cdot 3 = 60, \\
&P(5, 4) = 60 \cdot 2 = 120, \\
&P(5, 5) = 120 \cdot 1 = 120, \\
&P(5, 6) = 120 \cdot 0 = 0
\end{aligned}
$$
입니다. $P(5, 5) = 120 = 5!$은 (5)의 (i)이고, $P(5, 4)$와 $P(5, 5)$가 같은 것은 곱하는 수가 $5 - 4 = 1$이기 때문입니다. $k = 6$부터는 (3)이 말하는 대로 모두 $0$입니다. (5)의 (ii)도 맞습니다. 예를 들어 $P(5, 3) \cdot P(2, 2) = 60 \cdot 2 = 120 = P(5, 5)$입니다.
:::

:::example[두 원소 집합에서 세 원소 집합으로의 단사]
$A = \{1, 2\}$에서 $B = \{p, q, r\}$로의 단사는 (7)에 의해 $P(3, 2) = 3 \cdot 2 = 6$개입니다. 함수를 순서쌍 $(f(1), f(2))$로 적으면
$$
\begin{aligned}
&(p, q), (p, r), (q, p), \\
&(q, r), (r, p), (r, q)
\end{aligned}
$$
이고, $A$에서 $B$로의 함수 $9$개([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)) 가운데 $(p, p)$, $(q, q)$, $(r, r)$의 셋이 빠진 것입니다. $f(1)$마다 $f(2)$에 쓸 수 있는 값이 $B - \{f(1)\}$의 $2$개씩이라는 것이 (7)의 증명의 귀납 단계입니다.
:::

:::counterexample[원소가 넷인 집합에서 셋인 집합으로]
$A$가 원소를 $4$개, $B$가 원소를 $3$개 가지면 $P(3, 4) = P(3, 3) \cdot (3 - 3) = 0$이므로 (7)에 의해 $A$에서 $B$로의 단사는 없습니다. 이것은 [[pigeonhole-principle|비둘기집 원리]]의 (2)와 같은 결론입니다. 이 경우에 순열의 수를 $n!/(n - k)!$로 읽으려 하면 $n - k = -1$의 계승이 필요한데, [[factorial-from-zero|0부터의 계승]]은 음의 정수의 계승을 정의하지 않습니다. (5)의 (iii)이 $k \le n$을 가정하는 까닭이 이것이고, (1)의 재귀 정의는 이 경우에도 $0$을 줍니다.
:::

## 확인 질문

:::check[$P(6, 3)$과 $P(3, 3)$의 곱은 무엇인가?]
(1)에 의해 $P(6, 3) = 6 \cdot 5 \cdot 4 = 120$이고 $P(3, 3) = 3 \cdot 2 \cdot 1 = 6$이므로 곱은 $720$입니다. (5)의 (ii)에 의해 이것은 $P(6, 6)$이고, (5)의 (i)에 의해 $6! = 720$입니다.
:::

:::check[공집합에서 공집합으로의 전단사는 몇 개인가?]
(8)을 $n = 0$으로 쓰면 $P(0, 0) = 1$개입니다. 그 하나는 빈 함수 $\emptyset$입니다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (1)에 의해 $\emptyset$에서 $\emptyset$으로의 함수는 $\emptyset$ 하나뿐이고, 단사와 전사의 조건은 모두 "$\emptyset$의 모든 원소에 대하여"로 시작하므로 이 함수는 전단사입니다.
:::
