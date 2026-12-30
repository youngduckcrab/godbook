---
title: 지수 마팅게일과 걷기의 최댓값
title_en: Exponential Martingales and the Maximum of a Walk
aliases: [지수 마팅게일, 음의 평균을 갖는 걷기의 최댓값, 룬드베리 부등식, 대기 시간의 꼬리, exponential martingale, Lundberg inequality, Kingman bound, maximum of a random walk with negative drift]
kind: theorem
field: probability
msc: ["60G42", "60G50", "60K25"]
level: undergrad
summary: "평균하여 내려가는 걷기가 언젠가 높은 곳에 이를 확률은 높이에 대하여 지수적으로 작다. 한 걸음의 지수의 평균이 하나가 되는 수를 찾으면 그 확률의 상계가 바로 나오고, 한 칸씩 움직이는 걷기에서는 등식이 된다. 같은 상계가 기다리는 줄의 길이에도 통한다."
requires: [independent-coordinates-and-transfer, expectation-on-a-path-space, events-with-determined-probability, martingale-on-a-path-space, stopping-times-on-a-path-space, martingale-convergence-theorem, laws-of-exponential-function, exponential-function, natural-logarithm, derivative, derivative-rules, chain-rule, continuous-function, differentiable-implies-continuous, intermediate-value-theorem, power-of-a-real-number]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2장 연습문제 2.5 (p.34), 부록 A 의 풀이 (p.253–254)"
    checked: original
    note: "걸음이 ±1 인 걷기의 위치를 지수로 하는 r 의 거듭제곱이 마팅게일인 r 를 찾는 연습문제이고, 풀이의 답은 r = 1 과 r = (1 − p)/p 이다. (2)의 증명에 쓰는 마팅게일이 이것이다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 4절, Corollary 4.4 (p.109)"
    checked: original
    note: "0 이상인 상방 마팅게일의 거의 확실한 수렴이다. (2)의 증명은 이 정리의 유계인 경우와 정숫값인 경우를 마팅게일 수렴 정리 항목에서 인용한다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.1절, Example 10.7 Heads or Tails (p.372–374), 12.2절, Infinitely Rich Adversaries 와 드무아브르의 설명 (p.489–490), Exercise 9 (p.492)"
    checked: original
    note: "돈이 끝없이 많은 상대와 내기할 때 z 에서 시작해 파산할 확률이 q < p 이면 (q/p)^z 이고 그렇지 않으면 1 이라는 것이 12.2절에 있다. (2)는 여기서 p 와 q 의 자리를 바꾸어 위쪽으로 k 만큼 오를 확률로 읽은 것이다. 출처는 두 벽이 있는 경우의 공식에서 한 벽을 무한히 멀리 보내 얻는다. Exercise 9 는 가진 돈이 a 일 때의 값을 (q/p)^a 로 두면 공정한 내기가 된다는 것을 묻고, (2)의 증명에 쓰는 마팅게일이 이것이다. Example 10.7 은 (2)에서 k = 1 인 경우의 확률을 생성함수로 구한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$S$, $\Omega = S^{\mathbb{Z}_{\ge 0}}$, 좌표 $X_0, X_1, \dots$는 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 것이고, 확률이 정해지는 사건은 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $P$는 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1)과 같이 이산 확률공간 $(S, \rho_0)$과 $(S, \rho)$가 정하는 확률로서, 좌표는 서로 독립이고 $X_0$은 $\rho_0$을, 자연수 $n$마다 $X_n$은 $\rho$를 따른다. $f : S \to \mathbb{R}$는 함수이고
$$
\begin{gathered}
\xi_n = f(X_n) \quad (n \ge 1), \\
S_0 = 0, \quad S_n = \xi_1 + \dots + \xi_n
\end{gathered}
$$
으로 둔다. 지수함수 $\exp$는 [[exponential-function|지수함수]]의 것이다.

다음이 성립한다.

1. (최댓값의 상계) 양의 실수 $\theta$에 대하여
   $$
   \sum_{a \in S} \exp(\theta f(a))\,\rho(a) \le 1
   $$
   이면 $M_n = \exp(\theta S_n)$은 상방 마팅게일이고, 등호가 성립하면 마팅게일이다. $0$ 이상인 모든 실수 $x$에서
   $$
   \begin{aligned}
   &P\bigl(\text{어떤 } n \ge 0 \text{에서 } S_n \ge x\bigr) \\
   &\quad \le \exp(-\theta x)
   \end{aligned}
   $$
   이다.
2. (한 칸씩 움직이는 걷기) $0 < p < 1$이고 $\xi_1$이 $1$일 확률이 $p$, $-1$일 확률이 $1 - p$라 하자. $0$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   &P\bigl(\text{어떤 } n \ge 0 \text{에서 } S_n \ge k\bigr) \\
   &\quad = \begin{cases} \Bigl(\dfrac{p}{1 - p}\Bigr)^k & (p < \tfrac12), \\[1.5ex] 1 & (p \ge \tfrac12) \end{cases}
   \end{aligned}
   $$
   이다.
3. (알맞은 $\theta$가 있는 경우) $S$가 유한집합이고 $\mathbb{E}(\xi_1) < 0$이며 $P(\xi_1 > 0) > 0$이면, (1)의 등호가 성립하는 양의 실수 $\theta$가 있다.
:::

:::english
$S$, $\Omega = S^{\mathbb{Z}_{\ge 0}}$ and the coordinates $X_0, X_1, \dots$ are as in the entry on martingales on a path space, and events with determined probability are as in the entry of that name. $P$ is the probability determined, as in part (1) of the entry on independent coordinates and transfer, by discrete probability spaces $(S, \rho_0)$ and $(S, \rho)$: the coordinates are mutually independent, $X_0$ follows $\rho_0$, and $X_n$ follows $\rho$ for every natural number $n$. Let $f : S \to \mathbb{R}$ be a function and put
$$
\begin{gathered}
\xi_n = f(X_n) \quad (n \ge 1), \\
S_0 = 0, \quad S_n = \xi_1 + \dots + \xi_n.
\end{gathered}
$$
The exponential function $\exp$ is as in the entry on the exponential function.

The following hold.

1. (Bound for the maximum) If a positive real number $\theta$ satisfies
   $$
   \sum_{a \in S} \exp(\theta f(a))\,\rho(a) \le 1,
   $$
   then $M_n = \exp(\theta S_n)$ is a supermartingale, and a martingale if equality holds. For every nonnegative real $x$
   $$
   \begin{aligned}
   &P\bigl(S_n \ge x \text{ for some } n \ge 0\bigr) \\
   &\quad \le \exp(-\theta x).
   \end{aligned}
   $$
2. (Walks moving one step at a time) Let $0 < p < 1$, and let $\xi_1$ be $1$ with probability $p$ and $-1$ with probability $1 - p$. For every nonnegative integer $k$
   $$
   \begin{aligned}
   &P\bigl(S_n \ge k \text{ for some } n \ge 0\bigr) \\
   &\quad = \begin{cases} \Bigl(\dfrac{p}{1 - p}\Bigr)^k & (p < \tfrac12), \\[1.5ex] 1 & (p \ge \tfrac12). \end{cases}
   \end{aligned}
   $$
3. (When a suitable $\theta$ exists) If $S$ is a finite set, $\mathbb{E}(\xi_1) < 0$ and $P(\xi_1 > 0) > 0$, then there is a positive real number $\theta$ for which equality holds in (1).
:::

## 직관

카지노의 자본금은 얼마여야 안전할까요? 손님이 한 판에 $1$원씩 걸고 이길 확률이 $p < \tfrac12$이면, 손님이 딴 돈은 평균하여 줄어드는 걷기입니다. 그래도 운이 좋으면 한동안 많이 딸 수 있습니다. (2)는 손님이 언젠가 $k$원을 따고 있을 확률이 정확히 $(\tfrac{p}{1-p})^k$이라고 답합니다. $p = 0.49$이면 이 비는 $0.96$쯤이어서 $k = 100$일 때 약 $0.018$이고, $k = 500$이면 십억분의 $3$보다 작습니다. 판의 수에는 제한이 없습니다. 영원히 두더라도 그렇습니다.

방법은 돈의 단위를 바꾸는 것입니다. 내려가는 걷기 $S_n$은 공정하지 않지만, 높은 곳의 가치를 부풀려 $\exp(\theta S_n)$으로 재면 공정해지는 $\theta$가 있습니다. 공정하고 $0$ 이상인 양이 언젠가 $\exp(\theta x)$ 이상이 될 확률은 처음 값 $1$을 $\exp(\theta x)$로 나눈 것 이하입니다. 이것이 (1)의 전부입니다.

(3)은 그런 $\theta$를 찾을 수 있다고 말합니다. $\exp(\theta\xi_1)$의 평균은 $\theta = 0$에서 $1$이고, 걸음의 평균이 음수이므로 처음에는 줄어듭니다. 위로 가는 걸음이 조금이라도 있으면 $\theta$가 클 때 다시 한없이 커집니다. 그 사이에서 $1$을 한 번 더 지납니다.

유한한 시각에서의 같은 셈은 [[martingales-of-the-simple-walk|걷기의 마팅게일]]에 있습니다. 여기서는 끝나는 시각을 두지 않으므로 확률이 근사가 아니라 등식으로 나옵니다.

## 증명

:::idea
(1)은 0 이상인 상방 마팅게일이 언젠가 큰 값에 이를 확률의 상계이다. (2)는 $k$에 닿으면 멈추는 과정을 본다. $p < \tfrac12$이면 멈춘 지수 마팅게일이 유계이므로 극한의 평균이 $1$이고, 극한은 닿았으면 $(\tfrac{1-p}{p})^k$, 닿지 않았으면 $0$이다. 수렴하려면 움직임이 잦아들어야 하는데 걷기는 멈추지 않기 때문이다.
:::

:::hint
$1 - p$를 $q$라 하면 $p \cdot \tfrac{q}{p} + q \cdot \tfrac{p}{q} = 1$이다.
:::

:::hint
$p \ge \tfrac12$이면 $k$에서 $k$에 닿으면 멈추는 걷기를 뺀 것은 $0$ 이상이고 정숫값인 상방 마팅게일이다.
:::

:::proof
**(1)** 왼쪽의 합을 $\kappa$라 하자. $M_n$은 $\{0, \dots, n\}$의 함수이고 $0$보다 크다. $\exp(\theta\xi_{n+1})$은 기댓값이 $\kappa$인 적분가능한 함수이므로([[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (3)의 (iii)) $M_n$이 적분가능하면 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (7)의 (i)에 의해 $M_{n+1} = M_n\exp(\theta\xi_{n+1})$도 적분가능하다. $M_0 = 1$이므로 모든 $M_n$이 적분가능하다. $u : \{0, \dots, n\} \to S$이면 같은 (7)의 (i)을 $M_n\chi_{[u]}$에 써서
$$
\begin{aligned}
\mathbb{E}(M_{n+1}\chi_{[u]}) &= \kappa\,\mathbb{E}(M_n\chi_{[u]}) \\
&\le \mathbb{E}(M_n\chi_{[u]})
\end{aligned}
$$
를 얻고, $\kappa = 1$이면 등호이다. $\theta > 0$이므로 $S_n \ge x$인 것은 정확히 $M_n \ge \exp(\theta x)$일 때이다. [[stopping-times-on-a-path-space|경로 공간 위의 멈춤 시각과 선택적 멈춤]]의 (5)를 $\lambda = \exp(\theta x)$에 쓰면 확률은 $\mathbb{E}(M_0)/\exp(\theta x) = \exp(-\theta x)$ 이하이다.

**(2)** $k = 0$이면 $S_0 = 0$이므로 확률은 $1$이고 오른쪽도 $1$이다. $k \ge 1$이라 하자. $\rho(a) = 0$인 $a \in S$에서 $f(a)$를 $1$로 바꾸어도, 유한 시각으로 정해지는 확률 $0$인 집합들의 합집합 밖에서는 모든 $S_n$이 그대로이므로 구하는 확률은 변하지 않는다. 그러므로 $f$의 값은 모두 $1$이나 $-1$이라 하자. $S_n \ge k$인 가장 작은 $n$, 없으면 $\infty$를 $\tau$라 하자. 같은 항목의 (1)의 (ii)에 의해 $\tau$는 멈춤 시각이고, 구하는 확률은 $P(\tau < \infty)$이다. 걸음마다 $1$씩 움직이므로 $\tau < \infty$이면 $S_\tau = k$이고 $n \le \tau$이면 $S_n \le k$이다.

$p \ge \tfrac12$라 하자. 한 걸음의 평균이 $2p - 1 \ge 0$이므로 무한 시각의 마팅게일의 (7)의 (i)에 의해 $(k - S_n)$은 상방 마팅게일이고, 멈춤 시각과 선택적 멈춤의 (2)에 의해 $L_n = k - S_{\min\{\tau, n\}}$도 그렇다. $L_n$의 값은 $0$ 이상인 정수이다. [[martingale-convergence-theorem|마팅게일 수렴 정리]]의 (4)에 의해 거의 확실히 이 열은 어떤 번호부터 변하지 않는다. $\tau = \infty$이면 $S_n$은 걸음마다 $1$씩 움직이므로 그럴 수 없다. 따라서 $P(\tau < \infty) = 1$이다.

$p < \tfrac12$라 하고 $q = 1 - p$, $r = q/p > 1$, $\theta = \ln r > 0$이라 하자. $\exp(\theta\xi_1)$의 평균은 $p \cdot r + q \cdot r^{-1} = q + p = 1$이므로 (1)에 의해 $M_n = r^{S_n}$은 마팅게일이다. 멈춘 과정 $M'_n = M_{\min\{\tau, n\}}$도 마팅게일이고 모든 $n$에서 $0 < M'_n \le r^k$이다. 마팅게일 수렴 정리의 (3)에 의해 거의 확실히 $M'_n$은 어떤 $M'_\infty$로 수렴하고 $\mathbb{E}(M'_\infty) = \mathbb{E}(M'_0) = 1$이다. $\tau < \infty$이면 $M'_\infty = r^k$이다. $\tau = \infty$이면 $M'_n = r^{S_n}$이고 이웃한 두 항의 비가 언제나 $r$이거나 $r^{-1}$이다. 극한이 양수이면 이 비가 $1$로 수렴해야 하므로 극한은 $0$이다. 따라서 거의 확실히 $M'_\infty = r^k\chi_{\{\tau < \infty\}}$이고
$$
1 = r^k\,P(\tau < \infty)
$$
이다. 곧 $P(\tau < \infty) = r^{-k} = (p/q)^k$이다.

**(3)** $\varphi(\theta) = \sum_{a \in S} \exp(\theta f(a))\,\rho(a)$는 유한 합이므로 모든 실수에서 미분가능하고 $\varphi(0) = 1$, $\varphi'(0) = \sum_{a \in S} f(a)\rho(a) = \mathbb{E}(\xi_1) < 0$이다([[derivative-rules|미분법]], [[chain-rule|연쇄 법칙]]). 미분계수의 정의에 의해 $\varphi(t) < 1$인 $t > 0$이 있다. $f(a) > 0$이고 $\rho(a) > 0$인 $a \in S$를 하나 잡으면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $\theta > 0$일 때 $\varphi(\theta) \ge \rho(a)(1 + \theta f(a))$이므로, $T > t$이고 $\varphi(T) \ge 1$인 $T$가 있다. $\varphi$는 연속이므로 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $\varphi(\theta) = 1$인 $\theta \in [t, T]$가 있다.
:::

## 예시와 반례

:::example[두 칸 오르거나 한 칸 내리는 걷기]
걸음이 확률 $\tfrac17$로 $2$, 확률 $\tfrac67$로 $-1$이라 하자. 평균은 $\tfrac27 - \tfrac67 = -\tfrac47$이다. $z = \exp(\theta)$로 두면 $\tfrac17z^2 + \tfrac67z^{-1} = 1$이고, $z = 2$가 $\tfrac47 + \tfrac37 = 1$로 맞는다. 따라서 (1)에 의해 언젠가 $k$ 이상이 될 확률은 $2^{-k}$ 이하이다. 이 경우에는 등식이 아니다. $k = 1$일 때 처음 $1$ 이상이 되는 시각을 $\tau$라 하면 $S_\tau$는 $1$이거나 $2$이고, $0$ 이상인 상방 마팅게일을 멈춘 값의 평균은 처음 값 $1$ 이하이므로 $2P(\tau < \infty, S_\tau = 1) + 4P(\tau < \infty, S_\tau = 2) \le 1$이다. 첫걸음에 곧바로 $2$에 이를 확률이 $\tfrac17$이므로 $P(\tau < \infty) \le \tfrac12 - \tfrac17$이다.
:::

:::example[기다리는 줄의 길이]
창구 하나가 $1$분에 한 사람을 맡고, 그 $1$분 동안 새로 온 사람의 수에서 $1$을 뺀 것을 $\xi_n$이라 하자. 줄의 길이를 $W_0 = 0$, $W_n = \max\{W_{n-1} + \xi_n,\, 0\}$으로 정하면, 귀납법으로 $W_n = \max_{0 \le m \le n} (S_n - S_m)$이다. $S_n - S_m = \xi_{m+1} + \dots + \xi_n$은 뒤에서부터 더한 합이고, $\xi_1, \dots, \xi_n$을 거꾸로 늘어놓아도 결합분포가 같으므로 $W_n$은 $\max_{0 \le m \le n} S_m$과 같은 분포를 갖는다. 그러므로 (1)에 의해 모든 $n$에서 $P(W_n \ge x) \le \exp(-\theta x)$이다. $1$분마다 두 사람이 올 확률이 $0.3$이고 아무도 오지 않을 확률이 $0.7$이면, 언제 보더라도 줄이 $10$명 이상일 확률은 $(\tfrac37)^{10}$ 이하이고 이것은 $0.0003$보다 작다.
:::

:::counterexample[평균이 양수일 때]
$\mathbb{E}(\xi_1) > 0$이면 (1)의 가정을 만족하는 $\theta > 0$이 없다. $\exp(z) \ge 1 + z$이므로 왼쪽의 합은 $1 + \theta\,\mathbb{E}(\xi_1)$ 이상이고 이것은 $1$보다 크다. 이때 걷기는 평균하여 올라가므로 높은 곳에 이를 확률이 작을 까닭도 없다. (2)의 $p > \tfrac12$에서 확률은 모든 $k$에서 $1$이다.
:::

## 확인 질문

:::check[$p < \tfrac12$일 때 (2)의 걷기가 이르는 가장 높은 곳의 평균은?]
가장 높은 곳을 $H$라 하면 $P(H \ge k) = (\tfrac{p}{1-p})^k$이고, 이것은 $k$가 커질 때 $0$으로 가므로 $H$는 거의 확실히 유한하다. 평균은 $\sum_{k=1}^{\infty} P(H \ge k)$이고, 공비가 $\tfrac{p}{1-p}$인 기하급수이므로 $\tfrac{p}{1 - 2p}$이다. $p = \tfrac13$이면 평균 $1$, $p = 0.49$이면 $24.5$이다.
:::

:::check[(2)에서 $p = \tfrac12$이면 확률이 $1$이다. 이것은 $\tfrac{p}{1-p} = 1$과 맞는데, (1)로는 왜 얻을 수 없는가?]
$p = \tfrac12$이면 $\exp(\theta)$와 $\exp(-\theta)$의 평균이 $1$인 $\theta$는 $0$뿐이다. $\theta = 0$이면 상계는 $1$이어서 아무 말도 하지 않는다. 또 (1)은 확률이 크지 않다는 것만 말하므로, 확률이 $1$이라는 것은 다른 방법으로 보여야 한다. 증명에서는 정숫값인 마팅게일의 수렴을 썼다.
:::
