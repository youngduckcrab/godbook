---
title: 보간으로 함숫값 어림하기
title_en: Examples of Interpolation
aliases: [로그표의 보간, 사인표의 보간, 보간의 예, interpolation in tables, examples of polynomial interpolation]
kind: proposition
field: numerical-analysis
msc: ["65D05", "41A05"]
level: undergrad
summary: "보간 오차의 식을 구체적인 함수에 쓴다. 자연로그의 표를 직선으로 이을 때의 오차를 부호와 함께 어림하고, 사인의 표를 소수점 아래 여섯째 자리까지 믿으려면 간격을 얼마나 좁히면 되는지를 정하며, 역수 함수의 보간 오차를 정확한 식으로 구한다. 제곱근의 값을 이차 보간과 이중 마디 보간으로 어림하고 참값과 견준다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, derivative-rules, higher-derivative, factor-theorem, coefficients-of-polynomial-function, uniform-partition, mesh-of-a-partition, natural-logarithm, real-power, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, trigonometric-values-and-pi-estimates, polynomial-interpolation, divided-differences, interpolation-error-formula, hermite-interpolation]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Newton Interpolation 절의 Linear Interpolation, Quadratic Interpolation 소절, interpolation_A.tex:322–432, 연습문제 1814–1822, 2071–2075, 2120–2143"
    checked: original
    note: "두 점이나 세 점의 값으로 일차 보간과 이차 보간을 만들어 표에 없는 값을 어림하는 예가 있다. 그 가운데 하나는 코사인의 값을 일차 보간으로 어림하고 실제 오차를 잰다((2), (4)와 같은 생각). 연습문제 1814 줄과 2120 줄은 겹친 마디의 보간다항식을 구해 값을 어림하고 오차의 상계를 묻고, 2071 줄은 이중 마디 세 개의 보간으로 값을 어림한다((5)와 같은 생각). 2120 줄의 함수는 (2)의 사인과 같은 함수이다."
  - ref: vaes-numerical-analysis
    loc: "Interpolation error 절, notes/mainmatter/interpolation_approximation.typ:396–442"
    checked: original
    note: "(1)에서 쓰는 어림, 곧 이웃한 마디의 최대 간격으로 적은 오차의 상계가 이 절의 따름정리이다. 이어서 사인을 차수를 올려 가며 보간한 그림이 있다. (2)는 차수를 올리지 않고 구간을 나눈다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
마디의 열, 보간다항식 $P_X f$, 마디 다항식 $\mathsf{w}_X$는 [[polynomial-interpolation|다항식 보간과 라그랑주 꼴]], 꺾은선 보간은 [[interpolation-error-formula|보간 오차의 식과 꺾은선 보간]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]], $\sin$은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다.

1. (자연로그의 일차 보간) $c > 0$, $h > 0$이고 $g$가 마디 $c$, $c + h$에서의 $\ln$의 보간다항식이면, $c \le x \le c + h$인 모든 $x$에서
   $$
   0 \le \ln x - g(x) \le \frac{h^2}{8c^2}
   $$
   이다.
2. (사인의 꺾은선 보간) $N$이 자연수이고 $g$가 $[0, \pi/2]$의 [[uniform-partition|N등분 균등 분할]]에 관한 $\sin$의 꺾은선 보간이면, $0 \le x \le \pi/2$인 모든 $x$에서
   $$
   0 \le \sin x - g(x) \le \frac{\pi^2}{32N^2}
   $$
   이다. $N = 600$이면 오차는 $10^{-6}$보다 작다.
3. (역수 함수의 보간) $n \ge 0$이고 $X = (x_0, \dots, x_n)$이 $0$이 아닌 수로 된 마디의 열이며 $f(x) = 1/x$이면($x \ne 0$), $0$이 아닌 모든 $x$에서
   $$
   \begin{aligned}
   P_X f(x) &= \frac{1}{x}\Bigl(1 - \frac{\mathsf{w}_X(x)}{\mathsf{w}_X(0)}\Bigr), \\
   \frac{1}{x} - P_X f(x) &= \frac{\mathsf{w}_X(x)}{x\,\mathsf{w}_X(0)}
   \end{aligned}
   $$
   이다.
4. (제곱근의 이차 보간) 마디 $16$, $25$, $36$에서의 $\sqrt{x}$의 보간다항식의 $30$에서의 값은 $\dfrac{181}{33}$이고
   $$
   0.003 < \frac{181}{33} - \sqrt{30} < 0.026
   $$
   이다.
5. (제곱근의 이중 마디 보간) $p(1) = 1$, $p'(1) = \frac{1}{2}$, $p(4) = 2$, $p'(4) = \frac{1}{4}$인 $p \in \mathcal{P}_3$은
   $$
   p = \frac{t^3 - 12t^2 + 75t + 44\,t^0}{108}
   $$
   이고
   $$
   0.001 < p(2) - \sqrt{2} < 0.16
   $$
   이다. $p(2) = \dfrac{77}{54}$이다.
:::

:::english
1. If $c, h > 0$ and $g$ is the linear interpolant of $\ln$ at $c$ and $c + h$, then $0 \le \ln x - g(x) \le h^2/(8c^2)$ for $c \le x \le c + h$.
2. If $g$ is the piecewise linear interpolant of $\sin$ for the partition of $[0, \pi/2]$ into $N$ equal parts, then $0 \le \sin x - g(x) \le \pi^2/(32N^2)$ on $[0, \pi/2]$. For $N = 600$ the error is less than $10^{-6}$.
3. For $f(x) = 1/x$ and distinct nonzero nodes $X = (x_0, \dots, x_n)$, $\frac{1}{x} - P_X f(x) = \frac{\mathsf{w}_X(x)}{x\,\mathsf{w}_X(0)}$ for all $x \ne 0$.
4. The quadratic interpolant of $\sqrt{x}$ at $16, 25, 36$ has the value $181/33$ at $30$, and $0.003 < 181/33 - \sqrt{30} < 0.026$.
5. The $p \in \mathcal{P}_3$ with $p(1) = 1$, $p'(1) = \frac{1}{2}$, $p(4) = 2$, $p'(4) = \frac{1}{4}$ is $p = (t^3 - 12t^2 + 75t + 44)/108$, and $0.001 < p(2) - \sqrt{2} < 0.16$ with $p(2) = 77/54$.
:::

## 직관

계산기가 없던 때에는 로그와 사인의 값을 표에서 찾고, 표에 없는 값은 이웃한 두 값을 직선으로 이어 어림했습니다. 그 어림을 어디까지 믿어도 되는지는 이계도함수의 크기와 표의 간격이 정합니다. $\ln$은 $x$가 커질수록 덜 휘므로 같은 간격에서도 뒤로 갈수록 (1)의 상계가 작습니다.

이계도함수의 부호를 알면 오차의 부호도 압니다. $\ln$과 $[0, \pi/2]$ 위의 $\sin$은 이계도함수가 $0$ 이하이므로 두 마디 사이에서 직선으로 이은 값은 참값보다 크지 않습니다.

(3)에서는 오차가 부등식이 아니라 등식으로 나옵니다. $1/x$의 보간다항식을 $x$로 곱하면 마디마다 $1$이 되는 다항함수가 되는데, 그런 함수는 마디 다항식으로 바로 적을 수 있기 때문입니다.

## 증명

:::idea
(1), (2), (4), (5)는 보간 오차의 식에 도함수를 넣고, 도함수와 마디 다항식의 부호와 크기를 셈한 것입니다. (3)은 보간의 유일성을 씁니다.
:::

:::hint
(1)에서 $x$가 두 마디 사이에 있으면 $(x - c)(x - c - h)$는 $0$ 이하입니다.
:::

:::hint
(3)에서는 $1 - \mathsf{w}_X/\mathsf{w}_X(0)$이 $0$에서 $0$이라는 것을 쓰세요.
:::

:::proof
**1의 증명.** 자연로그의 (2)와 미분의 법칙에 의해 $\ln'(x) = x^{-1}$, $\ln''(x) = -x^{-2}$이다. $x$가 마디이면 가운데의 값이 $0$이다. $c < x < c + h$이면 보간 오차의 식과 꺾은선 보간의 (2)에 의해 $c < \xi < c + h$인 $\xi$가 있어
$$
\begin{aligned}
&\ln x - g(x) \\
&\quad = -\frac{1}{2\xi^2}\,(x - c)(x - c - h)
\end{aligned}
$$
이다. $(x - c)(x - c - h) < 0$이므로 이 값은 양수이다. 구간 $[c, c + h]$에서 $|\ln''| \le c^{-2}$이므로 같은 항목의 (5)를 $n = 1$, $K = c^{-2}$로 쓰면 상계가 나온다.

**2의 증명.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\sin'' = -\sin$이고, 원주율의 (3)에 의해 $[0, \pi/2]$에서 $\sin \ge 0$이다. 모든 점에서 $|\sin''| \le 1$이고 균등 분할의 메시는 $\frac{\pi}{2N}$이므로 보간 오차의 식과 꺾은선 보간의 (7)에 의해 오차의 절댓값은 $\frac{1}{8} \cdot \frac{\pi^2}{4N^2}$ 이하이다. 작은 구간 $[u, v]$의 안쪽 점 $x$에서 오차는 같은 항목의 (2)에 의해 $-\frac{\sin \xi}{2}(x - u)(x - v)$ 꼴이고 $\sin\xi \ge 0$이므로 $0$ 이상이다. $\pi < 16/5$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)) $N = 600$이면
$$
\begin{aligned}
\frac{\pi^2}{32N^2} &< \frac{256}{25 \cdot 32 \cdot 360000} \\
&= \frac{1}{1125000} < 10^{-6}
\end{aligned}
$$
이다.

**3의 증명.** 마디가 모두 $0$이 아니므로 $\mathsf{w}_X(0) \ne 0$이다. $u = t^0 - \mathsf{w}_X(0)^{-1}\,\mathsf{w}_X$는 $\mathcal{P}_{n+1}$의 원소이고 $u(0) = 0$이므로 [[factor-theorem|인수 정리]]에 의해 $u = t\,q$인 $q \in \mathcal{P}_n$이 있다. 마디 $x_j$에서 $u(x_j) = 1$이므로 $q(x_j) = 1/x_j$이다. 보간의 유일에 의해 $q = P_X f$이다. $x \ne 0$이면 $q(x) = u(x)/x$이고, 이것이 첫째 식이다. 둘째 식은 $1/x$에서 뺀 것이다.

**4의 증명.** 나눈 차는 $\frac{5 - 4}{25 - 16} = \frac{1}{9}$, $\frac{6 - 5}{36 - 25} = \frac{1}{11}$이고, 2차 나눈 차는 $\bigl(\frac{1}{11} - \frac{1}{9}\bigr)/20 = -\frac{1}{990}$이다. 뉴턴 꼴([[divided-differences|나눈 차와 뉴턴 꼴]]의 (4))에 의해 $30$에서의 값은
$$
4 + \frac{14}{9} - \frac{14 \cdot 5}{990} = \frac{181}{33}
$$
이다. $x > 0$에서 $f(x) = \sqrt{x} = x^{1/2}$이므로([[real-power|실수 지수의 거듭제곱]]의 (3)) 그 (7)에 의해 $f'''(x) = \frac{3}{8}\bigl(x^2\sqrt{x}\bigr)^{-1}$이다. 이 값은 $[16, 36]$에서 $\frac{3}{8 \cdot 6^5}$ 이상이고 $\frac{3}{8 \cdot 4^5}$ 이하이다. $\mathsf{w}_X(30) = 14 \cdot 5 \cdot (-6) = -420$이므로 보간 오차의 식에 의해 $\frac{181}{33} - \sqrt{30} = \frac{420}{6}f'''(\xi) = 70f'''(\xi)$인 $\xi$가 $16$과 $36$ 사이에 있고
$$
\begin{gathered}
70 \cdot \frac{3}{8 \cdot 6^5} = \frac{35}{10368} > 0.003, \\
70 \cdot \frac{3}{8 \cdot 4^5} = \frac{105}{4096} < 0.026
\end{gathered}
$$
이다.

**5의 증명.** $p = (t^3 - 12t^2 + 75t + 44\,t^0)/108$이면 $p(1) = 108/108$, $p(4) = (64 - 192 + 300 + 44)/108 = 216/108$이다. $p'(x) = (3x^2 - 24x + 75)/108$이므로 $p'(1) = 54/108$, $p'(4) = 27/108$이다. [[hermite-interpolation|에르미트 보간]]의 (3)의 (i)에 의해 이런 $p$는 하나뿐이다. $f(x) = \sqrt{x}$에서 $f(1) = 1$, $f'(1) = \frac{1}{2}$, $f(4) = 2$, $f'(4) = \frac{1}{4}$이고 $f^{(4)}(x) = -\frac{15}{16}\bigl(x^3\sqrt{x}\bigr)^{-1}$이다. 이 값의 절댓값은 $[1, 4]$에서 $\frac{15}{16 \cdot 128}$ 이상이고 $\frac{15}{16}$ 이하이다. $(2 - 1)^2(2 - 4)^2 = 4$이므로 에르미트 보간의 (3)의 (ii)에 의해 $p(2) - \sqrt{2} = \frac{4}{24}|f^{(4)}(\xi)|$인 $\xi$가 $1$과 $4$ 사이에 있고, 이 값은 $\frac{5}{4096}$ 이상이고 $\frac{5}{32}$ 이하이다. $\frac{5}{4096} > 0.001$이고 $\frac{5}{32} < 0.16$이다. $p(2) = (8 - 48 + 150 + 44)/108 = 154/108 = 77/54$이다.
:::

## 예시와 반례

:::example[로그표에서 ln 10.5 찾기]
표에 $\ln 10$과 $\ln 11$이 있으면 $\ln 10.5$를 두 값의 평균으로 어림합니다. (1)에 의해 평균은 참값보다 크지 않고 차는 $\frac{1}{800} = 0.00125$ 이하입니다. 실제의 차는 $\ln 10.5 - \frac{1}{2}\ln 110 = \frac{1}{2}\ln\frac{110.25}{110}$이고 약 $0.001135$입니다.
:::

:::example[마디 두 개로 본 1/x]
마디가 $1$, $2$이면 $\mathsf{w}_X(x) = (x - 1)(x - 2)$이고 $\mathsf{w}_X(0) = 2$입니다. (3)의 식은 $P_X f(x) = \frac{3 - x}{2}$이고, 오차는 $\frac{(x - 1)(x - 2)}{2x}$입니다. $x = \frac{3}{2}$이면 $\frac{2}{3} - \frac{3}{4} = -\frac{1}{12}$입니다.
:::

:::example[어림의 상계와 실제 오차]
(4)에서 $\sqrt{30}$은 약 $5.477226$이고 $\frac{181}{33}$은 약 $5.484848$이므로 실제 오차는 약 $0.0076$입니다. (5)에서 $\frac{77}{54} - \sqrt{2}$는 약 $0.0117$입니다. 오차의 식이 주는 것은 $\xi$의 자리를 모를 때의 범위이고, 실제 오차는 그 안의 한 값입니다.
:::

:::counterexample[마디의 바깥에서 쓴 이차 보간]
(4)의 보간다항식을 $x = 0$에서 쓰면 값이 $\frac{20}{11}$입니다. $\sqrt{0} = 0$이므로 오차가 $1.8$보다 큽니다. $\sqrt{x}$는 $0$에서 미분가능하지 않아 $0$을 품는 구간에서는 보간 오차의 식을 쓸 수 없습니다.
:::

## 확인 질문

:::check[(1)의 상계를 1/10 로 줄이려면 표의 간격을 얼마로 하면 되는가?]
상계가 $h^2$에 비례하므로 간격을 $1/\sqrt{10}$배, 약 $0.32$배로 하면 됩니다. 간격을 $1/10$로 줄이면 상계는 $1/100$이 됩니다.
:::

:::check[(3)에서 마디와 x 가 모두 2 이상 3 이하이면 마디를 늘릴 때 오차가 0 으로 가는가?]
$0$으로 갑니다. $|x - x_j| \le 1$이고 $x_j \ge 2$이므로 $\mathsf{w}_X(x)/\mathsf{w}_X(0)$은 절댓값이 $\frac{1}{2}$ 이하인 수 $n + 1$개를 곱한 것이고, $\frac{1}{x} \le \frac{1}{2}$입니다. 오차의 절댓값은 $2^{-(n+2)}$ 이하입니다. 마디를 이 구간 안의 어디에 두어도 그렇습니다.
:::
