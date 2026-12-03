---
title: 점화식으로 세기
title_en: Counting with Recurrences
aliases: [1과 2로 된 순서 있는 합, 띠 깔기, 정사각형과 도미노로 띠 깔기, 연속한 두 1이 없는 비트열, 피보나치 수로 세기, ordered sums of ones and twos, tilings with squares and dominoes, bit strings with no two consecutive ones]
kind: proposition
field: combinatorics
msc: ["05A15"]
level: undergrad
summary: 1과 2로 된 n의 순서 있는 합과, 연속한 두 1이 없는 길이 n인 비트열을 마지막 항으로 나누어 세면 개수가 피보나치 점화식을 만족하고, 처음 두 개수를 맞추어 각각 F(n+1), F(n+2)개임을 보인다. 교란순열의 개수도 처음 두 값과 점화식으로 하나로 정해진다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, mathematical-induction, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, ring, ring-examples, finite-sums-in-a-ring, counting-by-fibres, number-of-functions, derangement, two-term-recurrence, fibonacci-numbers]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "4.4 Exponential Sequences, 소절 Section Preview, Investigate! (source/sec_seq-exponential.ptx:31–50); 4.4 Additional Exercises 의 6, 7번, source/exercises/seq-exponential.ptx:124–207; 4.1 Describing Sequences, Additional Exercises 의 13, 14, 16번, source/exercises/seq-basics.ptx:312–333, 335–383, 437–450"
    checked: original
    note: "4.4절 Section Preview 의 Investigate!(31–50)는 1 × 1 정사각형과 1 × 2 도미노로 1 × 15 띠를 만드는 방법의 수를 묻고, 그 힌트(45–49)는 1 × 3, 1 × 4 띠와 1 × 5 띠의 관계로 점화식을 세우라고 한다. 이 블록(31–50)은 문제와 힌트로 이루어져 있다. (1)은 이 띠 깔기를 1 과 2 의 순서 있는 합으로 형식화하고 마지막 조각으로 나누어 센다. 4.4 Additional Exercises 의 6번(124–182)은 정사각형이 4 가지 색, 도미노가 5 가지 색일 때의 점화식 a_n = 4a_{n−1} + 5a_{n−2} 를 풀이에 적고, 7번(184–207)은 2 가지 색과 3 가지 색일 때의 점화식을 구하게 한다. 4.1 Additional Exercises 의 14번(335–383)은 길이 l, 1 의 개수 k 인 비트열 가운데 l + k = 11 인 것을 세게 하고 그 합이 n 인 비트열의 개수의 점화식을 구하게 한다. 0 을 1 로, 1 을 2 로 바꾸면 이것은 (1)의 T_n 의 원소와 같은 대상이다. 13번(312–333)은 2 바로 뒤에 0 이 오지 않는 세 글자 열의 개수 G_n 의 점화식을 구하게 하고, 그 힌트(328–332)는 마지막 글자로 경우를 나누라고 한다. (2)의 증명과 같은 발상이다. 16번(437–450)은 2 × n 판을 1 × 2 도미노로 까는 방법의 수 t_n 의 점화식을 구하게 한다. 예시 '연속한 두 1이 없는 길이 4인 비트열'은 13번과 같은 방법(마지막 글자로 나누기)을 쓴다. 6번은 수열을 a_1, a_2, … 로 적는다. 이 항목은 빈 열을 T_0 의 원소로 두어 |T_0| = 1 을 정의에서 얻는다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.3 Binomial coefficients, Exercises 1.3 의 9, 10번, p.20; 2.2 Forbidden Position Permutations, D_n = (n − 1)(D_{n−1} + D_{n−2}) 의 문단, p.50; 3.4 Recurrence Relations, 첫 문단, p.62, 교란순열의 두 점화식, p.63, Exercises 3.4 의 8번, p.65; 3.3 Partitions of Integers, Definition 3.3.1 과 그 뒤 문단, p.59"
    checked: original
    note: "Exercises 1.3 의 10번은 n ≥ 0 에 대하여 n 을 1 과 2 의 순서 있는 합으로 쓰는 방법의 수를 구하게 하고 n = 4 의 다섯 가지 1 + 1 + 1 + 1, 2 + 1 + 1, 1 + 2 + 1, 1 + 1 + 2, 2 + 2 를 든다. (1)의 T_n 과 같은 대상이고, 예시 '1과 2로 된 5의 순서 있는 합'은 같은 것을 n = 5 에서 늘어놓는다. 9번은 파스칼 삼각형의 비스듬한 대각선의 합에 대한 추측을 세우고 증명하게 한다. 2.2절(p.50)은 D_n = (n − 1)(D_{n−1} + D_{n−2}) 를 셈 논증으로 얻고 D_0 = 1, D_1 = 0 에서 시작해 D_2 = 1, D_3 = 2 를 계산한다. (3)은 같은 점화식을 교란순열과 그 개수 항목의 (3)에서 인용하고, 처음 두 값과 함께 수열을 하나로 정한다는 것을 두 항으로 정하는 점화식의 (2)로 보인다. 3.4절 첫 문단(p.62)은 점화식이 수열을 하나로 정하려면 처음 값 몇 개를 정해야 한다고 적고, p.63 에서 교란순열의 두 점화식을 D_1 = 0 과 D_1 = 0, D_2 = 1 에서 시작하는 꼴로 다시 적는다. Exercises 3.4 의 8번(p.65)은 높이 2 인 빨간 깃발과 높이 1 인 파란 깃발, 노란 깃발로 높이 n 인 깃대를 채우는 방법의 점화식을 구하고 풀게 한다. 3.3절의 Definition 3.3.1(p.59)은 양의 정수 n 의 분할을 합이 n 인 양의 정수의 중복집합으로 정의하고, 그 뒤 문단은 빈 합을 0 으로 보는 관례로 p_0 = 1 로 둔다. 반례 '순서를 따지지 않는 1과 2의 합'은 부분이 1 과 2 뿐인 분할을 센 것이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(|T_5| = 8 = F_6, |B_4| = 8 = F_6 재계산, n = 0 경계). 독립 검토 없음."
added: 2026-12-03
---

:::statement
집합, 부분집합, 합집합, 곱집합과 순서쌍, 함수와 그 같음, 정의역, 전단사는 [[set]], [[subset]], [[set-operations|집합 연산]], [[cartesian-product|곱집합]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이고, 제한 $f|_X$는 [[adding-or-removing-an-element]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 함수 전체의 집합 $B^A$와 길이 $n$인 열은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. $0$ 이상인 정수의 집합 $\mathbb{Z}_{\ge 0}$과 함수 $x : \mathbb{Z}_{\ge 0} \to X$의 값 $x_n$은 [[two-term-recurrence|두 항으로 정하는 점화식]]의 것이고, 합의 기호 $\sum_{j=1}^{k}$는 환 $\mathbb{Z}$([[ring-examples|환의 예]]의 (1))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다. 피보나치 수 $F_n$은 [[fibonacci-numbers|피보나치 수]]의 것이고, 교란순열의 개수 $d_n$은 [[derangement|교란순열과 그 개수]]의 것이다.

1. (1과 2로 된 순서 있는 합) $n$이 $0$ 이상인 정수라 하자. $\mathbb{Z} \times \mathbb{Z}$의 부분집합 $w$로서, 어떤 $0$ 이상인 정수 $k$에 대하여 $w$가 $\{1, \dots, k\}$에서 $\{1, 2\}$로의 함수이고
   $$
   \sum_{j=1}^{k} w(j) = n
   $$
   인 것을 **1과 2로 된 $n$의 순서 있는 합**(ordered sum of ones and twos)이라 하고, 그 전체의 집합을 $T_n$으로 쓴다. 이 $k$를 $w$의 **길이**라 하고, $k \ge 1$이면 $w(k)$를 $w$의 **마지막 항**이라 한다.
   - (i) (길이) $T_n$의 원소의 길이는 하나로 정해지고 $n$ 이하이다. 더 일반적으로 $k \ge 0$이 정수이고 $u : \{1, \dots, k\} \to \{1, 2\}$가 함수이면 $k \le \sum_{j=1}^{k} u(j)$이다.
   - (ii) (처음 두 집합) $T_0 = \{\emptyset\}$이고 $T_1 = \{\{(1, 1)\}\}$이다. 곧 $T_0$의 원소는 길이가 $0$인 빈 함수 하나뿐이고, $T_1$의 원소는 길이가 $1$이고 $1$에서의 값이 $1$인 함수 하나뿐이다.
   - (iii) (마지막 항으로 나누기) $n \ge 0$이라 하자. $T_{n+2}$의 원소의 길이는 $1$ 이상이다. $T_{n+2}$의 원소 $w$의 길이를 $k$라 할 때 $w$에 $w|_{\{1, \dots, k-1\}}$을 대응시키면, 이 대응은 마지막 항이 $1$인 $T_{n+2}$의 원소 전체에서 $T_{n+1}$로의 전단사이고, 마지막 항이 $2$인 $T_{n+2}$의 원소 전체에서 $T_n$으로의 전단사이다. 거꾸로 $e \in \{1, 2\}$이고 $v \in T_{n+2-e}$의 길이가 $k'$이면 $v \cup \{(k' + 1, e)\}$는 $T_{n+2}$의 원소이고 그 길이는 $k' + 1$, 마지막 항은 $e$이다.
   - (iv) (개수) 모든 $T_n$은 유한집합이고, $|T_0| = |T_1| = 1$이며 $0$ 이상인 모든 정수 $n$에서 $|T_{n+2}| = |T_{n+1}| + |T_n|$이다. 따라서 $0$ 이상인 모든 정수 $n$에서
      $$
      |T_n| = F_{n+1}
      $$
      이다.
2. (연속한 두 1이 없는 비트열) $n$이 $0$ 이상인 정수라 하자. $\{0, 1\}$의 원소의 길이 $n$인 열, 곧 $\{0, 1\}^{\{1, \dots, n\}}$의 원소를 길이 $n$인 **비트열**(bit string)이라 한다. 길이 $n$인 비트열 $w$가 **연속한 두 1이 없다**는 것은 정확히 $1 \le j \le n - 1$인 모든 정수 $j$에서 $w(j) = 0$이거나 $w(j + 1) = 0$일 때이다. 연속한 두 1이 없는 길이 $n$인 비트열 전체의 집합을 $B_n$으로 쓴다.
   - (i) (처음 두 집합) $B_0 = \{\emptyset\}$이고, $B_1 = \{0, 1\}^{\{1\}} = \{\{(1, 0)\}, \{(1, 1)\}\}$이다.
   - (ii) (마지막 비트로 나누기) $n \ge 0$이라 하자. $w \in B_{n+2}$이고 $w(n + 2) = 1$이면 $w(n + 1) = 0$이다. $w$에 $w|_{\{1, \dots, n+1\}}$을 대응시키는 함수는 $\{w \in B_{n+2} : w(n + 2) = 0\}$에서 $B_{n+1}$로의 전단사이고, $w$에 $w|_{\{1, \dots, n\}}$을 대응시키는 함수는 $\{w \in B_{n+2} : w(n + 2) = 1\}$에서 $B_n$으로의 전단사이다.
   - (iii) (개수) 모든 $B_n$은 유한집합이고, $|B_0| = 1$, $|B_1| = 2$이며 $0$ 이상인 모든 정수 $n$에서 $|B_{n+2}| = |B_{n+1}| + |B_n|$이다. 따라서 $0$ 이상인 모든 정수 $n$에서
      $$
      |B_n| = F_{n+2}
      $$
      이다.
3. (교란순열의 개수) 교란순열과 그 개수 항목의 (3)에 의해 $d_0 = 1$, $d_1 = 0$이고 $0$ 이상인 모든 정수 $n$에서 $d_{n+2} = (n + 1)(d_{n+1} + d_n)$이다. $n$에서의 값이 $d_n$인 함수 $\mathbb{Z}_{\ge 0} \to \mathbb{Z}$는, 함수 $x : \mathbb{Z}_{\ge 0} \to \mathbb{Z}$로서 $x_0 = 1$, $x_1 = 0$이고 $0$ 이상인 모든 정수 $n$에서
   $$
   x_{n+2} = (n + 1)(x_{n+1} + x_n)
   $$
   인 것 가운데 하나뿐인 함수이다.

증명과 예시에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z8), (L1)–(L3)을, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, unions, Cartesian products and ordered pairs, functions and their equality, domains and bijections are as in the entries on sets, subsets, set operations, Cartesian products, functions, and injections, surjections and bijections, and the restriction $f|_X$ is that of the entry on adding or removing an element. Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. The set of all functions $B^A$ and sequences of length $n$ are as in the entry on the number of functions and the number of subsets. The set $\mathbb{Z}_{\ge 0}$ of integers at least $0$ and the value $x_n$ of a function $x : \mathbb{Z}_{\ge 0} \to X$ are as in the entry on recurrences determined by two initial terms, and the summation symbol $\sum_{j=1}^{k}$ is the finite sum in a ring, taken in the ring $\mathbb{Z}$ of (1) of the entry on examples of rings. The Fibonacci numbers $F_n$ are those of the entry on Fibonacci numbers, and the number of derangements $d_n$ is that of the entry on derangements.

1. (Ordered sums of ones and twos) Let $n$ be an integer at least $0$. A subset $w$ of $\mathbb{Z} \times \mathbb{Z}$ such that, for some integer $k \ge 0$, $w$ is a function from $\{1, \dots, k\}$ to $\{1, 2\}$ and
   $$
   \sum_{j=1}^{k} w(j) = n
   $$
   is called an **ordered sum of ones and twos** equal to $n$, and the set of all of them is written $T_n$. This $k$ is called the **length** of $w$, and if $k \ge 1$, then $w(k)$ is called the **last term** of $w$.
   - (i) (Length) The length of an element of $T_n$ is uniquely determined and is at most $n$. More generally, if $k \ge 0$ is an integer and $u : \{1, \dots, k\} \to \{1, 2\}$ is a function, then $k \le \sum_{j=1}^{k} u(j)$.
   - (ii) (The first two sets) $T_0 = \{\emptyset\}$ and $T_1 = \{\{(1, 1)\}\}$. That is, the only element of $T_0$ is the empty function, of length $0$, and the only element of $T_1$ is the function of length $1$ whose value at $1$ is $1$.
   - (iii) (Splitting by the last term) Let $n \ge 0$. Every element of $T_{n+2}$ has length at least $1$. If an element $w$ of $T_{n+2}$ of length $k$ is sent to $w|_{\{1, \dots, k-1\}}$, this assignment is a bijection from the set of elements of $T_{n+2}$ with last term $1$ onto $T_{n+1}$, and a bijection from the set of elements of $T_{n+2}$ with last term $2$ onto $T_n$. Conversely, if $e \in \{1, 2\}$ and $v \in T_{n+2-e}$ has length $k'$, then $v \cup \{(k' + 1, e)\}$ is an element of $T_{n+2}$ of length $k' + 1$ with last term $e$.
   - (iv) (Counting) Every $T_n$ is a finite set, $|T_0| = |T_1| = 1$, and $|T_{n+2}| = |T_{n+1}| + |T_n|$ for every integer $n \ge 0$. Hence, for every integer $n \ge 0$,
      $$
      |T_n| = F_{n+1}.
      $$
2. (Bit strings with no two consecutive ones) Let $n$ be an integer at least $0$. A sequence of length $n$ of elements of $\{0, 1\}$, that is, an element of $\{0, 1\}^{\{1, \dots, n\}}$, is called a **bit string** of length $n$. A bit string $w$ of length $n$ has **no two consecutive ones** exactly when $w(j) = 0$ or $w(j + 1) = 0$ for every integer $j$ with $1 \le j \le n - 1$. The set of all bit strings of length $n$ with no two consecutive ones is written $B_n$.
   - (i) (The first two sets) $B_0 = \{\emptyset\}$ and $B_1 = \{0, 1\}^{\{1\}} = \{\{(1, 0)\}, \{(1, 1)\}\}$.
   - (ii) (Splitting by the last bit) Let $n \ge 0$. If $w \in B_{n+2}$ and $w(n + 2) = 1$, then $w(n + 1) = 0$. The function sending $w$ to $w|_{\{1, \dots, n+1\}}$ is a bijection from $\{w \in B_{n+2} : w(n + 2) = 0\}$ onto $B_{n+1}$, and the function sending $w$ to $w|_{\{1, \dots, n\}}$ is a bijection from $\{w \in B_{n+2} : w(n + 2) = 1\}$ onto $B_n$.
   - (iii) (Counting) Every $B_n$ is a finite set, $|B_0| = 1$, $|B_1| = 2$, and $|B_{n+2}| = |B_{n+1}| + |B_n|$ for every integer $n \ge 0$. Hence, for every integer $n \ge 0$,
      $$
      |B_n| = F_{n+2}.
      $$
3. (The number of derangements) By (3) of the entry on derangements, $d_0 = 1$, $d_1 = 0$, and $d_{n+2} = (n + 1)(d_{n+1} + d_n)$ for every integer $n \ge 0$. The function $\mathbb{Z}_{\ge 0} \to \mathbb{Z}$ whose value at $n$ is $d_n$ is the only function $x : \mathbb{Z}_{\ge 0} \to \mathbb{Z}$ with $x_0 = 1$, $x_1 = 0$ and, for every integer $n \ge 0$,
   $$
   x_{n+2} = (n + 1)(x_{n+1} + x_n).
   $$

In the proofs and examples we use (Z1) from the entry on prime numbers, the accepted laws of integer arithmetic and (Z5)–(Z8), (L1)–(L3) from the entry on the well-ordering principle, and the accepted fact that sums and products of integers are integers.
:::

## 직관

$1 \times n$ 띠를 $1 \times 1$ 정사각형과 $1 \times 2$ 도미노로 빈틈없이 까는 방법을 생각해 봅시다. 왼쪽부터 조각의 길이를 차례로 적으면 $1$과 $2$로 된 열이 나오고, 그 합이 $n$입니다. 거꾸로 합이 $n$인 그런 열이 있으면 그 순서대로 조각을 놓아 띠를 깔 수 있습니다. 그래서 (1)의 $T_n$은 띠를 까는 방법 전체를 열로 적은 것입니다. 비유의 "조각 하나"가 열의 항 하나이고, "띠를 빈틈없이 덮는다"가 합이 $n$이라는 조건입니다.

$n \ge 2$일 때 띠의 오른쪽 끝을 덮는 조각은 정사각형이거나 도미노입니다. 정사각형이면 그것을 떼어 낸 나머지는 길이 $n - 1$인 띠를 까는 방법이고, 도미노이면 나머지는 길이 $n - 2$인 띠를 까는 방법입니다. 이것이 (1)의 (iii)이고, 두 경우를 더하면 개수가 피보나치 수열과 같은 점화식을 만족합니다. 점화식만으로는 수열이 정해지지 않으므로 처음 두 개수 $|T_0| = |T_1| = 1$을 함께 확인해야 하고, 그 뒤는 [[two-term-recurrence|두 항으로 정하는 점화식]]의 유일성이 $|T_n| = F_{n+1}$을 줍니다.

길이가 $0$인 띠는 아무 조각도 놓지 않는 한 가지 방법으로 "깔려" 있습니다. 이 항목에서는 이것이 약속이 아니라 정의에서 나옵니다. 빈 함수는 $\{1, \dots, 0\} = \emptyset$에서 $\{1, 2\}$로의 함수이고 그 합은 빈 합 $0$이기 때문입니다.

(2)도 마지막 자리로 나눕니다. 길이 $n + 2$인 비트열에서 마지막 비트가 $0$이면 그 앞의 길이 $n + 1$인 부분은 연속한 두 1이 없는 아무 비트열이어도 되고, 마지막 비트가 $1$이면 바로 앞 비트는 $0$이어야 하므로 그 앞의 길이 $n$인 부분만 자유롭습니다. (3)은 3단원의 교란순열이 같은 원리로 처음 두 값과 점화식에서 하나로 정해진다는 것입니다. 다만 그 점화식의 계수 $n + 1$은 $n$에 따라 바뀝니다.

## 증명

:::idea
마지막 항(마지막 비트)으로 섬유를 나누고, 각 섬유를 마지막 항을 떼어 내는 제한으로 더 짧은 경우의 집합과 전단사로 잇는다. 그러면 개수가 피보나치 점화식을 만족하고, 처음 두 개수가 맞으므로 [[two-term-recurrence|두 항으로 정하는 점화식]]의 (2)의 유일성에 의해 피보나치 수와 같다.
:::

:::hint
마지막 항을 떼어 낸 열과 떼어 낸 항의 쌍으로 원래 열을 되살리는 것은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (2)의 전단사 $\Phi$입니다.
:::

:::hint
$T_n$이 유한집합이라는 것도 "$T_n$과 $T_{n+1}$이 유한집합이다"를 $n$에 대한 귀납법으로 보이고, 귀납 단계에서 (1)의 (iii)을 씁니다.
:::

:::proof
**(1)의 (i).** $w \in T_n$이 $\{1, \dots, k\}$에서 $\{1, 2\}$로의 함수이고 $\{1, \dots, k'\}$에서 $\{1, 2\}$로의 함수이기도 하다고 하자. [[function]]에 의해 정의역은 $w$에 속한 순서쌍의 첫째 성분 전체의 집합이므로 $\{1, \dots, k\} = \{1, \dots, k'\}$이다. [[finite-set]]의 (F2)에 의해 이 집합은 원소를 $k$개 갖고 $k'$개도 가지므로 [[number-of-elements-is-unique]]의 (1)에 의해 $k = k'$이다.

부등식은 $k$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 보인다. $k$에 대한 명제는 "모든 함수 $u : \{1, \dots, k\} \to \{1, 2\}$에서 $k \le \sum_{j=1}^{k} u(j)$"이다. $k = 0$이면 [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해 합은 빈 합 $0$이고 $0 \le 0$이다. $k$에서 성립한다고 하고 $u : \{1, \dots, k + 1\} \to \{1, 2\}$라 하자. (F1)에 의해 $\{1, \dots, k\} \subseteq \{1, \dots, k + 1\}$이므로 제한 $u|_{\{1, \dots, k\}}$는 $\{1, \dots, k\}$에서 $\{1, 2\}$로의 함수이고 $1 \le j \le k$에서 $u|_{\{1, \dots, k\}}(j) = u(j)$이다. 유한 합의 (2)와 (3)과 귀납 가정에 의해
$$
\begin{aligned}
\sum_{j=1}^{k+1} u(j) &= \sum_{j=1}^{k} u(j) + u(k + 1) \\
&\ge k + u(k + 1)
\end{aligned}
$$
이다((Z7)). $u(k + 1) \in \{1, 2\}$이고 (Z8)과 (Z7)에 의해 $1 < 2$이므로 $u(k + 1) \ge 1$이다. (Z7)에 의해 $k + u(k + 1) \ge k + 1$이고 (Z6)에 의해 $\sum_{j=1}^{k+1} u(j) \ge k + 1$이다. 특히 $w \in T_n$의 길이가 $k$이면 $k \le n$이다.

**(1)의 (ii).** $w \in T_0$의 길이를 $k$라 하면 (i)에 의해 $0 \le k \le 0$이므로 (L2)에 의해 $k = 0$이다. (F1)에 의해 $\{1, \dots, 0\} = \emptyset$이고, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (1)에 의해 $\emptyset$에서 $\{1, 2\}$로의 함수는 $\emptyset$ 하나뿐이므로 $w = \emptyset$이다. 거꾸로 $\emptyset$은 $\mathbb{Z} \times \mathbb{Z}$의 부분집합이고 $\{1, \dots, 0\}$에서 $\{1, 2\}$로의 함수이며 그 합은 빈 합 $0$이므로 $\emptyset \in T_0$이다. 따라서 $T_0 = \{\emptyset\}$이다.

$w \in T_1$의 길이를 $k$라 하면 (i)에 의해 $0 \le k \le 1$이다. $k = 0$이면 합이 $0$인데 (L3)에 의해 $0 \ne 1$이므로 $k \ne 0$이고, (Z5)에 의해 $k > 0$, (Z1)에 의해 $k \ge 1$이며, (L2)에 의해 $k = 1$이다. (F1)에 의해 $\{1, \dots, 1\} = \emptyset \cup \{1\} = \{1\}$이고 유한 합의 (1)에 의해 $\sum_{j=1}^{1} w(j) = w(1)$이므로 $w(1) = 1$이다. 정의역이 $\{1\}$인 함수 $w$는 순서쌍 $(1, w(1))$ 하나로 이루어지므로 $w = \{(1, 1)\}$이다. 거꾸로 $\{(1, 1)\} \subseteq \mathbb{Z} \times \mathbb{Z}$는 $\{1\}$에서 $\{1, 2\}$로의 함수이고 합이 $1$이므로 $T_1$의 원소이다. 따라서 $T_1 = \{\{(1, 1)\}\}$이다.

**(1)의 (iii).** $n \ge 0$이고 $w \in T_{n+2}$의 길이가 $k$라 하자. $k = 0$이면 합이 $0$인데 $n + 2 \ge 2 > 0$((Z7), (Z8), (Z6))이므로 그럴 수 없다. 따라서 (Z5)와 (Z1)에 의해 $k \ge 1$이고 $k - 1 \ge 0$이다. (F1)을 $k - 1$에 쓰면 $\{1, \dots, k\} = \{1, \dots, k - 1\} \cup \{k\}$이고 $k \notin \{1, \dots, k - 1\}$이다. 함수의 개수 항목의 (2)를 $A = \{1, \dots, k - 1\}$, $x = k$, $B = \{1, 2\}$에 쓰면, $f$에 $(f|_A, f(k))$를 대응시키는 $\Phi_k : \{1, 2\}^{\{1, \dots, k\}} \to \{1, 2\}^A \times \{1, 2\}$는 전단사이다.

$v = w|_{\{1, \dots, k-1\}}$은 $\{1, \dots, k - 1\}$에서 $\{1, 2\}$로의 함수이고 $v \subseteq w \subseteq \mathbb{Z} \times \mathbb{Z}$이다. 유한 합의 (3)과 (2)에 의해
$$
\begin{aligned}
\sum_{j=1}^{k-1} v(j) &= \sum_{j=1}^{k-1} w(j) \\
&= (n + 2) - w(k)
\end{aligned}
$$
이다. 따라서 마지막 항 $w(k)$가 $e \in \{1, 2\}$이면 $v \in T_{n+2-e}$이고, $w$에 $v$를 대응시키는 함수 $\rho_e$가 마지막 항이 $e$인 $T_{n+2}$의 원소 전체에서 $T_{n+2-e}$로 간다. $n + 2 - 1 = n + 1$이고 $n + 2 - 2 = n$이다.

$\rho_e$는 단사이다. 마지막 항이 둘 다 $e$인 $w, w' \in T_{n+2}$의 길이가 $k$, $k'$이고 $\rho_e(w) = \rho_e(w')$라 하자. 이 함수의 정의역은 $\{1, \dots, k - 1\}$이면서 $\{1, \dots, k' - 1\}$이므로, (i)의 첫 문단과 같은 까닭으로 $k - 1 = k' - 1$이고 (Z7)에 의해 $k = k'$이다. 그러면 $\Phi_k(w) = (\rho_e(w), e) = (\rho_e(w'), e) = \Phi_k(w')$이고 $\Phi_k$가 단사이므로 $w = w'$이다.

$\rho_e$는 전사이고, 진술의 마지막 문장이 성립한다. $v \in T_{n+2-e}$의 길이를 $k'$이라 하자. (F1)에 의해 $\{1, \dots, k' + 1\} = \{1, \dots, k'\} \cup \{k' + 1\}$이고 $k' + 1 \notin \{1, \dots, k'\}$이므로, 함수의 개수 항목의 (2)에 의해 $w = v \cup \{(k' + 1, e)\}$는 $\{1, \dots, k' + 1\}$에서 $\{1, 2\}$로의 함수이고 $w|_{\{1, \dots, k'\}} = v$, $w(k' + 1) = e$이다. $w \subseteq \mathbb{Z} \times \mathbb{Z}$이고, 유한 합의 (2)와 (3)에 의해
$$
\begin{aligned}
\sum_{j=1}^{k'+1} w(j) &= \sum_{j=1}^{k'} v(j) + e \\
&= (n + 2 - e) + e = n + 2
\end{aligned}
$$
이다. 따라서 $w \in T_{n+2}$이고 그 길이는 $k' + 1$, 마지막 항은 $e$이며 $\rho_e(w) = v$이다.

**(1)의 (iv).** 먼저 다음을 보인다. ($\ast$) $n \ge 0$이고 $T_n$과 $T_{n+1}$이 유한집합이면 $T_{n+2}$는 유한집합이고 $|T_{n+2}| = |T_{n+1}| + |T_n|$이다. (iii)에 의해 $T_{n+2}$의 원소에 그 마지막 항을 대응시키는 함수 $p : T_{n+2} \to \{1, 2\}$가 있다. [[counting-by-fibres|섬유로 나누어 세기]]의 (1)의 (i), (ii)에 의해 두 섬유
$$
\begin{aligned}
P_1 &= \{w \in T_{n+2} : p(w) = 1\}, \\
P_2 &= \{w \in T_{n+2} : p(w) = 2\}
\end{aligned}
$$
는 서로소이고, $T_{n+2}$의 모든 원소는 둘 가운데 하나에 속하므로 $T_{n+2} = P_1 \cup P_2$이다. (iii)에 의해 $\rho_1 : P_1 \to T_{n+1}$과 $\rho_2 : P_2 \to T_n$은 전단사이므로, (F3)에 의해 그 역관계는 $T_{n+1}$에서 $P_1$로, $T_n$에서 $P_2$로의 전단사이다. (F4)에 의해 $P_1$은 원소를 $|T_{n+1}|$개, $P_2$는 원소를 $|T_n|$개 갖는다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $T_{n+2}$는 유한집합이고 $|T_{n+2}| = |T_{n+1}| + |T_n|$이다.

다음으로 $n \ge 0$에 대한 명제 "$T_n$과 $T_{n+1}$이 유한집합이다"를 수학적 귀납법(시작점 $0$)으로 보인다. (ii)에 의해 $T_0 = \{\emptyset\}$은 함수의 개수 항목의 (1)에 의해 원소를 $1$개 갖고, $T_1 = \{\{(1, 1)\}\}$은 $1$에 $\{(1, 1)\}$을 대응시키는 $\{1\} = \{1, \dots, 1\}$로부터의 전단사가 있으므로 원소를 $1$개 갖는다. $n$에서 명제가 성립하면 $T_{n+1}$은 유한집합이고 ($\ast$)에 의해 $T_{n+2}$도 유한집합이므로 $n + 1$에서도 성립한다. 따라서 모든 $T_n$은 유한집합이고 $|T_0| = |T_1| = 1$이며, ($\ast$)에 의해 모든 $n \ge 0$에서 $|T_{n+2}| = |T_{n+1}| + |T_n|$이다.

함수 $x, y : \mathbb{Z}_{\ge 0} \to \mathbb{Z}$를 $x_n = |T_n|$, $y_n = F_{n+1}$로 두자. [[fibonacci-numbers|피보나치 수]]의 (1)에 의해 $y_0 = F_1 = 1$, $y_1 = F_2 = 1$이고, 피보나치 수의 정의를 $n + 1$에 쓰면 $y_{n+2} = F_{n+3} = F_{n+2} + F_{n+1} = y_{n+1} + y_n$이다. 곧 $x$와 $y$는 둘 다 $x_0 = 1$, $x_1 = 1$이고 모든 $n \ge 0$에서 $x_{n+2} = x_{n+1} + x_n$을 만족한다. [[two-term-recurrence|두 항으로 정하는 점화식]]의 (2)를 $X = \mathbb{Z}$, $a = b = 1$과 $(n, (\sigma, \tau))$에서의 값이 $\sigma + \tau$인 함수 $g$에 쓰면 이런 함수는 정확히 하나이므로 $x = y$이다. 곧 모든 $n \ge 0$에서 $|T_n| = F_{n+1}$이다.

**(2)의 (i).** (F1)과 함수의 개수 항목의 (1)에 의해 $\{0, 1\}^{\{1, \dots, 0\}} = \{0, 1\}^{\emptyset} = \{\emptyset\}$이다. $1 \le j \le -1$인 정수 $j$가 있으면 (Z6)에 의해 $1 \le -1$인데, (L3)과 (Z8)과 (Z6)에 의해 $-1 < 0 < 1$이어서 (L1)에 어긋난다. 따라서 $n = 0$이면 조건이 없고 $B_0 = \{\emptyset\}$이다. $n = 1$이면 $1 \le j \le 0$인 정수 $j$가 같은 까닭으로 없으므로 $B_1 = \{0, 1\}^{\{1\}}$이다($\{1, \dots, 1\} = \{1\}$). 정의역이 $\{1\}$인 함수 $w$는 순서쌍 $(1, w(1))$ 하나로 이루어지고 $w(1) \in \{0, 1\}$이므로 $w$는 $\{(1, 0)\}$이거나 $\{(1, 1)\}$이고, 둘 다 $\{1\}$에서 $\{0, 1\}$로의 함수이다.

**(2)의 (ii).** $n \ge 0$이라 하자. (F1)을 두 번 쓰면
$$
\begin{aligned}
&\{1, \dots, n + 2\} \\
&\quad = \{1, \dots, n\} \cup \{n + 1\} \\
&\qquad \cup \{n + 2\}
\end{aligned}
$$
이고 $\{1, \dots, n\} \subseteq \{1, \dots, n + 1\} \subseteq \{1, \dots, n + 2\}$이다. $w \in B_{n+2}$이고 $w(n + 2) = 1$이라 하자. $j = n + 1$은 (Z7)에 의해 $1 \le n + 1 \le (n + 2) - 1$을 만족하므로 $w(n + 1) = 0$이거나 $w(n + 2) = 0$이고, (L3)에 의해 $w(n + 2) = 1 \ne 0$이므로 $w(n + 1) = 0$이다.

$Q_0 = \{w \in B_{n+2} : w(n + 2) = 0\}$, $Q_1 = \{w \in B_{n+2} : w(n + 2) = 1\}$로 두자. 정수 $j$가 $1 \le j \le n$이면 $j + 1 \le n + 1$이다(Z7).

$w \in Q_0$이면 $h = w|_{\{1, \dots, n+1\}}$은 길이 $n + 1$인 비트열이고, $1 \le j \le n$이면 $h(j) = w(j)$, $h(j + 1) = w(j + 1)$이며 $j \le n \le (n + 2) - 1$이므로 $h(j) = 0$이거나 $h(j + 1) = 0$이다. 따라서 $h \in B_{n+1}$이다. 이 제한은 단사이다. 함수의 개수 항목의 (2)를 $A = \{1, \dots, n + 1\}$, $x = n + 2$에 쓴 전단사 $\Phi$에서 $w, w' \in Q_0$의 제한이 같으면 $\Phi(w) = (h, 0) = \Phi(w')$이므로 $w = w'$이다. 전사이다. $h \in B_{n+1}$이면 같은 (2)에 의해 $w = h \cup \{(n + 2, 0)\}$은 길이 $n + 2$인 비트열이고 $w|_{\{1, \dots, n+1\}} = h$, $w(n + 2) = 0$이다. $1 \le j \le n$이면 $w(j) = h(j)$, $w(j + 1) = h(j + 1)$이므로 조건이 $h$에서 오고, $j = n + 1$이면 $w(n + 2) = 0$이다. (Z5)와 (Z1)에 의해 $1 \le j \le n + 1$인 정수는 $j \le n$이거나 $j = n + 1$이므로 $w \in Q_0$이다.

$w \in Q_1$이면 $v = w|_{\{1, \dots, n\}}$은 길이 $n$인 비트열이고, $1 \le j \le n - 1$이면 $v(j) = w(j)$, $v(j + 1) = w(j + 1)$이므로 $v \in B_n$이다. 이 제한은 단사이다. $w, w' \in Q_1$의 제한이 같으면 $1 \le i \le n$에서 $w(i) = w'(i)$이고, 위 문단에 의해 $w(n + 1) = 0 = w'(n + 1)$, 또 $w(n + 2) = 1 = w'(n + 2)$이다. $\{1, \dots, n + 2\}$의 모든 원소에서 값이 같으므로 함수의 같음에 의해 $w = w'$이다. 전사이다. $v \in B_n$이면 함수의 개수 항목의 (2)를 두 번 써서 $u = v \cup \{(n + 1, 0)\}$은 길이 $n + 1$인 비트열, $w = u \cup \{(n + 2, 1)\}$은 길이 $n + 2$인 비트열이고, $w|_{\{1, \dots, n\}} = v$, $w(n + 1) = 0$, $w(n + 2) = 1$이다. $1 \le j \le n - 1$이면 조건이 $v$에서 오고, $j = n$($n \ge 1$일 때)이나 $j = n + 1$이면 $w(n + 1) = 0$이다. (Z5)와 (Z1)에 의해 $1 \le j \le n + 1$인 정수 $j$는 $j \le n - 1$, $j = n$, $j = n + 1$ 가운데 하나이므로 $w \in Q_1$이다.

**(2)의 (iii).** [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $\{0, 1\}^{\{1, \dots, n\}}$은 유한집합이고, $B_n$은 그 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. (i)에 의해 $B_0 = \{\emptyset\}$은 원소를 $1$개 갖는다. (L3)에 의해 $0 \ne 1$이므로 $(1, 0) \ne (1, 1)$이고 $\{(1, 0)\} \ne \{(1, 1)\}$이다. 따라서 $1$에 $\{(1, 0)\}$을, $2$에 $\{(1, 1)\}$을 대응시키는 함수는 $\{1, 2\} = \{1, \dots, 2\}$에서 $B_1$로의 전단사이고 $|B_1| = 2$이다.

$n \ge 0$이라 하자. 섬유로 나누어 세기의 (1)의 (i), (ii)를 $w$에 $w(n + 2)$를 대응시키는 함수 $B_{n+2} \to \{0, 1\}$에 쓰면 $Q_0 \cap Q_1 = \emptyset$이고 $B_{n+2} = Q_0 \cup Q_1$이다. (ii)와 (F3), (F4)에 의해 $Q_0$은 원소를 $|B_{n+1}|$개, $Q_1$은 원소를 $|B_n|$개 가지므로, 서로소인 합집합의 원소의 개수의 (1)에 의해 $|B_{n+2}| = |B_{n+1}| + |B_n|$이다.

함수 $x, y : \mathbb{Z}_{\ge 0} \to \mathbb{Z}$를 $x_n = |B_n|$, $y_n = F_{n+2}$로 두자. 피보나치 수의 (1)에 의해 $y_0 = F_2 = 1$, $y_1 = F_3 = 2$이고, 피보나치 수의 정의를 $n + 2$에 쓰면 $y_{n+2} = F_{n+4} = F_{n+3} + F_{n+2} = y_{n+1} + y_n$이다. 두 항으로 정하는 점화식의 (2)를 $X = \mathbb{Z}$, $a = 1$, $b = 2$와 $(n, (\sigma, \tau))$에서의 값이 $\sigma + \tau$인 함수 $g$에 쓰면 이런 함수는 정확히 하나이므로 $x = y$이다.

**(3)의 증명.** 앞 문장은 [[derangement|교란순열과 그 개수]]의 (3) 그대로이다. 정수끼리의 합과 곱은 정수이므로 $(n, (\sigma, \tau))$에 $(n + 1)(\sigma + \tau)$를 대응시키는 함수 $g : \mathbb{Z}_{\ge 0} \times (\mathbb{Z} \times \mathbb{Z}) \to \mathbb{Z}$가 있다. 두 항으로 정하는 점화식의 (2)를 $X = \mathbb{Z}$, $a = 1$, $b = 0$과 이 $g$에 쓰면, $x_0 = 1$, $x_1 = 0$이고 모든 $n \ge 0$에서 $x_{n+2} = (n + 1)(x_{n+1} + x_n)$인 함수 $x$가 정확히 하나 있다. $n$에서의 값이 $d_n$인 함수는 앞 문장에 의해 이 조건을 모두 만족하므로 그 $x$이다. $\blacksquare$
:::

## 예시와 반례

:::example[1과 2로 된 5의 순서 있는 합]
(1)의 (iv)에 의해 $|T_5| = F_6 = 8$입니다. (iii)대로 마지막 항으로 나누어 적으면, 마지막 항이 $1$인 것은 $T_4$의 다섯 원소 $1 + 1 + 1 + 1$, $1 + 1 + 2$, $1 + 2 + 1$, $2 + 1 + 1$, $2 + 2$ 뒤에 $1$을 붙인
$$
\begin{aligned}
&1 + 1 + 1 + 1 + 1, \quad 1 + 1 + 2 + 1, \\
&1 + 2 + 1 + 1, \quad 2 + 1 + 1 + 1, \\
&2 + 2 + 1
\end{aligned}
$$
이고, 마지막 항이 $2$인 것은 $T_3$의 세 원소 $1 + 1 + 1$, $1 + 2$, $2 + 1$ 뒤에 $2$를 붙인 $1 + 1 + 1 + 2$, $1 + 2 + 2$, $2 + 1 + 2$입니다. 여기서 $1 + 2 + 2$는 $w(1) = 1$, $w(2) = 2$, $w(3) = 2$인 길이 $3$인 함수 $w$를 적은 것입니다. $5 + 3 = 8$이고, $1 \times 5$ 띠를 까는 방법이 여덟 가지라는 뜻입니다.
:::

:::example[연속한 두 1이 없는 길이 4인 비트열]
비트열을 $w(1)w(2)w(3)w(4)$처럼 붙여 적습니다. 길이 $4$인 비트열 $16$개 가운데 연속한 두 1이 없는 것은
$$
\begin{aligned}
&0000, \ 0010, \ 0100, \ 1000, \ 1010, \\
&0001, \ 0101, \ 1001
\end{aligned}
$$
의 여덟 개이고, (2)의 (iii)이 주는 $F_6 = 8$과 같습니다. 윗줄은 마지막 비트가 $0$인 것으로, $B_3 = \{000, 001, 010, 100, 101\}$의 원소 뒤에 $0$을 붙인 것입니다. 아랫줄은 마지막 비트가 $1$인 것으로, 셋째 비트가 모두 $0$이고 $B_2 = \{00, 01, 10\}$의 원소 뒤에 $01$을 붙인 것입니다.
:::

:::counterexample[순서를 따지지 않는 1과 2의 합]
더하는 순서를 따지지 않고 $1$을 몇 개, $2$를 몇 개 쓰는지만 보면, $n$을 그렇게 쓰는 방법은 $a + 2b = n$인 $0$ 이상인 정수의 쌍 $(a, b)$입니다. $n = 2, 3, 4$이면 그런 쌍은
$$
\begin{aligned}
n = 2&: \ (2, 0), (0, 1), \\
n = 3&: \ (3, 0), (1, 1), \\
n = 4&: \ (4, 0), (2, 1), (0, 2)
\end{aligned}
$$
로 각각 $2$, $2$, $3$개입니다. $2b \le n$이어야 하므로 $b$를 $0$부터 차례로 넣어 빠짐없이 적은 것입니다. $3 \ne 2 + 2$이므로 이 개수들은 $x_{n+2} = x_{n+1} + x_n$을 $n = 2$에서 만족하지 않습니다. 순서를 따지지 않으면 쌍 $(a, b)$에는 "마지막 항"이 없어 (1)의 (iii)의 나누기를 그대로 쓸 수 없습니다. 예를 들어 순서 있는 합 $1 + 1 + 2$와 $1 + 2 + 1$은 마지막 항이 다르지만 같은 쌍 $(2, 1)$이 됩니다.
:::

## 확인 질문

:::check[1과 2로 된 10의 순서 있는 합 가운데 마지막 항이 2인 것은 몇 개인가?]
(1)의 (iii)에 의해 그런 합 전체와 $T_8$ 사이에 전단사가 있으므로 $|T_8| = F_9 = 34$개입니다((iv)와 [[fibonacci-numbers|피보나치 수]]의 (1)). 마지막 항이 $1$인 것은 $|T_9| = F_{10} = 55$개이고, 합한 $89$는 $|T_{10}| = F_{11} = 55 + 34$와 같습니다.
:::

:::check[연속한 두 1이 없는 길이 6인 비트열은 몇 개이고, 그 가운데 마지막 비트가 1인 것은 몇 개인가?]
(2)의 (iii)에 의해 $|B_6| = F_8 = 21$개입니다. (ii)에 의해 마지막 비트가 $1$인 것은 $|B_4| = F_6 = 8$개이고, 마지막 비트가 $0$인 것은 $|B_5| = F_7 = 13$개이며 $13 + 8 = 21$입니다.
:::
