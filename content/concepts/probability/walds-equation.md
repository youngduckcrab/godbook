---
title: 왈드 등식
title_en: Wald's Equation
aliases: [왈드의 항등식, 왈드의 둘째 등식, 무작위 개수의 합의 평균, Wald's identity, Wald's lemma, Wald's second equation, expectation of a random sum]
kind: theorem
field: probability
msc: ["60G40", "60G50"]
level: undergrad
summary: "독립이고 분포가 같은 확률변수를 멈춤 시각까지 더한 합의 평균은 한 항의 평균에 멈춤 시각의 평균을 곱한 것이다. 멈춤 시각의 평균이 유한할 때 이 등식과, 평균을 뺀 합의 제곱의 평균이 한 항의 분산에 멈춤 시각의 평균을 곱한 것이라는 둘째 등식을 증명한다."
requires: [path-space-over-countable-times, expectation-on-a-path-space, almost-sure-limits-and-expectations, independent-coordinates-and-transfer, martingale-on-a-path-space, stopping-times-on-a-path-space, geometric-series, indicator-function, absolute-value]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 2절, Proposition 2.9 (p.103), Exercise 2.12 (iii) (p.104), 1절, Example 1.4 (p.95–96)"
    checked: original
    note: "출처에는 멈춤 시각의 평균이 유한하고 증분이 유계인 경우의 선택적 멈춤이 연습문제로 있고, 증명은 적혀 있지 않다. 이 항목의 (1)은 증분이 독립이고 분포가 같은 합에서 유계라는 조건을 평균이 있다는 조건으로 바꾼 등식이다. (2)는 멈춘 과정(Proposition 2.9)의 증분의 직교를 쓴다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.4절, Theorem 2.4.3 (p.31), Example 2.4.6 (p.32–33)"
    checked: original
    note: "멈춘 과정이 마팅게일이라는 것과, 대칭인 걷기가 두 벽 가운데 하나에 처음 닿는 시각의 예이다. 둘째 확인 질문이 같은 걷기를 다룬다. 출처는 어느 벽에 먼저 닿는지의 확률을 구하고, 이 항목은 닿는 시각의 평균을 구한다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/04-more-random-walks.Rmd:716 (Wald's identity and Gambler's ruin), source/04-more-random-walks.Rmd:729, source/04-more-random-walks.Rmd:804, source/04-more-random-walks.Rmd:826, source/04-more-random-walks.Rmd:884, source/04-more-random-walks.Rmd:896"
    checked: original
    note: "729행의 정리가 (1)이다. 증명은 합의 각 항에 아직 멈추지 않았다는 지시함수를 곱해 기댓값을 셈하고 꼬리 확률의 합으로 𝔼(τ) 를 얻는다. 합과 기댓값의 순서를 바꾸는 까닭은 적지 않는다. (1)의 증명도 같은 분해를 쓴다. 896행의 둘째 등식은 Var(X_τ) = 𝔼(τ)σ² 로 적혀 있고 출처는 증명을 생략한다. (2)는 S_τ − μτ 의 제곱의 평균에 대한 등식이고, μ = 0 이면 둘이 같다. 804행의 멈춤 시각이 아닌 예는 반례 '뒷일을 보고 멈추는 규칙'과 같은 발상이고, 826행의 도박꾼의 파산은 둘째 확인 질문의 걷기이며, 884행의 문제는 반례 '평균이 유한하지 않은 기다림'과 같은 대상이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.1절, Example 10.7 Heads or Tails (p.372–374)"
    checked: original
    note: "동전 내기에서 처음으로 1 만큼 앞서는 시각의 평균을 생성함수의 도함수로 구해, p > q 이면 1/(p − q) 이고 p = q 이면 무한함을 보인다. 앞의 것은 예시 '기울어진 걷기가 처음 k 에 닿는 시간'에서 k = 1 인 경우이고, 뒤의 것은 반례 '평균이 유한하지 않은 기다림'이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$S$, $\Omega = S^{\mathbb{Z}_{\ge 0}}$, $P$, 좌표 $X_0, X_1, \dots$는 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 것이고, 멈춤 시각 $\tau$와 그 평균 $\mathbb{E}(\tau) = \sum_{n=0}^{\infty} P(\tau > n)$은 [[stopping-times-on-a-path-space|경로 공간 위의 멈춤 시각과 선택적 멈춤]]의 것이다. $P$는 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1)과 같이 이산 확률공간 $(S, \rho_0)$과 $(S, \rho)$가 정하는 확률로서, 좌표는 서로 독립이고 $X_0$은 $\rho_0$을, 자연수 $n$마다 $X_n$은 $\rho$를 따른다고 하자. $f : S \to \mathbb{R}$는 $\sum_{a \in S} |f(a)|\,\rho(a) < \infty$인 함수이고, 자연수 $n$에 대하여
$$
\xi_n = f(X_n), \qquad \mu = \mathbb{E}(\xi_n)
$$
으로 둔다. $\mu = \sum_{a \in S} f(a)\,\rho(a)$는 $n$에 관계없다. 멈춤 시각 $\tau$에 대하여 $\tau(x) < \infty$이면
$$
S_\tau(x) = \sum_{k=1}^{\tau(x)} \xi_k(x),
$$
$\tau(x) = \infty$이면 $S_\tau(x) = 0$으로 정한다. $\tau(x) = 0$이면 합은 $0$이다.

$\mathbb{E}(\tau) < \infty$라 하자. 다음이 성립한다.

1. (왈드 등식) $S_\tau$는 적분가능하고
   $$
   \mathbb{E}(S_\tau) = \mu\,\mathbb{E}(\tau)
   $$
   이다.
2. (둘째 등식) $\sum_{a \in S} f(a)^2 \rho(a) < \infty$라 하고 $v = \mathbb{E}\bigl((\xi_1 - \mu)^2\bigr)$, $D(x) = S_\tau(x) - \mu\,\tau(x)$($\tau(x) = \infty$이면 $D(x) = 0$)로 두자. $D^2$은 적분가능하고
   $$
   \mathbb{E}(D^2) = v\,\mathbb{E}(\tau)
   $$
   이다. 특히 $\mu = 0$이면 $\mathbb{E}(S_\tau^2) = v\,\mathbb{E}(\tau)$이다.
:::

:::english
$S$, $\Omega = S^{\mathbb{Z}_{\ge 0}}$, $P$ and the coordinates $X_0, X_1, \dots$ are as in the entry on martingales on a path space; a stopping time $\tau$ and its mean $\mathbb{E}(\tau) = \sum_{n=0}^{\infty} P(\tau > n)$ are as in the entry on stopping times on a path space. Let $P$ be the probability determined, as in part (1) of the entry on independent coordinates and transfer, by discrete probability spaces $(S, \rho_0)$ and $(S, \rho)$: the coordinates are mutually independent, $X_0$ follows $\rho_0$, and $X_n$ follows $\rho$ for every natural number $n$. Let $f : S \to \mathbb{R}$ be a function with $\sum_{a \in S} |f(a)|\,\rho(a) < \infty$, and for a natural number $n$ put
$$
\xi_n = f(X_n), \qquad \mu = \mathbb{E}(\xi_n).
$$
$\mu = \sum_{a \in S} f(a)\,\rho(a)$ does not depend on $n$. For a stopping time $\tau$ put
$$
S_\tau(x) = \sum_{k=1}^{\tau(x)} \xi_k(x)
$$
if $\tau(x) < \infty$, and $S_\tau(x) = 0$ if $\tau(x) = \infty$. If $\tau(x) = 0$ the sum is $0$.

Let $\mathbb{E}(\tau) < \infty$. The following hold.

1. (Wald's equation) $S_\tau$ is integrable and
   $$
   \mathbb{E}(S_\tau) = \mu\,\mathbb{E}(\tau).
   $$
2. (Second equation) Let $\sum_{a \in S} f(a)^2 \rho(a) < \infty$, and put $v = \mathbb{E}\bigl((\xi_1 - \mu)^2\bigr)$ and $D(x) = S_\tau(x) - \mu\,\tau(x)$ ($D(x) = 0$ if $\tau(x) = \infty$). Then $D^2$ is integrable and
   $$
   \mathbb{E}(D^2) = v\,\mathbb{E}(\tau).
   $$
   In particular $\mathbb{E}(S_\tau^2) = v\,\mathbb{E}(\tau)$ if $\mu = 0$.
:::

## 직관

한 판의 상금의 평균이 $\mu$인 놀이를 $n$판 하면 받는 돈의 평균은 $n\mu$입니다. 판의 수를 미리 정하지 않고 그때그때의 결과를 보며 그만둔다면 어떨까요? 왈드 등식은 그래도 "한 판의 평균 × 판의 수의 평균"이라고 답합니다. 그만두는 규칙을 아무리 공들여 짜도 한 판에 평균 $\mu$씩 받는다는 사실은 달라지지 않습니다.

까닭은 $k$번째 판을 할지를 정하는 때에 있습니다. $k$번째 판을 한다는 것은 $k - 1$번째까지 보고 아직 그만두지 않았다는 것입니다. 이 결정은 $k$번째 판의 결과와 독립이므로, $k$번째 판이 벌어들이는 돈의 평균은 $\mu$에 "$k$번째 판을 할 확률"을 곱한 것입니다. 이 확률을 $k$에 걸쳐 더하면 판의 수의 평균이 됩니다.

여기에 두 가지가 필요합니다. 그만두는 규칙이 앞날을 보지 않아야 하고, 판의 수의 평균이 유한해야 합니다. 뒤의 조건이 빠지면 등식의 오른쪽이 뜻을 잃습니다. 공정한 걷기가 처음 $1$에 닿을 때까지 더하면 $\mu = 0$인데 합은 $1$입니다.

이 등식은 평균 시간을 구하는 데에 거꾸로 쓰이는 일이 많습니다. 멈춘 자리 $S_\tau$를 알면 $\mathbb{E}(\tau) = \mathbb{E}(S_\tau)/\mu$로 기다리는 시간의 평균이 나옵니다. $\mu = 0$이면 이렇게 할 수 없는데, 그때는 둘째 등식이 같은 일을 합니다.

## 증명

:::idea
$S_\tau = \sum_{k=1}^{\infty} \xi_k\,\chi_{\{\tau \ge k\}}$로 쓴다. $\chi_{\{\tau \ge k\}}$는 시각 $k - 1$까지로 정해지므로 $\xi_k$와 독립이고, 항마다 기댓값이 곱으로 나뉜다. 둘째 등식에서는 평균을 뺀 합을 $\min\{\tau, n\}$에서 멈춘 마팅게일의 증분이 직교한다는 것을 쓰고 $n$을 키운다.
:::

:::hint
$\sum_{k=1}^{\infty} P(\tau \ge k) = \sum_{n=0}^{\infty} P(\tau > n)$이다.
:::

:::hint
실수 $a$, $b$와 양의 실수 $\varepsilon$에 대하여 $|a^2 - b^2| \le \tfrac{1}{2\varepsilon}(a - b)^2 + \varepsilon(a^2 + b^2)$이다. $(a - b)^2$의 평균이 작고 $a^2$, $b^2$의 평균이 유계이면 $a^2$과 $b^2$의 차의 평균도 작다.
:::

:::proof
[[expectation-on-a-path-space|경로 공간 위의 기댓값]], [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]], [[martingale-on-a-path-space|무한 시각의 마팅게일]], [[stopping-times-on-a-path-space|경로 공간 위의 멈춤 시각과 선택적 멈춤]]의 번호를 차례로 "기댓값의 (n)", "극한의 (n)", "마팅게일의 (n)", "멈춤의 (n)"으로 인용한다. 자연수 $k$에 대하여 $B_k = \chi_{\{\tau \ge k\}}$로 두자. $\{\tau \ge k\} = \{\tau > k-1\}$이므로 $B_k$는 $\{0, \dots, k-1\}$의 함수이고 $\sum_{k=1}^{\infty} \mathbb{E}(B_k) = \mathbb{E}(\tau)$이다. 멈춤의 (1)의 (iv)에 의해 거의 확실히 $\tau < \infty$이다. $g : S \to \mathbb{R}$이고 $g(X_k)$가 적분가능하면 마팅게일의 (7)의 (i)에 의해
$$
\mathbb{E}(g(X_k)B_k) = \mathbb{E}(g(X_1))\,\mathbb{E}(B_k)
$$
이다. 이것을 (*)라 하자.

**(1)** $\xi_k B_k$는 적분가능한 유한 시각의 함수이므로 표준 급수 표현들이 급수 표현의 족이다. (*)를 $g = |f|$에 쓰면
$$
\begin{aligned}
&\sum_{k=1}^{\infty} \mathbb{E}(|\xi_k B_k|) \\
&\quad = \mathbb{E}(|\xi_1|) \sum_{k=1}^{\infty} \mathbb{E}(B_k) \\
&\quad = \mathbb{E}(|\xi_1|)\,\mathbb{E}(\tau) < \infty
\end{aligned}
$$
이다. $\tau(x) < \infty$이면 $S_\tau(x) = \sum_{k=1}^{\infty} \xi_k(x) B_k(x)$이다. 기댓값의 (5)의 (iii)에 의해 $S_\tau$는 적분가능하고, (*)를 $g = f$에 쓰면
$$
\begin{aligned}
\mathbb{E}(S_\tau) &= \sum_{k=1}^{\infty} \mathbb{E}(\xi_k B_k) \\
&= \mu \sum_{k=1}^{\infty} \mathbb{E}(B_k) = \mu\,\mathbb{E}(\tau)
\end{aligned}
$$
이다.

**(2)** $M_n = \sum_{k=1}^{n} (\xi_k - \mu)$는 마팅게일의 (7)의 (ii)에 의해 마팅게일이다. $Y_n = M_{\min\{\tau, n\}} = \sum_{k=1}^{n} (\xi_k - \mu)B_k$로 두자. 멈춤의 (2)에 의해 $(Y_n)$은 마팅게일이다. $(\xi_k - \mu)^2$이 적분가능하고 $Y_n^2 \le n\sum_{k=1}^{n} (\xi_k - \mu)^2$이므로($n \ge 1$) 모든 $Y_n^2$은 적분가능하다. $B_k^2 = B_k$이므로 (*)에 의해 $\mathbb{E}\bigl((Y_k - Y_{k-1})^2\bigr) = v\,\mathbb{E}(B_k)$이고, 마팅게일의 (5)에 의해 $m \le n$이면
$$
\begin{aligned}
\mathbb{E}\bigl((Y_n - Y_m)^2\bigr) &= v \sum_{k=m+1}^{n} \mathbb{E}(B_k), \\
\mathbb{E}(Y_n^2) &= v \sum_{k=1}^{n} \mathbb{E}(B_k)
\end{aligned}
$$
이다($Y_0 = 0$). 따라서 모든 $n$에서 $\mathbb{E}(Y_n^2) \le C$이다. 여기서 $C = v\,\mathbb{E}(\tau)$이다.

실수 $a$, $b$와 양의 실수 $\varepsilon$에 대하여
$$
\begin{aligned}
|a^2 - b^2| &= |a - b|\,|a + b| \\
&\le \tfrac{1}{2\varepsilon}(a - b)^2 + \tfrac{\varepsilon}{2}(a + b)^2 \\
&\le \tfrac{1}{2\varepsilon}(a - b)^2 + \varepsilon(a^2 + b^2)
\end{aligned}
$$
이다. $a = Y_n$, $b = Y_m$으로 두면 $m \le n$일 때
$$
\begin{aligned}
&\mathbb{E}(|Y_n^2 - Y_m^2|) \\
&\quad \le \frac{v}{2\varepsilon} \sum_{k=m+1}^{\infty} \mathbb{E}(B_k) + 2\varepsilon C
\end{aligned}
$$
이다. 양의 실수 $\eta$가 주어지면 $2\varepsilon C \le \tfrac{\eta}{2}$인 $\varepsilon$을 먼저 정하고, 수렴하는 급수의 나머지가 $0$으로 가는 것을 써서 첫 항이 $\tfrac{\eta}{2}$ 이하가 되는 $m$을 잡을 수 있다. 그러므로 $(Y_n^2)$은 극한의 (4)의 첫 가정을 만족한다. $\tau(x) < \infty$이면 $n \ge \tau(x)$인 모든 $n$에서 $Y_n(x) = D(x)$이므로 거의 확실히 $Y_n^2 \to D^2$이다. 극한의 (4)에 의해 $D^2$은 적분가능하고 $\mathbb{E}(D^2) = \lim_{n \to \infty} \mathbb{E}(Y_n^2) = v\,\mathbb{E}(\tau)$이다. $\mu = 0$이면 $D = S_\tau$이다.
:::

## 예시와 반례

:::example[육이 나올 때까지 주사위의 눈을 더하기]
공정한 주사위를 $6$이 나올 때까지 던지고 나온 눈을 모두 더한다. $\tau$를 던진 횟수라 하면 $P(\tau > n) = (\tfrac{5}{6})^n$이므로 $\mathbb{E}(\tau) = 6$이고([[geometric-series|기하급수]]), 한 번의 평균은 $\tfrac{7}{2}$이다. (1)에 의해 합의 평균은 $\tfrac{7}{2} \cdot 6 = 21$이다. 다른 방법으로 셈해도 같다. 마지막은 $6$이고, 그 앞의 $\tau - 1$번은 $1$부터 $5$까지이므로 평균이 $3$이다. $6 + 3 \cdot 5 = 21$이다.
:::

:::example[기울어진 걷기가 처음 k 에 닿는 시간]
$p > \tfrac{1}{2}$이고 $P(X_t = 1) = p$, $P(X_t = -1) = 1 - p$인 독립인 좌표에서 $S_n = X_1 + \dots + X_n$이라 하고, 자연수 $k$에 대하여 $\tau$를 $S_n = k$인 가장 작은 $n$이라 하자. 한 걸음의 평균은 $\mu = 2p - 1 > 0$이다. 먼저 (1)을 유계인 멈춤 시각 $\min\{\tau, n\}$에 쓰면 $\mu\,\mathbb{E}(\min\{\tau, n\}) = \mathbb{E}(S_{\min\{\tau, n\}}) \le k$이므로 $\mathbb{E}(\tau) \le k/\mu < \infty$이다. 이제 (1)을 $\tau$에 쓸 수 있고, 거의 확실히 $S_\tau = k$이므로 $\mathbb{E}(\tau) = \tfrac{k}{2p - 1}$이다. $p = \tfrac{3}{4}$, $k = 10$이면 평균 $20$걸음이다.
:::

:::counterexample[뒷일을 보고 멈추는 규칙]
공정한 동전을 던져 앞면이면 $1$, 뒷면이면 $0$을 더한다. $\tau$를 처음 앞면이 나온 시각, $\sigma = \tau - 1$(처음부터 뒷면만 나오면 $\infty$)이라 하자. 거의 확실히 $\sigma$번째까지는 모두 뒷면이므로 그때까지의 합은 $0$이다. 그런데 $\sum_{n=0}^{\infty} P(\sigma > n) = \sum_{n=0}^{\infty} (\tfrac{1}{2})^{n+1} = 1$이고 한 번의 평균은 $\tfrac{1}{2}$이므로 곱은 $\tfrac{1}{2}$이다. $\sigma$는 다음 결과를 보아야 정해지므로 멈춤 시각이 아니고, 등식도 성립하지 않는다.
:::

:::counterexample[평균이 유한하지 않은 기다림]
공정한 걷기($p = \tfrac{1}{2}$)가 처음 $1$에 닿는 시각 $\tau$를 생각하자. 자연수 $a$에 대하여 $-a$보다 $1$에 먼저 닿을 확률은 $\tfrac{a}{a + 1}$이고(아래 둘째 확인 질문의 셈), $a$는 아무 자연수여도 되므로 $\tau$는 거의 확실히 유한하다. 한 걸음의 평균은 $0$이고 멈춘 자리는 거의 확실히 $1$이다. $\mathbb{E}(\tau) < \infty$이면 (1)에 의해 $1 = 0 \cdot \mathbb{E}(\tau) = 0$이 되므로 $\mathbb{E}(\tau) = \infty$이다. (1)에서 $\mathbb{E}(\tau) < \infty$라는 가정을 거의 확실히 $\tau < \infty$라는 가정으로 바꿀 수는 없다.
:::

## 확인 질문

:::check[$X_0$의 값으로 더할 개수를 정하는 규칙 $\tau = g(X_0)$은 멈춤 시각인가? 등식은 무엇을 말하는가?]
$\{\tau = n\} = \{g(X_0) = n\}$은 $\{0\}$으로 정해지므로 멈춤 시각이다. 이때 $\tau$는 $\xi_1, \xi_2, \dots$와 독립인 무작위 개수이다. $\mathbb{E}(\tau) < \infty$이면 무작위 개수만큼 더한 합의 평균은 개수의 평균과 한 항의 평균의 곱이다. 가게에 오는 손님의 수와 한 사람이 쓰는 돈이 독립일 때 하루 매상의 평균을 이렇게 셈한다.
:::

:::check[공정한 걷기가 $-a$나 $b$에 처음 닿는 시각의 평균을 둘째 등식으로 구하면?]
$\mu = 0$이고 $v = 1$이므로 $\mathbb{E}(\tau) = \mathbb{E}(S_\tau^2)$이다. (1)에서 $\mathbb{E}(S_\tau) = 0$이므로 $b$에 먼저 닿을 확률은 $\tfrac{a}{a + b}$이고, $\mathbb{E}(S_\tau^2) = b^2 \cdot \tfrac{a}{a + b} + a^2 \cdot \tfrac{b}{a + b} = ab$이다. 이 셈을 하려면 $\mathbb{E}(\tau) < \infty$를 먼저 알아야 한다. 둘째 등식을 $\min\{\tau, n\}$에 쓰면 $\mathbb{E}(\min\{\tau, n\}) \le a^2 + b^2$이므로 유한하다.
:::
