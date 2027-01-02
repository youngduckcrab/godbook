---
title: 라플라스 변환법
title_en: The Laplace Transform Method for the Heat Equation
aliases: [라플라스 변환으로 푸는 열방정식, 시각에 대한 라플라스 변환, 변환법, Laplace transform method, transform in time, solving PDEs with the Laplace transform]
kind: method
field: partial-differential-equations
msc: ["35K20", "44A10", "35A22"]
level: grad
summary: "시각에 대해 라플라스 변환을 하면 열방정식은 매개변수 s 가 든 상미분방정식이 된다. 유계인 해를 고르고, 표와 합성곱과 항별 변환으로 되돌린 뒤, 얻은 함수가 해인지 곧바로 확인한다. 쓸 수 있는 때와 안 되는 때, 변환을 적분 안에서 해도 되는 조건을 적고, 식어 가는 긴 막대와 한쪽이 단열된 막대를 끝까지 푼다."
requires: [heat-equation-in-n-variables, laplace-transform, laplace-transform-of-derivatives-and-convolutions, laplace-transform-table, integral-on-an-open-set, parameter-integrals-over-open-sets, solution-space-of-order-n-equation, hyperbolic-cosine-and-sine, error-function-and-step-data, mean-value-theorem, fundamental-theorem-of-calculus-second-form, limits-of-exponential-logarithm-and-powers, interior-regularity-for-the-heat-equation, weierstrass-m-test, heat-conduction-model, extreme-value-theorem]
sources:
  - ref: lebl-diffyqs
    loc: "6.5절 Solving PDEs with the Laplace transform, 첫머리와 Example 6.5.1 (pp.320–322), Example 6.5.3 (p.324); Exercise 4.6.9 (p.241)"
    checked: original
    note: "출처는 한 변수에 대해 변환해 상미분방정식으로 바꾸고, 풀고, 되돌린다는 순서를 말로 적고 예로 보인다. Example 6.5.3 은 끝의 기울기가 주어진 반직선의 열방정식이고, 해가 유계라는 조건이 먼 끝의 경계 조건을 대신한다고 적는다. 절차의 1–3 이 이것이다. Exercise 4.6.9 는 한쪽 끝이 단열되고 다른 끝의 온도가 0 인 막대를 변수분리로 푸는 문제이고, 예시 '한쪽 끝이 단열된 막대'와 경계 조건의 종류가 같다. (1)의 조건과 증명, 단계 4 를 따로 둔 것, 두 예는 이 사이트에서 썼다. 쪽수는 version 6.12 의 PDF 로 확인했다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3.2절 The heat equation on a finite interval, 식 (732)–(739) (pp.208–209)"
    checked: original
    note: "양 끝이 0 이고 처음 온도가 주어진 구간의 문제를 변환하고, 분모의 쌍곡사인을 등비급수로 펼쳐 항별로 되돌린다. 출처는 합과 적분을 형식적으로 바꾼다고 적는다. (3)의 (iii)과 예 '한쪽 끝이 단열된 막대'가 같은 펼치기를 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\kappa > 0$이다. 방정식 $\partial_tu = \kappa\,\partial_1\partial_1u$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 $n = 1$인 경우의 것이고, "$\sigma$에서 변환된다"와 $\mathscr{L}f(s)$는 [[laplace-transform|라플라스 변환]]의 것이다. $u(x, t)$에서 변환은 언제나 $x$를 고정하고 $t$에 대하여 한다. $[0, \infty)$에서 정한 함수의 변환은 $(0, \infty)$로 제한한 것의 변환이다. $\cosh$와 $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다.

**쓸 수 있는 때.**

- 방정식과 경계 조건의 계수가 $t$에 따라 변하지 않는다.
- 시각이 $0$에서 시작해 끝없이 가고, 처음 온도를 안다.
- 공간 변수가 하나여서 변환한 방정식이 상미분방정식이 된다.
- 경계 자료가 $t$의 함수로 주어져 있고, 해와 자료가 $t$에 대하여 지수함수보다 빨리 커지지 않는다.

**절차.**

- (단계 1) $U(x, s) = \mathscr{L}(u(x, \cdot))(s)$로 두고 방정식과 경계 조건을 $t$에 대하여 변환한다. 방정식은 $\kappa U'' = sU - u(x, 0)$이 된다((1)). $'$은 $x$에 대한 도함수이고 $s$는 매개변수이다.
- (단계 2) 상미분방정식을 풀고, 변환한 경계 조건으로 상수를 정한다. 영역이 $(0, \infty)$이면 먼 끝의 조건 대신 유계인 해를 고른다((3)). 상수는 $s$의 함수이다.
- (단계 3) $x$를 고정하고 $U(x, s)$를 변환으로 갖는 $t$의 함수를 찾는다. [[laplace-transform-table|열방정식에 쓰는 라플라스 변환의 표]], 곱은 합성곱으로 되돌리는 규칙([[laplace-transform-of-derivatives-and-convolutions|도함수와 합성곱의 라플라스 변환]]의 (5)), $e^{-x\sqrt{s}}$ 꼴의 급수로 펼쳐 항별로 되돌리기(라플라스 변환의 (5))를 쓴다.
- (단계 4) 얻은 함수가 방정식, 처음 온도, 경계 조건을 모두 만족하는지 곧바로 확인한다. 단계 1–3은 후보를 찾는 계산이다. 해가 그것뿐인지는 유일성 정리의 몫이다.

**안 되는 때.** 계수가 $t$에 따라 변할 때(변환하면 $s$에 대한 도함수가 나온다), 단계 2의 답이 표와 규칙으로 되돌려지지 않을 때, 처음 온도를 모르거나 처음보다 앞의 시각을 물을 때이다.

이 방법은 다음 사실에 기댄다.

1. (**방정식의 변환**) $I$가 열린구간이고 $\sigma \ge 0$이라 하자. $u : I \times [0, \infty) \to \mathbb{R}$가 연속이고 $I \times (0, \infty)$에서 $\partial_tu = \kappa\,\partial_1\partial_1u$의 해이며, $I$에 포함되는 모든 닫힌구간 $[a, b]$($a < b$)에 대하여 [[integral-on-an-open-set|상자마다 적분가능]]하고 $0 \le v$, $\int_0^\infty v(t)e^{-\sigma t}\,dt < \infty$인 함수 $v : (0, \infty) \to \mathbb{R}$가 있어 $a \le x \le b$, $t > 0$에서 $|\partial_tu(x, t)| \le v(t)$라 하자. 그러면 $s > \sigma$인 모든 $s$와 $I$의 모든 $x$에서 $u(x, \cdot)$는 $s$에서 변환되고, $U(x, s) = \mathscr{L}(u(x, \cdot))(s)$는 $x$에 대하여 두 번 미분가능하며 $U''$은 $x$에 대하여 연속이고
   $$
   \begin{aligned}
   U'(x, s) &= \mathscr{L}(\partial_1u(x, \cdot))(s), \\
   \kappa U''(x, s) &= sU(x, s) - u(x, 0)
   \end{aligned}
   $$
   이다.
2. (**경계값의 변환**) $\delta > 0$, $s$가 실수이고 $u : [0, \delta) \times (0, \infty) \to \mathbb{R}$가 연속이며, 상자마다 적분가능하고 $0 \le v$, $\int_0^\infty v(t)e^{-st}\,dt < \infty$인 $v$가 있어 모든 점에서 $|u(x, t)| \le v(t)$라 하자. 그러면 $U(x, s) = \mathscr{L}(u(x, \cdot))(s)$는 $[0, \delta)$에서 $x$에 대하여 연속이다. 특히 $x \to 0+$이면 $U(x, s) \to \mathscr{L}(u(0, \cdot))(s)$이다.
3. (**변환한 방정식의 해**) $s > 0$, $r = \sqrt{s/\kappa}$이고 $c$가 실수라 하자.
   - (i) 열린구간에서 $\kappa U'' = sU - c$의 해는 정확히 $\frac{c}{s} + Ae^{-rx} + Be^{rx}$($A, B \in \mathbb{R}$)이다.
   - (ii) $(0, \infty)$에서 이 가운데 유계인 것은 정확히 $B = 0$인 것이다. $|u| \le M$이면 $|U(x, s)| \le M/s$이므로, 유계인 $u$의 변환은 $B = 0$인 꼴이다.
   - (iii) $\ell > 0$이면
     $$
     \begin{aligned}
     &\frac{1}{\sinh(r\ell)} \\
     &\quad = 2\sum_{j=0}^{\infty} e^{-(2j+1)r\ell}, \\
     &\frac{1}{\cosh(r\ell)} \\
     &\quad = 2\sum_{j=0}^{\infty} (-1)^je^{-(2j+1)r\ell}
     \end{aligned}
     $$
     이고 두 급수는 절대수렴한다.
:::

:::english
Let $\kappa > 0$. Solutions of $\partial_tu = \kappa\,\partial_1\partial_1u$ are those of the entry on the heat equation in $n$ space variables with $n = 1$, and "transformable at $\sigma$" and $\mathscr{L}f(s)$ are those of the entry on the Laplace transform. For $u(x, t)$ the transform is always taken in $t$ with $x$ fixed. The transform of a function on $[0, \infty)$ is that of its restriction to $(0, \infty)$. The functions $\cosh$ and $\sinh$ are the hyperbolic cosine and sine.

**When it applies.**

- The coefficients of the equation and of the boundary conditions do not change with $t$.
- Time starts at $0$ and runs forever, and the initial temperature is known.
- There is one space variable, so that the transformed equation is an ordinary differential equation.
- The boundary data are given as functions of $t$, and the solution and the data do not grow faster than an exponential in $t$.

**Procedure.**

- (Step 1) Put $U(x, s) = \mathscr{L}(u(x, \cdot))(s)$ and transform the equation and the boundary conditions in $t$. The equation becomes $\kappa U'' = sU - u(x, 0)$ (see (1)), where $'$ is the derivative in $x$ and $s$ is a parameter.
- (Step 2) Solve the ordinary differential equation and fix the constants from the transformed boundary conditions. On $(0, \infty)$ choose the bounded solution in place of a condition at the far end (see (3)). The constants are functions of $s$.
- (Step 3) With $x$ fixed, find the function of $t$ whose transform is $U(x, s)$. Use the table of Laplace transforms for the heat equation, the rule that products come from convolutions, and expansion in a series of terms of the form $e^{-x\sqrt{s}}$ inverted term by term.
- (Step 4) Check directly that the function obtained satisfies the equation, the initial temperature and the boundary conditions. Steps 1–3 are a computation that finds a candidate. Whether it is the only solution is a matter for a uniqueness theorem.

**When it fails.** When the coefficients change with $t$ (the transform then produces derivatives in $s$), when the answer of step 2 cannot be inverted by the table and the rules, and when the initial temperature is unknown or a time before the initial one is asked for.

The method rests on the following facts.

1. (Transforming the equation) Let $I$ be an open interval and $\sigma \ge 0$. Let $u : I \times [0, \infty) \to \mathbb{R}$ be continuous and a solution of $\partial_tu = \kappa\,\partial_1\partial_1u$ on $I \times (0, \infty)$, and suppose that for every closed interval $[a, b]$ ($a < b$) contained in $I$ there is a function $v : (0, \infty) \to \mathbb{R}$, integrable on every box, with $0 \le v$ and $\int_0^\infty v(t)e^{-\sigma t}\,dt < \infty$, such that $|\partial_tu(x, t)| \le v(t)$ for $a \le x \le b$ and $t > 0$. Then for every $s > \sigma$ and every $x$ in $I$ the function $u(x, \cdot)$ is transformable at $s$, the function $U(x, s) = \mathscr{L}(u(x, \cdot))(s)$ is twice differentiable in $x$ with $U''$ continuous in $x$, and $U'(x, s) = \mathscr{L}(\partial_1u(x, \cdot))(s)$ and $\kappa U''(x, s) = sU(x, s) - u(x, 0)$.
2. (Transforming boundary values) Let $\delta > 0$, let $s$ be real, let $u : [0, \delta) \times (0, \infty) \to \mathbb{R}$ be continuous, and suppose there is a $v$, integrable on every box, with $0 \le v$ and $\int_0^\infty v(t)e^{-st}\,dt < \infty$, such that $|u(x, t)| \le v(t)$ at every point. Then $U(x, s) = \mathscr{L}(u(x, \cdot))(s)$ is continuous in $x$ on $[0, \delta)$. In particular $U(x, s) \to \mathscr{L}(u(0, \cdot))(s)$ as $x \to 0+$.
3. (Solutions of the transformed equation) Let $s > 0$ and $r = \sqrt{s/\kappa}$, and let $c$ be real.
   - (i) On an open interval the solutions of $\kappa U'' = sU - c$ are exactly $\frac{c}{s} + Ae^{-rx} + Be^{rx}$ with $A, B \in \mathbb{R}$.
   - (ii) On $(0, \infty)$ the bounded ones among these are exactly those with $B = 0$. If $|u| \le M$ then $|U(x, s)| \le M/s$, so the transform of a bounded $u$ has the form with $B = 0$.
   - (iii) If $\ell > 0$, then $\frac{1}{\sinh(r\ell)} = 2\sum_{j=0}^{\infty} e^{-(2j+1)r\ell}$ and $\frac{1}{\cosh(r\ell)} = 2\sum_{j=0}^{\infty} (-1)^je^{-(2j+1)r\ell}$, and both series converge absolutely.
:::

## 직관

시각에 대한 미분이 어려운 까닭은 지금의 온도가 조금 전의 온도에 달려 있기 때문입니다. 변환은 모든 시각의 온도를 무게 $e^{-st}$으로 한꺼번에 더합니다. 그러면 $\partial_t$는 $s$를 곱하고 처음 온도를 빼는 일로 바뀌고, 남는 것은 $x$에 대한 미분뿐입니다. 시각이 사라진 대신 $s$가 표시로 붙은 문제가 $s$마다 하나씩 생깁니다.

푸리에 변환법에서는 공간을 변환하고 시각에 대한 방정식을 풀었습니다. 여기서는 거꾸로 합니다. 그래서 공간에 벽이 있어도 되고, 벽의 온도가 시각에 따라 변해도 됩니다. 벽의 자료는 변환된 채로 상수의 자리에 들어갈 뿐입니다.

$e^{-x\sqrt{s}}$은 이 방법에서 늘 만나는 모양입니다. 벽에서 $x$만큼 떨어진 곳까지 소식이 퍼지는 데 드는 값이라고 읽을 수 있습니다. 유한한 막대에서는 소식이 양 끝을 오가므로 $e^{-(2j\ell + x)\sqrt{s}}$들의 합이 되고, 항마다 되돌리면 벽에 비친 상들의 합이 나옵니다.

## 왜 올바른가

**(1) 방정식의 변환.** $s > \sigma$라 하고, $I$에 포함되는 $[a, b]$와 거기에 맞는 $v$를 잡습니다. $V = \int_0^\infty v(\tau)e^{-\sigma\tau}\,d\tau$라 하고, $[a, b]$에서 $|u(x, 0)|$의 최댓값을 $A_0$이라 합시다([[extreme-value-theorem|최대·최소 정리]]). $0 < \varepsilon < t$이면 $u(x, t) - u(x, \varepsilon) = \int_\varepsilon^t \partial_tu(x, \tau)\,d\tau$이고([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]), $\sigma \ge 0$이므로 $\tau \le t$에서 $v(\tau) \le e^{\sigma t}v(\tau)e^{-\sigma\tau}$입니다. $\varepsilon \to 0$으로 보내면
$$
|u(x, t)| \le A_0 + e^{\sigma t}V
$$
입니다. 다음으로 $t$를 고정하면 [[mean-value-theorem|평균값 정리]]에 의해 $\partial_1u(\xi, t)(b - a) = u(b, t) - u(a, t)$인 $\xi \in (a, b)$가 있고, $\partial_1\partial_1u = \kappa^{-1}\partial_tu$의 크기는 $\kappa^{-1}v(t)$ 이하이므로 $[a, b]$에서
$$
\begin{aligned}
|\partial_1u(x, t)| &\le \frac{2}{b - a}\bigl(A_0 + e^{\sigma t}V\bigr) \\
&\quad + \frac{b - a}{\kappa}v(t)
\end{aligned}
$$
입니다. $s > \sigma$이므로 $u$, $\partial_1u$, $\partial_1\partial_1u$의 세 상한에 $e^{-st}$을 곱한 것은 모두 $(0, \infty)$에서 적분이 유한합니다.

그래서 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (4)를 구간 $(a, b)$와 $w(t) = e^{-st}$에 두 번 쓸 수 있습니다. $k = u$로 쓰면 $U' = \mathscr{L}(\partial_1u(x, \cdot))(s)$이고, $k = \partial_1u$로 쓰면 $U'' = \mathscr{L}(\partial_1\partial_1u(x, \cdot))(s)$이며 이것은 연속입니다. $I$의 점은 모두 이런 $(a, b)$에 듭니다.

끝으로 $f(t) = u(x, t)$는 $[0, \infty)$에서 연속이고 $(0, \infty)$에서 연속미분가능하며 $f'$은 $\sigma$에서 변환됩니다. 도함수와 합성곱의 라플라스 변환의 (1)에 의해 $\mathscr{L}(f')(s) = sU(x, s) - u(x, 0)$입니다. 한편 $f' = \kappa\,\partial_1\partial_1u(x, \cdot)$이므로 왼쪽은 $\kappa U''(x, s)$입니다.

**(2) 경계값의 변환.** 열린집합 위의 매개변수 적분의 (1)을 거리공간 $[0, \delta)$, $k = u$, $w(t) = e^{-st}$에 씁니다. $v(t)e^{-st}$이 모든 $x$에서 한꺼번에 누릅니다.

**(3) 변환한 방정식.** (i) 상수함수 $\frac{c}{s}$는 해입니다. 딸린 동차 방정식 $U'' = r^2U$의 두 해 $e^{-rx}$, $e^{rx}$의 값과 미분계수는 $x = x_0$에서 $(e^{-rx_0}, -re^{-rx_0})$, $(e^{rx_0}, re^{rx_0})$이고 행렬식이 $2r \ne 0$이므로 일차독립입니다. [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 (4)의 (iii)과 (5)에 의해 해는 모두 적은 꼴입니다.

(ii) $x > 0$에서 $0 < e^{-rx} < 1$이고, $x \to \infty$이면 $e^{rx} \to \infty$입니다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (1)). 그래서 유계인 것은 정확히 $B = 0$인 것입니다. $|u| \le M$이면 $|U(x, s)| \le \int_0^\infty Me^{-st}\,dt = \frac{M}{s}$입니다.

(iii) $q = e^{-2r\ell}$이면 $0 < q < 1$이고
$$
\begin{aligned}
\frac{1}{\sinh(r\ell)} &= \frac{2e^{-r\ell}}{1 - q}, \\
\frac{1}{\cosh(r\ell)} &= \frac{2e^{-r\ell}}{1 + q}
\end{aligned}
$$
이므로 공비가 $q$와 $-q$인 등비급수입니다.

**단계 3의 답이 하나인 까닭.** 라플라스 변환의 (4)에 의해, 연속인 두 함수의 변환이 어떤 열린구간의 모든 $s$에서 같으면 두 함수는 같습니다. 그래서 $s$가 큰 곳에서만 계산해도 되고, 표에서 찾은 연속함수가 곧 답입니다.

**단계 4가 필요한 까닭.** 단계 1은 해가 있고 (1)의 조건을 만족한다고 가정하고 한 계산입니다. 그러므로 얻은 것은 "그런 해가 있으면 이것이다"입니다. 단계 4의 확인이 끝나야 해가 있다는 말이 됩니다.

## 예시와 반례

:::example[찬 공기에 식어 가는 긴 막대]
처음에 어디서나 온도가 $1$인 막대 $x \ge 0$의 끝이 온도 $0$인 공기에 닿아 있습니다. 끝에서 로뱅 조건 $\partial_1u(0, t) = hu(0, t)$($h > 0$)를 둡니다([[heat-conduction-model|열전도의 모형]]의 (3)). $\kappa = 1$입니다.

*단계 1.* $sU - 1 = U''$이고 $U'(0, s) = hU(0, s)$입니다.

*단계 2.* (3)의 (ii)에 의해 $U = \frac{1}{s} + Ae^{-x\sqrt{s}}$입니다. 끝의 조건은 $-A\sqrt{s} = h\bigl(\frac{1}{s} + A\bigr)$이므로
$$
\begin{aligned}
U(x, s) &= \frac{1}{s} - \frac{h\,e^{-x\sqrt{s}}}{s(\sqrt{s} + h)}
\end{aligned}
$$
입니다.

*단계 3.* 둘째 항은 표에 그대로 있지 않으므로 나눕니다.
$$
\begin{aligned}
&\frac{h}{s(\sqrt{s} + h)} \\
&\quad = \frac{1}{s} - \frac{1}{\sqrt{s}(\sqrt{s} + h)}
\end{aligned}
$$
입니다. 표의 (4)와 (5)에 의해
$$
\begin{aligned}
u(x, t) &= 1 - \operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}}\Bigr) + E(x, t), \\
E(x, t) &= e^{hx + h^2t} \\
&\quad \cdot \operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}} + h\sqrt{t}\Bigr)
\end{aligned}
$$
입니다.

*단계 4.* $g = e^{-x^2/(4t)}$로 쓰면 $e^{hx + h^2t}e^{-(x/(2\sqrt{t}) + h\sqrt{t})^2} = g$입니다. 그래서
$$
\begin{aligned}
\partial_1E &= hE - \frac{g}{\sqrt{\pi t}}, \\
\partial_1\partial_1E &= h^2E - \frac{hg}{\sqrt{\pi t}} + \frac{xg}{2\sqrt{\pi}\,t^{3/2}}, \\
\partial_tE &= h^2E + \frac{xg}{2\sqrt{\pi}\,t^{3/2}} - \frac{hg}{\sqrt{\pi t}}
\end{aligned}
$$
이고 $E$는 해입니다. $\operatorname{erfc}(x/(2\sqrt{t}))$도 해입니다([[error-function-and-step-data|오차함수와 계단 자료]]의 (5)). $x = 0$에서 $\partial_1u = \frac{1}{\sqrt{\pi t}} + hE - \frac{1}{\sqrt{\pi t}} = hE(0, t)$이고 $u(0, t) = E(0, t)$이므로 끝의 조건이 성립합니다.

처음 온도는 $h$에 대한 미분으로 확인합니다. $x$, $t$를 고정하고 $z = \frac{x}{2\sqrt{t}} + h\sqrt{t}$로 쓰면
$$
\frac{\partial E}{\partial h} = 2\sqrt{t}\Bigl(zE - \frac{g}{\sqrt{\pi}}\Bigr)
$$
입니다. $0 < zE < \frac{g}{\sqrt{\pi}}$이므로(오차함수와 계단 자료의 (2)) 이 값은 $-2\sqrt{t/\pi}$와 $0$ 사이입니다. $h = 0$이면 $E = \operatorname{erfc}(x/(2\sqrt{t}))$이므로
$$
0 \le 1 - u(x, t) \le 2h\sqrt{\frac{t}{\pi}}
$$
입니다. 따라서 $u(x, 0) = 1$로 정하면 $u$는 $[0, \infty) \times [0, \infty)$에서 연속입니다.

끝의 온도는 $u(0, t) = e^{h^2t}\operatorname{erfc}(h\sqrt{t})$입니다. $h^2t = 1$이면 $0.42758$, $h^2t = 100$이면 $0.05614$입니다.
:::

:::example[한쪽 끝이 단열된 막대]
길이 $1$인 막대의 처음 온도가 $0$이고, $t > 0$에서 왼쪽 끝을 $1$로 두며 오른쪽 끝을 단열합니다. 곧 $u(0, t) = 1$, $\partial_1u(1, t) = 0$입니다. $\kappa = 1$입니다.

*단계 1과 2.* $U'' = sU$, $U(0, s) = \frac{1}{s}$, $U'(1, s) = 0$이므로
$$
U(x, s) = \frac{\cosh((1 - x)\sqrt{s})}{s\cosh\sqrt{s}}
$$
입니다.

*단계 3.* (3)의 (iii)으로 펼치고 $a_j = 2j + x$, $b_j = 2j + 2 - x$로 쓰면
$$
\begin{aligned}
&U(x, s) = \sum_{j=0}^{\infty} \frac{(-1)^j}{s} \\
&\qquad \cdot \bigl(e^{-a_j\sqrt{s}} + e^{-b_j\sqrt{s}}\bigr)
\end{aligned}
$$
이고 표의 (4)로 항마다 되돌리면
$$
\begin{aligned}
&u(x, t) = \sum_{j=0}^{\infty} (-1)^jw_j(x, t), \\
&w_j(x, t) = \operatorname{erfc}\Bigl(\frac{2j + x}{2\sqrt{t}}\Bigr) \\
&\qquad + \operatorname{erfc}\Bigl(\frac{2j + 2 - x}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
입니다. 항별로 되돌려도 된다는 것은 라플라스 변환의 (5)입니다. $\sigma > 0$이면 $\int_0^\infty w_je^{-\sigma t}\,dt \le \frac{2}{\sigma}e^{-2j\sqrt{\sigma}}$이고, $0 < t \le T$에서 $w_j \le 2e^{-j^2/T}$이므로(오차함수와 계단 자료의 (2)) 두 급수가 다 수렴합니다.

*단계 4.* $-1 < x < 3$이고 $0 < t \le T$이면 $j \ge 1$인 항의 크기는 $2e^{-(2j-1)^2/(4T)}$ 이하이므로 급수는 거기서 고르게 수렴합니다([[weierstrass-m-test|바이어슈트라스 M 판정법]]). 항마다 해이므로 합 $u$는 $(-1, 3) \times (0, \infty)$에서 매끄러운 해입니다([[interior-regularity-for-the-heat-equation|열방정식의 해의 안쪽 매끄러움]]의 (2)). $x = 0$에서는 이웃한 항이 지워져 $u(0, t) = \operatorname{erfc}(0) = 1$입니다. $w_j(2 - x, t) = w_j(x, t)$이므로 $u(2 - x, t) = u(x, t)$이고 $\partial_1u(1, t) = 0$입니다. $0 < \delta \le x \le 1$에서는 모든 항이 $t \to 0+$일 때 고르게 $0$으로 가고 $j \ge 1$인 항의 합도 그러므로, 처음 온도는 $x > 0$에서 $0$입니다.

단열된 끝의 온도는 $2\sum_j (-1)^j\operatorname{erfc}\bigl(\frac{2j+1}{2\sqrt{t}}\bigr)$입니다. $t = 0.1$이면 $0.05069$이고 첫 항만으로 소수점 아래 아홉째 자리까지 맞습니다. $t = 1$이면 $0.89202$인데 첫 항만 쓰면 $0.95900$입니다.
:::

:::counterexample[계수가 시각에 따라 변하는 방정식]
$\partial_tu = 2t\,\partial_1\partial_1u$를 변환해 봅시다. $t$를 곱한 것의 변환은 $s$에 대한 도함수의 $-1$배이므로(라플라스 변환의 (2)) 결과는
$$
sU - u(x, 0) = -2\,\partial_s\bigl(U''\bigr)
$$
입니다. 상미분방정식이 아니라 $x$와 $s$에 대한 편미분방정식이고, 처음 것보다 쉽지 않습니다. 이 방정식은 시각을 $\tau = t^2$으로 바꾸면 $\partial_\tau u = \partial_1\partial_1u$가 되므로, 변환 대신 시각을 바꾸는 것이 길입니다.
:::

:::counterexample[먼 끝의 조건을 잊은 계산]
$0 < x < 1$에서 처음 온도가 $0$이고 $u(0, t) = 0$이라는 것만 적고 오른쪽 끝의 조건을 빠뜨렸다고 합시다. 변환하면 $U = B(s)\sinh(x\sqrt{s})$이고 $B(s)$를 정할 식이 없습니다. $B = 0$만 되는 것도 아닙니다. $B(s) = 2e^{-\sqrt{s}}$이면 $U = e^{-(1 - x)\sqrt{s}} - e^{-(1 + x)\sqrt{s}}$이고, 표의 (3)에 의해
$$
\begin{aligned}
u(x, t) &= \psi(1 - x, t) - \psi(1 + x, t), \\
\psi(y, t) &= \frac{y}{2\sqrt{\pi}\,t^{3/2}}e^{-y^2/(4t)}
\end{aligned}
$$
입니다. 이것은 $(0, 1) \times (0, \infty)$에서 열방정식의 해이고 처음 온도와 왼쪽 끝의 온도가 $0$이지만 영함수가 아닙니다. 영역이 $(0, \infty)$일 때 유계라는 조건을 빠뜨리면 같은 일이 (3)의 (ii)의 $B$에서 생깁니다.
:::

## 확인 질문

:::check[처음 온도가 0 이고 끝의 온도가 t 인 긴 막대의 해는 무엇인가?]
$U = s^{-2}e^{-x\sqrt{s}} = \frac{1}{s} \cdot \frac{e^{-x\sqrt{s}}}{s}$입니다. $\frac{1}{s}$을 곱하는 것은 $0$에서 $t$까지의 적분이므로(도함수와 합성곱의 라플라스 변환의 (3)) $u(x, t) = \int_0^t \operatorname{erfc}\bigl(\frac{x}{2\sqrt{\tau}}\bigr)\,d\tau$입니다. $x = 0$을 넣으면 $t$가 나옵니다.
:::

:::check[반직선의 문제에서 유계라는 조건을 쓰지 않으면 단계 2 에서 무엇이 남는가?]
반직선에서 $U = Ae^{-x\sqrt{s}} + Be^{x\sqrt{s}}$의 두 상수 가운데 끝의 조건 하나로는 하나만 정해집니다. $B$가 남습니다. 먼 끝에서 무엇을 요구하는지가 문제의 일부라는 뜻입니다.
:::
