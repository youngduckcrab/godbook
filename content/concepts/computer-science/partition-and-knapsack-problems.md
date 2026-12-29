---
title: 이등분 문제와 배낭 문제
title_en: The Partition and Knapsack Problems
aliases: [이등분 문제, 분할 문제, 배낭 문제, PARTITION, KNAPSACK, partition problem, 0-1 knapsack problem]
kind: corollary
field: computer-science
msc: ["68Q17", "90C27"]
level: undergrad
summary: 수의 목록을 합이 같은 두 무리로 나눌 수 있는지 묻는 이등분 문제와, 무게의 한도 안에서 값이 목표 이상이 되게 물건을 고를 수 있는지 묻는 배낭 문제는 모두 NP 완전이다. 이등분은 수 두 개를 덧붙여, 배낭은 무게와 값을 같게 두어 부분집합의 합 문제에서 환원한다. 모든 수의 합이 작은 이등분 문제는 다항 시간에 풀린다.
requires: [subset-sum-problem, np-complete-language, polynomial-time-reduction, class-np, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-binary-arithmetic, time-and-space-of-a-turing-machine, sum-over-a-finite-set]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Problems/Partition.lean:56 (Partition), 98 (mem_NP), 106 (toPartition), 109 (toPartition_mem_iff), 156 (Partition_npComplete); Complexity/Computability/Complexity/Problems/Knapsack.lean:57 (Knapsack), 110 (mem_NP), 119 (toKnapsack), 122 (toKnapsack_mem_iff), 155 (Knapsack_npComplete)"
    checked: original
    note: "덧붙이는 두 수 S + 1 과 2t + 1, 무게와 값을 같게 두는 것이 이 항목과 같다. 출처는 이등분 문제가 NP 에 속하는 것을 검증기로 보이고, 이 항목은 부분집합의 합 문제로 환원해 보인다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Komplexität, 02_komplexitaet.tex:1721 (Def Rucksack-Problem), 1728–1735 (Bem, 판정하는 꼴), 1743 (NP 완전이라는 정리)"
    checked: original
    note: "출처는 배낭 문제를 값을 가장 크게 하는 문제로 정하고, 값의 목표를 함께 주는 판정하는 꼴을 Bem 에 적는다. 이 항목의 언어는 판정하는 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 목록의 부호 $\operatorname{nums}(a_1, \dots, a_r) \in \{0, 1, \#\}^*$와 언어 $\mathrm{SUBSETSUM}$은 [[subset-sum-problem|부분집합의 합 문제]]의 것이다. 곧 수는 $0$으로 시작하지 않는 이진 표기로 적고, $0$은 빈 항으로 적으며, $r = 0$이어도 된다. $\mathsf{FP}$, $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], 다항 시간에 환원한다는 것은 [[polynomial-time-reduction|다항 시간 환원]], NP 완전은 [[np-complete-language|NP 완전 언어]], 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], $\sum_{i \in I}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 아래의 언어는 모두 $\{0, 1, \#\}$ 위의 언어이다.

**이등분 문제.** 수 $r \ge 0$, $a_1, \dots, a_r$에 대하여, $I^c = \{1, \dots, r\} - I$로 쓸 때
$$
\sum_{i \in I} a_i = \sum_{i \in I^c} a_i
$$
인 $I \subseteq \{1, \dots, r\}$가 있는 부호 $\operatorname{nums}(a_1, \dots, a_r)$ 전체의 언어를 $\mathrm{PARTITION}$으로 쓴다. $I$나 $I^c$가 공집합이어도 되고, 두 무리의 개수가 달라도 된다. $r = 0$이면 $\varepsilon = \operatorname{nums}(\,) \in \mathrm{PARTITION}$이다.

**배낭 문제.** 수 $r \ge 0$, $W$, $V$, $w_1, v_1, \dots, w_r, v_r$에 대하여
$$
\sum_{i \in I} w_i \le W, \qquad \sum_{i \in I} v_i \ge V
$$
인 $I \subseteq \{1, \dots, r\}$가 있는 부호 $\operatorname{nums}(W, V, w_1, v_1, \dots, w_r, v_r)$ 전체의 언어를 $\mathrm{KNAPSACK}$으로 쓴다. $w_i$는 $i$번째 물건의 **무게**, $v_i$는 **값**, $W$는 무게의 **한도**, $V$는 값의 목표이다.

다음이 성립한다. (1), (2), (5)에서 $S = a_1 + \cdots + a_r$이고, $r = 0$이면 $S = 0$이다.

1. (이등분을 부분집합의 합으로) $\operatorname{nums}(a_1, \dots, a_r) \in \mathrm{PARTITION}$인 것은 정확히 $S$가 짝수이고 $\sum_{i \in I} a_i = S/2$인 $I \subseteq \{1, \dots, r\}$가 있을 때이다. $y = \operatorname{nums}(a_1, \dots, a_r)$이고 $S$가 짝수이면 $\operatorname{nums}(S/2, a_1, \dots, a_r)$, 다른 $y \in \{0, 1, \#\}^*$에서는 $\operatorname{nums}(1)$인 함수는 $\mathsf{FP}$의 원소이고, $\mathrm{PARTITION}$을 $\mathrm{SUBSETSUM}$으로 다항 시간에 환원한다.
2. (부분집합의 합을 이등분으로) 모든 $r \ge 0$과 수 $t$, $a_1, \dots, a_r$에서, $\operatorname{nums}(t, a_1, \dots, a_r) \in \mathrm{SUBSETSUM}$인 것은 정확히 $\operatorname{nums}(a_1, \dots, a_r, S + 1, 2t + 1) \in \mathrm{PARTITION}$일 때이다. $r = 0$, $S = 0$, $t > S$인 때도 그렇고, $t > S$이면 두 부호가 모두 자기 언어에 속하지 않는다. $y = \operatorname{nums}(t, a_1, \dots, a_r)$이면 $\operatorname{nums}(a_1, \dots, a_r, S + 1, 2t + 1)$이고 다른 $y \in \{0, 1, \#\}^*$에서는 $\operatorname{nums}(1)$인 함수는 $\mathsf{FP}$의 원소이고, $\mathrm{SUBSETSUM}$을 $\mathrm{PARTITION}$으로 다항 시간에 환원한다.
3. (배낭)
   - (i) $\mathrm{KNAPSACK} \in \mathsf{NP}$이다.
   - (ii) $\sum_{i \in I} a_i = t$인 $I \subseteq \{1, \dots, r\}$가 있는 것은 정확히 $\operatorname{nums}(t, t, a_1, a_1, \dots, a_r, a_r) \in \mathrm{KNAPSACK}$일 때이다. $y = \operatorname{nums}(t, a_1, \dots, a_r)$이면 이 부호이고 다른 $y \in \{0, 1, \#\}^*$에서는 $\operatorname{nums}(0, 1)$인 함수는 $\mathsf{FP}$의 원소이고, $\mathrm{SUBSETSUM}$을 $\mathrm{KNAPSACK}$으로 다항 시간에 환원한다.
4. (NP 완전) $\mathrm{SUBSETSUM}$, $\mathrm{PARTITION}$, $\mathrm{KNAPSACK}$은 모두 $\mathsf{NP}$에 속하고 NP 완전이다. 따라서 셋 가운데 어느 하나가 $\mathsf{P}$에 속하는 것은 정확히 $\mathsf{P} = \mathsf{NP}$일 때이다.
5. (합이 작은 이등분) $E$가 입력 알파벳이라 하자. "$y = \operatorname{nums}(a_1, \dots, a_r) \in \mathrm{PARTITION}$인 $r \ge 0$과 수 $a_1, \dots, a_r$가 있고 $S \le |w|$이다"는 $(y, w) \in \{0, 1, \#\}^* \times E^*$에 대한 다항 시간 관계이다.
:::

:::english
The code $\operatorname{nums}(a_1, \dots, a_r) \in \{0, 1, \#\}^*$ of a list of numbers and the language $\mathrm{SUBSETSUM}$ are as in "The Subset Sum Problem". That is, numbers are written in binary representation not beginning with $0$, the number $0$ is written as an empty item, and $r = 0$ is allowed. $\mathsf{FP}$ and $\mathsf{P}$ are as in "Polynomial-Time Functions and the Class P", $\mathsf{NP}$ is as in "Certificates and the Class NP", polynomial-time reductions are as in "Polynomial-Time Reduction", NP-completeness is as in "NP-Complete Languages", numbers and input alphabets are as in the item on time and space of a Turing machine, and $\sum_{i \in I}$ is as in the item on sums over a finite set. All languages below are languages over $\{0, 1, \#\}$.

**The partition problem.** The language of all codes $\operatorname{nums}(a_1, \dots, a_r)$, for numbers $r \ge 0$, $a_1, \dots, a_r$, for which there is $I \subseteq \{1, \dots, r\}$ such that, with $I^c = \{1, \dots, r\} - I$,
$$
\sum_{i \in I} a_i = \sum_{i \in I^c} a_i
$$
is written $\mathrm{PARTITION}$. Either $I$ or $I^c$ may be empty, and the two groups may have different numbers of members. For $r = 0$ we have $\varepsilon = \operatorname{nums}(\,) \in \mathrm{PARTITION}$.

**The knapsack problem.** The language of all codes $\operatorname{nums}(W, V, w_1, v_1, \dots, w_r, v_r)$, for numbers $r \ge 0$, $W$, $V$, $w_1, v_1, \dots, w_r, v_r$, for which there is $I \subseteq \{1, \dots, r\}$ with
$$
\sum_{i \in I} w_i \le W, \qquad \sum_{i \in I} v_i \ge V
$$
is written $\mathrm{KNAPSACK}$. Here $w_i$ is the **weight** and $v_i$ the **value** of the $i$-th item, $W$ is the **capacity**, and $V$ is the target for the value.

The following hold. In (1), (2) and (5), $S = a_1 + \cdots + a_r$, and $S = 0$ if $r = 0$.

1. (From partition to subset sum) $\operatorname{nums}(a_1, \dots, a_r) \in \mathrm{PARTITION}$ if and only if $S$ is even and there is $I \subseteq \{1, \dots, r\}$ with $\sum_{i \in I} a_i = S/2$. The function with value $\operatorname{nums}(S/2, a_1, \dots, a_r)$ if $y = \operatorname{nums}(a_1, \dots, a_r)$ and $S$ is even, and $\operatorname{nums}(1)$ for the other $y \in \{0, 1, \#\}^*$, is an element of $\mathsf{FP}$ and reduces $\mathrm{PARTITION}$ to $\mathrm{SUBSETSUM}$ in polynomial time.
2. (From subset sum to partition) For all $r \ge 0$ and numbers $t$, $a_1, \dots, a_r$, $\operatorname{nums}(t, a_1, \dots, a_r) \in \mathrm{SUBSETSUM}$ if and only if $\operatorname{nums}(a_1, \dots, a_r, S + 1, 2t + 1) \in \mathrm{PARTITION}$. This includes the cases $r = 0$, $S = 0$ and $t > S$, and if $t > S$, neither code belongs to its language. The function with value $\operatorname{nums}(a_1, \dots, a_r, S + 1, 2t + 1)$ if $y = \operatorname{nums}(t, a_1, \dots, a_r)$, and $\operatorname{nums}(1)$ for the other $y \in \{0, 1, \#\}^*$, is an element of $\mathsf{FP}$ and reduces $\mathrm{SUBSETSUM}$ to $\mathrm{PARTITION}$ in polynomial time.
3. (Knapsack)
   - (i) $\mathrm{KNAPSACK} \in \mathsf{NP}$.
   - (ii) There is $I \subseteq \{1, \dots, r\}$ with $\sum_{i \in I} a_i = t$ if and only if $\operatorname{nums}(t, t, a_1, a_1, \dots, a_r, a_r) \in \mathrm{KNAPSACK}$. The function with this code as its value if $y = \operatorname{nums}(t, a_1, \dots, a_r)$, and $\operatorname{nums}(0, 1)$ for the other $y \in \{0, 1, \#\}^*$, is an element of $\mathsf{FP}$ and reduces $\mathrm{SUBSETSUM}$ to $\mathrm{KNAPSACK}$ in polynomial time.
4. (NP-completeness) $\mathrm{SUBSETSUM}$, $\mathrm{PARTITION}$ and $\mathrm{KNAPSACK}$ all belong to $\mathsf{NP}$ and are NP-complete. Hence any one of the three belongs to $\mathsf{P}$ if and only if $\mathsf{P} = \mathsf{NP}$.
5. (Partition with a small sum) Let $E$ be an input alphabet. "There are $r \ge 0$ and numbers $a_1, \dots, a_r$ with $y = \operatorname{nums}(a_1, \dots, a_r) \in \mathrm{PARTITION}$, and $S \le |w|$" is a polynomial-time relation of $(y, w) \in \{0, 1, \#\}^* \times E^*$.
:::

## 직관

두 사람이 물건을 나누어 가지되 값의 합이 똑같게 하고 싶습니다. 이것이 이등분 문제입니다. 전체의 합이 $S$이면 한 사람의 몫이 $S/2$여야 하므로, $S$가 짝수이면 이등분 문제는 목표가 $S/2$로 정해진 부분집합의 합 문제입니다. $S$가 홀수이면 답은 언제나 "없다"입니다. 목표가 정해졌으니 더 쉬울 것 같지만 그렇지 않습니다. 저울에 추를 두 개 더 올려 원하는 목표를 흉내 낼 수 있기 때문입니다.

두 추의 무게를 $S + 1$과 $2t + 1$로 잡습니다. 모두 더하면 $2(S + t + 1)$이므로 저울의 한쪽은 $S + t + 1$이어야 합니다. 두 추를 같은 쪽에 올리면 이미 그보다 무거우므로 두 추는 서로 다른 쪽에 놓입니다. $S + 1$이 놓인 쪽에는 정확히 $t$만큼이 더 필요합니다. 그것이 바로 원래 목록에서 합이 $t$인 부분집합입니다. $1$을 더해 둔 덕분에 모든 수가 $0$이거나 목록이 비어 있어도 같은 말이 통합니다.

배낭 문제에는 조건이 둘입니다. 무게는 한도를 넘지 않아야 하고 값은 목표에 닿아야 합니다. 물건마다 무게와 값을 같게 두고 한도와 목표도 같게 두면, 두 부등식이 위아래에서 조여 등식이 됩니다. 부분집합의 합 문제는 배낭 문제의 이런 특별한 경우입니다.

## 증명

:::idea
(1)은 두 무리의 합이 같으면 각각 전체의 절반이라는 것이다. (2)는 덧붙인 두 수가 같은 무리에 들어갈 수 없다는 것에서 나온다. (3)은 무게와 값을 같게 두면 두 부등식이 등식이 된다는 것이다.
:::

:::hint[두 수를 같은 무리에 넣으면]
$(S + 1) + (2t + 1)$과 전체의 절반 $S + t + 1$ 가운데 어느 것이 큰가? 두 수가 모두 빠진 무리의 합은 얼마 이하인가?
:::

:::proof
[[subset-sum-problem|부분집합의 합 문제]]의 번호는 "SS", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 번호는 "BA", [[sum-over-a-finite-set|유한집합 위의 합]]의 번호는 "합"을 붙여 인용한다. 상수, 사영, 이어 붙이기([[polynomial-time-function|다항 시간 함수]]의 (6))와 합성, 경우 나누기, 논리 연산과 대입(CL (1)–(4))은 다시 적지 않고 쓴다. 부호인지, 항이 하나 이상인지는 SS (1)의 (i)과 LO (1)의 (ii)로 판정하고, $y = \operatorname{nums}(t, a_1, \dots, a_r)$에서 $\operatorname{bin}(t)$와 $\operatorname{nums}(a_1, \dots, a_r)$는 CL (7)의 $\operatorname{before}_{\#}(y)$와 $\operatorname{after}_{\#}(y)$이다. $\operatorname{bin}(S)$는 BA (4)로 얻고, 이 $S$는 합 (2)의 (ii)에 의해 $\sum_{i \in \{1, \dots, r\}} a_i$이다.

**(1)** 합 (5)의 (ii)에 의해 $\sum_{i \in I} a_i + \sum_{i \in I^c} a_i = S$이다. 그러므로 두 합이 같은 것은 정확히 $2 \sum_{i \in I} a_i = S$일 때이다. 이것이 첫 문장이다. $S$를 $2$로 나눈 나머지와 몫은 BA (2)로 얻으므로 이 함수는 $\mathsf{FP}$의 원소이다. $y$가 부호이고 $S$가 짝수이면 첫 문장에 의해 $y \in \mathrm{PARTITION}$인 것은 정확히 값이 $\mathrm{SUBSETSUM}$에 속할 때이다. $y$가 부호가 아니거나 $S$가 홀수이면 $y \notin \mathrm{PARTITION}$이고, $\operatorname{nums}(1)$은 목표가 $1$이고 다른 수가 없으므로 $\mathrm{SUBSETSUM}$에 속하지 않는다.

**(2)** $a_{r+1} = S + 1$, $a_{r+2} = 2t + 1$로 두자. $r + 2$개의 수를 모두 더하면 $2(S + t + 1)$이므로, (1)의 첫 문장에 의해 오른쪽의 조건은 $\sum_{i \in I'} a_i = S + t + 1$인 $I' \subseteq \{1, \dots, r + 2\}$가 있다는 것이다.

$I \subseteq \{1, \dots, r\}$이고 $\sum_{i \in I} a_i = t$이면 $I' = I \cup \{r + 1\}$에서 합이 $t + S + 1$이다.

거꾸로 그런 $I'$이 있다고 하고 $I = I' \cap \{1, \dots, r\}$, $s = \sum_{i \in I} a_i$라 하자. 합 (5)의 (iii)에 의해 $0 \le s \le S$이다.
- $r + 1$과 $r + 2$가 모두 $I'$에 속하면 합은 $S + 2t + 2$ 이상이고, 이것은 $S + t + 1$보다 크므로 모순이다.
- 둘 다 속하지 않으면 합은 $s \le S < S + t + 1$이므로 모순이다.
- $r + 1$만 속하면 $s + S + 1 = S + t + 1$이므로 $s = t$이다.
- $r + 2$만 속하면 $s + 2t + 1 = S + t + 1$이므로 $s = S - t$이다. 합 (5)의 (ii)에 의해 $\{1, \dots, r\} - I$에서의 합이 $S - s = t$이다.

어느 경우든 $\{1, \dots, r\}$의 부분집합 가운데 합이 $t$인 것이 있다. 이 논증에는 $r$, $S$, $t$에 대한 가정이 없다. $t > S$이면 합 (5)의 (iii)에 의해 합이 $t$인 부분집합이 없으므로 왼쪽이 성립하지 않고, 따라서 오른쪽도 성립하지 않는다.

$\operatorname{bin}(S + 1)$과 $\operatorname{bin}(2t + 1)$은 BA (2)로 얻고, 목록의 뒤에 항을 붙이는 것은 LO (1)의 (iv)이므로 이 함수는 $\mathsf{FP}$의 원소이다. $y$가 항이 하나 이상인 부호가 아니면 $y \notin \mathrm{SUBSETSUM}$이고, $\operatorname{nums}(1)$은 합이 홀수이므로 (1)에 의해 $\mathrm{PARTITION}$에 속하지 않는다.

**(3)** (i) $R(y, g)$를 "$y$는 항의 개수가 짝수이고 $2$ 이상인 부호 $\operatorname{nums}(W, V, w_1, v_1, \dots, w_r, v_r)$이고, $|g| \le |y|$이며, $I = \{i : 1 \le i \le r,\ i \le |g|,\ g(i) = 1\}$에서 $\sum_{i \in I} w_i \le W$이고 $\sum_{i \in I} v_i \ge V$이다"로 정한다. 항의 개수가 짝수인지는 LO (1)의 (ii)와 BF (2)의 (v)로 판정한다. $y' = \operatorname{nums}(w_1, v_1, \dots, w_r, v_r)$는 LO (1)의 (v)의 $\operatorname{dropL}_{\#}(y, 1^2)$이다. $w_i$는 $y'$의 $2i - 1$번째 항, $v_i$는 $2i$번째 항이다. $g$의 글자 $1$을 $10$으로, $0$을 $00$으로 바꾼 단어를 $g_1$, $1$을 $01$로, $0$을 $00$으로 바꾼 단어를 $g_2$라 하자(BF (1)의 (iii)). SS (1)의 (ii)의 함수의 $(y', g_1)$에서의 값이 $\operatorname{bin}(\sum_{i \in I} w_i)$이고 $(y', g_2)$에서의 값이 $\operatorname{bin}(\sum_{i \in I} v_i)$이다. $W$, $V$와 견주는 것은 BA (2)이다. 그러므로 $R \in \mathsf{P}$이다.

$R(y, g)$이면 $y \in \mathrm{KNAPSACK}$이다. 거꾸로 $y \in \mathrm{KNAPSACK}$이면 조건을 만족하는 $I$에서, $i \in I$일 때 $g(i) = 1$이고 아니면 $g(i) = 0$인 길이 $r$인 $g$가 $R(y, g)$를 만족한다. $r \le |y|$이기 때문이다. [[class-np|증명서와 NP]]의 (2)의 (iii)을 $p(n) = n$으로 쓴다.

(ii) $w_i = v_i = a_i$이고 $W = V = t$이면 배낭의 두 조건은 $\sum_{i \in I} a_i \le t$와 $\sum_{i \in I} a_i \ge t$이고, 둘이 함께 성립하는 것은 $\sum_{i \in I} a_i = t$와 같다. 목록 $\operatorname{nums}(t, a_1, \dots, a_r)$의 항 $x$마다 $x\#x\#$을 차례로 이으면 이 부호이므로 LO (3)에 의해 이 함수는 $\mathsf{FP}$의 원소이다. $y$가 항이 하나 이상인 부호가 아니면 $y \notin \mathrm{SUBSETSUM}$이고, $\operatorname{nums}(0, 1)$은 물건이 없고 값의 목표가 $1$이므로 $\mathrm{KNAPSACK}$에 속하지 않는다.

**(4)** $\mathrm{SUBSETSUM}$은 SS (5)의 (i), (iii)이다. [[polynomial-time-reduction|다항 시간 환원]]의 (4)에 의해 $\mathsf{NP}$는 아래로 닫혀 있으므로 (1)에서 $\mathrm{PARTITION} \in \mathsf{NP}$이고, $\mathrm{KNAPSACK} \in \mathsf{NP}$는 (3)의 (i)이다. $\mathrm{SUBSETSUM}$이 NP 완전이므로 (2), (3)의 (ii)와 [[np-complete-language|NP 완전 언어]]의 (2)의 (i)에 의해 둘 다 NP 완전이다. 마지막 문장은 같은 항목의 (3)의 (ii)이다.

**(5)** $y$가 부호이고 $S \le |w|$인지는 BA (3)으로 $\operatorname{bin}(|w|)$를 얻어 BA (2)로 판정한다. 그때 (1)의 함수의 값을 $y_1$이라 하면 $y \in \mathrm{PARTITION}$인 것은 정확히 $y_1 \in \mathrm{SUBSETSUM}$일 때이다. $S$가 짝수이면 $y_1$의 목표 $S/2$는 $|w|$ 이하이므로 SS (6)의 (i)의 관계에 $(y_1, w)$를 넣어 판정한다. $S$가 홀수이면 $y \notin \mathrm{PARTITION}$이다.
:::

## 예시와 반례

:::example[두 수를 덧붙이기]
수가 $2$, $5$, $7$, $4$이면 $S = 18$입니다. 목표가 $t = 6$이면 덧붙이는 수는 $19$와 $13$이고 모두 더하면 $50$입니다. $\{19, 2, 4\}$와 $\{5, 7, 13\}$의 합이 모두 $25$이고, $19$와 같은 무리에 있는 $2$와 $4$의 합이 $6$입니다.

목표가 $t = 10$이면 덧붙이는 수는 $19$와 $21$이고 합은 $58$입니다. 합이 $29$인 무리가 있다면 $19$가 든 무리에 $10$이 더 있어야 합니다. 두 수의 합은 $7$, $9$, $6$, $12$, $9$, $11$이고 세 수의 합은 $14$, $11$, $13$, $16$이므로 $10$은 나오지 않습니다. 하나만 고르거나 넷을 다 골라도 $10$이 아닙니다. 그래서 이등분할 수 없습니다.
:::

:::example[경계에 놓인 목록]
| $t$ | 수 | 덧붙인 목록 | 두 언어에 속하는가 |
|---|---|---|---|
| $0$ | 없음 | $1, 1$ | 속한다 |
| $2$ | 없음 | $1, 5$ | 속하지 않는다 |
| $0$ | $0, 0$ | $0, 0, 1, 1$ | 속한다 |
| $4$ | $3$ | $3, 4, 9$ | 속하지 않는다 |

첫 줄과 둘째 줄은 목록이 빈 경우, 셋째 줄은 $S = 0$인 경우, 넷째 줄은 $t > S$인 경우입니다. 넷째 줄의 합은 $16$으로 짝수이지만 $9$ 하나가 절반 $8$보다 큽니다.
:::

:::counterexample[합이 짝수인 것만으로는 모자란다]
$1$, $1$, $4$의 합은 $6$으로 짝수이지만 합이 $3$인 부분집합은 없습니다. $4$가 들어 있으면 합이 $4$ 이상이고, 들어 있지 않으면 $2$ 이하이기 때문입니다. (1)의 두 조건 가운데 뒤의 것이 필요합니다.
:::

:::counterexample[무게에 견준 값이 큰 것부터 담으면]
한도가 $W = 6$이고 물건이 셋이라고 합시다. 무게와 값은 차례로 $(4, 6)$, $(3, 4)$, $(3, 4)$입니다. 무게 $1$마다의 값은 $3/2$, $4/3$, $4/3$이므로 첫째 물건이 가장 좋아 보입니다. 그것을 담으면 남은 한도가 $2$여서 다른 것을 담을 수 없고 값은 $6$입니다. 둘째와 셋째를 담으면 무게가 $6$이고 값이 $8$입니다. 그래서 $V = 8$일 때 답은 "있다"인데, 이 방법은 그 답을 찾지 못합니다.
:::

## 확인 질문

:::check[값의 목표가 0 인 배낭 문제의 답은 무엇일까요?]
언제나 "있다"입니다. $I = \emptyset$이면 무게의 합과 값의 합이 모두 $0$이므로, 한도 $W$가 무엇이든 $0 \le W$이고 $0 \ge V = 0$입니다. $W = 0$이어도 그렇습니다.
:::

:::check[S + 1 과 2t + 1 대신 2S − t 와 S + t 를 덧붙이면 어떨까요?]
$0 \le t \le S$이고 $S \ge 1$이면 이것도 됩니다. 모두 더하면 $4S$이므로 한 무리의 합은 $2S$입니다. 두 수의 합은 $3S$로 $2S$보다 크고, 두 수가 모두 빠진 무리의 합은 $S$ 이하로 $2S$보다 작습니다. 그래서 두 수는 다른 무리에 있고, $2S - t$가 든 무리에는 $t$가 더 있습니다. $S = 0$이면 $3S > 2S$가 성립하지 않아 이 논증을 쓸 수 없고, $t > 2S$이면 $2S - t$가 음수입니다. $S + 1$과 $2t + 1$은 이런 경우를 나누지 않아도 됩니다.
:::
