---
title: 홀리 부등식
title_en: Holley's Inequality
aliases: [홀리 판정법, 확률의 지배, 증가함수의 기댓값 비교, Holley criterion, stochastic domination]
kind: theorem
field: probability
msc: ["60E15", "82B20"]
level: undergrad
summary: 두 값만 갖는 배열 위의 두 확률이 최소와 최대에 대한 곱의 부등식을 만족하면, 모든 증가함수의 기댓값이 한쪽에서 다른 쪽보다 크지 않다. 확률이 모두 양수이면 한 자리의 조건부 확률만 비교해도 된다.
requires: [four-functions-theorem, discrete-probability-space, conditional-probability, expectation, linearity-of-expectation, number-of-functions, finite-set, maximum-of-finite-set, absolute-value, sum-over-a-finite-set, order-properties-of-reals, mathematical-induction, indicator-function, random-variable-and-its-distribution]
proof: full
sources:
  - ref: mathlib4-four-functions
    loc: "보조정리 holley (FourFunctions.lean:354)"
    checked: original
    note: "출처는 분배격자 위의 합이 같은 두 함수와 값이 0 이상인 증가함수에 대하여 (1)을 증명한다. 네 함수 정리에 넣는 함수의 선택이 이 항목과 같다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.3.1 소절, 균등 변수로 만든 결합과 Lemma 1.5와 증명 (p.11), Exercise 11의 1번 (p.13)"
    checked: original
    note: "Lemma 1.5는 (2)의 조건 (1.9)에서 두 확률의 결합을 만들어 증가사건의 확률을 비교하는 것이고, 출처의 증명은 연속 시간 마르코프 연쇄를 쓴다. Exercise 11의 1번은 (1.9)와 홀리의 조건이 같은 말임을 보이라는 문제이다. 이 항목은 (1.9)에서 홀리의 조건을 얻는 방향만 증명하고, 연쇄를 쓰지 않는다. '성공 확률이 다른 두 시행'의 비교를 출처는 변마다 균등 변수 하나를 두고 두 확률의 여과를 함께 만들어 얻는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$S$는 유한집합이고 $D = \{a, b\}$, $a < b$이다($a$, $b$는 실수). $D^S$와 그 위의 $\omega \le \omega'$, $\omega \wedge \omega'$, $\omega \vee \omega'$은 [[four-functions-theorem|네 함수 정리]]의 (3)의 것이다. $D^S$를 표본공간으로 하는 [[discrete-probability-space|이산 확률공간]]의 확률 질량 함수를 **$D^S$ 위의 확률 질량 함수**라 한다.

**증가함수와 증가사건.** $f : D^S \to \mathbb{R}$가 **증가함수**(increasing function)인 것은 정확히 $\omega \le \omega'$인 모든 $\omega$, $\omega' \in D^S$에서 $f(\omega) \le f(\omega')$일 때이고, **감소함수**(decreasing function)인 것은 정확히 $-f$가 증가함수일 때이다. $\mathcal{A} \subseteq D^S$가 **증가사건**(increasing event)인 것은 정확히 $\omega \in \mathcal{A}$이고 $\omega \le \omega'$이면 $\omega' \in \mathcal{A}$일 때, 곧 [[indicator-function|지시함수]]가 증가함수일 때이다. 지시함수가 감소함수인 사건을 **감소사건**이라 한다.

**한 자리 바꾸기.** $\omega \in D^S$와 $s \in S$에 대하여, $s$에서의 값을 $b$로 바꾸고 다른 곳은 $\omega$와 같은 배열을 $\omega^{s+}$, $s$에서의 값을 $a$로 바꾼 배열을 $\omega^{s-}$로 쓴다.

$\mu_1$, $\mu_2$가 $D^S$ 위의 확률 질량 함수이고 $P_1$, $P_2$와 $\mathbb{E}_1$, $\mathbb{E}_2$가 그 확률과 [[expectation|기댓값]]이라 하자. 다음이 성립한다.

1. (홀리 부등식) 모든 $\omega$, $\omega' \in D^S$에서
   $$
   \begin{aligned}
   &\mu_1(\omega)\,\mu_2(\omega') \\
   &\quad \le \mu_1(\omega \wedge \omega')\,\mu_2(\omega \vee \omega')
   \end{aligned}
   $$
   이면, 모든 증가함수 $f : D^S \to \mathbb{R}$에서 $\mathbb{E}_1(f) \le \mathbb{E}_2(f)$이고 모든 증가사건 $\mathcal{A}$에서 $P_1(\mathcal{A}) \le P_2(\mathcal{A})$이다. 이 가정을 **홀리의 조건**이라 한다.
2. (한 자리의 조건) $\mu_1$과 $\mu_2$의 값이 모두 양수라 하자. $i \in \{1, 2\}$, $s \in S$, $\omega \in D^S$에 대하여
   $$
   q_i(s, \omega) = \frac{\mu_i(\omega^{s+})}{\mu_i(\omega^{s+}) + \mu_i(\omega^{s-})}
   $$
   로 둔다. 이것은 $s$ 밖에서 $\omega$와 같다는 사건이 주어졌을 때 $s$에서의 값이 $b$일 [[conditional-probability|조건부 확률]]이고, $\omega(s)$에 따라 달라지지 않는다. $\omega \le \omega'$인 모든 $\omega$, $\omega' \in D^S$와 모든 $s \in S$에서 $q_1(s, \omega) \le q_2(s, \omega')$이면 $\mu_1$, $\mu_2$는 홀리의 조건을 만족한다.
:::

:::english
Let $S$ be a finite set, $a < b$ real numbers and $D = \{a, b\}$, with the order $\omega \le \omega'$ and the operations $\omega \wedge \omega'$, $\omega \vee \omega'$ on $D^S$ as in the four functions theorem. A function $f : D^S \to \mathbb{R}$ is **increasing** if $f(\omega) \le f(\omega')$ whenever $\omega \le \omega'$, and **decreasing** if $-f$ is increasing. A set $\mathcal{A} \subseteq D^S$ is an **increasing event** if $\omega \in \mathcal{A}$ and $\omega \le \omega'$ imply $\omega' \in \mathcal{A}$, that is, if its indicator function is increasing; it is a **decreasing event** if its indicator function is decreasing. For $\omega \in D^S$ and $s \in S$ let $\omega^{s+}$ and $\omega^{s-}$ be obtained from $\omega$ by changing the value at $s$ to $b$ and to $a$.

Let $\mu_1, \mu_2$ be probability mass functions on $D^S$, with probabilities $P_1, P_2$ and expectations $\mathbb{E}_1, \mathbb{E}_2$. The following hold.

1. (**Holley's inequality**) If $\mu_1(\omega)\mu_2(\omega') \le \mu_1(\omega \wedge \omega')\mu_2(\omega \vee \omega')$ for all $\omega, \omega' \in D^S$, then $\mathbb{E}_1(f) \le \mathbb{E}_2(f)$ for every increasing $f : D^S \to \mathbb{R}$ and $P_1(\mathcal{A}) \le P_2(\mathcal{A})$ for every increasing event $\mathcal{A}$. The hypothesis is called **Holley's condition**.
2. (One-site condition) Suppose all values of $\mu_1$ and $\mu_2$ are positive, and for $i \in \{1, 2\}$, $s \in S$, $\omega \in D^S$ put $q_i(s, \omega) = \mu_i(\omega^{s+})/(\mu_i(\omega^{s+}) + \mu_i(\omega^{s-}))$. This is the conditional probability that the value at $s$ is $b$ given that the configuration agrees with $\omega$ off $s$, and it does not depend on $\omega(s)$. If $q_1(s, \omega) \le q_2(s, \omega')$ for all $s \in S$ and all $\omega \le \omega'$ in $D^S$, then $\mu_1, \mu_2$ satisfy Holley's condition.
:::

## 직관

증가함수는 자리의 값을 $a$에서 $b$로 올릴수록 줄지 않는 양입니다. 열린 변의 개수나 "두 점이 열린 길로 이어진다"의 지시함수가 그렇습니다. 홀리 부등식은 두 확률 가운데 $\mu_2$가 $\mu_1$보다 위쪽에 무게를 둔다는 것을, 증가하는 양을 아무것이나 재어 보아도 평균이 $\mu_2$ 쪽에서 작지 않다는 뜻으로 말합니다.

홀리의 조건은 배열 전체를 두고 말하므로 확인하기 번거롭습니다. (2)는 한 자리씩만 보면 된다고 말합니다. 둘레가 어떻든 $\mu_2$ 쪽의 둘레가 더 높기만 하면, 그 자리의 값이 $b$일 확률도 $\mu_2$ 쪽이 작지 않으면 됩니다. 이징 모형에서는 이 조건부 확률이 이웃의 스핀과 외부장으로 바로 적히므로 (2)가 쓰기 좋습니다.

$\omega \le \omega'$인 모든 쌍을 비교해야 한다는 점이 중요합니다. 같은 둘레 $\omega = \omega'$에서만 비교하는 것으로는 모자랄 수 있습니다. 아래 반례가 그것을 보여 줍니다.

## 증명

:::idea
(1)은 네 함수 정리에 $\mu_1f$, $\mu_2$, $\mu_1$, $\mu_2f$를 차례로 넣는 것이다. (2)는 $\omega \wedge \omega'$에서 $\omega$로, $\omega'$에서 $\omega \vee \omega'$으로 같은 자리들을 하나씩 올리며 확률의 비를 비교한다.
:::

:::hint
(1)에서는 $f$에 상수를 더해 값을 모두 $0$ 이상으로 만들 수 있다.
:::

:::hint
(2)에서 $q/(1 - q)$는 $q$의 증가함수이고, 그 값은 $\mu_i(\omega^{s+})/\mu_i(\omega^{s-})$이다.
:::

:::proof
**(1)** $D^S$는 유한집합이므로 $f$의 값은 유한 개이고, 실수 $c$를 모든 $\omega$에서 $0 \le f(\omega) + c$가 되게 잡을 수 있다. [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 $\mathbb{E}_i(f + c) = \mathbb{E}_i(f) + c$이고 $f + c$도 증가함수이므로, $f$의 값이 모두 $0$ 이상이라고 해도 된다.

$g_1 = \mu_1f$, $g_2 = \mu_2$, $g_3 = \mu_1$, $g_4 = \mu_2f$로 두자. $\omega \le \omega \vee \omega'$이므로 $0 \le f(\omega) \le f(\omega \vee \omega')$이고
$$
\begin{aligned}
&g_1(\omega)\,g_2(\omega') \\
&\quad = f(\omega)\,\mu_1(\omega)\,\mu_2(\omega') \\
&\quad \le f(\omega \vee \omega') \\
&\qquad \cdot \mu_1(\omega \wedge \omega')\,\mu_2(\omega \vee \omega') \\
&\quad = g_3(\omega \wedge \omega')\,g_4(\omega \vee \omega')
\end{aligned}
$$
이다. 네 함수 정리의 (3)에 의해 $\mathbb{E}_1(f) \cdot 1 \le 1 \cdot \mathbb{E}_2(f)$이다(확률 질량 함수의 합은 $1$이고, 유한 표본공간의 기댓값은 기댓값의 (3)의 (iii)의 유한 합이다). 증가사건의 지시함수는 증가함수이고 그 기댓값은 확률이므로(기댓값의 (4)) 둘째 결론도 성립한다.

**(2)** $s$ 밖에서 $\omega$와 같은 배열은 $\omega^{s+}$와 $\omega^{s-}$ 둘이므로 $q_i(s, \omega)$는 말한 조건부 확률이고, $\omega^{s+}$, $\omega^{s-}$는 $\omega(s)$에 따라 달라지지 않는다. $\mu_i$의 값이 양수이므로 $0 < q_i(s, \omega) < 1$이고
$$
\begin{aligned}
r_i(s, \omega) &= \frac{\mu_i(\omega^{s+})}{\mu_i(\omega^{s-})} \\
&= \frac{q_i(s, \omega)}{1 - q_i(s, \omega)}
\end{aligned}
$$
이다. $0 < q \le q' < 1$이면 $q(1 - q') \le q'(1 - q)$이므로 $q/(1 - q) \le q'/(1 - q')$이다. 그래서 $\omega \le \omega'$이면 $r_1(s, \omega) \le r_2(s, \omega')$이다.

$\omega$, $\omega' \in D^S$를 아무것이나 잡고 $T = \{s \in S : \omega(s) = b,\ \omega'(s) = a\}$라 하자. $T$의 원소를 $s_1, \dots, s_k$로 늘어놓는다($k = 0$일 수 있다). $\alpha_0 = \omega \wedge \omega'$, $\gamma_0 = \omega'$이라 하고, $1 \le j \le k$에서 $\alpha_j$와 $\gamma_j$를 $\alpha_{j-1}$과 $\gamma_{j-1}$의 $s_j$에서의 값을 $b$로 바꾼 것으로 정한다.

- $\omega \wedge \omega'$은 $T$에서 값이 $a$이고 $T$ 밖에서 $\omega$와 같다. $T$ 밖의 $s$에서는 $\omega(s) = a$이거나 $\omega'(s) = b$이므로 $\min\{\omega(s), \omega'(s)\} = \omega(s)$이기 때문이다. 따라서 $\alpha_k = \omega$이다.
- $\omega \vee \omega'$은 $T$에서 값이 $b$이고, 같은 까닭으로 $T$ 밖에서 $\omega'$과 같다. 따라서 $\gamma_k = \omega \vee \omega'$이다.
- $\alpha_0 \le \gamma_0$이고 같은 자리를 함께 올리므로 모든 $j$에서 $\alpha_j \le \gamma_j$이다.

$s_j$에서 $\alpha_{j-1}$과 $\gamma_{j-1}$의 값은 $a$이므로 $\mu_1(\alpha_j)/\mu_1(\alpha_{j-1}) = r_1(s_j, \alpha_{j-1})$이고 $\mu_2(\gamma_j)/\mu_2(\gamma_{j-1}) = r_2(s_j, \gamma_{j-1})$이다. 따라서
$$
\begin{aligned}
\frac{\mu_1(\omega)}{\mu_1(\omega \wedge \omega')} &= \prod_{j=1}^{k} r_1(s_j, \alpha_{j-1}) \\
&\le \prod_{j=1}^{k} r_2(s_j, \gamma_{j-1}) \\
&= \frac{\mu_2(\omega \vee \omega')}{\mu_2(\omega')}
\end{aligned}
$$
이다($k = 0$이면 모두 $1$이다). 분모를 곱하면 홀리의 조건이다.
:::

## 예시와 반례

:::example[성공 확률이 다른 두 시행]
$D = \{0, 1\}$이고 $0 < p \le p' < 1$이라 합시다. $\mu_1$은 자리마다 독립으로 $1$이 나올 확률이 $p$인 확률, $\mu_2$는 $p'$인 확률입니다. $q_1(s, \omega) = p$, $q_2(s, \omega') = p'$이므로 (2)의 조건이 성립합니다. 따라서 "$1$이 $m$번 이상 나온다"의 확률은 $p'$에서 작지 않습니다. 이 사건은 증가사건입니다.
:::

:::counterexample[같은 둘레에서만 비교하면 결론이 깨지는 예]
$S = \{1, 2\}$, $D = \{0, 1\}$이라 하고, 배열 $(\omega(1), \omega(2))$를 $(0, 0)$, $(1, 0)$, $(0, 1)$, $(1, 1)$의 순서로 적습니다. $\mu_1$은 이 순서의 가중치 $1, 1, 1, \frac{1}{10}$을 그 합 $\frac{31}{10}$으로 나눈 것이고, $\mu_2$는 $1, 4, 1, \frac{4}{10}$을 그 합 $\frac{64}{10}$으로 나눈 것입니다.

둘레가 같을 때만 비교하면 언제나 $q_1(s, \omega) \le q_2(s, \omega)$입니다. $s = 1$이면 둘레가 $0$일 때 $\frac{1}{2} \le \frac{4}{5}$, $1$일 때 $\frac{1}{11} \le \frac{2}{7}$이고, $s = 2$이면 둘레가 $0$일 때 둘 다 $\frac{1}{2}$, $1$일 때 둘 다 $\frac{1}{11}$입니다. 그러나 증가사건 "$2$번 자리의 값이 $1$"의 확률은 $\mu_1$에서 $\frac{11}{31}$, $\mu_2$에서 $\frac{7}{32}$로 줄었습니다. 두 자리가 서로 밀어내므로, $1$번을 올리는 힘이 $2$번을 끌어내린 것입니다. (2)의 가정은 $\omega = (0, 0)$, $\omega' = (1, 0)$, $s = 2$에서 $\frac{1}{2} \le \frac{1}{11}$이 되어 깨집니다.
:::

## 확인 질문

:::check[증가사건과 감소사건의 여집합은 어떤 사건인가?]
증가사건의 여집합은 감소사건이고, 감소사건의 여집합은 증가사건입니다. 여집합의 지시함수는 $1$에서 처음 지시함수를 뺀 것이기 때문입니다. $\emptyset$과 $D^S$는 증가사건이면서 감소사건입니다.
:::

:::check[홀리의 조건이 성립하면 각 자리의 값이 b일 확률은 어떻게 비교되는가?]
$\{\omega : \omega(s) = b\}$는 증가사건이므로 $P_1(\omega(s) = b) \le P_2(\omega(s) = b)$입니다. 홀리의 조건에서 $\omega = \omega'$으로 두면 양쪽이 같아 아무것도 말해 주지 않으므로, 서로 다른 배열을 섞는 것이 꼭 필요합니다.
:::
