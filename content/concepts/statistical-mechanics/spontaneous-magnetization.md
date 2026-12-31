---
title: 자발 자화
title_en: Spontaneous Magnetization
aliases: [자화, 이징 모형의 자화, 플러스 상태의 자화, magnetization, spontaneous magnetisation]
kind: definition
field: statistical-mechanics
msc: ["82B20", "82B26"]
level: undergrad
summary: 플러스 경계 조건의 상자를 끝없이 키웠을 때 가운데 스핀의 기댓값을 자화라 하고, 외부장이 0일 때의 자화를 자발 자화라 한다. 자발 자화는 0 이상 1 미만이고 역온도와 차원에 대하여 줄지 않으며, 1차원에서는 언제나 0이다.
requires: [infinite-volume-spin-correlations, lattice-ising-model, ising-model-on-a-finite-graph, ising-chain-correlations, griffiths-second-inequality, hyperbolic-tangent-and-inverses, examples-of-networks, limit-of-sequence, limits-preserve-inequalities, upper-bound-and-supremum, one-sided-limit, derivative-and-monotonicity]
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.1.2 소절, 성질 (MAG)와 임계 역온도의 정의 (p.5), Exercise 1 (p.5); 1.3.1 소절, Corollary 1.7 (p.12); 1.3.2 소절, Corollary 1.9와 그 뒤의 정의 (p.14)"
    checked: original
    note: "출처는 플러스 경계 조건의 극한에서 원점의 스핀의 기댓값을 자화로 두고 외부장을 두지 않는다. 자화가 역온도에 대하여 줄지 않는다는 것은 유한 그래프에서 Corollary 1.7이다. Exercise 1은 1차원에서 임계 역온도가 무한대임을 보이라는 문제이다. 이 항목은 외부장이 있는 경우의 두 자화를 함께 정하고, 1차원에서는 유한한 상자의 값을 식으로 구한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$d$, $\mathbb{Z}^d$, $\Lambda_n$과 $\langle f \rangle^{\pm}_{\Lambda;\beta,h}$는 [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 것이고, $\langle f \rangle^{\pm}_{\beta,h}$는 [[infinite-volume-spin-correlations|무한 격자의 스핀 상관]]의 극한이다. $\beta$는 $0$ 이상인 실수, $h$는 실수이고 $\sigma_0$은 원점 $0 \in \mathbb{Z}^d$의 스핀이다.

**자화와 자발 자화.**
$$
\begin{aligned}
m^{+}(\beta, h) &= \langle \sigma_0 \rangle^{+}_{\beta,h}, \\
m^{-}(\beta, h) &= \langle \sigma_0 \rangle^{-}_{\beta,h}, \\
m^*(\beta) &= m^{+}(\beta, 0)
\end{aligned}
$$
으로 쓴다. $m^{+}$와 $m^{-}$를 플러스 상태와 마이너스 상태의 **자화**(magnetization), $m^*(\beta)$를 **자발 자화**(spontaneous magnetization)라 한다. $d$를 밝혀야 하면 $m^{\pm}_d$, $m^*_d$로 쓴다.

다음이 성립한다.

1. (자발 자화의 크기) $m^*(\beta)$는 $n$이 $0$ 이상인 정수일 때의 $\langle \sigma_0 \rangle^{+}_{\Lambda_n;\beta,0}$의 하한이고, 이 수열의 극한이다. $0 \le m^*(\beta) \le \tanh(2d\beta) < 1$이고 $m^*(0) = 0$이다.
2. (단조성과 오른쪽 연속) $m^*$는 $[0, \infty)$에서 단조증가하고 모든 점에서 오른쪽 연속이다. $\beta$를 고정하면 $m^{+}(\beta, h)$와 $m^{-}(\beta, h)$는 $h$에 대하여 단조증가하고, $m^{+}(\beta, h)$는 $h$에 대하여 오른쪽 연속이다. $h$가 $0$ 이상으로 고정되어 있으면 $m^{+}(\beta, h)$는 $\beta$에 대하여 단조증가하고 오른쪽 연속이다.
3. (대칭과 비교) 모든 $x \in \mathbb{Z}^d$에서 $\langle \sigma_x \rangle^{\pm}_{\beta,h} = m^{\pm}(\beta, h)$이다. 또
   $$
   \begin{aligned}
   &m^{-}(\beta, h) = -m^{+}(\beta, -h), \\
   &m^{-}(\beta, h) \le m^{+}(\beta, h)
   \end{aligned}
   $$
   이고 $m^{-}(\beta, 0) = -m^*(\beta)$이다. $0 \le h$이면
   $$
   \begin{aligned}
   \tanh h &\le m^{+}(\beta, h) \\
   &\le \tanh(h + 2d\beta)
   \end{aligned}
   $$
   이다. 오른쪽 부등식은 모든 실수 $h$에서 성립한다.
4. (차원) 모든 자연수 $d$와 $\beta \ge 0$에서 $m^*_d(\beta) \le m^*_{d+1}(\beta)$이다.
5. ($1$차원) $d = 1$이면 모든 $\beta \ge 0$에서 $m^*(\beta) = 0$이다. $n$이 $0$ 이상인 정수이고 $t = \tanh\beta$이면
   $$
   \langle \sigma_0 \rangle^{+}_{\Lambda_n;\beta,0} = \frac{2t^{n+1}}{1 + t^{2n+2}}
   $$
   이다.
:::

:::english
Let $\langle f \rangle^\pm_{\Lambda;\beta,h}$ be as in the lattice Ising model and $\langle f \rangle^\pm_{\beta,h}$ the infinite-volume limits, with $\beta \ge 0$ and $h$ real, and let $\sigma_0$ be the spin at the origin $0 \in \mathbb{Z}^d$. Put $m^+(\beta, h) = \langle \sigma_0 \rangle^+_{\beta,h}$, $m^-(\beta, h) = \langle \sigma_0 \rangle^-_{\beta,h}$ and $m^*(\beta) = m^+(\beta, 0)$. We call $m^+$ and $m^-$ the **magnetization** of the plus and the minus state, and $m^*(\beta)$ the **spontaneous magnetization**. If $d$ has to be shown we write $m^\pm_d$, $m^*_d$. The following hold.

1. (Size) $m^*(\beta)$ is the infimum over the integers $n \ge 0$ of $\langle \sigma_0 \rangle^+_{\Lambda_n;\beta,0}$, and the limit of this sequence. $0 \le m^*(\beta) \le \tanh(2d\beta) < 1$ and $m^*(0) = 0$.
2. (Monotonicity and right-continuity) $m^*$ is nondecreasing on $[0, \infty)$ and right-continuous at every point. For fixed $\beta$, $m^+(\beta, h)$ and $m^-(\beta, h)$ are nondecreasing in $h$, and $m^+(\beta, h)$ is right-continuous in $h$. For fixed $h \ge 0$, $m^+(\beta, h)$ is nondecreasing and right-continuous in $\beta$.
3. (Symmetry and comparison) $\langle \sigma_x \rangle^\pm_{\beta,h} = m^\pm(\beta, h)$ for all $x \in \mathbb{Z}^d$. Moreover $m^-(\beta, h) = -m^+(\beta, -h)$, $m^-(\beta, h) \le m^+(\beta, h)$ and $m^-(\beta, 0) = -m^*(\beta)$. If $h \ge 0$, then $\tanh h \le m^+(\beta, h) \le \tanh(h + 2d\beta)$; the right inequality holds for all real $h$.
4. (Dimension) $m^*_d(\beta) \le m^*_{d+1}(\beta)$ for all natural numbers $d$ and $\beta \ge 0$.
5. (One dimension) If $d = 1$, then $m^*(\beta) = 0$ for all $\beta \ge 0$. For every integer $n \ge 0$ and $t = \tanh\beta$, $\langle \sigma_0 \rangle^+_{\Lambda_n;\beta,0} = 2t^{n+1}/(1 + t^{2n+2})$.
:::

## 직관

외부장이 없는 유한한 자석에서 경계도 자유로우면 위와 아래가 똑같으므로 평균 스핀은 $0$입니다. 자발 자화는 다르게 묻습니다. 아주 먼 곳의 스핀을 모두 위로 붙들어 두면 가운데 스핀이 그것을 느끼는가? 붙들어 둔 곳을 끝없이 멀리 보내도 가운데가 위로 기울어 있으면 자발 자화가 양수입니다. 저마다 이웃만 보는 규칙인데도 먼 곳의 소식이 사라지지 않고 전해진 것입니다.

온도가 높으면($\beta$가 작으면) 소식은 몇 걸음 못 가 흐려지고, 온도가 낮으면 이웃끼리 맞추려는 힘이 이깁니다. $m^*$가 $\beta$에 대하여 줄지 않는다는 (2)는 이 두 모습 사이에 경계가 하나뿐이라는 것을 뜻합니다. 차원이 높으면 소식이 돌아갈 길이 늘어나 전해지는 정도가 줄지 않고, 이것이 (4)입니다.

1차원에서는 소식이 한 줄로만 갑니다. 한 걸음마다 $\tanh\beta < 1$이 곱해지므로 아무리 온도가 낮아도 먼 곳의 소식은 사라집니다. (5)의 식이 그것을 그대로 보여 줍니다.

$m^*(\beta) < 1$이라는 것도 뜻이 있습니다. 온도가 아무리 낮아도 이웃 $2d$개가 모두 위를 보는 자리에서조차 아래를 볼 확률이 남아 있습니다.

## 증명

:::idea
대부분은 유한한 상자의 부등식에서 극한을 취한 것이다. (4)는 $d + 1$차원 상자의 가운데 층만 남기면 $d$차원 상자가 된다는 것과 그리피스의 둘째 부등식이다. (5)는 한 줄로 이어진 모형의 계산이다.
:::

:::hint
(4)에서 층 밖의 점을 지우면 스핀의 기댓값은 늘지 않는다. 남은 층의 외부장을 $d$차원의 플러스 경계 조건과 견주어라.
:::

:::proof
격자 위의 이징 모형과 경계 조건의 번호는 "격자 (n)", 무한 격자의 스핀 상관의 번호는 "극한 (n)"으로 쓴다. $\sigma_0$은 증가함수이다.

**(1)** 극한 (2)의 (ii)에 의해 $m^*(\beta)$는 $0$을 포함하는 모든 유한집합 $\Lambda$에 걸친 하한이고, 그런 $\Lambda$는 어떤 $\Lambda_n$에 포함되며 값은 영역에 대하여 줄어들므로 $\Lambda_n$만의 하한과 같다. 극한 (5)에 의해 $0 \le m^*(\beta)$이다. $\Lambda_0 = \{0\}$에서 외부장은 $2d\beta$이므로 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (4)의 (iii)에 의해 $m^*(\beta) \le \tanh(2d\beta)$이고, $\tanh$의 값은 $1$보다 작다([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (3)). $\beta = 0$이면 두 부등식에서 $m^*(0) = 0$이다.

**(2)** $\beta$에 대한 단조성은 극한 (5), $h$에 대한 단조성은 극한 (3)의 (ii), 오른쪽 연속은 극한 (6)이다. $m^*$는 $h = 0$인 경우이다.

**(3)** 첫 식은 극한 (2)의 (iii)을 $A = \{0\}$, $a = x$에 쓴 것이다. 둘째와 셋째는 극한 (3)의 (iii), (ii)이고, $h = 0$으로 두면 $m^{-}(\beta, 0) = -m^*(\beta)$이다. 모든 실수 $h$에서 $m^{+}(\beta, h) \le \langle \sigma_0 \rangle^{+}_{\Lambda_0;\beta,h} = \tanh(h + 2d\beta)$이다. $0 \le h$이면 극한 (5)에 의해 $\beta$를 $0$으로 낮출 때 값이 늘지 않고, 격자 (3)에 의해 $m^{+}(0, h) = \tanh h$이다.

**(4)** $n \ge 0$이라 하고 $\Lambda$를 $\mathbb{Z}^{d+1}$의 상자 $\Lambda_n$, $H = \{x \in \Lambda : x(d + 1) = 0\}$이라 하자. 마지막 좌표를 떼면 $H$는 $\mathbb{Z}^d$의 상자 $\Lambda_n$과 일대일로 대응하고 $G_{\Lambda}[H]$의 변은 $\mathbb{Z}^d$의 상자의 변과 대응한다. $\mathbb{Z}^{d+1}$의 플러스 경계 조건에서 $x \in H$의 외부장은 $\Lambda$ 밖에 있는 $x$의 이웃의 개수의 $\beta$배이다. 이 이웃 가운데 마지막 좌표가 $0$인 것은 $\mathbb{Z}^d$의 상자 밖에 있는 이웃과 대응하므로, 이 외부장은 $\mathbb{Z}^d$의 상자의 플러스 경계 조건의 외부장 이상이다. 모든 상호작용과 외부장이 $0$ 이상이므로 [[griffiths-second-inequality|그리피스의 둘째 부등식]]의 (4)의 (i)과 (ii)에 의해 $d$차원 상자의 $\langle \sigma_0 \rangle^{+}_{\Lambda_n}$은 $d + 1$차원 상자의 $\langle \sigma_0 \rangle^{+}_{\Lambda_n}$ 이하이다. $n$을 키운다.

**(5)** $\mathbb{Z}^1$의 점 $x$를 정수 $x(1)$로 쓰면 $\Lambda_n = \{-n, \dots, n\}$이고 $G_{\Lambda_n}$은 이 점들이 한 줄로 이어진 그래프이다. 플러스 경계 조건의 외부장은 $n \ge 1$이면 $-n$과 $n$에서 $\beta$, 다른 점에서 $0$이고, $n = 0$이면 $2\beta$이다. 이것이 [[ising-chain-correlations|1차원 이징 모형의 상관]]의 (4)의 모형이므로 진술의 식이 성립하고, $n$이 커지면 값은 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[1차원의 수]
$\beta = 1$이면 $t = \tanh 1$은 약 $0.7616$이고, (5)의 식에서 $n = 1$이면 약 $0.868$, $n = 5$이면 약 $0.376$, $n = 20$이면 약 $0.0066$입니다. 작은 상자에서는 플러스 경계 조건의 영향이 크지만 상자를 키우면 사라집니다.
:::

:::counterexample[유한한 상자 하나로는 자발 자화를 알 수 없다]
$\beta > 0$이면 모든 $n$에서 $\langle \sigma_0 \rangle^{+}_{\Lambda_n;\beta,0} > 0$입니다. $d = 1$에서 (5)의 식이 그 예입니다. 그런데도 $m^*(\beta) = 0$입니다. 자발 자화가 양수라는 것은 이 수들이 양수라는 것이 아니라, 모든 $n$에서 하나의 양수보다 크거나 같다는 것입니다.
:::

## 확인 질문

:::check[외부장이 0이고 자유 경계 조건인 상자에서 시작하면 왜 자발 자화를 볼 수 없는가?]
스핀을 모두 뒤집는 대칭 때문에 모든 상자에서 $\langle \sigma_0 \rangle^{\mathrm{f}}_{\Lambda_n;\beta,0} = 0$이고 극한도 $0$입니다. 경계 조건이나 작은 외부장으로 대칭을 깨뜨린 뒤 그 흔적이 남는지를 보아야 합니다.
:::

:::check[어떤 역온도에서 자발 자화가 양수이면 더 큰 역온도에서는 어떤가?]
(2)에 의해 $m^*$는 단조증가하므로 더 큰 역온도에서도 양수입니다. 거꾸로 어떤 $\beta$에서 $m^*(\beta) = 0$이면 $0$ 이상이고 $\beta$보다 작은 모든 역온도에서 $0$입니다.
:::
