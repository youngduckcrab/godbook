---
title: 독립의 예와 반례
title_en: Examples of Independence
aliases: [쌍마다 독립이지만 서로 독립이 아닌 사건, examples of independent events]
kind: proposition
field: probability
msc: ["60A05"]
level: undergrad
summary: 네 결과의 균등 확률공간에서 쌍마다 독립이지만 서로 독립이 아닌 세 사건, 여덟 결과의 균등 확률공간에서 모든 사건의 교집합에서는 곱의 등식이 맞지만 어느 두 사건도 독립이 아닌 세 사건, 같은 두 사건이 확률 질량 함수에 따라 독립이기도 하고 아니기도 한 예를 계산한다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, real-number-arithmetic, discrete-probability-space, properties-of-probability, uniform-distribution, conditional-probability, independent-events, mutually-independent-events]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 4.1절 Discrete Conditional Probability, Definition 4.2 뒤의 두 문단 (p.141); 4.1절 연습문제 7, 8 (p.151), 33 (p.155), 54 (p.160)
    checked: original
    note: "(1)은 출처 p.141 이 '쌍마다 독립이어도 서로 독립이 아닐 수 있다'의 예로 가리키는 연습문제 7 의 (a)(p.151, 두 번 던진 동전의 첫째 앞면, 둘째 앞면, 두 결과가 같음)와 같은 결론이고, 결과 1, 2, 3, 4 를 HH, HT, TH, TT 로 읽으면 A_1, A_2, A_3 은 그 세 사건과 같은 대상이다. (1)의 (iii)은 연습문제 7 의 (b)(C 가 A, B 와 각각 독립이지만 A ∩ B 와는 독립이 아님)와 같은 발상이다. (2)는 출처 p.141 이 가리키는 연습문제 8(p.151, 질량 1/8, 1/8, 3/16, …의 여섯 결과에서 P(A ∩ B ∩ C) = P(A)P(B)P(C) 이지만 어느 두 사건도 독립이 아님)과 같은 결론을 균등 확률공간에서 보인 것이다. 예시 '서로 독립이 아닌 사건을 여사건으로 바꾸면 깨지는 곱의 등식'은 출처 연습문제 33(p.155)이 A_i 를 그 자신이나 여사건으로 바꾼 여덟 가지 (B_1, B_2, B_3) 의 곱의 등식을 다루는 것과 같은 대상이다. (3)의 '확률 질량 함수를 바꾸면 독립이 깨진다' 는 출처 연습문제 54 의 (b)(p.160, 카드 한 장을 빼면 무늬 사건과 숫자 사건이 독립이 아니게 된다)와 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(출처 p.141 의 'it is a fact' 대조, 경계 경우 P(F) = 0, 1). 독립 검토 없음."
added: 2026-12-02
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이며, 두 사건의 독립은 [[independent-events|두 사건의 독립]]의 것이고, 서로 독립과 쌍마다 독립은 [[mutually-independent-events|여러 사건의 독립]]의 것이다.

다음이 성립한다.

1. (쌍마다 독립이지만 서로 독립이 아닌 세 사건) $\Omega = \{1, 2, 3, 4\}$ 위의 균등 확률공간에서 $A_1 = \{1, 2\}$, $A_2 = \{1, 3\}$, $A_3 = \{1, 4\}$라 하자.
   - (i) $A_1, A_2, A_3$은 쌍마다 독립이다.
   - (ii) $P(A_1 \cap A_2 \cap A_3) = 1/4$이고 $P(A_1)\,P(A_2)\,P(A_3) = 1/8$이다. 따라서 $A_1, A_2, A_3$은 서로 독립이 아니다.
   - (iii) $P(A_1 \mid A_2) = 1/2 = P(A_1)$이지만 $P(A_1 \mid A_2 \cap A_3) = 1$이다.
2. (모든 사건의 교집합에서만 곱이 맞는 세 사건) $\Omega = \{1, \dots, 8\}$ 위의 균등 확률공간에서 $A_1 = \{1, 2, 3, 4\}$, $A_2 = \{1, 2, 3, 5\}$, $A_3 = \{1, 6, 7, 8\}$이라 하자. $P(A_1 \cap A_2 \cap A_3) = P(A_1)\,P(A_2)\,P(A_3) = 1/8$이지만, $A_1, A_2, A_3$ 가운데 어느 두 사건도 독립이 아니다.
3. (확률 질량 함수에 따라 달라지는 독립) $\Omega = \{1, 2, 3, 4\}$, $E = \{1, 2\}$, $F = \{1, 3\}$이라 하자.
   - (i) $\Omega$ 위의 균등 확률공간에서 $E$와 $F$는 독립이다.
   - (ii) $m'(1) = 1/2$, $m'(2) = m'(3) = m'(4) = 1/6$이면 $(\Omega, m')$은 이산 확률공간이고, 그 확률 $P'$에서 $P'(E) = P'(F) = 2/3$, $P'(E \cap F) = 1/2$이어서 $E$와 $F$는 독립이 아니다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, uniform probability spaces as in the entry on the uniform distribution, independence of two events as in the entry of that name, and mutual and pairwise independence as in the entry on mutual independence of events.

The following hold.

1. (Three events that are pairwise but not mutually independent) In the uniform probability space on $\Omega = \{1, 2, 3, 4\}$, let $A_1 = \{1, 2\}$, $A_2 = \{1, 3\}$, $A_3 = \{1, 4\}$.
   - (i) $A_1, A_2, A_3$ are pairwise independent.
   - (ii) $P(A_1 \cap A_2 \cap A_3) = 1/4$ and $P(A_1)\,P(A_2)\,P(A_3) = 1/8$. Hence $A_1, A_2, A_3$ are not mutually independent.
   - (iii) $P(A_1 \mid A_2) = 1/2 = P(A_1)$, but $P(A_1 \mid A_2 \cap A_3) = 1$.
2. (Three events for which the product holds only for the intersection of all of them) In the uniform probability space on $\Omega = \{1, \dots, 8\}$, let $A_1 = \{1, 2, 3, 4\}$, $A_2 = \{1, 2, 3, 5\}$, $A_3 = \{1, 6, 7, 8\}$. Then $P(A_1 \cap A_2 \cap A_3) = P(A_1)\,P(A_2)\,P(A_3) = 1/8$, but no two of $A_1, A_2, A_3$ are independent.
3. (Independence depending on the mass function) Let $\Omega = \{1, 2, 3, 4\}$, $E = \{1, 2\}$, $F = \{1, 3\}$.
   - (i) In the uniform probability space on $\Omega$, $E$ and $F$ are independent.
   - (ii) If $m'(1) = 1/2$ and $m'(2) = m'(3) = m'(4) = 1/6$, then $(\Omega, m')$ is a discrete probability space, and for its probability $P'$, $P'(E) = P'(F) = 2/3$ and $P'(E \cap F) = 1/2$, so $E$ and $F$ are not independent.
:::

## 직관

(1)의 세 사건은 모두 결과 $1$을 품고 나머지 결과를 하나씩 나누어 가집니다. 두 사건만 보면 서로에 대해 아무것도 알려 주지 않지만, $A_2$와 $A_3$이 함께 일어났다는 것을 알면 결과가 $1$뿐이어서 $A_1$도 반드시 일어납니다((1)의 (iii)). 이 예에서는 쌍마다 확인한 곱의 등식이 셋을 함께 볼 때의 정보를 담지 못합니다.

(2)는 거꾸로 셋 전부의 교집합에서는 곱이 맞도록 수를 맞추었지만, 두 개씩 보면 모두 곱이 맞지 않습니다. 그래서 서로 독립을 정의할 때는 고를 수 있는 모든 사건의 모임에서 곱의 등식을 요구합니다. (3)은 독립이 사건의 모양만으로 정해지는 성질이 아니라 확률 질량 함수에 따라 정해진다는 것을 보입니다.

## 증명

:::idea
모든 공간이 유한이므로 교집합을 나열하고 [[uniform-distribution|균등 분포]]의 (2)나 질량의 합으로 확률을 계산해 곱과 비교한다.
:::

:::proof
균등 확률공간의 확률은 [[uniform-distribution|균등 분포]]의 (2)에 의해 원소의 개수를 $|\Omega|$로 나눈 것이다. 나열한 집합의 원소의 개수는 나열한 서로 다른 원소의 개수이다([[finite-set]], [[number-of-elements-is-unique]]). 실수의 계산은 [[real-number-arithmetic]]의 것이다.

**1의 증명.** 각 $A_k$는 원소가 $2$개이므로 $P(A_k) = 1/2$이다. 서로 다른 두 사건의 교집합은 $A_1 \cap A_2 = A_1 \cap A_3 = A_2 \cap A_3 = \{1\}$이고 확률이 $1/4 = (1/2)(1/2)$이므로, 세 쌍이 모두 독립이고 [[independent-events|두 사건의 독립]]의 (2)에 의해 순서를 바꾼 쌍도 독립이다. 그래서 (i)이 성립한다. $A_1 \cap A_2 \cap A_3 = \{1\}$이므로 그 확률은 $1/4$이고, $P(A_1)\,P(A_2)\,P(A_3) = 1/8$이다. 서로 독립의 정의를 증가하는 번호의 열 $1 < 2 < 3$에 쓰면 두 수가 같아야 하는데 $1/4 \ne 1/8$이므로 (ii)가 성립한다. (iii) [[conditional-probability|조건부 확률]]의 정의에 의해 $P(A_1 \mid A_2) = (1/4)/(1/2) = 1/2$이고, $A_2 \cap A_3 = \{1\} \subseteq A_1$이므로 조건부 확률의 (2)에 의해 $P(A_1 \mid A_2 \cap A_3) = 1$이다.

**2의 증명.** 각 사건은 원소가 $4$개이므로 확률이 $1/2$이다. $A_1 \cap A_2 \cap A_3 = \{1\}$이므로 그 확률은 $1/8 = (1/2)^3$이다. 두 사건의 교집합은 $A_1 \cap A_2 = \{1, 2, 3\}$, $A_1 \cap A_3 = \{1\}$, $A_2 \cap A_3 = \{1\}$이고 확률이 차례로 $3/8$, $1/8$, $1/8$이어서 어느 것도 $1/4 = (1/2)(1/2)$이 아니다. 그래서 어느 두 사건도 독립이 아니다([[independent-events|두 사건의 독립]]의 (2)에 의해 순서를 바꾸어도 같다).

**3의 증명.** (i) $P(E) = P(F) = 2/4 = 1/2$이고 $E \cap F = \{1\}$이므로 $P(E \cap F) = 1/4 = (1/2)(1/2)$이다. (ii) $m'$의 값은 $0$ 이상이고 합이 $1/2 + 3 \cdot (1/6) = 1$이므로 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 이산 확률공간이다. 그 확률은 유한 합이므로 $P'(E) = m'(1) + m'(2) = 2/3$, $P'(F) = m'(1) + m'(3) = 2/3$, $P'(E \cap F) = m'(1) = 1/2$이고, $P'(E)\,P'(F) = 4/9 \ne 1/2$이다.
:::

## 예시와 반례

:::example[서로 독립이 아닌 사건을 여사건으로 바꾸면 깨지는 곱의 등식]
(2)의 세 사건의 여사건은 $\Omega - A_1 = \{5, 6, 7, 8\}$, $\Omega - A_2 = \{4, 6, 7, 8\}$, $\Omega - A_3 = \{2, 3, 4, 5\}$입니다. 세 여사건의 교집합은 공집합이므로 확률이 $0$이지만, 각 확률이 $1/2$이어서 곱은 $1/8$입니다. 서로 독립인 사건이라면 [[mutually-independent-events|여러 사건의 독립]]의 (3)과 (4)에 의해 여사건으로 바꾸어도 곱의 등식이 성립해야 하는데, (2)의 세 사건은 서로 독립이 아니어서 그렇지 않습니다.
:::

:::counterexample[A와 B, B와 C가 독립이지만 A와 C는 독립이 아닌 예]
$\Omega = \{1, 2, 3, 4\}$ 위의 균등 확률공간에서 $A = \{1, 2\}$, $B = \{1, 3\}$, $C = \{3, 4\}$라 합시다. $A \cap B = \{1\}$, $B \cap C = \{3\}$의 확률은 모두 $1/4 = (1/2)(1/2)$이므로 $A$와 $B$, $B$와 $C$는 독립입니다. 그러나 $A \cap C = \emptyset$이어서 $P(A \cap C) = 0 \ne 1/4$이므로 $A$와 $C$는 독립이 아닙니다. 독립은 추이적인 관계가 아닙니다.
:::

## 확인 질문

:::check[(3)의 $m'$에서 $E$와 $\Omega - F$는 독립인가?]
아닙니다. $\Omega - F = \{2, 4\}$이므로 $P'(\Omega - F) = 1/3$이고 $E \cap (\Omega - F) = \{2\}$의 확률은 $1/6$인데, $P'(E)\,P'(\Omega - F) = (2/3)(1/3) = 2/9 \ne 1/6$입니다. $E$와 $\Omega - F$가 독립이었다면 [[independent-events|두 사건의 독립]]의 (4)에 의해 $E$와 $\Omega - (\Omega - F) = F$도 독립이어야 하므로, 이 답은 (3)의 (ii)와 맞습니다.
:::

:::check[$\Omega = \{1, \dots, 6\}$ 위의 균등 확률공간에서 $E = \{1, 2, 3\}$, $F = \{1, 4\}$는 독립인가?]
독립입니다. $E \cap F = \{1\}$이므로 $P(E \cap F) = 1/6$이고 $P(E)\,P(F) = (1/2)(1/3) = 1/6$입니다.
:::
