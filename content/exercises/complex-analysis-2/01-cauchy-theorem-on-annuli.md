---
written_by: Claude
status: reviewed
sources:
  - ref: beck-first-course-complex-analysis
    loc: "4장 연습문제 ex_4_2, source/exercises-chap4.ptx:128–182 — 문제 '반지름 2인 원의 네 사분원 위의 $z^{-2}$의 적분'과 같은 대상(출처는 원 C[0, 2] 위에서 z + z̄, z² − 2z + 3, 1/z⁴, xy 를 적분하게 하고 1/z⁴ 의 답을 0 으로 준다)"
  - ref: beck-first-course-complex-analysis
    loc: "5장 연습문제 ex_1__1_x_4_, source/exercises-chap5.ptx:389–401, 연습문제 ex_cos_x___1_x_2_, source/exercises-chap5.ptx:402–456 — 문제 '사분원 위의 $1/(z^4 + 1)$의 적분 어림'과 같은 발상(출처는 실수 직선 위의 dx/(x⁴ + 1) 의 적분을 구하게 하고, 뒤의 문제에서 위쪽 반원 위의 exp(iz)/(z² + 1) 이 |z|² 의 역수 꼴로 눌려 R → ∞ 에서 원호 위의 적분이 0 으로 간다는 것을 보이게 한다)"
  - ref: lebl-guide-complex-analysis
    loc: "4.4절 Exercise 4.4.7, p. 108 — 문제 '원 적분이 모두 $0$인데 원판으로 넓힐 수 없는 $1/z^2$'과 같은 주제(출처는 구멍 뚫린 원판 위의 정칙함수가 원판 전체로 넓혀지기 위한 조건을 원 위의 적분으로 묻는다)"
added: 2026-12-08
---

:::exercise[반지름 2인 원의 네 사분원 위의 $z^{-2}$의 적분]
$z$에서의 값이 $z^{-2}$인 함수 $f : \mathbb{C} - \{0\} \to \mathbb{C}$를 생각한다. $j = 1, 2, 3, 4$에 대하여 원호 경로 $\gamma_j = \gamma_{0,2}^{[(j-1)\pi/2,\ j\pi/2]}$를 둔다.

1. $\int_{\gamma_1} f$, $\int_{\gamma_2} f$, $\int_{\gamma_3} f$, $\int_{\gamma_4} f$를 구하라.
2. 넷의 합을 구하고, 그것이 $\int_{\gamma_{0,2}} f$와 같음을 보여라.
3. ML 부등식이 주는 $\bigl|\int_{\gamma_1} f\bigr|$의 상계를 구하고, (1)에서 구한 값이 그 상계 이하임을 확인하라.
:::

:::solution
실수는 [[complex-field|복소수체]]의 (3)의 약속대로 복소수 자리에 쓴다.

**(1)** [[primitive-and-path-integral|원시함수와 경로 적분]]의 (4)의 (ii)를 $a = 0$, $k = -2$로 쓰면, $z$에서의 값이 $z^{-1}(-1)^{-1} = -z^{-1}$인 함수 $F : \mathbb{C} - \{0\} \to \mathbb{C}$는 $\mathbb{C} - \{0\}$ 위의 $f$의 복소 원시함수이고, 같은 (4)의 (i)에 의해 $f$는 연속이다. [[circular-arc-path|원호 경로]]의 (1)에 의해 $\gamma_j$는 C¹ 경로이고 그 상의 모든 점 $z$에서 $|z| = 2$이므로 상은 $\mathbb{C} - \{0\}$의 부분집합이며, 시작점은 $2\exp(i(j-1)\pi/2)$, 끝점은 $2\exp(ij\pi/2)$이다.

[[definition-of-pi|원주율]]의 (3)의 (ii)에 의해 $\exp(i\pi/2) = i$이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)을 $z = i\pi/2$와 정수 $n$에 쓰면 $\exp(in\pi/2) = i^n$이다. 따라서 $\gamma_j$의 시작점은 $2i^{j-1}$, 끝점은 $2i^j$이다. 원시함수와 경로 적분의 (2)의 (i)에 의해
$$
\begin{aligned}
\int_{\gamma_j} f &= F(2i^j) - F(2i^{j-1}) \\
&= \frac{1}{2}\bigl(i^{-(j-1)} - i^{-j}\bigr)
\end{aligned}
$$
이다. 여기서 $(2i^n)^{-1} = 2^{-1} i^{-n}$은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)이다. 같은 항목의 (6)에 의해 $i^0 = 1$, $i^{-1} = i^3 = -i$, $i^{-2} = i^2 = -1$, $i^{-3} = i^1 = i$, $i^{-4} = i^0 = 1$이므로
$$
\begin{aligned}
\int_{\gamma_1} f &= \tfrac12\bigl(1 - (-i)\bigr) = \tfrac12(1 + i), \\
\int_{\gamma_2} f &= \tfrac12\bigl(-i - (-1)\bigr) = \tfrac12(1 - i), \\
\int_{\gamma_3} f &= \tfrac12\bigl(-1 - i\bigr) = -\tfrac12(1 + i), \\
\int_{\gamma_4} f &= \tfrac12\bigl(i - 1\bigr) = -\tfrac12(1 - i)
\end{aligned}
$$
이다.

**(2)** 넷을 더하면 $\tfrac12(1 + i) + \tfrac12(1 - i) - \tfrac12(1 + i) - \tfrac12(1 - i) = 0$이다. 한편 $\theta_j = j\pi/2$($0 \le j \le 4$)는 [[splitting-integrals-over-circles|원 위의 적분 나누기]]의 (2)에서 $\alpha = 0$, $\beta = 2\pi$, $N = 4$로 둔 수들이고, $f$는 연속이므로 $\gamma_{0,2}$의 상 위에서 연속이다. 같은 항목의 (1)에 의해 $\int_{\gamma_{0,2}} f = \sum_{j=1}^{4} \int_{\gamma_j} f = 0$이다. 이것은 [[integrals-over-circles|원 위의 적분]]의 (1)을 $a = 0$, $k = -2$로 쓴 값 $0$과 맞는다.

**(3)** $\gamma_1$의 상의 점 $z$에서 $|z| = 2$이므로 복소수의 거듭제곱의 (4)에 의해 $|z^{-2}| = (|z|^2)^{-1} = 1/4$이다. 원호 경로의 (3)에 의해 $\ell(\gamma_1) = 2(\pi/2 - 0) = \pi$이다. [[length-of-path-and-ml-inequality|경로의 길이와 ML 부등식]]의 (2)의 (i)를 $M = 1/4$로 쓰면
$$
\Bigl|\int_{\gamma_1} f\Bigr| \le \frac{\pi}{4}
$$
이다. 한편 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|1 + i|^2 = 1 + 1 = 2$이므로 $\bigl|\tfrac12(1 + i)\bigr|^2 = \tfrac12$이다. $(3/4)^2 = 9/16 > 1/2$이고 두 수 $\bigl|\tfrac12(1 + i)\bigr|$, $3/4$는 $0$ 이상이므로 $\bigl|\tfrac12(1 + i)\bigr| < 3/4$이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 원주율의 어림]]의 (3)에 의해 $3 < \pi$이므로 $3/4 < \pi/4$이고, 따라서 $\bigl|\int_{\gamma_1} f\bigr| < \pi/4$이다.
:::

:::exercise[같은 중심의 두 원환 영역의 교집합과 합집합]
$a$를 복소수, $R_1$, $R_1'$, $R_2$, $R_2'$을 $0 \le R_1 \le R_1' < R_2 \le R_2'$인 실수라 하고 $U = \operatorname{ann}(a; R_1, R_2)$, $U' = \operatorname{ann}(a; R_1', R_2')$으로 둔다.

1. $U \cap U' = \operatorname{ann}(a; R_1', R_2)$임을 보여라.
2. $U \cup U' = \operatorname{ann}(a; R_1, R_2')$임을 보여라.
3. $\operatorname{ann}(a; 1, 2)$와 $\operatorname{ann}(a; 2, 3)$의 교집합은 공집합이고 합집합은 $\operatorname{ann}(a; 1, 3)$과 다름을 보여라. 이 두 원환 영역에서 (1), (2)의 가정 가운데 어느 것이 성립하지 않는가?
:::

:::solution
원환 영역은 [[annulus|원환 영역]]의 정의의 것이다. $0 \le R_1' < R_2$이고 $0 \le R_1 < R_2'$이므로 (1), (2)의 오른쪽 원환 영역은 정의된다.

**(1)** $z \in U \cap U'$이면 $R_1 < |z - a| < R_2$이고 $R_1' < |z - a| < R_2'$이므로 $R_1' < |z - a| < R_2$이다. 거꾸로 $R_1' < |z - a| < R_2$이면 $R_1 \le R_1' < |z - a|$, $|z - a| < R_2 \le R_2'$이므로 $z \in U$이고 $z \in U'$이다.

**(2)** $z \in U$이면 $R_1 < |z - a| < R_2 \le R_2'$이고, $z \in U'$이면 $R_1 \le R_1' < |z - a| < R_2'$이므로, 어느 경우에도 $z \in \operatorname{ann}(a; R_1, R_2')$이다. 거꾸로 $R_1 < |z - a| < R_2'$이라 하자. $|z - a| < R_2$이면 $z \in U$이다. 그렇지 않으면 $R_2 \le |z - a|$이고, 가정 $R_1' < R_2$에서 $R_1' < |z - a|$이므로 $z \in U'$이다.

**(3)** $z$가 두 원환 영역에 모두 들면 $|z - a| < 2$이고 $2 < |z - a|$이어야 하므로 그런 $z$는 없다. 점 $p = a + 2$는 [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|p - a| = |2| = 2$이므로 $1 < |p - a| < 3$이어서 $p \in \operatorname{ann}(a; 1, 3)$이지만, $|p - a| < 2$도 $2 < |p - a|$도 아니므로 두 원환 영역의 어느 것에도 들지 않는다. 따라서 합집합은 $\operatorname{ann}(a; 1, 3)$과 다르다. 여기서는 $R_1' = 2$, $R_2 = 2$이므로 가정 $R_1' < R_2$가 성립하지 않는다. (2)의 풀이에서 $R_2 \le |z - a|$인 점을 $U'$에 넣을 때 이 가정을 썼다.
:::

:::exercise[사분원 위의 $1/(z^4 + 1)$의 적분 어림]
$V = \{z \in \mathbb{C} : 1 < |z|\}$ 위에서 $z$에서의 값이 $1/(z^4 + 1)$인 함수 $f$를 생각한다.

1. $z \in V$이면 $|z^4 + 1| \ge |z|^4 - 1 > 0$임을 보이고, $f : V \to \mathbb{C}$가 정칙함수임을 보여라.
2. $1 < R$인 모든 실수 $R$에서
   $$
   \Bigl|\int_{\gamma_{0,R}^{[0,\pi/2]}} f\Bigr| \le \frac{\pi R}{2(R^4 - 1)}
   $$
   임을 보여라.
3. 모든 양의 실수 $\varepsilon$에 대하여 실수 $K > 1$이 있어, $R \ge K$인 모든 실수 $R$에서 $\bigl|\int_{\gamma_{0,R}^{[0,\pi/2]}} f\bigr| < \varepsilon$임을 보여라.
:::

:::solution
**(1)** $z \in V$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)와 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)에 의해 $|z|^4 - 1 = |z^4| - |-1| \le |z^4 - (-1)| = |z^4 + 1|$이다. $1 < |z|$이므로 $1 < |z|^4$이고 $|z|^4 - 1 > 0$이다. 따라서 $V$의 모든 점에서 $z^4 + 1 \ne 0$이다. [[annulus|원환 영역]]의 (7)의 (i)에 의해 $V$는 열린집합이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (iii)에 의해 $z^4 + 1$의 함수는 정함수이고, 그 제한은 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $V$ 위의 정칙함수이며, 복소 미분의 법칙의 (3)의 (iii)에 의해 그 역수 $f$는 $V$ 위의 정칙함수이다. 복소 미분의 (3)에 의해 $f$는 연속이다.

**(2)** $1 < R$이라 하자. [[circular-arc-path|원호 경로]]의 (1)에 의해 $\gamma = \gamma_{0,R}^{[0,\pi/2]}$는 C¹ 경로이고 상의 모든 점 $z$에서 $|z| = R$이므로 상은 $V$의 부분집합이며, $f$는 그 위에서 연속이다. (1)에 의해 상의 점 $z$에서
$$
|f(z)| = \frac{1}{|z^4 + 1|} \le \frac{1}{R^4 - 1}
$$
이다. 원호 경로의 (3)에 의해 $\ell(\gamma) = R\pi/2$이므로, [[length-of-path-and-ml-inequality|경로의 길이와 ML 부등식]]의 (2)의 (i)에 의해 $\bigl|\int_\gamma f\bigr| \le \frac{1}{R^4 - 1}\cdot\frac{\pi R}{2}$이다.

**(3)** $\varepsilon > 0$이라 하고 $K = 2 + 4/\varepsilon$로 둔다. $K > 1$이다. $R \ge K$이면 $R \ge 2$이므로 $R^4 \ge 16 \ge 2$이고 $R^4 - 1 \ge R^4 - R^4/2 = R^4/2$이다. 따라서 (2)에 의해
$$
\Bigl|\int_{\gamma_{0,R}^{[0,\pi/2]}} f\Bigr| \le \frac{\pi R}{R^4} = \frac{\pi}{R^3} \le \frac{\pi}{R}
$$
이다. 마지막 부등식은 $R \ge 1$이어서 $R^3 \ge R$이기 때문이다. [[definition-of-pi|원주율]]의 (4)에 의해 $\pi < 4$이고, $R \ge K > 4/\varepsilon$이므로 $\pi/R < 4/R < \varepsilon$이다.
:::

:::exercise[바깥에서 $|z - a|^{-2}$처럼 작아지는 함수의 원 적분]
$a$를 복소수, $R_1$을 $0 \le R_1$인 실수, $V = \{z \in \mathbb{C} : R_1 < |z - a|\}$라 하고 $f : V \to \mathbb{C}$가 정칙함수라 하자.

1. $0 \le M$인 실수 $M$과 $R_1 < r_0$인 실수 $r_0$이 있어 $|z - a| \ge r_0$인 모든 $z$에서
   $$
   |f(z)| \le \frac{M}{|z - a|^2}
   $$
   이면, $R_1 < r$인 모든 실수 $r$에서 $\int_{\gamma_{a,r}} f = 0$임을 보여라.
2. $\{z \in \mathbb{C} : 3 < |z|\}$ 위에서 $z$에서의 값이 $\dfrac{1}{(z - 1)(z - 3)}$인 함수 $g$에 (1)을 써서 $3 < r$인 모든 $r$에서 $\int_{\gamma_{0,r}} g = 0$임을 보여라. 같은 식의 함수 $\mathbb{C} - \{1, 3\} \to \mathbb{C}$를 $1 < r < 3$인 $\gamma_{0,r}$ 위에서 적분한 값을 구하라.
3. $\{z \in \mathbb{C} : 1 < |z|\}$ 위에서 $z$에서의 값이 $1/(z - 1)$인 함수 $h$는 $|z| \ge 2$인 모든 $z$에서 $|h(z)| \le 2/|z|$이지만 $1 < r$인 모든 $r$에서 $\int_{\gamma_{0,r}} h \ne 0$임을 보여라. 곧 (1)의 가정에서 지수 $2$를 $1$로 바꿀 수 없다.
:::

:::solution
**(1)** [[cauchy-theorem-on-annulus|원환 영역의 코시 정리]]의 (3)에 의해 $R_1 < r$에서 $\int_{\gamma_{a,r}} f$는 $r$에 상관없이 같은 값이다. 그 값을 $v$라 하자. $r \ge r_0$이면 $\gamma_{a,r}$의 상의 모든 점 $z$에서 $|z - a| = r \ge r_0$이므로 $|f(z)| \le M/r^2$이고, [[length-of-path-and-ml-inequality|경로의 길이와 ML 부등식]]의 (1)에 의해 $\ell(\gamma_{a,r}) = 2\pi r$이다. 같은 항목의 (2)의 (i)에 의해
$$
\begin{aligned}
|v| &= \Bigl|\int_{\gamma_{a,r}} f\Bigr| \\
&\le \frac{M}{r^2}\cdot 2\pi r = \frac{2\pi M}{r}
\end{aligned}
$$
이다($r \ge r_0$일 때). $v \ne 0$이라 하자. 그러면 $|v| > 0$이고 $r = r_0 + 2\pi M/|v|$로 두면 $r \ge r_0 > R_1$이다. $M = 0$이면 $2\pi M/r = 0 < |v|$이고, $M > 0$이면 $r_0 > 0$이어서 $r > 2\pi M/|v|$이므로 $2\pi M/r < |v|$이다. 어느 경우에도 $|v| \le 2\pi M/r < |v|$가 되어 모순이다. 따라서 $v = 0$이다.

**(2)** $z \ne 1$, $z \ne 3$이면 $(z - 1)(z - 3) \ne 0$이다. [[annulus|원환 영역]]의 (7)의 (i)에 의해 $\{z : 3 < |z|\}$는 열린집합이고 $1$, $3$을 원소로 갖지 않는다. [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (iii)과 (3)의 (iii), [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $g$는 정칙함수이다. $|z| \ge 6$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)에 의해 $|z - 1| \ge |z| - 1 \ge |z|/2$이고 $|z - 3| \ge |z| - 3 \ge |z|/2$이므로 $|g(z)| \le 4/|z|^2$이다. (1)을 $a = 0$, $R_1 = 3$, $M = 4$, $r_0 = 6$으로 쓰면 $3 < r$에서 $\int_{\gamma_{0,r}} g = 0$이다.

$z \ne 1$, $z \ne 3$이면
$$
\begin{aligned}
&\frac{1}{(z - 1)(z - 3)} \\
&\quad = \frac12\Bigl(\frac{1}{z - 3} - \frac{1}{z - 1}\Bigr)
\end{aligned}
$$
이다(오른쪽을 통분하면 $\frac12 \cdot \frac{(z - 1) - (z - 3)}{(z - 1)(z - 3)}$이다). $1 < r < 3$이면 $|1| < r < |3|$이므로 [[integrals-over-circles|원 위의 적분]]의 (3)에 의해 $\int_{\gamma_{0,r}} \frac{dz}{z - 1} = 2\pi i$이고 (4)에 의해 $\int_{\gamma_{0,r}} \frac{dz}{z - 3} = 0$이다. [[path-integral|경로 적분]]의 (1)에 의해 구하는 값은 $\frac12(0 - 2\pi i) = -\pi i$이다. (같은 방법으로 $3 < r$에서는 $\frac12(2\pi i - 2\pi i) = 0$이 되어 위의 결과와 맞는다.)

**(3)** $h$는 복소 미분의 법칙의 (3)의 (iii)에 의해 정칙함수이다. $|z| \ge 2$이면 $|z - 1| \ge |z| - 1 \ge |z|/2$이므로 $|h(z)| \le 2/|z|$이다. 그러나 $1 < r$이면 $|1| < r$이므로 원 위의 적분의 (3)에 의해 $\int_{\gamma_{0,r}} h = 2\pi i \ne 0$이다. (1)의 풀이에서 상계 $\frac{M}{r^2}\cdot 2\pi r$이 $r$이 커질 때 $0$에 가까워지는 것을 썼는데, 상계가 $\frac{M}{r}$이면 ML 부등식이 주는 값은 $2\pi M$으로 줄지 않는다.
:::

:::exercise[반지름에 따라 두 값을 갖는 $\exp(1/z)/(z - 1)$의 원 적분]
$z$에서의 값이 $\exp(1/z)/(z - 1)$인 함수 $f : \mathbb{C} - \{0, 1\} \to \mathbb{C}$를 생각하고, $0 < r$, $r \ne 1$인 실수 $r$에 대하여 $J(r) = \int_{\gamma_{0,r}} f$로 둔다.

1. $J$는 $0 < r < 1$에서 $r$에 상관없이 같은 값이고, $1 < r$에서도 $r$에 상관없이 같은 값임을 보여라.
2. $0 < r_1 < 1 < r_2$이면 $J(r_2) - J(r_1) = 2\pi i\exp(1)$임을 보여라.
3. $|w| \le 1/2$인 복소수 $w$에서 $|\exp(w) - 1| \le 2|w|$임을 보이고, 문제 4의 (1)을 써서 $1 < r$이면 $J(r) = 2\pi i$, $0 < r < 1$이면 $J(r) = 2\pi i(1 - \exp(1))$임을 보여라.
:::

:::solution
**정칙성.** [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (ii)에 의해 $z^{-1}$의 함수 $\mathbb{C} - \{0\} \to \mathbb{C}$는 정칙함수이고, [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해 $\exp$는 정함수이므로, 복소 미분의 법칙의 (5)에 의해 $E(z) = \exp(1/z)$의 함수 $E : \mathbb{C} - \{0\} \to \mathbb{C}$는 정칙함수이다. $\mathbb{C} - \{0, 1\}$은 $\mathbb{C} - \{0\}$의 열린 부분집합이고 그 위에서 $z - 1 \ne 0$이므로, [[complex-derivative|복소 미분]]의 (4)의 (i)과 복소 미분의 법칙의 (3)의 (iii)에 의해 $f$는 정칙함수이다. $0 < r$, $r \ne 1$이면 $\gamma_{0,r}$의 상은 $\{z : |z| = r\}$이므로 $\mathbb{C} - \{0, 1\}$의 부분집합이다.

**(1)** $\operatorname{ann}(0; 0, 1) \subseteq \mathbb{C} - \{0, 1\}$이므로 $f$를 $\operatorname{ann}(0; 0, 1)$로 제한한 것은 정칙함수이다(복소 미분의 (4)의 (i)). [[cauchy-theorem-on-annulus|원환 영역의 코시 정리]]의 (1)을 $R_1 = 0$, $R_2 = 1$로 쓰면 $0 < r < 1$에서 $J(r)$는 같은 값이다. $\{z : 1 < |z|\} \subseteq \mathbb{C} - \{0, 1\}$이므로 같은 정리의 (3)을 $R_1 = 1$로 쓰면 $1 < r$에서 $J(r)$는 같은 값이다.

**(2)** $R_2 = r_2 + 1$, $U = \operatorname{ann}(0; 0, R_2)$로 두면 $E$의 $U$로의 제한은 정칙함수이다. $w = 1$은 $U$의 원소이고 $r_1 < |1| < r_2$이다. [[cauchy-integral-formula-on-annulus|원환 영역의 코시 적분 공식]]의 (1)에 의해
$$
\begin{aligned}
\exp(1) &= E(1) \\
&= \frac{1}{2\pi i}\bigl(J(r_2) - J(r_1)\bigr)
\end{aligned}
$$
이다. 여기서 $E(z)/(z - 1) = f(z)$를 썼다. 양변에 $2\pi i$를 곱하면 된다.

**(3)** $|w| \le 1/2$이라 하자. [[complex-exponential-function|복소 지수함수]]의 (5)에 의해 $\exp(w) - 1 = \sum_{n=1}^{\infty} w^n/n!$이다. 자연수 $n$에서 [[factorial|계승]]의 (2)에 의해 $n! \ge 1$이고 $|w|^{n-1} \le (1/2)^{n-1}$이므로
$$
\begin{aligned}
\Bigl|\frac{w^n}{n!}\Bigr| &\le |w|^n = |w|\,|w|^{n-1} \\
&\le |w|\Bigl(\frac12\Bigr)^{n-1}
\end{aligned}
$$
이다(절댓값은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)). [[geometric-series|등비급수]]의 (2)에 의해 오른쪽 항의 급수는 수렴하고 합은 $|w|/(1 - 1/2) = 2|w|$이다. [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)에 의해 $|\exp(w) - 1| \le 2|w|$이다.

$V = \{z : 1 < |z|\}$ 위에서 $q(z) = f(z) - \frac{1}{z - 1} = \frac{\exp(1/z) - 1}{z - 1}$로 두면, $q$는 정칙함수의 차이므로 정칙함수이다(복소 미분의 법칙의 (1), (3)의 (iii)). $|z| \ge 2$이면 $|1/z| \le 1/2$이므로 위의 부등식에 의해 $|\exp(1/z) - 1| \le 2/|z|$이고, [[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)에 의해 $|z - 1| \ge |z| - 1 \ge |z|/2$이므로 $|q(z)| \le 4/|z|^2$이다. 문제 4의 (1)을 $a = 0$, $R_1 = 1$, $M = 4$, $r_0 = 2$로 쓰면 $1 < r$에서 $\int_{\gamma_{0,r}} q = 0$이다. [[path-integral|경로 적분]]의 (1)과 [[integrals-over-circles|원 위의 적분]]의 (3)에 의해 $1 < r$이면
$$
\begin{aligned}
J(r) &= \int_{\gamma_{0,r}} q + \int_{\gamma_{0,r}} \frac{dz}{z - 1} \\
&= 0 + 2\pi i = 2\pi i
\end{aligned}
$$
이다. $0 < r < 1$이면 (2)를 $r_1 = r$, $r_2 = 2$로 써서 $J(r) = J(2) - 2\pi i\exp(1) = 2\pi i(1 - \exp(1))$이다.
:::

:::exercise[원 적분이 모두 $0$인데 원판으로 넓힐 수 없는 $1/z^2$]
$z$에서의 값이 $z^{-2}$인 함수 $f : \operatorname{ann}(0; 0, 1) \to \mathbb{C}$를 생각한다.

1. $0 < r < 1$인 모든 $r$에서 $\int_{\gamma_{0,r}} f = 0$임을 보여라.
2. $B(0, 1)$ 위의 정칙함수 $F$로서 $\operatorname{ann}(0; 0, 1)$의 모든 점에서 $F(z) = f(z)$인 것은 없음을 보여라.
:::

:::solution
**(1)** [[integrals-over-circles|원 위의 적분]]의 (1)을 $a = 0$, $k = -2$로 쓰면 $\int_{\gamma_{0,r}} z^{-2}\,dz = 0$이다. $\gamma_{0,r}$의 상은 $\operatorname{ann}(0; 0, 1)$의 부분집합이고([[annulus|원환 영역]]의 (4)), 그 위에서 $f$의 값은 $z^{-2}$이므로 $\int_{\gamma_{0,r}} f = 0$이다.

**(2)** 그런 $F$가 있다고 하자. [[complex-derivative|복소 미분]]의 (3)에 의해 $F$는 연속이다. $z$에서의 값이 $z^2 F(z)$인 함수 $P : B(0, 1) \to \mathbb{C}$는 연속함수의 곱이므로 연속이다([[complex-derivative-rules|복소 미분의 법칙]]의 (2), (4)의 (i)로 정칙함수이고 복소 미분의 (3)). $z \ne 0$이면 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해 $P(z) = z^2 z^{-2} = z^0 = 1$이다. [[limit-of-complex-function|복소함수의 극한]]의 (1)의 (ii)에 의해 $0$은 열린집합 $B(0, 1)$의 집적점이므로, 같은 항목의 (11)의 (i)에 의해 $P$는 $0$에서 $P(0)$으로 수렴한다. 한편 같은 항목의 (5)에 의해 $B(0, 1)$ 위의 상수함수 $1$은 $0$에서 $1$로 수렴하고, $0$과 다른 모든 점에서 $P$와 그 상수함수의 값이 같으므로 (6)의 (i)에 의해 $P$도 $0$에서 $1$로 수렴한다. 같은 항목의 (3)에 의해 $P(0) = 1$이다. 그러나 $P(0) = 0^2 F(0) = 0$이므로 모순이다.

이 함수에서는 (1)처럼 모든 원 적분이 $0$이라는 것만으로 원판 전체의 정칙함수로 넓힐 수 있다는 결론이 나오지 않는다.
:::
