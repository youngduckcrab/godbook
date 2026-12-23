---
title: 수치적분의 예
title_en: Examples of Numerical Integration
aliases: [수치적분의 예, 심프슨 공식으로 어림한 원주율, 제곱근 함수의 사다리꼴 공식, examples of numerical integration, estimating pi by Simpson's rule]
kind: theorem
field: numerical-analysis
msc: ["65D30"]
level: undergrad
summary: "네 적분에 사다리꼴 공식, 중점 공식, 심프슨 공식을 쓰고 오차의 상계를 끝까지 셈한다. 점 다섯 개의 값으로 원주율을 1/480 안에서 어림하고, 2 의 자연로그를 위아래에서 끼운다. 한쪽 끝에서 미분가능하지 않은 제곱근 함수에서는 사다리꼴 공식의 오차가 칸의 수의 제곱에 반비례하지 않음을 보이고, 원시함수를 알지 못하는 적분을 백만분의 일 안에서 셈하는 데 필요한 점의 수를 두 공식으로 견준다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, real-power, finite-sum-of-reals, linearity-and-order-of-finite-sums, telescoping-sum, higher-derivative, rules-for-higher-derivatives-of-real-functions, derivative-rules, chain-rule, additivity-of-the-integral, change-of-variables, fundamental-theorem-of-calculus-first-form, natural-logarithm, exponential-function, definition-of-pi, vortex-field-on-circles, uniform-partition, trapezoidal-and-simpson-rules, romberg-integration]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Composite Numerical Integration 절, diff_int.tex:904–930, 998–1030, 1120–1148; Adaptive Quadrature Methods 절, diff_int.tex:1444–1609; Exercises 절, diff_int.tex:2840–2935, 3128–3204"
    checked: original
    note: "904행과 998행의 두 예는 exp(x²) 의 [0, 1] 에서의 적분에 합성 사다리꼴 공식과 합성 심프슨 공식을 쓰고, 도함수의 상계로 오차가 10⁻⁴ 보다 작아지는 칸의 수를 정한다. 2840행의 연습문제는 x² ln x 의 적분에서 같은 일을 하고 참값과 견준다. (4)는 지수의 부호가 반대인 함수에 같은 셈을 한다. 1444행의 예는 (3)의 적분을 칸의 길이를 자리마다 달리하는 적응 구적으로 셈한다. 1120행의 예는 합성 중점 공식으로 같은 일을 하고, 3128행의 연습문제는 롬베르크 방법으로 적분을 어림한다."
  - ref: vaes-numerical-analysis
    loc: "Composite methods with equidistant nodes 절, notes/mainmatter/numerical_integration.typ:198–260"
    checked: original
    note: "합성 사다리꼴 공식의 오차의 상계를 보이고 [0, 1] 에서 x² 의 적분에 써서 오차가 정확히 h²/6 이 되는 것을 셈한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{Trap}_N$, $\operatorname{Mid}_N$, $\operatorname{Simp}_{2N}$은 [[trapezoidal-and-simpson-rules|사다리꼴 공식, 중점 공식, 심프슨 공식]]의 값이고 $N$은 자연수이다. $\pi$는 [[definition-of-pi|원주율]], $\ln$은 [[natural-logarithm|자연로그]]이다. 다음이 성립한다.

1. (원주율) $[0, 1]$에서 $f(x) = \frac{1}{1 + x^2}$이면 $4\int_0^1 f = \pi$이고
   $$
   \bigl|4\operatorname{Simp}_{2N}(f) - \pi\bigr| \le \frac{1}{30N^4}
   $$
   이다. $\operatorname{Simp}_4(f) = \frac{8011}{10200}$이므로 $3.1394 < \pi < 3.1437$이다.
2. ($2$의 자연로그) $[1, 2]$에서 $f(x) = \frac{1}{x}$이면 모든 $N$에서
   $$
   \begin{gathered}
   \operatorname{Mid}_N(f) < \ln 2 < \operatorname{Trap}_N(f), \\
   0 < \operatorname{Simp}_{2N}(f) - \ln 2 \le \frac{1}{120N^4}
   \end{gathered}
   $$
   이다. $N = 2$이면 차례로 $\operatorname{Mid}_2(f) = \frac{24}{35}$, $\operatorname{Trap}_2(f) = \frac{17}{24}$, $\operatorname{Simp}_4(f) = \frac{1747}{2520}$이고, $\frac{1}{61440} \le \operatorname{Simp}_4(f) - \ln 2 \le \frac{1}{1920}$이다.
3. (제곱근 함수) $[0, 1]$에서 $f(x) = \sqrt{x}$이면 $\int_0^1 f = \frac{2}{3}$이고
   $$
   \begin{aligned}
   \frac{1}{6N\sqrt{N}} &\le \frac{2}{3} - \operatorname{Trap}_N(f) \\
   &\le \frac{11}{48N\sqrt{N}}
   \end{aligned}
   $$
   이다. 따라서 모든 $N$에서 $\bigl|\operatorname{Trap}_N(f) - \frac{2}{3}\bigr| \le \frac{C}{N^2}$인 실수 $C$는 없다.
4. (필요한 점의 수) $[0, 1]$에서 $f(x) = \exp(-x^2)$이면
   $$
   \begin{aligned}
   \Bigl|\operatorname{Trap}_N(f) - \int_0^1 f\Bigr| &\le \frac{1}{6N^2}, \\
   \Bigl|\operatorname{Simp}_{2N}(f) - \int_0^1 f\Bigr| &\le \frac{1}{144N^4}
   \end{aligned}
   $$
   이다. 오른쪽이 $10^{-6}$ 이하인 가장 작은 $N$은 첫째 식에서 $409$, 둘째 식에서 $10$이다. 그때 쓰는 $f$의 값은 각각 $410$개와 $21$개이다.
:::

:::english
Let $\operatorname{Trap}_N$, $\operatorname{Mid}_N$, $\operatorname{Simp}_{2N}$ be the values of the trapezoidal, midpoint and Simpson rules.

1. For $f(x) = \frac{1}{1 + x^2}$ on $[0, 1]$, $4\int_0^1 f = \pi$ and $|4\operatorname{Simp}_{2N}(f) - \pi| \le \frac{1}{30N^4}$. Since $\operatorname{Simp}_4(f) = \frac{8011}{10200}$, $3.1394 < \pi < 3.1437$.
2. For $f(x) = 1/x$ on $[1, 2]$ and all $N$, $\operatorname{Mid}_N(f) < \ln 2 < \operatorname{Trap}_N(f)$ and $0 < \operatorname{Simp}_{2N}(f) - \ln 2 \le \frac{1}{120N^4}$. For $N = 2$, $\operatorname{Mid}_2(f) = \frac{24}{35}$, $\operatorname{Trap}_2(f) = \frac{17}{24}$, $\operatorname{Simp}_4(f) = \frac{1747}{2520}$, and $\frac{1}{61440} \le \operatorname{Simp}_4(f) - \ln 2 \le \frac{1}{1920}$.
3. For $f(x) = \sqrt{x}$ on $[0, 1]$, $\int_0^1 f = \frac23$ and $\frac{1}{6N\sqrt N} \le \frac23 - \operatorname{Trap}_N(f) \le \frac{11}{48N\sqrt N}$. Hence there is no real $C$ with $|\operatorname{Trap}_N(f) - \frac23| \le C/N^2$ for all $N$.
4. For $f(x) = \exp(-x^2)$ on $[0, 1]$, $|\operatorname{Trap}_N(f) - \int_0^1 f| \le \frac{1}{6N^2}$ and $|\operatorname{Simp}_{2N}(f) - \int_0^1 f| \le \frac{1}{144N^4}$. The least $N$ making the right side at most $10^{-6}$ is $409$ in the first and $10$ in the second, using $410$ and $21$ values of $f$ respectively.
:::

## 직관

오차의 공식을 쓰려면 도함수의 상계가 필요합니다. (1)과 (4)는 도함수를 네 번 셈하고 구간에서 어림하는 연습입니다. (2)는 도함수의 부호까지 알면 참값을 양쪽에서 끼울 수 있다는 것을 보여 줍니다.

(3)은 오차의 공식을 쓸 수 없는 경우입니다. 제곱근 함수는 $0$에서 미분가능하지 않아 두 번째 도함수의 상계가 없습니다. 첫 칸의 오차가 정확히 $\frac{1}{6N\sqrt{N}}$이고, 나머지 칸의 오차는 모두 더해도 $\frac{1}{16N\sqrt{N}}$ 이하입니다. 오차의 절반 이상이 $0$을 품은 한 칸에서 나옵니다.

(4)에서 세는 것은 상계가 보장하는 점의 수입니다. 실제 오차가 상계보다 작을 수 있으므로 더 적은 점으로도 $10^{-6}$ 안에 들 수 있습니다.

## 증명

:::idea
(1), (2), (4)는 도함수를 셈해 사다리꼴 공식, 중점 공식, 심프슨 공식의 (2)에 넣습니다. (3)은 첫 칸을 직접 셈하고 나머지 칸에만 한 칸의 오차의 식을 씁니다.
:::

:::hint
(1)에서 $t = x^2$으로 두면 $0 \le t \le 1$에서 $|5t^2 - 10t + 1| \le (1 + t)^5$을 보이면 됩니다.
:::

:::hint
(3)에서 $j \ge 2$일 때 $\frac{1}{j\sqrt{j}}$을 $\frac{1}{\sqrt{j - 1}} - \frac{1}{\sqrt{j}}$의 두 배로 누르면 합이 망원 합이 됩니다.
:::

:::proof
사다리꼴 공식, 중점 공식, 심프슨 공식의 (2)를 아래에서 '합성 공식의 오차'라 부른다. 심프슨 공식에서 $r = (b - a)/(2N)$이다.

**1의 증명.** [[vortex-field-on-circles|원을 도는 회오리 벡터장]]의 (3)에 의해 $\int_{-1}^{1} f = \frac{\pi}{2}$이다. $f(-x) = f(x)$이므로 [[change-of-variables|치환적분]]에 의해 $\int_{-1}^{0} f = \int_0^1 f$이고, $\int_0^1 f = \frac{\pi}{4}$이다. 차례로 미분하면
$$
\begin{aligned}
f'(x) &= \frac{-2x}{(1 + x^2)^2}, \\
f''(x) &= \frac{6x^2 - 2}{(1 + x^2)^3}, \\
f^{(3)}(x) &= \frac{24(x - x^3)}{(1 + x^2)^4}, \\
f^{(4)}(x) &= \frac{24(5x^4 - 10x^2 + 1)}{(1 + x^2)^5}
\end{aligned}
$$
이다. $t = x^2 \in [0, 1]$로 두자. $5t^2 - 10t + 1 = 1 - 5t(2 - t) \le 1 \le (1 + t)^5$이다. 또 $(1 + t)^5 \ge 1 + 5t + 10t^2$이고
$$
\begin{aligned}
&(1 + 5t + 10t^2) + (5t^2 - 10t + 1) \\
&\quad = 15t^2 - 5t + 2 \\
&\quad = 15\Bigl(t - \frac{1}{6}\Bigr)^2 + \frac{19}{12} > 0
\end{aligned}
$$
이므로 $-(5t^2 - 10t + 1) \le (1 + t)^5$이다. 따라서 $[0, 1]$에서 $|f^{(4)}| \le 24$이고, $r = \frac{1}{2N}$으로 합성 공식의 오차 (ii)에 의해
$$
\begin{aligned}
&\bigl|4\operatorname{Simp}_{2N}(f) - \pi\bigr| \\
&\quad \le \frac{4 \cdot 24}{180 \cdot 16N^4} = \frac{1}{30N^4}
\end{aligned}
$$
이다. $N = 2$이면 $f$의 다섯 값은 $1$, $\frac{16}{17}$, $\frac{4}{5}$, $\frac{16}{25}$, $\frac{1}{2}$이고
$$
\begin{aligned}
&\operatorname{Simp}_4(f) \\
&\quad = \frac{1}{12}\Bigl(1 + \frac{64}{17} + \frac{8}{5} \\
&\qquad\quad + \frac{64}{25} + \frac{1}{2}\Bigr) \\
&\quad = \frac{8011}{10200}
\end{aligned}
$$
이다. $4\operatorname{Simp}_4(f) = \frac{8011}{2550}$은 $3.14156$보다 크고 $3.14157$보다 작으며 $\frac{1}{480} < 0.00209$이므로 끝의 두 부등식을 얻는다.

**2의 증명.** 자연로그의 (5)와 (1)에 의해 $\int_1^2 f = \ln 2$이다. $f''(x) = 2x^{-3} > 0$이고 $f^{(4)}(x) = 24x^{-5}$이므로 $[1, 2]$에서 $\frac{3}{4} \le f^{(4)}(x) \le 24$이다. 합성 공식의 오차 (i)에서 두 오차에 곱해진 $f''$의 값이 양수이므로 첫 줄의 부등식을 얻는다. 합성 공식의 오차 (ii)에 의해 $\operatorname{Simp}_{2N}(f) - \ln 2 = \frac{r^4}{180}f^{(4)}(\xi)$인 $\xi \in [1, 2]$가 있고 $r = \frac{1}{2N}$이다. $0 < f^{(4)}(\xi) \le 24$에서 둘째 줄을 얻고, $N = 2$이면 $\frac{r^4}{180} = \frac{1}{46080}$에 $\frac{3}{4}$과 $24$를 곱해 마지막 부등식을 얻는다. $N = 2$에서의 값은
$$
\begin{aligned}
\operatorname{Mid}_2(f) &= \frac{1}{2}\Bigl(\frac{4}{5} + \frac{4}{7}\Bigr) = \frac{24}{35}, \\
\operatorname{Trap}_2(f) &= \frac{1}{2}\Bigl(\frac{1}{2} + \frac{2}{3} + \frac{1}{4}\Bigr) = \frac{17}{24}
\end{aligned}
$$
이고, 같은 항목의 (3)에 의해 $\operatorname{Simp}_4(f) = \frac{1}{3}\bigl(2 \cdot \frac{24}{35} + \frac{17}{24}\bigr) = \frac{1747}{2520}$이다.

**3의 증명.** $h = \frac{1}{N}$이라 하고 $1 \le j \le N$에서 $j$번째 칸 $[(j - 1)h, jh]$에서의 적분에서 사다리꼴 공식의 값을 뺀 것을 $d_j$라 하자. $\frac{2}{3} - \operatorname{Trap}_N(f) = \sum_{j=1}^{N} d_j$이다. 여기서 $F(x) = \frac{2}{3}x\sqrt{x}$는 $[0, 1]$에서 연속이고, $x > 0$이면 $F(x) = \frac{2}{3}x^{3/2}$이므로 [[real-power|양수의 실수 거듭제곱]]의 (7)에 의해 $F'(x) = \sqrt{x}$이다. 따라서 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 $0 < c \le 1$이면 $\int_0^c f = \frac{2}{3}c\sqrt{c}$이다. $c = 1$에서 $\int_0^1 f = \frac{2}{3}$이고, $c = h$로 첫 칸에서
$$
d_1 = \frac{2}{3}h\sqrt{h} - \frac{h}{2}\sqrt{h} = \frac{1}{6}h\sqrt{h}
$$
이다. $1 \le j \le N - 1$이면 $[jh, (j + 1)h]$는 $0$을 품지 않으므로 $f$가 두 번 연속미분가능하고 $f''(x) = -\frac{1}{4x\sqrt{x}}$이다. 사다리꼴 공식, 중점 공식, 심프슨 공식의 (1)의 (ii)에 의해 이 칸의 점 $\xi$가 있어 $d_{j+1} = -\frac{h^3}{12}f''(\xi)$이고, 따라서
$$
0 \le d_{j+1} \le \frac{h^3}{48\,jh\sqrt{jh}} = \frac{h\sqrt{h}}{48} \cdot \frac{1}{j\sqrt{j}}
$$
이다. 왼쪽 부등식에서 $\sum_{j=1}^{N} d_j \ge d_1$이고, 이것이 첫 부등식이다. $j \ge 2$이면
$$
\begin{aligned}
&\frac{1}{\sqrt{j - 1}} - \frac{1}{\sqrt{j}} \\
&\quad = \frac{1}{\sqrt{j}\sqrt{j - 1}\bigl(\sqrt{j} + \sqrt{j - 1}\bigr)} \\
&\quad \ge \frac{1}{2j\sqrt{j}}
\end{aligned}
$$
이므로 [[telescoping-sum|망원 합]]에 의해 $\sum_{j=1}^{N-1} \frac{1}{j\sqrt{j}} \le 1 + 2 = 3$이다($N = 1$이면 빈 합이다). 따라서 $\sum_{j=1}^{N} d_j \le h\sqrt{h}\bigl(\frac{1}{6} + \frac{3}{48}\bigr) = \frac{11}{48}h\sqrt{h}$이다. 마지막으로 그런 $C$가 있으면 모든 $N$에서 $\frac{\sqrt{N}}{6} \le C$이어야 하는데, $N > 36C^2$이면 성립하지 않는다.

**4의 증명.** 차례로 미분하면 $f''(x) = (4x^2 - 2)\exp(-x^2)$이고
$$
\begin{aligned}
&f^{(4)}(x) \\
&\quad = 4(4x^4 - 12x^2 + 3)\exp(-x^2)
\end{aligned}
$$
이다. $[0, 1]$에서 $0 < \exp(-x^2) \le 1$이고 $|4x^2 - 2| \le 2$이다. $t = x^2$으로 두면 $4t^2 - 12t + 3 = 3 - 4t(3 - t)$이고 $0 \le t(3 - t) \le 2$이므로 그 절댓값은 $5$ 이하이다. 여기서 $t(3 - t) \le 2$는 $(1 - t)(2 - t) \ge 0$이다. 따라서 $|f''| \le 2$, $|f^{(4)}| \le 20$이고, 합성 공식의 오차에 의해 두 오차는 각각 $\frac{2}{12N^2}$, $\frac{20}{180(2N)^4}$ 이하이다. $408^2 = 166464 < \frac{10^6}{6} < 167281 = 409^2$이고 $144 \cdot 9^4 = 944784 < 10^6 < 1440000 = 144 \cdot 10^4$이므로 끝의 두 수를 얻는다. 쓰는 값의 개수는 등분점의 개수 $N + 1$과 $2N + 1$이다.
:::

## 예시와 반례

:::example[점 아홉 개로 어림한 원주율]
(1)에서 $N = 4$이면 $4\operatorname{Simp}_8(f)$는 $3.14159$보다 크고 $3.14160$보다 작습니다. 오차의 상계는 $\frac{1}{7680} < 0.00014$이므로 $3.1414 < \pi < 3.1418$입니다.
:::

:::example[한 번 더 섞어 오차가 커진 경우]
(1)의 함수에서 $N = 1$로 시작한 [[romberg-integration|롬베르크 적분법]]의 표를 만들면 $\operatorname{Rom}_{2,1} = \operatorname{Simp}_4(f) = \frac{8011}{10200}$이고 $\operatorname{Rom}_{2,2} = \frac{6677}{8500}$입니다. 네 배 하면 $3.14156\ldots$과 $3.14211\ldots$입니다. $\pi < 3.14174$(위의 예의 상계)는 두 수의 가운데보다 작으므로, 한 번 더 섞은 값이 $\pi$에서 더 멉니다. 롬베르크 적분법의 (1)은 섞을수록 $h_j$의 더 높은 거듭제곱으로 눌린다고 말할 뿐, 정해진 칸에서 오차가 줄어든다고 말하지 않습니다.
:::

:::counterexample[상계가 없는 도함수에 오차의 공식을 쓰기]
(3)의 함수에서 $[0, 1]$ 전체에 $\frac{(b - a)h^2}{12}K$를 쓰려면 $|f''| \le K$인 $K$가 있어야 합니다. $f''(x) = -\frac{1}{4x\sqrt{x}}$는 $0$ 가까이에서 유계가 아니므로 그런 $K$가 없습니다. $N = 100$에서 오차는 (3)에 의해 $\frac{1}{6000}$ 이상입니다.
:::

## 확인 질문

:::check[(3)의 함수에서 사다리꼴 공식의 값은 적분보다 작은가, 큰가?]
작습니다. (3)의 첫 부등식에서 $\frac{2}{3} - \operatorname{Trap}_N(f) > 0$입니다. 제곱근 함수의 그래프가 위로 볼록해 칸마다 현이 그래프 아래에 놓이는 것과 맞습니다.
:::

:::check[(2)에서 자연로그의 값을 모른 채로 오차를 1/100 안으로 줄였다고 말할 수 있는가?]
있습니다. $N = 2$이면 $\ln 2$는 $\frac{24}{35}$와 $\frac{17}{24}$ 사이에 있고 두 수의 차는 $\frac{19}{840}$입니다. 가운데 값 $\frac{1171}{1680}$을 쓰면 오차가 그 반인 $\frac{19}{1680}$보다 작다고 말할 수 있는데, 이것은 $\frac{1}{100}$보다 조금 큽니다. $N = 3$이면 $\operatorname{Trap}_3(f) = \frac{7}{10}$이고 $\operatorname{Mid}_3(f) = \frac{478}{693}$이어서 차가 $\frac{71}{6930}$이고, 그 반은 $\frac{1}{100}$보다 작습니다.
:::
