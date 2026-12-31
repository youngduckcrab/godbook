---
title: 고온에서 자화의 소멸
title_en: Vanishing Magnetization at High Temperature
aliases: [고온에서 자화의 소멸, 상관의 지수 감소, high-temperature decay, absence of spontaneous magnetization, exponential decay of correlations]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "82B26"]
level: undergrad
summary: d차원 격자의 이징 모형에서 (2d−1)·tanh β 가 1보다 작으면, 바깥의 스핀을 모두 +1 로 두어도 원점의 스핀의 평균은 상자가 커질 때 지수적으로 0으로 간다. 자발 자화는 0이고, 두 스핀의 상관도 거리에 대하여 지수적으로 작다.
requires: [lattice-ising-model, infinite-volume-spin-correlations, spontaneous-magnetization, high-temperature-expansion, ising-boundary-monotonicity, degree-and-handshake-lemma, components-of-a-graph, walk-and-path-in-a-graph, weighted-network, examples-of-networks, geometric-series, hyperbolic-tangent-and-inverses, subgraph]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "4.2절, 식 (4.3), p.40; 1.1.2 소절의 지수 감소의 정의 (EXP_β)와 Exercise 1, p.5"
    checked: original
    note: "출처는 고온 전개로 상관을 짝수 부분그래프의 비로 적는다 (4.3). 이 항목은 그 비의 분자에 있는 변 집합에서 경로 하나를 떼어 내어 상관을 어림하고, (2)는 β 가 작을 때 (EXP_β)가 성립한다는 것이다. 출처는 β < β_c 인 모든 β 에서의 지수 감소를 2장에서 무작위 덩어리 모형으로 다룬다. d = 1 일 때 자발 자화가 없다는 것은 출처의 Exercise 1 에도 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
격자 $\mathbb{Z}^d$, $\|x\|_1$, 이웃은 [[examples-of-networks|회로망의 예]]의 것이고, 상자 $\Lambda_n$, 변 집합 $\mathbb{E}^d$, 격자 위의 이징 모형과 $+$ 경계 조건, 자유 경계 조건은 [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 것이다. 자발 자화 $m^*(\beta)$는 [[spontaneous-magnetization|자발 자화]], 무한 격자의 상관 $\langle\sigma_A\rangle^{\mathrm f}$는 [[infinite-volume-spin-correlations|무한 격자의 스핀 상관]]의 것이다. $d$는 자연수이고 외부장은 $0$이다. $\beta \ge 0$이
$$
q = (2d - 1)\tanh\beta < 1
$$
을 만족한다고 하자. 다음이 성립한다.

1. ($+$ 경계 조건) $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   0 &\le \langle\sigma_0\rangle^+_{\Lambda_n} \\
   &\le \sum_{\ell = n+1}^{\infty} 2d(2d - 1)^{\ell-1}(\tanh\beta)^\ell \\
   &= \frac{2d}{2d - 1}\cdot\frac{q^{n+1}}{1 - q}
   \end{aligned}
   $$
   이다. 따라서 $m^*(\beta) = 0$이다.
2. (자유 경계 조건) $x \in \Lambda_n$이면
   $$
   0 \le \langle\sigma_0\sigma_x\rangle^{\mathrm f}_{\Lambda_n} \le \frac{2d}{2d - 1}\cdot\frac{q^{\|x\|_1}}{1 - q}
   $$
   이다. 모든 $x \in \mathbb{Z}^d$에서 $\langle\sigma_0\sigma_x\rangle^{\mathrm f}$도 같은 부등식을 만족한다.
3. ($1$차원) $d = 1$이면 $q = \tanh\beta$이므로 가정 $q < 1$은 모든 $\beta \ge 0$에서 성립하고, (1)과 (2)를 언제나 쓸 수 있다.
:::

:::english
The lattice $\mathbb{Z}^d$, $\|x\|_1$, neighbours, the boxes $\Lambda_n$, the edge set $\mathbb{E}^d$, the Ising model on the lattice with $+$ and free boundary conditions, the spontaneous magnetization $m^*(\beta)$ and the infinite-lattice correlations $\langle\sigma_A\rangle^{\mathrm f}$ are as defined earlier. Let $d$ be a natural number and let the external field be $0$. Suppose that $\beta \ge 0$ satisfies
$$
q = (2d - 1)\tanh\beta < 1.
$$
The following hold.

1. ($+$ boundary condition) For every integer $n \ge 0$
   $$
   \begin{aligned}
   0 &\le \langle\sigma_0\rangle^+_{\Lambda_n} \\
   &\le \sum_{\ell = n+1}^{\infty} 2d(2d - 1)^{\ell-1}(\tanh\beta)^\ell \\
   &= \frac{2d}{2d - 1}\cdot\frac{q^{n+1}}{1 - q}.
   \end{aligned}
   $$
   Hence $m^*(\beta) = 0$.
2. (Free boundary condition) If $x \in \Lambda_n$, then
   $$
   0 \le \langle\sigma_0\sigma_x\rangle^{\mathrm f}_{\Lambda_n} \le \frac{2d}{2d - 1}\cdot\frac{q^{\|x\|_1}}{1 - q}.
   $$
   For every $x \in \mathbb{Z}^d$ the correlation $\langle\sigma_0\sigma_x\rangle^{\mathrm f}$ satisfies the same inequality.
3. (Dimension one) If $d = 1$, then $q = \tanh\beta$, so the assumption $q < 1$ holds for every $\beta \ge 0$ and (1) and (2) always apply.
:::

## 직관

바깥의 스핀을 모두 $+1$로 붙들어 두면 원점의 스핀도 $+1$ 쪽으로 조금 기웁니다. 이 영향은 이웃에서 이웃으로 전해져야 원점에 닿습니다. 변 하나를 지날 때마다 영향에 $\tanh\beta$가 곱해지고, 길이가 $\ell$인 길은 많아야 $2d(2d - 1)^{\ell-1}$개입니다. 길의 수가 느는 것보다 영향이 주는 것이 빠르면, 곧 $(2d - 1)\tanh\beta < 1$이면, 먼 경계의 영향은 원점에 남지 않습니다.

이 그림을 그대로 증명으로 옮기는 것이 고온 전개입니다. 원점의 스핀의 평균을 변 집합의 합의 비로 적으면, 분자에 나오는 변 집합은 모두 원점에서 상자 밖으로 나가는 길을 포함합니다.

조건이 깨지면 이 정리는 아무 말도 하지 않습니다. $2$차원에서 조건은 $\tanh\beta < \frac{1}{3}$이고, 조건이 깨지는 $\beta$ 가운데에도 자발 자화가 $0$인 것이 있을 수 있습니다.

## 증명

:::idea
차수가 홀수인 점이 원점뿐인 변 집합에는 원점에서 밖으로 나가는 경로가 들어 있다. 경로를 떼어 내면 분모에 나오는 변 집합이 남는다. 경로를 고르지 않고 모든 경로에 대하여 더한다.
:::

:::hint
유한 그래프에서 차수가 홀수인 꼭짓점은 짝수 개이다. 원점과 이어진 점들만으로 된 그래프에 이것을 써라.
:::

:::hint
경로 $\gamma$를 고정하면, $\gamma$를 포함하는 $D$를 $D - \gamma$로 보내는 함수는 단사이다.
:::

:::proof
$t = \tanh\beta$라 하면 $0 \le t < 1$이다. 격자의 변의 집합 $D$와 점 $x$에 대하여 $x$에 붙은 $D$의 변의 개수를 $\deg_D(x)$로 쓴다.

*경로의 개수.* $\ell \ge 1$이라 하자. 원점에서 출발하는 길이 $\ell$인 [[weighted-network|단순 경로]]는 첫 걸음이 $2d$가지이고, 그 뒤의 걸음은 바로 앞의 점으로 돌아가지 않으므로 많아야 $2d - 1$가지이다. 따라서 많아야 $2d(2d - 1)^{\ell-1}$개이다.

**(1)** 양 끝이 $\Lambda_n$에 드는 변의 집합을 $E = \mathbb{E}_{\Lambda_n}$, 한 끝만 $\Lambda_n$에 드는 변의 집합을 $B = \delta(\Lambda_n)$이라 하고, $b \in B$의 $\Lambda_n$에 드는 끝을 $p(b)$라 하자. $+$ 경계 조건은 $x \in \Lambda_n$에 외부장 $\sum_{b \in B,\,p(b) = x}\beta$를 준 것이다. [[high-temperature-expansion|고온 전개]]의 (3)를 $J_e = L_b = \beta$로 쓰면
$$
\langle\sigma_0\rangle^+_{\Lambda_n} = \frac{\sum_{D \in \mathcal{D}_0} t^{|D|}}{\sum_{D \in \mathcal{D}_\emptyset} t^{|D|}}
$$
이다. 여기서 $\mathcal{D}_0$은 $\Lambda_n$의 점 가운데 $\deg_D(x)$가 홀수인 것이 $0$뿐인 $D \subseteq E \cup B$ 전체의 집합이고, $\mathcal{D}_\emptyset$은 그런 점이 없는 $D$ 전체의 집합이다. 분모는 $D = \emptyset$의 항 $1$ 이상이고 모든 항이 $0$ 이상이므로 $0 \le \langle\sigma_0\rangle^+_{\Lambda_n}$이다.

$D \in \mathcal{D}_0$이라 하자. 그래프 $(\Lambda_n, D \cap E)$에서 $0$의 연결 성분을 $C$라 하자. $B \cap D$의 변 가운데 $C$의 점에 붙은 것이 없다면, $C$의 점의 차수는 $D$에서와 유도 부분그래프 $(\Lambda_n, D \cap E)[C]$에서가 같다. 그러면 이 그래프에서 차수가 홀수인 꼭짓점이 $0$ 하나뿐이고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (3)의 (ii)에 어긋난다. 따라서 $p(b) \in C$인 $b \in B \cap D$가 있다. $0$에서 $p(b)$로 가는 $D \cap E$의 경로에 $b$를 이으면, 마지막 점만 $\Lambda_n$ 밖에 있고 지나는 변이 모두 $D$에 드는 단순 경로를 얻는다.

원점에서 출발하고 마지막 점만 $\Lambda_n$ 밖에 있는 단순 경로 전체의 집합을 $\Pi$라 하고, $\gamma \in \Pi$의 길이를 $|\gamma|$로 쓴다. 한 걸음에 성분은 많아야 $1$만큼 변하고 마지막 점에는 절댓값이 $n + 1$ 이상인 성분이 있으므로 $|\gamma| \ge n + 1$이다. 또 $\Lambda_n$이 유한집합이므로 $\Pi$는 유한집합이다. $\gamma$가 지나는 변의 집합도 $\gamma$로 쓰면, 위에서 본 것에 의해
$$
\sum_{D \in \mathcal{D}_0}t^{|D|} \le \sum_{\gamma \in \Pi}\ \sum_{\substack{D \in \mathcal{D}_0 \\ \gamma \subseteq D}}t^{|D|}
$$
이다. $\gamma \in \Pi$이고 $\gamma \subseteq D \in \mathcal{D}_0$이라 하자. $\Lambda_n$의 점 가운데 $\deg_\gamma(x)$가 홀수인 것은 시작점 $0$뿐이므로 $D - \gamma \in \mathcal{D}_\emptyset$이고 $t^{|D|} = t^{|\gamma|}t^{|D - \gamma|}$이다. $\gamma$를 고정하면 $D$를 $D - \gamma$로 보내는 함수는 단사이다. 따라서
$$
\begin{aligned}
\sum_{D \in \mathcal{D}_0}t^{|D|} &\le \sum_{\gamma \in \Pi}t^{|\gamma|}\sum_{D' \in \mathcal{D}_\emptyset}t^{|D'|}
\end{aligned}
$$
이고 $\langle\sigma_0\rangle^+_{\Lambda_n} \le \sum_{\gamma \in \Pi}t^{|\gamma|}$이다. 경로를 길이로 나누어 세면 이 합은 $\ell \ge n + 1$에 대한 $2d(2d - 1)^{\ell-1}t^\ell$의 합 이하이다. 이 [[geometric-series|등비급수]]의 공비는 $q$이고 $0 \le q < 1$이므로 수렴하고, 합은 $\frac{2d}{2d-1}\cdot\frac{q^{n+1}}{1 - q}$이다. $n$이 커지면 이것은 $0$으로 가므로 자발 자화의 (1)에 의해 $m^*(\beta) = 0$이다.

**(2)** $x = 0$이면 $\sigma_0\sigma_0 = 1$이고 오른쪽은 $\frac{2d}{(2d - 1)(1 - q)} \ge 1$이다. $x \ne 0$이라 하자. 고온 전개의 (2)에 의해 $\langle\sigma_0\sigma_x\rangle^{\mathrm f}_{\Lambda_n}$은 $\deg_D$가 홀수인 점이 $0$과 $x$뿐인 $D \subseteq E$에 대한 $t^{|D|}$의 합을 $\deg_D$가 홀수인 점이 없는 $D \subseteq E$에 대한 합으로 나눈 것이고 $0$ 이상이다. 분자의 $D$에서 $0$의 연결 성분에는 차수가 홀수인 점이 짝수 개 있으므로 $x$도 든다. 따라서 $D$는 $0$에서 $x$로 가는 경로의 변을 포함하고, 이 경로의 변을 떼어 내면 차수가 홀수인 점이 없는 변 집합이 남는다. (1)과 같이 모든 경로에 대하여 더하면, $0$에서 $x$로 가는 경로의 길이가 $\|x\|_1$ 이상이므로
$$
\begin{aligned}
\langle\sigma_0\sigma_x\rangle^{\mathrm f}_{\Lambda_n} &\le \sum_{\ell = \|x\|_1}^{\infty}2d(2d - 1)^{\ell-1}t^\ell \\
&= \frac{2d}{2d - 1}\cdot\frac{q^{\|x\|_1}}{1 - q}
\end{aligned}
$$
이다. $n$을 키운 극한이 $\langle\sigma_0\sigma_x\rangle^{\mathrm f}$이므로 이것도 같은 부등식을 만족한다.

**(3)** $d = 1$이면 $q = \tanh\beta < 1$이다.
:::

## 예시와 반례

:::example[2차원의 수치]
$d = 2$이고 $\tanh\beta = \frac{1}{6}$이라 합시다. $q = \frac{1}{2}$이고 (1)의 어림은 $\frac{4}{3}\cdot 2\cdot 2^{-(n+1)} = \frac{4}{3}\,2^{-n}$입니다. $n = 10$이면 $0.0014$보다 작습니다. 이 $\beta$는 $\operatorname{artanh}\frac{1}{6} = \frac{1}{2}\ln\frac{7}{5} \approx 0.168$입니다.
:::

:::example[1차원의 값과 견주기]
$d = 1$이고 $n = 0$이면 원점의 스핀은 양쪽의 $+1$ 두 개와만 만나므로 $\langle\sigma_0\rangle^+_{\Lambda_0} = \tanh(2\beta) = \dfrac{2t}{1 + t^2}$입니다. (1)의 어림은 $\dfrac{2t}{1 - t}$입니다. $t$가 작으면 두 수는 거의 같습니다.
:::

:::counterexample[조건이 없으면 어림이 뜻을 잃는다]
$d = 2$이고 $\tanh\beta = \frac{1}{2}$이면 $q = \frac{3}{2}$이고 급수 $\sum 4\cdot 3^{\ell-1}2^{-\ell}$은 발산합니다. 이때 증명의 부등식 $\langle\sigma_0\rangle^+_{\Lambda_n} \le \sum_{\gamma \in \Pi}t^{|\gamma|}$ 자체는 유한한 합의 부등식으로 여전히 옳지만, 오른쪽이 $0$으로 간다는 결론을 얻을 수 없습니다.
:::

## 확인 질문

:::check[증명에서 D 가 포함하는 경로를 하나 고르지 않고 모두 더하는 까닭은 무엇인가?]
한 $D$에 경로가 여럿 들어 있을 수 있고, 하나를 고르는 규칙을 정하면 그 규칙이 $D$를 $D - \gamma$로 보내는 대응에서 어떻게 되는지 따져야 합니다. 모든 경로에 대하여 더하면 한 $D$를 여러 번 셀 뿐이고, 모든 항이 $0$ 이상이므로 위로부터의 어림에는 지장이 없습니다.
:::

:::check[바깥의 스핀을 +1 과 −1 을 섞어 놓으면 원점의 스핀의 평균은 어떻게 되는가?]
조건 $q < 1$이면 여전히 $0$으로 갑니다. 고온 전개의 (3)에서 $L_b = \pm\beta$로 두면 분모와 분자의 항에 부호가 붙어 이 증명을 그대로 쓸 수는 없습니다. 그러나 바깥의 스핀을 키우면 평균도 작아지지 않으므로([[ising-boundary-monotonicity|이징 모형의 단조성과 경계 조건]]의 (3)), 평균은 바깥이 모두 $-1$일 때의 값 $-\langle\sigma_0\rangle^+_{\Lambda_n}$과 모두 $+1$일 때의 값 $\langle\sigma_0\rangle^+_{\Lambda_n}$ 사이에 있습니다.
:::
