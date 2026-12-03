---
title: 두 사건의 독립
title_en: Independence of Two Events
aliases: [독립, 독립 사건, independent events, independence]
kind: definition
field: probability
msc: ["60A05"]
level: undergrad
summary: 두 사건의 교집합의 확률이 두 사건의 확률의 곱일 때 두 사건이 독립이라 하고, 한 사건의 확률이 양수이면 그 사건이 주어졌을 때 다른 사건의 조건부 확률이 바뀌지 않는다는 것과 같음, 대칭성, 확률이 0 이나 1 인 사건과의 독립, 여사건으로 바꾸어도 독립이라는 것, 자기 자신과 독립인 사건과 서로소인 독립 사건을 보인다.
requires: [set, subset, set-operations, real-number-arithmetic, order-properties-of-reals, discrete-probability-space, properties-of-probability, conditional-probability, law-of-total-probability, uniform-distribution]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 4.1절 Discrete Conditional Probability, 소절 Independent Events 의 첫 문단과 Definition 4.1 (p.139), Theorem 4.1, Example 4.7, Example 4.8 (p.140), Example 4.9 (p.141); 역사 (p.148); 4.1절 연습문제 1 (p.150), 5 (p.150–151), 17 (p.152), 29 (p.154), 54 (p.160), 57 (p.161)
    checked: original
    note: "출처 Definition 4.1(p.139)은 두 사건이 '둘 다 양의 확률을 갖고 P(E|F) = P(E), P(F|E) = P(F) 이거나, 적어도 하나의 확률이 0 일 때' 독립이라 정의하고, Theorem 4.1(p.140)에서 이것이 P(E ∩ F) = P(E)P(F) 와 같음을 증명한다. 이 항목은 곱의 꼴을 정의로 두고 출처의 정의를 (7)로 증명한다(이렇게 하면 확률이 0 인 경우를 따로 나누지 않아도 된다). (1)의 '두 등식 가운데 하나만 확인하면 된다'는 출처 p.140 의 첫 문단과 연습문제 1(p.150)이다. (4)는 출처 연습문제 17(p.152)이다. 연습문제 57(p.161)은 '끌어당기지도 밀어내지도 않는 것'이 독립과 같다는 것으로 (1)과 같은 내용이다. 예시 '주사위에서 2 이하와 짝수'는 출처 Example 4.7–4.8(p.140)이 두 번 던진 동전에서 곱의 등식을 계산해 독립을 확인하는 것과 같은 발상이고, Example 4.8 처럼 직관으로 바로 보이지 않는 독립이다. 출처 연습문제 54 의 (a)와 (c)(p.160)도 균등 확률공간에서 개수로 독립을 따진다. 반례 '서로소이고 확률이 양수인 두 사건'은 출처 Example 4.9(p.141)의 독립이 아닌 두 사건(앞면 한 번과 두 번 모두 앞면)과 결론이 같은 종류이고, 출처 연습문제 5 의 (a)(4)(p.151)가 독립인지 묻는 D(세 번 모두 같은 면)와 E(앞면이 정확히 한 번)도 확률이 양수이고 서로소인 두 사건이다. 확인 질문 '$\\Omega = \\{1, \\dots, 8\\}$ 위의 균등 확률공간에서 $E = \\{1, 2, 3, 4\\}$, $F = \\{2, 3, 6, 7\\}$은 독립인가?'는 출처 연습문제 5 의 (a)(p.150–151)와 연습문제 29(p.154)처럼 주어진 사건이 독립인지 곱으로 따지는 것과 같은 발상이다. 역사 절은 출처 p.148 에 인용된 de Moivre 의 정의에 따른다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(출처 p.141 의 'it is a fact' 대조, 경계 경우 P(F) = 0, 1). 독립 검토 없음."
added: 2026-12-02
---

:::statement
이산 확률공간, 사건, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 조건부 확률 $P(E \mid F)$는 [[conditional-probability|조건부 확률]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다.

**독립.** 사건 $E$, $F$가 **독립**(independent)인 것은 정확히
$$
P(E \cap F) = P(E)\,P(F)
$$
일 때이다. 이때 "$E$와 $F$는 독립이다"라고 한다.

다음이 성립한다. 아래에서 $E$, $F$는 사건이다.

1. (조건부 확률로) $P(F) > 0$이면, $E$와 $F$가 독립인 것은 정확히 $P(E \mid F) = P(E)$일 때이다. $P(E) > 0$이면, $E$와 $F$가 독립인 것은 정확히 $P(F \mid E) = P(F)$일 때이다.
2. (대칭) $E$와 $F$가 독립인 것은 정확히 $F$와 $E$가 독립일 때이다.
3. (확률이 $0$이나 $1$인 사건) $P(F) = 0$이거나 $P(F) = 1$이면 $F$는 모든 사건과 독립이다. 특히 $\emptyset$과 $\Omega$는 모든 사건과 독립이다.
4. (여사건) $E$와 $F$가 독립이면 $E$와 $\Omega - F$, $\Omega - E$와 $F$, $\Omega - E$와 $\Omega - F$도 각각 독립이다.
5. (자기 자신과의 독립) $E$가 $E$와 독립인 것은 정확히 $P(E) = 0$이거나 $P(E) = 1$일 때이다.
6. (서로소인 사건) $E \cap F = \emptyset$이고 $E$와 $F$가 독립이면 $P(E) = 0$이거나 $P(F) = 0$이다.
7. (조건부 확률로 쓴 정의와의 일치) $E$와 $F$가 독립인 것은 정확히 다음 둘 가운데 하나가 성립할 때이다.
   - (i) $P(E) > 0$, $P(F) > 0$이고 $P(E \mid F) = P(E)$, $P(F \mid E) = P(F)$이다.
   - (ii) $P(E) = 0$이거나 $P(F) = 0$이다.
:::

:::english
Discrete probability spaces, events, and the probability $P$ are as in the entry on discrete probability spaces, and the conditional probability $P(E \mid F)$ is as in the entry on conditional probability. Below, $(\Omega, m)$ is a discrete probability space and $P$ is its probability.

**Independence.** Events $E$ and $F$ are **independent** exactly when
$$
P(E \cap F) = P(E)\,P(F).
$$
We then say that "$E$ and $F$ are independent".

The following hold. Below, $E$ and $F$ are events.

1. (Via conditional probability) If $P(F) > 0$, then $E$ and $F$ are independent exactly when $P(E \mid F) = P(E)$. If $P(E) > 0$, then $E$ and $F$ are independent exactly when $P(F \mid E) = P(F)$.
2. (Symmetry) $E$ and $F$ are independent exactly when $F$ and $E$ are independent.
3. (Events of probability $0$ or $1$) If $P(F) = 0$ or $P(F) = 1$, then $F$ is independent of every event. In particular, $\emptyset$ and $\Omega$ are independent of every event.
4. (Complements) If $E$ and $F$ are independent, then so are $E$ and $\Omega - F$, $\Omega - E$ and $F$, and $\Omega - E$ and $\Omega - F$.
5. (Independence from itself) $E$ is independent of $E$ exactly when $P(E) = 0$ or $P(E) = 1$.
6. (Disjoint events) If $E \cap F = \emptyset$ and $E$ and $F$ are independent, then $P(E) = 0$ or $P(F) = 0$.
7. (Agreement with the definition via conditional probability) $E$ and $F$ are independent exactly when one of the following holds.
   - (i) $P(E) > 0$, $P(F) > 0$, $P(E \mid F) = P(E)$, and $P(F \mid E) = P(F)$.
   - (ii) $P(E) = 0$ or $P(F) = 0$.
:::

## 직관

두 사건이 독립이라는 것은 한 사건이 일어났다는 것을 알아도 다른 사건의 확률이 바뀌지 않는다는 뜻입니다((1)). 동전을 두 번 던질 때 첫째 결과를 알려 주어도 둘째 결과에 대한 예상은 그대로인 것과 같습니다. 이것을 조건부 확률로 정의하면 확률이 $0$인 사건에서 조건부 확률이 정해지지 않아 경우를 나누어야 하므로, 이 항목은 곱의 꼴 $P(E \cap F) = P(E)\,P(F)$를 정의로 삼습니다. 확률이 양수이면 두 꼴은 같습니다.

독립은 "서로 겹치지 않는다"와 다릅니다. 서로소인 두 사건은 한쪽이 일어나면 다른 쪽이 일어나지 않는다는 것을 알려 주므로, 둘 다 확률이 양수이면 독립이 아닙니다((6)). 또 독립은 사건의 모양만으로 정해지지 않고 확률 질량 함수에 따라 달라집니다.

## 성질의 증명

:::proof
[[properties-of-probability]]의 번호를 "기본 성질의 (1)"처럼, [[conditional-probability]]의 번호를 "조건부 확률의 (2)"처럼 쓴다. 확률은 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $0$ 이상 $1$ 이하인 실수이다. 교집합에서 $E \cap F = F \cap E$인 것은 [[set-operations|교집합]]의 정의에 의한다. 실수의 계산은 [[real-number-arithmetic]]의 것이다.

**1의 증명.** $P(F) > 0$이라 하자. [[law-of-total-probability|전확률 공식과 곱셈 규칙]]의 (1)에 의해 $P(E \cap F) = P(F)\,P(E \mid F)$이다. 그래서 $P(E \cap F) = P(E)\,P(F)$인 것은 정확히 $P(F)\,P(E \mid F) = P(F)\,P(E)$일 때이고, $P(F) \ne 0$이므로 (K11)과 (K1)에 의해 이것은 정확히 $P(E \mid F) = P(E)$일 때이다. 둘째 문장도 같은 방법으로 $P(E \cap F) = P(E)\,P(F \mid E)$에서 나온다.

**2의 증명.** $E \cap F = F \cap E$이고 (K1)에 의해 $P(E)\,P(F) = P(F)\,P(E)$이므로 두 등식은 같은 등식이다.

**3의 증명.** $E$를 사건이라 하자. $P(F) = 0$이면 [[law-of-total-probability|전확률 공식과 곱셈 규칙]]의 (1)의 마지막 문장에 의해 $P(E \cap F) = 0$이고, (K9)에 의해 $P(E)\,P(F) = 0$이다. $P(F) = 1$이면 기본 성질의 (2)에 의해 $P(\Omega - F) = 0$이다. $E - F \subseteq \Omega - F$이므로 기본 성질의 (1)에 의해 $0 \le P(E - F) \le 0$이고 [[order-properties-of-reals]]의 (1)의 (ii)에 의해 $P(E - F) = 0$이다. 기본 성질의 (4)의 첫 등식에 의해 $P(E) = P(E \cap F) + 0$이므로 $P(E \cap F) = P(E) = P(E) \cdot 1 = P(E)\,P(F)$이다. 이산 확률공간의 (1)에 의해 $P(\emptyset) = 0$, $P(\Omega) = 1$이므로 마지막 문장이 나온다. 두 경우 모두 (2)에 의해 순서를 바꾸어도 된다.

**4의 증명.** $E$와 $F$가 독립이라 하자. $E \subseteq \Omega$이므로 $E - F = E \cap (\Omega - F)$이다(원소마다 [[set-operations|차집합]]의 정의로 확인된다). 기본 성질의 (4)의 첫 등식과 (2)에 의해
$$
\begin{aligned}
&P(E \cap (\Omega - F)) \\
&\quad = P(E) - P(E \cap F) \\
&\quad = P(E) - P(E)\,P(F) \\
&\quad = P(E)\,(1 - P(F)) \\
&\quad = P(E)\,P(\Omega - F)
\end{aligned}
$$
이다(셋째 등호는 (K3)과 (K12)). 그래서 $E$와 $\Omega - F$는 독립이다. (2)에 의해 $F$와 $E$가 독립이므로 같은 논법에서 $F$와 $\Omega - E$가 독립이고, (2)에 의해 $\Omega - E$와 $F$가 독립이다. 이것에 첫째 결론을 다시 쓰면 $\Omega - E$와 $\Omega - F$가 독립이다.

**5의 증명.** $E \cap E = E$이므로 $E$가 $E$와 독립인 것은 정확히 $P(E) = P(E)\,P(E)$일 때이고, (K3), (K12)에 의해 이것은 $P(E)\,(1 - P(E)) = 0$과 같다. (K9)와 (K10)에 의해 이것은 정확히 $P(E) = 0$이거나 $1 - P(E) = 0$일 때이고, 뒤의 것은 (K12)의 (v)에 의해 $P(E) = 1$과 같다.

**6의 증명.** $P(E)\,P(F) = P(\emptyset) = 0$이므로 (K10)에 의해 $P(E) = 0$이거나 $P(F) = 0$이다.

**7의 증명.** $E$와 $F$가 독립이라 하자. $P(E) = 0$이거나 $P(F) = 0$이면 (ii)이다. 그렇지 않으면 둘 다 $0$ 이상이고 $0$이 아니므로 양수이고, (1)의 두 문장에 의해 (i)이 성립한다. 거꾸로 (i)이면 (1)의 첫 문장에 의해 독립이고, (ii)이면 (3)과 (2)에 의해 독립이다.
:::

## 예시와 반례

:::example[주사위에서 2 이하와 짝수]
$\Omega = \{1, \dots, 6\}$ 위의 균등 확률공간에서 $E = \{1, 2\}$, $F = \{2, 4, 6\}$이라 합시다. $E \cap F = \{2\}$이므로 [[uniform-distribution|균등 분포]]의 (2)에 의해
$$
\begin{aligned}
P(E \cap F) &= \tfrac{1}{6} = \tfrac{1}{3} \cdot \tfrac{1}{2} \\
&= P(E)\,P(F)
\end{aligned}
$$
이고, $E$와 $F$는 독립입니다. (1)대로 $P(E \mid F) = (1/6)/(1/2) = 1/3 = P(E)$입니다. 두 사건은 같은 결과 $2$를 공유하지만 독립입니다.
:::

:::counterexample[서로소이고 확률이 양수인 두 사건]
같은 공간에서 $E = \{1\}$, $F = \{2\}$이면 $E \cap F = \emptyset$이어서 $P(E \cap F) = 0$이지만 $P(E)\,P(F) = 1/36$이므로 독립이 아닙니다. (6)이 말하는 대로, 둘 다 확률이 양수인 서로소인 사건은 독립일 수 없습니다. $E$가 일어나면 $F$가 일어나지 않는다는 것을 알게 되기 때문입니다.
:::

## 역사와 맥락

Grinstead 와 Snell 은 de Moivre 의 *The Doctrine of Chances*에서 두 사건이 서로 아무 관련이 없어 한쪽이 일어나는 것이 다른 쪽을 돕지도 막지도 않을 때 독립이고, 한쪽이 일어남에 따라 다른 쪽의 확률이 바뀔 때 종속이라는 정의를 인용합니다.

## 확인 질문

:::check[$\Omega = \{1, \dots, 8\}$ 위의 균등 확률공간에서 $E = \{1, 2, 3, 4\}$, $F = \{2, 3, 6, 7\}$은 독립인가?]
독립입니다. $E \cap F = \{2, 3\}$이므로 $P(E \cap F) = 2/8 = 1/4$이고 $P(E)\,P(F) = (1/2)(1/2) = 1/4$입니다.
:::

:::check[$E$와 $F$가 독립이고 $P(E) = 1/2$, $P(F) = 1/3$이면 $P(E \cup F)$는?]
$P(E \cap F) = 1/6$이므로 [[properties-of-probability|확률의 기본 성질]]의 (4)에 의해 $P(E \cup F) = 1/2 + 1/3 - 1/6 = 2/3$입니다.
:::
