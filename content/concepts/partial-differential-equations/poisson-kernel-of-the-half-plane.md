---
title: 반평면의 푸아송 핵
title_en: The Poisson Kernel of the Half-Plane
aliases: [위쪽 반평면의 푸아송 핵, 반평면의 푸아송 적분, 반평면의 디리클레 문제, Poisson kernel for the upper half-plane, Poisson integral on the half-plane, Dirichlet problem in the half-plane]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "31A10", "35J05"]
level: undergrad
summary: "함수 y/(π(s² + y²))는 s 에 대한 이상적분이 1 이고 (s, y)의 조화함수이다. 실수 전체에서 연속이고 유계인 함수를 이 핵으로 평균하면 위쪽 반평면에서 조화이고 경계인 직선까지 연속이며 거기서 주어진 값을 갖는 함수를 얻는다."
requires: [euclidean-metric-on-rn, mean-value-property-of-harmonic-functions, improper-integral-of-complex-valued-function, poisson-kernel, integral-of-inverse-powers-of-one-plus-square, change-of-variables-in-improper-integrals, p-integrals, partial-derivatives-of-improper-parameter-integrals, partial-differential-equation, harmonic-function-in-rn, dirichlet-problem-on-a-disc]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "7.2절의 Exercise 7.2.6 (p.176); 7.3절의 Exercise 7.3.10 a) (p.187)"
    checked: original
    note: "유계인 연속함수 f 에 대해 (4)의 적분과 y = 0 에서의 값 f(x)로 정한 함수가 위쪽 반평면에서 조화이고 닫힌 반평면에서 연속임을 보이라는 연습문제이다. Exercise 7.3.10 a)는 직선의 유한 개의 점을 뺀 곳에서 경계값이 같고 차가 유계이면 두 해가 같다는 것이다. 반례 '끊어진 경계값에서 경계로 다가가기'의 f 처럼 한 점에서 끊어진 경계값이 거기에 들어 있다."
  - ref: arcozzi-functional-analysis
    loc: "1.5절 The Dirichlet problem for the Laplace equation in the upper half plane, 식 (1.5.4), Proposition 1.4 와 증명 (pp.23–26); 1.7절 Herglotz representation, Remark 1.1, 식 (1.7.2) (p.31)"
    checked: original
    note: "핵은 1/π 을 넣은 같은 식이고, 양수인 것과 적분이 1 인 것, 0 에서 떨어진 곳에서 0 으로 고르게 가는 것, 조화인 것을 성질 (i)–(iii)으로 적는다. 경계에서 연속이라는 증명은 U(x + iy)와 U(x₀ + iy)의 차, U(x₀ + iy)와 f(x₀)의 차를 나누어 어림한다. (6)은 두 차를 한 번에 어림한다. 출처는 f 가 복소수값인 경우를 다룬다. 식 (1.7.2)는 핵이 1/(πy) 이하라는 것에서 유한 측도의 푸아송 적분을 전체 측도를 πy 로 나눈 값으로 누른다. 확인 질문 'f 가 |s| > 1 인 곳에서 0 이면, 높이 y 가 커질 때 u(x, y)는 어떻게 되는가?'의 어림과 같다."
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet Problem on the Half Space 소절 (laplace.tex:1995–2297), 무한대에서 0 인 경계값에 대한 정리의 증명의 첫 단계 (2320–2338)"
    checked: original
    note: "ℝⁿ 의 반공간에서 그린 함수의 경계에서의 미분계수로 핵을 얻는다. n = 2 이면 (1)의 핵과 같다. 경계값이 Lᵖ 인 경우를 함께 다루며, 연속이고 유계인 경계값에서는 경계까지 연속으로 넓혀진다고 진술한다. 2320행부터의 증명은 콤팩트 집합 밖에서 0 인 경계값의 푸아송 적분이 높이가 커질 때 고르게 0 으로 간다는 것을 핵의 최댓값으로 어림한다."
  - ref: laugesen-harmonic-analysis
    loc: "15장의 Example 15.5 (p.90), Connection to PDEs, 1 (p.93)"
    checked: original
    note: "ℝᵈ 위의 적분가능한 함수의 푸아송 적분이 반공간의 라플라스 방정식을 푼다고 적고, 푸리에 변환을 적분 안에서 미분해 보인다. Example 15.5 는 핵을 한 함수의 크기를 바꾼 것으로 적고 적분이 1 이라는 것을 푸리에 변환의 0 에서의 값으로 얻는다. 경계값은 르베그 적분의 뜻으로 읽는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$의 점을 $(x, y)$로 쓰고 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 조화함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]], $\mathbb{R}$ 위의 이상적분과 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. $G = \{(x, y) : y > 0\}$, $E = \{(x, y) : y \ge 0\}$라 하자. $G$는 $\mathbb{R}^2$의 열린집합이다.

**반평면의 푸아송 핵.** $y$가 양수일 때 함수 $\mathfrak{q}_y : \mathbb{R} \to \mathbb{R}$를
$$
\mathfrak{q}_y(s) = \frac{y}{\pi(s^2 + y^2)}
$$
로 정하고, 이 함수들을 **반평면의 푸아송 핵**이라 한다. $1/\pi$은 핵에 넣는다. $y = 0$에서는 핵을 정하지 않는다.

다음이 성립한다. $y$는 양수이다.

1. (기본 성질) $\mathfrak{q}_y$는 연속이고 $\mathfrak{q}_y(-s) = \mathfrak{q}_y(s)$이며 모든 실수 $s$에서
   $$
   0 < \mathfrak{q}_y(s) \le \frac{1}{\pi y}
   $$
   이다. 또 $\mathfrak{q}_y(s) = y^{-1}\,\mathfrak{q}_1(y^{-1}s)$이다.
2. (적분) $\mathfrak{q}_y$의 $\mathbb{R}$ 위의 이상적분은 수렴하고 그 값은 $1$이다. $\delta$가 양수이면
   $$
   0 \le 1 - \int_{-\delta}^{\delta}\mathfrak{q}_y(s)\,ds \le \frac{2y}{\pi\delta}
   $$
   이다.
3. (조화함수) $(x, y)$에서의 값이 $\mathfrak{q}_y(x)$인 함수 $k : G \to \mathbb{R}$는 조화함수이다. $\rho = \sqrt{x^2 + y^2}$로 쓰면 그 이계까지의 편도함수는
   $$
   \begin{aligned}
   \partial_1 k &= -\frac{2xy}{\pi\rho^4}, \\
   \partial_2 k &= \frac{x^2 - y^2}{\pi\rho^4}, \\
   \partial_1\partial_1 k &= \frac{2y(3x^2 - y^2)}{\pi\rho^6}, \\
   \partial_2\partial_1 k &= \partial_1\partial_2 k = \frac{2x(3y^2 - x^2)}{\pi\rho^6}, \\
   \partial_2\partial_2 k &= -\partial_1\partial_1 k
   \end{aligned}
   $$
   이다.

(4)–(6)에서 $f : \mathbb{R} \to \mathbb{R}$는 연속이고 유계이다.

4. (푸아송 적분) $(x, y) \in G$이면 $s$에서의 값이 $\mathfrak{q}_y(x - s)f(s)$인 함수의 $\mathbb{R}$ 위의 이상적분은 절대수렴한다. $E$ 위의 함수 $u$를
   $$
   \begin{aligned}
   &u(x, y) \\
   &\ = \int_{-\infty}^{\infty}\mathfrak{q}_y(x - s)f(s)\,ds \\
   &\qquad (y > 0), \\
   &u(x, 0) = f(x)
   \end{aligned}
   $$
   로 정하면, $u : E \to \mathbb{R}$는 연속이고 $G$에서 조화이다. 이 $u$를 $f$의 **반평면의 푸아송 적분**이라 한다.
5. (값의 범위) 실수 $\beta_1$, $\beta_2$가 $\mathbb{R}$에서 $\beta_1 \le f \le \beta_2$를 만족하면 $E$에서 $\beta_1 \le u \le \beta_2$이다.
6. (경계에 가까운 곳의 어림) $x_0$은 실수, $\delta$는 양수이고, $\omega$, $B$는 $|t - x_0| \le 2\delta$인 모든 실수 $t$에서 $|f(t) - f(x_0)| \le \omega$이고 $\mathbb{R}$에서 $|f| \le B$인 실수라 하자. $|x - x_0| \le \delta$이고 $y > 0$이면
   $$
   |u(x, y) - f(x_0)| \le \omega + \frac{4By}{\pi\delta}
   $$
   이다.

[[poisson-kernel|원판의 푸아송 핵]] $\mathfrak{p}_r$는 $1/(2\pi)$을 넣지 않은 핵이다. $\mathfrak{q}_y$에는 $1/\pi$이 들어 있어 (4)의 적분 앞에 따로 곱하는 수가 없다.
:::

:::english
Write points of $\mathbb{R}^2$ as $(x, y)$, and let $G = \{y > 0\}$ and $E = \{y \ge 0\}$. For $y > 0$ define the Poisson kernel of the half-plane by $\mathfrak{q}_y(s) = \dfrac{y}{\pi(s^2 + y^2)}$ for real $s$. The factor $1/\pi$ is part of the kernel, and no kernel is defined for $y = 0$. Let $y > 0$.

1. (Basic properties) $\mathfrak{q}_y$ is continuous and even, $0 < \mathfrak{q}_y(s) \le 1/(\pi y)$, and $\mathfrak{q}_y(s) = y^{-1}\mathfrak{q}_1(y^{-1}s)$.
2. (Integral) The improper integral of $\mathfrak{q}_y$ over $\mathbb{R}$ converges to $1$, and $0 \le 1 - \int_{-\delta}^{\delta}\mathfrak{q}_y \le 2y/(\pi\delta)$ for $\delta > 0$.
3. (Harmonic) The function $k(x, y) = \mathfrak{q}_y(x)$ is harmonic on $G$. With $\rho = \sqrt{x^2 + y^2}$, $\partial_1 k = -2xy/(\pi\rho^4)$, $\partial_2 k = (x^2 - y^2)/(\pi\rho^4)$, $\partial_1\partial_1 k = 2y(3x^2 - y^2)/(\pi\rho^6) = -\partial_2\partial_2 k$ and $\partial_1\partial_2 k = \partial_2\partial_1 k = 2x(3y^2 - x^2)/(\pi\rho^6)$.

In (4)–(6), $f : \mathbb{R} \to \mathbb{R}$ is continuous and bounded.

4. (Poisson integral) For $(x, y) \in G$ the integral $u(x, y) = \int_{-\infty}^{\infty}\mathfrak{q}_y(x - s)f(s)\,ds$ converges absolutely. With $u(x, 0) = f(x)$ the function $u : E \to \mathbb{R}$ is continuous, and it is harmonic in $G$. It is called the Poisson integral of $f$ on the half-plane.
5. (Range) If $\beta_1 \le f \le \beta_2$ on $\mathbb{R}$, then $\beta_1 \le u \le \beta_2$ on $E$.
6. (Estimate near the boundary) Let $x_0$ be real, $\delta > 0$, $|f(t) - f(x_0)| \le \omega$ whenever $|t - x_0| \le 2\delta$, and $|f| \le B$. If $|x - x_0| \le \delta$ and $y > 0$, then $|u(x, y) - f(x_0)| \le \omega + 4By/(\pi\delta)$.

The kernel $\mathfrak{p}_r$ of the disc does not contain the factor $1/(2\pi)$, whereas $\mathfrak{q}_y$ contains $1/\pi$.
:::

## 직관

경계가 직선인 영역에서도 원판에서처럼 경계값을 평균해 조화함수를 만듭니다. 점 $(x, y)$에서 경계를 바라보면 바로 아래의 점 $(x, 0)$이 가장 가깝습니다. 그래서 $s = x$에 가까운 값에 큰 무게를 줍니다. 무게 $\mathfrak{q}_y(x - s)$는 높이 $y$를 두 점 $(x, y)$와 $(s, 0)$ 사이의 거리의 제곱과 $\pi$로 나눈 것입니다.

높이 $y$는 무게가 퍼진 정도입니다. (1)의 $\mathfrak{q}_y(s) = y^{-1}\mathfrak{q}_1(y^{-1}s)$는 $\mathfrak{q}_1$의 그래프를 가로로 $y$배, 세로로 $1/y$배 한 것이 $\mathfrak{q}_y$의 그래프라는 뜻입니다. 전체 무게는 늘 $1$이고, $y$가 $0$에 가까워지면 무게가 $s = 0$ 가까이에 모입니다. 그래서 평균이 $f(x)$에 가까워집니다. 이때 쓰이는 것은 $f$가 그 점에서 연속이라는 것, 그리고 멀리 있는 값이 유계라서 작은 무게로 누를 수 있다는 것입니다.

핵이 조화라는 것은 우연이 아닙니다. $\ln\lVert(x, y)\rVert$은 원점을 뺀 평면에서 조화이고, 그것을 $y$로 편미분한 $y/(x^2 + y^2)$도 조화입니다. 적분은 이 함수를 옆으로 옮긴 것들을 모으는 일이므로 결과도 조화입니다. 다만 적분 구간이 유계가 아니므로, 적분 안에서 편미분해도 되는지를 따로 확인해야 합니다.

## 증명

:::idea
핵의 이계까지의 편도함수를 거리의 제곱의 역수로 누릅니다. 그러면 점 가까이에서 하나의 함수 $C(1 + s^2)^{-1}$로 지배되어 이상적분 안에서 편미분할 수 있습니다. 경계에서의 연속은 무게가 $1$이고 $0$ 가까이에 모인다는 것에서 나옵니다.
:::

:::hint
(2)의 꼬리에서는 $s^2 + y^2 \ge s^2$를 쓰세요.
:::

:::hint
(6)에서는 적분 변수를 바꾸어 $u(x, y) - f(x_0) = \int_{-\infty}^{\infty}\mathfrak{q}_y(s)(f(x - s) - f(x_0))\,ds$로 쓰고 $|s| \le \delta$인 곳과 나머지를 나누세요.
:::

:::proof
**1의 증명.** $s^2 + y^2 \ge y^2 > 0$에서 연속과 부등식이 나온다. 나머지는 식에 넣어 확인한다.

**2의 증명.** $a = y^{-2}$로 두면 $\mathfrak{q}_y(s) = (\pi y)^{-1}(1 + as^2)^{-1}$이다. [[integral-of-inverse-powers-of-one-plus-square|1 + t²의 음의 거듭제곱의 이상적분]]의 (1)과 (2)에서 $n = 1$로 두면 $[0, \infty)$ 위의 $(1 + as^2)^{-1}$의 이상적분은 $y\pi/2$로 수렴하므로 $\int_0^\infty \mathfrak{q}_y = 1/2$이다. $\mathfrak{q}_y$는 짝함수이므로 [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 (6)에 의해 $\int_{-\infty}^0 \mathfrak{q}_y = 1/2$이고, 합은 $1$이다.

$\delta > 0$이라 하자. 구간을 나누고(복소수값 함수의 이상적분의 (7)) 짝함수라는 것을 쓰면
$$
\begin{aligned}
1 - \int_{-\delta}^{\delta}\mathfrak{q}_y &= 2\int_\delta^\infty \frac{y}{\pi(s^2 + y^2)}\,ds \\
&\le 2\int_\delta^\infty \frac{y}{\pi s^2}\,ds = \frac{2y}{\pi\delta}
\end{aligned}
$$
이다. 마지막은 [[p-integrals|p-적분]]의 (1)이고, 왼쪽은 $0$ 이상이다.

**3의 증명.** $(x, y) \in G$에서 $\rho = \sqrt{x^2 + y^2}$이라 하고 $k(x, y) = \mathfrak{q}_y(x)$라 하자. $k$는 분모가 $0$이 아닌 유리식이므로 이계까지의 편도함수가 모두 있고 연속이다. 계산하면
$$
\begin{aligned}
\partial_1 k &= -\frac{2xy}{\pi\rho^4}, \\
\partial_2 k &= \frac{x^2 - y^2}{\pi\rho^4}, \\
\partial_1\partial_1 k &= \frac{2y(3x^2 - y^2)}{\pi\rho^6}, \\
\partial_2\partial_1 k &= \partial_1\partial_2 k = \frac{2x(3y^2 - x^2)}{\pi\rho^6}, \\
\partial_2\partial_2 k &= -\partial_1\partial_1 k
\end{aligned}
$$
이다. 따라서 $k$는 조화함수이다. 나중을 위해 크기를 적어 둔다. $2|xy| \le \rho^2$, $|x^2 - y^2| \le \rho^2$이고 $|x|, |y| \le \rho$이므로
$$
\begin{gathered}
|k| = \frac{y}{\pi\rho^2}, \quad |\partial_j k| \le \frac{1}{\pi\rho^2}, \\
|\partial_i\partial_j k| \le \frac{6}{\pi\rho^3}
\end{gathered}
$$
이다($i, j = 1, 2$).

**4의 증명: $G$에서 조화.** 실수 $s$를 고정하면 $(x, y) \in G$에서의 값이 $K^s(x, y) = k(x - s, y)f(s)$인 함수는 조화함수 $k$를 옮기고 상수를 곱한 것이므로 조화함수이다. $|f| \le B$라 하고, $M$, $\tau$, $T$는 $0 < \tau < T$인 양수라 하자. $|x| < M$, $\tau < y < T$이고 $s$가 실수일 때 $\rho^2 = (x - s)^2 + y^2 \ge (x - s)^2 + \tau^2$이다. $s^2 \le 2(x - s)^2 + 2M^2$이므로
$$
\begin{aligned}
1 + s^2 &\le 2(x - s)^2 + 2M^2 + 1 \\
&\le c\rho^2, \\
c &= 2 + \frac{2M^2 + 1}{\tau^2}
\end{aligned}
$$
이다. $\rho \ge \tau$이므로 3의 증명의 어림에 의해 $K^s$와 그 이계까지의 편도함수의 절댓값은 모두
$$
\begin{gathered}
\frac{cBC}{1 + s^2}, \quad C = \max\Bigl\{\frac{T}{\pi}, \frac{1}{\pi}, \frac{6}{\pi\tau}\Bigr\}
\end{gathered}
$$
이하이다. $(1 + s^2)^{-1} = \pi\,\mathfrak{q}_1(s)$의 $\mathbb{R}$ 위의 이상적분은 (2)에 의해 수렴한다. 이런 열린집합들은 $G$를 덮으므로 [[partial-derivatives-of-improper-parameter-integrals|이상적분으로 정한 함수의 편도함수]]의 (1)에 의해, $K^s$와 그 이계까지의 편도함수는 $((x, y), s)$의 함수로 $G$에서 국소적으로 지배된다. $f$가 연속이므로 이 함수들은 $G \times \mathbb{R}$에서 연속이다. 그 항목의 (3)에 의해 (4)의 이상적분은 절대수렴하고, (6)을 길이가 $2$ 이하인 번호 열 전체의 목록과 라플라스 방정식에 쓰면 $u$는 $G$에서 조화이다([[partial-differential-equation|편미분방정식과 고전적 해]]의 (5)의 (iii)).

**적분 변수 바꾸기.** $(x, y) \in G$이고 $c_0$이 실수라 하자. 이상적분의 치환의 (6)을 $m = -1$로 두 반직선 $(-\infty, x]$와 $(-\infty, 0]$에 한 번씩 쓰면, 절대수렴하는 (4)의 이상적분은 $\int_{-\infty}^{\infty}\mathfrak{q}_y(s)f(x - s)\,ds$와 같다. (2)에 의해
$$
\begin{aligned}
&u(x, y) - c_0 \\
&\quad = \int_{-\infty}^{\infty}\mathfrak{q}_y(s)\bigl(f(x - s) - c_0\bigr)\,ds
\end{aligned}
$$
이다.

**5의 증명.** $y = 0$이면 가정이다. $y > 0$이면 위의 식에서 $c_0 = \beta_1$로 두면 피적분함수가 $0$ 이상이므로 $u(x, y) \ge \beta_1$이다. $c_0 = \beta_2$로 두면 $0$ 이하이므로 $u(x, y) \le \beta_2$이다.

**6의 증명.** $|x - x_0| \le \delta$라 하고 $c_0 = f(x_0)$으로 두자. $|s| \le \delta$이면 $|(x - s) - x_0| \le 2\delta$이므로 $|f(x - s) - f(x_0)| \le \omega$이고, 모든 $s$에서 $|f(x - s) - f(x_0)| \le 2B$이다. 구간을 셋으로 나누면 (2)에 의해
$$
\begin{aligned}
&|u(x, y) - f(x_0)| \\
&\quad \le \omega\int_{-\delta}^{\delta}\mathfrak{q}_y + 2B\Bigl(1 - \int_{-\delta}^{\delta}\mathfrak{q}_y\Bigr) \\
&\quad \le \omega + \frac{4By}{\pi\delta}
\end{aligned}
$$
이다.

**4의 증명: $E$에서 연속.** $G$는 열린집합이고 $u$는 $G$에서 조화이므로 $G$의 점에서 연속이다. $x_0$이 실수이고 $\varepsilon > 0$이라 하자. $f$는 $x_0$에서 연속이므로 $|t - x_0| \le 2\delta$일 때 $|f(t) - f(x_0)| \le \varepsilon/2$인 양수 $\delta$가 있다. $|f| \le B$인 양수 $B$를 잡고 $\eta = \min\{\delta,\ \pi\delta\varepsilon/(16B)\}$라 하자. $E$의 점 $(x, y)$와 $(x_0, 0)$의 거리가 $\eta$보다 작으면 $|x - x_0| < \delta$이고 $0 \le y < \eta$이다. $y = 0$이면 $|u(x, 0) - f(x_0)| \le \varepsilon/2$이고, $y > 0$이면 (6)에 의해
$$
|u(x, y) - f(x_0)| \le \frac{\varepsilon}{2} + \frac{\varepsilon}{4} < \varepsilon
$$
이다. 따라서 $u$는 $(x_0, 0)$에서 연속이다.
:::

## 예시와 반례

:::example[f(s) = 1/(1 + s²)의 푸아송 적분을 세로축에서 셈하기]
$y > 0$이고 $y \ne 1$이면
$$
\begin{aligned}
&\frac{y}{\pi(s^2 + y^2)(1 + s^2)} \\
&\quad = \frac{1}{1 - y^2}\Bigl(\mathfrak{q}_y(s) - y\,\mathfrak{q}_1(s)\Bigr)
\end{aligned}
$$
입니다. (2)에 의해 $u(0, y) = (1 - y)/(1 - y^2) = 1/(1 + y)$입니다. $y = 1$이면 $u(0, 1)$은 $\pi^{-1}(1 + s^2)^{-2}$의 $\mathbb{R}$ 위의 이상적분이고, [[integral-of-inverse-powers-of-one-plus-square|1 + t²의 음의 거듭제곱의 이상적분]]의 (1)에 의해 $\pi^{-1} \cdot 2 \cdot \pi/4 = 1/2$입니다. 이때도 $1/(1 + y)$와 같습니다.
:::

:::counterexample[유계가 아닌 경계값 f(s) = s]
$f(s) = s$이면 (4)의 이상적분은 수렴하지 않습니다. $x = 0$이고 $R > 0$이면
$$
\int_0^R \mathfrak{q}_y(s)\,s\,ds = \frac{y}{2\pi}\ln\Bigl(1 + \frac{R^2}{y^2}\Bigr)
$$
이고, 오른쪽은 $R$가 커질 때 한없이 커집니다. 그런데 $u(x, y) = x$는 $E$에서 연속이고 $G$에서 조화이며 $u(x, 0) = f(x)$입니다. 경계값이 유계가 아니면 해가 있어도 이 적분으로 얻지 못할 수 있습니다.
:::

:::counterexample[끊어진 경계값에서 경계로 다가가기]
$s > 0$이면 $f(s) = 1$, $s \le 0$이면 $f(s) = 0$이라 합니다. $f$는 유계이지만 $0$에서 연속이 아닙니다. $y > 0$이면 $\mathfrak{q}_y$가 짝함수이므로
$$
\begin{aligned}
&\int_{-\infty}^{\infty}\mathfrak{q}_y(0 - s)f(s)\,ds \\
&\quad = \int_0^\infty \mathfrak{q}_y(s)\,ds = \frac{1}{2}
\end{aligned}
$$
입니다. 세로축을 따라 원점으로 다가가도 값은 $1/2$ 그대로이고 $f(0) = 0$으로 가지 않습니다. (4)의 경계에서의 연속에는 $f$가 연속이라는 가정이 쓰입니다.
:::

:::remark[y = 0 에서 핵을 정하지 않는 까닭]
$s \ne 0$이면 $y$가 $0$에 가까워질 때 $\mathfrak{q}_y(s)$는 $0$에 가까워지고, $\mathfrak{q}_y(0) = 1/(\pi y)$은 한없이 커집니다. 식에 $y = 0$을 넣으면 $s \ne 0$에서 $0$이고 $s = 0$에서는 뜻이 없습니다. 어떤 함수를 잡아도 "적분이 $1$이고 $s \ne 0$에서 $0$"일 수는 없으므로, $u(x, 0)$은 적분으로 쓰지 않고 $f(x)$로 따로 정했습니다.
:::

## 확인 질문

:::check[f 가 |s| > 1 인 곳에서 0 이면, 높이 y 가 커질 때 u(x, y)는 어떻게 되는가?]
$x$에 상관없이 고르게 $0$에 가까워집니다. $|f| \le B$이면 (1)에 의해 $|u(x, y)| \le \int_{-1}^{1}\frac{B}{\pi y}\,ds = 2B/(\pi y)$입니다. $f$가 멀리서 $0$이 아니면 그렇지 않을 수 있습니다. $f$가 상수함수이면 $u$도 같은 상수입니다.
:::

:::check[𝔮 는 원점을 뺀 평면의 어떤 조화함수의 편도함수인가?]
$\frac{1}{\pi}\ln\lVert(x, y)\rVert$의 $y$에 대한 편도함수입니다. $\ln\lVert(x, y)\rVert = \frac{1}{2}\ln(x^2 + y^2)$을 $y$로 편미분하면 $y/(x^2 + y^2)$이기 때문입니다. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해 $\ln\lVert(x, y)\rVert$은 원점을 뺀 평면에서 조화이고, [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (4)의 (ii)에 의해 조화함수의 편도함수는 조화이므로, (3)을 계산 없이 얻는 길도 됩니다.
:::
