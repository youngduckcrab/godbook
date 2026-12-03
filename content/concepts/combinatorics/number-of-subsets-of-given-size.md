---
title: 원소의 개수가 정해진 부분집합의 개수
title_en: Number of Subsets of a Given Size
aliases: [조합의 수, k-부분집합의 개수, 부분집합의 개수와 이항계수, 행의 합, number of k-element subsets, n choose k, row sum of Pascal's triangle]
kind: theorem
field: combinatorics
msc: ["05A10"]
level: undergrad
summary: 원소가 n 개인 유한집합의 부분집합 가운데 원소가 k 개인 것은 정확히 이항계수 C(n, k) 개이다. 따라서 1 이 k 개인 길이 n 의 0·1 열도 C(n, k) 개이고, C(n, 0) 부터 C(n, n) 까지의 합은 2ⁿ 이다. 정수 구간 위의 합이 환의 유한 합과 같은 수라는 것도 함께 보인다.
requires: [set, subset, empty-set-is-subset, set-operations, power-set, function, image-and-preimage, injective-surjective-bijective, mathematical-induction, recursion-theorem, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, number-groups, group-homomorphism, finite-sum-of-vectors, finite-sums-in-a-ring, binomial-coefficient, prime-power-divisors, sum-over-a-finite-set, counting-by-fibres, number-of-functions]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.1 Pascal's Arithmetical Triangle, 문단 source/sec_counting-pascal.ptx:269–270, 285, Definition 3.1.4, 546–593, 문단 617–623, Example 3.1.6, 700–732, Remark 3.1.7, 734–740, 묶음 글 'Counting Subsets', 784–790; 3.6 Combinatorial Proofs, Example 3.6.4, source/sec_counting-proofs.ptx:292–329, Example 3.6.6, 368–426, 문단 428–459; 3.1 Practice Problems 2번, source/practice/counting-pascal.ptx:118–162, 8번, 288–315; 3.1 Reading Questions 3번, source/sec_counting-pascal.ptx:1038–1046"
    checked: original
    note: "출처는 파스칼 삼각형을 '모든 수가 위의 두 수의 합'인 삼각형으로 정의하고(269–270), 그 n 행 k 열의 수를 \\binom{n}{k} 로 쓴다(285). 길이 n 이고 무게(1 의 개수)가 k 인 비트열의 집합을 B^n_k 로 정의하고(Definition 3.1.4), |B^5_3| = |B^4_3| + |B^4_2| 를 마지막 비트로 나누어 보인 뒤(617–618) 격자 경로와의 대응과 같은 덧셈 규칙을 '파스칼 삼각형이 비트열의 개수를 준다고 믿을 두 가지 이유'라고 적는다(623). 묶음 글 'Counting Subsets'(784–790)는 원소 n 개인 집합의 원소 k 개인 부분집합의 개수가 \\binom{n}{k} 라고 적고, Remark 3.1.7 은 무게 3 인 비트열과 원소 3 개인 부분집합 사이의 전단사를 말한다. 이 항목은 이항계수를 파스칼 규칙으로 정한 binomial-coefficient 의 수로 두고, 출처가 '믿을 이유'로 든 덧셈 규칙을 원소 a 를 포함하는 부분집합과 포함하지 않는 부분집합으로 나누는 귀납 증명 (1)로 바꾸었다. 이렇게 나누는 것은 Example 3.6.4 의 둘째 풀이(토핑에 안초비를 넣느냐 마느냐)와 같은 발상이다. (2)는 Example 3.1.6 과 Remark 3.1.7 의 부분집합과 비트열의 대응을 number-of-functions 의 (5)의 전단사로 쓴 것이다. (3)은 Example 3.6.6 이 피자를 토핑의 개수로 묶어 세는 증명과 같은 발상이고, 출처는 같은 등식을 이항정리에 x = y = 1 을 넣어서도 얻는다(428–459). 예시 '원소가 네 개인 집합의 원소 둘인 부분집합'이 원소 s 를 포함하는 것과 포함하지 않는 것으로 나누는 것은 Practice Problems 8번({1, …, 8} 의 원소 6 개인 부분집합 가운데 1 을 포함하는 것과 포함하지 않는 것)과 Reading Questions 3번과 같은 발상이고, 예시 '1 이 두 개인 길이 4 의 0·1 열'은 Definition 3.1.4 뒤의 B^3_2 의 나열과 같은 종류의 대상이며, 예시 '행의 합을 n = 4 에서'의 수 1 + 4 + 6 + 4 + 1 은 Practice Problems 2번이 계산하는 넷째 행의 합과 같다. 확인 질문 '$\\{1, 2, 3, 4, 5\\}$의 부분집합 가운데 원소가 $3$개이고 $5$를 포함하지 않는 것은 몇 개인가?'는 Practice Problems 8번과 같은 발상이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.2 Combinations and permutations, Definition 1.2.5, Example 1.2.6, Theorem 1.2.7, p.14; 1.3 Binomial coefficients, 식 (1.3.1) 앞의 문단, p.18"
    checked: original
    note: "출처는 거꾸로 C(n, k) 를 원소 n 개인 집합의 원소 k 개인 부분집합의 개수로 정의하고 그것이 P(n, k)/k! 와 같다고 적으며(Definition 1.2.5), Theorem 1.2.7 에서 파스칼 규칙을 a_n 을 포함하는 부분집합과 포함하지 않는 부분집합으로 나누어 증명하고 k = 0, k = n 의 경계를 따로 적는다. 이 항목의 (1)의 귀납 단계는 같은 나눔을 쓰되 방향이 반대이다(파스칼 규칙으로 정한 수가 개수와 같음을 보인다). Example 1.2.6 은 n = 0, 1, 2, 3 의 부분집합을 나열해 표를 만든다. p.18 은 행의 합 2ⁿ 을 이항정리에 x = y = 1 을 넣어 얻고, 부분집합을 크기로 묶어 더한 것이라는 설명과 원소마다 넣거나 빼는 곱의 원리로 직접 센 2ⁿ 을 함께 적는다. 이것은 (3)의 증명과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(n = 0, T = ∅ 경계 진술, 고정 번호). 자기 검토에서 메모의 부정·최초 주장 6곳, 근거 없는 작은 사실 4개, 다른 항목의 증명을 인용하던 문장 1개를 고쳤다."
added: 2026-12-02
---

:::statement
집합, 부분집합, 합집합과 차집합, 멱집합 $\mathscr{P}(X)$, 함수, 역상 $g^{-1}(Y)$, 전단사는 [[set]], [[subset]], [[set-operations|집합 연산]], [[power-set|멱집합]], [[function]], [[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 이항계수 $C(n, k)$와 파스칼 규칙은 [[binomial-coefficient|이항계수]]의 것이고, 이 항목은 이항계수를 새로 정의하지 않는다. 함수 전체의 집합 $B^A$와 함수 $c_S$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $a^k$($a^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 합의 기호 $\sum_{k=r}^{s}$는 덧셈군 $(\mathbb{Z}, +)$나 $(\mathbb{R}, +)$([[number-groups|수로 이루어진 군]]의 (1), (2))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이고, 어느 군에서의 합인지 밝혀 쓴다. [[real-number-arithmetic]]의 (K7)에 의해 정수는 실수이므로 원소의 개수를 실수로도 본다.

**원소가 $k$개인 부분집합.** $A$가 유한집합이고 $k$가 정수일 때 $A$의 부분집합 가운데 원소를 $k$개 갖는 것 전체의 집합을
$$
\mathscr{P}_k(A) = \{S \in \mathscr{P}(A) : |S| = k\}
$$
로 쓴다. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $A$의 부분집합은 모두 유한집합이므로 $|S|$가 정해진다. 원소의 개수는 $0$ 이상이므로 $k < 0$이면 $\mathscr{P}_k(A) = \emptyset$이다.

**정수 구간.** $r$, $s$가 $r - 1 \le s$인 정수이면 $\{i \in \mathbb{Z} : r \le i \le s\}$를 $\{r, \dots, s\}$로 쓴다. $r = 1$이면 이것은 [[finite-set]]의 $\{1, \dots, s\}$이고, $s = r - 1$이면 공집합이다.

다음이 성립한다. (1)–(3)에서 $n$은 $0$ 이상인 정수이고 $k$는 정수이다.

1. (부분집합의 개수) $A$가 원소를 $n$개 갖는 집합이면 $\mathscr{P}_k(A)$는 유한집합이고 $|\mathscr{P}_k(A)| = C(n, k)$이다. 특히 $k < 0$이거나 $k > n$이면 $\mathscr{P}_k(A) = \emptyset$이다.
2. ($1$이 $k$개인 $0$·$1$ 열) $A$가 원소를 $n$개 갖는 집합이면, $g \in \{0, 1\}^A$ 가운데 $|g^{-1}(\{1\})| = k$인 것은 정확히 $C(n, k)$개이다. 특히 길이 $n$인 $0$·$1$ 열 $g : \{1, \dots, n\} \to \{0, 1\}$ 가운데
   $$
   \bigl|\{i \in \{1, \dots, n\} : g(i) = 1\}\bigr| = k
   $$
   인 것은 $C(n, k)$개이다.
3. (행의 합) $A$가 원소를 $n$개 갖는 집합이면
   $$
   |\mathscr{P}(A)| = \sum_{k \in \{0, \dots, n\}} |\mathscr{P}_k(A)|
   $$
   이고, $(\mathbb{Z}, +)$에서
   $$
   \sum_{k=0}^{n} C(n, k) = 2^n
   $$
   이다.
4. (정수 구간 위의 합과 환의 합) $r$, $s$가 $r - 1 \le s$인 정수이면 $\{r, \dots, s\}$는 원소를 $s - r + 1$개 갖는 유한집합이고, $\{r, \dots, s\}$ 위의 모든 실숫값 함수 $t$에 대하여
   $$
   \sum_{x \in \{r, \dots, s\}} t(x) = \sum_{k=r}^{s} t(k)
   $$
   이다. 오른쪽은 $(\mathbb{R}, +)$에서의 합이다. $t$의 값이 모두 정수이면 오른쪽은 같은 항으로 $(\mathbb{Z}, +)$에서 만든 합과 같은 수이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5), (Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, union and difference, the power set $\mathscr{P}(X)$, functions, the preimage $g^{-1}(Y)$ and bijections are as in the items on sets, subsets, set operations, power sets, functions, images and preimages, and injections, surjections and bijections. Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the item on finite sets, and the number of elements $|A|$ is as in the item on the uniqueness of the number of elements. The binomial coefficient $C(n, k)$ and Pascal's rule are those of the item on binomial coefficients; this item does not define binomial coefficients anew. The set of functions $B^A$ and the function $c_S$ are those of the item on the number of functions, and the integer power $a^k$ for an integer $k \ge 0$ (with $a^0 = 1$) is that of the item on prime power divisors. The sum $\sum_{x \in A}$ over a finite set is that of the item on sums over a finite set. The summation symbol $\sum_{k=r}^{s}$ is the finite sum in a ring taken in the additive group $(\mathbb{Z}, +)$ or $(\mathbb{R}, +)$ (items (1), (2) of the item on number groups), and we always say in which group it is taken. By (K7), integers are real numbers, so numbers of elements are also regarded as real numbers.

**Subsets with $k$ elements.** If $A$ is a finite set and $k$ is an integer, the set of all subsets of $A$ having $k$ elements is written
$$
\mathscr{P}_k(A) = \{S \in \mathscr{P}(A) : |S| = k\}.
$$
By (1) of the item on subsets of finite sets every subset of $A$ is finite, so $|S|$ is defined. Since numbers of elements are at least $0$, $\mathscr{P}_k(A) = \emptyset$ if $k < 0$.

**Integer intervals.** If $r$, $s$ are integers with $r - 1 \le s$, we write $\{r, \dots, s\}$ for $\{i \in \mathbb{Z} : r \le i \le s\}$. For $r = 1$ this is the set $\{1, \dots, s\}$ of the item on finite sets, and for $s = r - 1$ it is empty.

The following hold. In (1)–(3), $n$ is an integer with $n \ge 0$ and $k$ is an integer.

1. (Number of subsets) If $A$ is a set with $n$ elements, then $\mathscr{P}_k(A)$ is finite and $|\mathscr{P}_k(A)| = C(n, k)$. In particular, $\mathscr{P}_k(A) = \emptyset$ if $k < 0$ or $k > n$.
2. ($0$–$1$ sequences with $k$ ones) If $A$ is a set with $n$ elements, then exactly $C(n, k)$ elements $g \in \{0, 1\}^A$ satisfy $|g^{-1}(\{1\})| = k$. In particular, exactly $C(n, k)$ of the $0$–$1$ sequences $g : \{1, \dots, n\} \to \{0, 1\}$ of length $n$ satisfy
   $$
   \bigl|\{i \in \{1, \dots, n\} : g(i) = 1\}\bigr| = k.
   $$
3. (Row sums) If $A$ is a set with $n$ elements, then
   $$
   |\mathscr{P}(A)| = \sum_{k \in \{0, \dots, n\}} |\mathscr{P}_k(A)|,
   $$
   and in $(\mathbb{Z}, +)$
   $$
   \sum_{k=0}^{n} C(n, k) = 2^n.
   $$
4. (Sums over integer intervals and sums in a ring) If $r$, $s$ are integers with $r - 1 \le s$, then $\{r, \dots, s\}$ is a finite set with $s - r + 1$ elements, and for every real-valued function $t$ on $\{r, \dots, s\}$
   $$
   \sum_{x \in \{r, \dots, s\}} t(x) = \sum_{k=r}^{s} t(k),
   $$
   where the right-hand side is the sum in $(\mathbb{R}, +)$. If all values of $t$ are integers, the right-hand side is the same number as the sum of the same terms formed in $(\mathbb{Z}, +)$.

In the proofs, for computations and inequalities with integers we use (Z1) and the arithmetic laws accepted in the statement of the well-ordering principle together with (Z5) and (Z7), and the accepted fact that sums and differences of integers are integers.
:::

## 직관

반에서 학생 $k$명을 대표로 뽑는 방법의 수를 생각해 봅시다. 학생 한 명 $a$를 정해 두면 뽑는 방법은 "$a$가 뽑히는 것"과 "$a$가 뽑히지 않는 것"으로 나뉩니다. $a$가 뽑히지 않으면 나머지 학생 가운데서 $k$명을 뽑은 것이고, $a$가 뽑히면 나머지 학생 가운데서 $k - 1$명을 더 뽑은 것입니다. 학생 전체가 집합 $A$, 대표단이 $\mathscr{P}_k(A)$의 원소, 이 나눔이 증명의 두 집합 $X$와 $Y$에 해당합니다. 그래서 개수는 "학생이 한 명 적은 반"의 두 개수의 합이 되는데, 이것이 바로 [[binomial-coefficient|이항계수]]를 정하는 파스칼 규칙의 모양입니다.

이항계수는 셈과 상관없이 파스칼 규칙으로 정한 수이므로, 그 수가 부분집합의 개수와 같다는 것은 증명해야 할 일입니다. 두 수가 같은 출발점($n = 0$)에서 같은 규칙으로 자라므로, 학생 수 $n$에 대한 귀납법으로 같다는 것이 나옵니다.

(3)은 같은 집합 $\mathscr{P}(A)$를 두 가지로 세는 것입니다. 부분집합을 원소의 개수로 묶어 세면 왼쪽의 합이 나오고, 원소마다 넣거나 빼는 두 가지씩이라고 세면 $2^n$이 나옵니다. (4)는 이렇게 묶어 센 합(유한집합 위의 합)을 $\sum_{k=0}^{n}$ 꼴의 합으로 옮겨 적을 수 있게 하는 다리입니다.

## 증명

:::idea
$A$의 원소 $a$를 하나 잡으면 원소가 $k$개인 부분집합은 $a$를 포함하지 않는 것($A - \{a\}$의 원소 $k$개인 부분집합)과 $a$를 포함하는 것($a$를 빼면 $A - \{a\}$의 원소 $k - 1$개인 부분집합)으로 나뉜다. 두 개수의 합은 파스칼 규칙의 오른쪽이므로 원소의 개수에 대한 귀납법으로 (1)이 나온다. (2)는 부분집합과 $0$·$1$ 함수의 전단사를 제한하고, (3)은 부분집합을 원소의 개수로 나누어 센다.
:::

:::hint
$a \in S$이면 $S - \{a\}$에 $a$를 다시 넣으면 $S$로 돌아오고, $a \notin U$이면 $U \cup \{a\}$에서 $a$를 빼면 $U$로 돌아옵니다. 원소의 개수는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]가 알려 줍니다.
:::

:::hint
(4)는 $y$를 $y + r - 1$로 보내는 전단사 $\{1, \dots, s - r + 1\} \to \{r, \dots, s\}$로 합을 옮긴 뒤, $\{1, \dots, N\}$ 위의 합을 열의 합으로 바꾸고 첨자를 옮깁니다.
:::

:::proof
**(4)의 증명.** (1)–(3)이 (4)를 쓰므로 먼저 보인다. $N = s - r + 1$로 두면 $r - 1 \le s$와 (Z7)에 의해 $N \ge 0$이다. $\varphi(y) = y + r - 1$, $\psi(x) = x - r + 1$로 둔다. $1 \le y \le N$이면 (Z7)에 의해 양변에 $r - 1$을 더해 $r \le y + r - 1 \le s$이고, $r \le x \le s$이면 양변에서 $r - 1$을 빼 $1 \le x - r + 1 \le N$이다. 따라서 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $\varphi : \{1, \dots, N\} \to \{r, \dots, s\}$와 $\psi : \{r, \dots, s\} \to \{1, \dots, N\}$은 함수이다. 정수의 계산에 의해 $\psi(\varphi(y)) = y$, $\varphi(\psi(x)) = x$이므로, $\varphi(y) = \varphi(y')$이면 $y = \psi(\varphi(y)) = \psi(\varphi(y')) = y'$이어서 $\varphi$는 단사이고 $x = \varphi(\psi(x))$이어서 전사이다. [[finite-set]]의 (F2)에 의해 $\{1, \dots, N\}$은 원소를 $N$개 가지므로 (F4)에 의해 $\{r, \dots, s\}$는 원소를 $N$개 갖는다.

$t$가 $\{r, \dots, s\}$ 위의 실숫값 함수이면 $a(y) = t(\varphi(y)) = t(y + r - 1)$로 정한 함수 $a : \{1, \dots, N\} \to \mathbb{R}$은 실수의 열이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (3)과 (2)의 (ii)에 의해
$$
\begin{aligned}
\sum_{x \in \{r, \dots, s\}} t(x) &= \sum_{y \in \{1, \dots, N\}} a(y) \\
&= a_1 + \cdots + a_N
\end{aligned}
$$
이다. 오른쪽은 [[finite-sum-of-vectors|벡터의 유한 합]]의 실수의 열의 합이고, [[finite-sums-in-a-ring|환의 유한 합]]의 (10)에 의해 $(\mathbb{R}, +)$에서의 이 열의 합과 같으며, 그 항목의 (1)에 의해 이것은 $\sum_{j=1}^{N} a_j = \sum_{j=1}^{N} t(j + r - 1)$이다. 같은 항목의 (5)(첨자를 $1 - r$만큼 옮기기)에 의해
$$
\begin{aligned}
\sum_{k=r}^{s} t(k) &= \sum_{k=1}^{N} t\bigl(k - (1 - r)\bigr) \\
&= \sum_{k=1}^{N} t(k + r - 1)
\end{aligned}
$$
이므로 첫 등식이 성립한다.

$t$의 값이 모두 정수라 하자. 정수 $x$에 같은 실수 $x$를 대응시키는 함수 $w : \mathbb{Z} \to \mathbb{R}$은 (K7)에 의해 $w(x + x') = x + x' = w(x) + w(x')$(두 정수의 합은 정수로서 계산하든 실수로서 계산하든 같다)를 만족하므로 [[group-homomorphism|군 준동형]] $(\mathbb{Z}, +) \to (\mathbb{R}, +)$이다. [[finite-sums-in-a-ring|환의 유한 합]]의 (7)에 의해 $(\mathbb{Z}, +)$에서의 합 $\sum_{k=r}^{s} t(k)$의 $w$에서의 값, 곧 그 정수 자신은 $(\mathbb{R}, +)$에서의 합 $\sum_{k=r}^{s} w(t(k)) = \sum_{k=r}^{s} t(k)$와 같다.

**(1)의 증명.** $0$ 이상인 정수 $n$에 대하여 $T(n)$을 "원소를 $n$개 갖는 모든 집합 $A$와 모든 정수 $k$에 대하여 $\mathscr{P}_k(A)$는 원소를 $C(n, k)$개 갖는다"로 두고 시작점이 $0$인 [[mathematical-induction]]으로 보인다.

*기초 단계.* $A$가 원소를 $0$개 가지면 (F2)에 의해 $A = \emptyset$이다. $S \in \mathscr{P}(\emptyset)$이면 $S \subseteq \emptyset$이므로 $S$에는 원소가 없고, [[empty-set-is-subset|공집합은 모든 집합의 부분집합]]이므로 $\emptyset \subseteq S$이어서 $S = \emptyset$이다. 거꾸로 $\emptyset \subseteq \emptyset$이다. 따라서 $\mathscr{P}(\emptyset) = \{\emptyset\}$이고, (F2)에 의해 $|\emptyset| = 0$이다. 그러므로 $\mathscr{P}_0(\emptyset) = \{\emptyset\}$이고, $\{(1, \emptyset)\}$이 $\{1\}$에서 $\{\emptyset\}$으로의 전단사이며 (F1)에 의해 $\{1, \dots, 1\} = \{1\}$이므로 이 집합은 원소를 $1 = C(0, 0)$개 갖는다. $k \ne 0$이면 $\mathscr{P}(\emptyset)$의 유일한 원소 $\emptyset$이 $|\emptyset| = 0 \ne k$이므로 $\mathscr{P}_k(\emptyset) = \emptyset$이고, (F2)에 의해 원소를 $0 = C(0, k)$개 갖는다.

*귀납 단계.* $n \ge 0$에서 $T(n)$이 참이라 하자. $A$가 원소를 $n + 1$개 갖고 $k$가 정수라 하자. 전단사 $g : \{1, \dots, n+1\} \to A$를 잡으면 (F1)에 의해 $a = g(n+1)$은 $A$의 원소이고, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $A' = A - \{a\}$는 원소를 $n$개 갖는다. 
$$
\begin{aligned}
X &= \{S \in \mathscr{P}_k(A) : a \notin S\}, \\
Y &= \{S \in \mathscr{P}_k(A) : a \in S\}
\end{aligned}
$$
로 두면 $X \cap Y = \emptyset$이고 $X \cup Y = \mathscr{P}_k(A)$이다.

*$X = \mathscr{P}_k(A')$이다.* $S \subseteq A$이고 $a \notin S$이면 $S$의 원소는 $A$에 들고 $a$가 아니므로 $S \subseteq A'$이다. 거꾸로 $S \subseteq A'$이면 $S \subseteq A$이고 $a \notin S$이다. 두 집합 모두 원소의 개수가 $k$라는 같은 조건을 붙이므로 $X = \mathscr{P}_k(A')$이고, $T(n)$에 의해 $X$는 원소를 $C(n, k)$개 갖는다.

*$Y$는 원소를 $C(n, k - 1)$개 갖는다.* $S \in Y$라 하자. $a \in S$이므로 $S \ne \emptyset$이고, (F2)에 의해 $|S| = k \ne 0$이다. $k \ge 0$이므로 (Z5)에 의해 $k > 0$이고 (Z1)에 의해 $k - 1 \ge 0$이다. $S$는 원소를 $(k - 1) + 1$개 갖고 $a \in S$이므로 (b)에 의해 $S - \{a\}$는 원소를 $k - 1$개 갖는다. 또 $S - \{a\} \subseteq A'$이다. 따라서 $\alpha(S) = S - \{a\}$로 정한 함수 $\alpha : Y \to \mathscr{P}_{k-1}(A')$이 있다. 거꾸로 $U \in \mathscr{P}_{k-1}(A')$이면 $U \subseteq A' \subseteq A$이고 $a \in A$이므로 $U \cup \{a\} \subseteq A$이며, $a \notin A'$이므로 $a \notin U$이다. $U$는 원소를 $k - 1$개 가지므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $U \cup \{a\}$는 원소를 $k$개 갖고 $a$를 포함한다. 따라서 $\beta(U) = U \cup \{a\}$로 정한 함수 $\beta : \mathscr{P}_{k-1}(A') \to Y$가 있다. $a \notin U$이므로 $\alpha(\beta(U)) = (U \cup \{a\}) - \{a\} = U$이고, $a \in S$이므로 $\beta(\alpha(S)) = (S - \{a\}) \cup \{a\} = S$이다. 앞 문단의 $\varphi$, $\psi$와 같은 논법으로 $\beta$는 전단사이다. $T(n)$에 의해 $\mathscr{P}_{k-1}(A')$은 원소를 $C(n, k - 1)$개 가지므로 (F4)에 의해 $Y$도 원소를 $C(n, k - 1)$개 갖는다.

[[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $\mathscr{P}_k(A) = X \cup Y$는 유한집합이고
$$
\begin{aligned}
|\mathscr{P}_k(A)| &= C(n, k) + C(n, k - 1) \\
&= C(n + 1, k)
\end{aligned}
$$
이다. 마지막 등식은 정수의 덧셈의 교환법칙과 [[binomial-coefficient|이항계수]]의 파스칼 규칙이다. 따라서 $T(n + 1)$이 참이고, 귀납법의 원리에 의해 모든 $n \ge 0$에서 $T(n)$이 참이다.

$k < 0$이거나 $k > n$이면 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n, k) = 0$이므로 $\mathscr{P}_k(A)$는 원소를 $0$개 갖고, (F2)에 의해 $\mathscr{P}_k(A) = \emptyset$이다.

**(2)의 증명.** [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (i)에 의해 $\Psi(S) = c_S$로 정한 $\Psi : \mathscr{P}(A) \to \{0, 1\}^A$는 전단사이고, $\Theta(g) = g^{-1}(\{1\})$로 정한 $\Theta$가 그 역이며 $c_S^{-1}(\{1\}) = S$이다. $W_k = \{g \in \{0, 1\}^A : |g^{-1}(\{1\})| = k\}$로 둔다($g^{-1}(\{1\}) \subseteq A$는 유한집합이다). $S \in \mathscr{P}_k(A)$이면 $c_S^{-1}(\{1\}) = S$는 원소를 $k$개 가지므로 $\Psi(S) \in W_k$이고, $g \in W_k$이면 $\Theta(g) = g^{-1}(\{1\}) \in \mathscr{P}_k(A)$이다. $\Theta(\Psi(S)) = S$, $\Psi(\Theta(g)) = g$이므로 $\Psi$를 $\mathscr{P}_k(A)$로 제한하고 공역을 $W_k$로 선언한 함수는 전단사이다($\varphi$, $\psi$와 같은 논법). (1)과 (F4)에 의해 $W_k$는 원소를 $C(n, k)$개 갖는다.

둘째 문장은 $A = \{1, \dots, n\}$인 경우이다. (F2)에 의해 이 집합은 원소를 $n$개 갖고, [[image-and-preimage|역상]]의 정의에 의해 $g^{-1}(\{1\}) = \{i \in \{1, \dots, n\} : g(i) = 1\}$이다.

**(3)의 증명.** $S \in \mathscr{P}(A)$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $0 \le |S| \le n$이므로 $|S| \in \{0, \dots, n\}$이다. 재귀 정리의 (1)에 의해 $p(S) = |S|$로 정한 함수 $p : \mathscr{P}(A) \to \{0, \dots, n\}$이 있다. (4)에 의해 $\{0, \dots, n\}$은 유한집합이고, $k \in \{0, \dots, n\}$이면 섬유는 $p^{-1}(\{k\}) = \{S \in \mathscr{P}(A) : |S| = k\} = \mathscr{P}_k(A)$이다. (1)에 의해 모든 섬유가 유한집합이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $\mathscr{P}(A)$는 유한집합이고
$$
|\mathscr{P}(A)| = \sum_{k \in \{0, \dots, n\}} |\mathscr{P}_k(A)|
$$
이다. (1)에 의해 오른쪽의 함수는 $k$에서의 값이 정수 $C(n, k)$인 함수이므로, (4)를 $r = 0$, $s = n$에 쓰면 오른쪽은 $(\mathbb{Z}, +)$에서의 합 $\sum_{k=0}^{n} C(n, k)$와 같은 수이다. 한편 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $|\mathscr{P}(A)| = 2^n$이다. 따라서 $\sum_{k=0}^{n} C(n, k) = 2^n$이다. $\blacksquare$
:::

## 예시와 반례

:::example[원소가 네 개인 집합의 원소 둘인 부분집합]
$A = \{p, q, r, s\}$이면 (1)에 의해 $|\mathscr{P}_2(A)| = C(4, 2)$입니다. [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(2, 0) = C(2, 2) = 1$, $C(2, 1) = 2$이고, 파스칼 규칙으로 $C(3, 2) = C(2, 1) + C(2, 2) = 3$, $C(3, 1) = C(2, 0) + C(2, 1) = 3$, $C(4, 2) = C(3, 1) + C(3, 2) = 6$입니다. 증명대로 원소 $s$로 나누면
$$
\begin{aligned}
X &= \{\{p, q\}, \{p, r\}, \{q, r\}\}, \\
Y &= \{\{p, s\}, \{q, s\}, \{r, s\}\}
\end{aligned}
$$
이고, $X$는 $\{p, q, r\}$의 원소 둘인 부분집합 $C(3, 2) = 3$개, $Y$는 $s$를 빼면 $\{p, q, r\}$의 원소 하나인 부분집합 $C(3, 1) = 3$개와 짝지어집니다.
:::

:::example[1 이 두 개인 길이 4 의 0·1 열]
(2)에 의해 길이 $4$인 $0$·$1$ 열 가운데 $1$이 두 자리에 있는 것은 $C(4, 2) = 6$개입니다. 열 $g$를 $g(1)g(2)g(3)g(4)$로 적으면 $1100$, $1010$, $1001$, $0110$, $0101$, $0011$이고, 각 열에 $g^{-1}(\{1\})$을 대응시키면 차례로 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$, $\{3, 4\}$, 곧 $\mathscr{P}_2(\{1, 2, 3, 4\})$의 원소가 하나씩 나옵니다.
:::

:::example[행의 합을 n = 4 에서]
[[binomial-coefficient|이항계수]]의 (2), (3)과 앞 예시의 $C(4, 2) = 6$에 의해 $C(4, 0) = C(4, 4) = 1$, $C(4, 1) = C(4, 3) = 4$, $C(4, 2) = 6$이고, (3)에 의해 합 $1 + 4 + 6 + 4 + 1 = 16$은 $2^4$입니다. (3)의 첫째 등식으로 읽으면, 원소 넷인 집합의 부분집합 $16$개를 원소의 개수 $0, 1, 2, 3, 4$로 묶었을 때 각 묶음의 크기가 이 다섯 수입니다.
:::

:::counterexample[되풀이되는 글자를 원소로 센 셈]
글자를 늘어놓은 $\mathrm{noon}$에서 "글자 넷 가운데 둘을 고르는 방법은 $C(4, 2) = 6$가지"라고 하면, 고른 글자의 집합을 세려 할 때는 틀립니다. $\mathrm{noon}$의 글자 전체의 집합은 $\{\mathrm{n}, \mathrm{o}\}$이고 원소를 $2$개 가지므로, 원소가 둘인 부분집합은 (1)에 의해 $C(2, 2) = 1$개뿐입니다. (1)의 $n$은 집합의 원소의 개수이고, 늘어놓은 글자의 개수가 아닙니다. 자리를 구별해 $\{1, 2, 3, 4\}$의 원소 둘인 부분집합을 세면 $6$이 맞습니다.
:::

## 확인 질문

:::check[$\{1, 2, 3, 4, 5\}$의 부분집합 가운데 원소가 $3$개이고 $5$를 포함하지 않는 것은 몇 개인가?]
$4$개입니다. 증명의 $X$와 같은 논법으로 그런 부분집합 전체는 $\mathscr{P}_3(\{1, 2, 3, 4\})$이고, (1)에 의해 그 원소의 개수는 $C(4, 3) = C(3, 2) + C(3, 3) = 3 + 1 = 4$입니다. 실제로 $\{1, 2, 3\}$, $\{1, 2, 4\}$, $\{1, 3, 4\}$, $\{2, 3, 4\}$입니다.
:::

:::check[원소가 $3$개인 집합 $A$에 대하여 $\mathscr{P}_5(A)$는 무엇인가?]
공집합입니다. $5 > 3$이므로 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(3, 5) = 0$이고, (1)에 의해 $\mathscr{P}_5(A)$는 원소를 $0$개 가지므로 [[finite-set]]의 (F2)에 의해 $\emptyset$입니다. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $A$의 부분집합은 원소가 $3$개 이하라는 것으로도 알 수 있습니다.
:::
