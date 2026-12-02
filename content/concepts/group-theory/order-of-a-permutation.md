---
title: 치환의 위수
title_en: Order of a Permutation
aliases: [치환의 위수, 순환 분해와 위수, 궤도의 크기의 최소공배수, order of a permutation, order of a product of disjoint cycles]
kind: theorem
field: group-theory
msc: ["20B30"]
level: undergrad
summary: "유한집합 X 위의 치환 σ 에 대하여, 정수 m 에서 σ^m 이 항등치환인 것은 정확히 σ 의 모든 궤도의 원소의 개수가 m 을 나눌 때이다. 따라서 X 가 공집합이 아니면 σ 의 위수는 궤도의 원소의 개수들의 최소공배수이고, σ 가 항등치환이 아니면 순환 분해에 나오는 순환치환의 길이들의 최소공배수이다."
requires: [set, subset, function, finite-set, number-of-elements-is-unique, image-of-finite-set, divisibility, prime-number, well-ordering-principle, least-common-multiple, group, power-in-a-group, order-of-an-element, symmetric-group, order-of-symmetric-group, orbits-of-a-permutation, cycle-permutation, cycle-decomposition, transposition-changes-orbit-count]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "5.4절 Exercises, 연습문제 13 (p.72); 연습문제 1, 2 (k)(l), 7, 8, 10 (p.71), 32 (p.73); 부록 B 의 힌트 5.4.8 (p.322)"
    checked: original
    note: "출처 연습문제 5.4.13(p.72)은 서로소인 순환치환의 곱 σ = σ₁ ⋯ σ_m ∈ S_n 의 위수가 순환치환 σ₁, …, σ_m 의 길이의 최소공배수임을 증명하라고 한다. 이것이 (3)의 둘째 문장이다. 출처는 이것을 연습문제로 두고, 부록 B 의 힌트(p.322)에도 5.4.13 은 없다. 증명은 이 사이트가 썼다. 이 항목은 순환치환들을 늘어놓는 대신 궤도로 진술하고((1), (2)), 그 궤도는 출처 연습문제 5.4.32(p.73)가 σⁿ(x) = y 인 정수 n 이 있을 때 x ∼ y 로 두어 정의하는 O_{x,σ} 와 같다. 크기가 1 인 궤도(고정점)를 넣어도 최소공배수가 같다는 것으로 (3)을 얻는다. 출처의 진술은 σ 가 항등치환인 경우(빈 곱, m = 0)를 따로 말하지 않는다. 이 항목의 (3)은 σ 가 항등치환이 아닐 때로 하고, 항등치환은 (2)에서 다룬다. 출처 연습문제 5.4.2 (k)(l)(p.71)은 |(1 2 5 4)| 와 |(1 2 5 4)²| 를 계산하게 한다. 예시 '서로소인 두 순환치환의 곱의 위수' 는 출처 연습문제 5.4.7(p.71, S₇ 과 A₇ 의 원소의 위수를 모두 찾기), 5.4.8(p.71, A₁₀ 에 위수가 15 인 원소가 있음을 보이기, 힌트(p.322)는 (1 2 3 4 5)(6 7 8)), 5.4.10(p.71, S_n 에서 위수가 가장 큰 원소)처럼 서로소인 순환치환의 길이로 위수를 구하는 발상이다. 확인 질문 '$\\tau$가 길이 $6$인 순환치환일 때 $\\tau^2$의 위수는 무엇인가?' 는 출처 연습문제 5.4.2 (l)(p.71)의 |(1 2 5 4)²| 처럼 순환치환의 거듭제곱의 위수를 묻는다. 확인 질문 '$X = \\{1, 2, 3, 4, 5, 6\\}$에서 $\\sigma$가 $1, 2, 3, 4, 5, 6$을 각각 $3, 5, 6, 1, 2, 4$로 보낼 때 $\\sigma$의 위수는 무엇인가?'처럼 값으로 주어진 치환을 순환 분해로 바꾸는 것은 출처 연습문제 5.4.1(p.71, 두 줄 표기의 치환을 순환 표기로 적어라)과 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(출처 연습 6.5.15 의 예에 고정점 6 이 빠진 것을 원문으로 대조, Example 14.14 가 증명 없이 적는 것 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$X$가 [[finite-set|유한집합]]이고 $\sigma \in S_X$라 하자. $S_X$와 그 곱(합성), 항등치환 $i_X$는 [[symmetric-group|대칭군]], 거듭제곱 $\sigma^m$은 [[power-in-a-group|군의 거듭제곱]], 위수 $\operatorname{ord}$은 [[order-of-an-element|원소의 위수]]의 것이다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (2)에 의해 $S_X$는 유한군이므로 원소의 위수의 (6)에 의해 $\sigma$의 위수는 유한하다. 궤도 $O_\sigma(x)$는 [[orbits-of-a-permutation|치환의 궤도]], 궤도 전체의 집합 $\operatorname{Orb}(\sigma)$는 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]], 서로 다른 두 원소를 갖는 궤도 전체의 집합 $\mathcal{O}(\sigma)$는 [[cycle-decomposition|순환 분해]], 순환치환과 그 길이는 [[cycle-permutation|순환치환]], 최소공배수 $\operatorname{lcm}$은 [[least-common-multiple|최소공배수]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 뜻이다.

1. (항등치환이 되는 지수) 정수 $m$에 대하여, $\sigma^m = i_X$인 것은 정확히 모든 $O \in \operatorname{Orb}(\sigma)$에서 $|O| \mid m$일 때이다.
2. (궤도의 크기의 최소공배수) $X \ne \emptyset$이면 $\{|O| : O \in \operatorname{Orb}(\sigma)\}$는 $\mathbb{N}$의 공집합이 아닌 유한 부분집합이고
   $$\begin{aligned} &\operatorname{ord}(\sigma) \\ &\quad = \operatorname{lcm}\,\{|O| : O \in \operatorname{Orb}(\sigma)\} \end{aligned}$$
   이다. $X = \emptyset$이면 $\sigma = i_\emptyset$이고 $\operatorname{ord}(\sigma) = 1$이다.
3. (순환 분해의 길이) $\sigma \ne i_X$이면 $\{|O| : O \in \mathcal{O}(\sigma)\}$도 $\mathbb{N}$의 공집합이 아닌 유한 부분집합이고
   $$\operatorname{ord}(\sigma) = \operatorname{lcm}\,\{|O| : O \in \mathcal{O}(\sigma)\}$$
   이다. 더 자세히, $n \ge 0$이 정수이고 $\gamma_1, \dots, \gamma_n$이 서로 다른 자리의 두 항이 서로소인 순환치환의 열로서 $\gamma_1 \cdots \gamma_n = \sigma$이며 $\ell_i$가 $\gamma_i$의 길이이면, $n \ge 1$이고 $\operatorname{ord}(\sigma) = \operatorname{lcm}\{\ell_1, \dots, \ell_n\}$이다.
4. (위수가 소수) $p$가 [[prime-number|소수]]이면, $\operatorname{ord}(\sigma) = p$인 것은 정확히 $\sigma \ne i_X$이고 $\sigma$의 모든 궤도가 원소를 $1$개나 $p$개 가질 때이다.
:::

:::english
Let $X$ be a finite set and $\sigma \in S_X$. The group $S_X$ with its product (composition) and the identity permutation $i_X$ are as in the entry on the symmetric group, powers $\sigma^m$ are as in the entry on powers in a group, and the order $\operatorname{ord}$ is as in the entry on the order of an element. By (2) of the entry on the number of elements of the symmetric group, $S_X$ is a finite group, so by (6) of the entry on the order of an element, $\sigma$ has finite order. The orbit $O_\sigma(x)$ is as in the entry on orbits of a permutation, the set $\operatorname{Orb}(\sigma)$ of all orbits is as in the entry on how multiplying by a transposition changes the number of orbits, the set $\mathcal{O}(\sigma)$ of orbits with two distinct elements is as in the entry on the cycle decomposition, cycles and their lengths are as in the entry on cycles, and the least common multiple $\operatorname{lcm}$ is as in the entry on the least common multiple. The number of elements $|A|$ is as in the entry on the number of elements.

1. (Exponents giving the identity) For an integer $m$, $\sigma^m = i_X$ exactly when $|O| \mid m$ for every $O \in \operatorname{Orb}(\sigma)$.
2. (Least common multiple of orbit sizes) If $X \ne \emptyset$, then $\{|O| : O \in \operatorname{Orb}(\sigma)\}$ is a nonempty finite subset of $\mathbb{N}$ and
   $$\begin{aligned} &\operatorname{ord}(\sigma) \\ &\quad = \operatorname{lcm}\,\{|O| : O \in \operatorname{Orb}(\sigma)\}. \end{aligned}$$
   If $X = \emptyset$, then $\sigma = i_\emptyset$ and $\operatorname{ord}(\sigma) = 1$.
3. (Lengths in the cycle decomposition) If $\sigma \ne i_X$, then $\{|O| : O \in \mathcal{O}(\sigma)\}$ is also a nonempty finite subset of $\mathbb{N}$ and
   $$\operatorname{ord}(\sigma) = \operatorname{lcm}\,\{|O| : O \in \mathcal{O}(\sigma)\}.$$
   More precisely, if $n \ge 0$ is an integer, $\gamma_1, \dots, \gamma_n$ is a sequence of cycles any two of which in different positions are disjoint, $\gamma_1 \cdots \gamma_n = \sigma$, and $\ell_i$ is the length of $\gamma_i$, then $n \ge 1$ and $\operatorname{ord}(\sigma) = \operatorname{lcm}\{\ell_1, \dots, \ell_n\}$.
4. (Prime order) If $p$ is a prime, then $\operatorname{ord}(\sigma) = p$ exactly when $\sigma \ne i_X$ and every orbit of $\sigma$ has $1$ or $p$ elements.
:::

## 직관

여러 개의 시계 바늘이 동시에 돌고 있다고 생각해 봅시다. 한 바퀴에 4칸인 바늘과 6칸인 바늘이 같은 순간에 한 칸씩 움직이면, 두 바늘이 동시에 처음 자리로 돌아오는 것은 4와 6의 공배수만큼 움직였을 때이고, 처음으로 그런 때는 12칸째입니다. 치환 $\sigma$의 궤도 하나하나가 이 바늘에 해당합니다. 원소가 $k$개인 궤도 위에서 $\sigma$는 $k$칸짜리 바늘처럼 돌므로, 그 궤도의 점이 모두 제자리에 오는 것은 정확히 $k$의 배수만큼 움직였을 때입니다((1)).

모든 바늘이 함께 제자리에 오는 가장 작은 횟수가 위수이므로 위수는 궤도의 크기들의 최소공배수입니다((2)). 비유와 다른 점은, 고정점도 "한 칸짜리 바늘"로 센다는 것입니다. $1$은 모든 정수를 나누므로 고정점은 최소공배수를 바꾸지 않고, 그래서 순환 분해에 나오는 순환치환의 길이만 보아도 됩니다((3)). 다만 항등치환은 순환 분해가 빈 곱이라 그 길이들의 최소공배수가 정해지지 않으므로 (3)에서 뺐습니다.

이 계산은 순환치환들이 서로소일 때의 이야기입니다. 받침이 겹치는 순환치환들의 곱의 위수는 길이들의 최소공배수가 아닐 수 있습니다(아래 반례).

## 증명

:::idea
궤도의 모양에서 한 점 $y$가 $\sigma^m$으로 제자리에 오는 것은 정확히 $y$의 궤도의 크기가 $m$을 나눌 때이다. 모든 점에서 이것을 모으면 (1)이고, (1)이 말하는 조건은 최소공배수의 판정이 요구하는 꼴 그대로이다.
:::

:::hint
$y \in X$이면 $O_\sigma(y)$는 $y$의 궤도이므로, [[orbits-of-a-permutation|치환의 궤도]]의 (6)의 (i)을 $x = y$로 두고 쓸 수 있습니다.
:::

:::hint
(3)에서 $\sigma$의 궤도는 서로 다른 두 원소를 갖거나 원소가 하나입니다. 원소가 하나인 궤도의 크기 $1$은 최소공배수를 바꾸지 않습니다([[least-common-multiple|최소공배수]]의 (4)의 (ii)).
:::

:::proof
**(1)** [[orbits-of-a-permutation|치환의 궤도]]를 이 증명에서 "궤도 항목"이라 부른다. $y \in X$라 하자. 궤도 항목의 (1)에 의해 $y \in O_\sigma(y)$이고, $X$가 유한집합이므로 그 (5)에 의해 $O_\sigma(y)$는 유한집합이다. 궤도 항목의 (6)의 (i)을 $x = y$로 두고 쓰면, 정수 $m$에 대하여 $\sigma^m(y) = y$인 것은 정확히 $|O_\sigma(y)| \mid m$일 때이다.

$\sigma^m$과 $i_X$는 $X$에서 $X$로의 함수이므로, $\sigma^m = i_X$인 것은 정확히 모든 $y \in X$에서 $\sigma^m(y) = y$일 때, 곧 위에 의해 모든 $y \in X$에서 $|O_\sigma(y)| \mid m$일 때이다. $\operatorname{Orb}(\sigma) = \{O_\sigma(y) : y \in X\}$이므로 이 조건은 "모든 $O \in \operatorname{Orb}(\sigma)$에서 $|O| \mid m$"과 같다. 실제로 $O \in \operatorname{Orb}(\sigma)$이면 어떤 $y \in X$에서 $O = O_\sigma(y)$이고, 거꾸로 모든 $y \in X$에서 $O_\sigma(y) \in \operatorname{Orb}(\sigma)$이다.

**(2)** $X = \emptyset$이면 [[symmetric-group|대칭군]]의 (2)에 의해 $S_\emptyset = \{i_\emptyset\}$이므로 $\sigma = i_\emptyset$이고, [[order-of-an-element|원소의 위수]]의 (1)에 의해 $\operatorname{ord}(\sigma) = 1$이다.

$X \ne \emptyset$이라 하고 $L = \{|O| : O \in \operatorname{Orb}(\sigma)\}$로 둔다. [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 진술에 의해 $\operatorname{Orb}(\sigma)$는 유한집합이다. $X$의 원소 $x$를 하나 잡으면 $O_\sigma(x) \in \operatorname{Orb}(\sigma)$이므로 $\operatorname{Orb}(\sigma) \ne \emptyset$이다. $O \in \operatorname{Orb}(\sigma)$이면 $O = O_\sigma(y)$인 $y$가 있고, 위에서 본 대로 $O$는 유한집합이며 $y \in O$이므로 $O \ne \emptyset$이다. 원소가 $0$개인 집합은 공집합뿐이므로([[finite-set|유한집합]]의 (F2)) $|O| \ne 0$이고, $|O| \ge 0$이므로 [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 $|O| > 0$, 곧 $|O|$는 자연수이다. 각 $O \in \operatorname{Orb}(\sigma)$에 $|O|$를 대응시키는 함수 $\operatorname{Orb}(\sigma) \to \mathbb{N}$의 상이 $L$이므로, [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $L$은 유한집합이다. $\operatorname{Orb}(\sigma) \ne \emptyset$이므로 $L \ne \emptyset$이다.

$d = \operatorname{ord}(\sigma)$는 자연수이다. 정수 $m$에 대하여 다음은 모두 같은 조건이다.
- 모든 $s \in L$가 $m$을 나눈다.
- 모든 $O \in \operatorname{Orb}(\sigma)$에서 $|O| \mid m$이다. ($L$의 정의)
- $\sigma^m = i_X$이다. ((1))
- $d \mid m$이다. (원소의 위수의 (2))

따라서 $d$는 [[least-common-multiple|최소공배수]]의 (3)의 판정의 가정을 $S = L$, $\ell = d$로 만족하고, $d = \operatorname{lcm} L$이다.

**(3)** $\sigma \ne i_X$라 하자. [[symmetric-group|대칭군]]의 (2)에 의해 $S_\emptyset$의 원소는 $i_\emptyset$뿐이므로 $X \ne \emptyset$이다. $T = \{|O| : O \in \mathcal{O}(\sigma)\}$로 둔다. [[cycle-decomposition|순환 분해]]의 (2)에 의해 $\mathcal{O}(\sigma)$는 유한집합이고, $\sigma = i_X$인 것은 정확히 $|\mathcal{O}(\sigma)| = 0$일 때이므로 지금은 $\mathcal{O}(\sigma) \ne \emptyset$이다. $\mathcal{O}(\sigma) \subseteq \operatorname{Orb}(\sigma)$이므로 $T \subseteq L$이고, $T$는 (2)의 $L$처럼 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이며 공집합이 아닌 $\mathbb{N}$의 부분집합이다.

$O \in \operatorname{Orb}(\sigma) - \mathcal{O}(\sigma)$이면 $O$는 서로 다른 두 원소를 갖지 않고 공집합이 아니므로, $O$의 원소 $y$를 잡으면 $O = \{y\}$이고 $|O| = 1$이다. 따라서 $L \subseteq T \cup \{1\}$이고, $T \subseteq L$과 합치면 $1 \in L$일 때 $L = T \cup \{1\}$, $1 \notin L$일 때 $L = T$이다. 앞의 경우 [[least-common-multiple|최소공배수]]의 (4)의 (ii)에 의해 $\operatorname{lcm} L = \operatorname{lcm} T$이다. 어느 경우든 (2)에 의해 $\operatorname{ord}(\sigma) = \operatorname{lcm} T$이다.

다음으로 $\gamma_1, \dots, \gamma_n$이 진술의 열이라 하자. 순환 분해의 (3)에 의해 $n = |\mathcal{O}(\sigma)| \ge 1$이고, $\{\gamma_1, \dots, \gamma_n\} = \{\sigma_O : O \in \mathcal{O}(\sigma)\}$이며, 각 $\operatorname{supp} \gamma_i$는 $\mathcal{O}(\sigma)$의 원소이다. [[cycle-permutation|순환치환]]의 (2)에 의해 $\ell_i = |\operatorname{supp} \gamma_i|$이므로 $\ell_i \in T$이다. 거꾸로 $O \in \mathcal{O}(\sigma)$이면 어떤 $i$에서 $\sigma_O = \gamma_i$이고, 순환 분해의 (1)에 의해 $\operatorname{supp} \sigma_O = O$이므로 $|O| = |\operatorname{supp} \gamma_i| = \ell_i$이다. 따라서 $\{\ell_1, \dots, \ell_n\} = T$이고 $\operatorname{ord}(\sigma) = \operatorname{lcm}\{\ell_1, \dots, \ell_n\}$이다.

**(4)** [[prime-number|소수]]의 정의에 의해 $p$의 양의 약수는 $1$과 $p$뿐이다.

$\operatorname{ord}(\sigma) = p$라 하자. $p \ne 1$이므로 [[order-of-an-element|원소의 위수]]의 (1)에 의해 $\sigma \ne i_X$이다. 원소의 위수의 (2)에 의해 $\sigma^p = i_X$이므로 (1)에 의해 모든 궤도 $O$에서 $|O| \mid p$이고, (2)의 증명에서 본 대로 $|O|$는 자연수이므로 $|O|$는 $1$이나 $p$이다.

거꾸로 $\sigma \ne i_X$이고 모든 궤도 $O$에서 $|O|$가 $1$이나 $p$라 하자. $1 \mid p$이고 $p \mid p$이므로 (1)에 의해 $\sigma^p = i_X$이고, 원소의 위수의 (2)에 의해 $\operatorname{ord}(\sigma) \mid p$이다. 위수는 자연수이므로 $\operatorname{ord}(\sigma)$는 $1$이나 $p$이고, $\sigma \ne i_X$이므로 원소의 위수의 (1)에 의해 $1$이 아니다. 따라서 $\operatorname{ord}(\sigma) = p$이다.
:::

## 예시와 반례

:::example[서로소인 두 순환치환의 곱의 위수]
$X = \{1, 2, \dots, 10\}$에서 $\sigma = (1\ 2\ 3\ 4)(5\ 6\ 7\ 8\ 9\ 10)$이라 합시다. 두 순환치환의 받침 $\{1, 2, 3, 4\}$와 $\{5, \dots, 10\}$은 겹치지 않으므로 서로소이고, (3)에 의해
$$\operatorname{ord}(\sigma) = \operatorname{lcm}\{4, 6\} = 12$$
입니다. $4$와 $6$의 양의 공배수는 $12, 24, \dots$이고 그 가운데 가장 작은 것이 $12$입니다. 길이의 곱 $24$가 아닙니다. 실제로 $\sigma^{12}$은 (1)에 의해 항등치환이고($4 \mid 12$, $6 \mid 12$), $\sigma^{6}$은 $4 \nmid 6$이므로 항등치환이 아닙니다. $\sigma^6$은 $\{1, 2, 3, 4\}$ 위에서 $(1\ 2\ 3\ 4)^6 = (1\ 2\ 3\ 4)^2$처럼 움직여 $1$을 $3$으로 보냅니다.
:::

:::counterexample[받침이 겹치는 두 호환의 곱]
(3)은 서로소인 순환치환의 열에 대한 것입니다. $X = \{1, 2, 3\}$에서 두 호환 $(1\ 2)$와 $(2\ 3)$의 곱을 계산하면, $(2\ 3)$을 먼저 적용하므로
$$\begin{gathered} 1 \to 1 \to 2, \quad 2 \to 3 \to 3, \\ 3 \to 2 \to 1 \end{gathered}$$
이고 $(1\ 2)(2\ 3) = (1\ 2\ 3)$입니다. 이 치환의 위수는 [[cycle-permutation|순환치환]]의 (4)에 의해 $3$이지만, 곱한 두 호환의 길이의 최소공배수는 $\operatorname{lcm}\{2, 2\} = 2$입니다. 두 호환의 받침 $\{1, 2\}$와 $\{2, 3\}$이 겹치므로 (3)이 적용되지 않습니다.
:::

## 확인 질문

:::check[$X = \{1, 2, 3, 4, 5, 6\}$에서 $\sigma$가 $1, 2, 3, 4, 5, 6$을 각각 $3, 5, 6, 1, 2, 4$로 보낼 때 $\sigma$의 위수는 무엇인가?]
$4$입니다. $1 \to 3 \to 6 \to 4 \to 1$이므로 [[orbits-of-a-permutation|치환의 궤도]]의 (6)에 의해 $O_\sigma(1) = \{1, 3, 4, 6\}$은 원소가 $4$개이고, $2 \to 5 \to 2$이므로 $O_\sigma(2) = \{2, 5\}$는 원소가 $2$개입니다. 이 둘이 $X$를 덮으므로 궤도는 이 둘뿐이고, (2)에 의해 $\operatorname{ord}(\sigma) = \operatorname{lcm}\{4, 2\} = 4$입니다.
:::

:::check[$\tau$가 길이 $6$인 순환치환일 때 $\tau^2$의 위수는 무엇인가?]
$3$입니다. $\tau = (a_1\ a_2\ \cdots\ a_6)$이라 하면 $\tau^2$은 $a_1 \to a_3 \to a_5 \to a_1$, $a_2 \to a_4 \to a_6 \to a_2$로 움직이고 나머지 점을 고정합니다. 따라서 $\tau^2$의 궤도는 원소가 $3$개인 것 둘과 원소가 $1$개인 것들이고, (2)에 의해 위수는 $\operatorname{lcm}\{3, 1\} = 3$입니다(고정점이 없으면 $\operatorname{lcm}\{3\} = 3$).
:::
