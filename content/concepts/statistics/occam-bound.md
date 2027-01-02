---
title: 오컴 한계
title_en: The Occam Bound
aliases: [오컴의 면도날 한계, 무게를 준 합집합의 어림, 구조적 위험 최소화, Occam bound, Occam's razor bound, weighted union bound, structural risk minimization]
kind: theorem
field: statistics
msc: ["68Q32", "60E15"]
level: undergrad
summary: "가산 개의 가설에 합이 1 이하인 무게를 미리 나누어 주면, 높은 확률로 모든 가설의 위험이 경험위험에 무게의 로그로 정해지는 벌점을 더한 것보다 작다. 벌점을 더한 값을 가장 작게 하는 가설을 고르면 무한히 많은 가설 가운데에서도 좋은 가설을 찾을 수 있다."
requires: [supervised-learning-problem, empirical-risk-minimization, sum-of-nonnegative-terms-over-a-set, exponential-function, natural-logarithm, properties-of-probability, maximum-of-finite-set]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.15절 PAC-Bayesian bounds, Theorem 17 (Occam bound), 식 (332)–(337), p. 100–102"
    checked: original
    note: "출처의 사전분포 P(h) 가 이 항목의 무게 w(h) 이다. 출처는 합이 1 인 분포를 쓰고 이 항목은 합이 1 이하이면 된다. 식 (337)은 오른쪽을 가장 작게 하는 알고리즘을 소개하고, (4)는 그 위험을 어림한 것이다. 유한집합 위의 균등한 사전분포에서는 유한 가설류의 한계 (332)로 돌아간다는 설명(p. 101)이 예시 '유한 가설류에 똑같이 나누기'에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자료분포 $\mu$, 위험 $\operatorname{risk}_\mu$, 가설류, $P_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, 경험위험 $\operatorname{risk}_s$는 [[empirical-risk-minimization|경험위험 최소화]]의 것이며, 집합 위의 합은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이다. 지수함수 $\exp$, 자연로그 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]의 것이다.

$n$은 자연수, $\mu$는 $X \times Y$ 위의 자료분포이고 $0 < \delta < 1$이다. $\mathcal{H}_0 \subseteq Y^X$는 공집합이 아닌 가산 가설류이고, $w : \mathcal{H}_0 \to (0, 1]$은
$$
\sum_{h \in \mathcal{H}_0} w(h) \le 1
$$
인 함수이다. $w(h)$를 $h$의 **무게**라 한다. 무게는 표본을 보기 전에 정해 둔 것이고 $s$에 따라 달라지지 않는다.

1. (오컴 한계)
   $$
   r(h) = \sqrt{\frac{\ln(1/w(h)) + \ln(1/\delta)}{2n}}
   $$
   로 두면
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{어떤 } h \in \mathcal{H}_0 \text{에서} \\
   &\qquad \operatorname{risk}_\mu(h) \ge \operatorname{risk}_s(h) + r(h)\bigr) \\
   &\quad \le \delta
   \end{aligned}
   $$
   이다.
2. (양쪽)
   $$
   r_2(h) = \sqrt{\frac{\ln(1/w(h)) + \ln(2/\delta)}{2n}}
   $$
   로 두면
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{어떤 } h \in \mathcal{H}_0 \text{에서} \\
   &\qquad |\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \ge r_2(h)\bigr) \\
   &\quad \le \delta
   \end{aligned}
   $$
   이다.
3. (벌점을 더해 고르기) 모든 $s \in (X \times Y)^n$에서 $\operatorname{risk}_s(h) + r_2(h)$를 가장 작게 하는 $h \in \mathcal{H}_0$이 있다. 그런 $h$ 전체의 집합을 $\mathcal{S}(s)$로 쓴다.
4. (고른 가설의 위험) 확률 $1 - \delta$ 이상으로, 모든 $h \in \mathcal{S}(s)$에서
   $$
   \operatorname{risk}_\mu(h) \le \inf_{h' \in \mathcal{H}_0} \bigl(\operatorname{risk}_\mu(h') + 2r_2(h')\bigr)
   $$
   이다.
:::

:::english
Data distributions $\mu$, the risk $\operatorname{risk}_\mu$, hypothesis classes and $P_{\mu^n}$ are as in the definition of the supervised learning problem; the empirical risk $\operatorname{risk}_s$ is as in empirical risk minimization; sums over sets are sums of nonnegative terms; $\exp$ and $\ln$ are the exponential function and the natural logarithm.

Let $n$ be a natural number, $\mu$ a data distribution on $X \times Y$ and $0 < \delta < 1$. Let $\mathcal{H}_0 \subseteq Y^X$ be a nonempty countable hypothesis class and $w : \mathcal{H}_0 \to (0, 1]$ a function with
$$
\sum_{h \in \mathcal{H}_0} w(h) \le 1 .
$$
We call $w(h)$ the **weight** of $h$. The weights are fixed before the sample is seen and do not depend on $s$.

1. (Occam bound) With
   $$
   r(h) = \sqrt{\frac{\ln(1/w(h)) + \ln(1/\delta)}{2n}}
   $$
   we have
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{for some } h \in \mathcal{H}_0, \\
   &\qquad \operatorname{risk}_\mu(h) \ge \operatorname{risk}_s(h) + r(h)\bigr) \\
   &\quad \le \delta .
   \end{aligned}
   $$
2. (Two-sided form) With
   $$
   r_2(h) = \sqrt{\frac{\ln(1/w(h)) + \ln(2/\delta)}{2n}}
   $$
   we have
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{for some } h \in \mathcal{H}_0, \\
   &\qquad |\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \ge r_2(h)\bigr) \\
   &\quad \le \delta .
   \end{aligned}
   $$
3. (Choosing with a penalty) For every $s \in (X \times Y)^n$ there is $h \in \mathcal{H}_0$ minimizing $\operatorname{risk}_s(h) + r_2(h)$. The set of all such $h$ is written $\mathcal{S}(s)$.
4. (Risk of the chosen hypothesis) With probability at least $1 - \delta$, every $h \in \mathcal{S}(s)$ satisfies
   $$
   \operatorname{risk}_\mu(h) \le \inf_{h' \in \mathcal{H}_0} \bigl(\operatorname{risk}_\mu(h') + 2r_2(h')\bigr) .
   $$
:::

## 직관

한 해에 허락된 실수의 몫이 정해져 있고 그것을 여러 사람에게 나누어 준다고 합시다. 사람이 무한히 많으면 똑같이 나누어 줄 수는 없지만, 첫 사람에게 반, 다음 사람에게 반의반처럼 점점 적게 나누어 주면 합이 한 해의 몫을 넘지 않습니다. 몫을 적게 받은 사람은 그만큼 더 조심해야 합니다.

[[uniform-bound-for-finite-classes|유한 가설류의 균등한 어림]]은 실수의 확률 $\delta$를 가설마다 똑같이 나눈 것입니다. 여기서는 가설 $h$에 $\delta w(h)$를 줍니다. 무게가 작은 가설은 벌점 $r(h)$가 커집니다. 다만 무게는 로그로만 들어가므로 무게가 천분의 일이어도 벌점은 조금만 늘어납니다.

무게를 어떻게 줄지는 마음대로입니다. 짧은 말로 적을 수 있는 가설에 큰 무게를 주면, 성적이 같을 때 짧게 적히는 가설을 더 믿으라는 말이 됩니다. 오컴이라는 이름은 여기에서 왔습니다. 정리는 어느 무게가 옳은지를 말하지 않습니다. 표본을 보기 전에 정하기만 하면 어떤 무게로도 성립하고, 좋은 가설에 큰 무게를 준 사람이 더 좋은 한계를 얻습니다.

## 증명

:::idea
가설 $h$의 회프딩 부등식에서 오른쪽이 $\delta w(h)$가 되도록 폭을 정한다. 무게의 합이 $1$ 이하이므로 확률의 합은 $\delta$ 이하이다.
:::

:::hint
사건이 무한히 많아도 합집합의 확률은 확률의 합 이하이다. 사건마다의 확률이 $\delta w(h)$ 이하이면 그 합은?
:::

:::hint
(3)에서는 무게가 어떤 양수 이상인 가설이 유한 개뿐이라는 것을 쓴다. 무게가 아주 작은 가설은 벌점이 커서 가장 작은 값을 낼 수 없다.
:::

:::proof
$w(h) \le 1$이고 $\delta < 1$이므로 두 제곱근 안은 모두 양수이다.

**(1)** $h \in \mathcal{H}_0$마다 $E_h = \{\operatorname{risk}_\mu(h) - \operatorname{risk}_s(h) \ge r(h)\}$라 하자. [[empirical-risk-minimization|경험위험 최소화]]의 (3)의 첫째 부등식에서 $M = 1$로 두면
$$
\begin{aligned}
P_{\mu^n}(E_h) &\le \exp(-2n\,r(h)^2) \\
&= \exp(\ln w(h) + \ln \delta) \\
&= \delta w(h)
\end{aligned}
$$
이다. $\mathcal{H}_0$이 유한집합이면 [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해, 가산 무한이면 전단사 $e : \mathbb{N} \to \mathcal{H}_0$을 하나 잡아 (7)의 (ii)와 집합 위의 0 이상인 항의 합의 (10)의 (iv)에 의해, 합집합의 확률은 $\sum_{h \in \mathcal{H}_0} \delta w(h) \le \delta$ 이하이다.

**(2)** 경험위험 최소화의 (3)의 셋째 부등식을 쓰면 $h$마다의 확률이 $2\exp(-2n\,r_2(h)^2) = \delta w(h)$ 이하이고, 나머지는 (1)과 같다.

**(3)** $c > 0$이면 $\mathcal{H}_c = \{h \in \mathcal{H}_0 : w(h) \ge c\}$는 유한집합이다. 무한집합이라면 집합 위의 0 이상인 항의 합의 (3)과 (11)에 의해 $\sum_{h \in \mathcal{H}_c} w(h) \ge \sum_{h \in \mathcal{H}_c} c = \infty$인데, 왼쪽은 $1$ 이하이기 때문이다.

$s$를 정하고 $g(h) = \operatorname{risk}_s(h) + r_2(h)$라 하자. $h_0 \in \mathcal{H}_0$을 하나 잡는다. $g(h) \le g(h_0)$이면 $r_2(h) \le g(h_0)$이므로 $\ln(1/w(h)) \le 2n\,g(h_0)^2$이고 $w(h) \ge c$이다. 여기서 $c = \exp(-2n\,g(h_0)^2)$이다. 곧 $\{h \in \mathcal{H}_0 : g(h) \le g(h_0)\}$은 $h_0$을 원소로 갖는 유한집합이고, 그 위에서 $g$는 최솟값을 갖는다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). 이 집합 밖에서는 $g$의 값이 $g(h_0)$보다 크므로 그 최솟값이 $\mathcal{H}_0$ 전체에서의 최솟값이다.

**(4)** (2)에 의해 확률 $1 - \delta$ 이상으로 모든 $h \in \mathcal{H}_0$에서 $|\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| < r_2(h)$이다. 그런 $s$와 $h \in \mathcal{S}(s)$, $h' \in \mathcal{H}_0$에 대하여
$$
\begin{aligned}
\operatorname{risk}_\mu(h) &\le \operatorname{risk}_s(h) + r_2(h) \\
&\le \operatorname{risk}_s(h') + r_2(h') \\
&\le \operatorname{risk}_\mu(h') + 2r_2(h')
\end{aligned}
$$
이다. 왼쪽은 오른쪽의 값 전체의 집합의 하계이므로 하한 이하이다.
:::

## 예시와 반례

:::example[유한 가설류에 똑같이 나누기]
$\mathcal{H}_0$이 원소를 $K$개 갖고 모든 무게가 $1/K$이면 $r_2(h)^2 = \ln(2K/\delta)/(2n)$입니다. 이것은 유한 가설류의 균등한 어림의 (2)의 $\rho^2$과 같은 수입니다. 무게를 똑같이 주면 앞의 정리로 돌아갑니다.
:::

:::example[유한 개의 점에서만 1 인 가설]
$X = \mathbb{N}$, $Y = \{0, 1\}$이고 $\mathcal{H}_0$이 $h(x) = 1$인 $x$가 유한 개인 가설 전체의 집합이라 합시다. 이것은 가산집합입니다. $h(x) = 1$인 $x$ 모두의 합을 $a(h)$라 하고(없으면 $0$) $w(h) = 4^{-a(h) - 1}$로 둡니다. 합이 $a$인 자연수의 유한집합은 $2^a$개를 넘지 않으므로 무게의 합은 $\sum_{a \ge 0} 2^a 4^{-a-1} = \tfrac12$ 이하입니다.

정답이 $\{1, 2\}$에서만 $1$인 $h^*$이고 $\operatorname{risk}_\mu(h^*) = 0$이라 합시다. $a(h^*) = 3$이므로 $n = 1000$, $\delta = 0.05$이면 $r_2(h^*)^2 = (4\ln 4 + \ln 40)/2000$이고 $r_2(h^*)$는 약 $0.068$입니다. (4)에 의해 확률 $0.95$ 이상으로 고른 가설의 위험은 $0.136$ 이하입니다. 이 가설류에서 경험위험만 가장 작게 하면 표본만 외운 가설이 섞여 나오는 것과 다릅니다.
:::

:::counterexample[무게를 표본을 보고 정하는 잘못]
표본을 본 뒤에 경험위험이 $0$인 가설 하나를 골라 무게 $1$을 준다고 합시다. 그러면 (1)의 $r(h)$는 $\sqrt{\ln(1/\delta)/(2n)}$으로 작아지지만 정리는 성립하지 않습니다. 경험위험 최소화의 (5)에서처럼 그 가설의 위험은 $1$에 가까울 수 있습니다. 증명은 $w(h)$를 정해 둔 수로 보고 확률을 계산하므로, $w(h)$가 $s$에 따라 달라지면 (1)의 계산이 뜻을 잃습니다.
:::

## 확인 질문

:::check[무게가 $2^{-10}$인 가설과 $2^{-20}$인 가설은 $\delta = 2^{-10}$일 때 $r(h)$가 몇 배 다른가?]
$r(h)^2$은 각각 $20\ln 2/(2n)$과 $30\ln 2/(2n)$이므로 $\sqrt{3/2}$배, 약 $1.22$배입니다. 무게는 천 배 넘게 다르지만 벌점은 조금만 다릅니다.
:::

:::check[(4)만으로 $\mathcal{H}_0$이 불가지론적으로 PAC 학습가능하다고 할 수 있는가?]
할 수 없습니다. 오른쪽의 $2r_2(h')$는 $h'$의 무게에 따라 다르고, 무한히 많은 가설에서는 무게가 얼마든지 작아집니다. 정답의 무게가 작으면 오른쪽을 작게 하는 데에 긴 표본이 듭니다. 그래서 (4)에서 PAC 학습가능하다는 결론이 나오지는 않습니다.
:::
