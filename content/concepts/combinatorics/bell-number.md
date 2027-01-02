---
title: 벨 수
title_en: Bell Numbers
aliases: [집합의 분할의 총수, 동치관계의 개수, 벨 수의 점화식, Bell number, number of partitions of a set, number of equivalence relations]
kind: theorem
field: combinatorics
msc: ["05A18", "11B73"]
level: undergrad
summary: 원소가 n 개인 집합의 분할 전체의 수를 벨 수 Bell(n)이라 하고, 이것이 제2종 스털링 수 S(n, k)를 k 에 대해 모두 더한 수이며 그 집합 위의 동치관계의 수와 같다는 것, 새 원소와 같은 조각에 들지 않는 원소의 집합으로 나누어 얻는 점화식 Bell(n + 1) = Σ C(n, k)Bell(k)를 증명한다.
requires: [set, subset, set-operations, cartesian-product, power-set, function, injective-surjective-bijective, relation, equivalence-relation, equivalence-class, equivalence-classes-form-a-partition, partition, partition-into-equal-blocks, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-groups, finite-sums-in-a-ring, binomial-coefficient, sum-over-a-finite-set, counting-by-fibres, number-of-functions, number-of-subsets-of-given-size, stirling-number-of-the-second-kind]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.4 Bell numbers, p.21–26 (정의와 Example 1.4.2, Theorem 1.4.3, p.22, Example 1.4.4, p.23, Exercises 1.4 의 1번과 4번, p.26); 1.8 Stirling numbers, Exercises 1.8 의 7번, p.42"
    checked: original
    note: "출처는 원소가 n 개인 집합의 분할의 수를 B_n 으로 쓰고 편의를 위해 B_0 = 1 로 둔다. 이 항목에서는 공집합의 분할이 공집합 하나이므로 Bell(0) = 1 이 정의에서 나온다. Theorem 1.4.3 은 n + 1 이 드는 조각의 크기가 k + 1 인 분할을 세어 C(n, k)B_{n−k} 의 합을 얻고 이항계수의 대칭으로 고쳐 쓴다. 이 항목의 (3)은 같은 나눔을 그 조각의 여집합으로 적어 처음부터 C(n, k)Bell(k)를 얻는다. 출처는 동치관계의 동치류가 분할을 이룬다고 적고(p.22), 분할마다 그것을 동치류로 갖는 동치관계가 하나뿐이라는 것을 1번 연습문제로 둔다. 이것이 (2)이다. 4번 연습문제는 n > 0 에서 B_n 이 S(n, k)의 합이라고 적는다. 1.8절의 7번 연습문제는 S(n, k)를 C(n − 1, i)S(i, k − 1)의 합으로 적는 등식을 증명하라고 한다. 조각의 수를 정해 두고 (3)과 같은 나눔으로 세는 식이다. 예시 '점화식으로 다섯까지'는 Example 1.4.4 와 같은 계산을 한 칸 더 한 것이고, 예시 '원소가 셋인 집합의 분할과 동치관계'의 분할 다섯은 Example 1.4.2 와 같은 대상이다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Combinatorics/Enumerative/Bell.lean:190–207 (Nat.bell, bell_succ, bell_succ')"
    checked: original
    note: "출처는 C(n, i)와 번호 n − i 인 벨 수의 곱의 합으로 벨 수를 재귀적으로 정의한다. 파일 머리의 글은 Nat.bell n 이 원소가 n 개인 집합의 분할의 수라고 적고, 할 일에 'Prove that it actually counts the number of partitions as indicated.' 를 둔다. 할 일의 괄호 안의 말은 조각의 크기까지 정한 수 Multiset.bell 에 관한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
집합, 부분집합, 합집합과 차집합, 곱집합, 멱집합, 함수, 전단사는 [[set|집합]], [[subset|부분집합]], [[set-operations|집합 연산]], [[cartesian-product|곱집합]], [[power-set|멱집합]], [[function|함수]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 유한집합은 [[finite-set|유한집합]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 집합의 분할은 [[partition|분할]]의 것, 조각은 [[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 것이고, 제2종 스털링 수 $S(n, k)$는 [[stirling-number-of-the-second-kind|제2종 스털링 수]]의 것이다. 집합 위의 관계는 [[relation|관계]], 동치관계는 [[equivalence-relation|동치관계]], 동치류는 [[equivalence-class|동치류]]의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. 합의 기호 $\sum_{k=0}^{n}$은 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다.

**벨 수.** 집합 $A$의 분할 전체의 집합을 $\mathcal{S}(A) = \{\pi \in \mathscr{P}(\mathscr{P}(A)) : \pi\text{는 } A\text{의 분할}\}$로 쓴다. $0$ 이상인 정수 $n$에 대하여
$$
\operatorname{Bell}(n) = |\mathcal{S}(\{1, \dots, n\})|
$$
을 **벨 수**(Bell number)라 한다. 아래 (1)에 의해 이 수가 정해진다.

다음이 성립한다. 아래에서 $n$은 $0$ 이상인 정수이다.

1. (스털링 수의 합) $A$가 원소를 $n$개 갖는 집합이면 $\mathcal{S}(A)$는 유한집합이고
   $$
   \begin{aligned}
   |\mathcal{S}(A)| &= \operatorname{Bell}(n) \\
   &= \sum_{k=0}^{n} S(n, k)
   \end{aligned}
   $$
   이다. 특히 $\operatorname{Bell}(0) = 1$이다.
2. (동치관계의 수) $A$가 집합이라 하자. $A$ 위의 동치관계 $R$에 그 동치류 전체의 집합을 대응시키는 함수는 $A$ 위의 동치관계 전체의 집합에서 $\mathcal{S}(A)$로의 전단사이다. 그 역함수는 분할 $\pi$에 관계
   $$
   \begin{aligned}
   E_\pi = \{(x, y) \in {}&A \times A : \\
   &x \in X,\ y \in X\text{인} \\
   &X \in \pi\text{가 있다}\}
   \end{aligned}
   $$
   를 대응시킨다. 따라서 $A$가 원소를 $n$개 가지면 $A$ 위의 동치관계는 $\operatorname{Bell}(n)$개이다.
3. (점화식)
   $$
   \begin{aligned}
   &\operatorname{Bell}(n + 1) \\
   &\quad = \sum_{k=0}^{n} C(n, k)\, \operatorname{Bell}(k)
   \end{aligned}
   $$
   이다.

기호 $E_\pi$는 이 항목 안에서 쓰는 이름이다.
:::

:::english
Sets, subsets, unions and set differences, Cartesian products, power sets, functions and bijections are as in the entries on sets, subsets, set operations, Cartesian products, power sets, functions, and injections, surjections and bijections. Finite sets are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. Partitions of a set are as in the entry on partitions, blocks are as in the entry on finite sets divided into blocks of equal size, and Stirling numbers of the second kind $S(n, k)$ are as in the entry on them. Relations on a set, equivalence relations and equivalence classes are as in the entries on relations, equivalence relations and equivalence classes. Binomial coefficients $C(n, k)$ are as in the entry on binomial coefficients. The symbol $\sum_{k=0}^{n}$ is the finite sum in a ring taken in the additive group $(\mathbb{Z}, +)$ (by (1) of the entry on groups of numbers).

**Bell numbers.** The set of all partitions of a set $A$ is written $\mathcal{S}(A) = \{\pi \in \mathscr{P}(\mathscr{P}(A)) : \pi \text{ is a partition of } A\}$. For an integer $n \ge 0$, the number
$$
\operatorname{Bell}(n) = |\mathcal{S}(\{1, \dots, n\})|
$$
is called a **Bell number**. It is defined by (1) below.

The following hold. Below, $n$ is an integer at least $0$.

1. (Sum of Stirling numbers) If $A$ is a set with $n$ elements, then $\mathcal{S}(A)$ is a finite set and
   $$
   \begin{aligned}
   |\mathcal{S}(A)| &= \operatorname{Bell}(n) \\
   &= \sum_{k=0}^{n} S(n, k).
   \end{aligned}
   $$
   In particular $\operatorname{Bell}(0) = 1$.
2. (Number of equivalence relations) Let $A$ be a set. The function sending an equivalence relation $R$ on $A$ to the set of all its equivalence classes is a bijection from the set of all equivalence relations on $A$ to $\mathcal{S}(A)$. Its inverse sends a partition $\pi$ to the relation
   $$
   \begin{aligned}
   E_\pi = \{(x, y) \in {}&A \times A : \\
   &x, y \in X \text{ for} \\
   &\text{some } X \in \pi\}.
   \end{aligned}
   $$
   Hence if $A$ has $n$ elements, there are $\operatorname{Bell}(n)$ equivalence relations on $A$.
3. (Recurrence)
   $$
   \begin{aligned}
   &\operatorname{Bell}(n + 1) \\
   &\quad = \sum_{k=0}^{n} C(n, k)\, \operatorname{Bell}(k).
   \end{aligned}
   $$

The symbol $E_\pi$ is used only in this entry.
:::

## 직관

세 사람 $a$, $b$, $c$가 몇 모둠이든 마음대로 모둠을 만드는 방법은 한 모둠 $1$가지, 두 모둠 $3$가지, 세 모둠 $1$가지로 모두 $5$가지입니다. 모둠의 수를 정하지 않고 모두 센 것이 벨 수이므로 $\operatorname{Bell}(3) = 1 + 3 + 1 = 5$입니다.

[[equivalence-relation|동치관계]]는 "같은 것으로 보겠다"는 약속이고, 그 약속을 지키면 원소들이 서로 같은 것끼리 무더기로 나뉩니다. 거꾸로 무더기를 먼저 만들고 "같은 무더기에 있으면 같은 것으로 본다"고 하면 동치관계가 됩니다. (2)는 이 두 일이 서로를 되돌린다는 것입니다. 그래서 벨 수는 원소 $n$개를 "같은 것으로 보는" 방법의 수이기도 합니다.

점화식 (3)은 새로 온 사람 $x$의 눈으로 셉니다. 먼저 $x$와 **다른** 모둠에 있을 사람 $k$명을 고릅니다($C(n, k)$가지). 남은 사람은 모두 $x$와 한 모둠이고, 고른 $k$명은 자기들끼리 아무렇게나 모둠을 만듭니다($\operatorname{Bell}(k)$가지). $k$가 $0$이면 모두 $x$와 한 모둠이고, $k$가 $n$이면 $x$가 혼자입니다.

처음 몇 값은 다음과 같습니다.

| $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
|---|---|---|---|---|---|---|---|---|
| $\operatorname{Bell}(n)$ | $1$ | $1$ | $2$ | $5$ | $15$ | $52$ | $203$ | $877$ |

벨 수는 뒤의 강의 "부분순서집합과 매트로이드"의 [[partition-lattice|분할의 순서격자]]의 원소의 개수이기도 합니다.

## 증명

:::idea
(1)은 분할을 조각의 개수로 나누어 센다. (2)는 동치관계와 분할을 오가는 두 함수가 서로를 되돌린다는 것을 확인한다. (3)은 새 원소 $x$가 드는 조각의 여집합 $T$로 분할을 나눈다. 그 조각을 떼면 $T$의 분할이 남고, $T$의 분할에 그 조각을 붙이면 되돌아온다.
:::

:::hint
(2)에서 $x$가 드는 조각을 $X$라 하면 $E_\pi$의 $x$를 포함하는 동치류는 무엇입니까? 조각이 서로 만나지 않는다는 것을 어디에 쓰는지 보세요.
:::

:::hint
(3)에서 $x$가 드는 조각을 크기로 나누지 말고, 그 조각에 들지 않는 원소의 집합 $T \subseteq A$ 하나하나로 나누세요.
:::

:::proof
**(1)의 증명.** $A$가 원소를 $n$개 갖는다고 하자. [[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 (2)에 의해 $\pi \in \mathcal{S}(A)$이면 $|\pi| \in \{0, \dots, n\}$이다. $\pi$에 $|\pi|$를 대응시키는 함수 $\mathcal{S}(A) \to \{0, \dots, n\}$의 $k$ 위의 섬유는 [[stirling-number-of-the-second-kind|제2종 스털링 수]]의 $\mathcal{S}_k(A)$이고, 그 항목의 (1)에 의해 원소를 $S(n, k)$개 갖는 유한집합이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)와 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 $\mathcal{S}(A)$는 유한집합이고 $|\mathcal{S}(A)| = \sum_{k=0}^{n} S(n, k)$이다. $A = \{1, \dots, n\}$으로 두면 이 수가 $\operatorname{Bell}(n)$이다. 특히 $\operatorname{Bell}(0) = S(0, 0) = 1$이다.

**(2)의 증명.** $R$이 $A$ 위의 동치관계이면 [[equivalence-classes-form-a-partition|동치류 전체는 분할을 이룬다]]에 의해 동치류 전체의 집합 $\pi_R$은 $\mathcal{S}(A)$의 원소이다.

$\pi \in \mathcal{S}(A)$라 하자. $E_\pi$는 동치관계이다. $x \in A$이면 $x$가 드는 조각이 있으므로 $(x, x) \in E_\pi$이다. $(x, y) \in E_\pi$이면 정의가 $x$와 $y$에 대하여 대칭이므로 $(y, x) \in E_\pi$이다. $(x, y), (y, z) \in E_\pi$이면 $x, y \in X$이고 $y, z \in Y$인 $X, Y \in \pi$가 있고, $y \in X \cap Y$이므로 $X = Y$이며, 따라서 $(x, z) \in E_\pi$이다.

$\pi_{E_\pi} = \pi$이다. $x \in A$가 드는 조각은 정확히 하나이므로 그것을 $X$라 하면, $(y, x) \in E_\pi$인 것은 정확히 $y \in X$일 때이다. 곧 $E_\pi$의 $x$를 포함하는 동치류는 $X$이다. 따라서 동치류는 모두 $\pi$의 조각이고, $\pi$의 조각은 공집합이 아니므로 모두 그 원소의 동치류이다.

$R$이 동치관계이면 $E_{\pi_R} = R$이다. $(x, y) \in R$이면 $x$와 $y$는 모두 $y$를 포함하는 동치류 $[y]$의 원소이므로($R$의 반사성) $(x, y) \in E_{\pi_R}$이다. 거꾸로 $(x, y) \in E_{\pi_R}$이면 $x, y \in [a]$인 $a \in A$가 있어 $(x, a) \in R$이고 $(y, a) \in R$이다. 대칭성과 추이성에 의해 $(x, y) \in R$이다.

그러므로 $R$에 $\pi_R$을 대응시키는 함수와 $\pi$에 $E_\pi$를 대응시키는 함수는 어느 차례로 이어도 항등함수이고, 둘은 서로 역인 전단사이다. $A$가 원소를 $n$개 가지면 (1)과 [[finite-set|유한집합]]의 (F4)에 의해 $A$ 위의 동치관계는 $\operatorname{Bell}(n)$개이다.

**(3)의 증명.** $A = \{1, \dots, n\}$, $x = n + 1$, $B = A \cup \{x\} = \{1, \dots, n + 1\}$로 둔다. $\rho \in \mathcal{S}(B)$에서 $x$가 드는 조각은 정확히 하나이다. 그것을 $W_\rho$라 하고 $p(\rho) = B - W_\rho$로 둔다. $x \in W_\rho$이므로 $p(\rho) \subseteq A$이고, 함수 $p : \mathcal{S}(B) \to \mathscr{P}(A)$를 얻는다.

$T \subseteq A$라 하고 $T$ 위의 섬유 $p^{-1}(\{T\})$를 세자. $p(\rho) = T$이면 $W_\rho = B - T$이고, 크기가 같은 조각으로 나눈 유한집합의 (1)에 의해 $\rho - \{B - T\}$는 $B - (B - T) = T$의 분할이다. 거꾸로 $\pi \in \mathcal{S}(T)$이면 $\pi \cup \{B - T\}$는 $B$의 분할이다. $B - T$는 $x$를 원소로 가지므로 공집합이 아니고, $\pi$의 조각은 $T$의 부분집합이므로 $B - T$와 만나지 않으며, $B$의 원소는 $T$나 $B - T$에 든다. 이 분할에서 $x$가 드는 조각은 $B - T$이므로 $p$의 값은 $B - (B - T) = T$이다. $B - T \notin \pi$이므로 붙인 조각을 다시 떼면 $\pi$가 되고, $\rho$에서 뗀 조각을 다시 붙이면 $\rho$가 된다. 따라서 $\rho$에 $\rho - \{B - T\}$를 대응시키는 함수 $p^{-1}(\{T\}) \to \mathcal{S}(T)$는 전단사이다. $T$는 유한집합이므로([[subset-of-finite-set|유한집합의 부분집합]]의 (1)) (1)에 의해 이 섬유의 원소는 $\operatorname{Bell}(|T|)$개이다.

[[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $\mathscr{P}(A)$는 유한집합이므로 섬유로 나누어 세기의 (2)에 의해
$$
\operatorname{Bell}(n + 1) = \sum_{T \in \mathscr{P}(A)} \operatorname{Bell}(|T|)
$$
이다. $T$를 $|T| = k \in \{0, \dots, n\}$에 따라 나누면 [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)과 (4)의 (iv), 원소의 개수가 정해진 부분집합의 개수의 (1)과 (4)에 의해 이 합은 $\sum_{k=0}^{n} C(n, k)\, \operatorname{Bell}(k)$이다.
:::

## 예시와 반례

:::example[원소가 셋인 집합의 분할과 동치관계]
$A = \{1, 2, 3\}$의 분할 다섯과 그에 대응하는 동치관계의 순서쌍의 개수를 적습니다.

- $\{\{1\}, \{2\}, \{3\}\}$: $(1, 1)$, $(2, 2)$, $(3, 3)$의 $3$개
- $\{\{1, 2\}, \{3\}\}$: 위의 셋에 $(1, 2)$, $(2, 1)$을 더한 $5$개
- $\{\{1, 3\}, \{2\}\}$: 위의 셋에 $(1, 3)$, $(3, 1)$을 더한 $5$개
- $\{\{2, 3\}, \{1\}\}$: 위의 셋에 $(2, 3)$, $(3, 2)$를 더한 $5$개
- $\{\{1, 2, 3\}\}$: $A \times A$의 $9$개 모두

$A$ 위의 관계는 $2^9 = 512$개이지만 그 가운데 동치관계는 이 다섯뿐입니다.
:::

:::example[점화식으로 다섯까지]
$\operatorname{Bell}(0) = 1$에서 시작해 (3)을 되풀이하면
$$
\begin{aligned}
\operatorname{Bell}(1) &= 1 \cdot 1 = 1, \\
\operatorname{Bell}(2) &= 1 \cdot 1 + 1 \cdot 1 = 2, \\
\operatorname{Bell}(3) &= 1 \cdot 1 + 2 \cdot 1 + 1 \cdot 2 \\
&= 5, \\
\operatorname{Bell}(4) &= 1 \cdot 1 + 3 \cdot 1 + 3 \cdot 2 \\
&\quad + 1 \cdot 5 = 15, \\
\operatorname{Bell}(5) &= 1 \cdot 1 + 4 \cdot 1 + 6 \cdot 2 \\
&\quad + 4 \cdot 5 + 1 \cdot 15 = 52
\end{aligned}
$$
입니다. (1)로 세어도 $\operatorname{Bell}(5) = 0 + 1 + 15 + 25 + 10 + 1 = 52$입니다.
:::

:::counterexample[대칭성과 추이성만 갖는 관계]
$A = \{1, 2, 3\}$ 위의 관계 $R = \{(1, 1), (1, 2), (2, 1), (2, 2)\}$는 대칭적이고 추이적이지만 $(3, 3)$이 없어 반사적이지 않습니다. $\{1, 2\}$만으로는 $3$이 드는 조각이 없으므로 $A$의 분할이 되지 않습니다. 그래서 대칭적이고 추이적인 관계를 모두 세면 $\operatorname{Bell}(3) = 5$보다 많아집니다.
:::

## 확인 질문

:::check[Bell(6)을 점화식으로 구하라.]
$C(5, k)$는 차례로 $1, 5, 10, 10, 5, 1$이므로 $1 \cdot 1 + 5 \cdot 1 + 10 \cdot 2 + 10 \cdot 5 + 5 \cdot 15 + 1 \cdot 52 = 1 + 5 + 20 + 50 + 75 + 52 = 203$입니다.
:::

:::check[{1, 2, 3, 4, 5} 위의 동치관계 가운데 1 과 2 를 같은 것으로 보는 것은 몇 개인가?]
(2)에 의해 $1$과 $2$가 같은 조각에 있는 분할을 세면 됩니다. 그런 분할에서는 $1$과 $2$가 늘 함께 다니므로 $2$를 지워도 빈 조각이 생기지 않고 $\{1, 3, 4, 5\}$의 분할이 되며, 거꾸로 $\{1, 3, 4, 5\}$의 분할에서 $1$이 드는 조각에 $2$를 넣으면 되돌아옵니다. 따라서 $\operatorname{Bell}(4) = 15$개입니다.
:::
