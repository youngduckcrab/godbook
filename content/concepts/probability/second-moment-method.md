---
title: 이차 적률 방법
title_en: The Second Moment Method
aliases: [둘째 적률 방법, 세는 확률변수의 분산, 0이 될 확률의 어림, second moment method, variance of a counting variable]
kind: theorem
field: probability
msc: ["60E15", "05D40"]
level: undergrad
summary: "기댓값이 0 이 아니고 분산이 있는 확률변수가 0 일 확률은 분산을 기댓값의 제곱으로 나눈 것 이하이다. 일어나는 사건의 개수를 세는 확률변수의 분산을 두 사건이 함께 일어날 확률로 쓰고, 독립이 아닌 쌍만 더하는 어림을 증명한다. 분산과 기댓값의 제곱의 비가 0 으로 가는 확률변수의 열에서는 값이 0 일 확률이 0 으로 간다."
requires: [set, set-operations, cartesian-product, finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, sum-over-a-finite-set, limit-of-sequence, limit-of-sum-and-product, basic-limits, squeeze-lemma, discrete-probability-space, properties-of-probability, independent-events, independence-examples, random-variable-and-its-distribution, expectation, expectation-by-indicators, first-moment-principle, variance, chebyshev-inequality, cumulative-distribution-function]
proof: full
sources:
  - ref: afp-ramsey-and-random-graphs
    loc: "thys/Random_Graph_Subgraph_Threshold/Prob_Lemmas.thy:118–138, 142–338"
    checked: original
    note: "120 줄의 chebyshev_prob_zero 는 기댓값이 양수일 때 (1)의 오른쪽을 𝔼(X²)/𝔼(X)² − 1 로 쓴 것이다. 증명도 체비쇼프 부등식에 기댓값을 넣는 같은 길이다. 이 항목은 기댓값이 0 이 아니기만 하면 되게 |𝔼(X)| 를 넣는다. 142 줄부터의 소절은 유한 개 사건의 지시확률변수의 합 Y 를 다룬다. Δ_d 는 i ≠ j 이고 독립이 아닌 두 사건이 함께 일어날 확률의 합이고, 소절 끝의 prob_μ_Δ_d 가 P(Y = 0) ≤ 1/μ + Δ_d/μ² 이다. 이것은 (3)에서 D 를 독립이 아닌 쌍 전체로 둔 것이다. 이 항목은 D 에 독립인 쌍이 섞여도 되게 하고, 분산의 등식 (2)의 (ii), (iii)을 따로 진술한다."
  - ref: edmonds-paulson-lovasz-local-lemma
    loc: "2.1 Mathematical Background, p. 2"
    checked: original
    note: "확률론적 방법에서 양의 확률을 얻는 기법을 늘어놓으며 'the second moment method (variance inequality)' 를 적는다. 이름의 근거이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.1절 Discrete Conditional Probability, 연습문제 7 (p. 151)"
    checked: original
    note: "예시 '둘씩만 독립인 사건들'의 세 사건(동전을 두 번 던져 첫째가 앞면, 둘째가 앞면, 두 결과가 같음)은 출처 연습문제 7 의 것과 같다. 출처의 (a)는 세 사건이 쌍마다 독립이지만 서로 독립은 아님을 보이라고 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간, 사건, 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고, 두 사건의 독립은 [[independent-events|두 사건의 독립]], 확률변수와 사건 $\{X = c\}$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 기댓값 $\mathbb{E}$는 [[expectation|기댓값]], 분산이 있다는 것과 $\operatorname{Var}$, $X^2$은 [[variance|분산]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 아래 (1)–(3)에서 $(\Omega, m)$은 이산 확률공간이고 $P$, $\mathbb{E}$, $\operatorname{Var}$는 그 위의 확률, 기댓값, 분산이다.

1. (값이 $0$일 확률) $X$가 분산이 있는 확률변수이고 $\mathbb{E}(X) \ne 0$이면
   $$
   P(X = 0) \le \frac{\operatorname{Var}(X)}{\mathbb{E}(X)^2}
   $$
   이다.
2. (일어나는 사건의 개수의 분산) $I$가 유한집합이고 $i \in I$마다 사건 $A_i$가 정해져 있으며, $\omega$에서의 값이 $|\{i \in I : \omega \in A_i\}|$인 확률변수를 $X$라 하자. $X$의 분산이 있고 다음이 성립한다.
   - (i) $\mathbb{E}(X^2) = \sum_{(i, j) \in I \times I} P(A_i \cap A_j)$이다.
   - (ii) $(i, j) \in I \times I$마다 $c_{i,j} = P(A_i \cap A_j) - P(A_i)P(A_j)$로 두면
     $$
     \operatorname{Var}(X) = \sum_{(i, j) \in I \times I} c_{i,j}
     $$
     이다.
   - (iii) $D \subseteq \{(i, j) \in I \times I : i \ne j\}$이고, $i \ne j$이며 $(i, j) \notin D$인 모든 $(i, j) \in I \times I$에서 $A_i$와 $A_j$가 독립이라 하자. 그러면
     $$
     \begin{aligned}
     &\operatorname{Var}(X) \\
     &\quad = \sum_{i \in I} P(A_i)(1 - P(A_i)) \\
     &\qquad + \sum_{(i, j) \in D} c_{i,j} \\
     &\quad \le \mathbb{E}(X) \\
     &\qquad + \sum_{(i, j) \in D} P(A_i \cap A_j)
     \end{aligned}
     $$
     이다.
3. (사건이 하나도 일어나지 않을 확률) (2)의 (iii)의 가정에 더해 $\mathbb{E}(X) > 0$이면
   $$
   \begin{aligned}
   &P(X = 0) \le \frac{1}{\mathbb{E}(X)} \\
   &\quad + \frac{1}{\mathbb{E}(X)^2} \sum_{(i, j) \in D} P(A_i \cap A_j)
   \end{aligned}
   $$
   이다.
4. (확률공간의 열) 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 분산이 있는 확률변수 $X_n$이 정해져 있고 $\mathbb{E}_n(X_n) \ne 0$이라 하자. 첨자가 붙은 기호와, 어떤 자연수 $K$ 이상인 $n$에서만 이것들이 정해져 있어도 된다는 약속은 [[cumulative-distribution-function|누적분포함수]]의 것이다. $\operatorname{Var}_n(X_n)/\mathbb{E}_n(X_n)^2$이 $0$으로 수렴하면
   $$
   \begin{aligned}
   \lim_{n \to \infty} P_n(X_n = 0) &= 0, \\
   \lim_{n \to \infty} P_n(X_n \ne 0) &= 1
   \end{aligned}
   $$
   이다.
:::

:::english
Discrete probability spaces, events and probabilities are as in the entry on discrete probability spaces; independence of two events is as in its entry, and random variables and the event $\{X = c\}$ as in the entry on random variables and their distributions. The expectation $\mathbb{E}$ is as in its entry; having a variance, $\operatorname{Var}$ and $X^2$ are as in the entry on variance, and sums over a finite set are as in their entry. In (1)–(3) below, $(\Omega, m)$ is a discrete probability space, and $P$, $\mathbb{E}$, $\operatorname{Var}$ are the probability, expectation and variance on it.

1. (The probability of the value $0$) If $X$ is a random variable with a variance and $\mathbb{E}(X) \ne 0$, then
   $$
   P(X = 0) \le \frac{\operatorname{Var}(X)}{\mathbb{E}(X)^2}.
   $$
2. (The variance of the number of events that occur) Let $I$ be a finite set, let an event $A_i$ be given for each $i \in I$, and let $X$ be the random variable whose value at $\omega$ is $|\{i \in I : \omega \in A_i\}|$. Then $X$ has a variance and the following hold.
   - (i) $\mathbb{E}(X^2) = \sum_{(i, j) \in I \times I} P(A_i \cap A_j)$.
   - (ii) Putting $c_{i,j} = P(A_i \cap A_j) - P(A_i)P(A_j)$ for each $(i, j) \in I \times I$, we have
     $$
     \operatorname{Var}(X) = \sum_{(i, j) \in I \times I} c_{i,j}.
     $$
   - (iii) Let $D \subseteq \{(i, j) \in I \times I : i \ne j\}$, and suppose that $A_i$ and $A_j$ are independent for every $(i, j) \in I \times I$ with $i \ne j$ and $(i, j) \notin D$. Then
     $$
     \begin{aligned}
     &\operatorname{Var}(X) \\
     &\quad = \sum_{i \in I} P(A_i)(1 - P(A_i)) \\
     &\qquad + \sum_{(i, j) \in D} c_{i,j} \\
     &\quad \le \mathbb{E}(X) \\
     &\qquad + \sum_{(i, j) \in D} P(A_i \cap A_j).
     \end{aligned}
     $$
3. (The probability that none of the events occurs) If, in addition to the hypotheses of (2)(iii), $\mathbb{E}(X) > 0$, then
   $$
   \begin{aligned}
   &P(X = 0) \le \frac{1}{\mathbb{E}(X)} \\
   &\quad + \frac{1}{\mathbb{E}(X)^2} \sum_{(i, j) \in D} P(A_i \cap A_j).
   \end{aligned}
   $$
4. (A sequence of probability spaces) For each natural number $n$ let a discrete probability space $(\Omega_n, m_n)$ and a random variable $X_n$ on it with a variance be given, with $\mathbb{E}_n(X_n) \ne 0$. The symbols with subscripts, and the convention that these may be given only for $n$ at least some natural number $K$, are as in the entry on cumulative distribution functions. If $\operatorname{Var}_n(X_n)/\mathbb{E}_n(X_n)^2$ converges to $0$, then
   $$
   \begin{aligned}
   \lim_{n \to \infty} P_n(X_n = 0) &= 0, \\
   \lim_{n \to \infty} P_n(X_n \ne 0) &= 1.
   \end{aligned}
   $$
:::

## 직관

낚시터에 물고기가 평균 $100$마리 있다고 합시다. 그러면 오늘 가도 물고기가 있을까요? 평균만으로는 모릅니다. 백 번에 한 번 $10000$마리가 몰려오고 나머지 날에는 텅 비어 있어도 평균은 $100$마리이기 때문입니다. 날마다의 수가 평균에서 크게 벗어나지 않는다는 것까지 알아야 "아마 있다"고 말할 수 있습니다.

(1)이 바로 그 말입니다. 값이 $0$이라는 것은 평균에서 $|\mathbb{E}(X)|$만큼 벗어났다는 것입니다. 체비쇼프 부등식은 평균에서 멀리 벗어날 확률을 분산으로 누르므로, 분산이 평균의 제곱보다 훨씬 작으면 값이 $0$일 확률도 작습니다. 분산이 평균의 제곱 이상이면 오른쪽이 $1$ 이상이어서 (1)은 아무것도 알려 주지 않습니다.

[[first-moment-principle|기댓값으로 존재를 보이는 원리]]와 짝을 지어 보면 좋습니다. 기댓값이 $1$보다 훨씬 작으면 세는 것이 하나도 없을 확률이 크다는 것이 그 항목의 내용이고, 거꾸로 "하나는 있다"를 보이는 데에 분산을 쓰는 것이 이차 적률 방법입니다. $X^2$의 기댓값을 셈하기 때문에 붙은 이름입니다.

$X$가 일어나는 사건의 개수이면 분산은 두 사건씩 보아 셈할 수 있습니다. 독립인 두 사건은 (2)의 (ii)의 합에 $0$을 보태므로, 독립이 아닌 쌍만 세면 됩니다. (2)의 (iii)에서 $D$는 독립이 아닌 쌍을 모두 담고 있기만 하면 되고, 독립인 쌍이 몇 개 섞여 있어도 식은 그대로 맞습니다. 그래서 어느 쌍이 정확히 독립인지 가리지 않고 "서로 관계가 있을지도 모르는 쌍"을 넉넉히 잡아도 됩니다.

## 증명

:::idea
$X = 0$이면 $X$는 기댓값에서 $|\mathbb{E}(X)|$만큼 떨어져 있으므로 체비쇼프 부등식을 쓴다. 개수를 세는 $X$는 지시확률변수의 합이므로 $X^2$은 두 지시확률변수의 곱의 합이고, 그 곱은 두 사건의 교집합의 지시확률변수이다.
:::

:::hint
$X(\omega) = 0$이면 $|X(\omega) - \mathbb{E}(X)|$는 얼마인가요?
:::

:::hint
$X(\omega)^2$은 $\omega \in A_i$이고 $\omega \in A_j$인 순서쌍 $(i, j)$의 개수입니다. 이 개수도 "일어나는 사건의 개수"로 볼 수 있습니다.
:::

:::proof
**(1)의 증명.** $\mu = \mathbb{E}(X)$, $\varepsilon = |\mu|$로 두자. $\mu \ne 0$이므로 $\varepsilon > 0$이고 $\varepsilon^2 = \mu^2$이다. $X(\omega) = 0$이면 $|X(\omega) - \mu| = |\mu| = \varepsilon$이므로 $\{X = 0\} \subseteq \{|X - \mu| \ge \varepsilon\}$이다. 확률의 단조성([[properties-of-probability|확률의 기본 성질]]의 (1))과 [[chebyshev-inequality|체비쇼프 부등식]]의 (1)에 의해
$$
\begin{aligned}
P(X = 0) &\le P(|X - \mu| \ge \varepsilon) \\
&\le \frac{\operatorname{Var}(X)}{\varepsilon^2} = \frac{\operatorname{Var}(X)}{\mu^2}
\end{aligned}
$$
이다.

**(2)의 증명.** 모든 $\omega$에서 $0 \le X(\omega) \le |I|$이므로 [[variance|분산]]의 (1)의 (ii)에 의해 $X$의 분산이 있다.

(i) $\omega \in \Omega$이면 $J = \{i \in I : \omega \in A_i\}$에 대하여
$$
\begin{aligned}
&\{(i, j) \in I \times I : \omega \in A_i \cap A_j\} \\
&\quad = J \times J
\end{aligned}
$$
이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 이 집합의 원소는 $|J|^2 = X(\omega)^2$개이다. 곧 $X^2$은 $(i, j) \in I \times I$마다 정해진 사건 $A_i \cap A_j$ 가운데 일어나는 것의 개수이다. $I \times I$는 유한집합이므로 [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 (i)이 성립한다.

(ii) 같은 항목의 (1)에 의해 $\mathbb{E}(X) = \sum_{i \in I} P(A_i)$이고, 유한집합 위의 합의 (8)에 의해
$$
\mathbb{E}(X)^2 = \sum_{(i, j) \in I \times I} P(A_i)\,P(A_j)
$$
이다. [[variance|분산]]의 (2)에 의해 $\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2$이므로, (i)에서 이 식을 빼면 유한집합 위의 합의 (4)의 (i)에 의해 (ii)가 나온다.

(iii) $I \times I$를 $\{(i, i) : i \in I\}$, $D$, 그리고 나머지 $D'$으로 나눈다. 이 셋은 둘씩 서로소이다. $i \in I$이면 $A_i \cap A_i = A_i$이므로
$$
\begin{aligned}
c_{i,i} &= P(A_i) - P(A_i)^2 \\
&= P(A_i)\bigl(1 - P(A_i)\bigr)
\end{aligned}
$$
이고, $(i, j) \in D'$이면 $A_i$와 $A_j$가 독립이므로 $c_{i,j} = 0$이다. 유한집합 위의 합의 (5)와, $i$를 $(i, i)$로 보내는 전단사에 쓴 (3)에 의해 (ii)의 합은 (iii)의 가운데 식과 같다. 확률은 $0$ 이상 $1$ 이하이므로 $P(A_i)(1 - P(A_i)) \le P(A_i)$이고 $c_{i,j} \le P(A_i \cap A_j)$이다. 유한집합 위의 합의 (4)의 (ii)와 $\mathbb{E}(X) = \sum_{i \in I} P(A_i)$에 의해 부등식이 성립한다.

**(3)의 증명.** (2)의 (iii)의 부등식을 $\mathbb{E}(X)^2 > 0$으로 나누고 (1)을 쓴다.

**(4)의 증명.** (1)에 의해 모든 $n$에서
$$
0 \le P_n(X_n = 0) \le \frac{\operatorname{Var}_n(X_n)}{\mathbb{E}_n(X_n)^2}
$$
이다. 오른쪽이 $0$으로 수렴하므로 [[squeeze-lemma|조임 정리]]의 (1)에 의해 $P_n(X_n = 0)$도 $0$으로 수렴한다. $P_n(X_n \ne 0) = 1 - P_n(X_n = 0)$이므로(확률의 기본 성질의 (2)) [[limit-of-sum-and-product]]의 (2)에 의해 이것은 $1$로 수렴한다. $K$ 이상인 $n$에서만 정해져 있을 때는 $n$번째 항을 $n + K$에서의 값으로 바꾼 수열에 같은 말을 쓴다.
:::

## 예시와 반례

:::example[성공이 한 번도 없을 확률]
성공 확률이 $p$($0 < p \le 1$)인 베르누이 시행을 $n$번 하고 $X$를 성공 횟수라 합시다. $A_i$를 $i$번째에 성공하는 사건이라 하면 서로 다른 두 사건은 독립이므로 (2)의 (iii)에서 $D = \emptyset$으로 둘 수 있습니다. 그러면 $\operatorname{Var}(X) = np(1 - p)$이고 (1)은
$$
P(X = 0) \le \frac{np(1 - p)}{(np)^2} = \frac{1 - p}{np}
$$
를 줍니다. $p = 1/2$, $n = 10$이면 오른쪽은 $1/10$입니다. 실제 확률은 $(1/2)^{10} = 1/1024$이므로 이 어림은 정확한 값과 거리가 멉니다. 그래도 $p$를 고정하고 $n$을 키우면 $0$으로 간다는 것은 이 어림만으로 알 수 있습니다.
:::

:::example[둘씩만 독립인 사건들]
공정한 동전을 두 번 던져 $A_1$을 첫째가 앞면인 사건, $A_2$를 둘째가 앞면인 사건, $A_3$을 두 결과가 같은 사건이라 합시다. 세 사건의 확률은 모두 $1/2$이고 둘씩 교집합의 확률은 $1/4$이므로 둘씩 독립입니다. 셋 모두의 교집합의 확률은 $1/8$이 아니라 $1/4$이어서 서로 독립은 아닙니다. [[independence-examples|독립의 예와 반례]]의 (1)과 같은 꼴의 사건들입니다. (2)의 (iii)은 두 사건씩만 보므로 여기서도 $D = \emptyset$으로 둘 수 있고, $\operatorname{Var}(X) = 3 \cdot \frac{1}{4} = \frac{3}{4}$입니다. 직접 세어도 $X$의 값은 앞앞에서 $3$이고 나머지 세 결과에서 $1$이므로 $\mathbb{E}(X) = \frac{3}{2}$, $\mathbb{E}(X^2) = 3$, 분산은 $3 - \frac{9}{4} = \frac{3}{4}$입니다.
:::

:::counterexample[평균이 커지는데도 0일 확률이 1로 가는 열]
자연수 $n$마다 $\Omega_n = \{0, 1\}$, $m_n(1) = 1/n$, $m_n(0) = 1 - 1/n$으로 두고 $X_n(1) = n^2$, $X_n(0) = 0$이라 합시다. $\mathbb{E}_n(X_n) = n$이므로 기댓값의 수열은 $\infty$로 발산합니다. 그런데 $P_n(X_n = 0) = 1 - 1/n$은 $1$로 수렴합니다. 이때 $\mathbb{E}_n(X_n^2) = n^3$이고 분산은 $n^3 - n^2$이라서 (4)의 비는 $n - 1$이고 $0$으로 가지 않습니다. 기댓값이 크다는 것만으로는 (4)의 결론을 얻을 수 없다는 예입니다.
:::

## 확인 질문

:::check[같은 사건을 두 번 셀 때]
$P(A) = 1/2$인 사건 $A$로 $I = \{1, 2\}$, $A_1 = A_2 = A$라 합시다. $\operatorname{Var}(X)$는 얼마인가요? (2)의 (iii)에서 $D = \emptyset$으로 두면 어떻게 틀리나요?

---

$X$는 확률 $1/2$로 $2$, 확률 $1/2$로 $0$이므로 $\mathbb{E}(X) = 1$, $\mathbb{E}(X^2) = 2$, $\operatorname{Var}(X) = 1$입니다. $A_1$과 $A_2$는 독립이 아니므로($P(A_1 \cap A_2) = 1/2 \ne 1/4$) $D$는 $(1, 2)$와 $(2, 1)$을 모두 담아야 합니다. 그러면 $\frac{1}{4} + \frac{1}{4} + 2\bigl(\frac{1}{2} - \frac{1}{4}\bigr) = 1$로 맞습니다. $D = \emptyset$으로 두면 $1/2$이 나와 틀립니다. $D$의 원소는 순서쌍이므로 한 쌍을 두 번 센다는 것도 잊지 말아야 합니다.
:::

:::check[기댓값이 0인 확률변수]
(1)에서 $\mathbb{E}(X) \ne 0$이라는 가정은 어디에 쓰이나요? $X$가 일어나는 사건의 개수이고 $\mathbb{E}(X) = 0$이면 $P(X = 0)$은 얼마인가요?

---

체비쇼프 부등식에 넣는 $\varepsilon = |\mathbb{E}(X)|$가 양수여야 하고, 그 제곱으로 나누기 때문에 필요합니다. $X$가 $0$ 이상이고 $\mathbb{E}(X) = 0$이면 [[expectation|기댓값]]의 (1)의 (ii)에 의해 $P(X > 0) = 0$이므로 $P(X = 0) = 1$입니다. 개수를 세는 경우에는 기댓값이 $0$이면 확률을 따로 어림할 필요가 없는 셈입니다.
:::
