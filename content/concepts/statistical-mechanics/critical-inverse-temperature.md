---
title: 임계 역온도
title_en: The Critical Inverse Temperature
aliases: [임계 역온도, 임계 온도, 이징 모형의 상전이, critical inverse temperature, critical temperature, phase transition]
kind: corollary
field: statistical-mechanics
msc: ["82B20", "82B26"]
level: undergrad
summary: 자발 자화가 0인 역온도와 양수인 역온도를 가르는 임계 역온도를 정의한다. 1차원에서는 무한대이고, 2차원 이상에서는 양의 실수이며 아래와 위의 어림이 있다. 차원이 늘면 커지지 않는다.
requires: [spontaneous-magnetization, uniqueness-from-equal-magnetizations, high-temperature-decay, peierls-argument, hyperbolic-tangent-and-inverses, least-upper-bound-property, upper-bound-and-supremum, natural-logarithm, lattice-ising-model]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.1.2 소절, 성질 (MAG_β)와 임계 매개변수의 정의, p.5; 1.3.2 소절, Corollary 1.9 뒤의 β_c 의 정의, p.14"
    checked: original
    note: "출처의 1.1.2 소절은 자발 자화가 양수인 β > 0 의 하한을 β_c^mag 으로 쓰고 임계 역온도라 부르며 β_c 로 줄인다. 1.3.2 소절은 β_c 를 자발 자화가 양수인 β 의 하한이자 자발 자화가 0인 β 의 상한으로 적는다. 여기서는 이 상한으로 정한다. 출처는 이산 스핀의 모형에서 d ≥ 2 이면 β_c 가 유한할 것으로 기대한다고 1.1.2 소절에서 증명 없이 적는다. (2)의 두 어림은 앞의 두 정리에서 얻는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$d$는 자연수이고 외부장은 $0$이다. 자발 자화 $m^*(\beta)$는 [[spontaneous-magnetization|자발 자화]]의 것이고, $\operatorname{artanh}$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이다. 집합
$$
\{\beta \ge 0 : m^*(\beta) = 0\}
$$
은 $0$을 포함한다. 이 집합이 위로 유계이면 그 상한을, 유계가 아니면 $\infty$를 $\beta_c(d)$로 쓰고 $d$차원 격자의 이징 모형의 **임계 역온도**(critical inverse temperature)라 한다. 다음이 성립한다.

1. (두 쪽) $0 \le \beta < \beta_c(d)$이면 $m^*(\beta) = 0$이고, $\beta_c(d)$가 실수이고 $\beta > \beta_c(d)$이면 $m^*(\beta) > 0$이다.
2. (어림) $\beta_c(1) = \infty$이다. $d \ge 2$이면 $\beta_c(d)$는 실수이고
   $$
   \begin{aligned}
   \operatorname{artanh}\frac{1}{2d - 1} &\le \beta_c(d) \\
   &\le \frac{1}{4}\ln\frac{27}{2}
   \end{aligned}
   $$
   이다. 특히 $\frac{1}{2}\ln 2 \le \beta_c(2) \le \frac{1}{4}\ln\frac{27}{2}$이고, 두 수는 약 $0.347$과 $0.651$이다.
3. (차원) $\beta_c(d + 1) \le \beta_c(d)$이다. $\beta_c(d) = \infty$이면 이 부등식은 늘 성립하는 것으로 본다.
4. (경계 조건의 영향) $0 \le \beta < \beta_c(d)$이면, $n$마다 $\Lambda_n$에 어떤 경계 조건 $\eta_n$을 주어도 모든 유한집합 $A \subseteq \mathbb{Z}^d$에서 $\langle\sigma_A\rangle^{\eta_n}_{\Lambda_n}$은 $\langle\sigma_A\rangle^+$로 수렴한다. $\beta_c(d)$가 실수이고 $\beta > \beta_c(d)$이면, $n$이 커질 때 $\langle\sigma_0\rangle^+_{\Lambda_n}$과 $\langle\sigma_0\rangle^-_{\Lambda_n}$은 서로 다른 수 $m^*(\beta)$와 $-m^*(\beta)$로 수렴한다.
5. (임계점) $\beta_c(d)$가 실수이면 $\beta$가 오른쪽에서 $\beta_c(d)$로 갈 때 $m^*(\beta)$는 $m^*(\beta_c(d))$로 수렴한다. 이 값이 $0$인지는 여기에서 주장하지 않는다.
:::

:::english
Let $d$ be a natural number and let the external field be $0$. The spontaneous magnetization $m^*(\beta)$ and $\operatorname{artanh}$ are as defined earlier. The set
$$
\{\beta \ge 0 : m^*(\beta) = 0\}
$$
contains $0$. Write $\beta_c(d)$ for its supremum if it is bounded above and for $\infty$ otherwise; it is called the **critical inverse temperature** of the Ising model on the $d$-dimensional lattice. The following hold.

1. (The two sides) If $0 \le \beta < \beta_c(d)$, then $m^*(\beta) = 0$; if $\beta_c(d)$ is a real number and $\beta > \beta_c(d)$, then $m^*(\beta) > 0$.
2. (Bounds) $\beta_c(1) = \infty$. If $d \ge 2$, then $\beta_c(d)$ is a real number and
   $$
   \begin{aligned}
   \operatorname{artanh}\frac{1}{2d - 1} &\le \beta_c(d) \\
   &\le \frac{1}{4}\ln\frac{27}{2}.
   \end{aligned}
   $$
   In particular $\frac{1}{2}\ln 2 \le \beta_c(2) \le \frac{1}{4}\ln\frac{27}{2}$, and these two numbers are about $0.347$ and $0.651$.
3. (Dimension) $\beta_c(d + 1) \le \beta_c(d)$. If $\beta_c(d) = \infty$, this inequality is regarded as always true.
4. (Influence of the boundary condition) If $0 \le \beta < \beta_c(d)$, then for any choice of a boundary condition $\eta_n$ on $\Lambda_n$ for each $n$, $\langle\sigma_A\rangle^{\eta_n}_{\Lambda_n}$ converges to $\langle\sigma_A\rangle^+$ for every finite $A \subseteq \mathbb{Z}^d$. If $\beta_c(d)$ is a real number and $\beta > \beta_c(d)$, then as $n$ grows $\langle\sigma_0\rangle^+_{\Lambda_n}$ and $\langle\sigma_0\rangle^-_{\Lambda_n}$ converge to the different numbers $m^*(\beta)$ and $-m^*(\beta)$.
5. (The critical point) If $\beta_c(d)$ is a real number, then $m^*(\beta)$ converges to $m^*(\beta_c(d))$ as $\beta$ tends to $\beta_c(d)$ from the right. Whether this value is $0$ is not claimed here.
:::

## 직관

자발 자화는 $\beta$가 커질 때 줄지 않습니다. $0$이던 것이 한번 양수가 되면 다시 $0$으로 돌아오지 않으므로, $0$인 구간과 양수인 구간을 가르는 수가 있습니다. 앞의 두 정리는 이 수의 양쪽을 막습니다. $\beta$가 작으면 $0$이고($2$차원에서 $\tanh\beta < \frac{1}{3}$), $\beta$가 크면 양수입니다. 유한한 상자에서는 모든 것이 $\beta$에 대하여 매끄러운데, 상자를 끝없이 키운 극한에서는 이렇게 성질이 갈리는 점이 생깁니다.

임계 역온도의 아래에서는 바깥의 스핀을 어떻게 두든 가운데의 상관이 같은 극한으로 갑니다. 위에서는 바깥이 모두 $+1$인지 모두 $-1$인지가 끝까지 남습니다.

이 정리는 $\beta_c(2)$의 값을 말하지 않습니다. 구간의 양 끝은 두 논증이 닿는 데까지이고, 참값이 그 끝 가운데 하나라는 뜻이 아닙니다.

## 증명

:::idea
단조인 함수가 $0$인 곳의 상한을 잡고, 고온의 정리와 저온의 정리를 양쪽에 쓴다.
:::

:::hint
$\beta < \beta_c(d)$이면 상한의 정의에서 $\beta$보다 크면서 자발 자화가 $0$인 수가 있다.
:::

:::proof
자발 자화의 성질 가운데 쓰는 것은 $m^*(\beta) \ge 0$, $m^*(0) = 0$, $\beta$에 대한 단조증가와 오른쪽 연속, $d$에 대하여 줄지 않는다는 것이다([[spontaneous-magnetization|자발 자화]]의 (1), (2), (4)).

**(1)** $0 \le \beta < \beta_c(d)$이면 $\beta$는 집합의 상계가 아니므로 $m^*(\beta') = 0$이고 $\beta' > \beta$인 $\beta'$이 있다. 단조성에 의해 $0 \le m^*(\beta) \le m^*(\beta') = 0$이다. $\beta > \beta_c(d)$이면 $\beta$는 집합에 들지 않으므로 $m^*(\beta) \ne 0$이고, $m^*(\beta) \ge 0$이므로 양수이다.

**(2)** $d = 1$이면 모든 $\beta \ge 0$에서 $m^*(\beta) = 0$이므로(자발 자화의 (5)) $\beta_c(1) = \infty$이다. $d \ge 2$라 하자. $0 \le \beta < \operatorname{artanh}\frac{1}{2d-1}$이면 $(2d - 1)\tanh\beta < 1$이므로 [[high-temperature-decay|고온에서 자화의 소멸]]의 (1)에 의해 $m^*(\beta) = 0$이다. 따라서 $\beta_c(d)$는 이런 $\beta$ 이상이고, 아래의 어림을 얻는다. $\beta \ge \frac{1}{4}\ln\frac{27}{2}$이면 [[peierls-argument|페이얼스 논증]]의 (3)에 의해 $m^*(\beta) > 0$이므로 집합은 $\frac{1}{4}\ln\frac{27}{2}$을 상계로 갖는다. $d = 2$이면 $\operatorname{artanh}\frac{1}{3} = \frac{1}{2}\ln\frac{4/3}{2/3} = \frac{1}{2}\ln 2$이다.

**(3)** $d$차원의 자발 자화를 $m^*_d$로 쓰면 $0 \le m^*_d(\beta) \le m^*_{d+1}(\beta)$이므로 $m^*_{d+1}(\beta) = 0$인 $\beta$에서는 $m^*_d(\beta) = 0$이다. 집합이 포함되므로 상한도 그 순서이다.

**(4)** $\beta < \beta_c(d)$이면 (1)에 의해 $m^*(\beta) = 0$이고, [[uniqueness-from-equal-magnetizations|자화가 같으면 극한이 하나]]의 (4)와 (2)에 의해 첫째 문장을 얻는다. 둘째 문장의 두 극한은 $m^*(\beta)$와 $-m^*(\beta)$이고(자발 자화의 (3)), $\beta > \beta_c(d)$이면 $m^*(\beta) > 0$이므로 $m^*(\beta) \ne -m^*(\beta)$이다.

**(5)** 자발 자화의 오른쪽 연속이다.
:::

## 예시와 반례

:::example[차원마다의 아래 어림]
$\operatorname{artanh}\frac{1}{2d-1} = \frac{1}{2}\ln\frac{d}{d - 1}$입니다. $\frac{1 + 1/(2d-1)}{1 - 1/(2d-1)} = \frac{2d}{2d-2}$이기 때문입니다. $d = 2$, $3$, $4$에서 값은 약 $0.347$, $0.203$, $0.144$입니다. 차원이 크면 아래의 어림은 $0$에 가까워집니다.
:::

:::example[차원을 넘어 쓰기]
$3$차원에서 $\beta = 0.7$이면 자발 자화가 양수입니다. $0.7 > \frac{1}{4}\ln\frac{27}{2}$이므로 $2$차원에서 양수이고, 차원을 늘려도 줄지 않습니다. $3$차원에서 $\beta = 0.2$이면 $5\tanh 0.2 \approx 0.987 < 1$이므로 자발 자화가 $0$입니다.
:::

:::counterexample[유한한 상자에는 임계 역온도가 없다]
$n$을 고정하면 모든 $\beta > 0$에서 $\langle\sigma_0\rangle^+_{\Lambda_n} > 0$입니다. $n = 0$이면 $\tanh(2d\beta)$입니다. 그러므로 상자를 고정한 채 같은 집합을 만들면 $\{0\}$이고 상한은 $0$입니다. 자발 자화가 $0$인 구간은 상자를 키우는 극한에서만 나타납니다.
:::

## 확인 질문

:::check[임계 역온도의 정의에서 상한을 쓰는 대신 자발 자화가 양수인 β 의 하한을 써도 되는가?]
$\beta_c(d)$가 실수이면 됩니다. (1)에 의해 자발 자화가 양수인 $\beta$의 집합은 $\beta_c(d)$보다 큰 수를 모두 포함하고 $\beta_c(d)$보다 작은 수를 포함하지 않으므로 하한은 $\beta_c(d)$입니다. $\beta_c(d) = \infty$이면 이 집합은 공집합입니다.
:::

:::check[β 가 임계 역온도와 같을 때 자발 자화가 양수라면 집합에는 최댓값이 있는가?]
없습니다. 자발 자화가 $0$인 $\beta$의 집합은 그때 반열린구간 $0 \le \beta < \beta_c(d)$입니다. 임계점에서 $0$이면 집합은 닫힌구간 $0 \le \beta \le \beta_c(d)$입니다. 이 단원의 정리만으로는 둘 가운데 어느 쪽인지 정하지 못합니다.
:::
