---
title: 제2종 스털링 수
title_en: Stirling Numbers of the Second Kind
aliases: [제이종 스털링 수, 둘째 종류의 스털링 수, 집합의 분할의 수, "S(n, k)", Stirling number of the second kind, Stirling partition number, number of set partitions]
kind: definition
field: combinatorics
msc: ["05A18", "11B73"]
level: undergrad
summary: 원소가 n 개인 집합을 비어 있지 않은 조각 k 개로 나누는 분할의 수를 제2종 스털링 수 S(n, k)라 정의하고, 이 수가 n 과 k 로만 정해진다는 것, 새 원소가 혼자 있는지에 따라 나누어 얻는 점화식 S(n + 1, k) = S(n, k − 1) + kS(n, k), 끝의 값과 S(n, 2) = 2^(n−1) − 1, S(n, n − 1) = C(n, 2)를 증명한다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, image-and-preimage, inverse-function, mathematical-induction, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, partition, partition-into-equal-blocks, disjoint-union-count, even-and-odd, prime-number, well-ordering-principle, prime-power-divisors, binomial-coefficient, number-of-functions, counting-by-fibres]
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.8 Stirling numbers, Definition 1.8.1, p.39, 식 (1.8.1), p.40, 행렬의 예, p.42; 1.4 Bell numbers, Definition 1.4.1, Example 1.4.2, p.22, Exercises 1.4 의 4번, p.26"
    checked: original
    note: "Definition 1.8.1 은 S(n, k)를 {1, 2, …, n} 을 정확히 k 개의 부분으로 나누는 분할의 수로 1 ≤ k ≤ n 에서 정하고, 중괄호 안에 n 과 k 를 위아래로 쓴 기호도 함께 적는다. 이 항목은 모든 정수 k 와 n = 0 에서도 같은 말로 정하고, {1, …, n} 대신 원소가 n 개인 아무 집합을 써도 같다는 것을 (1)로 증명한다. 식 (1.8.1)은 점화식을 n 과 n − 1 로 적은 꼴이고 Exercises 1.4 의 4번에서 보았다고 적는데, 그 연습문제는 점화식을 찾고 다섯째 줄까지의 표를 적으라고 한다. 이 항목의 (3)은 새 원소가 혼자 조각을 이루는지에 따라 분할을 나누어 증명한다. 예시 '원소가 넷인 집합을 둘로 나누기'와 확인 질문은 이 연습문제처럼 S(n, k)의 작은 값을 구하는 것이다. p.42 의 행렬의 예에 n 이 5 이하인 값이 모두 나온다. Definition 1.4.1 은 분할의 원소를 parts 라 부른다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Combinatorics/Enumerative/Stirling.lean:116–172 (stirlingSecond, stirlingSecond_succ_succ 146, stirlingSecond_eq_zero_of_lt 150, stirlingSecond_self 157, stirlingSecond_one_right 161, stirlingSecond_succ_self_left 166)"
    checked: original
    note: "출처는 stirlingSecond 를 점화식으로 정의하고 그것이 분할의 수라는 것은 설명 글로만 적는다. 이 항목은 거꾸로 분할의 수로 정의하고 점화식을 (3)으로 증명한다. 범위 밖의 0, 대각선의 1, k = 1 의 1, S(n + 1, n) = C(n + 1, 2)는 출처의 정리와 같은 사실이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
집합, 부분집합, 차집합, 멱집합 $\mathscr{P}(X)$, 함수, 전단사, 상 $f(X)$는 [[set|집합]], [[subset|부분집합]], [[set-operations|집합 연산]], [[power-set|멱집합]], [[function|함수]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[image-and-preimage|상과 역상]]의 것이다. 유한집합과 $\{1, \dots, n\}$은 [[finite-set|유한집합]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 집합의 분할은 [[partition|분할]]의 것이고, 분할의 원소를 [[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]에서처럼 **조각**이라 부른다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고, $0$ 이상인 지수의 거듭제곱 $2^m$은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다.

**조각이 $k$개인 분할.** $A$가 유한집합이고 $k$가 정수라 하자. $A$의 분할 $\pi$는 모두 유한집합이므로([[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 (2)) 조각의 개수 $|\pi|$가 정해진다. 조각이 $k$개인 $A$의 분할 전체의 집합을
$$
\begin{aligned}
\mathcal{S}_k(A) = \{\pi \in {}&\mathscr{P}(\mathscr{P}(A)) : \\
&\pi\text{는 } A\text{의 분할}, \\
&|\pi| = k\}
\end{aligned}
$$
로 쓴다.

**제2종 스털링 수.** $n$이 $0$ 이상인 정수이고 $k$가 정수일 때
$$
S(n, k) = |\mathcal{S}_k(\{1, \dots, n\})|
$$
를 **제2종 스털링 수**(Stirling number of the second kind)라 한다. 아래 (1)의 (i)에 의해 이 수가 정해진다.

다음이 성립한다. 아래에서 $n$은 $0$ 이상인 정수이고 $k$는 정수이다.

1. (잘 정해짐) $A$가 유한집합이라 하자.
   - (i) $\mathcal{S}_k(A)$는 유한집합이다.
   - (ii) $f : A \to A'$이 전단사이면, $\pi$에 $\{f(X) : X \in \pi\}$를 대응시키는 함수는 $\mathcal{S}_k(A)$에서 $\mathcal{S}_k(A')$으로의 전단사이다. 따라서 $A$가 원소를 $n$개 가지면 $|\mathcal{S}_k(A)| = S(n, k)$이다.
2. (범위와 끝) $S(0, 0) = 1$이고, $n \ge 1$이면 $S(n, 0) = 0$이다. $k < 0$이거나 $k > n$이면 $S(n, k) = 0$이다.
3. (원소 하나 더하기) $A$가 원소를 $n$개 갖는 집합이고 $x \notin A$라 하자. $\mathcal{S}_k(A \cup \{x\})$의 원소 $\rho$ 가운데
   - (i) $\{x\} \in \rho$인 것은 $S(n, k - 1)$개이고,
   - (ii) $\{x\} \notin \rho$인 것은 $k \cdot S(n, k)$개이다.

   따라서 **점화식**
   $$
   \begin{aligned}
   &S(n + 1, k) \\
   &\quad = S(n, k - 1) + k \cdot S(n, k)
   \end{aligned}
   $$
   가 성립한다.
4. (특별한 값) $S(n, n) = 1$이다. $n \ge 1$이면 $S(n, 1) = 1$, $S(n, 2) = 2^{n-1} - 1$, $S(n, n - 1) = C(n, 2)$이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, set differences, power sets $\mathscr{P}(X)$, functions, bijections and images $f(X)$ are as in the entries on sets, subsets, set operations, power sets, functions, injections, surjections and bijections, and images and preimages. Finite sets and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. Partitions of a set are as in the entry on partitions, and the elements of a partition are called its **blocks**, as in the entry on finite sets divided into blocks of equal size. Binomial coefficients $C(n, k)$ are as in the entry on binomial coefficients, and powers $2^m$ with exponents at least $0$ are as in the entry on prime-power divisors.

**Partitions with $k$ blocks.** Let $A$ be a finite set and $k$ an integer. Every partition $\pi$ of $A$ is a finite set (by (2) of the entry on finite sets divided into blocks of equal size), so its number of blocks $|\pi|$ is defined. The set of all partitions of $A$ with $k$ blocks is written
$$
\begin{aligned}
\mathcal{S}_k(A) = \{\pi \in {}&\mathscr{P}(\mathscr{P}(A)) : \\
&\pi \text{ is a partition of } A, \\
&|\pi| = k\}.
\end{aligned}
$$

**Stirling numbers of the second kind.** For an integer $n \ge 0$ and an integer $k$, the number
$$
S(n, k) = |\mathcal{S}_k(\{1, \dots, n\})|
$$
is called a **Stirling number of the second kind**. It is defined by (1)(i) below.

The following hold. Below, $n$ is an integer at least $0$ and $k$ is an integer.

1. (Well-definedness) Let $A$ be a finite set.
   - (i) $\mathcal{S}_k(A)$ is a finite set.
   - (ii) If $f : A \to A'$ is a bijection, then the function sending $\pi$ to $\{f(X) : X \in \pi\}$ is a bijection from $\mathcal{S}_k(A)$ to $\mathcal{S}_k(A')$. Hence if $A$ has $n$ elements, then $|\mathcal{S}_k(A)| = S(n, k)$.
2. (Range and ends) $S(0, 0) = 1$, and $S(n, 0) = 0$ if $n \ge 1$. If $k < 0$ or $k > n$, then $S(n, k) = 0$.
3. (Adding one element) Let $A$ be a set with $n$ elements and let $x \notin A$. Among the elements $\rho$ of $\mathcal{S}_k(A \cup \{x\})$,
   - (i) exactly $S(n, k - 1)$ satisfy $\{x\} \in \rho$, and
   - (ii) exactly $k \cdot S(n, k)$ satisfy $\{x\} \notin \rho$.

   Hence the **recurrence**
   $$
   \begin{aligned}
   &S(n + 1, k) \\
   &\quad = S(n, k - 1) + k \cdot S(n, k)
   \end{aligned}
   $$
   holds.
4. (Special values) $S(n, n) = 1$. If $n \ge 1$, then $S(n, 1) = 1$, $S(n, 2) = 2^{n-1} - 1$ and $S(n, n - 1) = C(n, 2)$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5)–(Z7) of the entry on the well-ordering principle, and the accepted fact that sums and products of integers are integers.
:::

## 직관

세 사람 $a$, $b$, $c$가 모둠을 만듭니다. 모둠에는 이름도 순서도 없고, 빈 모둠은 없습니다. 모두 한 모둠이면 $\{\{a, b, c\}\}$ 하나, 모둠이 둘이면 혼자 남는 사람이 누구인지에 따라 셋, 모두 따로이면 하나입니다. 그래서 $S(3, 1) = 1$, $S(3, 2) = 3$, $S(3, 3) = 1$입니다. 모둠이 조각에, 모둠을 나눈 결과 전체가 분할에 해당합니다.

네 번째 사람 $d$가 오면 어떻게 될까요? $d$가 혼자 새 모둠을 만들거나, 이미 있는 모둠 하나에 들어갑니다. 결과의 모둠이 $k$개가 되려면, 앞의 경우에는 세 사람이 $k - 1$모둠이었어야 하고 뒤의 경우에는 세 사람이 $k$모둠이었고 $d$가 그 $k$모둠 가운데 하나를 고른 것입니다. 이것이 점화식 (3)입니다. 둘째 항에 붙은 $k$는 새 사람이 고를 수 있는 모둠의 수입니다.

점화식을 (2)의 값에서 시작해 되풀이하면 표가 채워집니다. 칸 하나의 값은 바로 윗줄의 한 칸 왼쪽 값에, 바로 위 칸의 값을 $k$배 한 것을 더한 것입니다.

| $n$ | $k = 0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| $0$ | $1$ | | | | | |
| $1$ | $0$ | $1$ | | | | |
| $2$ | $0$ | $1$ | $1$ | | | |
| $3$ | $0$ | $1$ | $3$ | $1$ | | |
| $4$ | $0$ | $1$ | $7$ | $6$ | $1$ | |
| $5$ | $0$ | $1$ | $15$ | $25$ | $10$ | $1$ |

빈칸은 $k > n$인 자리이고 값이 $0$입니다. 예를 들어 $S(5, 3) = S(4, 2) + 3 \cdot S(4, 3) = 7 + 18 = 25$입니다.

비슷한 이름과 헷갈리지 않아야 합니다. [[integer-partition|정수의 분할]]은 수를 수들의 합으로 쓰는 것이고 여기서 나누는 것은 집합입니다. $n!$의 크기를 어림하는 [[stirling-formula|스털링 공식]]도 이름만 같은 다른 이야기입니다. 조각을 더 잘게 나누는 순서로 분할 전체를 늘어놓은 것은 뒤의 강의 "부분순서집합과 매트로이드"의 [[partition-lattice|분할의 순서격자]]이고, 그곳에서 랭크가 $n - k$인 원소가 $S(n, k)$개입니다.

:::figure{name="stirling-number-of-the-second-kind" alt="1부터 4까지를 조각 두 개로 나누는 분할 일곱 개. 위에는 4가 혼자 한 조각인 분할 하나가 있고, 아래에는 1, 2, 3을 둘로 나눈 분할 셋마다 화살표 오른쪽에 4를 두 조각 가운데 하나에 넣은 분할이 둘씩 있다."}
$\{1, \dots, n\}$을 조각 $k$개로 나누는 분할을 모두 늘어놓았습니다. 이어 붙은 네모들이 분할 하나이고 네모 하나가 조각입니다. 주황은 $n$이 혼자인 조각, 파랑은 $n$이 다른 원소와 함께 든 조각입니다. 아래쪽의 한 줄은 $\{1, \dots, n - 1\}$의 분할 하나(화살표 왼쪽)에 $n$을 넣는 $k$가지 방법입니다. 위아래의 개수를 더한 것이 (3)의 점화식에서 $n$ 대신 $n - 1$을 쓴 것입니다.
:::

## 증명

:::idea
(1)은 이름을 바꾸어도 모둠을 나누는 방법의 수가 그대로라는 것을 전단사로 쓴 것이다. (3)은 $\{x\}$가 조각이면 그 조각을 떼고, 아니면 $x$만 지운다. $x$를 지워 $\pi$가 되는 분할은 $x$가 들어갈 $\pi$의 조각을 고르는 방법만큼 있으므로 $k$개씩이다.
:::

:::hint
$\{x\} \notin \rho$일 때 $\rho$의 모든 조각에서 $x$를 빼 보세요. 빈 조각이 생기지 않는 까닭은 무엇입니까? 서로 다른 두 조각이 같아지지는 않습니까?
:::

:::hint
(4)의 네 등식은 모두 (3)의 점화식과 $n$에 대한 귀납법으로 나옵니다. $S(n, n - 1)$에서는 [[binomial-coefficient|파스칼 규칙]] $C(n + 1, 2) = C(n, 1) + C(n, 2)$를 씁니다.
:::

:::proof
**(1)의 증명.** (i) $A$의 분할은 $A$의 부분집합들의 집합이므로 $\mathcal{S}_k(A) \subseteq \mathscr{P}(\mathscr{P}(A))$이다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)를 두 번 쓰면 $\mathscr{P}(\mathscr{P}(A))$는 유한집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\mathcal{S}_k(A)$도 유한집합이다.

(ii) $\pi \in \mathcal{S}_k(A)$이고 $f_*(\pi) = \{f(X) : X \in \pi\}$라 하자. 먼저 $f_*(\pi) \in \mathcal{S}_k(A')$임을 보인다. $X \in \pi$는 공집합이 아니므로 $f(X)$는 $A'$의 공집합이 아닌 부분집합이다. $y \in A'$이면 $f$가 전사이므로 $y = f(x)$인 $x \in A$가 있고, $x$가 드는 조각 $X$에 대하여 $y \in f(X)$이다. $X, Y \in \pi$이고 $y \in f(X) \cap f(Y)$이면 $y = f(x) = f(x')$인 $x \in X$, $x' \in Y$가 있고, $f$가 단사이므로 $x = x' \in X \cap Y$이다. 분할의 서로 다른 조각은 만나지 않으므로 $X = Y$이다. 곧

$$
f(X) \cap f(Y) \ne \emptyset\text{이면 } X = Y
$$

이다. 이것을 (가)라 하자. (가)에 의해 $f(X) \ne f(Y)$이면 $X \ne Y$이므로 $f(X) \cap f(Y) = \emptyset$이다. 따라서 $f_*(\pi)$는 $A'$의 분할이다. 또 $f(X) = f(Y)$이면 이 집합은 공집합이 아니므로 (가)에 의해 $X = Y$이다. 그러므로 $X$에 $f(X)$를 대응시키는 함수 $\pi \to f_*(\pi)$는 전단사이고 [[finite-set|유한집합]]의 (F4)에 의해 $|f_*(\pi)| = k$이다.

$g = f^{-1} : A' \to A$는 전단사이고([[finite-set|유한집합]]의 (F3)), $X \subseteq A$이면 $g(f(X)) = X$, $X' \subseteq A'$이면 $f(g(X')) = X'$이다([[inverse-function|역관계와 역함수]]). 그래서 $\pi \in \mathcal{S}_k(A)$이면 $g_*(f_*(\pi)) = \pi$이고 $\pi' \in \mathcal{S}_k(A')$이면 $f_*(g_*(\pi')) = \pi'$이다. 첫째 등식에 의해 $f_*$는 단사이고 둘째 등식에 의해 전사이다.

$A$가 원소를 $n$개 가지면 전단사 $f : \{1, \dots, n\} \to A$가 있으므로, $f_*$와 (F4)에 의해 $|\mathcal{S}_k(A)| = S(n, k)$이다.

**(2)의 증명.** [[partition|분할]]의 진술에 의해 $\emptyset$의 분할은 $\emptyset$ 하나이고 그 조각은 $0$개이다. 따라서 $S(0, 0) = 1$이고 $k \ne 0$이면 $S(0, k) = 0$이다. $n \ge 1$이면 $\{1, \dots, n\}$의 원소 $1$이 드는 조각이 있으므로 분할은 공집합이 아니고, 조각이 $0$개인 분할은 없다. 곧 $S(n, 0) = 0$이다. 조각의 개수는 $0$ 이상이므로 $k < 0$이면 $S(n, k) = 0$이다. 크기가 같은 조각으로 나눈 유한집합의 (2)에 의해 조각의 개수는 $n$ 이하이므로 $k > n$이면 $S(n, k) = 0$이다.

**(3)의 증명.** $B = A \cup \{x\}$로 둔다. $\mathcal{S}_k(B)$의 원소 가운데 $\{x\}$를 조각으로 갖는 것 전체를 $\mathcal{U}$, 갖지 않는 것 전체를 $\mathcal{V}$라 하자.

(i) $\pi \in \mathcal{S}_{k-1}(A)$이면 $\pi \cup \{\{x\}\}$는 $B$의 분할이다. 조각은 모두 공집합이 아니고, $B$의 원소는 $\pi$의 조각이나 $\{x\}$에 들며, $x \notin A$이므로 $\{x\}$는 $\pi$의 어느 조각과도 만나지 않는다. 특히 $\{x\} \notin \pi$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 조각은 $k$개이다. 곧 $\pi \cup \{\{x\}\} \in \mathcal{U}$이다.

거꾸로 $\rho \in \mathcal{U}$이면 크기가 같은 조각으로 나눈 유한집합의 (1)에 의해 $\rho - \{\{x\}\}$는 $B - \{x\} = A$의 분할이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 조각이 $k - 1$개이다. $\pi \in \mathcal{S}_{k-1}(A)$이면 $(\pi \cup \{\{x\}\}) - \{\{x\}\} = \pi$이고, $\rho \in \mathcal{U}$이면 $(\rho - \{\{x\}\}) \cup \{\{x\}\} = \rho$이다. 그러므로 $\pi$에 $\pi \cup \{\{x\}\}$를 대응시키는 함수 $\mathcal{S}_{k-1}(A) \to \mathcal{U}$는 전단사이고, (1)과 (F4)에 의해 $|\mathcal{U}| = S(n, k - 1)$이다.

(ii) $k < 0$이면 (2)에 의해 $\mathcal{V} = \emptyset$이고 $S(n, k) = 0$이므로 $|\mathcal{V}| = 0 = k \cdot S(n, k)$이다. $k \ge 0$이라 하자.

$\rho \in \mathcal{V}$에 대하여 $d(\rho) = \{X - \{x\} : X \in \rho\}$로 둔다. $\rho$의 조각 가운데 $x$가 드는 것은 정확히 하나이고, 그것은 $\{x\}$가 아니므로 $x$ 말고도 원소를 갖는다. 나머지 조각에서는 $X - \{x\} = X$이다. 따라서 $X - \{x\}$는 모두 $A$의 공집합이 아닌 부분집합이다. $a \in A$가 드는 조각 $X$에 대하여 $a \in X - \{x\}$이다. $X, Y \in \rho$이고 $(X - \{x\}) \cap (Y - \{x\}) \ne \emptyset$이면 $X \cap Y \ne \emptyset$이므로 $X = Y$이다. 이것을 (나)라 하자. (1)의 증명에서와 같이 (나)에 의해 $d(\rho)$는 $A$의 분할이고, $X - \{x\} = Y - \{x\}$이면 $X = Y$이므로 $X$에 $X - \{x\}$를 대응시키는 함수 $\rho \to d(\rho)$는 전단사이다. 그래서 $d(\rho) \in \mathcal{S}_k(A)$이고, 함수 $d : \mathcal{V} \to \mathcal{S}_k(A)$를 얻는다.

$\pi \in \mathcal{S}_k(A)$라 하고, $d$의 $\pi$ 위의 섬유 $d^{-1}(\{\pi\})$의 원소가 $k$개임을 보이자. $Y \in \pi$에 대하여
$$
\pi_Y = (\pi - \{Y\}) \cup \{Y \cup \{x\}\}
$$
로 둔다. $\pi_Y$의 원소는 모두 공집합이 아니고 그 합집합은 $B$이며, $Z \in \pi - \{Y\}$이면 $Z \cap Y = \emptyset$이고 $x \notin Z$이므로 $Z \cap (Y \cup \{x\}) = \emptyset$이다. 곧 $\pi_Y$는 $B$의 분할이다. $x \in Y \cup \{x\}$이므로 $Y \cup \{x\} \notin \pi$이고, 조각은 $(k - 1) + 1 = k$개이다. $Y \ne \emptyset$이고 $x \notin Y$이므로 $Y \cup \{x\} \ne \{x\}$이고, $\pi$의 조각은 $x$를 갖지 않으므로 $\{x\} \notin \pi_Y$이다. 그래서 $\pi_Y \in \mathcal{V}$이고, 조각마다 $x$를 빼면 $d(\pi_Y) = \pi$이다.

$Y$에 $\pi_Y$를 대응시키는 함수 $\pi \to d^{-1}(\{\pi\})$는 전단사이다. 단사인 것은 $\pi_Y$의 조각 가운데 $x$가 드는 것이 $Y \cup \{x\}$이고 거기서 $x$를 빼면 $Y$가 되기 때문이다. 전사임을 보이자. $\rho \in \mathcal{V}$이고 $d(\rho) = \pi$라 하자. $x$가 드는 $\rho$의 조각을 $W$라 하고 $Y = W - \{x\} \in \pi$로 둔다. $Z \in \rho$이고 $Z \ne W$이면 $Z = Z - \{x\} \in \pi$이고, 위에서 보인 것에 의해 $Z - \{x\} \ne W - \{x\}$이므로 $Z \in \pi - \{Y\}$이다. 그러므로 $\rho \subseteq \pi_Y$이고 두 집합은 모두 원소를 $k$개 가지므로 유한집합의 부분집합의 (2)에 의해 $\rho = \pi_Y$이다.

따라서 모든 섬유가 원소를 $|\pi| = k$개 갖고, [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $|\mathcal{V}| = |\mathcal{S}_k(A)| \cdot k = k \cdot S(n, k)$이다.

(점화식) [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $B$는 원소를 $n + 1$개 갖는다. $\mathcal{S}_k(B)$는 만나지 않는 $\mathcal{U}$와 $\mathcal{V}$의 합집합이므로 (1)과 서로소인 합집합의 원소의 개수의 (1)에 의해 $S(n + 1, k) = |\mathcal{U}| + |\mathcal{V}| = S(n, k - 1) + k \cdot S(n, k)$이다.

**(4)의 증명.** 모두 $n$에 대한 [[mathematical-induction|수학적 귀납법]]이다.

$S(0, 0) = 1$이고, $S(n, n) = 1$이면 (3)과 (2)에 의해 $S(n + 1, n + 1) = S(n, n) + (n + 1) \cdot S(n, n + 1) = 1 + 0 = 1$이다.

(3)과 (2)에 의해 $S(1, 1) = S(0, 0) + 1 \cdot S(0, 1) = 1$이고, $n \ge 1$에서 $S(n, 1) = 1$이면 $S(n + 1, 1) = S(n, 0) + 1 \cdot S(n, 1) = 0 + 1 = 1$이다.

(2)에 의해 $S(1, 2) = 0 = 2^0 - 1$이다. $n \ge 1$에서 $S(n, 2) = 2^{n-1} - 1$이면 $S(n + 1, 2) = S(n, 1) + 2 \cdot S(n, 2) = 1 + 2 \cdot 2^{n-1} - 2 = 2^n - 1$이다.

(2)에 의해 $S(1, 0) = 0$이고 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(1, 2) = 0$이다. $n \ge 1$에서 $S(n, n - 1) = C(n, 2)$이면 $S(n + 1, n) = S(n, n - 1) + n \cdot S(n, n) = C(n, 2) + n$이고, $n = C(n, 1)$이므로 파스칼 규칙에 의해 이것은 $C(n + 1, 2)$이다.
:::

## 예시와 반례

:::example[원소가 넷인 집합을 둘로 나누기]
$\{1, 2, 3, 4\}$의 분할 가운데 조각이 둘인 것을 모두 적어 봅니다.

- 한 원소가 혼자인 것 넷: $\{\{1\}, \{2, 3, 4\}\}$, $\{\{2\}, \{1, 3, 4\}\}$, $\{\{3\}, \{1, 2, 4\}\}$, $\{\{4\}, \{1, 2, 3\}\}$
- 둘씩 나뉜 것 셋: $\{\{1, 2\}, \{3, 4\}\}$, $\{\{1, 3\}, \{2, 4\}\}$, $\{\{1, 4\}, \{2, 3\}\}$

모두 $7$개이고 (4)의 $2^3 - 1 = 7$과 같습니다. 이 일곱을 $x = 4$로 두고 (3)처럼 나누면, $\{4\}$가 조각인 것은 $\{\{4\}, \{1, 2, 3\}\}$ 하나이고 나머지 여섯은 $\{1, 2, 3\}$을 둘로 나눈 분할 셋마다 $4$를 넣을 조각을 둘 가운데 하나 고른 것입니다. 곧 $S(4, 2) = S(3, 1) + 2 \cdot S(3, 2) = 1 + 2 \cdot 3 = 7$입니다.
:::

:::example[원소가 넷인 집합을 셋으로 나누기]
$S(4, 3) = C(4, 2) = 6$인 까닭을 직접 볼 수 있습니다. 원소 넷을 조각 셋으로 나누면 한 조각만 원소가 둘이고 나머지는 혼자입니다. 그래서 분할은 함께 있을 두 원소를 고르는 것으로 정해지고, 고르는 방법은 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$, $\{3, 4\}$의 여섯입니다.
:::

:::counterexample[이름이 있는 상자에 담는 셈]
원소 $1$, $2$를 두 상자에 담는 방법을 세면 $S(2, 2)$가 되지 않습니다. 상자에 '왼쪽', '오른쪽'이라는 이름이 있으면 $1$을 왼쪽에, $2$를 오른쪽에 담는 것과 그 반대가 다른 방법이고, 둘 다 왼쪽에 담아 오른쪽이 비는 것도 방법입니다. 이렇게 세면 $2^2 = 4$입니다. 분할에서는 조각에 이름이 없고 빈 조각이 없으므로 $\{\{1\}, \{2\}\}$ 하나뿐이고 $S(2, 2) = 1$입니다.
:::

## 확인 질문

:::check[점화식으로 S(6, 3)을 구하라.]
(4)에 의해 $S(5, 2) = 2^4 - 1 = 15$입니다. $S(4, 2) = 2^3 - 1 = 7$, $S(4, 3) = C(4, 2) = 6$이므로 $S(5, 3) = S(4, 2) + 3 \cdot S(4, 3) = 7 + 18 = 25$입니다. 따라서 $S(6, 3) = S(5, 2) + 3 \cdot S(5, 3) = 15 + 75 = 90$입니다.
:::

:::check[원소가 여섯인 집합의 분할 가운데 조각이 다섯인 것은 몇 개인가? 점화식을 쓰지 말고 답하라.]
(4)에 의해 $S(6, 5) = C(6, 2) = 15$개입니다. 조각이 다섯이면 원소가 둘인 조각이 하나이고 나머지 네 조각은 원소가 하나이므로, 함께 있을 두 원소를 고르는 방법의 수와 같습니다.
:::
