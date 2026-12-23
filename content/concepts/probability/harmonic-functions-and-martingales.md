---
title: 조화함수와 마팅게일
title_en: Harmonic Functions and Martingales
aliases: [멈춘 조화함수, 조화함수의 마팅게일 판정, 벗어나는 데 걸리는 시간의 기댓값, harmonic functions and martingales, expected exit time]
kind: theorem
field: probability
msc: ["60G42", "60J45", "31C20"]
level: undergrad
summary: 회로망의 부분집합 D 에서 조화인 함수를 걷기를 따라 읽고 D 를 벗어날 때 멈추면 마팅게일이 되고, 거꾸로 한 걸음 동안 마팅게일이면 조화임을 증명한다. 선택적 멈춤 정리에서 디리클레 문제의 해의 공식과 유일성이 다시 나오고, 유한집합을 벗어나는 데 걸리는 시간의 기댓값의 극한이 어떤 방정식의 하나뿐인 해인지도 나온다.
requires: [weighted-network, examples-of-networks, path-space-of-a-network, harmonic-function-on-a-network, maximum-principle-on-a-network, hitting-probability-in-a-network, walk-on-an-interval, voltage-and-expected-visits, function, set-operations, absolute-value, mathematical-induction, finite-sum-of-reals, sum-over-a-finite-set, maximum-of-finite-set, limit-of-sum-and-product, squeeze-lemma, adding-or-removing-an-element, discrete-probability-space, random-variable-and-its-distribution, expectation, linearity-of-expectation, conditional-expectation, finite-martingale, optional-stopping-theorem]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.1.6 The solution as a fair game (martingale) (p.9–10), Exercise 1.1.9 (p.10); 1.1.5 Harmonic functions in one dimension; the Uniqueness Principle, Exercise 1.1.5–1.1.8 (p.8); 1.2.2 Harmonic functions in two dimensions (p.14); 1.2.6 Solution by the method of Markov chains (p.26–28); Exercise 2.3.4, 2.3.5 (p.95)"
    checked: original
    note: "출처는 0 과 N 사이의 걷기에서 f(x) = x 를 공정한 게임의 재산으로 읽고, 멈춤 정리(Martingale Stopping Theorem)를 증명 없이 적은 뒤, 가장자리의 값을 받는 게임의 평균 상금이 디리클레 문제의 해를 주고 해가 하나뿐임도 준다는 것을 'general principle' 로 설명한다(p.10). p.14 에서는 평면의 격자에서도 같은 논법이 통한다고 한다. (3)의 (ii)가 그 원리의 유일성 쪽이다. 출처의 멈춤 정리에는 돈의 양이 유한하다는 조건이 있고, 이 항목은 시각 N 에서 반드시 멈추고 남은 항을 어림해 극한으로 옮긴다. Exercise 1.1.9 는 w(x) = (q/p)^x 가 치우친 걷기에서 공정한 게임을 준다는 것을 보이는 문제로, (2)의 (i)의 한 경우이다. p.27–28 은 유한한 흡수 연쇄에서 (3)의 (ii)의 등식을 행렬의 거듭제곱의 극한으로 얻고, 재산의 마지막 평균이 처음 재산과 같다는 뜻으로 읽는다. (4)의 방정식은 Exercise 1.1.5–1.1.8 에서 다루는 기대 걸음 수의 방정식을 아무 연결 회로망의 유한집합으로 옮긴 것이고, 해가 하나뿐임을 두 해의 차가 조화라는 것으로 보이는 길은 Exercise 1.1.6 의 힌트와 같다. 예시 '직선 위의 공정한 걷기'의 k(M − k) 는 Exercise 1.1.7 과 1.1.8 이 구하게 하는 것이고 Exercise 2.3.4 에 x(N − x) 로 적혀 있다. 반례 '무한집합 $D$ 에서 사라지지 않는 남은 항'은 p.9 와 Exercise 2.3.5 의, 빚을 허락하면 언제 그만둘지를 정해 반드시 따는 공정한 게임과 같은 현상이다. p.26–27 은 흡수되기 전에 상태마다 있는 횟수의 기댓값 N_ij 의 행의 합이 흡수될 때까지의 걸음 수의 기댓값이라고 적는다. (4)의 e(x) 를 G_D(x, y) 의 합으로 둔 것과 같은 식이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.2 Absorbing Markov Chains, Theorem 11.5 (p.419–420), Exercise 26 (p.427), Exercise 27 (p.428), Exercise 31, 33 (p.431)"
    checked: original
    note: "Exercise 27 은 흡수 연쇄에서 f = Pf 인 함수 f 를 조화함수라 부르고, f(i) 를 재산으로 읽으면 한 걸음 뒤의 평균이 그대로인 공정한 게임이라고 설명한 뒤, (c)에서 마지막 재산의 평균이 처음 재산 f(i) 와 같음을 보이라고 한다. 유한한 회로망에서 (3)의 (ii)와 같은 말이고, 출처의 길은 P 의 거듭제곱의 극한이다. (c)의 괄호는 상태가 무한히 많으면 공정함이 끝까지 지켜지지 않을 수 있다는 예로 1 에서 시작해 2 가 될 때까지 하는 동전 게임을 든다. 반례 '무한집합 $D$ 에서 사라지지 않는 남은 항'이 같은 현상이다. Exercise 33 은 f(i) = i 가 공정한 걷기의 조화함수임을 보이고 도박꾼의 파산의 확률을 얻게 한다. Exercise 26 은 한 줄 위의 걷기에서 흡수될 때까지의 시간의 기댓값이 x(n − x) 임을, 방정식의 해가 하나뿐이라는 것으로 증명하게 한다. (4)의 (i)과 예시 '직선 위의 공정한 걷기'의 셈이 이것과 겹친다. Theorem 11.5 는 흡수될 때까지의 걸음 수의 기댓값이 기본행렬의 행의 합이라는 것으로, (4)의 (ii)의 식에 대응한다. Exercise 31 은 유전자의 비율이 조화함수임을 보이고 흡수 확률을 얻게 하는 문제로 (3)의 (ii)를 쓰는 꼴이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, $\operatorname{nb}(y)$, $c_y$, 연결 회로망, 바깥 이웃의 집합 $\partial D$는 [[weighted-network|회로망과 전도도]], 경로 공간 $\operatorname{Pa}_N(x)$, $\mathrm{P}^x_N$, $\mathbb{E}^x_N$, $p(y, z)$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]], $\mathrm{L}_c$와 "$D$에서 조화"는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. $h^D_{E,N}$, $h^D_E$와 $0$부터 번호가 붙은 실수열의 극한은 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]], $G_D$는 [[voltage-and-expected-visits|방문 횟수와 전압, 건넌 횟수와 전류]]의 것이다. 역사의 자료와 마팅게일은 [[finite-martingale|유한 시각의 마팅게일]], 멈춤 시각과 멈춘 값은 [[optional-stopping-theorem|선택적 멈춤 정리]], 조건부 기댓값은 [[conditional-expectation|조건부 기댓값]]의 것이다.

$(V, c)$가 회로망이고 $x \in V$이며 $N$이 $0$ 이상인 정수라 하자. (3)과 (4)에서만 연결 회로망이라고 가정한다. 이산 확률공간 $(\operatorname{Pa}_N(x), m^x_N)$에서 $0 \le t \le N$마다 $\omega$에서의 값이 $\omega(t)$인 함수를 $Z_t$로 두고, $Z_0, \dots, Z_N$을 역사의 자료로 삼는다. 곧 시각 $t$까지의 역사는 걸어온 길 $\omega|_{\{0, \dots, t\}}$이다. 아래의 마팅게일과 멈춤 시각은 모두 이 역사의 자료에 관한 것이고, $\operatorname{Pa}_N(x)$는 유한집합이므로 모든 확률변수의 기댓값이 있다.

**벗어날 때 멈추기.** $D \subseteq V$라 하자. $\omega \in \operatorname{Pa}_N(x)$에 대하여 $\omega(t) \notin D$인 $0 \le t \le N$이 있으면 그런 $t$ 가운데 가장 작은 것, 없으면 $N$을 $\tau_D(\omega)$로 쓴다. $D$는 무한집합이어도 되고, $D = V$이면 $\tau_D$는 값이 $N$인 상수함수, $D = \emptyset$이면 값이 $0$인 상수함수이다. 아래 (2)에 의해 $\tau_D$는 멈춤 시각이다. $N$이나 $x$를 바꾸면 다른 함수이지만 같은 기호로 쓴다.

다음이 성립한다. $v : V \to \mathbb{R}$는 함수이다.

1. (한 걸음의 평균) $0 \le t < N$이고 $\alpha \in \operatorname{Pa}_t(x)$이며 $y = \alpha(t)$라 하자. 사건 $\{Z_{\le t} = \alpha\}$의 확률은 $m^x_t(\alpha) > 0$이고, 이 사건이 주어졌을 때 $\omega$에서의 값이 $v(\omega(t + 1))$인 확률변수의 조건부 기댓값은
   $$
   \begin{aligned}
   &\mathbb{E}\bigl(v(\omega(t + 1)) \mid Z_{\le t} = \alpha\bigr) \\
   &\ = \sum_{z \in \operatorname{nb}(y)} p(y, z)\, v(z) \\
   &\ = v(y) - \frac{\mathrm{L}_c v(y)}{c_y}
   \end{aligned}
   $$
   이다.
2. (멈춘 과정) $D \subseteq V$이면 $\tau_D$는 멈춤 시각이다. $0 \le t \le N$에서
   $$
   \begin{aligned}
   &M_t(\omega) = v(\omega(t)) \\
   &\qquad + \sum_{s=1}^{t} \frac{\mathrm{L}_c v(\omega(s - 1))}{c_{\omega(s-1)}}
   \end{aligned}
   $$
   로 둔 $M_0, \dots, M_N$은 모든 함수 $v$에서 마팅게일이다. 이것을 $\tau_D$에서 멈추면 다음을 얻는다.
   - (i) $v$가 $D$에서 조화이면, $t$번째 항이 $\omega$에서 값 $v\bigl(\omega(\min\{\tau_D(\omega), t\})\bigr)$를 갖는 열은 마팅게일이다. 특히 $v$가 $V$에서 조화이면, $t$번째 항이 $v(\omega(t))$인 열이 마팅게일이다.
   - (ii) 모든 $y \in D$에서 $\mathrm{L}_c v(y) = c_y$이면, $t$번째 항이 $\omega$에서 값 $v\bigl(\omega(\min\{\tau_D(\omega), t\})\bigr) + \min\{\tau_D(\omega), t\}$를 갖는 열은 마팅게일이다.
   - (iii) (거꾸로) $N = 1$로 두고 $x$를 $D$의 원소마다 바꾸어, 모든 $x \in D$에서 (i)의 열이 마팅게일이면 $v$는 $D$에서 조화이다.
3. (디리클레 문제의 다른 증명) $(V, c)$가 연결 회로망이고 $D$가 $V$의 유한 부분집합이며 $D \ne \emptyset$, $D \ne V$이고, $v$가 $D$에서 조화라 하자. $x \in D$라 하고, $0 \le t \le N$인 모든 $t$에서 $\omega(t) \in D$인 $\omega \in \operatorname{Pa}_N(x)$ 전체의 집합을 $S_N$이라 하자.
   - (i) 모든 $N$에서
     $$
     \begin{aligned}
     &v(x) = \sum_{b \in \partial D} v(b)\, h^D_{\{b\},N}(x) \\
     &\qquad + \mathbb{E}^x_N\bigl(v(\omega(N))\, \chi_{S_N}\bigr)
     \end{aligned}
     $$
     이다. 뒤의 항의 절댓값은 $\{|v(y)| : y \in D\}$의 최댓값과 $\mathrm{P}^x_N(S_N) = 1 - h^D_{V-D,N}(x)$의 곱 이하이다.
   - (ii) 따라서 $v(x) = \sum_{b \in \partial D} v(b)\, h^D_{\{b\}}(x)$이다. 특히 $D$에서 조화인 두 함수의 $\partial D$에서의 값이 같으면 $D$에서의 값도 같다.
4. (벗어나는 데 걸리는 시간) $(V, c)$와 $D$가 (3)과 같다고 하고, $x \in V$에서 $e(x) = \sum_{y \in D} G_D(x, y)$로 두자. $x \notin D$이면 $e(x) = 0$이다.
   - (i) $e$는 모든 $y \in D$에서 $\mathrm{L}_c e(y) = c_y$이고 $V - D$에서 값이 $0$이며, 이런 함수 $V \to \mathbb{R}$는 $e$뿐이다.
   - (ii) 모든 $x \in V$와 $N$에서 $\mathbb{E}^x_N(\tau_D) \le e(x)$이고
     $$
     \lim_{N \to \infty} \mathbb{E}^x_N(\tau_D) = e(x)
     $$
     이다. $e(x)$를 $x$에서 출발한 걷기가 **$D$를 벗어나는 데 걸리는 시간의 기댓값**이라 부른다. 이것은 유한한 시각 $N$에서 끊은 기댓값의 극한이다.
:::

:::english
Networks, $\operatorname{nb}(y)$, $c_y$, connected networks and the set $\partial D$ of outer neighbours are as in the entry on networks and conductances; the path spaces $\operatorname{Pa}_N(x)$, $\mathrm{P}^x_N$, $\mathbb{E}^x_N$ and $p(y, z)$ are as in the entry on random walks on a network and their path spaces; $\mathrm{L}_c$ and "harmonic on $D$" are as in the entry on harmonic functions on a network. The numbers $h^D_{E,N}$, $h^D_E$ and the limit of a real sequence indexed from $0$ are as in the entry on exit points and the Dirichlet problem, and $G_D$ is as in the entry on visits, voltages, crossings and currents. Data of the history and martingales are as in the entry on martingales up to a finite time, stopping times and stopped values are as in the entry on the optional stopping theorem, and conditional expectations are as in the entry on them.

Let $(V, c)$ be a network, $x \in V$, and let $N$ be a nonnegative integer. We assume that the network is connected only in (3) and (4). On the discrete probability space $(\operatorname{Pa}_N(x), m^x_N)$ let $Z_t$, for $0 \le t \le N$, be the function whose value at $\omega$ is $\omega(t)$, and take $Z_0, \dots, Z_N$ as the data of the history. Thus the history up to time $t$ is the path walked so far, $\omega|_{\{0, \dots, t\}}$. All martingales and stopping times below are with respect to these data, and since $\operatorname{Pa}_N(x)$ is a finite set, every random variable has an expected value.

**Stopping on exit.** Let $D \subseteq V$. For $\omega \in \operatorname{Pa}_N(x)$ let $\tau_D(\omega)$ be the least $t$ with $0 \le t \le N$ and $\omega(t) \notin D$ if there is one, and $N$ otherwise. The set $D$ may be infinite; $\tau_D$ is the constant function $N$ if $D = V$ and the constant function $0$ if $D = \emptyset$. By (2) below, $\tau_D$ is a stopping time. Changing $N$ or $x$ gives a different function, but we use the same symbol.

The following hold. Here $v : V \to \mathbb{R}$ is a function.

1. (The mean after one step) Let $0 \le t < N$, $\alpha \in \operatorname{Pa}_t(x)$ and $y = \alpha(t)$. The event $\{Z_{\le t} = \alpha\}$ has probability $m^x_t(\alpha) > 0$, and the conditional expectation given this event of the random variable whose value at $\omega$ is $v(\omega(t + 1))$ is
   $$
   \begin{aligned}
   &\mathbb{E}\bigl(v(\omega(t + 1)) \mid Z_{\le t} = \alpha\bigr) \\
   &\ = \sum_{z \in \operatorname{nb}(y)} p(y, z)\, v(z) \\
   &\ = v(y) - \frac{\mathrm{L}_c v(y)}{c_y}.
   \end{aligned}
   $$
2. (Stopped processes) If $D \subseteq V$, then $\tau_D$ is a stopping time. For every function $v$, the sequence $M_0, \dots, M_N$ given for $0 \le t \le N$ by
   $$
   \begin{aligned}
   &M_t(\omega) = v(\omega(t)) \\
   &\qquad + \sum_{s=1}^{t} \frac{\mathrm{L}_c v(\omega(s - 1))}{c_{\omega(s-1)}}
   \end{aligned}
   $$
   is a martingale. Stopping it at $\tau_D$ gives the following.
   - (i) If $v$ is harmonic on $D$, then the sequence whose $t$th term has the value $v\bigl(\omega(\min\{\tau_D(\omega), t\})\bigr)$ at $\omega$ is a martingale. In particular, if $v$ is harmonic on $V$, then the sequence whose $t$th term is $v(\omega(t))$ is a martingale.
   - (ii) If $\mathrm{L}_c v(y) = c_y$ for all $y \in D$, then the sequence whose $t$th term has the value $v\bigl(\omega(\min\{\tau_D(\omega), t\})\bigr) + \min\{\tau_D(\omega), t\}$ at $\omega$ is a martingale.
   - (iii) (Conversely) Take $N = 1$ and let $x$ run through the elements of $D$. If the sequence in (i) is a martingale for every $x \in D$, then $v$ is harmonic on $D$.
3. (Another proof for the Dirichlet problem) Let $(V, c)$ be a connected network, let $D$ be a finite subset of $V$ with $D \ne \emptyset$ and $D \ne V$, and let $v$ be harmonic on $D$. Let $x \in D$, and let $S_N$ be the set of all $\omega \in \operatorname{Pa}_N(x)$ with $\omega(t) \in D$ for all $t$ with $0 \le t \le N$.
   - (i) For every $N$,
     $$
     \begin{aligned}
     &v(x) = \sum_{b \in \partial D} v(b)\, h^D_{\{b\},N}(x) \\
     &\qquad + \mathbb{E}^x_N\bigl(v(\omega(N))\, \chi_{S_N}\bigr).
     \end{aligned}
     $$
     The absolute value of the last term is at most the product of the maximum of $\{|v(y)| : y \in D\}$ and $\mathrm{P}^x_N(S_N) = 1 - h^D_{V-D,N}(x)$.
   - (ii) Hence $v(x) = \sum_{b \in \partial D} v(b)\, h^D_{\{b\}}(x)$. In particular, if two functions harmonic on $D$ have the same values on $\partial D$, then they have the same values on $D$.
4. (The time needed to leave) Let $(V, c)$ and $D$ be as in (3), and put $e(x) = \sum_{y \in D} G_D(x, y)$ for $x \in V$. If $x \notin D$, then $e(x) = 0$.
   - (i) We have $\mathrm{L}_c e(y) = c_y$ for all $y \in D$ and $e = 0$ on $V - D$, and $e$ is the only function $V \to \mathbb{R}$ with these properties.
   - (ii) For all $x \in V$ and all $N$ we have $\mathbb{E}^x_N(\tau_D) \le e(x)$, and
     $$
     \lim_{N \to \infty} \mathbb{E}^x_N(\tau_D) = e(x).
     $$
     We call $e(x)$ the **expected time to leave $D$** for the walk started at $x$. It is the limit of the expected values cut off at finite times $N$.
:::

## 직관

회로망을 걷는 사람이 점 $y$에 있을 때 $v(y)$원을 갖고 있다고 생각합시다. $v$가 $y$에서 조화라는 것은 다음 걸음 뒤의 돈의 평균이 지금의 돈과 같다는 것입니다. 이것은 그대로 공정한 내기의 조건입니다. $v$가 $D$에서만 조화이면 $D$를 벗어나는 순간 내기를 그만두면 됩니다.

조화가 아니면 한 걸음마다 평균이 $\mathrm{L}_c v(y) / c_y$만큼 줄어듭니다. 이 수가 음수이면 늘어나는 것입니다. (2)의 $M_t$는 줄어든 만큼을 그때그때 채워 넣어 공정하게 만든 것입니다. 줄어드는 양이 $D$에서 늘 $1$인 함수를 고르면 채워 넣은 돈이 곧 걸은 시간이고, 이것이 (ii)입니다.

공정한 내기는 정해진 시각 $N$까지 반드시 그만두고 그만둘지를 지금까지 본 것으로만 정하면 평균이 처음과 같습니다. $D$의 바깥 이웃에 닿아 그만두면 손에 쥔 돈은 그 점에서의 $v$의 값입니다. 그래서 $v(x)$는 바깥 이웃의 값들을 거기서 끝날 확률로 평균한 것입니다. 시각 $N$까지 벗어나지 못한 경우가 남지만, $D$가 유한하면 그 확률이 $0$으로 가고 그때의 돈은 유계이므로 극한에서 사라집니다.

(3)은 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 (4)의 공식을 다시 얻은 것입니다. 그 항목은 공식이 주는 함수가 조화라는 것을 보인 뒤 최대 원리로 해가 하나뿐임을 썼고, 여기서는 조화인 함수에서 출발해 공식에 이릅니다.

## 증명

:::idea
(1)은 경로를 한 걸음 늘이는 확률의 계산이다. (2)는 (1)과 마팅게일의 판정으로 $M_t$를 얻고 멈춘 과정에 관한 정리를 쓴다. (3)과 (4)의 (ii)는 선택적 멈춤 정리로 유한한 $N$에서 등식을 얻고, 벗어나지 못할 확률이 $0$으로 가는 것으로 남은 항을 없앤다.
:::

:::hint
역사 $\alpha$가 주어졌을 때 다음 점이 $z$일 조건부 확률은 무엇입니까?
:::

:::hint
$s \le \tau_D(\omega)$이면 $\omega(s - 1)$은 어느 집합에 듭니까? 그때 $M_t$의 합은 얼마가 됩니까?
:::

:::hint
$\mathbb{E}^x_N(M_{\tau_D}) = M_0$을 쓰고, $\operatorname{Pa}_N(x)$를 $S_N$과 처음 벗어난 점마다의 사건으로 나누어 봅시다.
:::

:::proof
경로 공간의 사실은 회로망 위의 걷기와 경로 공간의 번호로 인용한다. 기댓값은 유한 합이다([[expectation|기댓값]]의 (3)의 (iii)).

**(1)의 증명.** $\{Z_{\le t} = \alpha\} = \{\omega : \omega|_{\{0, \dots, t\}} = \alpha\}$이고 그 확률은 경로 공간의 (2)에 의해 $m^x_t(\alpha)$, (1)의 (ii)에 의해 양수이다. $z \in \operatorname{nb}(y)$이면 $\omega|_{\{0, \dots, t\}} = \alpha$이고 $\omega(t + 1) = z$인 사건의 확률은, $\alpha$에 $z$를 덧붙인 $(t + 1)$걸음 경로의 무게이므로 $m^x_t(\alpha)\, p(y, z)$이다(경로 공간의 (2), (4)의 (i)). $\omega(t + 1)$은 $\operatorname{nb}(y)$의 원소이다. 따라서 $F = \{Z_{\le t} = \alpha\}$로 두면 $\omega(t + 1)$의 값으로 나누어
$$
\begin{aligned}
&\mathbb{E}\bigl(v(\omega(t + 1))\, \chi_F\bigr) \\
&\ = m^x_t(\alpha) \sum_{z \in \operatorname{nb}(y)} p(y, z)\, v(z)
\end{aligned}
$$
이고, 조건부 기댓값의 (1)의 (ii)에 의해 $\mathrm{P}^x_N(F) = m^x_t(\alpha)$로 나누면 첫 등식이다. 둘째 등식은 회로망 위의 조화함수의 (1)이다.

**(2)의 증명.** *멈춤 시각.* 사건 $E_t = \{\omega : \omega(t) \notin D\}$는 시각 $t$까지로 정해지므로 선택적 멈춤 정리의 (1)의 (iii)에 의해 $\tau_D$는 멈춤 시각이다.

*마팅게일.* $g(y) = \mathrm{L}_c v(y) / c_y$로 쓰자. $M_t$는 $\omega(0), \dots, \omega(t)$로 쓴 식이므로 시각 $t$까지로 정해진다. $0 \le t < N$이고 $\alpha$, $y$가 (1)의 것이면, $Z_{\le t} = \alpha$인 $\omega$에서
$$
\begin{aligned}
&M_{t+1}(\omega) \\
&\ = M_t(\omega) - v(y) + g(y) \\
&\qquad + v(\omega(t + 1))
\end{aligned}
$$
이고 $M_t(\omega) - v(y) + g(y)$는 $\alpha$로 정해지는 상수이다. (1)과 조건부 기댓값의 (1)의 (iii), (3)에 의해
$$
\mathbb{E}(M_{t+1} \mid Z_{\le t} = \alpha) = M_t(\omega)
$$
이다. 확률이 양수인 역사는 모두 이런 $\alpha$이므로 유한 시각의 마팅게일의 (2)에 의해 $M_0, \dots, M_N$은 마팅게일이다.

(i), (ii) 선택적 멈춤 정리의 (2)에 의해 $\tau_D$에서 멈춘 과정은 마팅게일이다. $u = \min\{\tau_D(\omega), t\}$라 하면 $1 \le s \le u$인 $s$에서 $s - 1 < \tau_D(\omega)$이므로 $\omega(s - 1) \in D$이다. 멈춘 과정의 $t$번째 항의 $\omega$에서의 값은
$$
v(\omega(u)) + \sum_{s=1}^{u} g(\omega(s - 1))
$$
이고, (i)의 가정에서는 $D$에서 $g = 0$이므로 $v(\omega(u))$, (ii)의 가정에서는 $D$에서 $g = 1$이므로 $v(\omega(u)) + u$이다. $D = V$이면 $\tau_D = N$이므로 (i)의 끝 문장이 나온다.

(iii) $x \in D$, $N = 1$이면 $\tau_D(\omega) \ge 1$이고 $\tau_D(\omega) \le N = 1$이므로 $\tau_D = 1$이다. (i)의 열은 $v(\omega(0)) = v(x)$와 $v(\omega(1))$이고, 마팅게일이면 두 기댓값이 같다(유한 시각의 마팅게일의 (3)의 (iii)). 경로 공간의 (5)에 의해 $\mathbb{E}^x_1(v(\omega(1))) = \sum_{z \in \operatorname{nb}(x)} p(x, z)\, v(z)$이므로 회로망 위의 조화함수의 (1)에 의해 $v$는 $x$에서 조화이다.

**(3)의 증명.** (i) (2)의 (i)과 선택적 멈춤 정리의 (3)의 (i)에 의해 $\omega$에서의 값이 $v(\omega(\tau_D(\omega)))$인 확률변수의 기댓값은 $v(\omega(0)) = v(x)$이다. $\omega \in S_N$이면 $\tau_D(\omega) = N$이다. $\omega \notin S_N$이면 $b = \omega(\tau_D(\omega)) \notin D$는 처음 벗어난 점이고, $x \in D$이므로 $\tau_D(\omega) \ge 1$이며 $\omega(\tau_D(\omega) - 1) \in D$이므로 $b \in \partial D$이다. $\partial D$는 유한집합이고, $\omega \notin S_N$이면서 처음 벗어난 점이 $b$일 확률은 정의에 의해 $h^D_{\{b\},N}(x)$이다. 기댓값을 $S_N$과 $b \in \partial D$마다의 사건으로 나누면(유한집합 위의 합의 (5), (6)) 등식이 나온다. $S_N$에서 $\omega(N) \in D$이므로 남은 항의 절댓값은 $\{|v(y)| : y \in D\}$의 최댓값과 $\mathrm{P}^x_N(S_N)$의 곱 이하이다([[linearity-of-expectation|기댓값의 선형성]]의 (3)). $\mathrm{P}^x_N(S_N) = 1 - h^D_{V-D,N}(x)$는 처음 벗어나는 점의 확률의 (1)의 (v)이다.

(ii) 처음 벗어나는 점의 확률의 (3)에 의해 $1 - h^D_{V-D,N}(x)$는 $0$으로 수렴하므로 (i)의 남은 항도 $0$으로 수렴한다([[squeeze-lemma|조임 정리]]). $h^D_{\{b\},N}(x)$는 $h^D_{\{b\}}(x)$로 수렴하고 $\partial D$는 유한집합이므로 (i)의 양변의 극한이 진술의 등식이다. 오른쪽은 $\partial D$에서의 $v$의 값만으로 정해진다.

**(4)의 증명.** (i) $x \notin D$이면 모든 $n$에서 $q^D_n(x, y) = 0$이므로 $e(x) = 0$이다. $y \in D$라 하자. 방문 횟수와 전압의 (1)의 (iv)의 첫 등식에서 $G_D(y, w) = [y = w] + \sum_{z \in D} p(y, z)\, G_D(z, w)$이다. 이것을 $w \in D$에 대해 더하면
$$
\begin{aligned}
e(y) &= 1 + \sum_{z \in D} p(y, z)\, e(z) \\
&= 1 + \sum_{z \in \operatorname{nb}(y)} p(y, z)\, e(z)
\end{aligned}
$$
이다. 둘째 등호는 $z \notin D$이면 $e(z) = 0$이고 $z \notin \operatorname{nb}(y)$이면 $p(y, z) = 0$이기 때문이다. 회로망 위의 조화함수의 (1)에 의해 $\mathrm{L}_c e(y) = c_y$이다. $e'$도 두 조건을 만족하면 $e - e'$은 $D$에서 조화이고($\mathrm{L}_c$의 선형성) $V - D$에서 $0$이므로, [[maximum-principle-on-a-network|회로망의 최대 원리와 유일성]]의 (2)에 의해 $D$에서도 $0$이다.

(ii) $x \notin D$이면 $\tau_D = 0$이고 $e(x) = 0$이다. $x \in D$라 하자. (i)에 의해 (2)의 (ii)를 $v = e$에 쓸 수 있고, 선택적 멈춤 정리의 (3)의 (i)에 의해
$$
\mathbb{E}^x_N\bigl(e(\omega(\tau_D(\omega)))\bigr) + \mathbb{E}^x_N(\tau_D) = e(x)
$$
이다. $\omega \notin S_N$이면 $\omega(\tau_D(\omega)) \notin D$이므로 $e$의 값은 $0$이고, $\omega \in S_N$이면 $\omega(N) \in D$이다. $G_D$는 $0$ 이상이므로 $e$도 $0$ 이상이고, 첫 항은 $0$ 이상이며 $\{e(y) : y \in D\}$의 최댓값과 $\mathrm{P}^x_N(S_N)$의 곱 이하이다. 따라서 $\mathbb{E}^x_N(\tau_D) \le e(x)$이고, (3)의 (ii)의 증명처럼 첫 항이 $0$으로 수렴하므로 극한은 $e(x)$이다.
:::

## 예시와 반례

:::example[네 점 회로망에서 확률과 시간을 함께 구하기]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $D = \{3, 4\}$라 합시다. $v(2) = 1$, $v(1) = 0$이고 $D$에서 조화인 함수는 $v(3) = \frac{1 + v(3) + 3v(4)}{5}$, $v(4) = \frac{3v(3)}{4}$를 풀어 $v(3) = \frac{4}{7}$, $v(4) = \frac{3}{7}$입니다. $3$에서 출발해 $D$를 벗어날 때까지 $v(\omega(t))$를 따라가면 마팅게일이고, 멈춘 값은 $1$이나 $0$이므로 $\frac{4}{7}$은 $2$에서 끝날 확률 $h^D_{\{2\}}(3)$입니다.

벗어나는 데 걸리는 시간은 $e(3) = 1 + \frac{1}{5}e(3) + \frac{3}{5}e(4)$, $e(4) = 1 + \frac{3}{4}e(3)$을 풉니다. $e(3) = \frac{32}{7}$, $e(4) = \frac{31}{7}$입니다. $3$에서 고리를 따라 머문 걸음도 한 걸음으로 셉니다.
:::

:::example[직선 위의 공정한 걷기]
전도도가 모두 $1$인 직선 회로망([[examples-of-networks|회로망의 예]]의 (2))에서 $c_k = 2$입니다. $v(k) = k$는 $\mathbb{Z}$ 전체에서 조화이므로 $\omega(t)$ 자신이 마팅게일입니다. $M$이 $2$ 이상인 정수이고 $D = \{1, \dots, M - 1\}$일 때, $0 \le k \le M$에서 $e(k) = k(M - k)$이고 나머지에서 $0$인 함수는 $D$에서
$$
\begin{aligned}
\mathrm{L}_c e(k) &= 2k(M - k) \\
&\quad - (k - 1)(M - k + 1) \\
&\quad - (k + 1)(M - k - 1) \\
&= 2 = c_k
\end{aligned}
$$
입니다. (4)의 (i)에 의해 이 $e$가 하나뿐인 해이고, $k$에서 출발해 $0$이나 $M$에 닿는 데 걸리는 시간의 기댓값은 $k(M - k)$입니다.
:::

:::counterexample[벗어난 뒤에도 멈추지 않으면 깨지는 등식]
위의 네 점 회로망에서 $v(1) = 0$, $v(2) = 1$, $v(3) = \frac{4}{7}$, $v(4) = \frac{3}{7}$이라 합시다. $v$는 $D = \{3, 4\}$에서만 조화입니다. $x = 2$에서 출발하면 $v(\omega(0)) = 1$이지만 한 걸음 뒤의 평균은 $\frac{2}{3} \cdot 0 + \frac{1}{3} \cdot \frac{4}{7} = \frac{4}{21}$입니다. $t$번째 항이 $v(\omega(t))$인 열은 이 $x$에서 마팅게일이 아닙니다. $D$를 벗어난 시각에 멈춘 (2)의 (i)의 열은 $x = 2$에서 값이 늘 $1$입니다.
:::

:::counterexample[무한집합 $D$ 에서 사라지지 않는 남은 항]
전도도가 모두 $1$인 반직선 회로망에서 $D$를 자연수 전체의 집합, $v(k) = k$라 합시다. $D$의 바깥 이웃은 $0$ 하나이고 $v(0) = 0$이며, $v$는 $D$에서 조화입니다. (2)의 (i)은 그대로 성립하므로 $x \ge 1$에서 출발해 멈춘 값의 기댓값은 모든 $N$에서 $x$입니다. 그런데 [[walk-on-an-interval|구간 위의 걷기]]의 (4)의 (iv)에 의해 $N$걸음 안에 $0$에 닿을 확률은 $N$이 커질 때 $1$로 수렴합니다. (3)의 (ii)의 식을 그대로 쓰면 오른쪽은 $v(0) \cdot 1 = 0$이라 왼쪽 $x$와 다릅니다. $0$에 닿지 않을 확률은 $0$으로 가지만 그때의 $v(\omega(N))$이 유계가 아니어서, 남은 항이 늘 $x$입니다. (3)에서 $D$가 유한집합이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$x \notin D$ 에서 출발하면 (2)의 (i)의 열은 어떤 열인가?]
$\tau_D(\omega) = 0$이므로 모든 항이 $v(x)$인 상수의 열입니다. 상수의 열은 마팅게일이고, 이 경우에는 $v$에 관한 가정이 쓰이지 않습니다. 그래서 (iii)에서 조화를 끌어낼 때 $x$를 $D$의 원소로만 잡습니다.
:::

:::check[$V$ 가 유한한 연결 회로망이고 $v$ 가 $V$ 에서 조화이면 $v$ 는 어떤 함수인가?]
상수함수입니다. $V$가 한 점이면 분명합니다. 두 점 이상이면 $a \in V$를 잡고 $D = V - \{a\}$로 둡니다. $\partial D = \{a\}$이고 $D$를 벗어날 확률의 극한은 $1$이므로 (3)의 (ii)에 의해 모든 $x \in D$에서 $v(x) = v(a)\, h^D_{\{a\}}(x) = v(a)$입니다.
:::

:::check[(4)의 (ii)에서 $\mathbb{E}^x_N(\tau_D)$ 는 왜 $e(x)$ 를 넘지 않는가?]
$\tau_D$는 $N$걸음 안에 벗어나지 못하면 $N$에서 세기를 그치므로 벗어날 때까지의 걸음을 끝까지 세지 않은 것입니다. 등식으로 보면 모자란 양은 $\mathbb{E}^x_N\bigl(e(\omega(N))\, \chi_{S_N}\bigr)$, 곧 아직 $D$에 있는 경우에 앞으로 더 걸릴 시간의 평균이고 이것은 $0$ 이상입니다.
:::
