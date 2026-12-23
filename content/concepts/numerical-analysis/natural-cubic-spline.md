---
title: 자연 삼차 스플라인
title_en: Natural Cubic Splines
aliases: [삼차 스플라인, 스플라인 보간, 자연 스플라인, 최소 곡률 성질, cubic spline, natural spline, minimum curvature property]
kind: theorem
field: numerical-analysis
msc: ["41A15", "65D07"]
level: undergrad
summary: "분할의 작은 구간마다 삼차 이하의 다항함수이고 전체에서 이계도함수가 연속인 함수를 삼차 스플라인이라 한다. 양 끝에서 이계도함수가 0 인 삼차 스플라인이 분할의 점에서의 값마다 정확히 하나 있다는 것을 강한 대각우세인 연립방정식으로 증명한다. 같은 값을 갖는 두 번 연속미분가능한 함수 가운데 이계도함수의 제곱의 적분이 가장 작은 것이 이 스플라인이고, 거기서 보간 오차의 어림이 나온다."
requires: [real-number-arithmetic, order-properties-of-reals, real-valued-function, interval, absolute-value, square-root-exists, continuous-function, continuity-of-sum-and-product, derivative, derivative-rules, derivative-and-monotonicity, higher-derivative, continuously-differentiable, rolle-theorem, mean-value-theorem, partition-of-an-interval, mesh-of-a-partition, finite-sum-of-reals, telescoping-sum, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, monotonicity-of-the-integral, additivity-of-the-integral, fundamental-theorem-of-calculus-second-form, integration-by-parts, oriented-integral, polynomial-function, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, interpolation-error-formula, strictly-diagonally-dominant-matrix]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Cubic Spline Interpolation 절, 정의 interpolation_B.tex:38–57, 구간 위의 식 85–139, Natural Spline 소절 141–225, Existence of Interpolants 소절의 정리 683–698과 700–734, 739–754, 자연 스플라인의 예 255–346, Exercises 절 1833–1847, 1939–1951"
    checked: original
    note: "작은 구간 위의 식과 연립방정식을 이계도함수의 값으로 적고, 계수행렬이 강한 대각우세라는 것으로 존재와 유일을 얻으며, 이계도함수의 제곱의 적분이 가장 작다는 것을 부등식으로 증명한다. 이 항목은 연속인 꺾은선 함수를 두 번 적분해 스플라인을 만들고, (4)를 등식으로 적어 등호의 경우를 함께 얻는다. 출처의 연습문제는 1833 줄부터 고정 스플라인을, 1939 줄부터 자연 스플라인을 구한다. 255–346행의 예는 다섯 점의 자연 스플라인을 연립방정식으로 구하고, 예시 '네 점의 자연 삼차 스플라인'과 같은 종류이다. 136–139행은 미지수가 n + 1 개이고 식이 n − 1 개라고 적고, 반례 '양 끝의 조건을 뺀 삼차 스플라인'과 같은 내용이다. 739–754행은 (5)와 견줄 오차의 정리를 고정 스플라인에서 증명 없이 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a < b$이고 $P$는 점이 $x_0, \dots, x_n$인 $[a, b]$의 [[partition-of-an-interval|분할]]이며($n \ge 1$, $x_0 = a$, $x_n = b$) $1 \le i \le n$에서 $h_i = x_i - x_{i-1}$이라 하자. $2$번 미분가능과 $f''$은 [[higher-derivative|고계 도함수]], $\mathcal{P}_3$은 [[polynomial-function|다항함수]], 꺾은선 함수는 [[interpolation-error-formula|보간 오차의 식과 꺾은선 보간]]의 (6), $\operatorname{mesh} P$는 [[mesh-of-a-partition|분할의 메시]]의 것이다. $f$가 $2$번 미분가능하고 $f''$이 연속함수일 때 이 항목에서는 $f$가 **두 번 연속미분가능**하다고 한다.

**삼차 스플라인.** 두 번 연속미분가능한 $s : [a, b] \to \mathbb{R}$가 $P$에 관한 **삼차 스플라인**(cubic spline)인 것은 정확히, $1 \le i \le n$인 모든 $i$에서 $i$번째 작은 구간 $[x_{i-1}, x_i]$ 위에서 $s$와 같은 $\mathcal{P}_3$의 원소가 있을 때이다. 이에 더해 $s''(a) = s''(b) = 0$이면 $s$를 **자연 삼차 스플라인**(natural cubic spline)이라 한다.

다음이 성립한다.

1. (이계도함수의 모양) 두 번 연속미분가능한 $s : [a, b] \to \mathbb{R}$가 삼차 스플라인인 것은 정확히 $s''$이 $P$의 점에서 값이 $s''(x_0), \dots, s''(x_n)$인 꺾은선 함수일 때이다.
2. (이계도함수의 값으로 쓴 식) $s$가 삼차 스플라인이고 $0 \le i \le n$에서 $y_i = s(x_i)$, $M_i = s''(x_i)$라 하자.
   - (i) $x \in [x_{i-1}, x_i]$이면
     $$
     \begin{aligned}
     &s(x) \\
     &= \frac{M_{i-1}(x_i - x)^3}{6h_i} \\
     &\  + \frac{M_i(x - x_{i-1})^3}{6h_i} \\
     &\  + \Bigl(\frac{y_{i-1}}{h_i} - \frac{M_{i-1}h_i}{6}\Bigr) \\
     &\qquad \cdot (x_i - x) \\
     &\  + \Bigl(\frac{y_i}{h_i} - \frac{M_i h_i}{6}\Bigr) \\
     &\qquad \cdot (x - x_{i-1})
     \end{aligned}
     $$
     이다.
   - (ii) $1 \le i \le n - 1$이면
     $$
     \begin{aligned}
     &h_i M_{i-1} + 2(h_i + h_{i+1})M_i \\
     &\quad + h_{i+1}M_{i+1} \\
     &= 6 \cdot \frac{y_{i+1} - y_i}{h_{i+1}} \\
     &\quad - 6 \cdot \frac{y_i - y_{i-1}}{h_i}
     \end{aligned}
     $$
     이다.
3. (존재와 유일) $0$부터 번호가 붙은 실수 $y_0, \dots, y_n$마다, 모든 $i$에서 $s(x_i) = y_i$인 자연 삼차 스플라인 $s$가 정확히 하나 있다. $n = 1$이면 $s$는 두 끝의 값을 잇는 일차 이하의 함수이다.
4. (**최소 곡률 성질**, minimum curvature property) $s$가 (3)의 스플라인이고 $g : [a, b] \to \mathbb{R}$가 두 번 연속미분가능하며 모든 $i$에서 $g(x_i) = y_i$이면
   $$
   \begin{aligned}
   &\int_a^b g''(x)^2\,dx \\
   &\quad = \int_a^b s''(x)^2\,dx \\
   &\qquad + \int_a^b \bigl(g''(x) - s''(x)\bigr)^2\,dx
   \end{aligned}
   $$
   이다. 따라서 $\int_a^b (s'')^2 \le \int_a^b (g'')^2$이고, 등호가 성립하는 것은 정확히 $g = s$일 때이다.
5. (오차의 어림) $f : [a, b] \to \mathbb{R}$가 두 번 연속미분가능하고 $s$가 $y_i = f(x_i)$일 때의 (3)의 스플라인이며 $h = \operatorname{mesh} P$, $E = \sqrt{\int_a^b f''(x)^2\,dx}$이면, 모든 $x \in [a, b]$에서
   $$
   \begin{gathered}
   |f(x) - s(x)| \le \tfrac{1}{2}\,h\sqrt{h}\,E, \\
   |f'(x) - s'(x)| \le \sqrt{h}\,E
   \end{gathered}
   $$
   이다.
:::

:::english
Let $P$ be a partition of $[a, b]$ with points $x_0, \dots, x_n$ ($n \ge 1$) and $h_i = x_i - x_{i-1}$. A function $s$ on $[a, b]$ with continuous second derivative is a **cubic spline** for $P$ if on each $[x_{i-1}, x_i]$ it agrees with an element of $\mathcal{P}_3$; it is a **natural cubic spline** if also $s''(a) = s''(b) = 0$.

1. A function $s$ with continuous second derivative is a cubic spline if and only if $s''$ is the piecewise linear function with values $s''(x_i)$ at the points of $P$.
2. With $y_i = s(x_i)$ and $M_i = s''(x_i)$, the spline is given on $[x_{i-1}, x_i]$ by the displayed formula, and $h_i M_{i-1} + 2(h_i + h_{i+1})M_i + h_{i+1}M_{i+1} = 6\bigl(\frac{y_{i+1} - y_i}{h_{i+1}} - \frac{y_i - y_{i-1}}{h_i}\bigr)$ for $1 \le i \le n - 1$.
3. For all reals $y_0, \dots, y_n$ there is exactly one natural cubic spline $s$ with $s(x_i) = y_i$ for all $i$. For $n = 1$ it is the line through the two points.
4. (**Minimum curvature property**) If $g$ has a continuous second derivative and $g(x_i) = y_i$ for all $i$, then $\int_a^b (g'')^2 = \int_a^b (s'')^2 + \int_a^b (g'' - s'')^2$. Hence $\int_a^b (s'')^2 \le \int_a^b (g'')^2$, with equality only for $g = s$.
5. If $f$ has a continuous second derivative, $s$ interpolates $f$ at the points of $P$, $h = \operatorname{mesh} P$ and $E = \bigl(\int_a^b (f'')^2\bigr)^{1/2}$, then $|f - s| \le \frac{1}{2}h^{3/2}E$ and $|f' - s'| \le h^{1/2}E$ on $[a, b]$.
:::

## 직관

꺾은선 보간은 이어지지만 분할의 점에서 꺾일 수 있습니다. 차수가 높은 다항식 하나로 잇는 대신, 칸마다 삼차식을 쓰고 이웃한 칸이 만나는 점에서 값과 기울기와 이계도함수가 모두 이어지게 하면 눈으로 보기에 매끄러운 곡선이 됩니다.

알 수 없는 것을 이계도함수의 값 $M_i$로 잡으면 셈이 간단해집니다. 삼차식의 이계도함수는 일차식이므로 $s''$은 꺾은선 함수이고 $M_i$로 정해집니다. 칸마다 두 끝의 값도 정해져 있으니 식이 하나로 나오고, 남은 조건은 기울기가 이어진다는 것뿐입니다. 그것이 (2)의 (ii)입니다. $M_i$에 곱해진 수가 양옆의 수를 합한 것의 두 배이므로 연립방정식은 언제나 풀립니다.

(4)는 자연 스플라인이 주어진 점을 지나면서 $\int (g'')^2$을 가장 작게 하는 함수라는 말입니다. 양 끝에서 이계도함수가 $0$이라는 조건은 부분적분에서 양 끝의 항을 없애는 데 쓰입니다.

## 증명

:::idea
원하는 값 $M_i$를 연립방정식으로 먼저 구하고, 그 값의 꺾은선 함수를 두 번 적분합니다. 최소 곡률은 $s''$과 $g'' - s''$의 곱의 적분이 $0$이라는 것을 칸마다의 부분적분으로 보입니다.
:::

:::hint
작은 구간에서 이계도함수가 같은 두 함수의 차는 일차 이하의 함수입니다. 두 끝의 값도 같으면 두 함수는 같습니다.
:::

:::hint
(4)에서는 $e = g - s$가 분할의 점마다 $0$이라는 것과 $s''$의 도함수가 칸마다 상수라는 것을 쓰세요.
:::

:::proof
**보조 사실.** $c < d$이고 $u : [c, d] \to \mathbb{R}$가 $2$번 미분가능하며 $u'' = 0$이면 $u$는 $\alpha x + \beta$ 꼴이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $u'$은 상수 $\alpha$이고, 다시 $u - \alpha x$의 도함수가 $0$이므로 이것도 상수이다. 이에 더해 $u(c) = u(d) = 0$이면 $\alpha(d - c) = 0$이어서 $u = 0$이다. 함수를 작은 구간으로 제한해도 그 구간에서의 도함수는 원래의 도함수의 제한이다(고계 도함수의 (5)).

**1의 증명.** $s$가 삼차 스플라인이면 $[x_{i-1}, x_i]$에서 $s$는 어떤 $p \in \mathcal{P}_3$와 같고, 고계 도함수의 (8)에 의해 $p''$은 $\alpha x + \beta$ 꼴이므로 $s''$도 이 구간에서 그렇다. 두 끝의 값이 $s''(x_{i-1})$, $s''(x_i)$이므로 $s''$은 꺾은선 함수의 식을 만족한다. 거꾸로 $s''$이 꺾은선 함수이면 $[x_{i-1}, x_i]$에서 $s''(x) = \alpha x + \beta$인 $\alpha$, $\beta$가 있다. $p(x) = \frac{\alpha}{6}x^3 + \frac{\beta}{2}x^2$의 이계도함수가 이것과 같으므로 보조 사실에 의해 $s - p$는 일차 이하의 함수이고, $s$는 이 구간에서 $\mathcal{P}_3$의 원소와 같다.

**2의 증명.** (i) 오른쪽의 식으로 정한 함수를 $c_i$라 하자. $c_i''(x) = \bigl(M_{i-1}(x_i - x) + M_i(x - x_{i-1})\bigr)/h_i$이고, (1)에 의해 이것은 $[x_{i-1}, x_i]$에서 $s''(x)$와 같다. 또
$$
\begin{aligned}
&c_i(x_{i-1}) \\
&= \frac{M_{i-1}h_i^2}{6} + y_{i-1} - \frac{M_{i-1}h_i^2}{6} \\
&= y_{i-1}
\end{aligned}
$$
이고 같은 셈으로 $c_i(x_i) = y_i$이다. 보조 사실을 $s - c_i$에 쓰면 $s = c_i$이다.

(ii) $\delta_i = (y_i - y_{i-1})/h_i$로 쓴다. $c_i$를 미분하면
$$
\begin{aligned}
c_i'(x) &= \frac{M_i(x - x_{i-1})^2}{2h_i} \\
&\quad - \frac{M_{i-1}(x_i - x)^2}{2h_i} \\
&\quad + \delta_i - \frac{(M_i - M_{i-1})h_i}{6}
\end{aligned}
$$
이므로
$$
\begin{aligned}
c_i'(x_i) &= \delta_i + \frac{h_i(M_{i-1} + 2M_i)}{6}, \\
c_{i+1}'(x_i) &= \delta_{i+1} \\
&\quad - \frac{h_{i+1}(2M_i + M_{i+1})}{6}
\end{aligned}
$$
이다. $s$를 $[x_{i-1}, x_i]$와 $[x_i, x_{i+1}]$로 제한한 함수의 $x_i$에서의 미분계수는 모두 $s'(x_i)$이므로([[derivative|미분계수와 도함수]]의 (2)) 두 수는 같다. $6$을 곱해 정리하면 (ii)이다.

**3의 증명.** $M_0 = M_n = 0$이고 $1 \le i \le n - 1$에서 (2)의 (ii)를 만족하는 $M_0, \dots, M_n$이 정확히 하나 있음을 먼저 보인다. $n = 1$이면 식이 없고 $M_0 = M_1 = 0$이다. $n \ge 2$이면 $M_1, \dots, M_{n-1}$에 관한 식 $n - 1$개이고, 계수행렬은 $i$번째 행의 대각성분이 $2(h_i + h_{i+1})$이고 대각성분이 아닌 $0$이 아닌 성분은 많아야 $h_i$와 $h_{i+1}$이다. 나머지 성분의 절댓값의 합이 $h_i + h_{i+1}$ 이하이므로 이 행렬은 강한 대각우세이고, [[strictly-diagonally-dominant-matrix|대각우세 행렬과 게르슈고린 원판]]의 (2)에 의해 해가 정확히 하나 있다.

(유일) 두 자연 삼차 스플라인의 값이 모든 $x_i$에서 $y_i$이면, 두 함수의 이계도함수의 값은 (2)의 (ii)와 $M_0 = M_n = 0$을 만족하므로 서로 같다. (2)의 (i)에 의해 두 함수는 같다.

(존재) 위에서 얻은 $M_0, \dots, M_n$을 값으로 하는 꺾은선 함수를 $m : [a, b] \to \mathbb{R}$라 하자. $m$은 연속함수이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $G' = m$인 $G : [a, b] \to \mathbb{R}$가 있고, $G$도 연속함수이므로 $S' = G$인 $S$가 있다. 실수 $\alpha$, $\beta$에 대하여 $s(x) = S(x) + \alpha x + \beta$로 정한 함수는 $s'' = m$이므로 두 번 연속미분가능하고 (1)에 의해 삼차 스플라인이며, $m(a) = m(b) = 0$이므로 자연 삼차 스플라인이다. $a \ne b$이므로 $s(a) = y_0$, $s(b) = y_n$이 되도록 $\alpha$, $\beta$를 정할 수 있다. $w_i = s(x_i) - y_i$라 하면 $w_0 = w_n = 0$이다. $1 \le i \le n - 1$에서 $s$가 만족하는 (2)의 (ii)와 $M_i$를 정한 식은 왼쪽이 같으므로, 오른쪽을 빼면
$$
\frac{w_{i+1} - w_i}{h_{i+1}} = \frac{w_i - w_{i-1}}{h_i}
$$
이다. 이 비는 모든 $i$에서 같은 수 $\rho$이고, $w_i - w_{i-1} = \rho h_i$를 모두 더하면([[telescoping-sum|망원 합]]의 (1), 구간의 분할의 (7)) $0 = w_n - w_0 = \rho(b - a)$이므로 $\rho = 0$이다. 따라서 모든 $w_i = 0$이다. $n = 1$이면 $m = 0$이므로 보조 사실에 의해 $s$는 일차 이하의 함수이다.

**4의 증명.** $e = g - s$라 하면 $e$는 두 번 연속미분가능하고 모든 $i$에서 $e(x_i) = 0$이다. $(g'')^2 = (s'')^2 + (e'')^2 + 2s''e''$이고 모두 연속함수이므로 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $\int_a^b s''e'' = 0$을 보이면 된다. $[x_{i-1}, x_i]$에서 $s''$은 기울기가 $\sigma_i = (M_i - M_{i-1})/h_i$인 일차 이하의 함수이므로 [[integration-by-parts|부분적분]]의 (1)에 의해
$$
\begin{aligned}
&\int_{x_{i-1}}^{x_i} s''e'' \\
&\quad = M_i e'(x_i) - M_{i-1}e'(x_{i-1}) \\
&\qquad - \sigma_i \int_{x_{i-1}}^{x_i} e'
\end{aligned}
$$
이다. 같은 (1)에서 한 함수를 상수 $1$로 두면 $\int_{x_{i-1}}^{x_i} e' = e(x_i) - e(x_{i-1}) = 0$이다. [[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)과 망원 합의 (1)에 의해 모두 더하면 $M_n e'(b) - M_0 e'(a) = 0$이다.

부등식은 $(e'')^2 \ge 0$에서 나온다([[monotonicity-of-the-integral|적분의 단조성]]의 (4)). 등호가 성립하면 $\int_a^b (e'')^2 = 0$이다. $H(x) = \int_a^x (e'')^2$은 $H' = (e'')^2 \ge 0$이므로 단조증가이고 $H(a) = H(b) = 0$이므로 $H = 0$이며, 따라서 $(e'')^2 = H' = 0$이다. 보조 사실에 의해 $e$는 일차 이하의 함수이고 $e(a) = e(b) = 0$이므로 $e = 0$, 곧 $g = s$이다. 거꾸로 $g = s$이면 등호가 성립한다.

**5의 증명.** 먼저 $c \le d$가 $[a, b]$의 원소이고 $u : [a, b] \to \mathbb{R}$가 연속함수이면
$$
\Bigl(\int_c^d u\Bigr)^2 \le (d - c)\int_c^d u^2
$$
이다. $c = d$이면 양쪽이 $0$이다. $c < d$이면 $\kappa = \frac{1}{d - c}\int_c^d u$로 두어
$$
\begin{aligned}
0 &\le \int_c^d (u - \kappa)^2 \\
&= \int_c^d u^2 - (d - c)\kappa^2
\end{aligned}
$$
에서 얻는다.

$e = f - s$라 하면 (4)를 $g = f$로 써서 $\int_a^b (e'')^2 \le E^2$이다. $x \in [x_{i-1}, x_i]$라 하자. $e(x_{i-1}) = e(x_i) = 0$이므로 [[rolle-theorem|롤의 정리]]에 의해 $e'(\xi) = 0$인 $\xi \in (x_{i-1}, x_i)$가 있다. $[x_{i-1}, x_i]$의 모든 $z$에서 $e'(z) = e'(z) - e'(\xi)$는 $\xi$와 $z$ 사이의 $e''$의 적분이거나 그 음수이고 두 점의 거리는 $h$ 이하이므로, 위의 부등식에 의해 $|e'(z)| \le \sqrt{h}\,E$이다. 이것이 둘째 어림이다. $x_{i-1}$과 $x_i$ 가운데 $x$에 가까운 것을 $q$라 하면 $|x - q| \le h/2$이고 $e(q) = 0$이다. $x = q$이면 $e(x) = 0$이고, 아니면 [[mean-value-theorem|평균값 정리]]에 의해 $x$와 $q$ 사이의 어떤 $z$에서 $|e(x)| = |e'(z)|\,|x - q| \le \sqrt{h}\,E \cdot \frac{h}{2}$이다.
:::

## 예시와 반례

:::example[네 점의 자연 삼차 스플라인]
분할의 점이 $0$, $2$, $3$, $5$이고 값이 $0$, $5$, $0$, $5$라 합니다. $h_1 = 2$, $h_2 = 1$, $h_3 = 2$이고 (2)의 (ii)는
$$
\begin{aligned}
6M_1 + M_2 &= 6\Bigl(-5 - \frac{5}{2}\Bigr) = -45, \\
M_1 + 6M_2 &= 6\Bigl(\frac{5}{2} + 5\Bigr) = 45
\end{aligned}
$$
입니다. 해는 $M_1 = -9$, $M_2 = 9$이고, 첫째 칸에서 $s(x) = -\frac{3}{4}x^3 + \frac{11}{2}x$입니다. $s(2) = -6 + 11 = 5$이고 $s''(2) = -9$입니다. 둘째 칸에서는 $s(x) = 3x^3 - \frac{45}{2}x^2 + \frac{101}{2}x - 30$이고 $s(3) = 0$입니다. $x = 2$에서 두 식의 도함수는 모두 $-\frac{7}{2}$입니다.
:::

:::example[같은 네 점을 지나는 삼차 다항식과의 비교]
앞의 예의 네 점을 지나는 $\mathcal{P}_3$의 원소는 $g(x) = x^3 - \frac{15}{2}x^2 + \frac{27}{2}x$입니다. $g''(x) = 6x - 15$이므로 $\int_0^5 (g'')^2 = 375$입니다. 스플라인에서는 $s''$이 점에서 값이 $0$, $-9$, $9$, $0$인 꺾은선 함수이므로
$$
\begin{aligned}
\int_0^5 (s'')^2 &= \frac{2 \cdot 81}{3} + \frac{1 \cdot 81}{3} + \frac{2 \cdot 81}{3} \\
&= 135
\end{aligned}
$$
입니다. (4)의 부등식과 맞습니다. $g$도 이 분할에 관한 삼차 스플라인이지만 $g''(0) = -15$이므로 자연 삼차 스플라인이 아닙니다.
:::

:::counterexample[양 끝의 조건을 뺀 삼차 스플라인]
$n = 1$이고 $[a, b] = [0, 1]$이면 삼차 스플라인은 $\mathcal{P}_3$의 원소를 제한한 것 전체입니다. $c\,x(1 - x)$는 모든 실수 $c$에서 두 끝의 값이 $0$입니다. $s''(a) = s''(b) = 0$ 같은 조건이 없으면 값만으로 스플라인이 하나로 정해지지 않습니다.
:::

:::counterexample[이차함수를 자연 스플라인으로 보간할 때]
$f(x) = x^2$은 $\mathcal{P}_3$의 원소이지만 $f$의 자연 삼차 스플라인 보간은 $f$가 아닙니다. $f'' = 2$여서 양 끝의 조건을 만족하지 않기 때문입니다. 예를 들어 $n = 1$이면 $s$는 두 끝을 잇는 일차 이하의 함수입니다. 다항식 보간과 달리 이 보간은 차수가 $2$나 $3$인 다항함수를 바꿀 수 있습니다.
:::

## 확인 질문

:::check[일차함수를 자연 삼차 스플라인으로 보간하면 무엇이 나오는가?]
그 일차함수 자신입니다. 이계도함수가 $0$이므로 자연 삼차 스플라인의 조건을 만족하고, (3)의 유일에 의해 답은 이것뿐입니다. (2)의 (ii)의 오른쪽도 모두 $0$이어서 모든 $M_i = 0$입니다.
:::

:::check[분할의 점 하나에서 값만 바꾸면 스플라인은 그 근처에서만 바뀌는가?]
그렇지 않을 수 있습니다. 분할의 점 $0$, $1$, $2$, $3$에서 값이 모두 $0$이면 $s = 0$입니다. $1$에서의 값만 $5$로 바꾸면 식은 $4M_1 + M_2 = -60$, $M_1 + 4M_2 = 30$이고 해는 $M_1 = -18$, $M_2 = 12$입니다. $M_2 \ne 0$이므로 $s$는 $[2, 3]$에서도 $0$이 아닙니다. 꺾은선 보간이라면 $[2, 3]$에서 그대로입니다.
:::
