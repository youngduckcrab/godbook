---
title: 고르게 적분가능한 마팅게일
title_en: Uniformly Integrable Martingales
aliases: ["닫힌 마팅게일", "마팅게일의 L1 수렴", "마팅게일의 Lᵖ 수렴", "closed martingale", "L^p martingale convergence theorem"]
kind: theorem
field: probability
msc: ["60G42", "60G40", "60F25"]
level: grad
summary: "마팅게일이 고르게 적분가능한 것, L¹ 수렴하는 것, 한 확률변수의 조건부 기댓값의 판으로 된 것이 서로 같은 말임을 증명한다. 이때 유계가 아닌 멈춤 시각에서도 임의 표본의 등식이 성립하고, 지수가 1보다 크고 Lᵖ 반노름이 유계이면 Lᵖ 수렴한다."
requires: [filtration-and-martingale, almost-sure-martingale-convergence, uniform-integrability, stopping-time-sigma-algebra, doob-lp-inequality, probability-space, l1-seminorm, lp-seminorm-on-a-probability-space, conditional-expectation-given-a-sigma-algebra, properties-of-conditional-expectation, dominated-convergence-theorem-for-integrals]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 4절 Example 4.5 (p.110), 5절 Theorem 5.1 (p.110–111), Remark 5.2 (p.110), Theorem 5.5 (p.111), Remark 5.6 과 증명 (p.112), 6절 끝의 동치 목록 (p.114), 7절 Theorem 7.1, Remark 7.2 (p.115), Theorem 7.4 (p.116–118)"
    checked: original
    note: "출처의 Theorem 5.1 은 왼쪽 조건을 거의 확실한 수렴으로만 적는데 증명은 L¹ 수렴을 쓰며, 같은 쪽의 Example 4.5 는 거의 확실히 수렴하지만 L¹ 수렴하지 않는 마팅게일이다. 이 항목은 L¹ 수렴으로 적는다. Theorem 5.5 는 p ≥ 1 로 적혀 있으나 결론의 상수 p/(p-1)과 증명은 p > 1 을 쓴다. 이 항목은 p > 1 로 적는다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/Martingale/Convergence.lean:335"
    checked: original
    note: "라이브러리의 이 정리는 고르게 적분가능한 마팅게일의 각 항이 극한의 조건부 기댓값과 거의 확실히 같다는 것이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.4절 Theorem 2.4.5 (p.32), Example 2.4.7 (p.33); 6.8절 Example 6.8.11 (p.102)"
    checked: original
    note: "Theorem 2.4.5 는 고르게 적분가능한 마팅게일의 선택적 멈춤을 증명 없이 적으며 (3)에 해당한다. Example 6.8.11 은 (1)의 (c)에서 (a)로 가는 방향이다. 반례 '거의 확실히 수렴하지만 세 조건을 만족하지 않는 마팅게일'의 열은 출처 Example 2.4.7(p.33)과 같은 꼴이고, 출처도 처음 0 이 되는 시각에서 기댓값이 달라짐을 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---
:::statement
확률공간과 기댓값은 [[probability-space|확률공간과 확률변수]]의 것이고, 여과와 마팅게일은 [[filtration-and-martingale|여과와 마팅게일]]의 것이다. 고르게 적분가능하다는 말은 [[uniform-integrability|고르게 적분가능한 확률변수와 비탈리의 정리]]의 것이고, 수렴하는 점에서 극한, 나머지에서 $0$인 $M_\infty$와 $\mathcal{F}_\infty$는 [[almost-sure-martingale-convergence|마팅게일의 거의 확실한 수렴]]의 것이다. 멈춤 시각과 $\mathcal{F}_\tau$는 [[stopping-time-sigma-algebra|멈춤 시각과 그 σ-대수]]의 것이고, $\mathcal{G}$-판은 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이다. L¹ 수렴은 [[l1-seminorm|L¹ 반노름과 L¹ 수렴]]의, $\lVert \cdot \rVert_p$와 Lᵖ 수렴은 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $(\mathcal{F}_n)_{n \ge 0}$은 $\mathcal{F}$의 여과이고, $n$은 $0$ 이상인 정수이며, $\rho$, $\tau$는 멈춤 시각이다.

**극한까지 넣은 멈춘 값.** 확률변수열 $(M_n)_{n \ge 0}$과 멈춤 시각 $\tau$에 대하여, $\tau(\omega) < \infty$이면 $\widehat{M}_\tau(\omega) = M_{\tau(\omega)}(\omega)$, $\tau(\omega) = \infty$이면 $\widehat{M}_\tau(\omega) = M_\infty(\omega)$로 정한다. $\tau = \infty$인 점에서 $0$인 멈춘 값 $M_\tau$와는 그 점에서만 다를 수 있다.

다음이 성립한다.

1. (세 조건) $(M_n)$이 마팅게일이라 하자. 다음 셋은 서로 같은 말이다.
   - (a) $(M_n)$은 고르게 적분가능하다.
   - (b) $(M_n)$은 어떤 적분가능한 확률변수로 L¹ 수렴한다.
   - (c) 적분가능한 확률변수 $X$가 있어 모든 $n$에서 $M_n$은 $X$의 $\mathcal{F}_n$-판이다.

   이때 $(M_n)$은 $M_\infty$로 거의 확실히, 그리고 L¹ 수렴하고, (c)에서 $X = M_\infty$로 둘 수 있다.
2. (하방 마팅게일) $(M_n)$이 고르게 적분가능한 하방 마팅게일이면 $(M_n)$은 $M_\infty$로 거의 확실히, 그리고 L¹ 수렴하고, 모든 $n$과 모든 $A \in \mathcal{F}_n$에서 $\mathbb{E}(M_n; A) \le \mathbb{E}(M_\infty; A)$이다.
3. (아무 멈춤 시각에서의 임의 표본) $(M_n)$이 고르게 적분가능한 마팅게일이라 하자.
   - (i) $\widehat{M}_\tau$는 $M_\infty$의 $\mathcal{F}_\tau$-판이다. 특히 적분가능하고 $\mathbb{E}(\widehat{M}_\tau) = \mathbb{E}(M_0)$이다. 거의 확실히 $\tau < \infty$이면 $\mathbb{E}(M_\tau) = \mathbb{E}(M_0)$이다.
   - (ii) 모든 점에서 $\rho \le \tau$이면 $\widehat{M}_\rho$는 $\widehat{M}_\tau$의 $\mathcal{F}_\rho$-판이다.
   - (iii) 모든 멈춤 시각 $\tau$에 대한 $\widehat{M}_\tau$를 모은 집합은 고르게 적분가능하다.
4. (Lᵖ 수렴) $p > 1$이고 $(M_n)$이 마팅게일이며, 실수 $C$가 있어 모든 $n$에서 $M_n \in \mathcal{L}^p(P)$, $\lVert M_n \rVert_p \le C$라 하자. 그러면 $(M_n)$은 고르게 적분가능하고, $M_\infty \in \mathcal{L}^p(P)$이며, $(M_n)$은 $M_\infty$로 Lᵖ 수렴한다. $(\lVert M_n \rVert_p)$는 줄지 않고 $\lVert M_\infty \rVert_p$로 수렴한다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space with a filtration $(\mathcal{F}_n)_{n \ge 0}$; $\rho, \tau$ are stopping times, and $M_\infty$ is the limit of $(M_n)$ where it exists in the reals and $0$ elsewhere. Put $\widehat{M}_\tau = M_\tau$ where $\tau < \infty$ and $\widehat{M}_\tau = M_\infty$ where $\tau = \infty$.

1. For a martingale $(M_n)$ the following are equivalent: (a) $(M_n)$ is uniformly integrable; (b) $(M_n)$ converges in L¹ to some integrable random variable; (c) there is an integrable $X$ such that every $M_n$ is an $\mathcal{F}_n$-version of $X$. In that case $M_n \to M_\infty$ almost surely and in L¹, and one can take $X = M_\infty$ in (c).
2. A uniformly integrable submartingale converges to $M_\infty$ almost surely and in L¹, and $\mathbb{E}(M_n; A) \le \mathbb{E}(M_\infty; A)$ for all $n$ and $A \in \mathcal{F}_n$.
3. Let $(M_n)$ be a uniformly integrable martingale. (i) $\widehat{M}_\tau$ is an $\mathcal{F}_\tau$-version of $M_\infty$; in particular it is integrable and $\mathbb{E}(\widehat{M}_\tau) = \mathbb{E}(M_0)$. If $\tau < \infty$ almost surely, then $\mathbb{E}(M_\tau) = \mathbb{E}(M_0)$. (ii) If $\rho \le \tau$ everywhere, $\widehat{M}_\rho$ is an $\mathcal{F}_\rho$-version of $\widehat{M}_\tau$. (iii) The set of all $\widehat{M}_\tau$, over all stopping times $\tau$, is uniformly integrable.
4. Let $p > 1$ and let $(M_n)$ be a martingale with $\lVert M_n \rVert_p \le C$ for all $n$. Then $(M_n)$ is uniformly integrable, $M_\infty \in \mathcal{L}^p(P)$, $M_n \to M_\infty$ in Lᵖ, and $(\lVert M_n \rVert_p)$ is nondecreasing with limit $\lVert M_\infty \rVert_p$.
:::

## 직관

감추어진 양 $X$가 하나 있고, 시각마다 늘어나는 정보로 그것을 가장 잘 어림한 값이 $M_n$이라고 합시다. 이런 마팅게일은 한 목표를 향해 가고 있습니다. (1)은 고르게 적분가능한 마팅게일이 바로 이런 마팅게일이고, 그 목표로 마팅게일 자신의 극한을 쓸 수 있다는 정리입니다.

목표가 있으면 아무 때나 멈추어도 됩니다. 멈춘 시각까지의 정보로 목표를 어림한 값이 그때의 값이기 때문입니다. [[optional-sampling-theorem|임의 표본 정리]]에서는 멈춤 시각이 한 정수로 막혀 있거나 따로 지배하는 함수가 있어야 했습니다. 여기서는 마팅게일 쪽에 조건을 두어 모든 멈춤 시각을 한꺼번에 처리합니다. 멈추지 않는 점에는 마지막 값으로 극한을 줍니다.

L¹ 수렴과 거의 확실한 수렴은 다릅니다. 기댓값 $\mathbb{E}(|M_n|)$이 유계이기만 해도 거의 확실히 수렴하지만, 그것만으로는 목표가 없을 수 있습니다. 지수가 $1$보다 크고 $L^p$ 반노름이 유계이면 그런 일이 없습니다.

## 증명

:::idea
수렴은 앞 항목에서 얻고, 거의 확실한 수렴을 L¹ 수렴으로 올리는 데에 비탈리의 정리를 쓴다. 임의 표본은 판을 이어 붙이는 정리에 $X = M_\infty$를 넣은 것이다. Lᵖ 수렴은 두브의 부등식이 주는 상한으로 지배한다.
:::

:::hint
(b)에서 (c)를 얻으려면 $A \in \mathcal{F}_n$을 고정하고 $\mathbb{E}(M_m; A) = \mathbb{E}(M_n; A)$에서 $m$을 크게 하라.
:::

:::hint
(3)의 (ii)에서는 $\widehat{M}_\rho$와 $\widehat{M}_\tau$가 모두 $M_\infty$의 판이라는 것과 탑 성질을 쓰라.
:::

:::proof
**(1)** (a)를 가정하자. 고르게 적분가능한 확률변수와 비탈리의 정리의 (1)에 의해 $(\mathbb{E}(|M_n|))$은 유계이므로, 마팅게일의 거의 확실한 수렴의 (2)에 의해 $(M_n)$은 $M_\infty$로 거의 확실히 수렴한다. 그러므로 확률수렴하고, 비탈리의 정리(그 항목의 (4))에 의해 $(M_n)$은 $M_\infty$로 L¹ 수렴한다. 이로써 (b)와, 수렴에 관한 끝의 주장을 얻는다.

(b)를 가정하고 극한을 $X$라 하자. $A \in \mathcal{F}_n$이고 $m \ge n$이면 $\mathbb{E}(M_m; A) = \mathbb{E}(M_n; A)$이다. L¹ 반노름과 L¹ 수렴의 (4)에 의해 $m$을 크게 하면 왼쪽은 $\mathbb{E}(X; A)$로 수렴하므로 $\mathbb{E}(X; A) = \mathbb{E}(M_n; A)$이고, $M_n$은 $X$의 $\mathcal{F}_n$-판이다. 이로써 (c)를 얻는다. 극한이 $M_\infty$일 때에는 $X = M_\infty$이다.

(c)를 가정하면 고르게 적분가능한 확률변수와 비탈리의 정리의 (3)에 의해 (a)가 성립한다.

**(2)** 수렴은 (1)의 첫 문단과 같다. 거기에서는 $(M_n)$이 하방 마팅게일이라는 것만 썼다. $A \in \mathcal{F}_n$이고 $m \ge n$이면 여과와 마팅게일의 (1)에 의해 $\mathbb{E}(M_n; A) \le \mathbb{E}(M_m; A)$이고, $m$을 크게 하면 된다.

**(3)** (i) (1)에 의해 모든 $n$에서 $M_n$은 $M_\infty$의 $\mathcal{F}_n$-판이다. 멈춤 시각과 그 σ-대수의 (4)를 $X = M_\infty$, $Y_n = M_n$에 쓰면 $\widehat{M}_\tau$는 $M_\infty$의 $\mathcal{F}_\tau$-판이다. 기댓값은 $\mathbb{E}(M_\infty) = \mathbb{E}(M_0)$과 같다. 거의 확실히 $\tau < \infty$이면 거의 확실히 $M_\tau = \widehat{M}_\tau$이다.

(ii) 멈춤 시각과 그 σ-대수의 (2)에 의해 $\mathcal{F}_\rho \subseteq \mathcal{F}_\tau$이다. $\widehat{M}_\tau$는 $M_\infty$의 $\mathcal{F}_\tau$-판이고 $\widehat{M}_\rho$는 $M_\infty$의 $\mathcal{F}_\rho$-판이므로, [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (5)에 의해 $\widehat{M}_\rho$는 $\widehat{M}_\tau$의 $\mathcal{F}_\rho$-판이다.

(iii) (i)에 의해 이 확률변수들은 모두 $M_\infty$의 판이므로 고르게 적분가능한 확률변수와 비탈리의 정리의 (3)을 쓴다.

**(4)** 고르게 적분가능한 확률변수와 비탈리의 정리의 (2)에 의해 $(M_n)$은 고르게 적분가능하고, (1)에 의해 $M_\infty$로 거의 확실히 수렴한다. [[doob-lp-inequality|두브의 Lᵖ 부등식]]의 (4)의 $M^* \in \mathcal{L}^p(P)$를 잡으면 거의 확실히 모든 $n$에서 $|M_n| \le M^*$이고, 따라서 거의 확실히 $|M_\infty| \le M^*$이다. 그러므로 $M_\infty \in \mathcal{L}^p(P)$이고, 거의 확실히 모든 $n$에서
$$
|M_n - M_\infty|^p \le (2M^*)^p
$$
이다. 오른쪽은 적분가능하고 왼쪽은 거의 확실히 $0$으로 수렴하므로 [[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]의 (2)에 의해 $\mathbb{E}(|M_n - M_\infty|^p)$은 $0$으로 수렴한다. 여과와 마팅게일의 (2)에 의해 $(|M_n|^p)$은 하방 마팅게일이므로 $(\lVert M_n \rVert_p)$는 줄지 않고, 확률공간 위의 Lᵖ 반노름의 (4)에 의해 $\lVert M_\infty \rVert_p$로 수렴한다.
:::

## 예시와 반례

:::example[유계인 마팅게일]
실수 $K$가 있어 모든 $n$에서 $|M_n| \le K$인 마팅게일은 고르게 적분가능합니다. 이런 마팅게일에서는 (3)에 의해 아무 멈춤 시각에서나 $\mathbb{E}(\widehat{M}_\tau) = \mathbb{E}(M_0)$입니다.
:::

:::example[고르게 적분가능하지만 Lᵖ 반노름이 유계가 아닌 마팅게일]
$\Omega = \mathbb{N}$, $P(\{j\}) = 2^{-j}$, $X(j) = 2^j/j^2$이고 $\mathcal{F}_n$은 $\{1\}, \dots, \{n\}$이 생성한 σ-대수라 합시다. $\mathbb{E}(X) = \sum_{j=1}^{\infty} 1/j^2 < \infty$입니다. $j \le n$이면 $M_n(j) = X(j)$, $j > n$이면 $M_n(j) = 2^n\sum_{i > n} 1/i^2$으로 정한 $M_n$은 $X$의 $\mathcal{F}_n$-판이므로 $(M_n)$은 고르게 적분가능한 마팅게일입니다. $p > 1$이면
$$
\mathbb{E}(M_n^p) \ge \sum_{j=1}^{n} \frac{2^{(p-1)j}}{j^{2p}}
$$
이고 오른쪽의 항이 한없이 커지므로 $L^p$ 반노름은 유계가 아닙니다.
:::

:::counterexample[거의 확실히 수렴하지만 세 조건을 만족하지 않는 마팅게일]
같은 여과에서 $j > n$이면 $2^n$, $j \le n$이면 $0$인 $M_n$을 봅시다. 모든 점에서 $M_\infty = 0$인데 $\mathbb{E}(M_n) = 1$이므로 L¹ 수렴하지 않습니다. 처음으로 $M_n = 0$이 되는 시각을 $\tau$라 하면 $\tau(j) = j$로 늘 유한하고 $\mathbb{E}(M_\tau) = 0$이므로 (3)의 등식도 깨집니다. $p = 1$일 때 (4)가 성립하지 않는 예이기도 합니다.
:::

## 확인 질문

:::check[(3)에서 $\widehat{M}_\tau$ 대신 $M_\tau$를 쓰면 무엇이 깨지는가?]
값이 $1$인 상수함수로 된 마팅게일과 $\tau = \infty$를 봅시다. $M_\tau = 0$이고 $\widehat{M}_\tau = M_\infty = 1$입니다. $\mathbb{E}(M_\tau) = 0$은 $\mathbb{E}(M_0) = 1$과 다릅니다. 멈추지 않는 점이 양의 확률로 있으면 그 점의 값을 정하는 방법이 결과를 바꿀 수 있습니다.
:::

:::check[(1)의 (c)에서 $X$는 하나로 정해지는가?]
그렇지 않습니다. 모든 $\mathcal{F}_n$이 $\{\emptyset, \Omega\}$이면 기댓값이 같은 확률변수는 모두 같은 상수함수의 열을 판으로 줍니다. $M_\infty$는 그런 $X$ 가운데 $\mathcal{F}_\infty$-가측인 것입니다.
:::
