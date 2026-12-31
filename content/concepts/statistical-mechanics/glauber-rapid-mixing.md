---
title: 고온에서 빠르게 섞이는 글라우버 연쇄
title_en: Rapid Mixing of the Glauber Chain at High Temperature
aliases: [글라우버 연쇄의 빠른 섞임, 도브루신 조건, rapid mixing of Glauber dynamics, Dobrushin condition]
kind: theorem
field: statistical-mechanics
msc: ["60J10", "82C20"]
level: undergrad
summary: 꼭짓점마다 이웃과의 상호작용이 모두 합해 작으면, 스핀 n개의 글라우버 연쇄는 n ln n 에 비례하는 걸음이면 어느 배열에서 시작했든 이징 모형의 분포와 가까워진다.
requires: [glauber-and-metropolis-chains, ising-model-on-a-finite-graph, stochastic-matrix, hyperbolic-tangent-and-inverses, hyperbolic-cosine-and-sine, natural-logarithm, exponential-function, maximum-of-finite-set, curie-weiss-model, laws-of-exponential-function]
proof: full
sources:
  - ref: levin-luczak-peres-curie-weiss
    loc: "1.3절, p.3, 2.2절, Proposition 2.1, pp.5–6"
    checked: original
    note: "출처는 퀴리–바이스 모형에서 두 연쇄를 함께 돌리는 단조 결합의 거리가 한 걸음에 평균 1 − (1 − n·tanh(β/n))/n 배 이하로 준다는 것을 보인다. 여기서는 임의의 유한 그래프와 외부장에서, 함수가 스핀 하나에 기대는 정도의 합이 같은 꼴의 비율로 준다는 것을 결합 없이 증명한다. tanh 의 차를 tanh|J| 로 묶는 부등식은 출처의 (2.6)과 같은 것이다. 1.3절은 β < 1 이면 섞이는 시간이 n·ln n 의 상수배 이하라는 것을 앞선 결과로 인용한다. (3)과 (4)를 퀴리–바이스 모형에 쓴 것이 이에 해당한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$G = (V, E)$ 위의 상호작용 $J$, 외부장 $h$인 [[ising-model-on-a-finite-graph|이징 모형]]의 분포를 $\mu$라 하고, $n = |V|$, $P$를 그 [[glauber-and-metropolis-chains|글라우버 연쇄]]라 하자. $J$와 $h$의 부호에는 조건이 없다. 변이 없는 꼭짓점의 합은 $0$으로 보고
$$
\alpha = \max_{x \in V}\ \sum_{y \in \Gamma_G(x)}\tanh|J_{xy}|
$$
로 둔다. 함수 $f : \{-1, 1\}^V \to \mathbb{R}$와 $x \in V$에 대하여
$$
\begin{aligned}
\delta_x(f) &= \max_\sigma|f(\sigma^{x+}) - f(\sigma^{x-})|, \\
\Delta(f) &= \sum_{x \in V}\delta_x(f)
\end{aligned}
$$
로 두고, $Pf$를 $\sigma$에서의 값이 $\sum_\tau P(\sigma, \tau)f(\tau)$인 함수라 한다. $\alpha < 1$이라 하고 $\rho = 1 - \dfrac{1 - \alpha}{n}$로 쓰면 $0 \le \rho < 1$이고 다음이 성립한다.

1. (한 걸음에 줄어드는 비율) 모든 $f$에서 $\Delta(Pf) \le \rho\,\Delta(f)$이다.
2. (섞이는 빠르기) $0$ 이상인 모든 정수 $t$, 모든 배열 $\sigma$, 모든 $B \subseteq \{-1, 1\}^V$에서
   $$
   \begin{aligned}
   &|P^t(\sigma, B) - \mu(B)| \\
   &\quad \le n\rho^t \\
   &\quad \le n\exp\Bigl(-\frac{(1 - \alpha)t}{n}\Bigr)
   \end{aligned}
   $$
   이다.
3. (충분한 걸음 수) $0 < \varepsilon \le 1$이고 $t \ge \dfrac{n}{1 - \alpha}\ln\dfrac{n}{\varepsilon}$이면 모든 $\sigma$와 $B$에서 $|P^t(\sigma, B) - \mu(B)| \le \varepsilon$이다.
4. (두 경우) 모든 꼭짓점의 이웃이 $D$개 이하이고 모든 상호작용이 $\beta \ge 0$이면 $\alpha \le D\tanh\beta$이다. 역온도가 $\beta$이고 스핀이 $n$개인 [[curie-weiss-model|퀴리–바이스 모형]]에서는 $\alpha = (n - 1)\tanh\dfrac{\beta}{n} \le \beta$이므로, $\beta < 1$이면 (2)와 (3)을 쓸 수 있다.
:::

:::english
Let $\mu$ be the distribution of the Ising model on $G = (V, E)$ with coupling $J$ and external field $h$, let $n = |V|$, and let $P$ be its Glauber chain. No condition is put on the signs of $J$ and $h$. With the sum for a vertex without edges read as $0$, put
$$
\alpha = \max_{x \in V}\ \sum_{y \in \Gamma_G(x)}\tanh|J_{xy}|.
$$
For a function $f : \{-1, 1\}^V \to \mathbb{R}$ and $x \in V$ put
$$
\begin{aligned}
\delta_x(f) &= \max_\sigma|f(\sigma^{x+}) - f(\sigma^{x-})|, \\
\Delta(f) &= \sum_{x \in V}\delta_x(f),
\end{aligned}
$$
and let $Pf$ be the function whose value at $\sigma$ is $\sum_\tau P(\sigma, \tau)f(\tau)$. Suppose $\alpha < 1$ and write $\rho = 1 - \dfrac{1 - \alpha}{n}$. Then $0 \le \rho < 1$, and the following hold.

1. (Contraction in one step) $\Delta(Pf) \le \rho\,\Delta(f)$ for every $f$.
2. (Speed of mixing) For every integer $t \ge 0$, every configuration $\sigma$ and every $B \subseteq \{-1, 1\}^V$
   $$
   \begin{aligned}
   &|P^t(\sigma, B) - \mu(B)| \\
   &\quad \le n\rho^t \\
   &\quad \le n\exp\Bigl(-\frac{(1 - \alpha)t}{n}\Bigr).
   \end{aligned}
   $$
3. (A sufficient number of steps) If $0 < \varepsilon \le 1$ and $t \ge \dfrac{n}{1 - \alpha}\ln\dfrac{n}{\varepsilon}$, then $|P^t(\sigma, B) - \mu(B)| \le \varepsilon$ for all $\sigma$ and $B$.
4. (Two cases) If every vertex has at most $D$ neighbours and every coupling is $\beta \ge 0$, then $\alpha \le D\tanh\beta$. For the Curie–Weiss model with $n$ spins at inverse temperature $\beta$, $\alpha = (n - 1)\tanh\dfrac{\beta}{n} \le \beta$, so (2) and (3) apply if $\beta < 1$.
:::

## 직관

처음 배열이 스핀 하나만 다른 두 연쇄를 생각합니다. 다른 그 스핀이 골라져 다시 뽑히면 차이가 지워집니다. 이런 일은 $n$걸음에 한 번쯤 일어납니다. 반대로 그 스핀의 이웃이 골라지면, 이웃의 조건부 확률이 두 연쇄에서 조금 달라 차이가 이웃으로 옮을 수 있습니다. 옮는 정도는 이웃마다 $\tanh|J|$ 이하이고 모두 합하면 $\alpha$ 이하입니다. $\alpha < 1$이면 지워지는 쪽이 옮는 쪽보다 빠릅니다.

증명은 두 연쇄를 함께 돌리는 대신 함수를 봅니다. $\delta_x(f)$는 $f$의 값이 $x$의 스핀에 얼마나 기대는지를 잽니다. 연쇄를 한 걸음 돌린 뒤의 평균 $Pf$는 $f$보다 덜 기대고, 여러 걸음 뒤에는 거의 상수가 됩니다. 처음 배열이 무엇이든 결과의 확률이 거의 같다는 뜻입니다.

꼭짓점이 $n$개이면 모든 스핀을 한 번씩은 다시 뽑아야 하므로 적어도 $n$에 비례하는 걸음이 필요하리라 짐작할 수 있습니다. 여기서 얻는 걸음 수는 그것에 $\ln n$이 곱해진 정도입니다.

## 증명

:::idea
$x$의 스핀을 다시 뽑으면 $\delta_x$는 $0$이 되고, 대신 이웃 $y$의 $\delta_y$가 많아야 $\tanh|J_{xy}|\,\delta_x$만큼 늘어난다. $x$에 대하여 평균한다.
:::

:::hint
실수 $s$와 $u \ge 0$에서 $\tanh(s + u) - \tanh(s - u) \le 2\tanh u$이다. 왼쪽을 $\cosh$로 통분하여라.
:::

:::proof
$n \ge 1$이고 $0 \le \alpha < 1$이므로 $0 \le \rho < 1$이다.

*탄젠트의 차.* $s$가 실수이고 $u \ge 0$이라 하자. 덧셈 공식에 의해
$$
\begin{aligned}
&\tanh(s + u) - \tanh(s - u) \\
&\quad = \frac{\sinh(2u)}{\cosh(s + u)\cosh(s - u)} \\
&\quad = \frac{2\sinh(2u)}{\cosh(2s) + \cosh(2u)}
\end{aligned}
$$
이다. $\cosh(2s) \ge 1$이므로 이것은 $\dfrac{2\sinh(2u)}{1 + \cosh(2u)} = 2\tanh u$ 이하이고, $0$ 이상이다.

**(1)** $P_x$를 글라우버 연쇄의 정의의 것이라 하고 $P_xf$를 같은 방법으로 정하자. $Pf = \frac{1}{n}\sum_x P_xf$이고
$$
\begin{aligned}
(P_xf)(\sigma) = {} & a_x(\sigma)f(\sigma^{x+}) \\
& + (1 - a_x(\sigma))f(\sigma^{x-})
\end{aligned}
$$
이다. 오른쪽은 $\sigma_x$에 따라 달라지지 않으므로 $\delta_x(P_xf) = 0$이다. $y \ne x$라 하고 $\sigma$를 고정하자. $\sigma' = \sigma^{y+}$, $\sigma'' = \sigma^{y-}$, $a' = a_x(\sigma')$, $a'' = a_x(\sigma'')$으로 쓰면
$$
\begin{aligned}
&(P_xf)(\sigma') - (P_xf)(\sigma'') \\
&= a'\bigl(f(\sigma'^{x+}) - f(\sigma''^{x+})\bigr) \\
&\quad + (1 - a')\bigl(f(\sigma'^{x-}) - f(\sigma''^{x-})\bigr) \\
&\quad + (a' - a'')\bigl(f(\sigma''^{x+}) - f(\sigma''^{x-})\bigr)
\end{aligned}
$$
이다. 처음 두 줄의 합의 절댓값은 $\delta_y(f)$ 이하이다. $x$와 $y$가 이웃이 아니면 $a' = a''$이다. 이웃이면 $y$ 밖의 스핀에서 오는 수 $s$가 있어 $a' - a'' = \frac{1}{2}(\tanh(s + J_{xy}) - \tanh(s - J_{xy}))$이고, 위의 부등식에 의해 $|a' - a''| \le \tanh|J_{xy}|$이다. 이웃이 아닐 때 $J_{xy} = 0$으로 읽으면 어느 경우에나
$$
\delta_y(P_xf) \le \delta_y(f) + \tanh|J_{xy}|\,\delta_x(f)
$$
이다. $y \ne x$에 대하여 더하면
$$
\begin{aligned}
\Delta(P_xf) &\le \Delta(f) - \delta_x(f) + \alpha\,\delta_x(f) \\
&= \Delta(f) - (1 - \alpha)\delta_x(f)
\end{aligned}
$$
이다. $\Delta$는 함수의 합에서 각 값의 합 이하이고 양수배를 그대로 꺼내므로, $x$에 대하여 더해 $n$으로 나누면
$$
\begin{aligned}
\Delta(Pf) &\le \Delta(f) - \frac{1 - \alpha}{n}\sum_{x \in V}\delta_x(f) \\
&= \rho\,\Delta(f)
\end{aligned}
$$
이다.

**(2)** $f$를 $B$의 지시함수라 하자. $\delta_x(f) \le 1$이므로 $\Delta(f) \le n$이고, (1)을 되풀이하면 $g = P^tf$에서 $\Delta(g) \le n\rho^t$이다. $g(\sigma) = P^t(\sigma, B)$이다. 두 배열 $\sigma$, $\tau$는 꼭짓점의 스핀을 하나씩 바꾸어 이을 수 있고 $x$의 스핀을 바꿀 때 $g$는 많아야 $\delta_x(g)$만큼 변하므로 $|g(\sigma) - g(\tau)| \le \Delta(g)$이다. 글라우버 연쇄와 메트로폴리스 연쇄의 (1)의 (i)과 (2)에 의해 $\mu(B) = \sum_\tau\mu(\tau)g(\tau)$이므로
$$
\begin{aligned}
&|g(\sigma) - \mu(B)| \\
&\le \sum_\tau\mu(\tau)|g(\sigma) - g(\tau)| \\
&\le n\rho^t
\end{aligned}
$$
이다. 실수 $u$에서 $1 - u \le \exp(-u)$이므로 $\rho \le \exp(-\frac{1 - \alpha}{n})$이고 둘째 부등식을 얻는다.

**(3)** 이때 $\frac{(1 - \alpha)t}{n} \ge \ln\frac{n}{\varepsilon}$이므로 $n\exp(-\frac{(1-\alpha)t}{n}) \le \varepsilon$이다.

**(4)** 첫째 문장은 정의에서 나온다. 퀴리–바이스 모형은 모든 상호작용이 $\beta/n$인 완전그래프 위의 이징 모형이고(퀴리–바이스 모형의 (1)) 꼭짓점마다 이웃이 $n - 1$개이므로 $\alpha = (n - 1)\tanh\frac{\beta}{n}$이다. $u \ge 0$이면 $\tanh u \le u$이므로($\tanh$의 도함수가 $1$ 이하이다) $\alpha \le \frac{(n - 1)\beta}{n} \le \beta$이다.
:::

## 예시와 반례

:::example[상호작용이 없을 때]
모든 $J_e = 0$이면 $\alpha = 0$이고 $\rho = 1 - \frac{1}{n}$입니다. 스핀을 하나씩 골라 새로 뽑을 뿐이므로, 아직 한 번도 골라지지 않은 꼭짓점이 있을 때만 처음 배열의 흔적이 남습니다. 어떤 꼭짓점이 $t$걸음 동안 골라지지 않을 확률은 $(1 - \frac{1}{n})^t$이고, 꼭짓점 $n$개에 대하여 더하면 (2)의 어림 $n\rho^t$과 같습니다.
:::

:::example[평면 격자의 상자]
$\mathbb{Z}^2$의 상자에서 모든 상호작용이 $\beta$이면 $\alpha \le 4\tanh\beta$입니다. $\tanh\beta \le \frac{1}{8}$이면 $\alpha \le \frac{1}{2}$이고, 자리가 $n = 10^4$개이고 $\varepsilon = 0.01$이면 $t \ge 2\cdot 10^4\ln 10^6 \approx 2.8\cdot 10^5$걸음으로 충분합니다. 자리마다 평균 $28$번쯤 다시 뽑는 것입니다. 경계 조건을 바꾸면 외부장만 바뀌므로 같은 수를 쓸 수 있습니다.
:::

:::counterexample[조건 α < 1 은 필요한 조건이 아니다]
점들이 한 줄로 이어진 그래프에서 점이 셋 이상이고 $\tanh\beta \ge \frac{1}{2}$이면 $\alpha = 2\tanh\beta \ge 1$이므로 이 정리는 아무 말도 하지 않습니다. 그래도 글라우버 연쇄는 정칙 연쇄이므로 $\mu$로 수렴합니다. 조건이 깨졌다는 것은 이 방법으로 빠르기를 얻지 못했다는 뜻이고, 느리다는 뜻이 아닙니다.
:::

## 확인 질문

:::check[외부장의 크기가 α 에 나타나지 않는 까닭은 무엇인가?]
이웃의 스핀 하나가 바뀔 때 $x$의 조건부 확률이 변하는 양을 $\tanh|J_{xy}|$로 어림했고, 이 어림은 나머지에서 오는 수 $s$가 무엇이든 성립하기 때문입니다. 외부장은 $s$에 들어갑니다. $J_{xy} \ne 0$이고 $s \ne 0$이면 실제 변화는 이 어림보다 작습니다.
:::

:::check[(2)의 어림이 쓸모 있으려면 t 가 얼마나 커야 하는가?]
확률의 차는 늘 $1$ 이하이므로 $n\rho^t < 1$이 되어야 새로운 것을 알려 줍니다. $\exp$로 쓴 어림에서는 $t > \frac{n\ln n}{1 - \alpha}$일 때입니다.
:::
