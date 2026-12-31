---
title: 스며들 확률과 임계점
title_en: Percolation Probability and the Critical Point
aliases: [임계 확률, 스며들 확률, 임계점, critical probability, percolation probability, percolation threshold]
kind: theorem
field: statistical-mechanics
msc: ["60K35", "82B43"]
level: undergrad
summary: 원점의 덩어리가 무한할 확률 θ(p) 는 p 가 커질 때 줄지 않고 오른쪽에서 연속이다. 따라서 그 아래에서는 0 이고 그 위에서는 양수인 임계 확률이 정해진다. 차원이 커지면 임계 확률은 커지지 않고, 1차원의 임계 확률은 1 이다.
requires: [discrete-probability-space, bernoulli-percolation, independent-coordinates-and-transfer, path-space-over-countable-times, set-algebra-probability, events-with-determined-probability, monotone-convergence-theorem, limits-preserve-inequalities, upper-bound-and-supremum, least-upper-bound-property, continuous-function, power-of-a-real-number, geometric-sequence-limit, limit-of-sum-and-product, order-properties-of-reals]
proof: full
sources:
  - ref: duminil-copin-tassion-percolation-zd
    loc: "1절 Phase transition, p̃_c 다음에 놓인 p_c 의 정의식, p.2"
    checked: original
    note: "p_c 를 θ(p) = 0 인 p 의 상한으로 정하는 것이 출처의 정의와 같다. 출처는 θ 가 늘어나는 함수라는 것을 따로 적지 않고 쓴다."
  - ref: bollobas-riordan-harris-kesten
    loc: "1절 Introduction, p.2"
    checked: original
    note: "평면 격자에서 θ(p) 가 늘어나는 함수이므로 임계 확률이 있다고 적는다. 출처는 임계 확률을 θ(p) > 0 인 p 의 하한으로 정하고 p_H 로 쓴다. θ(1) = 1 이므로 (3)에 의해 두 정의는 같은 수를 준다. 늘어난다는 것은 쉽게 알 수 있다고만 적혀 있고, 여기서는 변마다 세 상태를 주는 확률로 증명한다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.3.1절, p.11 의 첫 문단"
    checked: original
    note: "출처는 변마다 [0, 1] 의 균등한 확률변수를 하나씩 두어 p 가 다른 두 베르누이 스며들기를 한 확률공간에 놓는다. (1)의 증명은 같은 발상을 상태가 셋인 확률로 쓴 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
격자 $(\mathbb{Z}^d, \mathbb{E}^d)$, $\Lambda_n$, $S_n$, 배열, $P_p$, 덩어리 $C(x)$, 사건 $\{0 \leftrightarrow S_n\}$과 $\{0 \leftrightarrow \infty\}$, 증가사건은 [[bernoulli-percolation|베르누이 스며들기]]의 것이다. $d$는 자연수, $n$은 $0$ 이상인 정수이고 $p$는 $0 \le p \le 1$인 실수이다. $d$차원 격자에서
$$
\begin{gathered}
\theta_{d,n}(p) = P_p(0 \leftrightarrow S_n), \\
\theta_d(p) = P_p(0 \leftrightarrow \infty)
\end{gathered}
$$
로 쓰고, $\theta_d(p)$를 $d$차원 격자의 **스며들 확률**(percolation probability)이라 한다. $d$가 정해져 있으면 $\theta_n(p)$, $\theta(p)$로 쓴다.

1. (변을 더 열기) $(V, E)$가 바탕 그래프이고 $\mathcal{A}$가 $E$의 유한 부분집합으로 정해지는 증가사건이면, $0 \le p \le p' \le 1$일 때 $P_p(\mathcal{A}) \le P_{p'}(\mathcal{A})$이다. 특히 $\theta_{d,n}$은 연속이고 단조증가하는 함수이다.
2. (스며들 확률) $\theta_{d,n}(p)$는 $n$에 대하여 단조감소하고 $\theta_d(p) = \inf_{n \ge 0} \theta_{d,n}(p)$이다. $\theta_d$는 단조증가하고 $\theta_d(0) = 0$, $\theta_d(1) = 1$이며, $0 \le p < 1$인 모든 $p$에서 $\lim_{p' \to p^+} \theta_d(p') = \theta_d(p)$이다.
3. (임계 확률) 집합 $\{p \in [0, 1] : \theta_d(p) = 0\}$은 $0$을 원소로 갖고, 그 상한
   $$
   \begin{aligned}
   &p_c(d) \\
   &\quad = \sup\{p \in [0, 1] : \theta_d(p) = 0\}
   \end{aligned}
   $$
   을 $d$차원 격자의 **임계 확률**(critical probability)이라 한다. $0 \le p < p_c(d)$이면 $\theta_d(p) = 0$이고, $p_c(d) < p \le 1$이면 $\theta_d(p) > 0$이다.
4. (차원) $\theta_{d,n}(p) \le \theta_{d+1,n}(p)$이고 $\theta_d(p) \le \theta_{d+1}(p)$이다. 따라서 $p_c(d + 1) \le p_c(d)$이다.
5. ($1$차원) 모든 $n \ge 0$에서 $\theta_{1,n}(p) = 1 - (1 - p^n)^2$이다. $0 \le p < 1$이면 $\theta_1(p) = 0$이고, $p_c(1) = 1$이다.
:::

:::english
The lattice $(\mathbb{Z}^d, \mathbb{E}^d)$, $\Lambda_n$, $S_n$, configurations, $P_p$, the cluster $C(x)$, the events $\{0 \leftrightarrow S_n\}$ and $\{0 \leftrightarrow \infty\}$, and increasing events are those of the entry on Bernoulli percolation. Here $d$ is a natural number, $n$ is an integer with $n \ge 0$, and $p$ is a real number with $0 \le p \le 1$. In the $d$-dimensional lattice write
$$
\begin{gathered}
\theta_{d,n}(p) = P_p(0 \leftrightarrow S_n), \\
\theta_d(p) = P_p(0 \leftrightarrow \infty),
\end{gathered}
$$
and call $\theta_d(p)$ the **percolation probability** of the $d$-dimensional lattice. When $d$ is fixed we write $\theta_n(p)$, $\theta(p)$.

1. (Opening more edges) If $(V, E)$ is an underlying graph and $\mathcal{A}$ is an increasing event determined by a finite subset of $E$, then $P_p(\mathcal{A}) \le P_{p'}(\mathcal{A})$ for $0 \le p \le p' \le 1$. In particular $\theta_{d,n}$ is a continuous increasing function.
2. (Percolation probability) $\theta_{d,n}(p)$ is decreasing in $n$ and $\theta_d(p) = \inf_{n \ge 0} \theta_{d,n}(p)$. The function $\theta_d$ is increasing, $\theta_d(0) = 0$, $\theta_d(1) = 1$, and $\lim_{p' \to p^+} \theta_d(p') = \theta_d(p)$ for every $p$ with $0 \le p < 1$.
3. (Critical probability) The set $\{p \in [0, 1] : \theta_d(p) = 0\}$ contains $0$, and its supremum
   $$
   \begin{aligned}
   &p_c(d) \\
   &\quad = \sup\{p \in [0, 1] : \theta_d(p) = 0\}
   \end{aligned}
   $$
   is called the **critical probability** of the $d$-dimensional lattice. If $0 \le p < p_c(d)$, then $\theta_d(p) = 0$; if $p_c(d) < p \le 1$, then $\theta_d(p) > 0$.
4. (Dimension) $\theta_{d,n}(p) \le \theta_{d+1,n}(p)$ and $\theta_d(p) \le \theta_{d+1}(p)$. Hence $p_c(d + 1) \le p_c(d)$.
5. (Dimension $1$) $\theta_{1,n}(p) = 1 - (1 - p^n)^2$ for every $n \ge 0$. If $0 \le p < 1$, then $\theta_1(p) = 0$, and $p_c(1) = 1$.
:::

## 직관

변마다 $0$과 $1$ 사이의 수를 하나씩 아무렇게나 뽑아 적어 두었다고 생각해 봅시다. 문턱 $p$보다 작은 수가 적힌 변만 열면 변마다 열릴 확률이 $p$입니다. 문턱을 올리면 열린 변은 그대로 있고 새 변이 더 열릴 뿐입니다. 그래서 물이 닿는 곳은 넓어지기만 하고, $\theta(p)$는 줄지 않습니다. 증명은 두 문턱 $p \le p'$만 견주면 되므로, 수를 뽑는 대신 변마다 "둘 다 열림, 뒤의 것만 열림, 둘 다 닫힘"의 세 상태를 줍니다.

줄지 않는 함수가 $0$에서 $0$이고 $1$에서 $1$이면, $0$인 구간이 끝나는 자리가 있습니다. 그 자리가 임계 확률입니다. (3)은 $p_c$에서 $\theta$의 값이 얼마인지는 말하지 않습니다. 오른쪽에서 연속이라는 (2)도 $\theta(p_c)$가 $0$인지 양수인지는 알려 주지 않습니다.

$1$차원에서는 한 변만 닫혀도 길이 끊어지므로 모든 변이 열리지 않는 한 스며들지 않습니다. $2$차원부터는 막힌 곳을 돌아가는 길이 있어 같은 논증이 통하지 않습니다.

## 증명

:::idea
두 확률 $p \le p'$의 스며들기를 한 확률공간 위에 함께 놓는다. 오른쪽 연속은 연속이고 단조증가하는 함수들의 하한이 갖는 성질이다.
:::

:::hint
변마다 상태 $0$, $1$, $2$를 확률 $1 - p'$, $p' - p$, $p$로 줍니다. 상태가 $2$인 변만 연 배열과 $1$ 이상인 변을 연 배열을 견주어 봅니다.
:::

:::hint
$\varepsilon > 0$이면 $\theta_n(p) < \theta(p) + \varepsilon$인 $n$이 있습니다. 이 $n$을 고정하고 $\theta_n$의 연속을 씁니다.
:::

:::proof
**(1)** $\mathcal{A} = [W]_F$이고 $F$가 유한집합이라 하자. $\rho(0) = 1 - p'$, $\rho(1) = p' - p$, $\rho(2) = p$는 $0$ 이상이고 합이 $1$이므로 $(\{0, 1, 2\}, \rho)$는 이산 확률공간이다. $\{0, 1, 2\}^F$에 [[independent-coordinates-and-transfer|독립인 좌표]]의 (1)의 확률 $Q$를 준다. $v \in \{0, 1, 2\}^F$에 대하여 $e \in F$에서의 값을 다음과 같이 정한다. $v(e) = 2$이면 $\alpha_v(e) = 1$이고 아니면 $\alpha_v(e) = 0$이다. $v(e) \ge 1$이면 $\beta_v(e) = 1$이고 아니면 $\beta_v(e) = 0$이다. $u \in \{0, 1\}^F$에 대하여, $\alpha_v = u$라는 것은 $u(e) = 1$인 $e$에서 $v(e) \in \{2\}$, $u(e) = 0$인 $e$에서 $v(e) \in \{0, 1\}$이라는 것이다. $e$마다 이 조건은 변 $e$ 하나로 정해지고 확률이 $p$ 또는 $1 - p$이므로, 독립인 좌표의 (1)의 (ii)에 의해 $Q(\alpha_v = u) = p^{o(u)}(1 - p)^{|F| - o(u)}$이다. 같은 까닭으로 $Q(\beta_v = u) = p'^{\,o(u)}(1 - p')^{|F| - o(u)}$이다. $W$의 원소에 대해 더하면 베르누이 스며들기의 (1)에 의해 $Q(\alpha_v \in W) = P_p(\mathcal{A})$, $Q(\beta_v \in W) = P_{p'}(\mathcal{A})$이다. 모든 $v$에서 $\alpha_v \le \beta_v$이므로 베르누이 스며들기의 (6)에 의해 $\alpha_v \in W$이면 $\beta_v \in W$이다. 확률의 단조성으로 결론을 얻는다. $\{0 \leftrightarrow S_n\}$은 유한 개의 변으로 정해지는 증가사건이고(베르누이 스며들기의 (4)의 (ii)), 확률은 $p$의 연속함수이다(그 (1)).

**(2)** 단조감소와 극한은 베르누이 스며들기의 (5)의 (ii)이고, 극한은 [[monotone-convergence-theorem|단조수렴정리]]에 의해 하한이다. $p \le p'$이면 모든 $n$에서 $\theta_n(p) \le \theta_n(p')$이므로 극한에서 $\theta(p) \le \theta(p')$이다. $n \ge 1$이면 $0 \leftrightarrow S_n$일 때 $0$에 붙은 변 가운데 열린 것이 있다. $p = 0$이면 유한 개의 변이 모두 닫혀 있을 확률이 $1$이므로 $\theta_n(0) = 0$이고 $\theta(0) = 0$이다. $p = 1$이면 $\Lambda_n$ 안의 변이 모두 열려 있을 확률이 $1$이고 그때 $0 \leftrightarrow S_n$이므로 $\theta_n(1) = 1$이고 $\theta(1) = 1$이다.

$0 \le p < 1$이고 $\varepsilon > 0$이라 하자. 하한의 뜻에 의해 $\theta_n(p) < \theta(p) + \varepsilon$인 $n$이 있다. $\theta_n$이 $p$에서 연속이므로 $\delta > 0$이 있어 $p < p' < p + \delta$, $p' \le 1$이면 $\theta_n(p') < \theta(p) + \varepsilon$이다. 이런 $p'$에서
$$
\begin{aligned}
\theta(p) &\le \theta(p') \le \theta_n(p') \\
&< \theta(p) + \varepsilon
\end{aligned}
$$
이다. 따라서 오른쪽 극한이 $\theta(p)$이다.

**(3)** $\theta(0) = 0$이고 집합이 $1$을 상계로 가지므로 상한이 있다. $p < p_c$이면 상한의 뜻에 의해 $p < p'$이고 $\theta(p') = 0$인 $p'$이 있고, (2)에 의해 $0 \le \theta(p) \le \theta(p') = 0$이다. $p > p_c$이면 $p$는 그 집합의 원소가 아니므로 $\theta(p) \ne 0$이고, 확률은 $0$ 이상이므로 $\theta(p) > 0$이다.

**(4)** $x \in \mathbb{Z}^d$에 대하여 $\iota(x) \in \mathbb{Z}^{d+1}$을 $1 \le i \le d$에서 값이 $x(i)$, $d + 1$에서 값이 $0$인 원소라 하자. $\|\iota(x) - \iota(y)\|_1 = \|x - y\|_1$이고 $\|\iota(x)\|_\infty = \|x\|_\infty$이다. 따라서 $\iota$는 $\mathbb{Z}^d$의 $\Lambda_n$ 안의 변들을 $\mathbb{Z}^{d+1}$의 $\iota(\Lambda_n)$ 안의 변들에 하나씩 대응시키고, $\iota(S_n) \subseteq S_n$이다. 베르누이 스며들기의 (3)을 이 대응에 쓰면 $\theta_{d,n}(p)$는 $\mathbb{Z}^{d+1}$에서 $0$이 $\iota(\Lambda_n)$ 안에서 $\iota(S_n)$과 이어질 확률이다. 이 사건은 $\{0 \leftrightarrow S_n\}$에 포함되므로(그 (4)의 (ii)) $\theta_{d,n}(p) \le \theta_{d+1,n}(p)$이다. 극한에서 $\theta_d \le \theta_{d+1}$이고, $\theta_{d+1}(p) = 0$이면 $\theta_d(p) = 0$이므로 상한을 견주면 $p_c(d + 1) \le p_c(d)$이다.

**(5)** $n \ge 1$이라 하자. $\mathbb{Z}^1$의 $\Lambda_n$은 $-n$부터 $n$까지의 점이 한 줄로 놓인 것이다. $0$에서 $n$으로 가는 걸음은 $1 \le i \le n$인 모든 $i$에서 $i - 1$과 $i$를 잇는 변을 지나므로, $0$이 $n$과 이어지는 것은 정확히 이 $n$개의 변이 모두 열려 있을 때이고 그 확률은 $p^n$이다. $-n$에 대해서도 같다. 두 사건은 서로소인 변의 집합으로 정해지므로 독립이고, 둘 다 일어나지 않을 확률은 $(1 - p^n)^2$이다. $n = 0$이면 두 쪽이 모두 $1$이다. $0 \le p < 1$이면 $p^n$은 $0$으로 수렴하므로([[geometric-sequence-limit|등비수열의 극한]]) $\theta_1(p) = 0$이고, 따라서 $p_c(1) = 1$이다.
:::

## 예시와 반례

:::example[2차원의 첫 어림]
$d = 2$이면 $\theta_2(p) \le \theta_{2,1}(p) = 1 - (1 - p)^4$입니다. $p = \frac{1}{10}$이면 오른쪽은 $1 - \frac{6561}{10000} = \frac{3439}{10000}$입니다. $n$을 키우면 상계는 커지지 않습니다. 그러나 정해진 $n$에서 얻는 상계는 $p > 0$이면 늘 양수여서, $\theta_2(p) = 0$을 보이려면 $n$을 끝없이 키워야 합니다.
:::

:::counterexample[1차원에서 왼쪽 극한과 값이 다른 곳]
$\theta_1$은 $p < 1$에서 $0$이고 $p = 1$에서 $1$입니다. 연속함수 $\theta_{1,n}$들의 하한이지만 $1$에서 왼쪽 극한 $0$이 값 $1$과 다릅니다. (2)가 오른쪽 극한만 말하는 데에는 이런 까닭이 있습니다. 이 예에서는 임계 확률에서의 값 $\theta_1(p_c(1))$이 $1$입니다.
:::

## 확인 질문

:::check[1차원에서 p = 9/10 이면 원점이 거리 20 인 점과 이어질 확률은 대략 얼마일까요?]
$\left(\frac{9}{10}\right)^{20}$은 약 $0.1216$이고, $1 - (1 - 0.1216)^2$은 약 $0.228$입니다. 변이 열릴 확률이 꽤 커도 거리에 따라 지수적으로 줄어듭니다.
:::

:::check[증가사건이라는 조건이 없으면 (1)은 어디에서 막힐까요?]
$\alpha_v \in W$에서 $\beta_v \in W$를 얻는 단계입니다. 예를 들어 "변 $e$가 닫혀 있다"는 사건에서는 $\alpha_v(e) = 0$, $\beta_v(e) = 1$일 수 있고, 확률 $1 - p$는 $p$가 커지면 줄어듭니다.
:::
