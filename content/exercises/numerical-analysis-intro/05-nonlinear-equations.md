---
written_by: Claude
status: reviewed
sources:
  - ref: dionne-numerical-analysis
    loc: "Exercises, solve_equ_A.tex:1571 — 문제 '나눗셈 없이 역수 셈하기'와 같은 반복(반복식 $2x_n - Cx_n^2$이 어떤 함수의 뉴턴 방법인지를 묻는다)"
  - ref: dionne-numerical-analysis
    loc: "Exercises, solve_equ_A.tex:1942 — 문제 '같은 이차방정식의 여러 고정점 꼴'과 같은 종류(이차방정식을 $x = 12 - 20/x$ 꼴로 고쳐 고정점 반복의 수렴과 차수를 묻는다)"
  - ref: dionne-numerical-analysis
    loc: "Exercises, solve_equ_A.tex:2336 — 문제 '같은 이차방정식의 여러 고정점 꼴'의 2와 같은 발상($x_n + \\lambda f(x_n)$이 근으로 수렴하게 하는 $\\lambda$를 찾기)"
added: 2026-12-23
---

:::exercise[$t^5 + 2t - 1$의 이분법]
$f : [0, 1] \to \mathbb{R}$, $f(t) = t^5 + 2t - 1$이라 하자. [[bisection-and-order-of-convergence|이분법과 수렴의 차수]]의 이분법을 $[0, 1]$에서 $f$에 쓴 것의 $n$번째 가운데 점을 $c_n$이라 한다.

1. $f$의 근이 하나뿐임을 보이고, $c_1, c_2, c_3, c_4, c_5$를 구하여라. 그 근을 $p$라 한다.
2. 이분법과 수렴의 차수의 (2)의 부등식만으로 $|c_n - p| \le \dfrac{1}{1000}$임을 알 수 있는 가장 작은 $n$을 구하여라.
3. $0 < \dfrac{1}{2} - p < \dfrac{1}{64}$임을 보이고, 이것을 써서 $n \in \{2, 3, 4, 5\}$이면 $|c_1 - p| < |c_n - p|$임을 보여라.
:::

:::solution
**1.** $f$는 [[derivative-of-power|거듭제곱 함수의 미분]]에 의해 미분가능하고 $f'(t) = 5t^4 + 2 \ge 2$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $f$는 순증가이므로 근은 많아야 하나이다. $f(0) = -1$, $f(1) = 2$이므로 이분법과 수렴의 차수의 (2)에 의해 근이 있다.

$f(c)$의 부호만 보면 된다. 처음 구간은 $[0, 1]$이고 $c_1 = \dfrac{1}{2}$이다.
$$
\begin{aligned}
f\left(\tfrac{1}{2}\right) &= \tfrac{1}{32} > 0, \\
f\left(\tfrac{1}{4}\right) &= \tfrac{1}{1024} - \tfrac{1}{2} < 0, \\
f\left(\tfrac{3}{8}\right) &= \tfrac{243}{32768} - \tfrac{1}{4} < 0, \\
f\left(\tfrac{7}{16}\right) &= \tfrac{16807}{1048576} - \tfrac{1}{8} < 0
\end{aligned}
$$
첫 줄에서 오른쪽 끝이 $\dfrac{1}{2}$로 바뀌고, 그 뒤로는 왼쪽 끝에서의 값과 가운데 점에서의 값이 모두 음수이므로 왼쪽 끝이 차례로 $\dfrac{1}{4}$, $\dfrac{3}{8}$, $\dfrac{7}{16}$으로 바뀐다. 따라서 $c_1, \dots, c_5$는 차례로 $\dfrac{1}{2}, \dfrac{1}{4}, \dfrac{3}{8}, \dfrac{7}{16}, \dfrac{15}{32}$이다.

**2.** (2)는 $|c_n - p| \le \dfrac{1}{2^n}$을 준다. $\dfrac{1}{2^n} \le \dfrac{1}{1000}$인 것은 정확히 $1000 \le 2^n$일 때이다. $2^9 = 512$이고 $2^{10} = 1024$이므로 $n = 10$이다.

**3.** $f(p) = 0 < \dfrac{1}{32} = f\left(\dfrac{1}{2}\right)$이고 $f$가 순증가이므로 $p < \dfrac{1}{2}$이다. $f(0) \ne 0$이므로 $0 < p$이다. [[mean-value-theorem|평균값 정리]]에 의해
$$
\frac{1}{32} = f'(\xi)\left(\frac{1}{2} - p\right)
$$
인 $\xi$가 $p$와 $\dfrac{1}{2}$ 사이에 있고 $\xi > 0$이므로 $f'(\xi) > 2$이다. 그러므로 $\dfrac{1}{2} - p < \dfrac{1}{64}$이다.

$n \in \{2, 3, 4, 5\}$이면 $c_n \le \dfrac{15}{32} = \dfrac{30}{64}$이고 $p > \dfrac{31}{64}$이므로
$$
\begin{aligned}
|c_n - p| &= p - c_n > \frac{1}{64} \\
&> |c_1 - p|
\end{aligned}
$$
이다. 부등식 $|c_n - p| \le \dfrac{1}{2^n}$의 오른쪽은 걸음마다 줄지만, 이 예에서 오차는 첫 가운데 점에서보다 네 번 잇달아 크다.
:::

:::exercise[같은 이차방정식의 여러 고정점 꼴]
$p = \dfrac{1 + \sqrt{13}}{2}$는 $t^2 - t - 3 = 0$의 양수인 근이다. "국소 (n)"은 [[local-convergence-of-fixed-point-iteration|고정점 반복의 국소 수렴]]의 번호이다.

1. $g_1(t) = 1 + \dfrac{3}{t}$($t > 0$)과 $g_2(t) = t^2 - 3$($t \in \mathbb{R}$)은 모두 $p$를 고정점으로 가짐을 보여라. 두 함수에 국소 (2)와 국소 (4) 가운데 어느 것을 쓸 수 있는지 정하고, 그 결론을 적어라.
2. 실수 $\omega$에 대하여 $h_\omega(t) = t - \omega(t^2 - t - 3)$이라 하자. $|h_\omega'(p)| < 1$인 $\omega$를 모두 구하여라. 또 $\omega = \dfrac{1}{4}$이면 $|h_\omega'(p)| < \dfrac{1}{10}$임을 보여라.
3. $\omega = \dfrac{1}{\sqrt{13}}$이라 하자. $|x_1 - p| < \sqrt{13}$이면 $x_1$에서 시작하는 $h_\omega$의 반복열이 $p$로 적어도 이차로 수렴함을 보여라.
:::

:::solution
$p^2 = p + 3$이고 $2p - 1 = \sqrt{13}$이다. $3 < \sqrt{13}$이므로 $2 < p$이다.

**1.** $p^2 = p + 3$을 $p$로 나누면 $g_1(p) = p$이고, $3$을 옮기면 $g_2(p) = p$이다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5)에 의해
$$
|g_1'(p)| = \frac{3}{p^2} = \frac{3}{p + 3} < \frac{3}{5}
$$
이다. 그러므로 국소 (2)의 (i), (ii)를 $k = \dfrac{3}{5}$으로 쓸 수 있다. 양수 $\delta$가 있어 $|x_1 - p| \le \delta$이면 $g_1$의 반복열이 정의되고 모든 $n$에서 $|x_n - p| \le \left(\dfrac{3}{5}\right)^{n-1}|x_1 - p|$이다.

한편 $g_2'(p) = 2p > 4$이므로 국소 (4)를 쓴다. $p$로 수렴하는 $g_2$의 반복열은 어느 번호부터 모든 항이 $p$이다.

**2.** $h_\omega'(p) = 1 - \omega(2p - 1) = 1 - \omega\sqrt{13}$이다. 절댓값이 $1$보다 작은 것은 정확히 $0 < \omega\sqrt{13} < 2$일 때, 곧 $0 < \omega < \dfrac{2}{\sqrt{13}}$일 때이다. $h_{-1} = g_2$이므로 $g_2$는 이 범위 밖의 것이다.

$\left(\dfrac{18}{5}\right)^2 = \dfrac{324}{25} < 13 < 16$이므로 $\dfrac{18}{5} < \sqrt{13} < 4$이고
$$
0 < 1 - \frac{\sqrt{13}}{4} < 1 - \frac{9}{10} = \frac{1}{10}
$$
이다.

**3.** $t^2 - t - 3$의 다른 근은 $1 - p$이고 $p - (1 - p) = \sqrt{13}$이므로 $t^2 - t - 3 = (t - p)(t - p + \sqrt{13})$이다. 따라서
$$
\begin{aligned}
&h_\omega(t) - p \\
&\quad = (t - p)\left(1 - \frac{t - p + \sqrt{13}}{\sqrt{13}}\right) \\
&\quad = -\frac{(t - p)^2}{\sqrt{13}}
\end{aligned}
$$
이다. $h_\omega$는 $\mathbb{R}$에서 정의되므로 반복열이 정의되고 $|x_{n+1} - p| = \dfrac{1}{\sqrt{13}}|x_n - p|^2$이다. [[bisection-and-order-of-convergence|이분법과 수렴의 차수]]의 (4)를 $C = \dfrac{1}{\sqrt{13}}$, $n_0 = 1$로 쓰면 $q = \dfrac{|x_1 - p|}{\sqrt{13}} < 1$이므로 결론이 나온다.

이 $\omega$를 정하려면 $p$를 미리 알아야 한다. 뉴턴 방법은 $\omega$ 대신 걸음마다 새로 셈하는 $\dfrac{1}{2x_n - 1}$을 쓴다.
:::

:::exercise[나눗셈 없이 역수 셈하기]
$a > 0$이고 $f$가 양수 전체의 집합 위의 함수 $f(t) = \dfrac{1}{t} - a$라 하자. 뉴턴 반복 함수 $\nu_f$와 뉴턴 반복열은 [[newton-method|뉴턴 방법]]의 것이다.

1. $\nu_f(t) = t(2 - at)$이고 $1 - a\nu_f(t) = (1 - at)^2$임을 보여라.
2. $x_1 > 0$에서 시작하는 뉴턴 반복열이 정의되는 것은 정확히 $x_1 < \dfrac{2}{a}$일 때임을 보여라. 이때 $(x_n)$이 $\dfrac{1}{a}$로 적어도 이차로 수렴함을 보여라.
3. $a = 7$, $x_1 = \dfrac{1}{10}$일 때 $x_4$를 십진 소수로 정확히 구하고, $0 < \dfrac{1}{7} - x_4 < 10^{-5}$임을 보여라.
:::

:::solution
**1.** [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5)에 의해 $f'(t) = -\dfrac{1}{t^2}$이고 이 값은 $0$이 아니다. 따라서
$$
\begin{aligned}
\nu_f(t) &= t + t^2\left(\frac{1}{t} - a\right) \\
&= t(2 - at)
\end{aligned}
$$
이고 $1 - a\nu_f(t) = 1 - 2at + a^2t^2 = (1 - at)^2$이다.

**2.** $\nu_f$의 정의역은 양수 전체의 집합이다. $x_1 \ge \dfrac{2}{a}$이면 $\nu_f(x_1) = x_1(2 - ax_1) \le 0$이므로 둘째 항이 정의역에 들지 않아 반복열이 정의되지 않는다.

$0 < x_1 < \dfrac{2}{a}$라 하자. $A = \left\{t : 0 < t < \dfrac{2}{a}\right\}$의 원소 $t$에서는 $|1 - at| < 1$이므로 1에 의해 $0 \le 1 - a\nu_f(t) < 1$이고, 따라서 $\nu_f(t) \in A$이다. [[local-convergence-of-fixed-point-iteration|고정점 반복의 국소 수렴]]의 (1)의 (ii)에 의해 반복열이 정의되고 모든 항이 $A$에 든다. 1의 둘째 등식을 $a$로 나누면
$$
\left|x_{n+1} - \frac{1}{a}\right| = a\left|x_n - \frac{1}{a}\right|^2
$$
이므로, [[bisection-and-order-of-convergence|이분법과 수렴의 차수]]의 (4)를 $C = a$, $n_0 = 1$로 쓴다. $q = |ax_1 - 1| < 1$이므로 $(x_n)$은 $\dfrac{1}{a}$로 적어도 이차로 수렴한다.

**3.** $1 - 7x_1 = \dfrac{3}{10}$이므로 1을 세 번 쓰면
$$
\begin{aligned}
1 - 7x_4 &= \left(\frac{3}{10}\right)^{8} = \frac{6561}{10^8}, \\
x_4 &= \frac{99993439}{7 \cdot 10^8} \\
&= \frac{14284777}{10^8} = 0.14284777
\end{aligned}
$$
이다. 또 $\dfrac{1}{7} - x_4 = \dfrac{6561}{7 \cdot 10^8}$은 양수이고, $6561 < 7 \cdot 10^3$이므로 $10^{-5}$보다 작다. $x_1$과 $a$의 십진 소수가 유한하면 곱셈과 뺄셈만 하는 이 반복의 모든 항도 그렇다.
:::

:::exercise[$t^2$의 할선 반복열과 피보나치 수]
$f : \mathbb{R} \to \mathbb{R}$, $f(t) = t^2$이라 하자. 할선 반복열은 [[secant-method|할선법]]의 것이고 $F_n$은 [[fibonacci-numbers|피보나치 수]]이다.

1. $1$, $\dfrac{1}{2}$에서 시작하는 $f$의 할선 반복열 $(x_n)$이 정의되고 모든 자연수 $n$에서 $x_n = \dfrac{1}{F_{n+1}}$임을 보여라.
2. $(x_n)$이 $0$으로 적어도 일차로 수렴함을 보여라.
3. $(x_n)$이 $0$으로 적어도 이차로 수렴하지는 않음을 보여라. 할선법의 (3)의 어림 $C|x_n - p| \le q^{F_n}$이 여기에 나오지 않는 까닭은 무엇인가?
:::

:::solution
**1.** $y_n = \dfrac{1}{F_{n+1}}$로 두고 $(y_n)$이 정의의 조건을 만족하는지 본다. $F_2 = 1$, $F_3 = 2$이므로 $y_1 = 1$, $y_2 = \dfrac{1}{2}$이다. 피보나치 수의 (2)에 의해 $n \ge 1$이면 $1 \le F_{n+1} < F_{n+2}$이므로 $0 < y_{n+1} < y_n$이다. 따라서 $f(y_{n+1}) \ne 0$이고 $f(y_n) \ne f(y_{n+1})$이며, 이때 할선법의 식의 값은
$$
\begin{aligned}
&y_{n+1} - \frac{y_{n+1}^2(y_{n+1} - y_n)}{y_{n+1}^2 - y_n^2} \\
&\quad = y_{n+1} - \frac{y_{n+1}^2}{y_{n+1} + y_n} \\
&\quad = \frac{y_{n+1}y_n}{y_{n+1} + y_n}
\end{aligned}
$$
이다. 이 수의 역수는 $\dfrac{1}{y_n} + \dfrac{1}{y_{n+1}} = F_{n+1} + F_{n+2} = F_{n+3}$이므로 이 수는 $y_{n+2}$이다. 할선법의 (1)에 의해 할선 반복열은 많아야 하나이므로 $(x_n) = (y_n)$이다.

**2.** 모든 자연수 $n$에서 $F_{n-1} \le F_n$이므로 $F_{n+1} = F_n + F_{n-1} \le 2F_n$이다. 따라서 $F_{n+2} = F_{n+1} + F_n \ge \dfrac{3}{2}F_{n+1}$이고
$$
\frac{x_{n+1}}{x_n} = \frac{F_{n+1}}{F_{n+2}} \le \frac{2}{3}
$$
이다. 이것이 정의의 부등식이다.

**3.** 실수 $C \ge 0$와 자연수 $n_0$이 있어 $n \ge n_0$에서 $x_{n+1} \le Cx_n^2$이라 하자. 2의 첫 부등식을 $n + 1$에 쓰면 $F_{n+2} \le 2F_{n+1}$, 곧 $x_{n+1} \ge \dfrac{1}{2}x_n$이므로 $n \ge n_0$인 모든 $n$에서 $\dfrac{1}{2} \le Cx_n$이다. $(x_n)$은 $0$으로 수렴하므로 이것은 성립할 수 없다.

할선법의 (2)와 (3)은 $f'(p) \ne 0$을 가정한다. $p = 0$은 $f$의 근이지만 $f'(0) = 0$이다. 이 예의 피보나치 수는 $x_n$의 역수이고, (3)의 피보나치 수는 지수이다.
:::

:::exercise[근에서 두 번 미분가능하지 않은 함수]
$f : \mathbb{R} \to \mathbb{R}$, $f(t) = t + t\sqrt{|t|}$라 하자.

1. $f$가 미분가능하고 $f'(t) = 1 + \dfrac{3}{2}\sqrt{|t|}$임을 보여라.
2. 모든 $x_1 > 0$에서 시작하는 $f$의 뉴턴 반복열 $(x_n)$이 정의되고 $0$으로 적어도 $\dfrac{3}{2}$차로 수렴함을 보여라.
3. 2의 $(x_n)$이 $0$으로 적어도 이차로 수렴하지는 않음을 보여라. [[newton-method|뉴턴 방법]]의 (2)의 가정 가운데 $f$가 만족하지 않는 것은 무엇인가?
:::

:::solution
**1.** $t > 0$이면 [[real-power|양수의 실수 거듭제곱]]의 (3), (4)에 의해 $f(t) = t + t^{3/2}$이고, 같은 항목의 (7)의 (ii)에 의해 $f'(t) = 1 + \dfrac{3}{2}t^{1/2}$이다. $f(-t) = -f(t)$이므로 $t < 0$이면 $f(t) = -f(-t)$이고, [[chain-rule|연쇄 법칙]]에 의해 $f'(t) = f'(-t) = 1 + \dfrac{3}{2}\sqrt{-t}$이다. $t \ne 0$에서 $\dfrac{f(t) - f(0)}{t} = 1 + \sqrt{|t|}$이고, 양수 $\varepsilon$에 대하여 $|t| < \varepsilon^2$이면 $\sqrt{|t|} < \varepsilon$이므로 $f'(0) = 1$이다.

**2.** 1에 의해 모든 $t$에서 $f'(t) \ge 1$이므로 $\nu_f$는 $\mathbb{R}$ 전체에서 정의되고 반복열도 정의된다. $t > 0$이면
$$
\begin{aligned}
\nu_f(t) &= \frac{t + \frac{3}{2}t\sqrt{t} - t - t\sqrt{t}}{1 + \frac{3}{2}\sqrt{t}} \\
&= \frac{t\sqrt{t}}{2 + 3\sqrt{t}}
\end{aligned}
$$
이다. 따라서 $0 < \nu_f(t) < \dfrac{t}{3}$이고 $\nu_f(t) \le \dfrac{1}{2}t\sqrt{t}$이다. 앞의 것에서 모든 $x_n$이 양수이고 $(x_n)$은 $0$으로 수렴한다. $x_n\sqrt{x_n} = x_n^{3/2}$이므로 뒤의 것은 $C = \dfrac{1}{2}$인 $x_{n+1} \le Cx_n^{3/2}$이다.

**3.** 2의 식에서
$$
\frac{x_{n+1}}{x_n^2} = \frac{1}{\sqrt{x_n}\,(2 + 3\sqrt{x_n})}
$$
이다. $(x_n)$이 $0$으로 수렴하므로 [[limit-of-absolute-value-and-square-root|절댓값과 제곱근의 극한]]에 의해 분모는 양수이면서 $0$으로 수렴한다. 그러므로 왼쪽의 수열은 위로 유계가 아니고, $x_{n+1} \le Cx_n^2$이 어느 번호부터 늘 성립하는 $C$는 없다.

$f'$은 연속이고 $f'(0) = 1 \ne 0$이다. 그러나 $t > 0$에서 $\dfrac{f'(t) - f'(0)}{t} = \dfrac{3}{2\sqrt{t}}$은 $0$ 가까이에서 유계가 아니므로 $f'$은 $0$에서 미분가능하지 않다. $f$는 $2$번 미분가능하지 않다.
:::

:::exercise[근 하나와 두 수 사이의 순환을 함께 갖는 함수]
$f : \mathbb{R} \to \mathbb{R}$, $f(t) = t^3 - 5t$라 하자. 뉴턴 반복 함수 $\nu_f$는 [[newton-method|뉴턴 방법]]의 것이다.

1. $\nu_f(t) = \dfrac{2t^3}{3t^2 - 5}$임을 보이고, $\nu_f(1)$, $\nu_f(-1)$을 구하여라.
2. $|x_1| < 1$이면 $x_1$에서 시작하는 뉴턴 반복열이 정의되고 $0$으로 적어도 $3$차로 수렴함을 보여라.
3. $(x_n)$이 $f$의 뉴턴 반복열이고, $n$번째 항이 $x_{2n-1}$인 수열이 $1$로 수렴한다고 하자. 자연수 $N$이 있어 $n \ge N$인 모든 $n$에서 $x_{2n-1} = 1$임을 보여라.
:::

:::solution
**1.** $f'(t) = 3t^2 - 5$이므로 $f'(t) \ne 0$인 $t$에서
$$
\begin{aligned}
\nu_f(t) &= \frac{3t^3 - 5t - t^3 + 5t}{3t^2 - 5} \\
&= \frac{2t^3}{3t^2 - 5}
\end{aligned}
$$
이다. $\nu_f(1) = -1$이고 $\nu_f(-1) = 1$이다. 곧 $1$에서 시작하는 뉴턴 반복열은 $1, -1, 1, -1, \dots$이다.

**2.** $|t| < 1$이면 $5 - 3t^2 > 2$이므로 $f'(t) \ne 0$이고 $|\nu_f(t)| \le |t|^3 < 1$이다. [[local-convergence-of-fixed-point-iteration|고정점 반복의 국소 수렴]]의 (1)의 (ii)에 의해 반복열이 정의되고 모든 $n$에서 $|x_{n+1}| \le |x_n|^3$이다. $s = |x_1|$이라 하면 $|x_n| \le s$이므로 $|x_{n+1}| \le s^2|x_n|$이고, $s^2 < 1$이므로 $(x_n)$은 $0$으로 수렴한다. 따라서 $(x_n)$은 $C = 1$로 $0$으로 적어도 $3$차로 수렴한다.

이차보다 높은 차수가 나온 것은 $f''(0) = 0$이기 때문이다. 뉴턴 방법의 (2)의 (iii)의 극한 $\dfrac{f''(p)}{2f'(p)}$가 $p = 0$에서 $0$이다.

**3.** [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5)에 의해
$$
\nu_f'(t) = \frac{6t^4 - 30t^2}{(3t^2 - 5)^2}
$$
이고 $\nu_f'(1) = \nu_f'(-1) = -6$이다. $\nu_f$는 $1$에서 연속이고 $\nu_f(1) = -1$이므로, $\dfrac{1}{4}$ 이하인 양수 $\eta$를 $|t - 1| < \eta$이면 $|\nu_f(t) + 1| < \dfrac{1}{4}$이 되게 잡을 수 있다. $I = \{t : |t - 1| < \eta\}$의 원소 $t$에서는 $t^2 < \dfrac{25}{16} < \dfrac{5}{3}$이고 $\nu_f(t)^2 < \dfrac{25}{16} < \dfrac{5}{3}$이므로 $g(t) = \nu_f(\nu_f(t))$가 정의된다. $g(1) = 1$이고 [[chain-rule|연쇄 법칙]]에 의해 $g'(1) = \nu_f'(-1)\nu_f'(1) = 36$이다.

$x_{2n-1}$이 $1$로 수렴하므로 $n \ge N_0$이면 $x_{2n-1} \in I$인 자연수 $N_0$이 있다. $y_k = x_{2(N_0 + k) - 3}$으로 두면 $y_1 = x_{2N_0 - 1}$이고 $y_{k+1} = g(y_k)$이므로 $(y_k)$는 $1$로 수렴하는 $g$의 반복열이다. $|g'(1)| > 1$이므로 고정점 반복의 국소 수렴의 (4)에 의해 어느 번호부터 $y_k = 1$이다.

[[root-finding-examples|비선형 방정식의 예]]의 (2)의 함수에서는 두 수 $0$, $1$ 가까이에서 시작한 뉴턴 반복열이 그 두 수로 끌려갔다. 여기서는 $1$의 양쪽에 가까운 수에서 시작해도 홀수 번째 항은 $1$과 같아지지 않는 한 $1$로 수렴하지 않는다.
:::

:::exercise[평면에서 뉴턴 방법으로 셈하는 복소수의 제곱근]
$c \in \mathbb{R}^2$이고 $F : \mathbb{R}^2 \to \mathbb{R}^2$를
$$
F(x) = (x_1^2 - x_2^2 - c_1,\ 2x_1x_2 - c_2)
$$
로 정하자. $F(x) = 0_{\mathbb{R}^2}$은 복소수로 쓰면 $(x_1, x_2)$의 제곱이 $(c_1, c_2)$라는 것이다. "칸토로비치 (n)"은 [[newton-kantorovich-theorem|뉴턴–칸토로비치 정리]]의 번호이고, 이 문제에서도 반복열의 번호를 $0$부터 붙이고, 그 항을 $z_0, z_1, z_2, \dots$로 쓴다. $x_1$, $x_2$는 벡터 $x$의 성분이다.

1. 모든 $x, v \in \mathbb{R}^2$에서 $\lVert DF(x)v \rVert = 2\lVert x \rVert\lVert v \rVert$임을 보여라.
2. $z_0 \ne 0_{\mathbb{R}^2}$이고 $0 < \lVert F(z_0) \rVert \le \lVert z_0 \rVert^2$이면 $z_0$에서 시작하는 뉴턴 반복열이 정의되고 $F$의 근으로 수렴함을 보여라.
3. $c = (1, 2)$, $z_0 = (1, 1)$일 때 $t^*$와 $z_1$을 구하고, 반복열의 극한 $z^*$에 대하여 $\lVert z^* - z_2 \rVert < \dfrac{1}{500}$임을 보여라.
4. $c = (-1, 0)$이고 $t \ne 0$이면 $(t, 0)$에서 시작하는 $F$의 뉴턴 반복열은 정의되지 않거나 수렴하지 않음을 보여라. 2의 조건 가운데 성립하지 않는 것은 무엇인가?
:::

:::solution
**1.** 두 성분은 편도함수가 연속이므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $F$는 연속미분가능하고, [[jacobian-matrix|야코비 행렬]]의 (2)에 의해
$$
\begin{aligned}
&DF(x)v \\
&\quad = 2(x_1v_1 - x_2v_2,\ x_2v_1 + x_1v_2)
\end{aligned}
$$
이다. 두 성분의 제곱의 합은 $4(x_1^2 + x_2^2)(v_1^2 + v_2^2)$이다.

**2.** 1에 의해 $DF(z_0)v = 0_{\mathbb{R}^2}$이면 $v = 0_{\mathbb{R}^2}$이므로 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $DF(z_0)$는 가역이다. $A_0$을 그 역이라 하면 1에서 모든 $w$에 대하여 $\lVert A_0w \rVert = \dfrac{\lVert w \rVert}{2\lVert z_0 \rVert}$이다. $DF(x)v$는 $x$에 대하여도 선형이므로 $DF(y)v - DF(x)v = DF(y - x)v$이고
$$
\begin{aligned}
&\lVert A_0(DF(y)v - DF(x)v) \rVert \\
&\quad = \frac{\lVert y - x \rVert\lVert v \rVert}{\lVert z_0 \rVert}
\end{aligned}
$$
이다. 따라서 [[operator-norm|선형사상의 연산자 노름]]의 (2)에 의해 칸토로비치 정리의 가정 (나)가 $L = \dfrac{1}{\lVert z_0 \rVert}$로 성립한다. $b = \lVert A_0F(z_0) \rVert = \dfrac{\lVert F(z_0) \rVert}{2\lVert z_0 \rVert}$로 두면 $b$는 양수이고 (다)가 성립하며
$$
2bL = \frac{\lVert F(z_0) \rVert}{\lVert z_0 \rVert^2} \le 1
$$
이다. $F$는 $\mathbb{R}^2$ 전체에서 정의되므로 (가)도 성립한다. 칸토로비치 (1)이 결론을 준다.

**3.** $F(z_0) = (-1, 0)$이고 $\lVert z_0 \rVert = \sqrt{2}$이므로 $L = \dfrac{1}{\sqrt{2}}$, $b = \dfrac{1}{2\sqrt{2}} = \dfrac{\sqrt{2}}{4}$, $2bL = \dfrac{1}{2}$이다. 따라서
$$
\begin{aligned}
t^* &= \sqrt{2}\left(1 - \frac{1}{\sqrt{2}}\right) \\
&= \sqrt{2} - 1
\end{aligned}
$$
이다. $DF(z_0)v = -F(z_0)$은 $2(v_1 - v_2) = 1$, $2(v_1 + v_2) = 0$이므로 $v = \left(\dfrac{1}{4}, -\dfrac{1}{4}\right)$이고 $z_1 = \left(\dfrac{5}{4}, \dfrac{3}{4}\right)$이다.

칸토로비치 (3)의 수열은 $t_0 = 0$, $t_1 = b = \dfrac{\sqrt{2}}{4}$이다. $\varphi(t_1) = \dfrac{L}{2}t_1^2 = \dfrac{\sqrt{2}}{32}$이고 $1 - Lt_1 = \dfrac{3}{4}$이므로
$$
t_2 = \frac{\sqrt{2}}{4} + \frac{\sqrt{2}}{24} = \frac{7\sqrt{2}}{24}
$$
이고
$$
\begin{aligned}
\lVert z^* - z_2 \rVert &\le t^* - t_2 \\
&= \frac{17\sqrt{2} - 24}{24}
\end{aligned}
$$
이다. 이것이 $\dfrac{1}{500}$보다 작다는 것은 $17\sqrt{2} < 24 + \dfrac{6}{125} = \dfrac{3006}{125}$이라는 말이고, $578 \cdot 125^2 = 9031250 < 9036036 = 3006^2$이므로 성립한다.

**4.** $F(x) = 0_{\mathbb{R}^2}$이면 $x_1x_2 = 0$이고 $x_1^2 - x_2^2 = -1$이므로 $x_1 = 0$이다. 따라서 근은 $(0, 1)$과 $(0, -1)$뿐이다. $s \ne 0$이면 $F((s, 0)) = (s^2 + 1, 0)$이고 $DF((s, 0))v = 2s(v_1, v_2)$이므로
$$
\nu_F((s, 0)) = \left(s - \frac{s^2 + 1}{2s},\ 0\right)
$$
이다. 그러므로 $(t, 0)$에서 시작하는 뉴턴 반복열이 정의되면 모든 항의 둘째 성분이 $0$이다. 이것이 수렴하면 극한의 둘째 성분도 $0$이고, [[newton-method-in-rn|여러 변수의 뉴턴 방법]]의 (1)에 의해 극한은 $F$의 근이어야 하는데, 두 근의 둘째 성분은 $0$이 아니다.

$z_0 = (t, 0)$이면 $\lVert F(z_0) \rVert = t^2 + 1 > t^2 = \lVert z_0 \rVert^2$이므로 부등식 $\lVert F(z_0) \rVert \le \lVert z_0 \rVert^2$이 성립하지 않는다.
:::
