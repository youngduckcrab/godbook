---
title: 깁스 변분 원리
title_en: The Gibbs Variational Principle
aliases: [깁스 분포의 변분 원리, 최대 엔트로피 원리, 자유 에너지의 최소화, Gibbs variational principle, maximum entropy principle]
kind: theorem
field: statistical-mechanics
msc: ["82B03", "94A17"]
level: undergrad
summary: 유한집합 위의 확률분포 p마다 엔트로피에서 역온도와 평균 에너지의 곱을 뺀 수를 생각하면, 그 최댓값은 분배함수의 로그이고 최댓값을 주는 분포는 유한 깁스 분포 하나뿐이다. 모자라는 양은 상대 엔트로피이다. 따라서 평균 에너지가 정해진 분포 가운데 엔트로피가 가장 큰 것은 깁스 분포이고, 에너지의 최솟값과 최댓값 사이의 평균 에너지마다 역온도가 하나씩 있다.
requires: [set, function, finite-set, order-properties-of-reals, sum-over-a-finite-set, maximum-of-finite-set, natural-logarithm, exponential-function, limit-at-infinity, derivative, continuous-function, intermediate-value-theorem, derivative-and-monotonicity, discrete-probability-space, expectation, uniform-distribution, entropy-of-a-finite-distribution, relative-entropy, finite-gibbs-distribution, log-partition-function]
proof: full
sources:
  - ref: hohm-statistical-physics-notes
    loc: "2.1절의 마지막 부분(열역학적 퍼텐셜), 식 (2.24)–(2.25) (p.7), 부록 A.3 Shannon Entropy, 식 (A.27)–(A.28) (p.49), 식 (A.31)–(A.34) (p.50)"
    checked: original
    note: "출처의 2.1절은 볼츠만 분포의 엔트로피를 자유 에너지와 평균 에너지로 나타내고, 부록은 교차 엔트로피가 엔트로피 이상이며 등호는 두 분포가 같을 때뿐이라는 것을 적는다. (1)의 상대 엔트로피가 이 둘의 차이다. '$\\beta = 0$이면 균등 분포의 엔트로피'의 부등식은 (A.27)–(A.28)이다. PDF의 쪽은 인쇄된 쪽보다 하나 크다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "1절, 식 (1.17)–(1.22) (pp.10–11); 7절, Proposition 7.7과 증명 (p.66); 10절, Proposition 10.3 (pp.96–97), Proposition 10.5와 증명 (p.97)"
    checked: original
    note: "(2)는 Proposition 10.3의 식 (10.30)이고, 출처는 그 증명을 Exercise 10.4로 남긴다. (4)의 앞 문장과, (3)에서 평균 에너지가 같은 분포를 견주는 경우는 Proposition 10.5이다. 출처도 에너지의 기댓값이 역온도에 대하여 순감소한다는 것과 두 극한에서 역온도를 찾고, 변분 원리로 엔트로피를 견준다. Proposition 7.7은 같은 내용을 기준 분포에 대한 상대 엔트로피로 적은 것이고, 그 증명은 (1)과 같이 상대 엔트로피가 0 이상이라는 것을 쓴다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$\Omega$는 공집합이 아닌 유한집합, $U : \Omega \to \mathbb{R}$는 함수, $\beta$는 실수이고, $Z(\beta)$와 $\mu_\beta$는 [[finite-gibbs-distribution|유한 깁스 분포와 분배함수]]의 것이다. $\operatorname{PM}(\Omega)$와 엔트로피 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 상대 엔트로피 $\operatorname{D}(p \,\|\, q)$는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이다. $p \in \operatorname{PM}(\Omega)$이면 $\mathbb{E}_p(U) = \sum_{\omega \in \Omega} U(\omega)\,p(\omega)$로 쓴다. 특히 $\mathbb{E}_{\mu_\beta}(U) = \mathbb{E}_\beta(U)$이다. 그러면 다음이 성립한다.

1. (모자라는 양) 모든 $p \in \operatorname{PM}(\Omega)$는 $\mu_\beta$로 지배되고
   $$
   \begin{aligned}
   &\ln Z(\beta) - \bigl(\operatorname{H}(p) - \beta\,\mathbb{E}_p(U)\bigr) \\
   &\quad = \operatorname{D}(p \,\|\, \mu_\beta) \ge 0
   \end{aligned}
   $$
   이다.
2. (변분 원리) $\ln Z(\beta)$는 $p \in \operatorname{PM}(\Omega)$에서의 수 $\operatorname{H}(p) - \beta\,\mathbb{E}_p(U)$ 가운데 가장 큰 것이고, 이 최댓값을 주는 $p$는 $\mu_\beta$ 하나뿐이다. 특히
   $$
   \operatorname{H}(\mu_\beta) = \ln Z(\beta) + \beta\,\mathbb{E}_\beta(U)
   $$
   이다.
3. (평균 에너지가 정해진 분포의 엔트로피) $p \in \operatorname{PM}(\Omega)$가 $\beta\,\mathbb{E}_p(U) \le \beta\,\mathbb{E}_\beta(U)$를 만족하면 $\operatorname{H}(p) \le \operatorname{H}(\mu_\beta)$이고, 등호가 성립하는 것은 정확히 $p = \mu_\beta$일 때이다. 특히 $\mathbb{E}_p(U) = \mathbb{E}_\beta(U)$인 $p$ 가운데 엔트로피가 가장 큰 것은 $\mu_\beta$ 하나뿐이다.
4. (평균 에너지마다 하나의 역온도) $U$가 상수함수가 아니고 $\min U(\Omega) < e < \max U(\Omega)$이면 $\mathbb{E}_\beta(U) = e$인 실수 $\beta$가 정확히 하나 있다. $e$가 $U$의 값 $|\Omega|$개의 평균 $|\Omega|^{-1}\sum_{\omega \in \Omega} U(\omega)$보다 작으면 그 $\beta$는 양수, 같으면 $0$, 크면 음수이다.
:::

:::english
Let $\Omega$ be a nonempty finite set, $U : \Omega \to \mathbb{R}$ a function and $\beta$ a real number, and let $Z(\beta)$ and $\mu_\beta$ be the partition function and the finite Gibbs distribution with energy $U$. For $p \in \operatorname{PM}(\Omega)$ write $\mathbb{E}_p(U) = \sum_{\omega \in \Omega} U(\omega)p(\omega)$; thus $\mathbb{E}_{\mu_\beta}(U) = \mathbb{E}_\beta(U)$. $\operatorname{H}$ is the entropy and $\operatorname{D}$ the relative entropy. The following hold.

1. (The deficit) Every $p \in \operatorname{PM}(\Omega)$ is dominated by $\mu_\beta$, and $\ln Z(\beta) - (\operatorname{H}(p) - \beta\,\mathbb{E}_p(U)) = \operatorname{D}(p \,\|\, \mu_\beta) \ge 0$.
2. (Variational principle) $\ln Z(\beta)$ is the largest of the numbers $\operatorname{H}(p) - \beta\,\mathbb{E}_p(U)$ over $p \in \operatorname{PM}(\Omega)$, and $\mu_\beta$ is the only $p$ attaining it. In particular $\operatorname{H}(\mu_\beta) = \ln Z(\beta) + \beta\,\mathbb{E}_\beta(U)$.
3. (Entropy for prescribed mean energy) If $p \in \operatorname{PM}(\Omega)$ satisfies $\beta\,\mathbb{E}_p(U) \le \beta\,\mathbb{E}_\beta(U)$, then $\operatorname{H}(p) \le \operatorname{H}(\mu_\beta)$, with equality exactly when $p = \mu_\beta$. In particular, among the $p$ with $\mathbb{E}_p(U) = \mathbb{E}_\beta(U)$, $\mu_\beta$ is the only one with the largest entropy.
4. (One inverse temperature for each mean energy) If $U$ is not constant and $\min U(\Omega) < e < \max U(\Omega)$, there is exactly one real $\beta$ with $\mathbb{E}_\beta(U) = e$. This $\beta$ is positive, zero or negative according as $e$ is smaller than, equal to or larger than the average $|\Omega|^{-1}\sum_{\omega \in \Omega} U(\omega)$ of the $|\Omega|$ values of $U$.
:::

## 직관

$\beta > 0$이라 합시다. 분포 $p$를 고를 때 두 가지를 함께 바랄 수 있습니다. 하나는 고르게 퍼지는 것(엔트로피가 큰 것)이고, 다른 하나는 에너지가 낮은 것입니다. 둘은 서로 어긋납니다. 가장 고르게 퍼진 균등 분포는 높은 에너지에도 확률을 주고, 에너지를 가장 낮추려면 몇 점에 몰려야 합니다. $\beta$는 에너지 한 단위를 엔트로피 얼마와 맞바꿀지를 정하는 값입니다.

(2)는 이 거래의 가장 좋은 답이 깁스 분포이고, 그때 얻는 값이 $\ln Z(\beta)$라고 말합니다. (1)은 다른 분포를 골랐을 때 손해가 정확히 얼마인지를 상대 엔트로피로 적은 것입니다.

(3)은 다른 쪽에서 본 같은 사실입니다. 평균 에너지만 알고 다른 것은 모를 때, 그 조건을 지키면서 가장 고르게 퍼진 분포를 고르면 깁스 분포가 됩니다. $\exp(-\beta U)$라는 꼴을 처음부터 가정하지 않아도, 엔트로피를 가장 크게 하라는 요구에서 이 꼴이 나옵니다.

## 증명

:::idea
$\mu_\beta$의 로그는 $-\beta U - \ln Z(\beta)$이다. 이것을 상대 엔트로피의 식에 넣으면 (1)이 바로 나오고, 상대 엔트로피가 $0$ 이상이라는 깁스 부등식이 나머지를 준다.
:::

:::hint
$\operatorname{D}(p \,\|\, q) = -\operatorname{H}(p) - \sum p \ln q$에 $q = \mu_\beta$를 넣어 보자.
:::

:::hint
(4)에서는 $\mathbb{E}_\beta(U)$가 $\beta$의 연속인 순감소함수라는 것과 $\beta$가 $\pm\infty$로 갈 때의 극한을 쓰자.
:::

:::proof
**(1)의 증명.** $\mu_\beta$의 값은 모두 양수이므로 모든 $p \in \operatorname{PM}(\Omega)$가 $\mu_\beta$로 지배된다. $\ln \mu_\beta(\omega) = -\beta U(\omega) - \ln Z(\beta)$이고, $p(\omega) = 0$인 점의 항은 $0$이므로
$$
\begin{aligned}
&\sum_{\omega \in \operatorname{supp} p} p(\omega) \ln \mu_\beta(\omega) \\
&\quad = -\beta\,\mathbb{E}_p(U) - \ln Z(\beta)
\end{aligned}
$$
이다. [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)의 식에 넣으면
$$
\begin{aligned}
&\operatorname{D}(p \,\|\, \mu_\beta) \\
&\quad = -\operatorname{H}(p) + \beta\,\mathbb{E}_p(U) + \ln Z(\beta)
\end{aligned}
$$
이고, 같은 (2)에 의해 이것은 $0$ 이상이다.

**(2)의 증명.** (1)에 의해 모든 $p$에서 $\operatorname{H}(p) - \beta\,\mathbb{E}_p(U) \le \ln Z(\beta)$이고, 등호가 성립하는 것은 정확히 $\operatorname{D}(p \,\|\, \mu_\beta) = 0$일 때, 곧 상대 엔트로피와 깁스 부등식의 (2)에 의해 $p = \mu_\beta$일 때이다. $p = \mu_\beta$에서의 등식을 옮겨 적으면 마지막 식이다.

**(3)의 증명.** (1), 가정, (2)를 차례로 쓰면
$$
\begin{aligned}
\operatorname{H}(p) &= \ln Z(\beta) + \beta\,\mathbb{E}_p(U) \\
&\quad - \operatorname{D}(p \,\|\, \mu_\beta) \\
&\le \ln Z(\beta) + \beta\,\mathbb{E}_\beta(U) \\
&= \operatorname{H}(\mu_\beta)
\end{aligned}
$$
이다. 등호가 성립하면 $\operatorname{D}(p \,\|\, \mu_\beta) = 0$이어야 하므로 $p = \mu_\beta$이고, $p = \mu_\beta$이면 등호가 성립한다.

**(4)의 증명.** $\beta$에서의 값이 $\mathbb{E}_\beta(U)$인 함수를 $g$라 하자. [[log-partition-function|분배함수의 로그]]의 (5)에 의해 $g$는 미분가능하므로 연속이고 순감소이다. 유한 깁스 분포와 분배함수의 (4)에 의해 $g(\beta)$는 $\beta$가 $\infty$로 갈 때 $\min U(\Omega)$로, $-\infty$로 갈 때 $\max U(\Omega)$로 수렴한다. 따라서 $g(b) < e < g(a)$인 실수 $a$, $b$가 있고, $g$가 순감소이므로 $a < b$이다. [[intermediate-value-theorem|사잇값 정리]]의 (1)과 (3)에 의해 $g(\beta) = e$인 $\beta$가 있고, 순감소이므로 하나뿐이다. 유한 깁스 분포와 분배함수의 (3)에 의해 $g(0) = |\Omega|^{-1}\sum_\omega U(\omega)$이다. $g$가 순감소이므로 $e < g(0)$, $e = g(0)$, $e > g(0)$인 것은 각각 정확히 $\beta > 0$, $\beta = 0$, $\beta < 0$일 때이다.
:::

## 예시와 반례

:::example[평균이 4.5인 주사위]
$\Omega = \{1, \dots, 6\}$, $U(k) = k$라 하고, 던진 눈의 평균이 $3.5$가 아니라 $4.5$라는 것만 안다고 합시다. (3)과 (4)에 의해 이 조건을 만족하는 분포 가운데 엔트로피가 가장 큰 것은 $\exp(-\beta k)$에 비례하는 분포이고, $4.5 > 3.5$이므로 $\beta < 0$입니다. 계산하면 $\beta$는 약 $-0.371$이고, 확률은 눈 $1$부터 차례로 약 $0.054$, $0.079$, $0.114$, $0.165$, $0.240$, $0.347$입니다.
:::

:::example[$\beta = 0$이면 균등 분포의 엔트로피]
$\beta = 0$이면 (2)는 모든 $p \in \operatorname{PM}(\Omega)$에서 $\operatorname{H}(p) \le \ln |\Omega|$이고 등호는 균등 분포일 때뿐이라는 말이 됩니다. 에너지가 아무 구실도 하지 않으므로 가장 고르게 퍼진 분포가 이깁니다.
:::

:::counterexample[(3)에서 부등호의 방향이 $\beta$의 부호에 달린 예]
$\Omega = \{0, 1\}$, $U(\omega) = \omega$, $\beta = -\ln 3$이면 $\mu_\beta(1) = \tfrac{3}{4}$입니다. 균등 분포 $p$에서는 $\mathbb{E}_p(U) = \tfrac{1}{2} \le \tfrac{3}{4}$이지만 $\operatorname{H}(p) = \ln 2$가 $\operatorname{H}(\mu_\beta)$보다 큽니다. $\beta < 0$이므로 (3)의 가정은 $\mathbb{E}_p(U) \ge \mathbb{E}_\beta(U)$이고, 균등 분포는 이것을 만족하지 않습니다.
:::

## 확인 질문

:::check[$p$가 한 점 $\omega_0$에 확률 $1$을 주는 분포이면 (1)은 무엇을 말하는가?]
$\operatorname{H}(p) = 0$이고 $\mathbb{E}_p(U) = U(\omega_0)$이므로 $\ln Z(\beta) \ge -\beta U(\omega_0)$입니다. 곧 $Z(\beta)$는 그 한 항보다 작지 않습니다. 모자라는 양은 $-\ln \mu_\beta(\omega_0)$입니다.
:::

:::check[(4)에서 $e = \min U(\Omega)$이면 왜 역온도가 없는가?]
$U$가 상수함수가 아니면 $\mu_\beta$는 에너지가 더 큰 점에도 양의 확률을 주므로 $\mathbb{E}_\beta(U) > \min U(\Omega)$입니다. 최솟값은 $\beta$가 $\infty$로 갈 때의 극한일 뿐입니다.
:::
