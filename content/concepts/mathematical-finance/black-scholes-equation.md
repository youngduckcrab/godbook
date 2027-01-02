---
title: 블랙–숄스 방정식과 열방정식
title_en: The Black–Scholes Equation and the Heat Equation
aliases: [블랙–숄스 방정식, 블랙–숄스 편미분방정식, Black–Scholes equation, Black–Scholes PDE]
kind: theorem
field: mathematical-finance
msc: ["91G20", "35K10"]
level: undergrad
summary: 블랙–숄스의 식 C 와 P 가 지금의 가격과 남은 시간에 관한 편미분방정식을 만족하고, 남은 시간이 0 인 곳까지 만기의 보수로 연속이게 이어짐을 증명한다. 로그를 쓰는 변수 바꾸기로 이 방정식의 해가 열방정식의 해와 하나씩 대응한다.
requires: [black-scholes-formula, black-scholes-sensitivities, implied-volatility, partial-differential-equation, partial-derivative, continuously-differentiable-map, chain-rule-for-total-derivative, chain-rule, derivative-rules, natural-logarithm, exponential-function, laws-of-exponential-function, homeomorphism, euclidean-metric-on-rn, continuous-map, composition-of-continuous-maps, open-set-in-metric-space, absolute-value, standard-normal-cumulative-function, standard-normal-density]
proof: full
sources:
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Section 6.3 (p.106–107), Section 7.6 (p.120–121)"
    checked: original
    note: "출처는 시각 t 와 만기 T 로 방정식을 쓰고, x 를 (1/σ)(log s + (r − σ²/2)(T − t)) 로 두어 계수가 1/2 인 열방정식으로 바꾼다. 이 항목은 남은 시간 t 를 쓰고 log s + (r − σ²/2)t 와 σ²t/2 로 두어 계수가 1 인 열방정식으로 바꾸며, 대응이 양쪽으로 성립함을 적는다. 이것은 이 사이트의 열방정식의 정리를 그대로 쓰기 위한 것이다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "BlackScholes.pdf, 식 (8), (9)와 그 뒤의 글 (p.1–2)"
    checked: original
    note: "출처는 연속시간의 복제로 방정식 (8)을 얻고, 식 (9)를 편미분해 넣어 확인하라고 적는다. (1)이 그 확인이다. 이 항목은 방정식을 얻는 과정을 다루지 않는다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/BlackScholes/PDE.lean, bs_pde_holds (572행), forward_pde_holds (595행); PDEFromFeynmanKac.lean, bsCallFormula_eq_discount_feynmanU (144행)"
    checked: original
    note: "572행은 (1)의 C, 595행은 s − Ke^{−rt} 가 방정식의 해라는 것이다. 144행은 콜의 식을 로그가격으로 옮긴 열방정식의 해에 할인을 곱한 것으로 적으며 (3)의 변수의 바꿈에 해당한다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Exercise 7.4 의 (a) (p.123)"
    checked: original
    note: "이율이 0 일 때 만기의 가격의 거듭제곱을 받는 계약의 값을 구하는 문제이다. 예시 '이율이 0 이고 보수가 제곱일 때'는 지수가 2 인 경우와 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$K$와 $\sigma$는 양의 실수, $r$는 실수로 고정한다. $C$, $P$, $d_1$, $d_2$는 [[black-scholes-formula|블랙–숄스 공식]]의 것이고, 여기서는 지금의 가격 $s$와 남은 시간 $t$의 함수로 본다. $\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 편미분방정식과 해, 편도함수의 목록, 열방정식은 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이며 점을 $(s, t)$로 쓸 때 $\partial_1$은 $s$, $\partial_2$는 $t$에 대한 편도함수이다. $a^+ = \max\{a, 0\}$이다. 이 항목에서
$$
\begin{aligned}
Q &= \{(s, t) \in \mathbb{R}^2 : s > 0,\ t > 0\}, \\
\overline{Q} &= \{(s, t) \in \mathbb{R}^2 : s > 0,\ t \ge 0\}
\end{aligned}
$$
로 쓴다. $\overline{Q}$는 이 항목에서 정한 이름이고 $\mathbb{R}^2$에서의 폐포가 아니다.

**블랙–숄스 방정식.** $H$가 $Q$에 포함된 [[open-set-in-metric-space|열린집합]]일 때, $H$ 위의 선형 편미분방정식
$$
\begin{aligned}
\partial_2 v &= \frac{\sigma^2s^2}{2}\,\partial_1\partial_1 v \\
&\quad + rs\,\partial_1 v - rv
\end{aligned}
$$
를 **블랙–숄스 방정식**(Black–Scholes equation)이라 한다. 목록은 $\{\emptyset, (1), (2), (1, 1)\}$이다. 남은 시간 대신 시각을 변수로 쓰면 왼쪽의 부호가 바뀐다.

다음이 성립한다.

1. (해의 예) $(s, t)$에서의 값이 $C(s, t)$, $P(s, t)$, $s$, $e^{-rt}$인 네 함수는 모두 $Q$에서 블랙–숄스 방정식의 해이다.
2. (만기의 보수로 이어진다) $C(s, 0) = (s - K)^+$, $P(s, 0) = (K - s)^+$로 정해 넓힌 함수 $C, P : \overline{Q} \to \mathbb{R}$는 연속이다.
3. (**열방정식으로 바꾸기**) $(s, t) \in (0, \infty) \times \mathbb{R}$에서
   $$
   \begin{aligned}
   &\psi(s, t) \\
   &\ = \Bigl(\ln s + \Bigl(r - \frac{\sigma^2}{2}\Bigr)t,\ \frac{\sigma^2t}{2}\Bigr)
   \end{aligned}
   $$
   로 두자. $\psi : (0, \infty) \times \mathbb{R} \to \mathbb{R}^2$는 [[homeomorphism|위상동형사상]]이고 $\psi(Q) = \mathbb{R} \times (0, \infty)$, $\psi(\overline{Q}) = \mathbb{R} \times [0, \infty)$이다. $H \subseteq Q$가 열린집합이고 두 함수 $v : H \to \mathbb{R}$, $w : \psi(H) \to \mathbb{R}$가 $H$의 모든 점에서
   $$
   v(s, t) = e^{-rt}\,w(\psi(s, t))
   $$
   를 만족한다고 하자. $v$가 $H$에서 블랙–숄스 방정식의 해인 것은 정확히 $w$가 $\psi(H)$에서 열방정식 $\partial_2 w = \partial_1\partial_1 w$의 해일 때이다.
:::

:::english
Fix positive real numbers $K$ and $\sigma$ and a real number $r$. $C$, $P$, $d_1$, $d_2$ are as in the entry on the Black–Scholes formula, regarded here as functions of the current price $s$ and the remaining time $t$. $\mathbb{R}^2$ carries the Euclidean metric, and continuity is as in the entry on continuous maps between topological spaces. Partial differential equations and their solutions, lists of partial derivatives, and the heat equation are as in the entry on partial differential equations and classical solutions; when points are written $(s, t)$, $\partial_1$ is the partial derivative in $s$ and $\partial_2$ the one in $t$. We put $a^+ = \max\{a, 0\}$. In this entry
$$
\begin{aligned}
Q &= \{(s, t) \in \mathbb{R}^2 : s > 0,\ t > 0\}, \\
\overline{Q} &= \{(s, t) \in \mathbb{R}^2 : s > 0,\ t \ge 0\}.
\end{aligned}
$$
Here $\overline{Q}$ is a name fixed in this entry and is not the closure in $\mathbb{R}^2$.

**The Black–Scholes equation.** When $H$ is an open set contained in $Q$, the linear partial differential equation
$$
\begin{aligned}
\partial_2 v &= \frac{\sigma^2s^2}{2}\,\partial_1\partial_1 v \\
&\quad + rs\,\partial_1 v - rv
\end{aligned}
$$
on $H$ is called the **Black–Scholes equation**. Its list is $\{\emptyset, (1), (2), (1, 1)\}$. If time is used as the variable in place of remaining time, the sign of the left-hand side changes.

The following hold.

1. (Examples of solutions) The four functions whose values at $(s, t)$ are $C(s, t)$, $P(s, t)$, $s$, and $e^{-rt}$ are all solutions of the Black–Scholes equation on $Q$.
2. (Continuation to the payoff at maturity) The functions $C, P : \overline{Q} \to \mathbb{R}$ extended by $C(s, 0) = (s - K)^+$ and $P(s, 0) = (K - s)^+$ are continuous.
3. (**Change to the heat equation**) For $(s, t) \in (0, \infty) \times \mathbb{R}$ put
   $$
   \begin{aligned}
   &\psi(s, t) \\
   &\ = \Bigl(\ln s + \Bigl(r - \frac{\sigma^2}{2}\Bigr)t,\ \frac{\sigma^2t}{2}\Bigr).
   \end{aligned}
   $$
   Then $\psi : (0, \infty) \times \mathbb{R} \to \mathbb{R}^2$ is a homeomorphism, $\psi(Q) = \mathbb{R} \times (0, \infty)$, and $\psi(\overline{Q}) = \mathbb{R} \times [0, \infty)$. Let $H \subseteq Q$ be open, and let two functions $v : H \to \mathbb{R}$ and $w : \psi(H) \to \mathbb{R}$ satisfy
   $$
   v(s, t) = e^{-rt}\,w(\psi(s, t))
   $$
   at all points of $H$. Then $v$ is a solution of the Black–Scholes equation on $H$ exactly when $w$ is a solution of the heat equation $\partial_2 w = \partial_1\partial_1 w$ on $\psi(H)$.
:::

## 직관

방정식을 $\partial_2 v + rv = \frac{\sigma^2s^2}{2}\partial_1\partial_1 v + rs\,\partial_1 v$로 읽어 봅시다. 오른쪽의 계수 $s^2$과 $s$는 가격의 움직임이 비율로 일어난다는 것을 담고 있습니다. 가격이 두 배이면 움직임도 두 배입니다. 그래서 $\ln s$를 변수로 쓰면 계수가 상수가 됩니다. 남은 일계항은 좌표를 시간에 따라 밀면 없어지고, $-rv$는 $e^{-rt}$를 떼어 내면 없어집니다. 끝으로 시간의 눈금을 $\frac{\sigma^2}{2}$배 하면 열방정식만 남습니다.

이 대응에서 만기의 보수는 막대의 처음 온도가 되고, 남은 시간은 열이 퍼진 시간이 됩니다. $(s - K)^+$의 그래프에는 $s = K$에서 꺾인 모서리가 있지만 $t > 0$이면 매끄러워집니다. 열이 퍼지면 꺾인 온도 분포가 곧바로 매끄러워지는 것과 같은 일입니다.

방정식은 $C$와 $P$가 만족하는 등식으로만 여기 나옵니다. 연속시간의 시장이나 거래를 정의해서 얻은 것이 아닙니다.

## 증명

:::idea
(1)은 민감도의 식을 넣는 계산입니다. (3)은 연쇄 법칙으로 $v$의 편도함수를 $w$의 편도함수로 적는 계산이고, 거꾸로도 같은 계산을 합니다.
:::

:::hint
$\overline{Q}$에서의 연속은 [[implied-volatility|내재변동성]]의 (1)의 부등식을 $s$와 $t$의 함수로 읽으면 바로 나옵니다.
:::

:::proof
**1의 증명.** $\partial_1 C$, $\partial_2 C$, $\partial_1\partial_1 C$는 [[black-scholes-sensitivities|블랙–숄스 식의 민감도]]의 (2)에 있는 $\partial_s C$, $\partial_t C$, $\partial_s^2 C$이고, 모두 $Q$에서 연속이다. 그 식에 의해
$$
\begin{aligned}
&\frac{\sigma^2s^2}{2}\,\partial_s^2 C + rs\,\partial_s C - rC \\
&\quad = \frac{s\sigma\varphi(d_1)}{2\sqrt t} + rs\Phi(d_1) \\
&\qquad - r\bigl(s\Phi(d_1) - Ke^{-rt}\Phi(d_2)\bigr) \\
&\quad = \frac{s\sigma\varphi(d_1)}{2\sqrt t} + rKe^{-rt}\Phi(d_2) \\
&\quad = \partial_t C
\end{aligned}
$$
이다. $v = s$이면 양쪽이 $0$과 $rs - rs$이고, $v = e^{-rt}$이면 양쪽이 모두 $-re^{-rt}$이다. $P = C - s + Ke^{-rt}$([[black-scholes-formula|블랙–숄스 공식]]의 (1))는 세 해의 일차결합이므로 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (3)의 (i)에 의해 해이다.

**2의 증명.** $F(s, t) = (s - Ke^{-rt})^+$로 둔 $F : \overline{Q} \to \mathbb{R}$는 연속이다. [[implied-volatility|내재변동성]]의 (1)에 의해 $t > 0$이면
$$
0 \le C(s, t) - F(s, t) \le \frac{s\sigma\sqrt t}{\sqrt{2\pi}}
$$
이고, $t = 0$이면 $C(s, 0) = F(s, 0)$이므로 역시 성립한다. 점 $(s_0, 0)$에서 셋째 변은 연속이고 값이 $0$이므로 $C - F$는 이 점에서 연속이고, $C$도 그렇다. $Q$의 점에서는 $C$가 (1)에 의해 연속이고 $Q$는 $\overline{Q}$에서 열린집합이다. 따라서 $C$는 $\overline{Q}$에서 연속이다. $a^+ - a = (-a)^+$이므로 $P(s, t) = C(s, t) - s + Ke^{-rt}$는 $t = 0$에서도 성립하고, $P$도 연속이다.

**3의 증명.** ($\psi$) $(x, \tau) \in \mathbb{R}^2$에 $t = \frac{2\tau}{\sigma^2}$, $s = \exp\bigl(x - (r - \frac{\sigma^2}{2})t\bigr)$로 정한 $(s, t)$를 대응시키는 사상은 $\psi$의 역함수이다. 두 사상의 성분은 연속함수의 합, 곱, 합성이므로 $\psi$는 위상동형사상이다. $t > 0$인 것은 정확히 $\tau > 0$일 때이고 $t \ge 0$인 것은 정확히 $\tau \ge 0$일 때이므로 두 상이 나온다. 특히 $\psi(H)$는 $\mathbb{R}^2$의 열린집합이다([[homeomorphism|위상동형사상]]의 (2)의 (i)).

($w$에서 $v$로) $w$가 $\psi(H)$에서 목록 $\{\emptyset, (1), (2), (1, 1)\}$의 편도함수를 연속으로 갖는다고 하자. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $w$는 연속미분가능하고 $\psi$도 그렇다. [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (5)와 곱의 미분법에 의해, $w$와 그 편도함수는 $\psi(s, t)$에서의 값으로 읽으면
$$
\begin{aligned}
\partial_2 v &= -rv + e^{-rt}\Bigl(r - \frac{\sigma^2}{2}\Bigr)\partial_1 w \\
&\quad + e^{-rt}\,\frac{\sigma^2}{2}\,\partial_2 w, \\
s\,\partial_1 v &= e^{-rt}\,\partial_1 w
\end{aligned}
$$
이다. 둘째 식의 $\partial_1 v = e^{-rt}s^{-1}\,\partial_1 w(\psi(s, t))$에서 $t$를 고정하고 $s$의 함수로 보아 [[chain-rule|연쇄 법칙]]을 쓰면
$$
s^2\,\partial_1\partial_1 v = e^{-rt}\bigl(\partial_1\partial_1 w - \partial_1 w\bigr)
$$
이다. 그래서 $v$도 목록의 편도함수를 연속으로 갖는다. 세 식을 모으면
$$
\begin{aligned}
&\partial_2 v - \frac{\sigma^2s^2}{2}\,\partial_1\partial_1 v - rs\,\partial_1 v + rv \\
&\quad = e^{-rt}\Bigl(r - \frac{\sigma^2}{2}\Bigr)\partial_1 w + e^{-rt}\,\frac{\sigma^2}{2}\,\partial_2 w \\
&\qquad - \frac{\sigma^2}{2}e^{-rt}\bigl(\partial_1\partial_1 w - \partial_1 w\bigr) \\
&\qquad - re^{-rt}\,\partial_1 w \\
&\quad = \frac{\sigma^2}{2}\,e^{-rt}\bigl(\partial_2 w - \partial_1\partial_1 w\bigr)
\end{aligned}
$$
이다.

($v$에서 $w$로) 거꾸로 $v$가 $H$에서 목록의 편도함수를 연속으로 갖는다고 하자. $w(x, \tau) = e^{rt}v(s, t)$이고, 여기서 $(s, t) = \psi^{-1}(x, \tau)$는 위의 식으로 정해진 $x$, $\tau$의 연속미분가능한 함수이며 $\partial_1 s = s$, $\partial_1 t = 0$이다. 같은 방법으로 $\partial_1 w$와 $\partial_2 w$가 있고 연속이며, $\partial_1 w = e^{rt}s\,\partial_1 v$를 $\tau$를 고정하고 한 번 더 미분하면 $\partial_1\partial_1 w = e^{rt}(s\,\partial_1 v + s^2\,\partial_1\partial_1 v)$도 있고 연속이다. 따라서 $w$는 목록의 편도함수를 연속으로 갖는다.

결국 한쪽이 목록의 편도함수를 연속으로 가지면 다른 쪽도 그렇고, 이때 위의 마지막 등식이 $H$에서 성립한다. $\frac{\sigma^2}{2}e^{-rt} > 0$이고 $\psi : H \to \psi(H)$가 전사이므로 두 방정식은 함께 성립한다.
:::

## 예시와 반례

:::example[만기에 1을 받는 계약의 식]
$C = s\Phi(d_1) - Ke^{-rt}\Phi(d_2)$의 두 부분은 따로 떼어도 해입니다. [[black-scholes-sensitivities|블랙–숄스 식의 민감도]]의 (2)에 의해 $s\Phi(d_1) = s\,\partial_s C$이고, $(s, t)$에서의 값이 $e^{-rt}\Phi(d_2)$인 함수를 (3)으로 옮기면 $w(x, \tau) = \Phi\bigl(\frac{x - \ln K}{\sqrt{2\tau}}\bigr)$입니다. $y = \frac{x - \ln K}{\sqrt{2\tau}}$로 두면 $\partial_2 w = -\frac{y}{2\tau}\varphi(y) = \partial_1\partial_1 w$이므로 열방정식의 해입니다. 두 해의 일차결합으로 $s\Phi(d_1)$도 해입니다. 다만 $t$가 $0$으로 갈 때 이 둘은 $s = K$에서 연속으로 이어지지 않습니다.
:::

:::example[이율이 0 이고 보수가 제곱일 때]
$r = 0$이라 하고 $v(s, t) = s^2e^{\sigma^2t}$로 둡시다. $\partial_2 v = \sigma^2v$이고 $\frac{\sigma^2s^2}{2}\,\partial_1\partial_1 v = \sigma^2s^2e^{\sigma^2t} = \sigma^2v$이므로 해입니다. (3)으로 옮기면 $w(x, \tau) = e^{2x + 4\tau}$입니다.
:::

:::counterexample[시각의 방향을 바꾼 식]
시각의 방향을 바꾸는 것은 방정식을 바꿉니다. $r = 0$일 때 $v(s, t) = s^2e^{\sigma^2t}$는 해이지만 $v(s, -t) = s^2e^{-\sigma^2t}$에서는 왼쪽이 $-\sigma^2v$, 오른쪽이 $\sigma^2v$이므로 해가 아닙니다. 시각을 변수로 쓴 문헌의 식과 견줄 때 부호를 확인해야 합니다.
:::

## 확인 질문

:::check[상수함수 1은 언제 블랙–숄스 방정식의 해인가?]
왼쪽은 $0$이고 오른쪽은 $-r$이므로 $r = 0$일 때만 해입니다. 일반의 $r$에서는 $e^{-rt}$가 그 구실을 합니다. 만기에 $1$을 받는 계약을 남은 시간 $t$만큼 할인한 값입니다.
:::

:::check[(3)에서 이율이 들어가는 곳은 어디인가?]
두 곳입니다. 앞에 곱한 $e^{-rt}$와 첫째 좌표를 미는 $\bigl(r - \frac{\sigma^2}{2}\bigr)t$입니다. 열방정식 자체에는 $r$가 남지 않습니다.
:::
