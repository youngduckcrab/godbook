---
title: 자발 자화와 스며들 확률
title_en: Spontaneous Magnetization and Percolation Probability
aliases: [자발 자화와 스며들 확률, 이징 모형과 스며들기의 비교, comparison of the Ising model with Bernoulli percolation]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "82B43", "60K35"]
level: undergrad
summary: 이징 모형의 자발 자화는 변이 열릴 확률이 tanh β 인 스며들기의 스며들 확률 이상이고 1 − exp(−2β) 인 스며들기의 스며들 확률 이하이다. 그래서 두 모형의 임계점이 서로를 묶고, 평면 격자에서는 임계 역온도가 (1/2)ln 2 와 (1/2)ln 3 사이에 있다.
requires: [spontaneous-magnetization, lattice-ising-model, critical-inverse-temperature, edwards-sokal-coupling, random-cluster-comparison, random-cluster-model, bernoulli-percolation, percolation-probability-and-critical-point, bounds-for-critical-probability, harris-kesten-theorem, hyperbolic-tangent-and-inverses, natural-logarithm]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.2.2절, Corollary 1.4의 식 (1.6), p.10; 1.3.1절, Theorem 1.6, pp.11–12; 1.3.2절, Corollary 1.9, 식 (1.11), Exercise 14, p.14; 2.4절, Corollary 2.16, p.35"
    checked: original
    note: "출처의 (1.6)은 가장자리의 스핀을 정한 모형의 자화를 무작위 덩어리 모형에서 가장자리와 이어질 확률로 적고, Theorem 1.6은 q ≥ 1 인 모형의 비교를 준다. Corollary 1.9와 (1.11)은 자발 자화와 임계 역온도를 무한한 격자의 무작위 덩어리 모형으로 적고, Exercise 14는 q 가 다른 모형을 비교해 스며들기에서 임계 확률이 양수라는 것을 끌어내게 한다. 여기서는 (1.6)과 Theorem 1.6 을 q = 2 에서 묶어 (1)을 얻고, 거기서 임계점의 어림 (2), (3)을 얻는다. 확인 질문 '평면 격자의 자기쌍대 역온도는 이 범위 안에 있는가?'의 역온도는 Corollary 2.16의 q = 2 인 경우의 값이고, 출처는 이것이 임계 역온도임을 증명한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$d$는 자연수이고 $\beta \ge 0$이며 외부장은 $0$이다. $\Lambda_n$, $+$ 경계 조건의 기댓값 $\langle\,\cdot\,\rangle^+_{\Lambda_n}$은 [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 것이고, 자발 자화 $m^*_d(\beta)$는 [[spontaneous-magnetization|자발 자화]], 임계 역온도 $\beta_c(d)$는 [[critical-inverse-temperature|임계 역온도]]의 것이다. $\theta_{d,n}(p)$, 스며들 확률 $\theta_d(p)$, 임계 확률 $p_c(d)$는 [[percolation-probability-and-critical-point|스며들 확률과 임계점]]의 것이다. $0 \le \tanh\beta < 1$이고 $0 \le 1 - \exp(-2\beta) < 1$이다. 다음이 성립한다.

1. (비교) $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   &\theta_{d,n+1}(\tanh\beta) \\
   &\quad \le \langle\sigma_0\rangle^+_{\Lambda_n} \\
   &\quad \le \theta_{d,n+1}(1 - \exp(-2\beta))
   \end{aligned}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   \theta_d(\tanh\beta) &\le m^*_d(\beta) \\
   &\le \theta_d(1 - \exp(-2\beta))
   \end{aligned}
   $$
   이다.
2. (임계점) $d \ge 2$이면
   $$
   \begin{aligned}
   -\tfrac{1}{2}\ln(1 - p_c(d)) &\le \beta_c(d) \\
   &\le \operatorname{artanh} p_c(d)
   \end{aligned}
   $$
   이다.
3. (평면 격자) $\frac{1}{2}\ln 2 \le \beta_c(2) \le \frac{1}{2}\ln 3$이다. 두 수는 약 $0.347$과 $0.549$이다. 또 $m^*_2\bigl(\frac{1}{2}\ln 2\bigr) = 0$이다.
:::

:::english
Let $d$ be a natural number, $\beta \ge 0$, and let the external field be $0$. The boxes $\Lambda_n$, the expectation $\langle\,\cdot\,\rangle^+_{\Lambda_n}$ with the $+$ boundary condition, the spontaneous magnetization $m^*_d(\beta)$, the critical inverse temperature $\beta_c(d)$, and $\theta_{d,n}(p)$, the percolation probability $\theta_d(p)$ and the critical probability $p_c(d)$ are as defined earlier. We have $0 \le \tanh\beta < 1$ and $0 \le 1 - \exp(-2\beta) < 1$. The following hold.

1. (Comparison) For every integer $n \ge 0$
   $$
   \begin{aligned}
   &\theta_{d,n+1}(\tanh\beta) \\
   &\quad \le \langle\sigma_0\rangle^+_{\Lambda_n} \\
   &\quad \le \theta_{d,n+1}(1 - \exp(-2\beta)).
   \end{aligned}
   $$
   Hence
   $$
   \begin{aligned}
   \theta_d(\tanh\beta) &\le m^*_d(\beta) \\
   &\le \theta_d(1 - \exp(-2\beta)).
   \end{aligned}
   $$
2. (Critical points) If $d \ge 2$, then
   $$
   \begin{aligned}
   -\tfrac{1}{2}\ln(1 - p_c(d)) &\le \beta_c(d) \\
   &\le \operatorname{artanh} p_c(d).
   \end{aligned}
   $$
3. (The square lattice) $\frac{1}{2}\ln 2 \le \beta_c(2) \le \frac{1}{2}\ln 3$. These two numbers are about $0.347$ and $0.549$. Moreover $m^*_2\bigl(\frac{1}{2}\ln 2\bigr) = 0$.
:::

## 직관

바깥의 스핀을 모두 $+1$로 둔 상자에서 원점의 스핀의 평균은, $q = 2$인 무작위 덩어리 모형에서 원점이 바깥과 이어질 확률입니다. 이 모형의 변은 다른 변의 상태에 따라 확률 $p$나 $\frac{p}{2 - p}$로 열립니다. 여기서 $p = 1 - \exp(-2\beta)$이고, 작은 쪽 $\frac{p}{2-p}$는 바로 $\tanh\beta$입니다. 변마다 늘 작은 쪽으로 여는 스며들기와 늘 큰 쪽으로 여는 스며들기 사이에 자발 자화가 끼입니다.

두 모형의 전이를 잇는 다리가 생긴 셈입니다. 스며들기에서 무한 덩어리가 생기는 조건을 알면, 스핀이 한쪽으로 쏠리는 온도의 범위를 얻습니다. 평면 격자에서는 임계 확률이 정확히 $\frac{1}{2}$이므로 범위가 숫자로 나옵니다. 아래쪽 끝은 고온 전개로 얻은 것과 같고, 위쪽 끝은 윤곽을 세어 얻은 것보다 낮습니다.

두 확률 $\tanh\beta$와 $1 - \exp(-2\beta)$는 $\beta > 0$이면 서로 다르므로, 이 비교만으로는 임계 역온도의 값이 정해지지 않습니다.

## 증명

:::idea
원점의 자화를 무작위 덩어리 모형의 확률로 바꾸고, 그 모형을 두 스며들기와 비교한 다음 상자를 키운다.
:::

:::hint
$p = 1 - \exp(-2\beta)$이고 $q = 2$일 때 $\dfrac{p}{p + q(1 - p)}$를 계산하여라.
:::

:::proof
**(1)** $\Lambda_n$ 밖에 있고 $\Lambda_n$의 어떤 점과 이웃인 점 전체의 집합을 $W$라 하자. $V = \Lambda_n \cup W$를 꼭짓점 집합으로 하고 적어도 한 끝이 $\Lambda_n$에 드는 $\mathbb{E}^d$의 변 전체를 변 집합으로 하는 그래프를 $G$라 하자. $x \in \Lambda_n$의 격자의 이웃은 모두 $V$에 들고 $x$와 $G$의 변으로 이어지므로, 모든 상호작용이 $\beta$일 때 $G$에서 $\Lambda_n$에 플러스 경계 조건을 준 모형은 격자에서 $\Lambda_n$에 $+$ 경계 조건을 준 모형과 같다. $p = 1 - \exp(-2\beta)$라 하면 [[edwards-sokal-coupling|에드워즈–소칼 결합]]의 (4)에 의해
$$
\langle\sigma_0\rangle^+_{\Lambda_n} = \varphi^W_{G;p,2}(0 \leftrightarrow W)
$$
이다. $0 \leftrightarrow W$는 $G$의 변의 배열의 증가사건이고
$$
\begin{aligned}
\frac{p}{p + 2(1 - p)} &= \frac{p}{2 - p} \\
&= \frac{1 - \exp(-2\beta)}{1 + \exp(-2\beta)} \\
&= \tanh\beta
\end{aligned}
$$
이므로, [[random-cluster-comparison|무작위 덩어리 모형의 비교]]의 (3)에 의해 이 확률은 $G$ 위의 스며들기에서의 $P_{\tanh\beta}(0 \leftrightarrow W)$ 이상이고 $P_p(0 \leftrightarrow W)$ 이하이다.

격자의 배열에서, $G$의 열린 변으로 $0$이 $W$와 이어지는 것은 정확히 $\Lambda_{n+1}$ 안에서 $0$이 $S_{n+1}$과 이어질 때임을 보이자. $W$의 점은 $\Lambda_n$의 점과 한 좌표만 $1$만큼 다르고 $\Lambda_n$에 들지 않으므로 $W \subseteq S_{n+1}$이고, $V \subseteq \Lambda_{n+1}$이다. 따라서 앞의 것이 성립하면 뒤의 것이 성립한다. 거꾸로 $0$에서 $S_{n+1}$로 가는 $\Lambda_{n+1}$ 안의 열린 걸음이 있으면, 이 걸음이 처음으로 $\Lambda_n$에 들지 않게 되는 점은 바로 앞의 점이 $\Lambda_n$에 들므로 $W$의 점이고, 거기까지 지난 변은 모두 $G$의 변이다. 그러므로 $G$ 위의 스며들기에서 $0 \leftrightarrow W$의 확률은 $\theta_{d,n+1}$의 값이다([[bernoulli-percolation|베르누이 스며들기]]의 (1)). 첫째 부등식들을 얻는다.

$n$을 키우면 $\langle\sigma_0\rangle^+_{\Lambda_n}$은 $m^*_d(\beta)$로(자발 자화의 (1)), $\theta_{d,n+1}(p')$은 $\theta_d(p')$으로 수렴하므로(스며들 확률과 임계점의 (2)) 둘째 부등식들을 얻는다.

**(2)** $d \ge 2$이면 $0 < p_c(d) < 1$이다([[bounds-for-critical-probability|임계 확률의 범위]]의 (3)). $\beta > \operatorname{artanh}p_c(d)$이면 $\tanh\beta > p_c(d)$이므로 $m^*_d(\beta) \ge \theta_d(\tanh\beta) > 0$이고, 임계 역온도의 (1)에 의해 $\beta \ge \beta_c(d)$이다. 이런 모든 $\beta$에서 성립하므로 오른쪽 부등식을 얻는다. $0 \le \beta < -\frac{1}{2}\ln(1 - p_c(d))$이면 $1 - \exp(-2\beta) < p_c(d)$이므로 $m^*_d(\beta) \le \theta_d(1 - \exp(-2\beta)) = 0$이고 $\beta \le \beta_c(d)$이다. 왼쪽 부등식을 얻는다.

**(3)** [[harris-kesten-theorem|해리스–케스텐 정리]]의 (2)에 의해 $p_c(2) = \frac{1}{2}$이다. $-\frac{1}{2}\ln\frac{1}{2} = \frac{1}{2}\ln 2$이고 $\operatorname{artanh}\frac{1}{2} = \frac{1}{2}\ln\frac{3/2}{1/2} = \frac{1}{2}\ln 3$이다. $\beta = \frac{1}{2}\ln 2$이면 $1 - \exp(-2\beta) = \frac{1}{2}$이고 같은 정리의 (1)에 의해 $\theta_2\bigl(\frac{1}{2}\bigr) = 0$이므로 $m^*_2(\beta) = 0$이다.
:::

## 예시와 반례

:::example[상자가 점 하나일 때]
$n = 0$이고 $d = 1$이면 $\langle\sigma_0\rangle^+_{\Lambda_0} = \tanh(2\beta)$입니다. $t = \tanh\beta$라 하면 이것은 $\frac{2t}{1 + t^2}$이고 $\theta_{1,1}(t) = 1 - (1 - t)^2 = 2t - t^2$입니다. $p = 1 - \exp(-2\beta) = \frac{2t}{1 + t}$이면 $\theta_{1,1}(p) = 1 - \bigl(\frac{1 - t}{1 + t}\bigr)^2 = \frac{4t}{(1 + t)^2}$입니다. $t = \frac{1}{2}$에서 $\theta_{1,1}(t) = \frac{3}{4}$, $\langle\sigma_0\rangle^+_{\Lambda_0} = \frac{4}{5}$, $\theta_{1,1}(p) = \frac{8}{9}$이고 (1)의 순서와 맞습니다.
:::

:::example[자발 자화의 아래 어림]
$d = 2$이고 $\tanh\beta = \frac{3}{4}$이면 $\beta = \frac{1}{2}\ln 7 \approx 0.973$입니다. 해리스–케스텐 정리의 (3)에 의해 $m^*_2(\beta) \ge \theta_2\bigl(\frac{3}{4}\bigr) \ge 2 - \frac{4}{3} = \frac{2}{3}$입니다.
:::

:::counterexample[두 임계점은 하나의 식으로 옮겨지지 않는다]
스며들기의 임계 확률을 $\tanh\beta = p_c$나 $1 - \exp(-2\beta) = p_c$로 풀면 임계 역온도가 나온다고 생각하면 안 됩니다. (2)는 임계 역온도가 두 해 사이에 있다는 것만 말합니다. $d = 2$에서 두 해는 $\frac{1}{2}\ln 3$과 $\frac{1}{2}\ln 2$로 서로 다르므로 적어도 하나는 임계 역온도가 아닙니다.
:::

## 확인 질문

:::check[1차원에서 (1)은 무엇을 말하는가?]
$\beta \ge 0$이면 $1 - \exp(-2\beta) < 1$이고 $1$차원의 스며들 확률은 $p < 1$에서 $0$이므로 $m^*_1(\beta) = 0$입니다. $1$차원에 자발 자화가 없다는 것이 스며들기에서도 나옵니다.
:::

:::check[평면 격자의 자기쌍대 역온도는 이 범위 안에 있는가?]
있습니다. $\frac{1}{2}\ln(1 + \sqrt{2}) \approx 0.441$이고 $2 < 1 + \sqrt{2} < 3$입니다. 범위 안에 있다는 것이 임계 역온도와 같다는 뜻은 아닙니다.
:::
