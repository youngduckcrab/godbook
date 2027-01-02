---
title: 이항 모형의 가격과 복제
title_en: Pricing and Replication in the Binomial Model
aliases: [역방향 계산, 이항 모형의 가격 공식, 위험중립 가격 결정, backward induction, binomial option pricing formula, delta hedging in the binomial model]
kind: theorem
field: mathematical-finance
msc: ["91G20", "60G42"]
level: undergrad
summary: 차익거래가 없는 이항 모형에서 청구권의 가격을 마지막 시각부터 거꾸로 셈하고, 복제하는 전략이 갖는 주식의 양을 다음 시각의 두 가격의 차로 적는다. 마지막 주식 가격으로 정해지는 보수이면 가격은 이항분포에 관한 합이 되고, 유럽형 콜의 가격은 오를 확률이 다른 두 이항분포의 꼬리로 나뉜다. 보수가 단조증가이거나 볼록이면 가격 함수도 그렇다.
requires: [binomial-model, multi-period-market, arbitrage-free-price-process, change-of-numeraire, complete-multi-period-market, finite-martingale, fundamental-theorem-multi-period, weighted-reflection-principle, expectation, linearity-of-expectation, finite-sum-of-reals, binomial-distribution, put-call-parity-and-bounds, convex-function, slope-inequalities-for-convex-functions, derivative-and-monotonicity, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "for_swap_fut-options.pdf, Derivative Security Pricing in the 1-Period Binomial Model, 식 (10)–(12) (p.13); 4.3 The Multi-Period Binomial Model (p.14–15); MartingalePricingDiscreteModels.pdf, 식 (11), Example 11 (p.20)"
    checked: original
    note: "식 (10)–(12)가 한 시기일 때의 (1)이다. 4.3 절은 세 시기의 콜의 가격을 거꾸로 셈해 마디마다 적고, 같은 값을 마지막 가격의 위험중립 확률로도 얻는다. 식 (11)은 만기 전의 가격을 할인한 조건부 기댓값으로 적은 것이다. 이 항목은 일반의 시기 수에서 (1)을 증명하고 (3)을 (2)와 가격의 분포에서 끌어낸다. Example 11 은 세 시기의 콜의 가격을 두 가지로 얻을 수 있다고 적고, 거꾸로 셈한 표를 싣는다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "3.2.1 Pricing European options by replication (p.50–52), Remark 3.2.1 (p.51); 3.2.2 Risk-neutral pricing of European options (p.52–56), Example 3.2.3 (p.55–56)"
    checked: original
    note: "3.2.1 절은 보수가 마지막 주식 가격의 함수일 때 포트폴리오의 값과 주식의 양을 거꾸로 구하는 식을 적는다(p.51). (1)의 두 식을 그런 보수에 쓴 것이다. 출처의 1 + r, X_n, Δ_n 이 이 항목의 R, W_t, θ^1_{t+1} 에 해당한다. Remark 3.2.1 은 이 값들이 동전의 확률에 따라 달라지지 않는다고 적는다. 3.2.2 절은 같은 값을 위험중립 확률의 조건부 기댓값으로 적고, 마지막 가격의 이항분포로 쓴 합을 적는다(p.54). (3)이 그것이다. Example 3.2.2(p.51–52)와 Example 3.2.3 은 두 시기의 콜의 가격을 복제와 위험중립 확률로 구한다. 예시 '두 시기의 콜'과 같은 발상이고 수가 다르다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Binomial/Model.lean, binomialPrice_succ_eq_onePeriod (298–302줄); MathFinLib/Models/Binomial/PathMeasure.lean, binomialPrice_eq_sum (242–245줄); MathFinLib/Models/Binomial/MartingaleRepresentation.lean, binomialPrice_replication (120–125줄)"
    checked: original
    note: "출처는 마지막 가격의 함수인 보수의 가격을 거꾸로 셈하는 식으로 정하고, 그것이 오르내림의 열 2^N 개에 걸친 할인한 평균과 같다는 것과, 그 가격에서 시작해 보수를 복제하는 전략이 있다는 것을 증명한다. (2)와 (3)에 해당하며, (3)은 오른 횟수가 같은 열을 모아 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
[[binomial-model|이항 모형]]의 $N$, $S_0$, $u$, $d$, $R$가 $0 < d < R < u$를 만족한다고 하자. 그러면 차익거래가 없고 완비 시장이다. $\hat{p} = (R - d)/(u - d)$와 하나뿐인 위험중립 확률 $q$, 역사 $h$의 두 다음 역사 $h^+$, $h^-$는 그 항목의 것이다. 거래 전략의 $\theta^0_t$와 $\theta^1_t$는 시각 $t - 1$부터 $t$까지 갖는 현금과 주식의 양이다([[multi-period-market|여러 시기의 유한 시장]]).

모든 함수 $H : \Omega \to \mathbb{R}$가 [[arbitrage-free-price-process|차익거래가 없는 가격 과정]]의 청구권이고, 복제할 수 있으며, 차익거래가 없는 가격 과정이 정확히 하나 있다. 이 과정의 시각 $t$의 값을 $H$의 시각 $t$의 **가격**이라 하고, 시각을 말하지 않으면 시각 $0$의 가격이다.

다음이 성립한다.

1. (**거꾸로 셈하기**) $H$가 청구권이라 하자. $W_N = H$로 두고, $t = N - 1, \dots, 0$의 차례로 시각 $t$까지의 역사 $h$마다
   $$
   \begin{aligned}
   W_t(h) = R^{-1}\bigl(&\hat{p}\,W_{t+1}(h^+) \\
   &+ (1 - \hat{p})\,W_{t+1}(h^-)\bigr)
   \end{aligned}
   $$
   로 정한다. 그러면 $W_0, \dots, W_N$이 $H$의 가격 과정이다. $H$를 복제하는 자기조달 거래 전략은 하나뿐이고, $0 \le t < N$과 시각 $t$까지의 역사 $h$에서
   $$
   \begin{aligned}
   &\theta^1_{t+1}(h) \\
   &\quad = \frac{W_{t+1}(h^+) - W_{t+1}(h^-)}{(u - d)\,S_t(h)}, \\
   &\theta^0_{t+1}(h) \\
   &\quad = \frac{u\,W_{t+1}(h^-) - d\,W_{t+1}(h^+)}{(u - d)\,R^{t+1}}
   \end{aligned}
   $$
   이다.
2. (마지막 가격으로 정해지는 보수) $g : (0, \infty) \to \mathbb{R}$가 함수이고 $H = g(S_N)$이라 하자. 함수 $v_0, \dots, v_N : (0, \infty) \to \mathbb{R}$를 $v_N = g$와
   $$
   \begin{aligned}
   v_t(s) = R^{-1}\bigl(&\hat{p}\,v_{t+1}(us) \\
   &+ (1 - \hat{p})\,v_{t+1}(ds)\bigr)
   \end{aligned}
   $$
   ($t = N - 1, \dots, 0$)로 정한다. $H$의 시각 $t$의 가격은 $v_t(S_t)$이고, $0 \le t < N$에서 복제하는 전략이 갖는 주식의 양은 $\theta^1_{t+1} = \Delta_t(S_t)$이다. 여기서
   $$
   \Delta_t(s) = \frac{v_{t+1}(us) - v_{t+1}(ds)}{(u - d)\,s}
   $$
   이다.
3. (이항분포로 쓴 가격) (2)에서 $0 \le t \le N$이고 $n = N - t$이면 모든 $s > 0$에서
   $$
   \begin{aligned}
   &v_t(s) \\
   &\quad = R^{-n}\sum_{k=0}^{n} C(n, k)\,\hat{p}^{\,k} \\
   &\qquad \cdot (1 - \hat{p})^{n-k}\,g(su^kd^{n-k})
   \end{aligned}
   $$
   이다.
4. (**콜의 가격**) $\tilde{p} = \hat{p}u/R$로 두면 $0 < \tilde{p} < 1$이다. 오른쪽으로 갈 확률이 $p$인 $N$걸음의 [[weighted-reflection-principle|무게를 단 걷기]]의 확률을 $P_p$로 쓰고 $S_N$을 그 위의 함수로도 보자. $K \ge 0$이라 하자.
   - (i) 보수가 $\chi_{\{S_N > K\}}$인 청구권의 가격은 $R^{-N}P_{\hat{p}}(S_N > K)$이다.
   - (ii) 보수가 $S_N\,\chi_{\{S_N > K\}}$인 청구권의 가격은 $S_0\,P_{\tilde{p}}(S_N > K)$이다.
   - (iii) 행사가격이 $K$인 유럽형 콜, 곧 보수가 $(S_N - K)^+$인 청구권의 가격을 $c$, 유럽형 풋, 곧 보수가 $(K - S_N)^+$인 청구권의 가격을 $p_K$라 하면
     $$
     \begin{aligned}
     &c = S_0\,P_{\tilde{p}}(S_N > K) \\
     &\quad - KR^{-N}P_{\hat{p}}(S_N > K), \\
     &c - p_K = S_0 - KR^{-N}
     \end{aligned}
     $$
     이다.
5. (보수의 모양과 가격의 모양) (2)의 기호에서 다음이 성립한다.
   - (i) $g$가 단조증가이면 모든 $v_t$가 단조증가이고 모든 $\Delta_t$의 값이 $0$ 이상이다.
   - (ii) $g$가 [[convex-function|볼록]]이면 모든 $v_t$가 볼록이고 모든 $\Delta_t$가 단조증가이다.
:::

:::english
Let $N$, $S_0$, $u$, $d$, $R$ of the binomial model satisfy $0 < d < R < u$. Then there is no arbitrage and the market is complete. $\hat{p} = (R - d)/(u - d)$, the only risk-neutral probability $q$, and the two next histories $h^+$, $h^-$ of a history $h$ are those of that entry. For a trading strategy, $\theta^0_t$ and $\theta^1_t$ are the amounts of cash and stock held from time $t - 1$ to $t$.

Every function $H : \Omega \to \mathbb{R}$ is a contingent claim, is attainable, and has exactly one arbitrage-free price process. Its value at time $t$ is called the **price** of $H$ at time $t$; if no time is mentioned, it is the price at time $0$.

The following hold.

1. (**Backward recursion**) Let $H$ be a claim. Put $W_N = H$ and, for $t = N - 1, \dots, 0$ in this order and each history $h$ up to time $t$,
   $$
   \begin{aligned}
   W_t(h) = R^{-1}\bigl(&\hat{p}\,W_{t+1}(h^+) \\
   &+ (1 - \hat{p})\,W_{t+1}(h^-)\bigr).
   \end{aligned}
   $$
   Then $W_0, \dots, W_N$ is the price process of $H$. There is only one self-financing trading strategy that replicates $H$, and for $0 \le t < N$ and each history $h$ up to time $t$
   $$
   \begin{aligned}
   &\theta^1_{t+1}(h) \\
   &\quad = \frac{W_{t+1}(h^+) - W_{t+1}(h^-)}{(u - d)\,S_t(h)}, \\
   &\theta^0_{t+1}(h) \\
   &\quad = \frac{u\,W_{t+1}(h^-) - d\,W_{t+1}(h^+)}{(u - d)\,R^{t+1}}.
   \end{aligned}
   $$
2. (Payoffs determined by the final price) Let $g : (0, \infty) \to \mathbb{R}$ be a function and $H = g(S_N)$. Define $v_0, \dots, v_N : (0, \infty) \to \mathbb{R}$ by $v_N = g$ and
   $$
   \begin{aligned}
   v_t(s) = R^{-1}\bigl(&\hat{p}\,v_{t+1}(us) \\
   &+ (1 - \hat{p})\,v_{t+1}(ds)\bigr)
   \end{aligned}
   $$
   for $t = N - 1, \dots, 0$. The price of $H$ at time $t$ is $v_t(S_t)$, and for $0 \le t < N$ the amount of stock held by the replicating strategy is $\theta^1_{t+1} = \Delta_t(S_t)$, where
   $$
   \Delta_t(s) = \frac{v_{t+1}(us) - v_{t+1}(ds)}{(u - d)\,s}.
   $$
3. (The price as a binomial sum) In (2), if $0 \le t \le N$ and $n = N - t$, then for all $s > 0$
   $$
   \begin{aligned}
   &v_t(s) \\
   &\quad = R^{-n}\sum_{k=0}^{n} C(n, k)\,\hat{p}^{\,k} \\
   &\qquad \cdot (1 - \hat{p})^{n-k}\,g(su^kd^{n-k}).
   \end{aligned}
   $$
4. (**The price of a call**) Put $\tilde{p} = \hat{p}u/R$; then $0 < \tilde{p} < 1$. Write $P_p$ for the probability of the $N$-step weighted walk with probability $p$ of a step to the right, and regard $S_N$ also as a function on it. Let $K \ge 0$.
   - (i) The price of the claim with payoff $\chi_{\{S_N > K\}}$ is $R^{-N}P_{\hat{p}}(S_N > K)$.
   - (ii) The price of the claim with payoff $S_N\,\chi_{\{S_N > K\}}$ is $S_0\,P_{\tilde{p}}(S_N > K)$.
   - (iii) Let $c$ be the price of the European call with strike price $K$, that is, of the claim with payoff $(S_N - K)^+$, and $p_K$ the price of the European put, that is, of the claim with payoff $(K - S_N)^+$. Then
     $$
     \begin{aligned}
     &c = S_0\,P_{\tilde{p}}(S_N > K) \\
     &\quad - KR^{-N}P_{\hat{p}}(S_N > K), \\
     &c - p_K = S_0 - KR^{-N}.
     \end{aligned}
     $$
5. (Shape of the payoff and of the price) With the notation of (2):
   - (i) If $g$ is nondecreasing, then every $v_t$ is nondecreasing and every value of every $\Delta_t$ is $\ge 0$.
   - (ii) If $g$ is convex, then every $v_t$ is convex and every $\Delta_t$ is nondecreasing.
:::

## 직관

마지막 시각의 값은 보수 그 자체입니다. 한 시각 앞에서는 앞으로 일어날 일이 두 가지뿐이고 자산도 둘이므로, 두 결과에 맞추는 주식과 현금의 양이 하나로 정해집니다. 그만큼을 마련하는 데 드는 돈이 그때의 가격입니다. 이 가격을 다시 "다음 시각에 받을 것"으로 보고 한 시각씩 앞으로 옵니다.

주식의 양 $\theta^1_{t+1}$은 두 갈래에서 가격이 벌어지는 폭을 주식이 벌어지는 폭으로 나눈 것입니다. 보수가 마지막 주식 가격만의 함수이면 이것은 다음 시각의 가격 함수의 차분몫입니다.

콜의 가격에 확률이 둘 나오는 까닭은 재는 단위가 둘이기 때문입니다. 콜은 "높을 때 주식을 받고 $K$를 내는" 계약입니다. 내는 돈은 현금을 단위로 재므로 $\hat{p}$의 확률이 나오고, 받는 주식은 주식을 단위로 재므로 $\tilde{p}$의 확률이 나옵니다.

## 증명

:::idea
복제하는 전략의 할인한 가치는 마팅게일이다. 한 걸음의 조건부 기댓값은 두 값의 가중평균이므로 마팅게일의 등식이 곧 거꾸로 셈하는 식이다.
:::

:::hint
(3)은 시기가 $n$이고 처음 가격이 $s$인 이항 모형의 시각 $0$의 가격으로 읽어 보세요. (4)는 상태마다 $R^{-N}S_N(\omega)$에 $\hat{p}$의 무게를 곱해 보세요.
:::

:::proof
**가격이 하나뿐인 까닭.** 상태마다 마지막 역사가 다르므로 모든 함수가 청구권이고([[complete-multi-period-market|여러 시기의 완비 시장]]), 완비 시장이므로 복제할 수 있다. 차익거래가 없는 가격 과정 항목의 (4)에 의해 가격 과정은 하나이고 복제하는 전략의 가치와 같다.

**(1)의 증명.** $\theta$가 $H$를 복제하는 자기조달 거래 전략이고 $V_t = V_t(\theta)$라 하자. 앞 문단에 의해 $V_0, \dots, V_N$이 가격 과정이다. [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]]의 (1)에 의해 $V_0/R^0, \dots, V_N/R^N$은 $(\Omega, q)$ 위의 마팅게일이므로, [[finite-martingale|유한 시각의 마팅게일]]의 (2)와 이항 모형의 (3)에 의해 $0 \le t < N$과 시각 $t$까지의 역사 $h$에서
$$
\begin{aligned}
&\frac{V_t(h)}{R^t} \\
&\quad = \frac{\hat{p}\,V_{t+1}(h^+) + (1 - \hat{p})\,V_{t+1}(h^-)}{R^{t+1}}
\end{aligned}
$$
이다. 양변에 $R^t$을 곱하면 $W$를 정하는 식과 같고 $V_N = H = W_N$이므로, $t = N$에서 내려오는 귀납법으로 모든 $t$에서 $V_t = W_t$이다.

$h$의 두 다음 역사에서 $V_{t+1} = W_{t+1}$을 적으면
$$
\begin{aligned}
&\theta^0_{t+1}(h)R^{t+1} + \theta^1_{t+1}(h)\,uS_t(h) \\
&\quad = W_{t+1}(h^+), \\
&\theta^0_{t+1}(h)R^{t+1} + \theta^1_{t+1}(h)\,dS_t(h) \\
&\quad = W_{t+1}(h^-)
\end{aligned}
$$
이다. 첫 식에서 둘째 식을 빼고 $(u - d)S_t(h) > 0$으로 나누면 $\theta^1_{t+1}(h)$의 식이고, 둘째 식의 $u$배에서 첫 식의 $d$배를 빼고 $(u - d)R^{t+1}$으로 나누면 $\theta^0_{t+1}(h)$의 식이다. 따라서 복제하는 전략은 하나뿐이다.

**(2)의 증명.** $W_t = v_t(S_t)$임을 $t$에 대한 내려오는 귀납법으로 보인다. $t = N$이면 $W_N = g(S_N) = v_N(S_N)$이다. $t + 1$에서 참이면 $S_{t+1}(h^+) = uS_t(h)$, $S_{t+1}(h^-) = dS_t(h)$이므로
$$
\begin{aligned}
W_{t+1}(h^+) &= v_{t+1}(uS_t(h)), \\
W_{t+1}(h^-) &= v_{t+1}(dS_t(h))
\end{aligned}
$$
이고, (1)의 식에 넣으면 $W_t(h) = v_t(S_t(h))$와 $\theta^1_{t+1}(h) = \Delta_t(S_t(h))$를 얻는다.

**(3)의 증명.** $n = 0$이면 양변이 $g(s)$이다. $n \ge 1$이라 하자. $u$, $d$, $R$가 같고 시기의 수가 $n$, 처음 가격이 $s$인 이항 모형에서 보수 $g$의 (2)의 함수를 $v'_0, \dots, v'_n$이라 하자. 정하는 식이 같으므로 $0 \le j \le n$에서 $v'_j = v_{t+j}$이고, 따라서 이 모형에서 그 청구권의 시각 $0$의 가격은 $v'_0(s) = v_t(s)$이다. 이 모형의 시각 $n$의 주식 가격을 $S'_n$, 위험중립 확률을 $q'$이라 하면, 차익거래가 없는 가격 과정의 (2)에 의해 가격은 $R^{-n}\mathbb{E}_{q'}(g(S'_n))$이고, 이항 모형의 (4)에 의해 이것은 진술의 합이다.

**(4)의 증명.** $\hat{p} > 0$이므로 $\tilde{p} > 0$이고, $\hat{p}u + (1 - \hat{p})d = R$이므로
$$
1 - \tilde{p} = \frac{R - \hat{p}u}{R} = \frac{(1 - \hat{p})d}{R} > 0
$$
이다. (i) 차익거래가 없는 가격 과정의 (2)에 의해 가격은 $R^{-N}\mathbb{E}_q(\chi_{\{S_N > K\}})$이고 $q$의 확률은 $P_{\hat{p}}$이다.

(ii) $\omega$의 걸음 가운데 $1$의 개수를 $k$라 하면
$$
\begin{aligned}
&R^{-N}S_N(\omega)\,\hat{p}^{\,k}(1 - \hat{p})^{N-k} \\
&\quad = S_0\Bigl(\frac{\hat{p}u}{R}\Bigr)^{k}\Bigl(\frac{(1 - \hat{p})d}{R}\Bigr)^{N-k} \\
&\quad = S_0\,\tilde{p}^{\,k}(1 - \tilde{p})^{N-k}
\end{aligned}
$$
이다. $S_N(\omega) > K$인 $\omega$에서 더하면 왼쪽은 가격이고 오른쪽은 $S_0\,P_{\tilde{p}}(S_N > K)$이다.

(iii) $(S_N - K)^+ = S_N\,\chi_{\{S_N > K\}} - K\chi_{\{S_N > K\}}$이고, 가격 $R^{-N}\mathbb{E}_q(H)$는 $H$에 관하여 선형이므로 (i), (ii)에서 $c$의 식을 얻는다. 또 $(S_N - K)^+ - (K - S_N)^+ = S_N - K$이다. $S_N$은 주식을 하나 계속 갖는 전략의 마지막 가치이므로 가격이 $S_0$이고, 상수 $K$의 가격은 $KR^{-N}$이다. 따라서 $c - p_K = S_0 - KR^{-N}$이다.

**(5)의 증명.** (i) $v_{t+1}$이 단조증가이고 $0 < s \le s'$이면 $v_{t+1}(us) \le v_{t+1}(us')$, $v_{t+1}(ds) \le v_{t+1}(ds')$이고 $\hat{p}$, $1 - \hat{p}$, $R$가 양수이므로 $v_t(s) \le v_t(s')$이다. $v_N = g$에서 내려오는 귀납법으로 모든 $v_t$가 단조증가이다. $ds < us$이므로 $\Delta_t(s) \ge 0$이다.

(ii) $v_{t+1}$이 볼록이라 하자. $s, s' > 0$, $0 \le \lambda \le 1$이고 $a$가 $u$나 $d$이면
$$
\begin{aligned}
&v_{t+1}\bigl(a(\lambda s + (1 - \lambda)s')\bigr) \\
&\quad \le \lambda v_{t+1}(as) + (1 - \lambda)v_{t+1}(as')
\end{aligned}
$$
이다. $a = u$일 때의 식에 $\hat{p}/R$를, $a = d$일 때의 식에 $(1 - \hat{p})/R$를 곱해 더하면 $v_t$가 볼록이다. 따라서 모든 $v_t$가 볼록이다.

$\Delta_t(s)$는 $v_{t+1}$의 $ds$와 $us$ 사이의 기울기이다. $0 < s < s'$이면 $ds < us < us'$이고 $ds < ds' < us'$이다. [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식과 연속]]의 (1)에 의해, $ds$와 $us$ 사이의 기울기는 $ds$와 $us'$ 사이의 기울기 이하이고((나)), 이것은 $ds'$과 $us'$ 사이의 기울기 이하이다((다)). 곧 $\Delta_t(s) \le \Delta_t(s')$이다.
:::

## 예시와 반례

:::example[두 시기의 콜]
$S_0 = 8$, $u = 2$, $d = \frac{1}{2}$, $R = \frac{5}{4}$, $N = 2$, $K = 10$이라 합시다. $\hat{p} = \frac{1}{2}$이므로 한 시각 앞의 가격은 두 값의 합에 $\frac{2}{5}$를 곱한 것입니다.

시각 $2$의 주식 가격 $32$, $8$, $2$에서 보수는 $22$, $0$, $0$입니다. 시각 $1$의 가격은 주식이 $16$일 때 $\frac{2}{5} \cdot 22 = \frac{44}{5}$이고 $4$일 때 $0$입니다. 시각 $0$의 가격은 $\frac{2}{5} \cdot \frac{44}{5} = \frac{88}{25}$입니다. 처음에 갖는 주식은 $\frac{44/5}{16 - 4} = \frac{11}{15}$이고, 주식이 $16$으로 오르면 $\frac{22}{32 - 8} = \frac{11}{12}$로 늘립니다.

(4)로 계산하면 $\tilde{p} = \frac{1}{2} \cdot 2 \cdot \frac{4}{5} = \frac{4}{5}$이고 $S_2 > 10$은 두 번 다 오르는 것입니다. $8 \cdot \frac{16}{25} - 10 \cdot \frac{16}{25} \cdot \frac{1}{4} = \frac{128}{25} - \frac{40}{25} = \frac{88}{25}$로 같습니다.
:::

:::counterexample[풋을 복제할 때의 주식의 양]
위의 모형에서 $K = 10$인 풋의 보수 $(10 - s)^+$는 단조증가가 아니므로 (5)의 (i)을 쓸 수 없습니다. 시각 $2$의 주식 가격 $32$, $8$, $2$에서 보수는 $0$, $2$, $8$이고 시각 $1$의 가격은 $\frac{4}{5}$와 $4$이므로, 처음에 갖는 주식은 $\frac{4/5 - 4}{12} = -\frac{4}{15}$입니다. 주식을 공매도한 상태입니다. 보수가 볼록이므로 (ii)는 쓸 수 있습니다.
:::

:::remark[가격에 들어가는 것]
가격의 식에는 $S_0$, $u$, $d$, $R$, $N$과 보수만 들어갑니다. 상태의 확률을 따로 정해 두어도 모든 상태의 확률이 양수이기만 하면 차익거래의 뜻이 같으므로 가격이 달라지지 않습니다. (4)의 $\tilde{p}$의 확률은 주식을 [[change-of-numeraire|기준자산]]으로 할 때의 위험중립 확률입니다.
:::

## 확인 질문

:::check[보수가 상수 $1$이면 시각 $t$의 가격과 복제하는 전략은 무엇입니까?]
$v_t(s) = R^{-(N-t)}$이고 $\Delta_t = 0$입니다. 현금만 $R^{-N}$만큼 계속 갖고 있으면 됩니다. 자산 $0$의 가격이 $R^N$이므로 마지막에 $1$이 됩니다.
:::

:::check[$K = 0$이면 (4)의 콜의 가격은 얼마입니까?]
$S_N > 0$이 모든 상태에서 성립하므로 $P_{\tilde{p}}(S_N > 0) = 1$이고 가격은 $S_0$입니다. 보수가 $S_N$이므로 주식 하나와 같은 것입니다.
:::
