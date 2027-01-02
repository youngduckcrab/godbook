---
title: 스넬 포락
title_en: Snell Envelope
aliases: [Snell envelope, 최적 정지의 값 과정, 가장 작은 상방 마팅게일]
kind: theorem
field: probability
msc: ["60G40"]
level: undergrad
summary: 멈추면 받는 보수의 열이 주어졌을 때, 마지막 시각부터 거꾸로 지금의 보수와 다음 값의 평균 가운데 큰 쪽을 적어 나간 열을 스넬 포락이라 한다. 이것이 보수 이상인 상방 마팅게일 가운데 가장 작다는 것과, 값이 보수보다 큰 곳에서는 평균 손실이 없다는 것을 증명한다.
requires: [finite-supermartingale, finite-martingale, conditional-expectation-as-a-function, mathematical-induction, absolute-value, order-properties-of-reals]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, Appendix B, Theorem 15 의 (a), 식 (15), (17) (p.25)"
    checked: original
    note: "출처는 멈춤 시각에 대한 최댓값 (15)로 값을 정하고 거꾸로 셈하는 식 (17)을 끌어낸 다음, 가장 작은 상방 마팅게일임을 보인다. 이 항목은 거꾸로 셈하는 식을 정의로 삼고, 멈춤 시각에 대한 최댓값이라는 것은 다음 항목으로 넘긴다. 출처는 할인한 값 Z_t/B_t 로 쓰고, 이 항목은 할인을 넣지 않은 보수의 열 하나로 쓴다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Probability/Discrete/SnellEnvelope.lean, snellEnvelopeAux (69–74행), snellEnvelope_dominates (159–164행), snellEnvelope_le_supermartingale (191–196행), snellEnvelopeAux_const_mul (199행), snellEnvelope_supermartingale (222행); SnellDoobDecomposition.lean, predictablePart_snellEnvelope_succ_of_lt (73행)"
    checked: original
    note: "출처도 거꾸로 셈하는 식을 정의로 삼는다. 멈출 수 있는 시각의 집합을 따로 두는 더 일반적인 꼴이고, 이 항목은 모든 시각에 멈출 수 있는 경우이다. (4)는 출처의 predictablePart_snellEnvelope_succ_of_lt 를 차의 식까지 적은 것이다. 출처의 두브 분해는 부호가 반대이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
역사의 자료 $Z_0, \dots, Z_N$, $Z_{\le t}$, 시각 $t$까지로 정해진다는 말, 마팅게일, 하방 마팅게일은 [[finite-martingale|유한 시각의 마팅게일]]의 것이고, 적응된 열, 상방 마팅게일, 두브 분해는 [[finite-supermartingale|유한 시각의 상방 마팅게일과 두브 분해]]의 것이며, $\mathbb{E}(X \mid Z_{\le t})$는 [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 것이다. $\max\{a, b\}$는 [[absolute-value|절댓값]]의 것이다. $N$은 $0$ 이상인 정수이고, $(\Omega, m)$은 $\Omega$가 유한집합이고 모든 $\omega \in \Omega$에서 $m(\omega) > 0$인 이산 확률공간이며, $Z_0, \dots, Z_N$은 그 위의 역사의 자료이다. 확률변수 사이의 등식과 부등식은 모든 $\omega \in \Omega$에서 성립한다는 뜻이다.

**스넬 포락.** $Y_0, \dots, Y_N$을 적응된 열이라 하자. $Y_t$를 시각 $t$에 멈추면 받는 **보수**로 읽는다. $U_N = Y_N$으로 두고, $t = N - 1, N - 2, \dots, 0$의 차례로
$$
U_t = \max\bigl\{Y_t,\ \mathbb{E}(U_{t+1} \mid Z_{\le t})\bigr\}
$$
로 정한 열 $U_0, \dots, U_N$을 $Y_0, \dots, Y_N$의 **스넬 포락**(Snell envelope)이라 한다. 오른쪽은 $\omega$마다 두 값의 최대이다.

다음이 성립한다. 아래에서 $U_0, \dots, U_N$은 적응된 열 $Y_0, \dots, Y_N$의 스넬 포락이다.

1. (**보수 이상인 가장 작은 상방 마팅게일**)
   - (i) $U_0, \dots, U_N$은 상방 마팅게일이고, $0 \le t \le N$인 모든 $t$에서 $Y_t \le U_t$이다.
   - (ii) $W_0, \dots, W_N$이 상방 마팅게일이고 모든 $t$에서 $Y_t \le W_t$이면, 모든 $t$에서 $U_t \le W_t$이다.
2. (보수를 바꾸기)
   - (i) 적응된 열 $Y'_0, \dots, Y'_N$의 스넬 포락이 $U'_0, \dots, U'_N$이고 모든 $t$에서 $Y_t \le Y'_t$이면, 모든 $t$에서 $U_t \le U'_t$이다.
   - (ii) $c$가 $0$ 이상인 실수이고 $L_0, \dots, L_N$이 마팅게일이면, $cY_0 + L_0, \dots, cY_N + L_N$의 스넬 포락은 $cU_0 + L_0, \dots, cU_N + L_N$이다.
3. (극단의 두 경우)
   - (i) 모든 $t$에서 $U_t = Y_t$인 것은 정확히 $Y_0, \dots, Y_N$이 상방 마팅게일일 때이다.
   - (ii) $Y_0, \dots, Y_N$이 하방 마팅게일이면 모든 $t$에서 $U_t = \mathbb{E}(Y_N \mid Z_{\le t})$이다.
4. (두브 분해) $U_0, \dots, U_N$의 두브 분해를 $M$, $A$라 하자. $0 \le t < N$이면
   $$
   \begin{aligned}
   &A_{t+1} - A_t \\
   &\ = \max\bigl\{Y_t - \mathbb{E}(U_{t+1} \mid Z_{\le t}),\ 0\bigr\}
   \end{aligned}
   $$
   이다. 따라서 $Y_t(\omega) < U_t(\omega)$이면 $A_{t+1}(\omega) = A_t(\omega)$이고, $A_t(\omega) < A_{t+1}(\omega)$이면 $U_t(\omega) = Y_t(\omega)$이다. 또 모든 $t$에서 $A_t \ge 0$이고 $Y_t \le U_t \le M_t$이며, $M_0 = U_0$이다.
:::

:::english
History data $Z_0, \dots, Z_N$, $Z_{\le t}$, being determined by time $t$, martingales, and submartingales are as in the entry on finite-time martingales; adapted sequences, supermartingales, and the Doob decomposition are as in the entry on finite-time supermartingales and the Doob decomposition; $\mathbb{E}(X \mid Z_{\le t})$ is as in the entry on conditional expectation as a function. $\max\{a, b\}$ is as in the entry on absolute value. $N$ is a nonnegative integer, $(\Omega, m)$ is a discrete probability space with $\Omega$ finite and $m(\omega) > 0$ for all $\omega \in \Omega$, and $Z_0, \dots, Z_N$ are history data on it. Equalities and inequalities between random variables mean that they hold at every $\omega \in \Omega$.

**Snell envelope.** Let $Y_0, \dots, Y_N$ be an adapted sequence. We read $Y_t$ as the **reward** received on stopping at time $t$. Put $U_N = Y_N$, and for $t = N - 1, N - 2, \dots, 0$ in this order put
$$
U_t = \max\bigl\{Y_t,\ \mathbb{E}(U_{t+1} \mid Z_{\le t})\bigr\}.
$$
The sequence $U_0, \dots, U_N$ is called the **Snell envelope** of $Y_0, \dots, Y_N$. The right-hand side is the maximum of the two values at each $\omega$.

The following hold. Below, $U_0, \dots, U_N$ is the Snell envelope of an adapted sequence $Y_0, \dots, Y_N$.

1. (**The smallest supermartingale that is at least the reward**)
   - (i) $U_0, \dots, U_N$ is a supermartingale, and $Y_t \le U_t$ for all $t$ with $0 \le t \le N$.
   - (ii) If $W_0, \dots, W_N$ is a supermartingale and $Y_t \le W_t$ for all $t$, then $U_t \le W_t$ for all $t$.
2. (Changing the reward)
   - (i) If $U'_0, \dots, U'_N$ is the Snell envelope of an adapted sequence $Y'_0, \dots, Y'_N$ and $Y_t \le Y'_t$ for all $t$, then $U_t \le U'_t$ for all $t$.
   - (ii) If $c$ is a nonnegative real number and $L_0, \dots, L_N$ is a martingale, then the Snell envelope of $cY_0 + L_0, \dots, cY_N + L_N$ is $cU_0 + L_0, \dots, cU_N + L_N$.
3. (Two extreme cases)
   - (i) $U_t = Y_t$ for all $t$ exactly when $Y_0, \dots, Y_N$ is a supermartingale.
   - (ii) If $Y_0, \dots, Y_N$ is a submartingale, then $U_t = \mathbb{E}(Y_N \mid Z_{\le t})$ for all $t$.
4. (Doob decomposition) Let $M$, $A$ be the Doob decomposition of $U_0, \dots, U_N$. If $0 \le t < N$, then
   $$
   \begin{aligned}
   &A_{t+1} - A_t \\
   &\ = \max\bigl\{Y_t - \mathbb{E}(U_{t+1} \mid Z_{\le t}),\ 0\bigr\}.
   \end{aligned}
   $$
   Hence if $Y_t(\omega) < U_t(\omega)$, then $A_{t+1}(\omega) = A_t(\omega)$, and if $A_t(\omega) < A_{t+1}(\omega)$, then $U_t(\omega) = Y_t(\omega)$. Moreover $A_t \ge 0$ and $Y_t \le U_t \le M_t$ for all $t$, and $M_0 = U_0$.
:::

## 직관

언제든 멈추고 그때의 보수 $Y_t$를 받을 수 있는 놀이를 생각합시다. 끝까지 오면 더 기다릴 수 없으므로 마지막 시각의 값은 $Y_N$입니다. 한 시각 앞에서는 지금 멈추어 $Y_{N-1}$을 받거나, 한 번 더 가서 평균 $\mathbb{E}(Y_N \mid Z_{\le N-1})$을 기대하거나 둘 중 하나입니다. 큰 쪽을 적고, 같은 계산을 처음까지 되풀이한 것이 스넬 포락입니다.

이름의 "포락"은 덮는 모양을 떠올리게 합니다. $U$는 보수 위를 덮는 상방 마팅게일이고, (1)은 그 가운데 가장 낮게 덮는 것이라고 말합니다. 바닥에 선 막대들 위로 천을 팽팽히 덮었을 때, 천이 막대에 닿은 곳이 $U_t = Y_t$인 곳이고 떠 있는 곳이 $U_t > Y_t$인 곳입니다. (4)는 떠 있는 곳에서는 평균 손실이 생기지 않는다고 말합니다. 손실은 닿은 곳에서만 생길 수 있습니다. 닿았는데도 손실이 $0$인 곳도 있습니다. 지금 멈추는 것과 기다리는 것의 값이 같은 곳입니다.

## 증명

:::idea
$U_t$를 정하는 식이 곧 "$Y_t$ 이상이고 다음 값의 평균 이상"입니다. 가장 작다는 것은 마지막 시각에서 시작해 한 시각씩 거꾸로 견주면 나옵니다.
:::

:::hint
(1)의 (ii)에서는 $U_{t+1} \le W_{t+1}$을 가정하고 $\mathbb{E}(U_{t+1} \mid Z_{\le t}) \le W_t$를 보이세요.
:::

:::proof
[[finite-supermartingale|유한 시각의 상방 마팅게일과 두브 분해]]의 번호를 "상방의 (1)"처럼 쓴다. 시각에 대한 [[mathematical-induction|귀납법]]은 $t = N$에서 시작해 $t + 1$에서 $t$로 내려간다. 최대의 성질은 [[absolute-value|절댓값]]의 (10)이다.

**1의 증명.** (i) 먼저 모든 $U_t$가 시각 $t$까지로 정해진다는 것을 거꾸로 가는 귀납법으로 보인다. $U_N = Y_N$은 그렇다. $U_{t+1}$이 정해졌으면 상방의 (1)의 (i)에 의해 $\mathbb{E}(U_{t+1} \mid Z_{\le t})$가 시각 $t$까지로 정해지고, [[finite-martingale|유한 시각의 마팅게일]]의 (1)의 (iii)에 의해 $U_t$도 그렇다. 정하는 식에서 $Y_t \le U_t$이고, $t < N$이면 $\mathbb{E}(U_{t+1} \mid Z_{\le t}) \le U_t$이다. 상방의 (2)의 (i)에 의해 $U_0, \dots, U_N$은 상방 마팅게일이다.

(ii) $U_N = Y_N \le W_N$이다. $t < N$이고 $U_{t+1} \le W_{t+1}$이라 하자. 상방의 (1)의 (ii)와 (2)의 (i)에 의해
$$
\begin{aligned}
\mathbb{E}(U_{t+1} \mid Z_{\le t}) &\le \mathbb{E}(W_{t+1} \mid Z_{\le t}) \\
&\le W_t
\end{aligned}
$$
이다. $Y_t \le W_t$이기도 하므로 두 수의 최대인 $U_t$도 $W_t$ 이하이다.

**2의 증명.** (i) $U'_0, \dots, U'_N$은 (1)의 (i)에 의해 상방 마팅게일이고 $Y_t \le Y'_t \le U'_t$이므로 (1)의 (ii)에서 나온다.

(ii) $cY_t + L_t$는 시각 $t$까지로 정해진다. 그 스넬 포락을 $V_0, \dots, V_N$이라 하고 $V_t = cU_t + L_t$를 거꾸로 가는 귀납법으로 보인다. $t = N$이면 양쪽이 $cY_N + L_N$이다. $t < N$이고 $V_{t+1} = cU_{t+1} + L_{t+1}$이면, 상방의 (1)의 (ii)와 (2)의 (ii)에 의해 $\mathbb{E}(V_{t+1} \mid Z_{\le t}) = c\,\mathbb{E}(U_{t+1} \mid Z_{\le t}) + L_t$이다. $c \ge 0$이므로 실수 $a$, $b$, $l$에서 $\max\{ca + l, cb + l\} = c\max\{a, b\} + l$이다([[order-properties-of-reals|순서의 성질]]에 의해 $a \le b$이면 $ca + l \le cb + l$이다). 따라서 $V_t = cU_t + L_t$이다.

**3의 증명.** (i) 모든 $t$에서 $U_t = Y_t$이면 (1)의 (i)에 의해 $Y_0, \dots, Y_N$은 상방 마팅게일이다. 거꾸로 $Y_0, \dots, Y_N$이 상방 마팅게일이면 (1)의 (ii)를 $W_t = Y_t$에 써서 $U_t \le Y_t$를 얻고, (1)의 (i)과 합치면 $U_t = Y_t$이다.

(ii) 거꾸로 가는 귀납법을 쓴다. $t = N$이면 상방의 (1)의 (i)에 의해 $\mathbb{E}(Y_N \mid Z_{\le N}) = Y_N = U_N$이다. $t < N$이고 $U_{t+1} = \mathbb{E}(Y_N \mid Z_{\le t+1})$이면 상방의 (1)의 (iv)에 의해 $\mathbb{E}(U_{t+1} \mid Z_{\le t}) = \mathbb{E}(Y_N \mid Z_{\le t})$이다. 하방 마팅게일이므로 상방의 (2)의 (ii)에 의해 이것은 $Y_t$ 이상이다. 따라서 $U_t = \mathbb{E}(Y_N \mid Z_{\le t})$이다.

**4의 증명.** 상방의 (3)에 있는 $A$의 식에 의해
$$
\begin{aligned}
&A_{t+1} - A_t = U_t - \mathbb{E}(U_{t+1} \mid Z_{\le t}) \\
&\ = \max\bigl\{Y_t - \mathbb{E}(U_{t+1} \mid Z_{\le t}),\ 0\bigr\}
\end{aligned}
$$
이다. 둘째 등호는 $U_t$를 정하는 식의 두 수에서 $\mathbb{E}(U_{t+1} \mid Z_{\le t})$를 뺀 것이다. $Y_t(\omega) < U_t(\omega)$이면 $U_t(\omega)$는 두 수 가운데 $\mathbb{E}(U_{t+1} \mid Z_{\le t})(\omega)$와 같으므로 차는 $0$이다. $A_t(\omega) < A_{t+1}(\omega)$이면 이것의 대우에 의해 $U_t(\omega) \le Y_t(\omega)$이고, (1)의 (i)과 합치면 같다. $A_0 = 0$이고 $A$는 줄지 않으므로 $A_t \ge 0$이고, $M_t = U_t + A_t \ge U_t \ge Y_t$, $M_0 = U_0$이다.
:::

## 예시와 반례

:::example[두 번의 동전 던지기에서 거꾸로 셈하기]
공정한 동전을 두 번 던집니다. 결과는 앞(H)과 뒤(T)로 된 길이 $2$인 열 넷이고 확률은 모두 $\tfrac14$입니다. $Z_0 = 0$이고 $Z_1$, $Z_2$는 첫째와 둘째 결과입니다. 보수는 $Y_0 = 3$, 첫째가 H이면 $Y_1 = 6$, T이면 $Y_1 = 1$이고, $Y_2$는 표와 같습니다.

| 결과 | $Y_2 = U_2$ | $Y_1$ | $U_1$ | $A_2$ | $M_2$ |
|---|---|---|---|---|---|
| HH | $4$ | $6$ | $6$ | $1$ | $5$ |
| HT | $6$ | $6$ | $6$ | $1$ | $7$ |
| TH | $8$ | $1$ | $4$ | $0$ | $8$ |
| TT | $0$ | $1$ | $4$ | $0$ | $0$ |

첫째가 H이면 $U_1 = \max\{6, 5\} = 6$이고, T이면 $U_1 = \max\{1, 4\} = 4$입니다. $U_0 = \max\{3, 5\} = 5$입니다. 평균 손실은 첫째가 H일 때 시각 $1$에서만 생기고 그 크기는 $6 - 5 = 1$입니다. 그곳에서 $U_1 = Y_1$인 것이 (4)와 맞습니다.
:::

:::counterexample[지금과 다음 보수만 견주기]
앞일을 다 보지 않고 $Y_t$와 $\mathbb{E}(Y_{t+1} \mid Z_{\le t})$만 견주어서는 스넬 포락이 나오지 않을 수 있습니다. $N = 2$이고 보수가 상수 $Y_0 = 1$, $Y_1 = 0$, $Y_2 = 2$이면 $U_2 = 2$, $U_1 = 2$, $U_0 = 2$입니다. 그러나 $\max\{Y_0, Y_1\} = 1$입니다. 마지막 보수만 보는 것도 모자랍니다. 보수가 $0, 1, 0$이면 $U_0 = 1$이지만 $\max\{Y_0, Y_2\} = 0$입니다.
:::

:::counterexample[음수를 곱한 보수]
(2)의 (ii)의 $c \ge 0$은 뺄 수 없습니다. $N = 1$이고 보수가 상수 $Y_0 = 0$, $Y_1 = 1$이면 $U_0 = 1$입니다. $-Y_0 = 0$, $-Y_1 = -1$의 스넬 포락은 시각 $0$에서 $0$이고 $-U_0 = -1$과 다릅니다.
:::

## 확인 질문

:::check[보수가 시각에만 달려 있는 상수의 열이면 스넬 포락은 무엇인가?]
$U_t$는 $Y_t, Y_{t+1}, \dots, Y_N$ 가운데 가장 큰 수입니다. 상수의 조건부 기댓값은 그 상수이므로 $U_t = \max\{Y_t, U_{t+1}\}$이고, 거꾸로 셈하면 그렇게 됩니다.
:::

:::check[보수에 시각마다 같은 실수를 더하면 스넬 포락은 어떻게 되는가? 시각마다 다른 실수를 더하면?]
같은 실수 $b$를 더하면 상수의 열이 마팅게일이므로 (2)의 (ii)에 의해 스넬 포락에도 $b$가 더해집니다. 시각마다 다른 실수를 더하면 그렇지 않을 수 있습니다. $N = 1$이고 $Y_0 = Y_1 = 0$에 $0$과 $1$을 더하면 보수가 $0, 1$이 되고 $U_0$은 $0$에서 $1$로 바뀌지만, 시각 $0$에 더한 수는 $0$입니다.
:::
