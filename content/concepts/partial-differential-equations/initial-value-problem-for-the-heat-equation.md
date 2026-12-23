---
title: 실수 전체 위의 열방정식의 초깃값 문제
title_en: The Initial Value Problem for the Heat Equation on the Line
aliases: [열핵 적분, 열방정식의 코시 문제, 무한히 긴 막대의 열방정식, initial value problem for the heat equation, Cauchy problem for the heat equation, heat kernel integral]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35K15"]
level: undergrad
summary: "실수 전체에서 연속이고 A·exp(ay²) 이하로 자라는 함수 f 를 열핵으로 평균하면, 4at < 1 인 시각까지 열방정식의 해가 되고 t = 0 까지 연속으로 f 와 이어진다. a = 0, 곧 f 가 유계이면 모든 시각에서 그렇다. 해의 크기, 값의 범위, 선형성과 평행이동도 적는다."
requires: [euclidean-metric-on-rn, continuous-map, heat-kernel, partial-differential-equation, k-times-continuously-differentiable, improper-integral-of-complex-valued-function, function-of-moderate-decrease, convolution-on-the-line, exponential-power-series, gaussian-integral, partial-derivatives-of-improper-parameter-integrals, linear-change-of-variables-in-pde, calculus-of-complex-valued-improper-integrals, laws-of-exponential-function]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, One Dimensional Heat (Diffusion) Equation 소절 (heat.tex:46–243); Higher Dimensional Heat Equation 소절의 첫 Theorem 과 증명 (heat.tex:404–488), Proposition 과 증명 (heat.tex:490–506), 이어지는 비고의 1, 2 (heat.tex:508–524)"
    checked: original
    note: "출처는 f 가 Lᵖ 에 들 때 f 와 열핵의 합성곱이 t > 0 에서 해이고 C^∞ 라는 것, f 가 유계이고 연속이면 t = 0 까지 연속으로 넓혀지고 그 값이 f 라는 것을 진술한다. 비고 2 는 |f(x)| ≤ C exp(|x|²/(4T))이면 0 < t < T 에서 해이고, f 가 연속이면 콤팩트 집합 위에서 고르게 f 로 간다고 증명 없이 적는다. a = 1/(4T)로 두면 (1)과 (2)의 가정 4at < 1 이 t < T 이다. 이 항목은 그 경우를 증명한다. 1차원 소절은 f 가 연속이고 적분가능하면 무한대에서 0 으로 가고(54–55행) 유계라고(165–166행) 쓰지만, 이것은 일반적으로 참이 아니다. 자연수마다 그 둘레의 폭이 좁고 높이가 커지는 봉우리를 하나씩 둔 연속함수는 적분가능하면서 유계가 아닐 수 있다. 이 항목은 자람에 대한 가정을 따로 둔다. 191–221행의 비고는 x 를 고정하고 t 를 0 으로 보낸 극한이 f(x) 라는 것만으로는 (x, 0)에서의 연속을 얻지 못한다고 적는다. (2)는 두 변수의 함수로서의 연속이다."
  - ref: laugesen-harmonic-analysis
    loc: "15장 Fourier integrals: summability in norm 의 Connection to PDEs, 2 (p.94)"
    checked: original
    note: "ℝᵈ 위의 적분가능한 f 와 가우스 핵의 합성곱이 열방정식을 풀고, 처음 값은 그 장의 근사 정리(Theorem 15.7)의 뜻으로 f 라고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리를 주고 점을 $(x, t)$로 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. $\mathsf{K}_{4\pi t}$와 열핵은 [[heat-kernel|열핵]]의 것이고, 열방정식 $\partial_2 u = \partial_1\partial_1 u$의 해와 번호 열 $\alpha$에 대한 $\partial_\alpha$는 [[partial-differential-equation|편미분방정식과 고전적 해]], $m$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. 이상적분 $\int_{-\infty}^{\infty}$와 그 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다.

$f : \mathbb{R} \to \mathbb{R}$가 연속이고, $0$ 이상인 실수 $A$, $a$가 있어 모든 실수 $y$에서
$$
|f(y)| \le A\exp(ay^2)
$$
이라 하자. $f$가 유계이면 $a = 0$으로 둘 수 있다. 이 항목에서
$$
\begin{aligned}
G_a &= \{(x, t) \in \mathbb{R}^2 : t > 0,\ 4at < 1\}, \\
E_a &= \{(x, t) \in \mathbb{R}^2 : t \ge 0,\ 4at < 1\}
\end{aligned}
$$
로 쓴다. $a = 0$이면 $4at < 1$은 언제나 성립하므로 $E_0 = \mathbb{R} \times [0, \infty)$이고, $a > 0$이면 $E_a$는 $0 \le t < \frac{1}{4a}$인 띠이다.

**열핵 적분.** $(x, t) \in G_a$일 때
$$
u(x, t) = \int_{-\infty}^{\infty} \mathsf{K}_{4\pi t}(x - y)\,f(y)\,dy
$$
로, $x$가 실수일 때 $u(x, 0) = f(x)$로 정한다. 아래 (1)에 의해 이 이상적분은 절대수렴한다. 이렇게 정한 $u : E_a \to \mathbb{R}$를 $f$의 **열핵 적분**이라 한다. $f$에 맞는 $a$는 여럿일 수 있다. 정하는 식에는 $a$가 나오지 않으므로, 더 작은 $a$를 쓰면 정의역이 넓어질 뿐 값은 바뀌지 않는다.

다음이 성립한다.

1. ($t > 0$에서 해) $G_a$의 모든 점에서 위의 이상적분은 절대수렴한다. $u$는 $G_a$에서 $0$ 이상인 모든 정수 $m$에 대하여 $m$번 연속미분가능하고 열방정식의 해이다. 열핵을 $H$로 쓰면, 항이 $1$이나 $2$인 모든 번호 열 $\alpha$와 $G_a$의 모든 점에서
   $$
   \begin{aligned}
   &\partial_\alpha u(x, t) \\
   &\ = \int_{-\infty}^{\infty} (\partial_\alpha H)(x - y, t)f(y)\,dy
   \end{aligned}
   $$
   이고 오른쪽은 절대수렴한다.
2. (**초깃값까지 연속**) $u : E_a \to \mathbb{R}$는 연속이다.
3. (크기) $E_a$의 모든 점에서
   $$
   \begin{aligned}
   &|u(x, t)| \\
   &\quad \le \frac{A}{\sqrt{1 - 4at}}\exp\Bigl(\frac{ax^2}{1 - 4at}\Bigr)
   \end{aligned}
   $$
   이다. 모든 $y$에서 $f(y) = A\exp(ay^2)$이면 절댓값을 뗀 등식이 성립한다. $T > 0$이고 $4aT < 1$이면, $0 \le t \le T$인 모든 점에서 위의 오른쪽의 $t$를 $T$로 바꾼 부등식이 성립한다.
4. (값의 범위) $M$이 실수이고 모든 $y$에서 $f(y) \le M$이면 $E_a$에서 $u \le M$이다. 모든 $y$에서 $M \le f(y)$이면 $E_a$에서 $M \le u$이다.
5. (합성곱) $f$가 [[function-of-moderate-decrease|알맞게 감소하는 함수]]이면 모든 $t > 0$과 실수 $x$에서 $u(x, t) = (f * \mathsf{K}_{4\pi t})(x)$이다. $*$는 [[convolution-on-the-line|ℝ 위의 합성곱]]이다.
6. (선형성, 옮기기, 뒤집기) $(x, t) \in G_a$이고 $h$, $c$, $d$가 실수라 하자.
   - (i) $g : \mathbb{R} \to \mathbb{R}$도 연속이고 어떤 $B \ge 0$과 같은 $a$로 $|g(y)| \le B\exp(ay^2)$이며 그 열핵 적분이 $v$이면, $cf + dg$의 열핵 적분은 $E_a$에서 $cu + dv$이다.
   - (ii) $\int_{-\infty}^{\infty} \mathsf{K}_{4\pi t}(x - y)\,f(y + h)\,dy = u(x + h, t)$이고 왼쪽은 절대수렴한다.
   - (iii) $y$에서의 값이 $f(-y)$인 함수의 열핵 적분의 $(x, t)$에서의 값은 $u(-x, t)$이다.
:::

:::english
Give $\mathbb{R}^2$ the Euclidean metric and write its points as $(x, t)$. Let $f : \mathbb{R} \to \mathbb{R}$ be continuous, and let $A, a \ge 0$ be reals with $|f(y)| \le A\exp(ay^2)$ for all real $y$. If $f$ is bounded, we may take $a = 0$. Write $G_a = \{t > 0,\ 4at < 1\}$ and $E_a = \{t \ge 0,\ 4at < 1\}$. If $a = 0$, the condition $4at < 1$ always holds and $E_0 = \mathbb{R} \times [0, \infty)$; if $a > 0$, then $E_a$ is the strip $0 \le t < 1/(4a)$.

For $(x, t) \in G_a$ put $u(x, t) = \int_{-\infty}^{\infty}\mathsf{K}_{4\pi t}(x - y)f(y)\,dy$, and put $u(x, 0) = f(x)$. By (1) the integral converges absolutely. The function $u : E_a \to \mathbb{R}$ is called the heat kernel integral of $f$. Several values of $a$ may fit $f$; since $a$ does not occur in the defining formula, a smaller $a$ only enlarges the domain and does not change the values.

1. (A solution for $t > 0$) The integral converges absolutely at every point of $G_a$. On $G_a$ the function $u$ is $m$ times continuously differentiable for every integer $m \ge 0$ and solves the heat equation. If $H$ denotes the heat kernel, then for every sequence of indices $\alpha$ with entries $1$ or $2$ we have $\partial_\alpha u(x, t) = \int_{-\infty}^{\infty}(\partial_\alpha H)(x - y, t)f(y)\,dy$ on $G_a$, with absolute convergence.
2. (Continuity up to the initial values) $u : E_a \to \mathbb{R}$ is continuous.
3. (Size) On $E_a$ we have $|u(x, t)| \le A(1 - 4at)^{-1/2}\exp(ax^2/(1 - 4at))$. If $f(y) = A\exp(ay^2)$ for all $y$, then equality holds without the absolute value. If $T > 0$ and $4aT < 1$, the inequality with $t$ replaced by $T$ on the right holds whenever $0 \le t \le T$.
4. (Range) If $f \le M$ everywhere for a real $M$, then $u \le M$ on $E_a$. If $M \le f$ everywhere, then $M \le u$ on $E_a$.
5. (Convolution) If $f$ is of moderate decrease, then $u(x, t) = (f * \mathsf{K}_{4\pi t})(x)$ for all $t > 0$ and real $x$.
6. (Linearity, translation, reflection) Let $(x, t) \in G_a$ and let $h, c, d$ be real.
   - (i) If $g : \mathbb{R} \to \mathbb{R}$ is also continuous with $|g(y)| \le B\exp(ay^2)$ for some $B \ge 0$ and the same $a$, and $v$ is its heat kernel integral, then the heat kernel integral of $cf + dg$ is $cu + dv$ on $E_a$.
   - (ii) $\int_{-\infty}^{\infty}\mathsf{K}_{4\pi t}(x - y)f(y + h)\,dy = u(x + h, t)$, and the left side converges absolutely.
   - (iii) The heat kernel integral of the function with value $f(-y)$ at $y$ has the value $u(-x, t)$ at $(x, t)$.
:::

## 직관

열핵은 시각 $0$에 한 점에만 있던 열이 퍼진 모양입니다. 처음 온도가 $f$이면 자리 $y$마다 $f(y)$만큼의 열이 있다고 보고, 저마다 퍼진 모양 $\mathsf{K}_{4\pi t}(x - y)f(y)$를 모두 더합니다. 그것이 적분입니다. 방정식이 선형이므로 이렇게 더해도 해입니다. 같은 식을 다르게 읽으면, $u(x, t)$는 $x$ 둘레의 $f$의 값을 종 모양의 무게로 평균한 것이기도 합니다. $t$가 작으면 무게가 $x$ 가까이에 몰려 있으므로 평균은 $f(x)$에 가깝습니다.

막대가 무한히 길면 끝에서 정해 줄 것이 없는 대신 먼 곳을 걱정해야 합니다. 아주 먼 곳의 온도가 너무 높으면 거기서 오는 열이 다 더해지지 않습니다. 열핵은 $\exp(-\frac{y^2}{4t})$만큼 빨리 줄어들므로, $f$가 $\exp(ay^2)$처럼 자라더라도 $a < \frac{1}{4t}$이면 견딥니다. $t$가 커질수록 핵이 넓어져 견디는 힘이 약해지고, $4at = 1$이 되는 때가 한계입니다. 그래서 시각의 범위가 $4at < 1$입니다. $f$가 유계이면 $a = 0$이고 한계가 없습니다.

(2)의 증명에서 조심할 것은 두 가지가 한꺼번에 일어난다는 점입니다. $x$는 $x_0$으로 다가가고 $t$는 $0$으로 다가갑니다. $x_0$ 가까이의 $y$에서는 $f(y)$가 $f(x_0)$에 가깝다는 것을 쓰고, 멀리 있는 $y$에서는 핵이 아주 작다는 것을 씁니다. 먼 곳에서 핵의 지수를 절반씩 나누어, 절반은 $t$가 $0$으로 갈 때 작아지는 데 쓰고 절반은 $f$가 자라는 것을 누르는 데 씁니다.

## 증명

:::idea
(1)은 이상적분으로 정한 함수의 편도함수 정리입니다. 띠를 작은 열린집합으로 덮고, 열린집합마다 모든 편도함수를 한꺼번에 누르는 가우스 함수를 찾습니다. (3)은 $f = A\exp(ay^2)$일 때 완전제곱으로 적분을 끝까지 계산한 것입니다.
:::

:::hint
(1)에서 $|x| < R$, $\delta < t < T$이고 $4aT < 1$이면 $-\frac{(x - y)^2}{4t} \le -\frac{(x - y)^2}{4T} \le -\frac{y^2}{4T} + \frac{R|y|}{2T}$입니다. $\frac{1}{4T} > a$이므로 $f$가 자라는 것까지 누르고도 남습니다.
:::

:::hint
(2)에서 $|x - x_0| \le \frac{\eta}{2}$이고 $|y - x_0| \ge \eta$이면 $|x - y| \ge \frac{1}{2}|y - x_0|$입니다. 따라서 $\frac{(x - y)^2}{4t} \ge \frac{(y - x_0)^2}{16t}$이고, 오른쪽을 $\frac{(y - x_0)^2}{32t}$ 둘로 나누세요.
:::

:::proof
$H(x, t) = \mathsf{K}_{4\pi t}(x)$를 열핵이라 하자. "이상 ($n$)"은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 번호이고, 실함수에는 그 항목의 (2)로 옮겨 쓴다.

**1의 증명.** $R$, $\delta$, $T$가 양수이고 $\delta < T$, $4aT < 1$일 때
$$
\begin{aligned}
U = \{(x, t) \in \mathbb{R}^2 :\ &|x| < R, \\
&\delta < t < T\}
\end{aligned}
$$
를 생각한다. $U$는 $G_a$에 포함되는 열린집합이고, 이런 집합 전체는 $G_a$를 덮는다. $4at < 1$이면 $t < T$이고 $4aT < 1$인 $T$가 있기 때문이다.

$\alpha$를 번호 열이라 하고 $K_\alpha((x, t), y) = (\partial_\alpha H)(x - y, t)f(y)$라 하자. 이것은 $G_a \times \mathbb{R}$에서 연속이다. [[heat-kernel|열핵]]의 (2)의 $N$, $C$를 $\alpha$에 대한 것이라 하자. $(x, t) \in U$이면
$$
\begin{aligned}
(x - y)^2 &\ge y^2 - 2|x||y| \\
&\ge y^2 - 2R|y|
\end{aligned}
$$
이고 $(x - y)^2 \ge 0$이므로
$$
\begin{aligned}
-\frac{(x - y)^2}{4t} &\le -\frac{(x - y)^2}{4T} \\
&\le -\frac{y^2}{4T} + \frac{R|y|}{2T}
\end{aligned}
$$
이다. $b = \frac{1}{4T} - a$라 하면 $b > 0$이고
$$
\begin{aligned}
&|K_\alpha((x, t), y)| \\
&\quad \le C_1(1 + R + |y|)^N \\
&\qquad \cdot \exp\Bigl(-by^2 + \frac{R|y|}{2T}\Bigr), \\
&C_1 = \frac{AC}{\sqrt{4\pi\delta}}\Bigl(1 + \frac{1}{\delta}\Bigr)^N
\end{aligned}
$$
이다. $r \ge 0$이면 $r^N \le N!\exp(r)$이므로([[exponential-power-series|지수함수의 멱급수]]의 (3)) $(1 + R + |y|)^N \le N!\exp(1 + R)\exp(|y|)$이다. $\rho = 1 + \frac{R}{2T}$라 하면 $\rho|y| \le \frac{b}{2}y^2 + \frac{\rho^2}{2b}$이다. 따라서 $U$의 모든 점과 모든 $y$에서
$$
\begin{aligned}
&|K_\alpha((x, t), y)| \le v(y), \\
&v(y) = C_2\exp\Bigl(-\frac{b}{2}y^2\Bigr), \\
&C_2 = C_1N!\exp\Bigl(1 + R + \frac{\rho^2}{2b}\Bigr)
\end{aligned}
$$
이다. $v$는 연속이고 $\int_{-\infty}^{\infty} v$는 수렴한다([[gaussian-integral|가우스 적분]]의 (5)). 그러므로 [[partial-derivatives-of-improper-parameter-integrals|이상적분으로 정한 함수의 편도함수]]의 (1)에 의해 $K_\alpha$는 $G_a$에서 국소적으로 지배된다.

$y$를 고정하고 $(x, t)$에서의 값이 $H(x - y, t)f(y)$인 함수를 $K^y$라 하자. [[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (2)를 $(x, t)$를 $(x - y, t)$로 보내는 사상에 쓰면 $\partial_\alpha K^y(x, t) = (\partial_\alpha H)(x - y, t)f(y)$이고, $K^y$는 열방정식의 해이다. 따라서 이상적분으로 정한 함수의 편도함수의 (6)과 (7)을 길이가 $m$ 이하인 번호 열 전체의 목록에 쓸 수 있고, 모든 $m$에서 (1)의 결론을 얻는다. 열방정식의 해라는 것은 (6)을 열방정식의 목록에 쓴 것이다.

**3의 증명.** $t = 0$이면 가정이다. $(x, t) \in G_a$라 하고 $q = 1 - 4at$로 두면 $0 < q \le 1$이고
$$
\begin{aligned}
&-\frac{(x - y)^2}{4t} + ay^2 \\
&\quad = \frac{ax^2}{q} - \frac{q}{4t}\Bigl(y - \frac{x}{q}\Bigr)^2
\end{aligned}
$$
이다. 양쪽에서 $y^2$의 계수는 $-\frac{q}{4t}$, $y$의 계수는 $\frac{x}{2t}$이고, 상수항은 $\frac{ax^2}{q} - \frac{x^2}{4tq} = -\frac{x^2}{4t}$이다. [[gaussian-integral|가우스 적분]]의 (5)와 평행이동([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (i))에 의해
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \mathsf{K}_{4\pi t}(x - y)A\exp(ay^2)\,dy \\
&\quad = \frac{A}{\sqrt{4\pi t}}\sqrt{\frac{4\pi t}{q}}\exp\Bigl(\frac{ax^2}{q}\Bigr) \\
&\quad = \frac{A}{\sqrt{q}}\exp\Bigl(\frac{ax^2}{q}\Bigr)
\end{aligned}
$$
이다. 이것이 등식의 경우이고, 일반의 $f$에서는 이상 (6)의 (i)에 의해 $|u(x, t)|$가 이 값 이하이다. $0 \le t \le T$이고 $4aT < 1$이면 $1 - 4at \ge 1 - 4aT > 0$이므로 마지막 주장이 나온다.

**2의 증명.** $G_a$는 $\mathbb{R}^2$의 열린집합이고 $u$는 거기서 연속이므로((1)), $G_a$의 점에서 $u$는 $E_a$ 위의 함수로서도 연속이다. $x_0$이 실수이고 $\varepsilon > 0$이라 하자. $f$가 $x_0$에서 연속이므로, $|y - x_0| \le \eta$인 모든 $y$에서 $|f(y) - f(x_0)| \le \frac{\varepsilon}{2}$인 $\eta > 0$이 있다. $A_0 = A + |f(x_0)|$이라 하면 모든 $y$에서 $|f(y) - f(x_0)| \le A_0\exp(ay^2)$이다.

$|x - x_0| \le \frac{\eta}{2}$, $t > 0$이고 $128at \le 1$이라 하자. 특히 $4at < 1$이다. 열핵의 적분이 $1$이므로
$$
\begin{aligned}
&|u(x, t) - f(x_0)| \\
&\quad \le \int_{-\infty}^{\infty} \mathsf{K}_{4\pi t}(x - y) \\
&\qquad\quad \cdot |f(y) - f(x_0)|\,dy
\end{aligned}
$$
이다. $|y - x_0| \le \eta$이면 피적분함수는 $\frac{\varepsilon}{2}\mathsf{K}_{4\pi t}(x - y)$ 이하이다. $|y - x_0| > \eta$이면
$$
\begin{aligned}
|x - y| &\ge |y - x_0| - \frac{\eta}{2} \\
&\ge \frac{1}{2}|y - x_0|
\end{aligned}
$$
이므로
$$
\begin{aligned}
\frac{(x - y)^2}{4t} &\ge \frac{(y - x_0)^2}{16t} \\
&\ge \frac{\eta^2}{32t} + \frac{(y - x_0)^2}{32t}
\end{aligned}
$$
이다. 또 $y^2 \le 2(y - x_0)^2 + 2x_0^2$이고 $2a \le \frac{1}{64t}$이므로
$$
\begin{aligned}
&-\frac{(x - y)^2}{4t} + ay^2 \\
&\quad \le -\frac{\eta^2}{32t} + 2ax_0^2 \\
&\qquad - \frac{(y - x_0)^2}{64t}
\end{aligned}
$$
이다. 두 경우의 상한은 모두 $0$ 이상이므로, 모든 $y$에서 피적분함수는 둘의 합 이하이다. 적분하면 $\int_{-\infty}^{\infty} \exp\bigl(-\frac{(y - x_0)^2}{64t}\bigr)\,dy = \sqrt{64\pi t}$이고 $\frac{\sqrt{64\pi t}}{\sqrt{4\pi t}} = 4$이므로
$$
\begin{aligned}
&|u(x, t) - f(x_0)| \\
&\quad \le \frac{\varepsilon}{2} + 4A_0\exp(2ax_0^2) \\
&\qquad\quad \cdot \exp\Bigl(-\frac{\eta^2}{32t}\Bigr)
\end{aligned}
$$
이다. $r > 0$이면 $\exp(-r) \le \frac{1}{r}$이므로([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)와 (4)) 둘째 항은 $128A_0\exp(2ax_0^2)\frac{t}{\eta^2}$ 이하이다. 따라서 $t_1 > 0$이 있어, $128at_1 \le 1$이고 $0 < t < t_1$이면 둘째 항이 $\frac{\varepsilon}{4}$ 이하이다. $t = 0$이면 $|u(x, 0) - f(x_0)| = |f(x) - f(x_0)| \le \frac{\varepsilon}{2}$이다. 그러므로 $|x - x_0| \le \frac{\eta}{2}$, $0 \le t < t_1$이면 $|u(x, t) - u(x_0, 0)| < \varepsilon$이고, $u$는 $(x_0, 0)$에서 연속이다.

**4의 증명.** $t = 0$이면 가정이다. $t > 0$이면 열핵의 적분이 $1$이므로
$$
\begin{aligned}
&M - u(x, t) \\
&\quad = \int_{-\infty}^{\infty} \mathsf{K}_{4\pi t}(x - y) \\
&\qquad\quad \cdot \bigl(M - f(y)\bigr)\,dy
\end{aligned}
$$
이다. $f \le M$이면 피적분함수가 $0$ 이상이고, $M \le f$이면 $0$ 이하이다.

**5의 증명.** 알맞게 감소하는 함수는 유계이므로([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (4)) $a = 0$으로 둔다. 정하는 식은 $(\mathsf{K}_{4\pi t} * f)(x)$이고, [[convolution-on-the-line|ℝ 위의 합성곱]]의 (2)에 의해 $(f * \mathsf{K}_{4\pi t})(x)$와 같다.

**6의 증명.** (i) $|cf + dg| \le (|c|A + |d|B)\exp(ay^2)$이므로 $cf + dg$의 열핵 적분이 정해지고, 이상 (5)에 의해 $G_a$에서 $cu + dv$와 같다. $t = 0$에서는 정의이다. (ii) $y$를 $y - h$로 바꾸는 평행이동으로(복소수값 이상적분의 치환과 부분적분의 (2)의 (i)) 왼쪽은 $\int_{-\infty}^{\infty} \mathsf{K}_{4\pi t}(x + h - y)f(y)\,dy$와 같다. 절댓값을 붙인 적분에도 같은 치환을 쓰면 절대수렴이다. (iii) $y$를 $-y$로 바꾸고(그 항목의 (2)의 (ii)) $\mathsf{K}_{4\pi t}$가 짝함수라는 것을 쓴다.
:::

## 예시와 반례

:::example[뾰족한 골이 있는 초깃값]
$f(x) = |x|$라 합시다. $a > 0$이면 $|y| \le \frac{1}{2a} + \frac{a}{2}y^2$이고 오른쪽은 $\bigl(\frac{1}{2a} + 1\bigr)\exp(ay^2)$ 이하이므로, 아무 양수 $a$로도 가정이 성립하고 $u$는 모든 시각에서 정해집니다. $x = 0$에서는
$$
\begin{aligned}
u(0, t) &= 2\int_0^\infty \frac{y}{\sqrt{4\pi t}}\exp\Bigl(-\frac{y^2}{4t}\Bigr)\,dy \\
&= 2\sqrt{\frac{t}{\pi}}
\end{aligned}
$$
입니다. $y\exp(-\frac{y^2}{4t})$가 $-2t\exp(-\frac{y^2}{4t})$의 도함수이기 때문입니다. 가장 차가웠던 점의 온도가 곧바로 오르기 시작합니다. 시각 $0$부터 $t$까지의 평균 빠르기는 $\frac{2}{\sqrt{\pi t}}$이고, $t$가 $0$에 가까워지면 끝없이 커집니다.
:::

:::example[한계 시각이 있는 초깃값]
$a > 0$이고 $f(y) = \exp(ay^2)$이면 (3)의 등식에 의해 $0 \le t < \frac{1}{4a}$에서
$$
u(x, t) = \frac{1}{\sqrt{1 - 4at}}\exp\Bigl(\frac{ax^2}{1 - 4at}\Bigr)
$$
입니다. 모든 $x$에서 $u(x, t) \ge \frac{1}{\sqrt{1 - 4at}}$이므로, $t$가 $\frac{1}{4a}$에 가까워지면 온도가 어디서나 끝없이 올라갑니다. $t = \frac{1}{4a}$, $x = 0$에서는 피적분함수 $\mathsf{K}_{4\pi t}(-y)\exp(ay^2)$이 양의 상수가 되어 이상적분이 발산합니다. 이 $f$에서는 시각의 범위 $4at < 1$을 넓힐 수 없습니다.
:::

:::counterexample[한 점에서 끊어진 초깃값]
$f(0) = 1$이고 $x \ne 0$이면 $f(x) = 0$이라 합시다. $f$는 연속이 아닙니다. 그래도 같은 식으로 $u$를 정해 봅시다. 한 점에서만 $0$이 아닌 함수의 적분은 $0$이므로 $t > 0$에서 $u = 0$이고, 이것은 열방정식의 해입니다. 그러나 $u(0, 0) = 1$이므로 $u$는 $(0, 0)$에서 연속이 아닙니다. $f$가 연속이라는 가정을 빼면 (2)를 얻을 수 없습니다.
:::

## 확인 질문

:::check[f 가 상수함수이면 열핵 적분은 무엇인가?]
같은 상수입니다. $f = c$이면 (4)를 $M = c$로 두 번 써서 $c \le u \le c$를 얻습니다. 열핵의 적분이 $1$이라는 것과 같은 말입니다. 온도가 어디서나 같으면 열이 흐르지 않습니다.
:::

:::check[(1)에서 f 의 연속은 어디에 쓰이고, (2)에서는 어디에 쓰이는가?]
(1)에서는 피적분함수가 $((x, t), y)$의 함수로 연속이라는 데에만 쓰입니다. 인용한 정리가 그것을 요구합니다. (2)에서는 $x_0$ 가까이의 $f(y)$가 $f(x_0)$에 가깝다는 데에 쓰입니다. 이것이 없으면 평균이 $f(x_0)$에 가까워질 까닭이 없습니다.
:::
