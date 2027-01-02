---
title: 유한 가설류의 실현가능한 학습
title_en: Learning Finite Classes in the Realizable Case
aliases: [일관된 가설의 한계, 유한 가설류의 표본 복잡도, consistent hypothesis bound, realizable finite hypothesis class]
kind: theorem
field: statistics
msc: ["68Q32"]
level: undergrad
summary: "가설이 유한 개이고 그 가운데 위험이 0 인 것이 있으면, 표본을 모두 맞힌 가설의 위험은 높은 확률로 작다. 충분한 표본의 길이는 가설의 개수의 로그에 실패할 확률로 정해지는 수를 더하고 오차로 나눈 것이다."
requires: [supervised-learning-problem, empirical-risk-minimization, exponential-function, natural-logarithm, learning-rule-and-pac-learnability, properties-of-probability, independent-random-variables, laws-of-exponential-function]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.3절 Realizable finite hypothesis classes, Theorem 4, 식 (144)–(154), p. 51–53"
    checked: original
    note: "(3)과 (4)는 출처의 두 해석에 해당한다. 증명의 두 단계(가설 하나의 확률과 합집합의 어림)는 식 (149)–(152)와 같다. 출처는 경험위험을 가장 작게 하는 가설 하나에 대해 말하고, 이 항목은 그런 가설 모두에 대해 말한다."
  - ref: shashua-introduction-to-machine-learning
    loc: "7.3.1절 The Realizable Case, Theorem 5, p. 76–77"
    checked: original
    note: "Theorem 5 의 표본의 길이 (1/ε) ln(|C|/δ) 는 (3)의 것과 같은 수이다. 오차가 ε 보다 큰 개념 하나가 표본을 모두 맞힐 확률을 (1 − ε)^m 으로 누르고 개념의 개수만큼 더하는 증명도 (2)와 같다. 출처는 표본을 모두 맞히는 개념 하나를 내놓는 알고리즘에 대해 말한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자료분포 $\mu$, 위험 $\operatorname{risk}_\mu$, 가설류, 실현가능, $P_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, 경험위험 $\operatorname{risk}_s$와 $\operatorname{ERM}_{\mathcal{H}}(s)$는 [[empirical-risk-minimization|경험위험 최소화]]의 것이다. 지수함수 $\exp$와 자연로그 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]의 것이다. $n$은 자연수, $\mathcal{H} \subseteq Y^X$는 원소가 $|\mathcal{H}|$개인 공집합이 아닌 유한한 가설류, $\mu$는 $X \times Y$ 위의 자료분포이다.

1. (가설 하나) 모든 가설 $h : X \to Y$에서 $P_{\mu^n}(\operatorname{risk}_s(h) = 0) = (1 - \operatorname{risk}_\mu(h))^n$이다.
2. (표본을 모두 맞힌 나쁜 가설) $0 \le \varepsilon \le 1$이면
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{어떤 } h \in \mathcal{H} \text{에서} \\
   &\qquad \operatorname{risk}_s(h) = 0,\ \operatorname{risk}_\mu(h) > \varepsilon\bigr) \\
   &\quad \le |\mathcal{H}|\,(1 - \varepsilon)^n \\
   &\quad \le |\mathcal{H}|\exp(-\varepsilon n)
   \end{aligned}
   $$
   이다.
3. (표본의 길이) $\mu$가 $\mathcal{H}$로 실현가능하고 $0 < \varepsilon \le 1$, $0 < \delta < 1$이며
   $$
   n \ge \frac{\ln |\mathcal{H}| + \ln(1/\delta)}{\varepsilon}
   $$
   이면
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{어떤 } h \in \operatorname{ERM}_{\mathcal{H}}(s) \text{에서} \\
   &\qquad \operatorname{risk}_\mu(h) > \varepsilon\bigr) \le \delta
   \end{aligned}
   $$
   이다.
4. (위험의 한계) $\mu$가 $\mathcal{H}$로 실현가능하고 $0 < \delta < 1$이면, 확률 $1 - \delta$ 이상으로 모든 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$에서
   $$
   \operatorname{risk}_\mu(h) \le \frac{\ln |\mathcal{H}| + \ln(1/\delta)}{n}
   $$
   이다.

(3)에 의해 $s$에 $\operatorname{ERM}_{\mathcal{H}}(s)$를 대응시키는 학습 규칙은 실현가능한 경우에 $\mathcal{H}$를 [[learning-rule-and-pac-learnability|PAC 학습]]한다.
:::

:::english
Data distributions $\mu$, the risk $\operatorname{risk}_\mu$, hypothesis classes, realizability and $P_{\mu^n}$ are as in the definition of the supervised learning problem; the empirical risk $\operatorname{risk}_s$ and $\operatorname{ERM}_{\mathcal{H}}(s)$ are as in empirical risk minimization; $\exp$ and $\ln$ are the exponential function and the natural logarithm. Let $n$ be a natural number, $\mathcal{H} \subseteq Y^X$ a nonempty finite hypothesis class with $|\mathcal{H}|$ elements, and $\mu$ a data distribution on $X \times Y$.

1. (One hypothesis) $P_{\mu^n}(\operatorname{risk}_s(h) = 0) = (1 - \operatorname{risk}_\mu(h))^n$ for every hypothesis $h : X \to Y$.
2. (Bad hypotheses that fit the whole sample) If $0 \le \varepsilon \le 1$, then
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{for some } h \in \mathcal{H}, \\
   &\qquad \operatorname{risk}_s(h) = 0,\ \operatorname{risk}_\mu(h) > \varepsilon\bigr) \\
   &\quad \le |\mathcal{H}|\,(1 - \varepsilon)^n \\
   &\quad \le |\mathcal{H}|\exp(-\varepsilon n) .
   \end{aligned}
   $$
3. (Length of the sample) If $\mu$ is realizable by $\mathcal{H}$, $0 < \varepsilon \le 1$, $0 < \delta < 1$ and
   $$
   n \ge \frac{\ln |\mathcal{H}| + \ln(1/\delta)}{\varepsilon} ,
   $$
   then
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{for some } h \in \operatorname{ERM}_{\mathcal{H}}(s), \\
   &\qquad \operatorname{risk}_\mu(h) > \varepsilon\bigr) \le \delta .
   \end{aligned}
   $$
4. (Bound on the risk) If $\mu$ is realizable by $\mathcal{H}$ and $0 < \delta < 1$, then with probability at least $1 - \delta$ every $h \in \operatorname{ERM}_{\mathcal{H}}(s)$ satisfies
   $$
   \operatorname{risk}_\mu(h) \le \frac{\ln |\mathcal{H}| + \ln(1/\delta)}{n} .
   $$

By (3), the learning rule assigning $\operatorname{ERM}_{\mathcal{H}}(s)$ to $s$ PAC learns $\mathcal{H}$ in the realizable case.
:::

## 직관

자물쇠 하나와 열쇠 천 개가 있고 그 가운데 맞는 열쇠가 있다고 합시다. 시험마다 나쁜 열쇠는 적어도 열에 하나의 확률로 걸러집니다. 시험을 백 번 하면 나쁜 열쇠 하나가 끝까지 살아남을 확률은 $0.9^{100}$, 곧 십만분의 삼이 안 됩니다. 나쁜 열쇠가 천 개 가까이 있어도 하나라도 살아남을 확률은 백분의 삼 아래입니다. 그러니 백 번을 모두 통과한 열쇠는 믿을 만합니다.

가설이 열쇠이고 자료점이 시험입니다. 위험이 $\varepsilon$보다 큰 가설은 자료점 하나마다 $\varepsilon$보다 큰 확률로 틀리므로, 표본이 길어질수록 살아남을 확률이 지수적으로 줄어듭니다. 그래서 가설이 몇 배로 늘어도 표본은 조금만 더 길면 충분합니다. 가설의 개수가 로그로 들어가는 까닭입니다.

## 증명

:::idea
위험이 큰 가설 하나가 표본을 모두 맞힐 확률을 독립으로 계산하고, 가설의 개수만큼 더한다. 실현가능하면 경험위험을 가장 작게 하는 가설은 확률 $1$로 표본을 모두 맞힌 가설이다.
:::

:::hint
표본을 모두 맞힌다는 것은 모든 $z_i$가 어떤 한 집합에 든다는 것이다. 그 집합의 확률은?
:::

:::hint
유한 개의 사건 가운데 하나라도 일어날 확률은 각 확률의 합 이하이다. 나쁜 가설은 몇 개까지 있을 수 있는가?
:::

:::proof
**(1)** $G = \{(x, y) : h(x) = y\}$라 하면 $P_\mu(G) = 1 - \operatorname{risk}_\mu(h)$이다([[properties-of-probability|확률의 기본 성질]]의 (2)). $\operatorname{risk}_s(h) = 0$인 것은 정확히 모든 $i$에서 $z_i \in G$일 때이다. 학습 문제와 위험의 (5)의 (i)에 의해 좌표 함수들은 서로 독립이고 $(T, \mu)$를 따르므로, [[independent-random-variables|독립인 확률변수]]의 (3)의 (ii)에 의해 그 확률은 $P_\mu(G)^n$이다.

**(2)** $\mathcal{H}_\varepsilon = \{h \in \mathcal{H} : \operatorname{risk}_\mu(h) > \varepsilon\}$이라 하자. 왼쪽의 사건은 $h \in \mathcal{H}_\varepsilon$마다의 사건 $\{\operatorname{risk}_s(h) = 0\}$의 합집합이다. $\mathcal{H}_\varepsilon = \emptyset$이면 확률은 $0$이다. 아니면 확률의 기본 성질의 (7)의 (i)과 (1)에 의해 확률은
$$
\sum_{h \in \mathcal{H}_\varepsilon} (1 - \operatorname{risk}_\mu(h))^n \le |\mathcal{H}_\varepsilon|\,(1 - \varepsilon)^n
$$
이하이고 $|\mathcal{H}_\varepsilon| \le |\mathcal{H}|$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $0 \le 1 - \varepsilon \le \exp(-\varepsilon)$이고, $n$제곱하면 같은 항목의 (3)에 의해 $(1 - \varepsilon)^n \le \exp(-\varepsilon n)$이다.

**(3)** 경험위험 최소화의 (1)의 (ii)에 의해, 확률이 $0$인 집합을 뺀 모든 $s$에서 $\operatorname{ERM}_{\mathcal{H}}(s)$는 $\operatorname{risk}_s(h) = 0$인 $h \in \mathcal{H}$ 전체의 집합이다. 따라서 구하는 확률은 (2)의 왼쪽과 같고 $|\mathcal{H}|\exp(-\varepsilon n)$ 이하이다. $n$의 가정에서 $\varepsilon n \ge \ln(|\mathcal{H}|/\delta)$이고 $\exp$가 증가하므로 이것은 $\delta$ 이하이다.

**(4)** $\varepsilon = (\ln|\mathcal{H}| + \ln(1/\delta))/n$으로 둔다. $\delta < 1$이고 $|\mathcal{H}| \ge 1$이므로 $\varepsilon > 0$이다. $\varepsilon > 1$이면 위험은 $1$ 이하이므로 모든 $s$에서 부등식이 성립한다. $\varepsilon \le 1$이면 (3)의 가정이 등호로 성립하므로 어떤 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$의 위험이 $\varepsilon$보다 클 확률은 $\delta$ 이하이다.

마지막 문장은 (3)의 $n$의 조건이 $\mu$와 무관하다는 것에서 나온다.
:::

## 예시와 반례

:::example[가설이 천 개일 때]
$|\mathcal{H}| = 1000$, $\varepsilon = 0.1$, $\delta = 0.05$이면 (3)의 오른쪽은 $(\ln 1000 + \ln 20)/0.1$이고 약 $99.03$입니다. 표본의 길이가 $100$이면 충분합니다. 가설이 백만 개로 늘어도 오른쪽은 약 $168.1$이므로 $169$이면 충분합니다. 가설은 천 배가 되었는데 표본은 두 배가 되지 않았습니다.
:::

:::example[문턱값을 찾는 문제]
$X = \{1, \dots, k\}$, $Y = \{0, 1\}$이고 $1 \le a \le k + 1$인 정수 $a$마다 $x \ge a$이면 $1$, 아니면 $0$인 가설 $h_a$를 생각합니다. 서로 다른 $a$는 서로 다른 가설을 주므로 $|\mathcal{H}| = k + 1$입니다. 정답이 어떤 $h_a$이면 (3)에 의해 길이가 $(\ln(k + 1) + \ln(1/\delta))/\varepsilon$ 이상인 표본으로 충분합니다. 그러나 이 한계는 $k$와 함께 커집니다. 문턱값에서는 $k$와 무관한 한계도 가능하고, 그것을 보려면 가설의 개수보다 섬세한 잣대가 필요합니다.
:::

:::counterexample[실현가능하지 않으면 (4)는 성립하지 않는다]
가설이 값이 늘 $0$인 함수와 늘 $1$인 함수 둘이고 $X = \{1\}$, $\mu(1, 0) = \mu(1, 1) = \tfrac12$이라 합시다. 두 가설의 위험은 모두 $\tfrac12$입니다. $\delta = \tfrac12$, $n = 100$이면 (4)의 오른쪽은 $(\ln 2 + \ln 2)/100$으로 $0.014$보다 작지만, 어느 표본에서 무엇을 골라도 위험은 $\tfrac12$입니다.
:::

## 확인 질문

:::check[$|\mathcal{H}| = 1$이고 $\mu$가 $\mathcal{H}$로 실현가능하면 (4)의 왼쪽은 실제로 얼마인가?]
$0$입니다. 하나뿐인 가설의 위험이 $0$입니다. (4)의 오른쪽은 $\ln(1/\delta)/n$으로 양수이므로 부등식은 성립하지만 날카롭지 않습니다.
:::

:::check[(2)에서 $\varepsilon = 0$이면 무엇을 말하는가?]
오른쪽이 $|\mathcal{H}| \ge 1$이므로 확률이 $1$ 이하라는 당연한 말보다 나을 것이 없습니다. 위험이 $0$은 아니지만 아주 작은 가설은 표본을 모두 맞히기 쉬우므로, 그런 가설까지 걸러 낸다는 보장은 얻을 수 없습니다.
:::
