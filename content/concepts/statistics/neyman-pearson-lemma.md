---
title: 네이만–피어슨 보조정리
title_en: Neyman–Pearson Lemma
aliases: [네이만 피어슨 보조정리, 네이만-피어슨 정리, 우도비, 네이만–피어슨 꼴, 최강력검정의 존재, Neyman-Pearson lemma, likelihood ratio, Neyman-Pearson form]
kind: lemma
field: statistics
msc: ["62F03"]
level: undergrad
summary: 두 확률 분포 가운데 하나를 고르는 문제에서, 두 확률의 비가 어떤 수보다 큰 곳에서 기각하고 작은 곳에서 기각하지 않는 검정은 크기가 같거나 더 작은 모든 검정보다 검정력이 작지 않다. 이산형에서는 경계에서 임의화하면 양수인 모든 유의수준에서 그런 검정이 있고, 최강력검정은 경계 밖에서 모두 이 꼴이다.
requires: [statistical-test, statistical-model, properties-of-probability, indicator-function, extended-nonnegative-reals, infimum-exists, integral-on-an-open-set, riemann-integral-on-a-box, decreasing-limits-of-integrals, distance-to-a-set, probability-density-on-an-open-set, sufficient-statistic, factorization-theorem, gamma-and-beta-densities, binomial-distribution, poisson-distribution]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "13.2절 The Neyman–Pearson Lemma, Theorem 13.7, Corollary 13.8, 13.9 (p.107)"
    checked: original
    note: "Theorem 13.7 의 (1), (2), (3)이 이 항목의 (2), (3), (4)에 대응하고, Corollary 13.8 과 13.9 가 (5)와 (6)에 대응한다. 출처의 (2)는 유의수준이 0 과 1 사이일 때이고, 이 항목은 0 과 1 도 다룬다. 이 항목의 연속형은 사건을 지시함수가 상자마다 적분가능한 집합으로 좁혔으므로 우도비를 견주는 집합들이 사건이라는 가정을 (3)의 (ii)에 두었다. 출처의 (3)에 있는 'a.e.'는 상자마다 영집합이라는 말로 바꾸었다."
  - ref: guney-theory-of-statistics
    loc: "13.4절 Example 13.19 (p.109–110), 13.8절 Exercise 13.1, 13.2 (p.114, 풀이 p.229)"
    checked: original
    note: "Example 13.19 는 포아송 표본에서, Exercise 13.2 는 스무 번의 베르누이 시행에서 경계의 값에 임의화를 써서 크기를 맞춘다. 예 '동전 열 번으로 두 확률 가운데 하나 고르기'가 이와 같은 발상이다. Exercise 13.1 은 두 균등분포에서 최강력검정이 하나가 아님을 묻고, 반례 '경계에서는 최강력검정이 하나로 정해지지 않을 수 있다'가 이와 같은 발상이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "9강 1절, Lemma 1 과 그 증명 (p.1–2), Remark 1 (p.2)"
    checked: original
    note: "Lemma 1 의 증명은 (τ − τ′)(p₁ − k p₀) 가 0 이상이라는 것에서 출발한다. Remark 1 은 최강력검정이 경계 밖에서 같다는 것과, 크기가 유의수준보다 작을 수 있는 예외를 적는다. 분모가 0 인 점에서 우도비를 ∞ 로 두는 약속도 p.2 에 있다."
  - ref: guney-theory-of-statistics
    loc: "13.5.2절 (p.111–112)"
    checked: original
    note: "Example 13.19 의 임의화한 포아송 검정의 크기와 검정력을 수로 셈하고 모의실험으로 확인한다."
  - ref: kolesar-eco517-lecture-notes
    loc: "9강 1절, Example 1 (p.2), Example 2, 3 (p.3)"
    checked: original
    note: "Example 1 은 정규평균의 두 단순가설에서, Example 2 는 구간 (0, 1) 위의 두 밀도에서 최강력검정을 구한다. Example 3 은 베르누이 표본에서 성공의 수가 클 때 기각하고 크기를 맞추려고 임의화한다. 예 '동전 열 번으로 두 확률 가운데 하나 고르기'가 같은 상황이다. 확인 질문 '유의수준 α 인 최강력검정의 크기가 α 보다 작을 수 있나요?'는 Remark 1 의 문턱이 0 인 예외와 같은 경우를 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
검정, 기각역, 크기, 유의수준, 최강력검정은 [[statistical-test|가설과 검정]]의 것이고, 통계모형, 이산형, 연속형, 통계량, 모형의 합 $\int_{\mathcal{X}} f$는 [[statistical-model|통계모형과 통계량]]의 것이다. $[0, \infty]$와 그 순서는 [[extended-nonnegative-reals]]의 것이고, 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이며, 이산형의 충분통계량은 [[sufficient-statistic|충분통계량]]의 것이다. 연속형에서 사건은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이고, "상자마다 영집합"은 [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 것이다.

모수 집합이 $\{0, 1\}$이고 표본공간이 $\mathcal{X}$인 통계모형을 생각한다. $j \in \{0, 1\}$에서 그 함수를 $p_j$, 확률을 $P_j$, 기댓값을 $\mathbb{E}_j$로 쓴다. $p_0 = p_1$이어도 된다. 이 항목의 가설은 언제나 $H_0 : j = 0$ 대 $H_1 : j = 1$이고, 크기와 유의수준은 $\{0\}$에 대한 것이다. 따라서 검정 $\tau$의 크기는 $\mathbb{E}_0(\tau)$, 검정력은 $\mathbb{E}_1(\tau)$이다. 다른 통계모형 $(p_\theta)$의 두 모수 $\theta_0 \ne \theta_1$에서 $H_0 : \theta \in \{\theta_0\}$ 대 $H_1 : \theta \in \{\theta_1\}$을 다룰 때는 $p_0 = p_{\theta_0}$, $p_1 = p_{\theta_1}$로 두고 읽는다. 검정이라는 말은 표본공간만으로 정해지므로 두 문제의 최강력검정은 같다.

**우도비.** $p_0(x)$와 $p_1(x)$ 가운데 적어도 하나가 양수인 점 $x$에서
$$
\operatorname{LR}(x) =
\begin{cases}
p_1(x)/p_0(x) & (p_0(x) > 0) \\
\infty & (p_0(x) = 0)
\end{cases}
$$
를 $p_0$에 대한 $p_1$의 **우도비**(likelihood ratio)라 한다. 값은 $[0, \infty]$의 원소이다. 두 값이 모두 $0$인 점에서는 정하지 않는다.

**네이만–피어슨 꼴.** $k \ge 0$을 실수라 하자. 검정 $\tau$가 $p_1(x) > k\,p_0(x)$인 모든 점에서 $\tau(x) = 1$이고 $p_1(x) < k\,p_0(x)$인 모든 점에서 $\tau(x) = 0$일 때, $\tau$를 **문턱이 $k$인 네이만–피어슨 꼴**이라 한다. $p_1(x) = k\,p_0(x)$인 점에서는 값을 묻지 않는다. 검정 $\tau$가 $p_0(x) = 0 < p_1(x)$인 모든 점에서 $\tau(x) = 1$이고 $p_0(x) > 0$인 모든 점에서 $\tau(x) = 0$일 때, $\tau$를 **문턱이 $\infty$인 네이만–피어슨 꼴**이라 한다. 어느 경우에나 우도비가 정해진 점에서는 우도비가 문턱보다 크면 $1$, 작으면 $0$이라는 조건이다.

다음이 성립한다. $k$는 $0$ 이상인 실수이다.

1. (기본 부등식) $\tau$가 문턱이 $k$인 네이만–피어슨 꼴이면 모든 검정 $\tau'$에서
   $$
   \begin{aligned}
   &\mathbb{E}_1(\tau') - \mathbb{E}_1(\tau) \\
   &\quad \le k\bigl(\mathbb{E}_0(\tau') - \mathbb{E}_0(\tau)\bigr)
   \end{aligned}
   $$
   이다.
2. (충분조건)
   - (i) $\tau$가 문턱이 $k$인 네이만–피어슨 꼴이면, $\tau$는 유의수준 $\mathbb{E}_0(\tau)$인 최강력검정이다.
   - (ii) $\tau$가 문턱이 $0$인 네이만–피어슨 꼴이면 $\mathbb{E}_1(\tau) = 1$이고, $\mathbb{E}_0(\tau) \le \alpha \le 1$인 모든 $\alpha$에서 $\tau$는 유의수준 $\alpha$인 최강력검정이다.
   - (iii) $\tau$가 문턱이 $\infty$인 네이만–피어슨 꼴이면 $\mathbb{E}_0(\tau) = 0$이고, $\tau$는 유의수준 $0$인 최강력검정이다.
3. (존재)
   - (i) 이산형이고 $0 < \alpha \le 1$이면, 실수 $k \ge 0$과 $0 \le \gamma \le 1$인 $\gamma$가 있어 $p_1(x) > k\,p_0(x)$이면 $1$, $p_1(x) = k\,p_0(x)$이면 $\gamma$, $p_1(x) < k\,p_0(x)$이면 $0$을 값으로 하는 검정 $\tau$가 $\mathbb{E}_0(\tau) = \alpha$를 만족한다. 이 $\tau$는 유의수준 $\alpha$인 최강력검정이다.
   - (ii) 연속형이고, 모든 실수 $k \ge 0$에서 $\{p_1 > k\,p_0\}$와 $\{p_1 = k\,p_0\}$가 사건이면, (i)과 같은 결론이 성립한다.
   - (iii) 연속형이고 $p_0$과 $p_1$이 연속이며 모든 실수 $k \ge 0$에서 $\{p_1 = k\,p_0\}$가 상자마다 영집합이면, (ii)의 가정이 성립하고 $\gamma = 0$으로 둘 수 있다. 곧 $0 < \alpha \le 1$이면 기각역이 $\{p_1 > k\,p_0\}$이고 크기가 $\alpha$인 검정이 유의수준 $\alpha$인 최강력검정이 되는 $k \ge 0$이 있다.
   - (iv) 이산형이거나, 연속형이고 $\{p_0 = 0\}$이 사건이면, 기각역이 $\{p_0 = 0\}$인 검정이 유의수준 $0$인 최강력검정이다.
4. (필요조건) $\tau$가 문턱이 $k$인 네이만–피어슨 꼴이고 $\alpha = \mathbb{E}_0(\tau)$이며, $\tau'$이 유의수준 $\alpha$인 최강력검정이라 하자.
   - (i) 이산형이면 $p_1(x) \ne k\,p_0(x)$인 모든 점 $x$에서 $\tau'(x) = \tau(x)$이다.
   - (ii) 연속형이면 $p_1(x) \ne k\,p_0(x)$이고 $\tau'(x) \ne \tau(x)$인 점 $x$ 전체의 집합은 상자마다 영집합이다. 또 $p_0$, $p_1$, $\tau'$이 모두 연속이고 $p_1(x) \ne k\,p_0(x)$인 모든 점 $x$에서 $\tau'(x) = \tau(x)$이다.
   - (iii) $k > 0$이면 $\mathbb{E}_0(\tau') = \alpha$이다.
5. (검정력은 크기 이상이다) $\tau$가 유의수준 $\alpha$인 최강력검정이면 $\alpha \le \mathbb{E}_1(\tau)$이고, 이에 더해 $0 < \alpha < 1$이고 $P_0 \ne P_1$이면 $\alpha < \mathbb{E}_1(\tau)$이다. 따라서 $\tau$가 문턱이 $k$인 네이만–피어슨 꼴이면 $\mathbb{E}_0(\tau) \le \mathbb{E}_1(\tau)$이고, 이에 더해 $0 < \mathbb{E}_0(\tau) < 1$이고 $P_0 \ne P_1$이면 $\mathbb{E}_0(\tau) < \mathbb{E}_1(\tau)$이다.
6. (통계량으로 쓰기) $T : \mathcal{X} \to S$가 통계량이고, 함수 $g_0, g_1 : S \to [0, \infty)$와 $h : \mathcal{X} \to [0, \infty)$가 있어 모든 $x$와 $j \in \{0, 1\}$에서 $p_j(x) = g_j(T(x))\,h(x)$라 하자. $0 \le \gamma \le 1$이고 $\eta : S \to \mathbb{R}$를 $g_1(t) > k\,g_0(t)$이면 $1$, $g_1(t) = k\,g_0(t)$이면 $\gamma$, $g_1(t) < k\,g_0(t)$이면 $0$으로 정하자. $x$에서의 값이 $\eta(T(x))$인 함수는, 이산형이거나 연속형에서 상자마다 적분가능하면, 문턱이 $k$인 네이만–피어슨 꼴의 검정이다. 이산형에서 $T$가 충분통계량이면 이런 $g_0$, $g_1$, $h$가 있다.
:::

:::english
Tests, rejection regions, size, significance level and most powerful tests are those of the entry on hypotheses and tests; statistical models of the discrete and the continuous type and the model sum $\int_{\mathcal{X}} f$ are those of the entry on statistical models. Events in the continuous type, and sets that are null in every box, are those of the corresponding entries.

Consider a statistical model with parameter space $\{0, 1\}$ and sample space $\mathcal{X}$, with functions $p_j$, probabilities $P_j$ and expectations $\mathbb{E}_j$ for $j \in \{0, 1\}$; $p_0 = p_1$ is allowed. The hypotheses are always $H_0 : j = 0$ against $H_1 : j = 1$, so a test $\tau$ has size $\mathbb{E}_0(\tau)$ and power $\mathbb{E}_1(\tau)$. For two parameters $\theta_0 \ne \theta_1$ of another model $(p_\theta)$, read the entry with $p_0 = p_{\theta_0}$ and $p_1 = p_{\theta_1}$; the most powerful tests of the two problems are the same.

**Likelihood ratio.** At a point $x$ where at least one of $p_0(x)$, $p_1(x)$ is positive, the **likelihood ratio** $\operatorname{LR}(x) \in [0, \infty]$ of $p_1$ to $p_0$ is $p_1(x)/p_0(x)$ if $p_0(x) > 0$ and $\infty$ if $p_0(x) = 0$. It is not defined where both are $0$.

**Neyman–Pearson form.** Let $k \ge 0$ be real. A test $\tau$ is of **Neyman–Pearson form with threshold $k$** if $\tau(x) = 1$ whenever $p_1(x) > k\,p_0(x)$ and $\tau(x) = 0$ whenever $p_1(x) < k\,p_0(x)$; nothing is required where equality holds. It is of **Neyman–Pearson form with threshold $\infty$** if $\tau(x) = 1$ whenever $p_0(x) = 0 < p_1(x)$ and $\tau(x) = 0$ whenever $p_0(x) > 0$.

The following hold, where $k \ge 0$ is real.

1. If $\tau$ is of Neyman–Pearson form with threshold $k$, then $\mathbb{E}_1(\tau') - \mathbb{E}_1(\tau) \le k(\mathbb{E}_0(\tau') - \mathbb{E}_0(\tau))$ for every test $\tau'$.
2. (Sufficiency) (i) A test $\tau$ of Neyman–Pearson form with threshold $k$ is most powerful at level $\mathbb{E}_0(\tau)$. (ii) If the threshold is $0$, then $\mathbb{E}_1(\tau) = 1$ and $\tau$ is most powerful at every level $\alpha$ with $\mathbb{E}_0(\tau) \le \alpha \le 1$. (iii) If the threshold is $\infty$, then $\mathbb{E}_0(\tau) = 0$ and $\tau$ is most powerful at level $0$.
3. (Existence) (i) In the discrete type, if $0 < \alpha \le 1$, there are a real $k \ge 0$ and $\gamma \in [0, 1]$ such that the test $\tau$ with value $1$ where $p_1 > k\,p_0$, $\gamma$ where $p_1 = k\,p_0$, and $0$ where $p_1 < k\,p_0$ satisfies $\mathbb{E}_0(\tau) = \alpha$; it is most powerful at level $\alpha$. (ii) The same holds in the continuous type if $\{p_1 > k\,p_0\}$ and $\{p_1 = k\,p_0\}$ are events for every real $k \ge 0$. (iii) In the continuous type, if $p_0$ and $p_1$ are continuous and $\{p_1 = k\,p_0\}$ is null in every box for every real $k \ge 0$, then the assumption of (ii) holds and one can take $\gamma = 0$: for $0 < \alpha \le 1$ there is $k \ge 0$ such that the test with rejection region $\{p_1 > k\,p_0\}$ has size $\alpha$ and is most powerful at level $\alpha$. (iv) In the discrete type, or in the continuous type when $\{p_0 = 0\}$ is an event, the test with rejection region $\{p_0 = 0\}$ is most powerful at level $0$.
4. (Necessity) Let $\tau$ be of Neyman–Pearson form with threshold $k$, let $\alpha = \mathbb{E}_0(\tau)$, and let $\tau'$ be most powerful at level $\alpha$. (i) In the discrete type, $\tau'(x) = \tau(x)$ at every $x$ with $p_1(x) \ne k\,p_0(x)$. (ii) In the continuous type, the set of $x$ with $p_1(x) \ne k\,p_0(x)$ and $\tau'(x) \ne \tau(x)$ is null in every box, and $\tau'(x) = \tau(x)$ at every $x$ with $p_1(x) \ne k\,p_0(x)$ at which $p_0$, $p_1$, $\tau'$ are all continuous. (iii) If $k > 0$, then $\mathbb{E}_0(\tau') = \alpha$.
5. If $\tau$ is most powerful at level $\alpha$, then $\alpha \le \mathbb{E}_1(\tau)$, with strict inequality if $0 < \alpha < 1$ and $P_0 \ne P_1$. Hence a test $\tau$ of Neyman–Pearson form with threshold $k$ satisfies $\mathbb{E}_0(\tau) \le \mathbb{E}_1(\tau)$, with strict inequality if $0 < \mathbb{E}_0(\tau) < 1$ and $P_0 \ne P_1$.
6. Let $T : \mathcal{X} \to S$ be a statistic, and let $g_0, g_1 : S \to [0, \infty)$ and $h : \mathcal{X} \to [0, \infty)$ satisfy $p_j(x) = g_j(T(x))\,h(x)$ for all $x$ and $j \in \{0, 1\}$. For $0 \le \gamma \le 1$, let $\eta : S \to \mathbb{R}$ be $1$ where $g_1 > k\,g_0$, $\gamma$ where $g_1 = k\,g_0$, and $0$ where $g_1 < k\,g_0$. Then the function with value $\eta(T(x))$ at $x$ is a test of Neyman–Pearson form with threshold $k$, provided, in the continuous type, that it is integrable on every box. In the discrete type such $g_0$, $g_1$, $h$ exist if $T$ is sufficient.
:::

## 직관

가방에 담을 물건을 고른다고 합시다. 표본공간의 점 $x$마다 무게 $p_0(x)$와 값어치 $p_1(x)$가 적혀 있고, 무게의 합은 $\alpha$를 넘을 수 없습니다. 값어치의 합을 가장 크게 하려면 무게에 견준 값어치 $p_1(x)/p_0(x)$가 큰 것부터 담으면 됩니다. 담은 물건들이 기각역이고, 무게의 합이 크기, 값어치의 합이 검정력입니다. 마지막 물건이 다 들어가지 않으면 잘라서 일부만 담는데, 이것이 경계에서의 임의화입니다.

무게가 $0$이고 값어치가 있는 물건은 공짜이므로 맨 먼저 담습니다. 우도비를 그런 점에서 $\infty$로 둔 것은 이 순서와 맞습니다.

(1)의 부등식은 $k$를 무게 하나의 가격으로 보면 읽기 쉽습니다. 점 $x$를 담아서 얻는 이익은 $p_1(x) - k\,p_0(x)$이고, 네이만–피어슨 꼴의 검정은 이익이 양수인 점을 모두 담고 음수인 점은 하나도 담지 않습니다. 그러니 이익의 합에서 이 검정을 이길 수 없습니다. 이익이 $0$인 점은 담아도 되고 담지 않아도 되므로, 최강력검정이 여럿 있다면 서로 다른 곳은 이런 점들입니다. 연속형에서는 적분에 드러나지 않는 상자마다 영집합만큼 더 다를 수 있습니다.

## 증명

:::idea
점마다 $(\tau - \tau')(p_1 - k\,p_0) \ge 0$임을 보고 더하면 (1)입니다. (2)는 (1)에 크기의 조건을 넣은 것입니다. 존재는 $P_0(p_1 > k\,p_0)$이 $k$가 커질 때 어떻게 줄어드는지를 보고, 그 값이 처음으로 $\alpha$ 이하가 되는 $k$를 고르면 됩니다. (4)는 (1)에서 등호가 성립하는 경우를 읽은 것이고, (5)는 상수인 검정과 그것을 조금 고친 검정을 견준 것입니다.
:::

:::hint[힌트 1]
$p_1(x) > k\,p_0(x)$인 점에서는 $\tau(x) = 1$이므로 $\tau(x) - \tau'(x)$의 부호를 알 수 있습니다. 나머지 두 경우도 보세요.
:::

:::hint[힌트 2]
(3)에서 $a(k) = P_0(p_1 > k\,p_0)$으로 두고 $a(k) \le \alpha$인 $k$의 하한 $k_*$를 생각하세요. $a(k_*) \le \alpha$이고 $\alpha \le P_0(p_1 \ge k_*\,p_0)$임을 보이면 $\gamma$를 고를 수 있습니다.
:::

:::hint[힌트 3]
(5)의 순부등식에서는 $P_0(A) < P_1(A)$인 사건 $A$를 하나 잡고, 상수 $\alpha$에 $\chi_A - P_0(A)$의 작은 양수배를 더해 보세요.
:::

:::proof
검정 $\tau$에서 $\mathbb{E}_j(\tau) = \int_{\mathcal{X}} \tau\,p_j$이고([[statistical-model|통계모형과 통계량]]의 (3)) 이 값은 $0$ 이상 $1$ 이하이다([[statistical-test|가설과 검정]]의 (1)의 (i)). 연속형에서 나오는 곱과 합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (iv)에 의해 모두 상자마다 적분가능하다.

**1의 증명.** 모든 점 $x$에서
$$
\bigl(\tau(x) - \tau'(x)\bigr)\bigl(p_1(x) - k\,p_0(x)\bigr) \ge 0
$$
이다. $p_1(x) > k\,p_0(x)$이면 $\tau(x) = 1 \ge \tau'(x)$이고, $p_1(x) < k\,p_0(x)$이면 $\tau(x) = 0 \le \tau'(x)$이며, 같으면 둘째 인수가 $0$이기 때문이다. 음수가 없는 꼴로 옮겨 적으면 모든 점에서
$$
\tau' p_1 + k\,\tau p_0 \le \tau p_1 + k\,\tau' p_0
$$
이다. 통계모형과 통계량의 (2)의 (i)에 의해 $\mathbb{E}_1(\tau') + k\,\mathbb{E}_0(\tau) \le \mathbb{E}_1(\tau) + k\,\mathbb{E}_0(\tau')$이고, 네 수가 모두 실수이므로 옮겨 적으면 (1)이다.

**2의 증명.** (i): $\tau'$이 유의수준 $\mathbb{E}_0(\tau)$인 검정이면 $\mathbb{E}_0(\tau') \le \mathbb{E}_0(\tau)$이므로 (1)의 오른쪽은 $0$ 이하이고 $\mathbb{E}_1(\tau') \le \mathbb{E}_1(\tau)$이다.

(ii): $p_1(x) > 0$이면 $\tau(x) = 1$이므로 모든 점에서 $\tau p_1 = p_1$이고 $\mathbb{E}_1(\tau) = \int_{\mathcal{X}} p_1 = 1$이다. $\mathbb{E}_0(\tau) \le \alpha$이면 $\tau$는 유의수준 $\alpha$인 검정이고, 검정력이 $1$보다 큰 검정은 없다.

(iii): $p_0(x) > 0$이면 $\tau(x) = 0$이므로 모든 점에서 $\tau p_0 = 0$이고 $\mathbb{E}_0(\tau) = 0$이다. $\tau'$이 유의수준 $0$인 검정이라 하고 $N = \{\tau' p_0 \ne 0\}$으로 두자. $\int_{\mathcal{X}} \tau' p_0 = 0$이다. $x \notin N$이면 $\tau'(x)\,p_1(x) \le \tau(x)\,p_1(x)$이다. $p_1(x) = 0$이면 분명하고, $p_1(x) > 0 = p_0(x)$이면 $\tau(x) = 1$이며, $p_1(x) > 0$이고 $p_0(x) > 0$이면 $x \notin N$에서 $\tau'(x) = 0$이기 때문이다. 이산형에서는 통계모형과 통계량의 (2)의 (iv)에 의해 $N = \emptyset$이므로 $\mathbb{E}_1(\tau') \le \mathbb{E}_1(\tau)$이다. 연속형에서는 $\tau' p_0 \ge 0$이고 그 $\mathcal{X}$ 위의 적분이 $0$이므로 $\mathcal{X}$에 포함되는 모든 비퇴화 닫힌 상자 $R$에서 $\int_R \tau' p_0 \le 0$이고, 열린집합 위의 적분의 (7)의 (ii)에 의해 $N$은 상자마다 영집합이다. 같은 항목의 (6)의 (iv)에 의해 $\int_{\mathcal{X}} \tau' p_1 \le \int_{\mathcal{X}} \tau p_1$이다.

**3의 증명.** (i)과 (ii)를 함께 보인다. 이산형에서는 모든 부분집합이 사건이므로 두 경우 모두 모든 실수 $k \ge 0$에서 $\{p_1 > k\,p_0\}$와 $\{p_1 = k\,p_0\}$가 사건이다. 사건의 합집합, 교집합, 여집합도 사건이다(연속형에서는 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (3)의 (i)). 증가하거나 감소하는 사건열의 합집합이나 교집합이 사건이면 그 확률은 확률의 극한이다. 이산형에서는 [[properties-of-probability|확률의 기본 성질]]의 (8), 연속형에서는 열린집합 위의 확률밀도와 사건의 (6)의 (i)과 (ii)이다.

$k \ge 0$에서 $a(k) = P_0(p_1 > k\,p_0)$으로 두자. $k \le k'$이면 $p_1(x) > k'p_0(x)$일 때 $p_1(x) > k\,p_0(x)$이므로 $a(k') \le a(k)$이다. $m$이 자연수이면 모든 점에서 $m\,\chi_{\{p_1 > m p_0\}}\,p_0 \le p_1$이므로 $m\,a(m) \le 1$이다. $\alpha > 0$이므로 $1/\alpha \le m$인 자연수 $m$에서 $a(m) \le \alpha$이다. 따라서 집합 $K = \{k \ge 0 : a(k) \le \alpha\}$는 공집합이 아니고, $0$이 하계이므로 하한 $k_*$를 갖는다([[infimum-exists|하한의 존재]]의 (4)). $a$가 커지지 않으므로 $k > k_*$인 모든 $k$는 $K$의 원소이다.

$a(k_*) \le \alpha$를 보이자. $k_* + 1/m \in K$이다. 사건 $\{p_1 > (k_* + 1/m)p_0\}$은 $m$에 관해 증가하고 그 합집합은 $\{p_1 > k_*p_0\}$이다. $p_1(x) > k_*p_0(x)$이면 충분히 큰 $m$에서 $p_1(x) - k_*p_0(x) > p_0(x)/m$이기 때문이다. 따라서 $a(k_*)$는 $a(k_* + 1/m)$의 극한이고 $\alpha$ 이하이다.

$\alpha \le P_0(p_1 \ge k_*p_0)$을 보이자. $k_* = 0$이면 오른쪽은 $P_0(\mathcal{X}) = 1$이다. $k_* > 0$이라 하고, $1/m < k_*$인 자연수 $m$에서 $k_m = k_* - 1/m$, $B_m = \{p_1 > k_m p_0\}$으로 두자. $k_m \notin K$이므로 $P_0(B_m) = a(k_m) > \alpha$이다. $(B_m)$은 감소하고, 그 교집합 $B$는 $\{p_1 \ge k_*p_0\}$에서 $Z = \{p_0 = p_1 = 0\}$을 뺀 것이다. 실제로 $x \in B$이면 모든 $m$에서 $p_1(x) > k_m p_0(x) \ge 0$이므로 $x \notin Z$이고, 극한을 취하면 $p_1(x) \ge k_*p_0(x)$이다. 거꾸로 $x \notin Z$이고 $p_1(x) \ge k_*p_0(x)$이면, $p_0(x) > 0$일 때는 $p_1(x) \ge k_*p_0(x) > k_m p_0(x)$이고, $p_0(x) = 0$일 때는 $p_1(x) > 0 = k_m p_0(x)$이다. $Z = \{p_1 = 0 \cdot p_0\} \cap \{p_1 = 1 \cdot p_0\}$은 사건이므로 $B$도 사건이다. 따라서 $P_0(B)$는 $P_0(B_m)$의 극한이고 $\alpha \le P_0(B) \le P_0(p_1 \ge k_*p_0)$이다.

$b = P_0(p_1 = k_*p_0)$으로 두면 $a(k_*) \le \alpha \le a(k_*) + b$이다. $b > 0$이면 $\gamma = (\alpha - a(k_*))/b$로, $b = 0$이면 $\gamma = 0$으로 둔다. $0 \le \gamma \le 1$이고 $a(k_*) + \gamma b = \alpha$이다. 함수 $\tau = \chi_{\{p_1 > k_*p_0\}} + \gamma\,\chi_{\{p_1 = k_*p_0\}}$은 진술의 값을 갖는 검정이고 $\mathbb{E}_0(\tau) = a(k_*) + \gamma b = \alpha$이다. 문턱이 $k_*$인 네이만–피어슨 꼴이므로 (2)의 (i)에 의해 유의수준 $\alpha$인 최강력검정이다.

(iii): $p_1 - k\,p_0$은 연속이고 $\{p_1 - k\,p_0 = 0\}$이 상자마다 영집합이므로, 열린집합 위의 확률밀도와 사건의 (4)의 (i)에 의해 $\{p_1 = k\,p_0\}$와 $\{p_1 > k\,p_0\}$는 사건이다. 같은 항목의 (5)의 (iii)에 의해 $P_0(p_1 = k\,p_0) = 0$이므로 위의 $\gamma$는 $0$이다.

(iv): $R = \{p_0 = 0\}$은 사건이다. $\chi_R$는 $p_0(x) = 0$이면 $1$, $p_0(x) > 0$이면 $0$이므로 문턱이 $\infty$인 네이만–피어슨 꼴이고, (2)의 (iii)을 쓴다.

**4의 증명.** (2)의 (i)에 의해 $\tau$도 유의수준 $\alpha$인 최강력검정이므로 $\mathbb{E}_1(\tau') = \mathbb{E}_1(\tau)$이다. $D = (\tau - \tau')(p_1 - k\,p_0)$으로 두면 (1)의 증명에서 보았듯이 $D \ge 0$이고
$$
\begin{aligned}
&D + \tau' p_1 + k\,\tau p_0 \\
&\quad = \tau p_1 + k\,\tau' p_0
\end{aligned}
$$
이다. 모형의 합을 취하고 실수인 항을 옮기면
$$
\begin{aligned}
0 \le \int_{\mathcal{X}} D &= k\bigl(\mathbb{E}_0(\tau') - \mathbb{E}_0(\tau)\bigr) \\
&= k\bigl(\mathbb{E}_0(\tau') - \alpha\bigr) \le 0
\end{aligned}
$$
이다. 따라서 $\int_{\mathcal{X}} D = 0$이고, $k > 0$이면 $\mathbb{E}_0(\tau') = \alpha$이다. 이것이 (iii)이다. $p_1(x) \ne k\,p_0(x)$일 때 $D(x) = 0$인 것은 정확히 $\tau'(x) = \tau(x)$일 때이다.

이산형에서는 통계모형과 통계량의 (2)의 (iv)에 의해 모든 점에서 $D(x) = 0$이므로 (i)이 나온다. 연속형에서는 $D \ge 0$이고 $\int_{\mathcal{X}} D = 0$이므로, (2)의 (iii)의 증명에서와 같이 $\{D > 0\}$은 상자마다 영집합이다. 이 집합이 (ii)의 첫 집합이다. 이제 $x$가 $p_0$, $p_1$, $\tau'$이 모두 연속이고 $p_1(x) \ne k\,p_0(x)$인 점이라 하자. $x$에 충분히 가까운 점에서 $p_1 - k\,p_0$의 부호는 $x$에서와 같으므로 $\tau$는 그곳에서 상수이다. 따라서 $D$는 $x$에서 연속이고, 통계모형과 통계량의 (2)의 (iv)에 의해 $D(x) = 0$이다.

**5의 증명.** $\alpha \le \mathbb{E}_1(\tau)$는 가설과 검정의 (6)의 (i)이다. $0 < \alpha < 1$이고 $P_0 \ne P_1$이라 하자. $P_0(A) \ne P_1(A)$인 사건 $A$가 있고, $P_0(A) > P_1(A)$이면 $A$를 여집합으로 바꾸어 $P_0(A) < P_1(A)$라 해도 된다. $s = \min(\alpha, 1 - \alpha) > 0$으로 두고
$$
\tau' = \alpha + s\bigl(\chi_A - P_0(A)\bigr)
$$
이라 하자. $-1 \le \chi_A - P_0(A) \le 1$이므로 $0 \le \alpha - s \le \tau' \le \alpha + s \le 1$이고, $\tau'$은 검정이다. 가설과 검정의 (1)과 (2)에서처럼 셈하면 $\mathbb{E}_0(\tau') = \alpha$이고
$$
\begin{aligned}
\mathbb{E}_1(\tau') &= \alpha + s\bigl(P_1(A) - P_0(A)\bigr) \\
&> \alpha
\end{aligned}
$$
이다. $\tau$는 최강력이므로 $\mathbb{E}_1(\tau) \ge \mathbb{E}_1(\tau') > \alpha$이다. 네이만–피어슨 꼴의 검정에 관한 말은 (2)의 (i)에 의해 $\alpha = \mathbb{E}_0(\tau)$로 두면 나온다.

**6의 증명.** $\tau(x) = \eta(T(x))$로 두면 $\tau$의 값은 $0$ 이상 $1$ 이하이므로, 연속형에서 상자마다 적분가능하면 검정이다. $p_1(x) > k\,p_0(x)$이면 $\bigl(g_1(T(x)) - k\,g_0(T(x))\bigr)h(x) > 0$이고 $h(x) \ge 0$이므로 $g_1(T(x)) > k\,g_0(T(x))$이고 $\tau(x) = 1$이다. 부등호가 반대일 때도 같은 방법으로 $\tau(x) = 0$이다. 이산형에서 $T$가 충분통계량이면 [[factorization-theorem|인수분해 정리]]의 (1)에 의해 인수분해가 있고, 그것이 $g_0$, $g_1$, $h$를 준다.
:::

## 예시와 반례

:::example[동전 열 번으로 두 확률 가운데 하나 고르기]
앞면이 나올 확률이 $1/2$이거나 $3/4$인 동전을 열 번 던져 앞면의 횟수 $x$를 봅시다. $p_0$과 $p_1$은 시행 횟수가 $10$이고 성공 확률이 $1/2$과 $3/4$인 [[binomial-distribution|이항분포]]입니다.
$$
\operatorname{LR}(x) = \frac{(3/4)^x(1/4)^{10-x}}{(1/2)^{10}} = \frac{3^x}{2^{10}}
$$
은 $x$가 커지면 커지므로, 네이만–피어슨 꼴의 검정은 앞면이 많을 때 기각하는 검정입니다.

$\alpha = 1/20$이라 합시다. $P_0(x \ge 9) = 11/1024$이고 $P_0(x = 8) = 45/1024$이므로 $9$번 이상이면 기각하고 $8$번이면 확률 $\gamma$로 기각합니다. $\gamma$는 $11/1024 + 45\gamma/1024 = 1/20$에서 $67/75$입니다. 이 검정이 유의수준 $1/20$인 최강력검정이고, 검정력은 약 $0.496$입니다.
:::

:::example[평균이 1 인 지수밀도와 평균이 2 인 지수밀도]
$\mathcal{X} = (0, \infty)$에서 $p_0(x) = e^{-x}$, $p_1(x) = \frac12 e^{-x/2}$이라 합시다. 비율이 $1$과 $1/2$인 [[gamma-and-beta-densities|지수밀도]]입니다. 우도비 $\frac12 e^{x/2}$은 연속이고 $x$가 커지면 커지므로 $\{p_1 = k\,p_0\}$의 점은 하나 이하입니다. (3)의 (iii)을 쓸 수 있고, 최강력검정의 기각역은 $\{x > c\}$ 꼴입니다. $0 < \alpha < 1$일 때 $P_0(\{x > c\}) = e^{-c} = \alpha$이므로 $c = -\ln\alpha$이고, 검정력은 $e^{-c/2} = \sqrt{\alpha}$입니다. $\alpha = 1/25$이면 검정력은 $1/5$입니다.
:::

:::counterexample[경계에서는 최강력검정이 하나로 정해지지 않을 수 있다]
$\mathcal{X} = \{1, 2, 3, 4\}$에서 $p_0$의 값이 모두 $1/4$이고 $p_1$의 값이 차례로 $1/2$, $1/4$, $1/4$, $0$이라 합시다. 우도비는 $2$, $1$, $1$, $0$입니다. $\alpha = 1/2$이면 기각역이 $\{1, 2\}$인 검정과 $\{1, 3\}$인 검정, $1$에서 $1$이고 $2$와 $3$에서 $1/2$인 검정은 모두 문턱이 $1$인 네이만–피어슨 꼴이고 크기가 $1/2$입니다. (2)의 (i)에 의해 셋 다 최강력검정이고, 검정력은 $3/4$입니다. (4)에 의해 유의수준 $1/2$인 최강력검정은 모두 $1$에서 $1$, $4$에서 $0$입니다.
:::

:::counterexample[유의수준이 0 이면 실수인 문턱으로는 안 될 수 있다]
$p_0$과 $p_1$이 모수가 $1$과 $2$인 [[poisson-distribution|포아송분포]]라 합시다. 우도비는 $e^{-1}2^x$이고 $x$가 커지면 끝없이 커집니다. $k$가 어떤 실수이든 우도비가 $k$보다 큰 점이 있고 그 점의 $p_0$은 양수이므로, 문턱이 $k$인 검정의 크기는 양수입니다. 유의수준 $0$인 최강력검정은 문턱이 $\infty$인 것이고, 모든 점에서 $p_0(x) > 0$이므로 이 검정은 결코 기각하지 않습니다.
:::

:::counterexample[연속인 두 밀도에서도 크기가 유의수준과 같은 네이만–피어슨 꼴 검정이 없을 수 있다]
$\mathcal{X} = (0, 1)$이라 합시다. [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (10)의 (ii)에 의해, 공집합이 아닌 $F \subseteq (0, 1)$이 있어 여집합 $G = (0, 1) - F$는 열린집합이고 $(0, 1)$의 모든 유리수를 원소로 가지며 $F$는 사건이 아닙니다. $d(x) = \operatorname{dist}(x, F)$([[distance-to-a-set]])로 두면 $d$는 연속이고 $0 \le d \le 1$이며 $\{d = 0\} = F$입니다. $I = \int_{\mathcal{X}} d$로 두고
$$
p_0 = 1, \quad p_1 = 1 - I + d
$$
라 합시다. 둘 다 연속인 밀도입니다. $k_* = 1 - I$로 두면 $p_1 > k\,p_0$은 $d > k - k_*$라는 말입니다. 문턱이 $k$인 네이만–피어슨 꼴의 검정 $\tau$의 크기를 봅시다.

- $k < k_*$이면 모든 점에서 $\tau = 1$이고 크기는 $1$입니다.
- $k = k_*$이면 $G$에서 $\tau = 1$입니다. $G$는 모든 비퇴화 닫힌 상자와 만나므로 $1 - \tau$의 모든 하합은 $0$ 이하이고, $1 - \tau \ge 0$이 적분가능하므로 그 적분은 $0$입니다. 크기는 $1$입니다.
- $k = k_* + c$이고 $c > 0$이면 $d < c$인 점에서 $\tau = 0$입니다. $g_c = 1 - \min(d/c, 1)$은 연속이고 $d < c$인 점에서만 양수이므로 $\tau \le 1 - g_c$이고, 크기는 $1 - \int_{\mathcal{X}} g_c$ 이하입니다.

$\int_{\mathcal{X}} g_c \ge \delta$가 모든 $c > 0$에서 성립하는 양수 $\delta$가 있습니다. 그런 $\delta$가 없다고 합시다. $F$에서 $g_c = 1$이므로 $0 \le \chi_F \le g_c$이고, $(0, 1)$에 포함되는 모든 닫힌 상자에서 $\chi_F$의 하적분은 $0$ 이상, 상적분은 $\int_{\mathcal{X}} g_c$ 이하입니다([[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (7)). 이 값을 얼마든지 작게 할 수 있으므로 $\chi_F$는 상자마다 적분가능하고 $F$는 사건입니다. 이것은 모순입니다.

문턱이 $\infty$인 검정의 크기는 $0$이므로, $1 - \delta < \alpha < 1$인 $\alpha$에서는 크기가 $\alpha$인 네이만–피어슨 꼴의 검정이 없습니다. (3)의 (ii)의 가정이 깨지는 곳은 $k = k_*$입니다. $\{p_1 = k_*p_0\} = F$는 사건이 아닙니다.
:::

## 확인 질문

:::check[p₀ = p₁ 이면 유의수준 α 인 최강력검정은 무엇인가요?]
크기가 정확히 $\alpha$인 검정 전부입니다. 모든 검정에서 검정력이 크기와 같으므로, 유의수준 $\alpha$에서 가장 큰 검정력은 $\alpha$입니다. 자료를 보지 않고 확률 $\alpha$로 기각하는 검정도 최강력검정입니다. 두 확률이 같으면 자료로 둘을 가릴 수 없다는 뜻입니다.
:::

:::check[동전 예에서 앞면이 9번 이상일 때만 기각하는 검정은 어떤 유의수준에서 최강력인가요?]
이 검정은 문턱이 $k$인 네이만–피어슨 꼴이고, $k$로는 $3^8/2^{10}$과 $3^9/2^{10}$ 사이의 수를 쓰면 됩니다. (2)의 (i)에 의해 유의수준이 이 검정의 크기 $11/1024$일 때 최강력입니다. 유의수준이 $1/20$이면 최강력이 아닙니다. (4)의 (iii)에 의해 그때 최강력검정의 크기는 정확히 $1/20$이어야 하기 때문입니다.
:::

:::check[유의수준 α 인 최강력검정의 크기가 α 보다 작을 수 있나요?]
네. 검정력이 이미 $1$이면 그렇습니다. $\mathcal{X} = \{1, 2\}$에서 $p_0(1) = p_0(2) = 1/2$이고 $p_1(1) = 1$, $p_1(2) = 0$이라 합시다. 기각역이 $\{1\}$인 검정은 문턱이 $0$인 네이만–피어슨 꼴이고 크기가 $1/2$, 검정력이 $1$입니다. (2)의 (ii)에 의해 $1/2$ 이상인 모든 유의수준에서 최강력검정입니다. (4)의 (iii)에서 $k > 0$이라는 가정을 둔 까닭입니다.
:::
