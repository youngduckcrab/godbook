---
title: 이항계수의 항등식
title_en: Binomial Coefficient Identities
aliases: [하키 스틱 항등식, 방데르몽드 항등식, 교대합, 이항계수의 제곱의 합, hockey stick identity, Vandermonde's identity, Vandermonde convolution, alternating sum of binomial coefficients]
kind: theorem
field: combinatorics
msc: ["05A10", "05A19"]
level: undergrad
summary: 이항계수에 관한 여섯 가지 등식 — 교대합이 0 이라는 것, 하키 스틱 항등식, 방데르몽드 항등식, 제곱의 합 C(2n, n), k·C(n, k) 의 합 n·2ⁿ⁻¹, 공집합이 아닌 유한집합의 부분집합 J 에 부호 (−1)^|J| 를 붙여 더하면 0 이라는 것 — 을 증명한다.
requires: [set, subset, empty-set-is-subset, set-operations, power-set, function, injective-surjective-bijective, mathematical-induction, recursion-theorem, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, number-groups, ring-examples, finite-sums-in-a-ring, binomial-coefficient, prime-power-divisors, sum-over-a-finite-set, number-of-functions, number-of-subsets-of-given-size]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.6 Combinatorial Proofs, 문단 source/sec_counting-proofs.ptx:430–432, Example 3.6.8, 632–774; 3.6 Additional Exercises 8번, source/exercises/counting-proofs.ptx:353–377, 10번, 397–446; 4.5 Proof by Induction, Additional Exercises 21번, source/exercises/seq-induction.ptx:597–622; 3.2 Combining Outcomes, Practice Problems 6번, source/practice/counting-combine-outcomes.ptx:120–188"
    checked: original
    note: "출처는 이항계수의 항등식 대부분을 \\binom{n}{k} 의 재귀적 정의와 귀납법으로 증명할 수 있다고 각주에 적는다(430–432). 이 항목의 (2), (3)은 그 길(파스칼 규칙과 귀납법)로 증명했다. Example 3.6.8 은 (4)의 등식을 토핑 2n 개를 두 무리(고기 n, 채소 n)로 나누어 고기의 개수마다 \\binom{n}{j}\\binom{n}{n−j} 를 더하는 셈과 격자 경로로 증명한다. 고기의 개수로 나누어 더하는 것은 (3)을 m = n, k = n 에 쓰는 것과 같은 발상이고, 예시 '방데르몽드를 두 무리로 읽기'도 같은 발상이다. Additional Exercises 8번은 (5)의 등식의 조합적 증명을 묻는다(탈출 방에 가는 사람들과 그 가운데 대장). Additional Exercises 10번은 B^6_2 의 비트열을 첫 1 의 자리로 나누어 세게 하는데, 이것은 (2)의 k = 1 인 경우의 셈이다. 4.5절 Additional Exercises 21번은 \\binom{4}{0} + \\binom{5}{1} + ⋯ + \\binom{4+n}{n} = \\binom{5+n}{n} 을 귀납법으로 보이라고 하고 이것을 하키 스틱 정리의 예라 부른다(이항계수의 대칭으로 (2)의 k = 4 인 경우와 같은 등식이 된다). 3.2절 Practice Problems 6번은 {1, …, n} 의 부분집합 가운데 원소의 개수가 짝수인 것을 세게 하는 물음을 포함하는데, 짝수 개인 것과 홀수 개인 것이 같은 수라는 것이 (6)이다. 확인 질문 '$\\sum_{k=0}^{4} C(4, k)^2$은 얼마인가?'는 Example 3.6.8 의 n = 4 인 경우이고, 확인 질문 '$n = 3$에서 (5)의 양변을 계산하라.'는 Additional Exercises 8번의 n = 3 인 경우이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.3 Binomial coefficients, 식 (1.3.1), (1.3.2), p.18; Exercises 1.3 의 2, 3, 6, 11번, p.20, 14번, p.21"
    checked: original
    note: "출처는 n ≥ 1 일 때 이항정리에 x = −1, y = 1 을 넣어 식 (1.3.1) Σ_{i=0}^{n} \\binom{n}{i}(−1)^{n−i} = 0 을 얻고, 짝수 번째 항의 합과 홀수 번째 항의 합이 같아 둘 다 2^{n−1} 이라고 적는다((1.3.2)). 이 항목의 (1)은 같은 등식(부호를 (−1)^k 로 둔 꼴)을 이항정리 없이 (6)에서 얻는다. Exercises 1.3 의 2번과 3번은 (2)의 첫 등식 Σ_{k=0}^{n} \\binom{k}{i} = \\binom{n+1}{i+1}(n ≥ 0, i ≥ 0)을 귀납법과 조합적 논법으로 보이라고 하고, 6번은 공집합이 아닌 유한집합의 부분집합 가운데 원소가 짝수 개인 것과 홀수 개인 것이 같은 수임을 보이라고 한다(이 항목의 (6)과 같은 내용이다). 11번은 (x + 1)^n 의 전개로 Σ_{i=1}^{n} i\\binom{n}{i} 의 간단한 꼴을 찾게 하고((5)), 14번은 방데르몽드 항등식 Σ_{i=0}^{k} \\binom{m}{i}\\binom{n}{k−i} = \\binom{m+n}{k} 의 조합적 증명을 묻고 m = n, k = m = n 인 경우를 간단히 쓰게 한다((3), (4)). 예시 '하키 스틱을 큰 원소로 읽기'의 셈은 3번이 묻는 조합적 논법의 한 가지이고, 예시 '원소 둘인 집합 위의 부호 합'은 6번의 원소 둘인 경우이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(n = 0, T = ∅ 경계 진술, 고정 번호). 자기 검토에서 메모의 부정·최초 주장 6곳, 근거 없는 작은 사실 4개, 다른 항목의 증명을 인용하던 문장 1개를 고쳤다."
added: 2026-12-02
---

:::statement
집합, 부분집합, 멱집합 $\mathscr{P}(T)$는 [[set]], [[subset]], [[power-set|멱집합]]의 것이고, 유한집합과 원소의 개수 $|J|$는 [[finite-set]], [[number-of-elements-is-unique]]의 것이다. 이항계수 $C(n, k)$와 파스칼 규칙은 [[binomial-coefficient|이항계수]]의 것이다. $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $a^k$($a^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. 합의 기호 $\sum_{k=r}^{s}$는 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이고, 유한집합 위의 합 $\sum_{J \in \mathscr{P}(T)}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $\mathscr{P}_k(T)$와 정수 구간 $\{r, \dots, s\}$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다.

다음이 성립한다.

1. (교대합) $n$이 자연수이면
   $$
   \sum_{k=0}^{n} (-1)^k\, C(n, k) = 0
   $$
   이다. $n = 0$이면 이 합은 $1$이다.
2. (하키 스틱 항등식) $k$, $n$이 $0$ 이상인 정수이면
   $$
   \sum_{j=0}^{n} C(j, k) = C(n + 1, k + 1)
   $$
   이다. $k \le n$이면 $\sum_{j=k}^{n} C(j, k) = C(n + 1, k + 1)$이다.
3. (방데르몽드 항등식) $m$, $n$, $k$가 $0$ 이상인 정수이면
   $$
   \begin{aligned}
   &\sum_{j=0}^{k} C(m, j)\, C(n, k - j) \\
   &\quad = C(m + n, k)
   \end{aligned}
   $$
   이다.
4. (제곱의 합) $n$이 $0$ 이상인 정수이면 $\sum_{k=0}^{n} C(n, k)^2 = C(2n, n)$이다.
5. ($k$를 곱한 합) $n$이 자연수이면 $\sum_{k=0}^{n} k \cdot C(n, k) = n \cdot 2^{n-1}$이다.
6. (부호를 붙인 부분집합의 합) $T$가 공집합이 아닌 유한집합이면
   $$
   \sum_{J \in \mathscr{P}(T)} (-1)^{|J|} = 0
   $$
   이다. 왼쪽은 $J$에서의 값이 정수 $(-1)^{|J|}$인 함수 $\mathscr{P}(T) \to \mathbb{R}$의 합이다. $T = \emptyset$이면 이 합은 $1$이다.

증명에서 정수의 계산에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L3)을, 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets and the power set $\mathscr{P}(T)$ are as in the items on sets, subsets and power sets, and finite sets and the number of elements $|J|$ are as in the items on finite sets and the uniqueness of the number of elements. The binomial coefficient $C(n, k)$ and Pascal's rule are those of the item on binomial coefficients. The integer power $a^k$ for an integer $k \ge 0$ (with $a^0 = 1$) is that of the item on prime power divisors. The summation symbol $\sum_{k=r}^{s}$ is the finite sum in a ring taken in the additive group $(\mathbb{Z}, +)$ (item (1) of the item on number groups), and the sum $\sum_{J \in \mathscr{P}(T)}$ over a finite set is that of the item on sums over a finite set. $\mathscr{P}_k(T)$ and the integer interval $\{r, \dots, s\}$ are those of the item on the number of subsets of a given size.

The following hold.

1. (Alternating sum) If $n$ is a natural number, then
   $$
   \sum_{k=0}^{n} (-1)^k\, C(n, k) = 0.
   $$
   If $n = 0$, this sum is $1$.
2. (Hockey stick identity) If $k$, $n$ are integers with $k, n \ge 0$, then
   $$
   \sum_{j=0}^{n} C(j, k) = C(n + 1, k + 1).
   $$
   If $k \le n$, then $\sum_{j=k}^{n} C(j, k) = C(n + 1, k + 1)$.
3. (Vandermonde's identity) If $m$, $n$, $k$ are integers with $m, n, k \ge 0$, then
   $$
   \begin{aligned}
   &\sum_{j=0}^{k} C(m, j)\, C(n, k - j) \\
   &\quad = C(m + n, k).
   \end{aligned}
   $$
4. (Sum of squares) If $n$ is an integer with $n \ge 0$, then $\sum_{k=0}^{n} C(n, k)^2 = C(2n, n)$.
5. (Sum weighted by $k$) If $n$ is a natural number, then $\sum_{k=0}^{n} k \cdot C(n, k) = n \cdot 2^{n-1}$.
6. (Signed sum over subsets) If $T$ is a nonempty finite set, then
   $$
   \sum_{J \in \mathscr{P}(T)} (-1)^{|J|} = 0,
   $$
   where the left-hand side is the sum of the function $\mathscr{P}(T) \to \mathbb{R}$ whose value at $J$ is the integer $(-1)^{|J|}$. If $T = \emptyset$, this sum is $1$.

In the proofs, for computations with integers we use (Z1) and the arithmetic laws accepted in the statement of the well-ordering principle together with (Z5)–(Z7) and (L3), and the accepted fact that sums, differences and products of integers are integers.
:::

## 직관

(2)는 파스칼 삼각형에서 $k$번째 열을 위에서부터 $n$번째 행까지 더하면 그 바로 아래 오른쪽의 수가 된다는 것입니다. 더한 수들이 막대, 마지막 수가 날처럼 꺾여 하키 스틱 모양이 됩니다. 셈으로 읽으면 $\{1, \dots, n + 1\}$의 원소 $k + 1$개인 부분집합을 가장 큰 원소로 나눈 것입니다. 가장 큰 원소가 $j + 1$이면 나머지 $k$개는 $\{1, \dots, j\}$에서 고릅니다.

(3)은 어른 $m$명과 아이 $n$명 가운데 $k$명을 뽑는 방법을 "어른을 몇 명 뽑았는가"로 나누어 더한 것입니다. 어른을 $j$명 뽑으면 아이는 $k - j$명입니다. (4)는 그 가운데 $m = n$, $k = n$인 경우입니다.

(6)은 부분집합에 원소의 개수가 짝수이면 $+1$, 홀수이면 $-1$을 붙여 더하면 서로 지워진다는 것입니다. 원소 $t$ 하나를 정해 두고 "$t$를 넣거나 빼기"로 부분집합을 둘씩 짝지으면 짝마다 원소의 개수가 $1$ 차이 나므로 부호가 반대입니다. $T$가 공집합이면 짝을 지을 $t$가 없어서 이 논법이 통하지 않고, 실제로 합은 $1$입니다.

## 증명

:::idea
(6)은 원소 $t$를 넣거나 빼는 전단사 $\mathscr{P}(T) \to \mathscr{P}(T)$가 부호를 바꾸므로 합이 자기 자신의 $-1$배가 되어 $0$이다. (1)은 (6)의 합을 부분집합의 원소의 개수로 묶은 것이다. (2)와 (3)은 파스칼 규칙과 $n$에 대한 귀납법으로, (4)는 (3)과 대칭으로, (5)는 흡수 등식과 행의 합으로 얻는다.
:::

:::hint
(6)에서 $t \in J$이면 $J - \{t\}$로, $t \notin J$이면 $J \cup \{t\}$로 보내는 함수를 두 번 적용하면 어떻게 되는지 보세요.
:::

:::hint
(3)의 귀납 단계에서는 $C(n + 1, k - j)$에 파스칼 규칙을 쓰면 합이 둘로 나뉘고, 그 가운데 하나는 $k - 1$에 대한 귀납 가정의 꼴이 됩니다. $k = 0$인 경우를 따로 봅니다.
:::

:::proof
**(6)의 증명.** [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $\mathscr{P}(T)$는 유한집합이다. $J \in \mathscr{P}(T)$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $J$는 유한집합이고 $|J| \ge 0$이므로 $f(J) = (-1)^{|J|}$로 정한 함수 $f : \mathscr{P}(T) \to \mathbb{R}$이 있다([[recursion-theorem|재귀 정리]]의 (1), [[real-number-arithmetic]]의 (K7)).

$T = \emptyset$이라 하자. $J \subseteq \emptyset$이면 $J$에는 원소가 없고 [[empty-set-is-subset|공집합은 모든 집합의 부분집합]]이므로 $\emptyset \subseteq J$이어서 $J = \emptyset$이다. 따라서 $\mathscr{P}(\emptyset) = \{\emptyset\}$이고 [[sum-over-a-finite-set|유한집합 위의 합]]의 (1)의 (iii)에 의해 합은 $f(\emptyset) = (-1)^0 = 1$이다.

$T \ne \emptyset$이라 하고 $t \in T$를 하나 잡는다. $J \in \mathscr{P}(T)$이면 $t \in J$일 때 $\varphi(J) = J - \{t\}$, $t \notin J$일 때 $\varphi(J) = J \cup \{t\}$로 둔다. 두 경우 모두 $\varphi(J) \subseteq T$이므로 재귀 정리의 (1)에 의해 $\varphi : \mathscr{P}(T) \to \mathscr{P}(T)$는 함수이다.

*$\varphi(\varphi(J)) = J$이다.* $t \in J$이면 $t \notin J - \{t\}$이므로 $\varphi(\varphi(J)) = (J - \{t\}) \cup \{t\} = J$이다. $t \notin J$이면 $t \in J \cup \{t\}$이므로 $\varphi(\varphi(J)) = (J \cup \{t\}) - \{t\} = J$이다. 따라서 $\varphi(J) = \varphi(J')$이면 $J = \varphi(\varphi(J)) = \varphi(\varphi(J')) = J'$이고, $J = \varphi(\varphi(J))$이므로 $\varphi$는 전단사이다.

*$f(\varphi(J)) = -f(J)$이다.* $t \notin J$이면 $J$는 원소를 $|J|$개 가지므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $|\varphi(J)| = |J| + 1$이고, [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)의 (i)에 의해 $(-1)^{|J| + 1} = (-1)^{|J|} \cdot (-1) = -(-1)^{|J|}$이다. $t \in J$이면 $U = \varphi(J) = J - \{t\}$는 $t$를 포함하지 않고 $U \cup \{t\} = J$이므로, 같은 (a)에 의해 $|J| = |U| + 1$이고 $(-1)^{|J|} = -(-1)^{|U|}$이다. 양변에 $-1$을 곱하면 $(-1)^{|U|} = -(-1)^{|J|}$이다.

$S = \sum_{J \in \mathscr{P}(T)} f(J)$로 두면, 유한집합 위의 합의 (3)과 (4)의 (i)에 의해
$$
\begin{aligned}
S &= \sum_{J \in \mathscr{P}(T)} f(\varphi(J)) \\
&= \sum_{J \in \mathscr{P}(T)} \bigl(-f(J)\bigr) = -S
\end{aligned}
$$
이다. 따라서 [[real-number-arithmetic|실수의 계산 법칙]]으로 $2S = S + S = 0$이고, (K7)에 의해 $2 \ne 0$이므로 양변에 $2^{-1}$을 곱하면 $S = 0$이다.

**(1)의 증명.** $n = 0$이면 [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해 합은 $(-1)^0 C(0, 0) = 1 \cdot 1 = 1$이다.

$n \ge 1$이라 하고 $T = \{1, \dots, n\}$으로 둔다. $1 \le 1 \le n$이므로 $1 \in T$이고 $T \ne \emptyset$이다. [[finite-set]]의 (F2)에 의해 $T$는 원소를 $n$개 가지므로, $J \in \mathscr{P}(T)$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $0 \le |J| \le n$, 곧 $|J| \in \{0, \dots, n\}$이다. $p(J) = |J|$로 정한 함수 $p : \mathscr{P}(T) \to \{0, \dots, n\}$에 대하여 $\{J \in \mathscr{P}(T) : p(J) = k\} = \mathscr{P}_k(T)$이므로, 유한집합 위의 합의 (6)에 의해
$$
\begin{aligned}
&\sum_{J \in \mathscr{P}(T)} (-1)^{|J|} \\
&\quad = \sum_{k \in \{0, \dots, n\}} \, \sum_{J \in \mathscr{P}_k(T)} (-1)^{|J|}
\end{aligned}
$$
이다. 안쪽 합의 항은 모두 $(-1)^k$이므로 유한집합 위의 합의 (4)의 (iv)와 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 안쪽 합은 $|\mathscr{P}_k(T)| \cdot (-1)^k = (-1)^k\, C(n, k)$이다. 이 값은 정수이므로 같은 항목의 (4)를 $r = 0$, $s = n$에 쓰면 오른쪽은 $(\mathbb{Z}, +)$에서의 합 $\sum_{k=0}^{n} (-1)^k\, C(n, k)$와 같은 수이다. 왼쪽은 (6)에 의해 $0$이다.

**(2)의 증명.** $k \ge 0$을 정하고 $0$ 이상인 정수 $n$에 대하여 $H(n)$을 "$\sum_{j=0}^{n} C(j, k) = C(n + 1, k + 1)$"로 두어 시작점이 $0$인 [[mathematical-induction]]으로 보인다.

*기초 단계.* 환의 유한 합의 (1)에 의해 $\sum_{j=0}^{0} C(j, k) = C(0, k)$이다. 파스칼 규칙에 의해 $C(1, k + 1) = C(0, k) + C(0, k + 1)$이고, $k \ge 0$과 (Z7)에 의해 $k + 1 \ge 1$이고 [[well-ordering-principle]]의 (L3)과 (Z6)에 의해 $k + 1 > 0$이어서 (Z5)에 의해 $k + 1 \ne 0$이므로 [[binomial-coefficient|이항계수]]의 정의에 의해 $C(0, k + 1) = 0$이다. 따라서 $H(0)$이 참이다.

*귀납 단계.* $H(n)$이 참이라 하자. 환의 유한 합의 (2)와 $H(n)$, 파스칼 규칙에 의해
$$
\begin{aligned}
\sum_{j=0}^{n+1} C(j, k) &= C(n + 1, k + 1) \\
&\qquad + C(n + 1, k) \\
&= C(n + 2, k + 1)
\end{aligned}
$$
이므로 $H(n + 1)$이 참이다.

$k \le n$이면 $-1 \le k - 1 \le n$이므로 환의 유한 합의 (4)에 의해 $\sum_{j=0}^{n} C(j, k) = \sum_{j=0}^{k-1} C(j, k) + \sum_{j=k}^{n} C(j, k)$이다. $0 \le j \le k - 1$이면 $j < k$이므로 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(j, k) = 0$이고, 환의 유한 합의 (3)과 (6)의 (iv)에 의해 첫째 합은 $0$이다. 따라서 둘째 등식도 성립한다.

**(3)의 증명.** $m \ge 0$을 정하고 $0$ 이상인 정수 $n$에 대하여 $Q(n)$을 "$0$ 이상인 모든 정수 $k$에 대하여 $\sum_{j=0}^{k} C(m, j)\, C(n, k - j) = C(m + n, k)$"로 두어 시작점이 $0$인 귀납법으로 보인다.

*기초 단계.* $0 \le j \le k$이면 $k - j = 0$인 것은 $j = k$일 때뿐이므로, 이항계수의 정의에 의해 $j = k$이면 $C(0, k - j) = 1$이고 $j \ne k$이면 $C(0, k - j) = 0$이다. 환의 유한 합의 (6)의 (v)에 의해 합은 $C(m, k) \cdot 1 = C(m + 0, k)$이다.

*귀납 단계.* $Q(n)$이 참이라 하고 $k \ge 0$이라 하자. 파스칼 규칙 $C(n + 1, k - j) = C(n, k - 1 - j) + C(n, k - j)$와 정수의 분배법칙, 환의 유한 합의 (6)의 (i)에 의해
$$
\begin{aligned}
&\sum_{j=0}^{k} C(m, j)\, C(n + 1, k - j) \\
&\quad = F + \sum_{j=0}^{k} C(m, j)\, C(n, k - j)
\end{aligned}
$$
이다. 여기서 $F = \sum_{j=0}^{k} C(m, j)\, C(n, k - 1 - j)$이고, 오른쪽의 둘째 합은 $Q(n)$에 의해 $C(m + n, k)$이다.

$F = C(m + n, k - 1)$임을 보인다. $k = 0$이면 $F = C(m, 0)\, C(n, -1) = 0$이고(이항계수의 (2)) $C(m + n, -1) = 0$이다. $k \ge 1$이면 환의 유한 합의 (2)로 끝항을 떼어
$$
\begin{aligned}
F &= \sum_{j=0}^{k-1} C(m, j)\, C(n, k - 1 - j) \\
&\qquad + C(m, k)\, C(n, -1)
\end{aligned}
$$
이고, $k - 1 \ge 0$이므로 $Q(n)$에 의해 첫째 합은 $C(m + n, k - 1)$, 끝항은 $C(n, -1) = 0$이어서 $0$이다.

따라서 왼쪽은 $C(m + n, k - 1) + C(m + n, k)$이고, 파스칼 규칙에 의해 이것은 $C(m + n + 1, k)$이다. 그러므로 $Q(n + 1)$이 참이다.

**(4)의 증명.** (3)을 $m = n$, $k = n$에 쓰면 $\sum_{j=0}^{n} C(n, j)\, C(n, n - j) = C(2n, n)$이다. $0 \le j \le n$이면 [[binomial-coefficient|이항계수]]의 (3)에 의해 $C(n, n - j) = C(n, j)$이고, [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)의 (i)에 의해 $C(n, j)\, C(n, j) = C(n, j)^1 \cdot C(n, j) = C(n, j)^2$이다. 환의 유한 합의 (3)에 의해 왼쪽은 $\sum_{j=0}^{n} C(n, j)^2$이다.

**(5)의 증명.** $n \ge 1$이므로 [[binomial-coefficient|이항계수]]의 (4)에 의해 모든 정수 $k$에서 $k \cdot C(n, k) = n \cdot C(n - 1, k - 1)$이다. [[ring-examples|환의 예]]의 (1)에 의해 $\mathbb{Z}$는 정수의 덧셈과 곱셈으로 환이므로, 환의 유한 합의 (3), (9)(환 $\mathbb{Z}$에서의 분배), (5)(첨자를 $-1$만큼 옮기기), (2)(첫 항 떼기)에 의해
$$
\begin{aligned}
&\sum_{k=0}^{n} k \cdot C(n, k) \\
&\quad = n \cdot \sum_{k=0}^{n} C(n - 1, k - 1) \\
&\quad = n \cdot \sum_{k=-1}^{n-1} C(n - 1, k) \\
&\quad = n \cdot \Bigl( C(n - 1, -1) \\
&\qquad\quad + \sum_{k=0}^{n-1} C(n - 1, k) \Bigr)
\end{aligned}
$$
이다. 이항계수의 (2)에 의해 $C(n - 1, -1) = 0$이고, $n - 1 \ge 0$이므로 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (3)에 의해 $\sum_{k=0}^{n-1} C(n - 1, k) = 2^{n-1}$이다. 따라서 합은 $n \cdot 2^{n-1}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[하키 스틱을 큰 원소로 읽기]
(2)를 $k = 2$, $n = 4$에 쓰면 $\sum_{j=2}^{4} C(j, 2) = C(2, 2) + C(3, 2) + C(4, 2) = 1 + 3 + 6 = 10$이고 이것은 $C(5, 3)$입니다. $\{1, 2, 3, 4, 5\}$의 원소 셋인 부분집합 $10$개를 가장 큰 원소로 나누면, 가장 큰 원소가 $3$인 것은 $\{1, 2, 3\}$ 하나, $4$인 것은 나머지 둘을 $\{1, 2, 3\}$에서 고른 $3$개, $5$인 것은 나머지 둘을 $\{1, 2, 3, 4\}$에서 고른 $6$개로, 더한 수의 세 항과 차례로 맞습니다.
:::

:::example[방데르몽드를 두 무리로 읽기]
(3)을 $m = 2$, $n = 3$, $k = 2$에 쓰면
$$
\begin{aligned}
&C(2, 0)C(3, 2) + C(2, 1)C(3, 1) \\
&\quad + C(2, 2)C(3, 0) = 3 + 6 + 1
\end{aligned}
$$
이고 $10 = C(5, 2)$입니다. 어른 둘과 아이 셋 가운데 두 명을 뽑을 때, 어른이 $0$명이면 아이 둘을 $3$가지로, 어른이 $1$명이면 $2 \cdot 3 = 6$가지로, 어른이 $2$명이면 $1$가지로 뽑습니다.
:::

:::example[원소 둘인 집합 위의 부호 합]
$T = \{a, b\}$이면 $\mathscr{P}(T)$의 원소는 $\emptyset$, $\{a\}$, $\{b\}$, $\{a, b\}$이고 부호는 차례로 $+1$, $-1$, $-1$, $+1$이어서 (6)대로 합은 $0$입니다. 증명의 $\varphi$를 $t = a$로 잡으면 $\emptyset$과 $\{a\}$, $\{b\}$와 $\{a, b\}$가 서로 짝지어집니다. 원소의 개수로 묶으면 $1 - 2 + 1 = 0$이고, 이것은 (1)의 $n = 2$인 경우입니다.
:::

:::counterexample[공집합 위의 부호 합]
(6)에서 $T$가 공집합이 아니라는 가정을 빼면 성립하지 않습니다. $T = \emptyset$이면 $\mathscr{P}(\emptyset) = \{\emptyset\}$이고 합은 $(-1)^{|\emptyset|} = (-1)^0 = 1$입니다. 증명에서 짝을 짓는 데 쓴 원소 $t$를 잡을 수 없기 때문입니다. (1)에서 $n = 0$일 때 합이 $1$인 것도 같은 까닭입니다.
:::

## 확인 질문

:::check[$\sum_{k=0}^{4} C(4, k)^2$은 얼마인가?]
$70$입니다. 넷째 행 $1, 4, 6, 4, 1$의 제곱의 합은 $1 + 16 + 36 + 16 + 1 = 70$이고, (4)에 의해 이것은 $C(8, 4)$와 같습니다. 파스칼 삼각형을 여덟째 행까지 계산하면 실제로 $C(8, 4) = 70$입니다.
:::

:::check[$n = 3$에서 (5)의 양변을 계산하라.]
셋째 행은 $C(3, 0) = 1$, $C(3, 1) = 3$, $C(3, 2) = 3$, $C(3, 3) = 1$이므로 왼쪽은 $0 \cdot 1 + 1 \cdot 3 + 2 \cdot 3 + 3 \cdot 1 = 12$이고, 오른쪽은 $3 \cdot 2^2 = 12$입니다.
:::
