---
title: 검정과 신뢰집합
title_en: Tests and Confidence Sets
aliases: [신뢰집합, 검정과 신뢰구간의 쌍대성, 검정 뒤집기, 포함확률, 신뢰수준, 신뢰하한, confidence set, confidence level, coverage probability, duality of tests and confidence sets, inverting a test]
kind: theorem
field: statistics
msc: ["62F25", "62F03"]
level: undergrad
summary: 신뢰집합은 관측값마다 그럴듯한 값의 집합을 하나씩 정해, 모수가 무엇이든 참값이 그 집합에 들 확률이 신뢰수준 이상이 되게 한 것이다. 값 m 마다 양이 m 이라는 귀무가설의 검정을 하나씩 두고 기각되지 않은 m 을 모으면 신뢰집합이 되고, 모든 신뢰집합이 이렇게 얻어진다. 균일최강력검정을 뒤집으면 거짓 값을 포함할 확률이 가장 작은 신뢰집합이 된다.
requires: [statistical-test, statistical-model, karlin-rubin-theorem, indicator-function, probability-density-on-an-open-set, normal-distribution, upper-normal-quantile, quantiles-and-exact-confidence-intervals, independence-and-samples-with-densities, binomial-distribution]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "16.1절 Definition 16.1, Remark 16.2 (p.131), 16.3절 Theorem 16.7, Remark 16.8 (p.133)"
    checked: original
    note: "Definition 16.1 은 모수의 신뢰집합과 신뢰계수를 정하고, 이 항목은 모수로 정해지는 양 u(θ) 의 신뢰집합을 정한다. u(θ) = θ 이면 Theorem 16.7 의 1 이 이 항목의 (3), 2 가 (2)이다. Remark 16.8 은 균일최강력검정을 뒤집으면 거짓 값을 포함할 확률이 가장 작은 신뢰한계를 얻는다고 적고, 이 항목은 이것을 (4)로 진술하고 증명한다. Remark 16.2 는 신뢰수준이 방법에 관한 확률이라고 풀이하고, 반례 '신뢰수준은 관측한 뒤 그 집합에 참값이 들 확률이 아니다'가 이와 같은 발상이다."
  - ref: guney-theory-of-statistics
    loc: "16.3절 Figure 16.2 (p.133), 16.4절 Example 16.14 (p.134–135)"
    checked: original
    note: "예 '분산을 아는 정규표본의 평균'은 Figure 16.2 와 같은 대상을 다룬다. 예 '동전 두 번으로 만든 신뢰하한'은 이항분포의 검정을 뒤집어 구간을 얻는 Example 16.14 의 정확한 구간과 같은 발상이다."
  - ref: guney-theory-of-statistics
    loc: "15.5절 Remark 15.13 (p.129); 16.6절 Remark 16.16 (p.137)"
    checked: original
    note: "Remark 16.16 은 이산분포에서 임의화하지 않으면 포함할 확률을 신뢰수준과 꼭 같게 할 수 없고, 정확한 구간은 넓게 잡힌다고 적는다. 예 '동전 두 번으로 만든 신뢰하한'과 반례 '임의화한 검정은 기각되지 않은 값의 집합으로 옮겨지지 않는다'가 이와 이어진다. Remark 15.13 은 우도비 검정을 비롯한 세 검정을 뒤집어 신뢰집합을 얻는다고 적는다."
  - ref: kolesar-eco517-lecture-notes
    loc: "11강 Definition 1 (p.1), 1절 Test inversion (p.2), Example 1 (p.2), Example 2 (p.3), 2절 Pratt's theorem (p.3–4)"
    checked: original
    note: "Definition 1 은 모수의 함수 g(θ) 의 신뢰집합과 신뢰계수, 신뢰수준을 정한다. 이 항목의 u(θ) 가 이것이다. 1절은 검정에서 신뢰집합을, 신뢰집합에서 검정을 얻는 두 방향을 적고, 이것이 (3)과 (2)이다. Example 1 은 분산을 아는 정규표본에서 양쪽과 한쪽의 구간을 구하고, 예 '분산을 아는 정규표본의 평균'이 같은 대상이다. 2절은 신뢰집합의 길이의 기댓값을 거짓 값을 포함할 확률의 적분으로 적는다. (4)는 거짓 값을 포함할 확률을 다룬다."
  - ref: statproofbook
    loc: "D/ci (Confidence interval); P/bin-ci (Exact confidence interval for the success probability of binomial observations)"
    checked: original
    note: "P/bin-ci 는 이항분포의 꼬리 확률로 성공 확률의 정확한 신뢰구간을 만들고, 포함할 확률이 신뢰수준 이상임을 증명한다. 예 '동전 두 번으로 만든 신뢰하한'이 아래 끝을 같은 방법으로 정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
검정, 임의화하지 않은 검정, 기각역, 채택역, 유의수준, 균일최강력검정은 [[statistical-test|가설과 검정]]의 것이다. 통계모형, 이산형, 연속형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, $P_\theta$, $\mathbb{E}_\theta$는 [[statistical-model|통계모형과 통계량]]의 것이고, 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이다. 연속형의 사건은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이다.

$(p_\theta)$는 통계모형이고, $M$은 집합, $u : \Theta \to M$은 함수이며, $\alpha$는 $0 \le \alpha \le 1$인 실수이다. $u(\Theta)$는 $u$의 값 전체의 집합이고, $m \in u(\Theta)$에 대하여 $\Theta_0(m) = \{\theta \in \Theta : u(\theta) = m\}$으로 쓴다. 이것은 공집합이 아니다.

**신뢰집합.** $x \in \mathcal{X}$마다 $M$의 부분집합 $C(x)$를 짝짓는 함수 $C$와 $m \in M$에 대하여
$$
A_C(m) = \{x \in \mathcal{X} : m \in C(x)\}
$$
로 둔다. 모든 $m \in u(\Theta)$에서 $A_C(m)$이 사건이고 모든 $\theta \in \Theta$에서
$$
P_\theta\bigl(A_C(u(\theta))\bigr) \ge 1 - \alpha
$$
일 때, $C$를 $u(\theta)$에 대한 **신뢰수준** $1 - \alpha$인 **신뢰집합**(confidence set)이라 한다. 왼쪽의 확률을 $\theta$에서의 **포함확률**(coverage probability)이라 하고 $P_\theta(u(\theta) \in C)$로 쓴다. 모든 $\theta \in \Theta$에서 등호가 성립하면 $C$가 **정확하다**고 한다. $A_C(m)$이 사건이면 $P_\theta(A_C(m))$을 $P_\theta(m \in C)$로 쓴다. $C$는 $\theta$를 쓰지 않고 정한 함수이고, 확률은 $\mathcal{X}$의 사건의 확률이다.

$M = \mathbb{R}$이고 연속형일 때 [[quantiles-and-exact-confidence-intervals|분위수와 정확한 신뢰구간]]의 정확한 신뢰구간은, 값 $C(x)$가 닫힌구간이고 그 두 끝이 $x$의 연속함수인 정확한 신뢰집합이다(신뢰수준이 $0$과 $1$ 사이일 때).

다음이 성립한다.

1. (두 가지로 읽기) $C$에 $m$에서의 값이 $A_C(m)$인 함수를 짝지으면, $\mathcal{X}$에서 $M$의 부분집합 전체의 집합으로 가는 함수들과 $M$에서 $\mathcal{X}$의 부분집합 전체의 집합으로 가는 함수들 사이의 일대일 대응이 된다. 거꾸로 $A$에는 $C(x) = \{m \in M : x \in A(m)\}$인 $C$가 짝지어진다.
2. (신뢰집합에서 검정으로) 모든 $m \in u(\Theta)$에서 $A_C(m)$이 사건이라 하고, 채택역이 $A_C(m)$인 검정 $\tau_m = 1 - \chi_{A_C(m)}$을 생각하자.
   - (i) $C$가 $u(\theta)$에 대한 신뢰수준 $1 - \alpha$인 신뢰집합인 것은 정확히, 모든 $m \in u(\Theta)$에서 $\tau_m$이 $\Theta_0(m)$에 대한 유의수준 $\alpha$인 검정일 때이다.
   - (ii) $C$가 신뢰수준 $1 - \alpha$인 정확한 신뢰집합인 것은 정확히, 모든 $m \in u(\Theta)$와 모든 $\theta \in \Theta_0(m)$에서 $\mathbb{E}_\theta(\tau_m) = \alpha$일 때이다.
3. (검정에서 신뢰집합으로) $m \in u(\Theta)$마다 $\Theta_0(m)$에 대한 유의수준 $\alpha$인 임의화하지 않은 검정 $\tau_m$이 정해져 있으면,
   $$
   C(x) = \{m \in u(\Theta) : \tau_m(x) = 0\}
   $$
   은 $u(\theta)$에 대한 신뢰수준 $1 - \alpha$인 신뢰집합이다. 곧 $C(x)$는 $x$를 관측했을 때 기각되지 않는 값 전체의 집합이다. 모든 $m \in u(\Theta)$와 $\theta \in \Theta_0(m)$에서 $\mathbb{E}_\theta(\tau_m) = \alpha$이면 $C$는 정확하다.
4. (거짓 값을 포함할 확률) (3)의 $\tau_m$과 $C$에서 $m \in u(\Theta)$라 하자.
   - (i) 모든 $\theta \in \Theta$에서 $P_\theta(m \in C) = 1 - \mathbb{E}_\theta(\tau_m)$이다.
   - (ii) $\Theta_1(m)$이 $\Theta$의 공집합이 아닌 부분집합이고 $\Theta_0(m)$과 서로소이며, $\tau_m$이 $H_0 : \theta \in \Theta_0(m)$ 대 $H_1 : \theta \in \Theta_1(m)$의 유의수준 $\alpha$인 균일최강력검정이라 하자. 그러면 $u(\theta)$에 대한 신뢰수준 $1 - \alpha$인 모든 신뢰집합 $C'$과 모든 $\theta \in \Theta_1(m)$에서 $P_\theta(m \in C) \le P_\theta(m \in C')$이다.
:::

:::english
Tests, nonrandomized tests, rejection and acceptance regions, significance level and uniformly most powerful tests are those of the entry on hypotheses and tests; statistical models, $\Theta$, $\mathcal{X}$, $P_\theta$, $\mathbb{E}_\theta$ and the indicator function are those of the corresponding entries. Let $(p_\theta)$ be a statistical model, $M$ a set, $u : \Theta \to M$ a function, and $\alpha$ a real number with $0 \le \alpha \le 1$. The set of all values of $u$ is $u(\Theta)$, and for $m \in u(\Theta)$ write $\Theta_0(m) = \{\theta \in \Theta : u(\theta) = m\}$, a nonempty set.

**Confidence set.** For a function $C$ assigning to each $x \in \mathcal{X}$ a subset $C(x)$ of $M$, and for $m \in M$, let $A_C(m) = \{x \in \mathcal{X} : m \in C(x)\}$. If $A_C(m)$ is an event for every $m \in u(\Theta)$ and $P_\theta(A_C(u(\theta))) \ge 1 - \alpha$ for every $\theta \in \Theta$, then $C$ is a **confidence set** for $u(\theta)$ with **confidence level** $1 - \alpha$. The probability on the left is the **coverage probability** at $\theta$, written $P_\theta(u(\theta) \in C)$. If equality holds for every $\theta$, $C$ is **exact**. When $A_C(m)$ is an event, $P_\theta(A_C(m))$ is written $P_\theta(m \in C)$. The function $C$ is defined without using $\theta$, and the probabilities are those of events in $\mathcal{X}$.

When $M = \mathbb{R}$ and the model is continuous, the exact confidence intervals of the entry on quantiles and exact confidence intervals are the exact confidence sets whose values $C(x)$ are closed intervals with endpoints depending continuously on $x$ (for levels strictly between $0$ and $1$).

The following hold.

1. Assigning to $C$ the function with value $A_C(m)$ at $m$ is a one-to-one correspondence between functions from $\mathcal{X}$ to the set of subsets of $M$ and functions from $M$ to the set of subsets of $\mathcal{X}$. The inverse assigns to $A$ the function $C(x) = \{m \in M : x \in A(m)\}$.
2. Suppose $A_C(m)$ is an event for every $m \in u(\Theta)$, and let $\tau_m = 1 - \chi_{A_C(m)}$ be the test with acceptance region $A_C(m)$. (i) $C$ is a confidence set for $u(\theta)$ with level $1 - \alpha$ if and only if, for every $m \in u(\Theta)$, $\tau_m$ is a test of level $\alpha$ for $\Theta_0(m)$. (ii) $C$ is an exact confidence set with level $1 - \alpha$ if and only if $\mathbb{E}_\theta(\tau_m) = \alpha$ for all $m \in u(\Theta)$ and all $\theta \in \Theta_0(m)$.
3. If a nonrandomized test $\tau_m$ of level $\alpha$ for $\Theta_0(m)$ is given for each $m \in u(\Theta)$, then $C(x) = \{m \in u(\Theta) : \tau_m(x) = 0\}$ is a confidence set for $u(\theta)$ with level $1 - \alpha$. It is exact if $\mathbb{E}_\theta(\tau_m) = \alpha$ for all $m \in u(\Theta)$ and $\theta \in \Theta_0(m)$.
4. Let $\tau_m$ and $C$ be as in (3) and let $m \in u(\Theta)$. (i) $P_\theta(m \in C) = 1 - \mathbb{E}_\theta(\tau_m)$ for all $\theta \in \Theta$. (ii) Let $\Theta_1(m)$ be a nonempty subset of $\Theta$ disjoint from $\Theta_0(m)$, and suppose $\tau_m$ is uniformly most powerful at level $\alpha$ for $H_0 : \theta \in \Theta_0(m)$ against $H_1 : \theta \in \Theta_1(m)$. Then $P_\theta(m \in C) \le P_\theta(m \in C')$ for every confidence set $C'$ for $u(\theta)$ with level $1 - \alpha$ and every $\theta \in \Theta_1(m)$.
:::

## 직관

가로축에 관측값 $x$, 세로축에 값 $m$을 놓고, "$m$이 맞다고 할 때 $x$는 이상하지 않다"고 보는 점 $(x, m)$을 모두 칠했다고 합시다. 칠한 그림을 높이 $m$에서 가로로 자르면 채택역이 나옵니다. 같은 그림을 $x$에서 세로로 자르면 $x$를 본 사람이 버리지 않는 값의 집합이 나옵니다. 검정의 모임과 신뢰집합은 한 그림을 두 방향으로 자른 것입니다. (1)은 이 말을 식으로 쓴 것입니다.

가로로 자른 조각마다 확률이 $1 - \alpha$ 이상이라는 것이 유의수준 $\alpha$의 조건입니다. 참인 모수가 $\theta$이면 높이 $u(\theta)$의 조각만 보면 되므로, 그 조각의 확률이 곧 신뢰집합이 참값을 포함할 확률입니다.

좋은 신뢰집합은 참값을 잘 포함하면서 거짓 값은 잘 버려야 합니다. 거짓 값 $m$을 버리는 것은 $m$에 대한 검정이 기각하는 것이므로, 검정력이 큰 검정을 뒤집으면 거짓 값을 덜 포함하는 신뢰집합이 됩니다.

## 증명

:::idea
모든 것은 "$m \in C(x)$"와 "$x \in A_C(m)$"이 같은 말이라는 데에서 나옵니다. 그 확률을 $\theta$에서 셈하고 $m = u(\theta)$로 두면 신뢰집합의 조건이, $m$을 고정하고 $u(\theta) = m$인 $\theta$를 모두 보면 검정의 조건이 됩니다.
:::

:::hint[힌트 1]
"모든 $\theta \in \Theta$에서"를 "모든 $m \in u(\Theta)$와 $u(\theta) = m$인 모든 $\theta$에서"로 바꾸어 읽어 보세요.
:::

:::hint[힌트 2]
(4)의 (ii)에서는 $C'$을 (2)로 검정으로 바꾼 뒤, 그 검정을 $\tau_m$과 견주세요.
:::

:::proof
**1의 증명.** $C$에서 $A = A_C$를 만들고 $A$에서 다시 $\{m \in M : x \in A(m)\}$을 만들면, $x \in A_C(m)$이 $m \in C(x)$와 같은 말이므로 $C(x)$로 돌아온다. $A$에서 $C(x) = \{m \in M : x \in A(m)\}$을 만들고 $A_C(m)$을 만들면 $\{x : m \in C(x)\} = A(m)$으로 돌아온다. 두 대응은 서로 역이다.

**2의 증명.** $A_C(m)$이 사건이므로 [[statistical-test|가설과 검정]]의 (2)와 (1)의 (iii)에 의해 $\tau_m$은 임의화하지 않은 검정이고, 모든 $\theta \in \Theta$에서
$$
\mathbb{E}_\theta(\tau_m) = 1 - P_\theta(A_C(m))
$$
이다. 모든 $\theta \in \Theta$는 정확히 하나의 $m \in u(\Theta)$, 곧 $m = u(\theta)$에 대하여 $\Theta_0(m)$의 원소이고, $\theta \in \Theta_0(m)$이면 $A_C(m) = A_C(u(\theta))$이다. 따라서 모든 $\theta \in \Theta$에서 $P_\theta(A_C(u(\theta))) \ge 1 - \alpha$라는 것은, 모든 $m \in u(\Theta)$와 모든 $\theta \in \Theta_0(m)$에서 $\mathbb{E}_\theta(\tau_m) \le \alpha$라는 것과 같다. 뒤의 것은 모든 $m \in u(\Theta)$에서 $\tau_m$의 $\Theta_0(m)$에 대한 크기가 $\alpha$ 이하라는 말이다. 부등호를 등호로 바꾸면 (ii)이다.

**3의 증명.** $m \in u(\Theta)$이면 $A_C(m) = \{x : \tau_m(x) = 0\}$이다. 이것은 $\tau_m$의 기각역의 여집합이고, 기각역은 가설과 검정의 (2)에 의해 사건이므로 $A_C(m)$도 사건이다. $\tau_m$의 값은 $0$과 $1$뿐이므로 $\tau_m = 1 - \chi_{A_C(m)}$이다. (2)를 쓰면 된다.

**4의 증명.** (i): (3)의 증명에서 $\tau_m = 1 - \chi_{A_C(m)}$이므로 (2)의 증명의 식에 의해 $P_\theta(m \in C) = P_\theta(A_C(m)) = 1 - \mathbb{E}_\theta(\tau_m)$이다.

(ii): $C'$이 신뢰수준 $1 - \alpha$인 신뢰집합이면 $m \in u(\Theta)$에서 $A_{C'}(m)$은 사건이고, (2)의 (i)에 의해 $\tau_m' = 1 - \chi_{A_{C'}(m)}$은 $\Theta_0(m)$에 대한 유의수준 $\alpha$인 검정이다. $\theta \in \Theta_1(m)$이면 $\tau_m$이 균일최강력이므로 $\mathbb{E}_\theta(\tau_m') \le \mathbb{E}_\theta(\tau_m)$이고
$$
\begin{aligned}
P_\theta(m \in C) &= 1 - \mathbb{E}_\theta(\tau_m) \\
&\le 1 - \mathbb{E}_\theta(\tau_m') \\
&= P_\theta(m \in C')
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[분산을 아는 정규표본의 평균]
$\sigma > 0$을 정해 두고 $\Theta = \mathbb{R}$, $u(\mu) = \mu$이며 $N(\mu, \sigma^2)$에서 뽑은 크기 $n$인 [[independence-and-samples-with-densities|표본]]을 봅시다. $0 < \alpha < 1$이고 $w = z_{\alpha/2}\,\sigma/\sqrt{n}$이라 하면, 실수 $m$마다 $|\overline{X}_n - m| > w$일 때 기각하는 검정은 $\mu = m$에서의 기각 확률이 $\alpha$입니다. $\overline{X}_n$이 [[normal-distribution|정규분포]] $N(m, \sigma^2/n)$을 따르고, $z_{\alpha/2}$가 [[upper-normal-quantile|상위 α/2 분위수]]이기 때문입니다. 기각되지 않는 $m$을 모으면
$$
\begin{aligned}
&C(x) = \{m \in \mathbb{R} : \\
&\qquad |\overline{X}_n(x) - m| \le w\}
\end{aligned}
$$
이고, 이것은 양 끝이 $\overline{X}_n(x) \pm w$인 닫힌구간입니다. (3)에 의해 신뢰수준 $1 - \alpha$인 정확한 신뢰집합입니다. 검정에서는 $m$을 고정하고 $\overline{X}_n$이 움직이고, 구간에서는 $\overline{X}_n$을 고정하고 $m$이 움직입니다. 부등식은 하나입니다.
:::

:::example[동전 두 번으로 만든 신뢰하한]
동전을 두 번 던져 앞면의 횟수 $x$를 봅시다. $x$는 시행 횟수가 $2$인 [[binomial-distribution|이항분포]]를 따릅니다. $\Theta = [0, 1]$, $u(\theta) = \theta$, $\alpha = 9/25$라 합시다. $m \in [0, 1]$마다 $x$가 클 때 기각하는 검정을 하나씩 정합니다. $P_m(x \ge 1) = 1 - (1 - m)^2$은 $m \le 1/5$일 때 $9/25$ 이하이고, $P_m(x = 2) = m^2$은 $m \le 3/5$일 때 $9/25$ 이하입니다. 그래서 기각역을 $m \le 1/5$이면 $\{1, 2\}$, $1/5 < m \le 3/5$이면 $\{2\}$, $m > 3/5$이면 $\emptyset$으로 둡니다. 기각되지 않는 $m$을 모으면
$$
\begin{aligned}
C(0) &= [0, 1], \\
C(1) &= (1/5, 1], \\
C(2) &= (3/5, 1]
\end{aligned}
$$
입니다. (3)에 의해 신뢰수준 $16/25$인 신뢰집합입니다. 앞면이 두 번 나오면 앞면 확률이 $3/5$보다 크다고 말하는 것입니다.

포함확률은 $\theta \le 1/5$이면 $(1 - \theta)^2$, $1/5 < \theta \le 3/5$이면 $1 - \theta^2$, $\theta > 3/5$이면 $1$입니다. 가장 작은 값 $16/25$는 $\theta = 1/5$과 $\theta = 3/5$에서 나오고, 다른 곳에서는 더 큽니다. 그러니 정확하지는 않습니다.
:::

:::counterexample[임의화한 검정은 기각되지 않은 값의 집합으로 옮겨지지 않는다]
동전 두 번의 모형에서 $m$마다 모든 점에서 값이 $1/2$인 검정 $\tau_m$을 두면, 모두 유의수준 $1/2$이고 $\mathbb{E}_\theta(\tau_m) = 1/2$입니다. 그러나 $\tau_m(x) = 0$인 점이 하나도 없으므로 $\{m : \tau_m(x) = 0\}$은 언제나 공집합이고 포함확률은 $0$입니다. (3)에서 임의화하지 않은 검정을 가정한 까닭입니다. 이산형에서 크기를 정확히 맞추려고 경계에 임의화를 쓰면 그 검정은 신뢰집합으로 바로 바뀌지 않습니다.
:::

:::counterexample[신뢰수준은 관측한 뒤 그 집합에 참값이 들 확률이 아니다]
$\Theta = \mathbb{Z}$, $M = \mathbb{R}$, $u(\theta) = \theta$이고, 한 번의 관측이 $\theta - 1$과 $\theta + 1$에서 확률이 $1/2$씩이라 합시다. 크기 $2$인 표본 $x$에서 $x(1) \ne x(2)$이면 $C(x) = \bigl\{\frac{x(1) + x(2)}{2}\bigr\}$, $x(1) = x(2)$이면 $C(x) = \{x(1) - 1\}$로 정합시다.

$\theta$가 무엇이든 두 값이 다를 확률은 $1/2$이고 그때 $C(x) = \{\theta\}$입니다. 두 값이 모두 $\theta + 1$일 확률은 $1/4$이고 그때도 $C(x) = \{\theta\}$입니다. 두 값이 모두 $\theta - 1$이면 $C(x) = \{\theta - 2\}$입니다. 따라서 $C$는 신뢰수준 $3/4$인 정확한 신뢰집합입니다. 그런데 $x = (4, 6)$을 보았다면 $\theta$는 $5$일 수밖에 없고, $C(x) = \{5\}$가 틀릴 수는 없습니다. $3/4$은 규칙 $C$가 맞을 확률이고, 손에 든 집합 하나에 매기는 확률이 아닙니다.
:::

## 확인 질문

:::check[모든 x 에서 C(x) = M 으로 두면 신뢰집합인가요? 대응하는 검정은 무엇인가요?]
네. $A_C(m)$이 언제나 $\mathcal{X}$이므로 모든 $\theta$에서 포함확률이 $1$이고, 어떤 $\alpha$에서도 신뢰수준 $1 - \alpha$인 신뢰집합입니다. 대응하는 검정은 결코 기각하지 않는 검정입니다. 참값을 놓치지 않지만 거짓 값도 하나도 버리지 못합니다.
:::

:::check[C(x) 가 공집합일 수 있나요?]
네. $x$를 관측했을 때 모든 $m$이 기각되면 $C(x) = \emptyset$입니다. 이 항목의 정의는 이것을 막지 않습니다. 다만 $\alpha$가 작으면 그런 일은 드뭅니다. $C(x) = \emptyset$이면 $x$는 어느 $A_C(m)$에도 들지 않으므로, 그런 $x$로 이루어진 사건의 확률은 모든 $\theta$에서 $\alpha$ 이하입니다.
:::

:::check[동전 두 번의 예에서 신뢰하한은 거짓 값을 포함할 확률이 가장 작은가요?]
이 항목의 정리로는 말할 수 없습니다. (4)의 (ii)를 쓰려면 $m$마다의 검정이 균일최강력이어야 하는데, $m = 1/2$에서 기각역 $\{2\}$의 크기는 $1/4$로 $9/25$보다 작습니다. [[karlin-rubin-theorem|카를린–루빈 정리]]가 말하는 유의수준 $9/25$인 균일최강력검정은 $x = 1$에서 임의화해야 합니다.
:::
