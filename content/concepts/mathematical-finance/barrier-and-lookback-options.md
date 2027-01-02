---
title: 장벽옵션과 최댓값 옵션
title_en: Barrier and Lookback Options
aliases: [배리어 옵션, 넉인 옵션, 넉아웃 옵션, 룩백 옵션, barrier option, knock-in option, knock-out option, up-and-in option, lookback option]
kind: theorem
field: mathematical-finance
msc: ["91G20", "60G50"]
level: undergrad
summary: 오르는 배율과 내리는 배율의 곱이 1 인 이항 모형에서, 주식 가격이 정해진 높이에 닿았을 때에만 지급하거나 닿지 않았을 때에만 지급하는 청구권의 가격을 반사 원리로 구한다. 닿았을 때 지급하는 청구권의 가격은 마지막 가격만으로 정해지는 어떤 보수의 가격과 같다. 가격의 최댓값을 지급하는 청구권의 가격도 같은 방법으로 얻는다.
requires: [binomial-model, pricing-in-the-binomial-model, path-dependent-claims, weighted-reflection-principle, walk-reflection-principle, simple-walk-on-integers, arbitrage-free-price-process, expectation, linearity-of-expectation, telescoping-sum, maximum-of-finite-set, put-call-parity-and-bounds, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number]
proof: full
sources:
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Chapter 11 Barrier Options (p.149–152), 식 (11.1) (p.150), Lemma 11.2.1 (p.150–151), Theorem 11.2.2 (p.151–152)"
    checked: original
    note: "넉인과 넉아웃의 정의(p.149)와 (1)의 등식 (11.1)이 출처에 있다. 출처는 이자가 없는 블랙–숄스 모형에서, 시작 가격보다 낮은 장벽의 넉아웃 청구권을 마지막 가격만의 보수로 복제한다(Theorem 11.2.2). (3)과 (5)는 이항 모형에서 넉인의 가격을 그런 보수의 가격으로 적은 것으로, 이자가 있어도 된다. 이 항목은 시각 0 의 가격만 말하고 그 뒤의 복제는 다루지 않는다. Example 11.2.3(p.152)은 낮은 장벽의 넉아웃 콜을 콜 하나와 풋으로 복제하며, 풋의 개수에 행사가격을 장벽으로 나눈 수가 나온다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Binomial/BarrierReflection.lean, binomial_upAndIn_reflection (250줄), binomial_upAndOut_reflection (266줄), binomial_upAndOut_eq (283줄), binomial_maximal_distribution (308줄); MathFinLib/Models/Binomial/BarrierMarket.lean, price_upAndIn_market (143–159줄); MathFinLib/Pricing/Parity.lean, value_upAndIn_add_upAndOut (211–218줄)"
    checked: original
    note: "BarrierReflection.lean 은 두 걸음의 확률이 같은 걷기에서 마지막 위치의 함수의 기댓값을 반사로 적으며 할인은 넣지 않는다. 이 항목의 (2)는 오를 확률이 아무 값이어도 되게 무게를 넣고 할인한 꼴이다. price_upAndIn_market 은 d = 1/u 이고 위험중립 확률이 1/2 인 이항 모형의 넉인 가격을 할인까지 넣어 적은 것으로 (2)의 특별한 경우이다. value_upAndIn_add_upAndOut 은 (1)의 등식을 시각 0 에서 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
[[binomial-model|이항 모형]]의 $N$, $S_0$, $u$, $d$, $R$가 $0 < d < R < u$이고 $ud = 1$이라 하자. 따라서 $u > 1$이고, 위치 $s_t$에 대하여 $S_t = S_0u^{s_t}$이다. $\hat{p} = (R - d)/(u - d)$와 위험중립 확률 $q$는 그 항목의 것이고
$$
r = \frac{\hat{p}}{1 - \hat{p}} = \frac{R - d}{u - R}
$$
로 둔다. 청구권의 가격은 [[pricing-in-the-binomial-model|이항 모형의 가격과 복제]]의 것이며 시각을 말하지 않으면 시각 $0$의 것이다. $\mathsf{M}_N = \max\{s_t : 0 \le t \le N\}$, $\mathsf{m}_N = \min\{s_t : 0 \le t \le N\}$이고 $g : (0, \infty) \to \mathbb{R}$는 함수이다.

**장벽옵션.** $b \ge 1$인 정수를 정하고 $S_0u^b$을 **장벽**(barrier)이라 한다. $S_0 < S_0u^b$이고, $\mathsf{M}_N \ge b$인 것은 정확히 $S_t = S_0u^b$인 시각 $0 \le t \le N$이 있을 때이다. 보수가
$$
\begin{aligned}
H_{\mathrm{in}} &= g(S_N)\,\chi_{\{\mathsf{M}_N \ge b\}}, \\
H_{\mathrm{out}} &= g(S_N)\,\chi_{\{\mathsf{M}_N < b\}}
\end{aligned}
$$
인 청구권을 장벽이 $S_0u^b$이고 보수가 $g$인 **넉인**(knock-in) 청구권과 **넉아웃**(knock-out) 청구권이라 한다.

**최댓값 옵션.** 보수가 $\max\{S_t : 0 \le t \le N\}$이거나 여기에서 $S_N$을 뺀 것인 청구권처럼 지금까지의 최댓값에 달린 청구권을 **최댓값 옵션** 또는 룩백 옵션(lookback option)이라 한다.

다음이 성립한다.

1. (둘의 합) 모든 시각 $t$에서 $H_{\mathrm{in}}$의 가격과 $H_{\mathrm{out}}$의 가격의 합은 보수가 $g(S_N)$인 청구권의 가격이다.
2. (**넉인의 가격**) $H_{\mathrm{in}}$의 가격은
   $$
   \begin{aligned}
   &R^{-N}\mathbb{E}_q\bigl(g(S_N)\,\chi_{\{s_N \ge b\}}\bigr) \\
   &\quad + R^{-N}r^b\,\mathbb{E}_q\bigl(g(u^{2b}S_N)\,\chi_{\{s_N < -b\}}\bigr)
   \end{aligned}
   $$
   이다.
3. (마지막 가격만의 보수로 바꾸기) 함수 $g^* : (0, \infty) \to \mathbb{R}$를, $s \ge S_0u^b$이면 $g^*(s) = g(s)$, $s < S_0u^{-b}$이면 $g^*(s) = r^b\,g(u^{2b}s)$, 그 밖에서는 $g^*(s) = 0$으로 정한다. $H_{\mathrm{in}}$의 시각 $0$의 가격은 보수가 $g^*(S_N)$인 청구권의 시각 $0$의 가격과 같다.
4. (**최댓값의 가격**) 보수가 $\max\{S_t : 0 \le t \le N\}$인 청구권의 가격은
   $$
   \frac{S_0}{R^N}\Bigl(1 + \sum_{b=1}^{N} (u^b - u^{b-1})\,q(\mathsf{M}_N \ge b)\Bigr)
   $$
   이고, 여기서
   $$
   \begin{aligned}
   q(\mathsf{M}_N \ge b) &= q(s_N \ge b) \\
   &\quad + r^b\,q(s_N < -b)
   \end{aligned}
   $$
   이다. 보수가 $\max\{S_t : 0 \le t \le N\} - S_N$인 청구권의 가격은 이것에서 $S_0$을 뺀 것이다.
5. (아래쪽 장벽) $b \ge 1$일 때 보수가 $g(S_N)\,\chi_{\{\mathsf{m}_N \le -b\}}$인 청구권, 곧 가격이 $S_0u^{-b}$에 닿았을 때 $g(S_N)$을 주는 청구권의 가격은
   $$
   \begin{aligned}
   &R^{-N}\mathbb{E}_q\bigl(g(S_N)\,\chi_{\{s_N \le -b\}}\bigr) \\
   &\quad + R^{-N}r^{-b}\,\mathbb{E}_q\bigl(g(u^{-2b}S_N)\,\chi_{\{s_N > b\}}\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $N$, $S_0$, $u$, $d$, $R$ of the binomial model satisfy $0 < d < R < u$ and $ud = 1$. Hence $u > 1$, and $S_t = S_0u^{s_t}$ with the position $s_t$. $\hat{p} = (R - d)/(u - d)$ and the risk-neutral probability $q$ are those of that entry, and we put
$$
r = \frac{\hat{p}}{1 - \hat{p}} = \frac{R - d}{u - R}.
$$
Prices of claims are those of the entry on pricing in the binomial model, at time $0$ unless a time is mentioned. $\mathsf{M}_N = \max\{s_t : 0 \le t \le N\}$, $\mathsf{m}_N = \min\{s_t : 0 \le t \le N\}$, and $g : (0, \infty) \to \mathbb{R}$ is a function.

**Barrier options.** Fix an integer $b \ge 1$ and call $S_0u^b$ the **barrier**. We have $S_0 < S_0u^b$, and $\mathsf{M}_N \ge b$ if and only if $S_t = S_0u^b$ for some time $0 \le t \le N$. The claims with payoffs
$$
\begin{aligned}
H_{\mathrm{in}} &= g(S_N)\,\chi_{\{\mathsf{M}_N \ge b\}}, \\
H_{\mathrm{out}} &= g(S_N)\,\chi_{\{\mathsf{M}_N < b\}}
\end{aligned}
$$
are called the **knock-in** and the **knock-out** claim with barrier $S_0u^b$ and payoff $g$.

**Lookback options.** A claim that depends on the maximum so far, such as the one with payoff $\max\{S_t : 0 \le t \le N\}$ or this minus $S_N$, is called a **lookback option**.

The following hold.

1. (The sum of the two) At every time $t$ the prices of $H_{\mathrm{in}}$ and $H_{\mathrm{out}}$ add up to the price of the claim with payoff $g(S_N)$.
2. (**The price of the knock-in claim**) The price of $H_{\mathrm{in}}$ is
   $$
   \begin{aligned}
   &R^{-N}\mathbb{E}_q\bigl(g(S_N)\,\chi_{\{s_N \ge b\}}\bigr) \\
   &\quad + R^{-N}r^b\,\mathbb{E}_q\bigl(g(u^{2b}S_N)\,\chi_{\{s_N < -b\}}\bigr).
   \end{aligned}
   $$
3. (Replacing it by a payoff of the final price) Define $g^* : (0, \infty) \to \mathbb{R}$ by $g^*(s) = g(s)$ if $s \ge S_0u^b$, $g^*(s) = r^b\,g(u^{2b}s)$ if $s < S_0u^{-b}$, and $g^*(s) = 0$ otherwise. The price of $H_{\mathrm{in}}$ at time $0$ equals the price at time $0$ of the claim with payoff $g^*(S_N)$.
4. (**The price of the maximum**) The price of the claim with payoff $\max\{S_t : 0 \le t \le N\}$ is
   $$
   \frac{S_0}{R^N}\Bigl(1 + \sum_{b=1}^{N} (u^b - u^{b-1})\,q(\mathsf{M}_N \ge b)\Bigr),
   $$
   where
   $$
   \begin{aligned}
   q(\mathsf{M}_N \ge b) &= q(s_N \ge b) \\
   &\quad + r^b\,q(s_N < -b).
   \end{aligned}
   $$
   The price of the claim with payoff $\max\{S_t : 0 \le t \le N\} - S_N$ is this minus $S_0$.
5. (Lower barrier) For $b \ge 1$, the price of the claim with payoff $g(S_N)\,\chi_{\{\mathsf{m}_N \le -b\}}$, which pays $g(S_N)$ if the price has touched $S_0u^{-b}$, is
   $$
   \begin{aligned}
   &R^{-N}\mathbb{E}_q\bigl(g(S_N)\,\chi_{\{s_N \le -b\}}\bigr) \\
   &\quad + R^{-N}r^{-b}\,\mathbb{E}_q\bigl(g(u^{-2b}S_N)\,\chi_{\{s_N > b\}}\bigr).
   \end{aligned}
   $$
:::

## 직관

$ud = 1$이면 오르는 것과 내리는 것이 서로를 되돌리므로, 주식의 가격은 정수 위를 한 칸씩 움직이는 점의 위치로 정해집니다. 장벽에 닿았는가는 점이 높이 $b$에 닿았는가입니다.

마지막 위치가 $b$ 이상이면 높이 $b$를 반드시 지났으므로 따로 셀 것이 없습니다. 마지막 위치가 $b$보다 낮은데 중간에 $b$에 닿은 경로는 반사 원리로 셉니다. 그런 경로를 $-b$보다 아래에서 끝나는 경로와 짝짓고, 오르고 내린 횟수의 차이를 $r^b$로 바로잡습니다.

그래서 경로 전체에 달린 보수의 가격이 마지막 가격만 보는 보수의 가격으로 바뀝니다. 두 보수가 경로마다 같다는 말은 아니고, 시각 $0$의 가격이 같다는 말입니다.

## 증명

:::idea
가격은 할인한 보수의 $q$에 관한 기댓값이다. $q$는 오른쪽으로 갈 확률이 $\hat{p}$인 무게를 단 걷기의 확률이므로 무게를 단 걷기의 반사 원리를 그대로 쓴다.
:::

:::hint
(4)에서는 $u^{\mathsf{M}_N} = 1 + \sum_{b=1}^{N} (u^b - u^{b-1})\chi_{\{\mathsf{M}_N \ge b\}}$임을 먼저 확인해 보세요.
:::

:::proof
$ud = 1$이고 $d < u$이므로 $u > 1$이며, $S_t = S_0u^{(t + s_t)/2}u^{-(t - s_t)/2} = S_0u^{s_t}$이다. $1 - \hat{p} = (u - R)/(u - d)$이므로 $r = (R - d)/(u - R)$이다. 위치는 $0$에서 출발해 한 칸씩 움직이므로 $\mathsf{M}_N \ge b$이면 $s_t = b$인 시각 $t$가 있다([[simple-walk-on-integers|정수 위의 단순 걷기]]의 (1)의 (ii)). 거꾸로 그런 시각이 있으면 $\mathsf{M}_N \ge b$이다.

청구권 $H$의 시각 $0$의 가격은 $R^{-N}\mathbb{E}_q(H)$이다([[arbitrage-free-price-process|차익거래가 없는 가격 과정]]의 (2)). 이항 모형의 (2)에 의해 $(\Omega, q)$는 걸음의 수가 $N$이고 오른쪽으로 갈 확률이 $\hat{p}$인 무게를 단 걷기이다.

**(1)의 증명.** $H_{\mathrm{in}} + H_{\mathrm{out}} = g(S_N)$이다. 시각 $t$의 가격은 이항 모형의 가격과 복제의 (1)의 식으로 거꾸로 정해지고 그 식은 두 청구권의 합을 가격의 합으로 보낸다.

**(2)의 증명.** [[weighted-reflection-principle|무게를 단 걷기의 반사 원리]]의 (3)을 $a$에서의 값이 $g(S_0u^a)$인 함수에 쓴다. $g(S_0u^{s_N + 2b}) = g(u^{2b}S_N)$이므로
$$
\begin{aligned}
&\mathbb{E}_q\bigl(g(S_N)\,\chi_{\{\mathsf{M}_N \ge b\}}\bigr) \\
&\quad = \mathbb{E}_q\bigl(g(S_N)\,\chi_{\{s_N \ge b\}}\bigr) \\
&\qquad + r^b\,\mathbb{E}_q\bigl(g(u^{2b}S_N)\,\chi_{\{s_N < -b\}}\bigr)
\end{aligned}
$$
이다. 양변에 $R^{-N}$을 곱한다.

**(3)의 증명.** $u > 1$이므로 $S_N \ge S_0u^b$인 것은 정확히 $s_N \ge b$일 때이고, $S_N < S_0u^{-b}$인 것은 정확히 $s_N < -b$일 때이다. $b \ge 1$이므로 두 경우는 겹치지 않는다. 따라서
$$
\begin{aligned}
g^*(S_N) &= g(S_N)\,\chi_{\{s_N \ge b\}} \\
&\quad + r^b\,g(u^{2b}S_N)\,\chi_{\{s_N < -b\}}
\end{aligned}
$$
이고, $R^{-N}\mathbb{E}_q(g^*(S_N))$은 (2)의 값이다.

**(4)의 증명.** $u > 1$이므로 $\max\{S_t : 0 \le t \le N\} = S_0u^{\mathsf{M}_N}$이다. $0 \le \mathsf{M}_N \le N$이고, $\mathsf{M}_N(\omega) = k$이면 [[telescoping-sum|망원합]]으로
$$
u^k = 1 + \sum_{b=1}^{k} (u^b - u^{b-1})
$$
이며 오른쪽은 $1 + \sum_{b=1}^{N} (u^b - u^{b-1})\,\chi_{\{\mathsf{M}_N \ge b\}}(\omega)$이다. 기댓값을 취하고 $S_0R^{-N}$을 곱하면 첫 식을 얻는다. 둘째 식은 무게를 단 걷기의 반사 원리의 (4)이다. 보수 $S_N$의 가격은 $S_0$이므로 마지막 문장이 나온다.

**(5)의 증명.** 무게를 단 걷기의 반사 원리의 (5)를 같은 함수에 쓰고 $R^{-N}$을 곱한다. $\mathsf{m}_N \le -b$인 것이 정확히 $S_0u^{-b}$에 닿은 것임은 위와 같다.
:::

## 예시와 반례

:::example[두 시기의 넉인 콜]
$S_0 = 8$, $u = 2$, $d = \frac{1}{2}$, $R = 1$, $N = 2$라 합시다. $\hat{p} = \frac{1}{3}$이고 $r = \frac{1}{2}$입니다. 장벽은 $16$, 곧 $b = 1$이고 보수는 $g(s) = (s - 4)^+$입니다.

경로 $(1, 1)$은 $32$에서, $(1, -1)$은 $8$에서 끝나고 둘 다 $16$에 닿았습니다. 확률이 $\frac{1}{9}$, $\frac{2}{9}$이므로 가격은 $\frac{28}{9} + \frac{8}{9} = 4$입니다.

(2)로 계산하면 $s_2 \ge 1$인 경로는 $(1, 1)$뿐이고 첫 항이 $\frac{28}{9}$입니다. $s_2 < -1$인 경로는 $(-1, -1)$뿐이고 $S_2 = 2$, $u^2S_2 = 8$이므로 둘째 항은 $\frac{1}{2} \cdot \frac{4}{9} \cdot 4 = \frac{8}{9}$입니다.
:::

:::counterexample[보수가 같은 것은 아니다]
위의 예에서 (3)의 보수 $g^*(S_2)$는 경로 $(1, -1)$에서 $g^*(8) = 0$이고 $(-1, -1)$에서 $g^*(2) = \frac{1}{2} \cdot 4 = 2$입니다. 넉인 청구권의 보수는 이 두 경로에서 $4$와 $0$입니다. 시각 $0$의 가격이 같아도 마지막에 받는 것은 경로마다 다릅니다.
:::

:::remark[이자가 없을 때]
$R = 1$이면 $ud = 1$에서 $r = \frac{1 - d}{u - 1} = d$입니다. 따라서 $r^b = u^{-b}$, 곧 처음 가격을 장벽으로 나눈 값입니다.
:::

## 확인 질문

:::check[$b > N$이면 넉인 청구권과 넉아웃 청구권의 가격은 얼마입니까?]
$N$걸음으로 $b$에 닿을 수 없으므로 넉인 청구권의 보수와 가격은 $0$입니다. 넉아웃 청구권은 보수가 $g(S_N)$인 청구권과 같습니다.
:::

:::check[$g$의 값이 $0$ 이상이면 넉인 청구권의 가격이 보수가 $g(S_N)$인 청구권의 가격보다 클 수 있습니까?]
없습니다. (1)에서 두 가격의 차는 넉아웃 청구권의 가격이고, 그 보수가 $0$ 이상이므로 가격도 $0$ 이상입니다.
:::
