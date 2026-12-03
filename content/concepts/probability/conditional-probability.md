---
title: 조건부 확률
title_en: Conditional Probability
aliases: [조건부 확률 질량 함수, conditional probability mass function]
kind: definition
field: probability
msc: ["60A05"]
level: undergrad
summary: 확률이 양수인 사건 F 에 대하여 F 가 주어졌을 때 사건 E 의 조건부 확률을 E 와 F 의 교집합의 확률을 F 의 확률로 나눈 수로 정의하고, F 밖에서 0 이고 F 안에서 질량을 F 의 확률로 나눈 조건부 확률 질량 함수가 확률 질량 함수이며 그 확률이 조건부 확률이라는 것, F 를 새 표본공간으로 보는 것, 균등 확률공간에서의 개수의 비, 조건을 거듭 붙이는 것을 보인다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, operations-on-countable-sets, sequence, sum-of-a-series, sequence-of-sets, discrete-probability-space, properties-of-probability, uniform-distribution, discrete-probability-space-examples]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 4.1절 Discrete Conditional Probability, 소절 Conditional Probability 의 첫 문단 (p.133), Example 4.1, Example 4.2 (p.133), Example 4.3 과 그 뒤의 정의 문단 (p.134), Example 4.4 (p.135); 역사 (p.147); 4.1절 연습문제 3 (p.150), 9 (p.151), 26 (p.153), 48 (p.158)
    checked: original
    note: "출처 p.134 는 유한 표본공간 Ω = {ω₁, …, ω_r} 에서 사건 E 가 일어났다는 것을 알 때 새 질량 m(ω_j|E) 를 E 밖에서 0, E 안에서 원래 질량에 비례하게 두면 비례 상수가 1/P(E) 여야 한다고 이끌어 'conditional distribution given E' 로 정의하고('this requires us to assume that P(E) > 0'), 사건 F 에 대해 P(F|E) = P(F ∩ E)/P(E) 를 얻어 'conditional probability of F occurring given that E occurs' 라 부른다. 이 항목은 조건으로 두는 사건을 F, 확률을 물을 사건을 E 로 글자를 바꾸었고, 표본공간을 가산집합으로 두며, 조건부 확률을 식 P(E ∩ F)/P(F) 로 먼저 정의한 뒤 (1)에서 조건부 확률 질량 함수의 합과 같음을 증명한다. (1)의 '조건부 확률 질량 함수가 확률 질량 함수이다' 는 출처 연습문제 48(p.158)이고, 출처는 m_E 를 'the conditional distribution given E' 라 부른다. 출처 Example 4.2(p.133)는 'We consider E to be the new sample space' 라고 E 를 새 표본공간으로 보고, p.134 는 새 정보가 '아직 가능한 결과로 이루어진 새 표본공간'을 정한다고 적는데, (4)는 이것을 진술로 둔 것이다. 예시 '결과에 비례하는 질량에서 조건부 확률 질량 함수'는 출처 Example 4.3(p.134)이 후보 A 가 빠진 뒤 남은 후보의 확률을 원래 확률에 비례하게 고치는 것과 같은 발상이다. (5)의 균등 확률공간에서의 개수의 비는 출처 Example 4.1(p.133)과 Example 4.4(p.135)의 주사위(P(F|E) = 1/2)에서 개수로 계산하는 것과 같은 발상이다. 확인 질문 '$\\Omega = \\{1, \\dots, 8\\}$ 위의 균등 확률공간에서 $F = \\{1, 2, 3\\}$이 주어졌을 때 홀수가 나올 조건부 확률은?'은 출처 연습문제 3(p.150)의 '첫째 눈이 ○ 일 때 합이 7 보다 클 확률', 연습문제 9(p.151)의 두 아이처럼 균등 확률공간에서 조건을 붙인 확률을 개수로 구하는 것과 같은 발상이다. 반례 '조건과 사건을 맞바꾸면 값이 달라지는 예'가 다루는 P(E|F) 와 P(F|E) 의 관계는 출처 연습문제 26(p.153)이 P(A|B) = P(B|A) 를 가정으로 두고 묻는 것과 같은 대상이다. 역사 절은 출처 p.147 의 Historical Remarks 첫 문단에 따른다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(확률 0 인 조각의 경계, 진술 번호로 올린 c_n). 자기 검토에서 쪽 1건, 빠진 겹침 5건, 증명 속 문장에 기대던 인용 1건, 단원 글의 거짓 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
이산 확률공간, 사건, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 집합 위의 $0$ 이상인 항의 합 $\sum_{x \in A} u(x)$는 [[sum-of-nonnegative-terms-over-a-set]]의 것이다. 집합열과 서로소, $\bigcup_{n=1}^{\infty} A_n$은 [[sequence-of-sets|집합열]]의 것이고, 급수의 수렴과 합은 [[sum-of-a-series]]의 것이다. 균등 확률공간과 원소의 개수 $|A|$는 [[uniform-distribution|균등 분포]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다.

**조건부 확률.** $F$를 $P(F) > 0$인 사건이라 하자. 사건 $E$에 대하여 실수
$$
P(E \mid F) = \frac{P(E \cap F)}{P(F)}
$$
를 $F$가 주어졌을 때 $E$의 **조건부 확률**(conditional probability of $E$ given $F$)이라 한다. $P(F) = 0$인 사건 $F$에 대해서는 $P(E \mid F)$를 정하지 않는다. 또 $\omega \in \Omega$마다
$$
m(\omega \mid F) =
\begin{cases}
m(\omega)/P(F) & (\omega \in F) \\
0 & (\omega \notin F)
\end{cases}
$$
로 정한 함수 $\Omega \to \mathbb{R}$를 $m(\cdot \mid F)$로 쓰고, $F$가 주어졌을 때의 **조건부 확률 질량 함수**(conditional probability mass function given $F$)라 한다.

다음이 성립한다. 아래에서 $F$는 $P(F) > 0$인 사건이고 $E$, $E'$은 사건이다.

1. (조건부 확률공간) $(\Omega, m(\cdot \mid F))$는 이산 확률공간이고, 그 확률은 사건 $E$에서의 값이 $P(E \mid F)$인 함수이다. 곧 모든 사건 $E$에서
   $$
   \sum_{\omega \in E} m(\omega \mid F) = P(E \mid F)
   $$
   이다.
2. (값) $0 \le P(E \mid F) \le 1$이고 $P(\emptyset \mid F) = 0$, $P(\Omega \mid F) = P(F \mid F) = 1$이며 $P(E \mid F) = P(E \cap F \mid F)$이다. $F \subseteq E$이면 $P(E \mid F) = 1$이고, $E \cap F = \emptyset$이면 $P(E \mid F) = 0$이다. $P(\Omega) > 0$이고 $P(E \mid \Omega) = P(E)$이다. 모든 $\omega \in \Omega$에서 $P(F)\, m(\omega \mid F)$는 $\omega \in F$이면 $m(\omega)$이고 $\omega \notin F$이면 $0$이다.
3. (확률의 성질)
   - (i) $P(\Omega - E \mid F) = 1 - P(E \mid F)$이다.
   - (ii) $E \cap E' = \emptyset$이면 $P(E \cup E' \mid F) = P(E \mid F) + P(E' \mid F)$이다.
   - (iii) $E \subseteq E'$이면 $P(E \mid F) \le P(E' \mid F)$이다.
   - (iv) $(A_n)$이 $\Omega$의 서로소인 집합열이면 $n$번째 항이 $P(A_n \mid F)$인 수열의 급수는 수렴하고 그 합은 $P\bigl( \bigcup_{n=1}^{\infty} A_n \bigm| F \bigr)$이다.
4. ($F$를 표본공간으로) $F$는 가산집합이다. $F$ 위의 함수 $m'$을 $m'(\omega) = m(\omega)/P(F)$로 정하면 $(F, m')$은 이산 확률공간이고, 그 확률 $P'$은 $\Omega$의 모든 사건 $E$에서 $P'(E \cap F) = P(E \mid F)$를 만족한다. 특히 $E \subseteq F$이면 $P'(E) = P(E \mid F)$이다.
5. (균등 확률공간) $(\Omega, m)$이 균등 확률공간이면 $F$는 공집합이 아닌 유한집합이고, 모든 사건 $E$에서
   $$
   P(E \mid F) = \frac{|E \cap F|}{|F|}
   $$
   이며, (4)의 $(F, m')$은 $F$ 위의 균등 확률공간이다.
6. (조건을 거듭 붙이기) $G$가 $P(F \cap G) > 0$인 사건이고 $Q$가 (1)의 이산 확률공간 $(\Omega, m(\cdot \mid F))$의 확률(곧 사건 $E$에서 $Q(E) = P(E \mid F)$)이면, $Q(G) > 0$이고 모든 사건 $E$에서 $Q(E \mid G) = P(E \mid F \cap G)$이다. 여기서 $Q(E \mid G)$는 이산 확률공간 $(\Omega, m(\cdot \mid F))$에서 $G$가 주어졌을 때 $E$의 조건부 확률이다.
:::

:::english
Discrete probability spaces, events, and the probability $P$ are as in the entry on discrete probability spaces, and sums $\sum_{x \in A} u(x)$ of nonnegative terms over a set are as in the entry of that name. Sequences of sets, pairwise disjointness, and $\bigcup_{n=1}^{\infty} A_n$ are as in the entry on sequences of sets, and convergence and sums of series are as in the entry on sums of series. Uniform probability spaces and the number of elements $|A|$ are as in the entry on the uniform distribution. Below, $(\Omega, m)$ is a discrete probability space and $P$ is its probability.

**Conditional probability.** Let $F$ be an event with $P(F) > 0$. For an event $E$, the real number
$$
P(E \mid F) = \frac{P(E \cap F)}{P(F)}
$$
is called the **conditional probability of $E$ given $F$**. For an event $F$ with $P(F) = 0$, $P(E \mid F)$ is not defined. Moreover, the function $\Omega \to \mathbb{R}$ defined for $\omega \in \Omega$ by
$$
m(\omega \mid F) =
\begin{cases}
m(\omega)/P(F) & (\omega \in F) \\
0 & (\omega \notin F)
\end{cases}
$$
is written $m(\cdot \mid F)$ and called the **conditional probability mass function given $F$**.

The following hold. Below, $F$ is an event with $P(F) > 0$, and $E$, $E'$ are events.

1. (The conditional probability space) $(\Omega, m(\cdot \mid F))$ is a discrete probability space, and its probability is the function whose value at an event $E$ is $P(E \mid F)$. That is, for every event $E$,
   $$
   \sum_{\omega \in E} m(\omega \mid F) = P(E \mid F).
   $$
2. (Values) $0 \le P(E \mid F) \le 1$, $P(\emptyset \mid F) = 0$, $P(\Omega \mid F) = P(F \mid F) = 1$, and $P(E \mid F) = P(E \cap F \mid F)$. If $F \subseteq E$, then $P(E \mid F) = 1$, and if $E \cap F = \emptyset$, then $P(E \mid F) = 0$. $P(\Omega) > 0$ and $P(E \mid \Omega) = P(E)$. For every $\omega \in \Omega$, $P(F)\, m(\omega \mid F)$ equals $m(\omega)$ if $\omega \in F$ and $0$ if $\omega \notin F$.
3. (Properties of probability)
   - (i) $P(\Omega - E \mid F) = 1 - P(E \mid F)$.
   - (ii) If $E \cap E' = \emptyset$, then $P(E \cup E' \mid F) = P(E \mid F) + P(E' \mid F)$.
   - (iii) If $E \subseteq E'$, then $P(E \mid F) \le P(E' \mid F)$.
   - (iv) If $(A_n)$ is a pairwise disjoint sequence of subsets of $\Omega$, then the series of the sequence with $n$-th term $P(A_n \mid F)$ converges, and its sum is $P\bigl( \bigcup_{n=1}^{\infty} A_n \bigm| F \bigr)$.
4. ($F$ as a sample space) $F$ is countable. If the function $m'$ on $F$ is defined by $m'(\omega) = m(\omega)/P(F)$, then $(F, m')$ is a discrete probability space, and its probability $P'$ satisfies $P'(E \cap F) = P(E \mid F)$ for every event $E$ of $\Omega$. In particular, $P'(E) = P(E \mid F)$ if $E \subseteq F$.
5. (Uniform probability spaces) If $(\Omega, m)$ is a uniform probability space, then $F$ is a nonempty finite set, for every event $E$
   $$
   P(E \mid F) = \frac{|E \cap F|}{|F|},
   $$
   and $(F, m')$ of (4) is the uniform probability space on $F$.
6. (Conditioning twice) If $G$ is an event with $P(F \cap G) > 0$ and $Q$ is the probability of the discrete probability space $(\Omega, m(\cdot \mid F))$ of (1) (that is, $Q(E) = P(E \mid F)$ for events $E$), then $Q(G) > 0$ and $Q(E \mid G) = P(E \mid F \cap G)$ for every event $E$. Here $Q(E \mid G)$ is the conditional probability of $E$ given $G$ in the discrete probability space $(\Omega, m(\cdot \mid F))$.
:::

## 직관

주사위를 던진 뒤 누군가 "짝수가 나왔다"고만 알려 주었다고 합시다. 이제 홀수인 결과는 일어나지 않았으므로 그 결과들의 질량을 $0$으로 지우고, 남은 결과 $2, 4, 6$의 질량만 가지고 다시 생각합니다. 남은 질량의 합은 $P(F)$이므로, 남은 결과들 사이의 비율은 그대로 두고 합이 $1$이 되도록 모두 $P(F)$로 나눕니다. 그렇게 고친 질량이 조건부 확률 질량 함수 $m(\cdot \mid F)$이고, 사건 $E$에 든 고친 질량의 합이 $P(E \mid F)$입니다((1)). 그 합은 $E$ 가운데 $F$에 든 부분의 원래 질량을 $P(F)$로 나눈 것이어서 정의의 식과 같아집니다.

전체 무게가 $1$인 모래를 칸에 나누어 담는 비유로 말하면, $F$에 해당하는 칸들만 남기고 나머지 칸의 모래를 버린 뒤 남은 모래를 무게가 $1$이 되도록 같은 비율로 불리는 일입니다. 버린 칸은 무게가 $0$이 되고, 남은 칸들 사이의 무게의 비는 바뀌지 않습니다. 남은 모래가 하나도 없으면, 곧 $P(F) = 0$이면 불릴 수가 없으므로 조건부 확률을 정하지 않습니다.

$F$ 밖의 결과를 아예 버리고 $F$를 새 표본공간으로 보아도 같은 확률을 얻습니다((4)). 결과가 모두 같은 가능성을 가진 균등 확률공간에서는 고친 질량도 $F$ 위에서 모두 같으므로, 조건부 확률은 $F$의 원소 가운데 $E$에도 든 것의 비율입니다((5)).

## 성질의 증명

:::proof
[[sum-of-nonnegative-terms-over-a-set]]의 번호를 "음 아닌 합의 (3)"처럼, [[discrete-probability-space]]의 번호를 "확률공간의 (1)"처럼, [[properties-of-probability]]의 번호를 "기본 성질의 (1)"처럼 쓴다. 확률공간의 (1)에 의해 확률은 모두 $0$ 이상 $1$ 이하인 실수이고, $P(F)$는 양수이므로 [[order-properties-of-reals]]의 (6)의 (i)에 의해 $P(F)^{-1}$도 양수이다. 두 집합의 교집합에서 $X \cap Y = Y \cap X$, $(X \cap Y) \cap Z = X \cap (Y \cap Z)$, $X \cap X = X$, $X \subseteq Y$이면 $X \cap Y = X$인 것은 [[set-operations|교집합]]의 정의와 집합의 같음([[set]])에 의해 원소마다 확인된다. $[0, \infty)$의 원소끼리의 곱은 [[extended-nonnegative-reals]]의 곱셈의 정의에 의해 실수의 곱이다.

**1의 증명.** $\omega \in F$이면 $m(\omega \mid F) = m(\omega)\,P(F)^{-1}$은 $0$ 이상인 두 실수의 곱이므로 [[order-properties-of-reals]]의 (4)의 (iv)에 의해 $0$ 이상이고, $\omega \notin F$이면 $0$이다. 그래서 $m(\cdot \mid F)$는 $[0, \infty)$에 값을 갖는다. 사건 $E$를 하나 잡고, $E$ 위의 함수 $g$를 $\omega \in E \cap F$이면 $g(\omega) = m(\omega)$, $\omega \in E - F$이면 $g(\omega) = 0$으로 두자. 모든 $\omega \in E$에서 $m(\omega \mid F) = P(F)^{-1} g(\omega)$이다(뒤의 경우에는 [[real-number-arithmetic]]의 (K9)에 의해 양변이 $0$이다). 음 아닌 합의 (4)의 상수배에 의해
$$
\sum_{\omega \in E} m(\omega \mid F) = P(F)^{-1} \sum_{\omega \in E} g(\omega)
$$
이다. $E \cap F \subseteq E$이고 $g$는 $E - (E \cap F) = E - F$에서 $0$이므로 음 아닌 합의 (3)의 셋째 문장에 의해 $\sum_{\omega \in E} g(\omega) = \sum_{\omega \in E \cap F} g(\omega)$이고, $E \cap F$ 위에서 $g$와 $m$은 같은 함수이므로 이 합은 $P(E \cap F)$이다. 그래서 $\sum_{\omega \in E} m(\omega \mid F) = P(F)^{-1} P(E \cap F) = P(E \mid F)$이다. $E = \Omega$로 두면 $\Omega \cap F = F$이므로 이 합은 $P(F)^{-1} P(F) = 1$이다. $\Omega$는 가산집합이므로 $(\Omega, m(\cdot \mid F))$는 이산 확률공간이고, 위의 등식은 그 확률이 $E$에서 $P(E \mid F)$라는 것을 말한다.

**2의 증명.** (1)의 이산 확률공간에 확률공간의 (1)을 쓰면 $0 \le P(E \mid F) \le 1$, $P(\emptyset \mid F) = 0$, $P(\Omega \mid F) = 1$이다. $F \cap F = F$이므로 $P(F \mid F) = P(F)/P(F) = 1$이고, $(E \cap F) \cap F = E \cap F$이므로 $P(E \cap F \mid F) = P(E \cap F)/P(F) = P(E \mid F)$이다. $F \subseteq E$이면 $E \cap F = F$이므로 $P(E \mid F) = P(F)/P(F) = 1$이고, $E \cap F = \emptyset$이면 $P(E \cap F) = 0$이므로 $P(E \mid F) = 0$이다. 확률공간의 (1)에 의해 $P(\Omega) = 1$이고 이것은 [[order-properties-of-reals]]의 (5)의 (ii)에 의해 양수이며, $E \cap \Omega = E$이므로 $P(E \mid \Omega) = P(E)/1 = P(E)$이다. 마지막 문장은 $m(\cdot \mid F)$의 정의에 $P(F)$를 곱한 것이다($P(F) \cdot (m(\omega) P(F)^{-1}) = m(\omega)$는 (K1), (K2), (K8)의 (iii), (K4)에 의하고, $P(F) \cdot 0 = 0$은 (K9)에 의한다).

**3의 증명.** (1)에 의해 $(\Omega, m(\cdot \mid F))$는 이산 확률공간이고 그 확률은 $E$에서 $P(E \mid F)$이다. 이 확률공간에 기본 성질의 (2), (3)의 첫 문장, (1), (5)를 쓰면 차례로 (i), (ii), (iii), (iv)가 나온다.

**4의 증명.** $F \subseteq \Omega$이고 $\Omega$는 가산집합이므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1)에 의해 $F$는 가산이다. $F$ 위에서 $m'$은 $m(\cdot \mid F)$의 $F$로의 제한과 같은 함수이므로 값이 $0$ 이상이고, (1)과 (2)에 의해 $\sum_{\omega \in F} m'(\omega) = \sum_{\omega \in F} m(\omega \mid F) = P(F \mid F) = 1$이다. 그래서 $(F, m')$은 이산 확률공간이다. $\Omega$의 사건 $E$에서 $E \cap F$는 $F$의 부분집합이고, $E \cap F$ 위에서 $m'$과 $m(\cdot \mid F)$는 같은 함수이므로 (1)과 (2)에 의해
$$
\begin{aligned}
P'(E \cap F) &= \sum_{\omega \in E \cap F} m(\omega \mid F) \\
&= P(E \cap F \mid F) \\
&= P(E \mid F)
\end{aligned}
$$
이다. $E \subseteq F$이면 $E \cap F = E$이다.

**5의 증명.** $\Omega$가 원소가 $n$개인 유한집합($n \ge 1$)이고 $m$의 값이 모두 $1/n$이라 하자. [[uniform-distribution|균등 분포]]의 (2)에 의해 모든 사건은 유한집합이고 $P(F) = |F|/n$, $P(E \cap F) = |E \cap F|/n$이다. $|F|$는 $0$ 이상인 정수이고 $P(F) \ne 0$이므로 $|F| \ne 0$이며, [[well-ordering-principle]]의 (Z5)와 [[prime-number]]의 (Z1)에 의해 $|F| \ge 1$이다. 특히 $F$는 공집합이 아니다($|\emptyset| = 0$). 실수의 계산((K1), (K2), (K8)의 (iii), (K12)의 (vi))으로
$$
P(E \mid F) = \frac{|E \cap F|/n}{|F|/n} = \frac{|E \cap F|}{|F|}
$$
이고, 같은 계산으로 $F$의 모든 원소 $\omega$에서 $m'(\omega) = (1/n)/(|F|/n) = 1/|F|$이다. 그래서 $m'$은 원소가 $|F|$개인 유한집합 $F$ 위의 균등 분포이고, $(F, m')$은 $F$ 위의 균등 확률공간이다.

**6의 증명.** $Q(G) = P(G \cap F)/P(F) = P(F \cap G)\,P(F)^{-1}$은 두 양수의 곱이므로 [[order-properties-of-reals]]의 (4)의 (i)($a = 0$)에 의해 양수이다. 그래서 $Q(E \mid G)$가 정해지고, 사건 $E$에서
$$
\begin{aligned}
Q(E \mid G) &= \frac{Q(E \cap G)}{Q(G)} \\
&= \frac{P((E \cap G) \cap F)/P(F)}{P(G \cap F)/P(F)} \\
&= \frac{P(E \cap (F \cap G))}{P(F \cap G)} \\
&= P(E \mid F \cap G)
\end{aligned}
$$
이다. 셋째 등호는 실수의 계산과 $(E \cap G) \cap F = E \cap (F \cap G)$, $G \cap F = F \cap G$에 의한다.
:::

## 예시와 반례

:::example[결과에 비례하는 질량에서 조건부 확률 질량 함수]
$\Omega = \{1, 2, 3, 4\}$, $m(k) = k/10$은 [[discrete-probability-space-examples|이산 확률공간의 예]]의 (1)에 의해 이산 확률공간이고 $P(\{2, 4\}) = 3/5$입니다. $F = \{2, 3, 4\}$이면 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $P(F) = 2/10 + 3/10 + 4/10 = 9/10$입니다. 조건부 확률 질량 함수는
$$
\begin{gathered}
m(1 \mid F) = 0, \quad m(2 \mid F) = \tfrac{2}{9}, \\
m(3 \mid F) = \tfrac{3}{9}, \quad m(4 \mid F) = \tfrac{4}{9}
\end{gathered}
$$
이고 합이 $1$입니다. $\{2, 4\} \cap F = \{2, 4\}$이므로 $P(\{2, 4\} \mid F) = (3/5)/(9/10) = 2/3$이고, (1)대로 $m(2 \mid F) + m(4 \mid F) = 6/9$와 같습니다. 조건을 붙이자 확률이 $3/5$에서 $2/3$로 커졌습니다.
:::

:::counterexample[조건과 사건을 맞바꾸면 값이 달라지는 예]
같은 이산 확률공간에서 $E = \{4\}$, $F = \{3, 4\}$라 합시다. $P(E \cap F) = P(\{4\}) = 4/10$, $P(F) = 7/10$이므로 $P(E \mid F) = 4/7$입니다. 거꾸로 $P(E) = 4/10 > 0$이고 $E \subseteq F$이므로 (2)에 의해 $P(F \mid E) = 1$입니다. 그래서 $P(E \mid F)$와 $P(F \mid E)$는 같은 수가 아닐 수 있습니다.
:::

## 역사와 맥락

Grinstead 와 Snell 은 조건부 확률이 정식으로 정의되기 오래전부터 쓰였다고 적고, 그 예로 파스칼과 페르마가 다룬 점수 문제(한 편이 $m$판, 다른 편이 $n$판을 이겼을 때 앞의 편이 시합을 이길 확률)를 듭니다. 그들은 이것이 조건부 확률의 문제라고 적고 있습니다.

## 확인 질문

:::check[$\Omega = \{1, \dots, 8\}$ 위의 균등 확률공간에서 $F = \{1, 2, 3\}$이 주어졌을 때 홀수가 나올 조건부 확률은?]
홀수의 사건을 $E = \{1, 3, 5, 7\}$이라 하면 $E \cap F = \{1, 3\}$이므로 (5)에 의해 $P(E \mid F) = 2/3$입니다. 조건 없이는 $P(E) = 4/8 = 1/2$입니다.
:::

:::check[$P(E \mid F) = 1$이면 $F \subseteq E$인가?]
그렇지 않을 수 있습니다. $\Omega = \{1, 2, 3\}$에서 $m(1) = m(2) = 1/2$, $m(3) = 0$이면 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 이산 확률공간입니다. $F = \{1, 3\}$, $E = \{1\}$이면 $P(F) = 1/2$, $P(E \cap F) = P(\{1\}) = 1/2$이므로 $P(E \mid F) = 1$이지만 $3 \in F - E$입니다. $F - E$의 확률이 $0$이기 때문입니다.
:::
