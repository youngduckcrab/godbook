---
title: 조합의 수와 순열의 수
title_en: Combinations and Permutations
aliases: [조합과 순열의 관계, 조합의 수의 계승 꼴, 몫의 원리, combinations and permutations, number of combinations, closed formula for binomial coefficients]
kind: theorem
field: combinatorics
msc: ["05A10"]
level: undergrad
summary: 원소가 n 개인 집합의 k-순열을 그 상으로 보내면 원소가 k 개인 부분집합마다 정확히 P(k, k) 개의 k-순열이 모인다. 따라서 C(n, k)·P(k, k) = P(n, k) 이고, k ≥ 1 이면 k!·C(n, k) = P(n, k), k ≤ n 이면 C(n, k)·P(k, k)·P(n − k, n − k) = P(n, n) 이다.
requires: [set, subset, function, image-and-preimage, injective-surjective-bijective, recursion-theorem, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, well-ordering-principle, even-and-odd, real-number-arithmetic, factorial, binomial-coefficient, counting-by-fibres, number-of-injections, number-of-subsets-of-given-size]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.4 Combinations and Permutations, 소절 'Counting Sets', Example 3.4.9, source/sec_counting-combperm.ptx:536–556, 문단 559–566, Theorem 3.4.10, 586–599, 문단 607–611; 소절 'The Quotient Principle', 798–848; 3.4 Reading Questions 1번, 906–914"
    checked: original
    note: "출처는 원소 k 개를 먼저 고르고 그것을 k! 가지로 늘어놓는다는 곱의 원리로 P(n, k) = \\binom{n}{k}·k! 를 얻고(559–566), 이미 얻은 P(n, k) = n!/(n − k)! 를 넣고 k! 로 나누어 Theorem 3.4.10 의 닫힌 꼴 \\binom{n}{k} = n!/((n − k)! k!) 을 얻는다. 문단 559 는 '원소 k 개를 고르고 나면 그것을 늘어놓는 방법이 k! 가지임을 안다(we know there are k! ways to arrange them)'고 적는다. 이 항목의 (1)의 (i)은 고른 집합 S 마다 그 수가 같은 P(k, k) 임을, 상이 S 인 k-순열 전체가 S 의 k-순열 전체와 같은 집합이라는 것으로 보인다. 소절 'The Quotient Principle' 은 P(4, 3) = 24 개의 단어를 같은 글자를 쓰는 것끼리 한 줄에 6 개씩 4 줄로 늘어놓고(817–840), 같은 원소를 쓰는 순열을 동치로 보는 동치관계의 동치류가 조합이며 동치류의 크기가 같으므로 나누면 된다고 적는다(844). 이것은 (1)의 섬유 셈과 같은 발상이다. 출처는 0! = 1 로 두고 닫힌 꼴을 쓰지만, 이 항목은 0! 을 쓰지 않고 P(k, k) 로 적는다. 문단 607–611 은 \\binom{n}{k} 가 세는 것을 조합(combination)이라 부르고 C(n, k) 로도 쓴다고 적는다. 예시 '원소 셋인 집합의 2-순열을 상으로 묶기'는 소절 'The Quotient Principle' 의 표와 같은 발상(수만 작게)이고, 예시 '순서를 구별한 셈과 구별하지 않은 셈'의 위원 뽑기는 Example 3.4.9(농구 선수 다섯을 고르기와 다섯 자리에 앉히기)와 같은 발상이다. 반례 '순서를 구별한 셈을 조합의 수로 쓴 것'은 Reading Questions 1번(서로 다른 두 숫자의 열의 개수가 두 숫자의 집합의 개수의 두 배인가)과 같은 발상이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.2 Combinations and permutations, Example 1.2.4, p.13, Definition 1.2.5, p.14"
    checked: original
    note: "Example 1.2.4 는 주사위 세 개의 결과 120 개(서로 다른 세 수의 순서 있는 나열)를 적은 목록에서 같은 세 수가 3! = 6 번씩 나온다고 하여 120/6 = 20 을 얻고, 일반적으로 원소 k 개의 모음마다 P(n, k) 가 그것을 k! 번 센다고 적는다. Definition 1.2.5 는 이것으로 C(n, k) = P(n, k)/k! = n!/(k!(n − k)!) 을 부분집합의 개수로 정의한다. 이 항목의 (1)은 같은 셈을 섬유로 나누어 세기로 쓰고, 나눗셈 대신 곱셈의 등식으로 적는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(n = 0, T = ∅ 경계 진술, 고정 번호). 자기 검토에서 메모의 부정·최초 주장 6곳, 근거 없는 작은 사실 4개, 다른 항목의 증명을 인용하던 문장 1개를 고쳤다."
added: 2026-12-02
---

:::statement
집합, 부분집합, 함수, 상 $g(X)$, 단사와 전단사는 [[set]], [[subset]], [[function]], [[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, k\}$는 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고, 원소가 $k$개인 부분집합 전체의 집합 $\mathscr{P}_k(A)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다. 순열의 수 $P(n, k)$와 $k$-순열은 [[number-of-injections|단사의 개수와 순열의 수]]의 것이고, 자연수 $k$의 계승 $k!$은 [[factorial|계승]]의 것이다. 이 항목에서도 집합 $A$, $B$에 대하여 $A$에서 $B$로의 단사 전체의 집합을 $\operatorname{Inj}(A, B)$로 쓴다. 곧 $\operatorname{Inj}(\{1, \dots, k\}, B)$는 $B$의 $k$-순열 전체의 집합이다.

다음이 성립한다. 아래에서 $n$, $k$는 $0$ 이상인 정수이고 $A$는 원소를 $n$개 갖는 집합이다.

1. (순열을 상으로 묶기)
   - (i) $g \in \operatorname{Inj}(\{1, \dots, k\}, A)$이면 $g(\{1, \dots, k\}) \in \mathscr{P}_k(A)$이다. 따라서 $g$에 $g(\{1, \dots, k\})$를 대응시키는 함수
     $$
     \begin{aligned}
     \rho :{} & \operatorname{Inj}(\{1, \dots, k\}, A) \\
     & \to \mathscr{P}_k(A)
     \end{aligned}
     $$
     가 있다. $S \in \mathscr{P}_k(A)$이면 $\rho$의 $S$ 위의 섬유 $\rho^{-1}(\{S\})$는 $\operatorname{Inj}(\{1, \dots, k\}, S)$, 곧 $S$의 $k$-순열 전체의 집합과 같은 집합이고 원소를 $P(k, k)$개 갖는다.
   - (ii) $C(n, k) \cdot P(k, k) = P(n, k)$이다.
2. (계승과 함께) $k \ge 1$이면 $k! \cdot C(n, k) = P(n, k)$이다. $k = 0$이면 $C(n, 0) = P(n, 0) = 1$이다.
3. (순열의 수로 쓴 닫힌 꼴) $k \le n$이면
   $$
   \begin{aligned}
   &C(n, k) \cdot P(k, k) \\
   &\quad \cdot P(n - k, n - k) = P(n, n)
   \end{aligned}
   $$
   이다. $n \ge 2$이고 $1 \le k \le n - 1$이면 이 등식은 $k! \cdot (n - k)! \cdot C(n, k) = n!$, 곧 [[binomial-coefficient|이항계수]]의 (6)과 같은 등식이다.

(1)의 기호 $\rho$는 이 항목 안에서 쓰는 이름이다. 증명에서 정수의 계산과 부등식에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z6), (Z7)을, 정수끼리의 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, functions, the image $g(X)$, injections and bijections are as in the items on sets, subsets, functions, images and preimages, and injections, surjections and bijections. Finite sets, "has $n$ elements" and $\{1, \dots, k\}$ are as in the item on finite sets, and the number of elements $|A|$ is as in the item on the uniqueness of the number of elements. The binomial coefficient $C(n, k)$ is that of the item on binomial coefficients, and the set $\mathscr{P}_k(A)$ of all subsets with $k$ elements is that of the item on the number of subsets of a given size. The number of permutations $P(n, k)$ and $k$-permutations are those of the item on the number of injections, and the factorial $k!$ of a natural number $k$ is that of the item on factorials. In this item, too, for sets $A$, $B$ we write $\operatorname{Inj}(A, B)$ for the set of all injections from $A$ to $B$; thus $\operatorname{Inj}(\{1, \dots, k\}, B)$ is the set of all $k$-permutations of $B$.

The following hold. Below, $n$, $k$ are integers with $n, k \ge 0$, and $A$ is a set with $n$ elements.

1. (Grouping permutations by their images)
   - (i) If $g \in \operatorname{Inj}(\{1, \dots, k\}, A)$, then $g(\{1, \dots, k\}) \in \mathscr{P}_k(A)$. Hence there is a function
     $$
     \begin{aligned}
     \rho :{} & \operatorname{Inj}(\{1, \dots, k\}, A) \\
     & \to \mathscr{P}_k(A)
     \end{aligned}
     $$
     sending $g$ to $g(\{1, \dots, k\})$. If $S \in \mathscr{P}_k(A)$, then the fibre $\rho^{-1}(\{S\})$ of $\rho$ over $S$ is the same set as $\operatorname{Inj}(\{1, \dots, k\}, S)$, the set of all $k$-permutations of $S$, and it has $P(k, k)$ elements.
   - (ii) $C(n, k) \cdot P(k, k) = P(n, k)$.
2. (With factorials) If $k \ge 1$, then $k! \cdot C(n, k) = P(n, k)$. If $k = 0$, then $C(n, 0) = P(n, 0) = 1$.
3. (Closed form in terms of numbers of permutations) If $k \le n$, then
   $$
   \begin{aligned}
   &C(n, k) \cdot P(k, k) \\
   &\quad \cdot P(n - k, n - k) = P(n, n).
   \end{aligned}
   $$
   If $n \ge 2$ and $1 \le k \le n - 1$, this equality is $k! \cdot (n - k)! \cdot C(n, k) = n!$, that is, the same equality as (6) of the item on binomial coefficients.

The symbol $\rho$ in (1) is a name used only in this item. In the proofs, for computations and inequalities with integers we use the arithmetic laws accepted in the statement of the well-ordering principle together with (Z6) and (Z7), and the accepted fact that products of integers are integers.
:::

## 직관

네 사람 가운데 두 사람을 뽑아 회장과 부회장을 맡기는 방법은 $4 \cdot 3 = 12$가지입니다. 이 $12$가지를 "누가 뽑혔는가"로 묶으면, 두 사람의 모임 하나마다 누가 회장을 맡느냐에 따라 정확히 $2$가지가 들어 있습니다. 그래서 두 사람의 모임은 $12 = 6 \cdot 2$에서 $6$개입니다. 역할을 맡긴 나열이 $k$-순열, "누가 뽑혔는가"가 그 상, 한 모임 안의 맡기는 방법이 그 모임의 $k$-순열입니다.

이 셈에서 중요한 것은 모임마다 묶인 개수가 **같다**는 것입니다. 상이 $S$인 $k$-순열은 바로 값을 $S$에서만 갖는 단사이므로 $S$의 $k$-순열과 같고, 그 개수 $P(k, k)$는 $S$가 어떤 모임인지와 상관없이 정해집니다. 그래서 [[counting-by-fibres|섬유로 나누어 세기]]의 섬유의 크기가 같은 경우를 쓸 수 있습니다.

## 증명

:::idea
$k$-순열 $g$를 그 상으로 보내는 함수의 섬유를 센다. 상이 $S$인 $k$-순열은 $S$의 $k$-순열과 같은 집합이므로 섬유마다 원소가 $P(k, k)$개이고, 섬유로 나누어 세기에서 $P(n, k) = C(n, k) \cdot P(k, k)$가 나온다.
:::

:::hint
$g$가 단사이면 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $g(\{1, \dots, k\})$는 원소를 $k$개 갖습니다. 거꾸로 값이 모두 $S$에 드는 단사의 상은 원소가 $k$개인 $S$의 부분집합입니다.
:::

:::proof
**(1)의 증명.** (i) $g \in \operatorname{Inj}(\{1, \dots, k\}, A)$라 하자. [[finite-set]]의 (F2)에 의해 $\{1, \dots, k\}$는 원소를 $k$개 갖는 유한집합이고 $g$는 그 위에서 단사이므로, [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $g(\{1, \dots, k\})$는 원소를 $k$개 갖는다. 상은 $A$의 부분집합이므로 $g(\{1, \dots, k\}) \in \mathscr{P}_k(A)$이고, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $\rho$는 함수이다.

$S \in \mathscr{P}_k(A)$라 하자. 두 집합 $\rho^{-1}(\{S\})$와 $\operatorname{Inj}(\{1, \dots, k\}, S)$가 같은 원소를 가짐을 보인다. 둘 다 $\{1, \dots, k\}$를 정의역으로 하는 함수, 곧 순서쌍의 집합들의 모임이다.

$g \in \rho^{-1}(\{S\})$이면 $g(\{1, \dots, k\}) = S$이므로 $g$의 모든 값이 $S$에 들고, 같은 집합 $g$는 $\{1, \dots, k\}$에서 $S$로의 함수이다([[function]]에서 공역은 선언한 집합이고 함수의 같음의 조건이 아니다). 단사는 집합 $g$만으로 정해지므로 $g \in \operatorname{Inj}(\{1, \dots, k\}, S)$이다.

거꾸로 $h \in \operatorname{Inj}(\{1, \dots, k\}, S)$이면 $S \subseteq A$이므로 같은 집합 $h$는 $\{1, \dots, k\}$에서 $A$로의 단사이다. 앞 문단과 같은 이유로 $h(\{1, \dots, k\})$는 원소를 $k$개 갖고 $S$의 부분집합이다. $S$도 원소를 $k$개 가지므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $h(\{1, \dots, k\}) = S$이고, 따라서 $h \in \rho^{-1}(\{S\})$이다.

$\{1, \dots, k\}$와 $S$는 둘 다 원소를 $k$개 가지므로 [[number-of-injections|단사의 개수와 순열의 수]]의 (7)에 의해 $\operatorname{Inj}(\{1, \dots, k\}, S)$는 원소를 $P(k, k)$개 갖는다.

(ii) [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $\mathscr{P}_k(A)$는 원소를 $C(n, k)$개 갖는 유한집합이다. (i)에 의해 $\rho$의 섬유는 모두 원소를 $P(k, k)$개 가지므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $\operatorname{Inj}(\{1, \dots, k\}, A)$는 원소를 $C(n, k) \cdot P(k, k)$개 갖는다. 한편 [[number-of-injections|단사의 개수와 순열의 수]]의 (7)에 의해 이 집합은 원소를 $P(n, k)$개 갖는다. [[number-of-elements-is-unique]]의 1에 의해 $C(n, k) \cdot P(k, k) = P(n, k)$이다.

**(2)의 증명.** $k \ge 1$이면 [[number-of-injections|단사의 개수와 순열의 수]]의 (5)의 (i)에 의해 $P(k, k) = k!$이므로 (1)의 (ii)와 정수의 곱셈의 교환법칙에서 $k! \cdot C(n, k) = P(n, k)$이다. $k = 0$이면 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n, 0) = 1$이고, [[number-of-injections|단사의 개수와 순열의 수]]의 정의에 의해 $P(n, 0) = 1$이다.

**(3)의 증명.** $k \le n$이면 [[number-of-injections|단사의 개수와 순열의 수]]의 (5)의 (ii)에 의해 $P(n, k) \cdot P(n - k, n - k) = P(n, n)$이다. 여기에 (1)의 (ii)의 $P(n, k) = C(n, k) \cdot P(k, k)$를 넣으면 정수의 곱셈의 결합법칙에 의해 $C(n, k) \cdot P(k, k) \cdot P(n - k, n - k) = P(n, n)$이다.

$n \ge 2$이고 $1 \le k \le n - 1$이면 $k \ge 1$이고, (Z7)에 의해 $n - k \ge 1$, (Z6)에 의해 $n \ge 1$이므로 (5)의 (i)에 의해 $P(k, k) = k!$, $P(n - k, n - k) = (n - k)!$, $P(n, n) = n!$이다. 정수의 곱셈의 교환법칙과 결합법칙으로 순서를 바꾸면 $k! \cdot (n - k)! \cdot C(n, k) = n!$이고, 이것은 [[binomial-coefficient|이항계수]]의 (6)의 등식이다. $\blacksquare$
:::

## 예시와 반례

:::example[원소 셋인 집합의 2-순열을 상으로 묶기]
$A = \{x, y, z\}$, $k = 2$이면 2-순열 $g$를 $(g(1), g(2))$로 적어 [[number-of-injections|단사의 개수와 순열의 수]]의 (7)이 말하는 $P(3, 2) = 3 \cdot 2 = 6$개를 상으로 묶으면
$$
\begin{aligned}
\{x, y\} &: (x, y), (y, x), \\
\{x, z\} &: (x, z), (z, x), \\
\{y, z\} &: (y, z), (z, y)
\end{aligned}
$$
입니다. 묶음마다 $P(2, 2) = 2$개씩이고 묶음은 $C(3, 2) = 3$개이므로 (1)의 (ii)대로 $3 \cdot 2 = 6$입니다.
:::

:::example[순서를 구별한 셈과 구별하지 않은 셈]
일곱 사람 가운데 세 사람을 뽑아 서로 다른 세 역할을 맡기는 방법은 [[number-of-injections|단사의 개수와 순열의 수]]의 (2), (7)에 의해 $P(7, 3) = 7 \cdot 6 \cdot 5 = 210$가지이고, 세 사람의 모임만 고르는 방법은 파스칼 규칙으로 계산한 $C(7, 3) = 35$가지입니다. 둘 사이에 (2)의 $3! \cdot 35 = 6 \cdot 35 = 210$이 성립합니다. (3)으로도 $35 \cdot 3! \cdot 4! = 35 \cdot 6 \cdot 24 = 5040 = 7!$이 맞습니다.
:::

:::counterexample[순서를 구별한 셈을 조합의 수로 쓴 것]
"원소 다섯인 집합에서 원소 둘을 고르는 방법은 첫째를 $5$가지, 둘째를 $4$가지로 골라 $20$가지"라고 하면 부분집합의 개수로는 틀립니다. $5 \cdot 4 = 20$은 [[number-of-injections|단사의 개수와 순열의 수]]의 (7)에 의해 2-순열의 개수 $P(5, 2)$이고, (1)에 의해 원소 둘인 부분집합 하나마다 2-순열이 $P(2, 2) = 2$개씩 대응됩니다. 부분집합의 개수는 $C(5, 2) = 10$이고 $10 \cdot 2 = 20$입니다.
:::

## 확인 질문

:::check[$n = 5$, $k = 3$에서 (1)의 (ii)의 양변을 계산하라.]
[[number-of-injections|단사의 개수와 순열의 수]]의 (2)에 의해 $P(5, 3) = 5 \cdot 4 \cdot 3 = 60$, $P(3, 3) = 3 \cdot 2 \cdot 1 = 6$이고, 파스칼 규칙으로 $C(5, 3) = C(4, 2) + C(4, 3) = 6 + 4 = 10$입니다. $10 \cdot 6 = 60$이므로 양변이 같습니다.
:::

:::check[$n = 2$, $k = 4$이면 (1)의 $\rho$는 어떤 함수인가?]
$4 > 2$이므로 [[number-of-injections|단사의 개수와 순열의 수]]의 (7)에 의해 $\{1, 2, 3, 4\}$에서 원소 둘인 $A$로의 단사가 없고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $\mathscr{P}_4(A) = \emptyset$입니다. $\rho$는 공집합에서 공집합으로의 함수 $\emptyset$이고, (1)의 (ii)는 $C(2, 4) \cdot P(4, 4) = 0 \cdot 24 = 0 = P(2, 4)$입니다.
:::
