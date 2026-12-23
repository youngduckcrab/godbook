---
title: 반직선 위의 열방정식
title_en: The Heat Equation on a Half-Line
aliases: [반무한 막대의 열방정식, 한쪽 끝이 있는 긴 막대, 반직선의 열방정식, 홀 연장과 짝 연장으로 푸는 열방정식, heat equation on the half-line, semi-infinite rod, method of reflection for the heat equation]
kind: proposition
field: partial-differential-equations
msc: ["35K05", "35K20"]
level: undergrad
summary: "한쪽에만 끝이 있는 막대의 열방정식을 푼다. 끝의 온도가 0 이면 처음 온도를 홀함수로, 끝에서 열이 드나들지 않으면 짝함수로 넓혀 열핵 적분을 만들면 된다. A·exp(ax²) 이하로 자라는 해는 하나뿐이다. 유일성은 넓힌 함수가 아니라 반직선 위에서 비교함수로 직접 보인다."
requires: [euclidean-metric-on-rn, continuous-map, partial-differential-equation, derivative, heat-kernel, initial-value-problem-for-the-heat-equation, laws-of-exponential-function, maximum-principle-for-the-heat-equation, archimedean-property, linear-change-of-variables-in-pde, improper-integral-of-complex-valued-function, calculus-of-complex-valued-improper-integrals]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, One Dimensional Heat (Diffusion) Equation 소절 (heat.tex:80–130), Higher Dimensional Heat Equation 소절의 첫 Theorem (heat.tex:404–419); Wave Equation in One-Dimension 장, Over a Semi-Finite Interval 소절 (wave_equ.tex:223–301)"
    checked: original
    note: "heat.tex 의 정리는 처음 온도가 유계이고 연속일 때 열핵과의 합성곱이 실수 전체에서 해가 되고 t = 0 까지 연속으로 이어진다는 것이다. (2)와 (3)은 이 식을 넓힌 함수에 쓴다. wave_equ.tex 의 소절은 x > 0, u(0, t) = 0 인 파동방정식을 풀면서, 끝의 조건에서 F(w) = −G(−w)(w < 0)를 얻어 해를 이어 간다. 끝의 조건이 부호를 바꾼 뒤집기로 나타난다는 점이 (2)의 홀 연장과 같다. heat.tex:80–130 은 처음 값이 x > 0 에서 1, x < 0 에서 0 인 해 Q 를 구한다. c = 1 이면 2Q − 1 이 반례 '끝의 온도와 어긋나는 처음 온도'의 함수이다."
  - ref: lebl-diffyqs
    loc: "6.5절 Solving PDEs with the Laplace transform, Example 6.5.3 (p.324), Exercise 6.5.105 (p.326)"
    checked: original
    note: "처음 온도가 0 이고 끝의 기울기가 주어진 함수 f(t) 인 반직선 위의 문제 y_t = y_xx 를 라플라스 변환으로 푼다. 해가 유계라는 조건이 먼 끝의 경계조건을 대신한다고 적는다. (3)과 (4)의 (iv)에서 자람의 어림과 유계라는 가정이 하는 일이 이것이다. 이 항목의 노이만 문제는 끝의 기울기가 0 이고 처음 온도가 주어진 경우이다. Exercise 6.5.105 는 처음 온도가 0 이고 끝의 온도가 f(t) 로 주어진 유계인 해를 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리를 주고 점을 $(x, t)$로 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 열방정식 $\partial_2 u = \partial_1\partial_1 u$의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]], 미분가능과 미분계수는 [[derivative|미분계수와 도함수]]의 것이고 구간의 끝점에서도 그 뜻으로 쓴다. $\mathsf{K}_{4\pi t}$는 [[heat-kernel|열핵]], 열핵 적분은 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 것이다. $T > 0$이고
$$
\begin{aligned}
S_T &= \{(x, t) : x \ge 0,\ 0 \le t \le T\}, \\
S_T^\circ &= \{(x, t) : x > 0,\ 0 < t < T\}
\end{aligned}
$$
라 하자. $f : [0, \infty) \to \mathbb{R}$는 연속함수이다.

**두 문제.** 함수 $u : S_T \to \mathbb{R}$에 대하여 다음 조건을 생각한다.

- (가) $u$는 $S_T$에서 연속이고 $S_T^\circ$에서 열방정식의 해이다.
- (나) 모든 $x \ge 0$에서 $u(x, 0) = f(x)$이다.
- (다) $0 < t < T$인 모든 $t$에서 $u(0, t) = 0$이다.
- (다′) $0 < t < T$인 모든 $t$에서, $x$에서의 값이 $u(x, t)$인 함수 $[0, \infty) \to \mathbb{R}$는 $0$에서 미분가능하고 그 미분계수는 $0$이다.
- (라) $0$ 이상인 실수 $B$, $b$가 있어 $S_T$에서 $|u(x, t)| \le B\exp(bx^2)$이다.

(가), (나), (다), (라)를 만족하는 $u$를 $S_T$에서의 $f$의 **디리클레 문제의 해**, (가), (나), (다′), (라)를 만족하는 $u$를 $S_T$에서의 $f$의 **노이만 문제의 해**라 한다. (다′)은 $t = 0$과 $t = T$에서는 아무것도 요구하지 않는다. (가), (나), (다)를 만족하는 $u$가 있으면 연속이므로 $f(0) = 0$이다.

1. (**반직선에서의 최대 원리**) $u$가 (가)를 만족하고 $M$이 실수이며, $0$ 이상인 실수 $A$, $a$가 있어 $S_T$에서 $u(x, t) \le A\exp(ax^2)$이고 모든 $x \ge 0$에서 $u(x, 0) \le M$이라 하자. 다음 둘 가운데 하나가 성립하면 $S_T$의 모든 점에서 $u \le M$이다.
   - (i) $0 < t < T$인 모든 $t$에서 $u(0, t) \le M$이다.
   - (ii) $0 < t < T$인 모든 $t$에서, $x$에서의 값이 $u(x, t)$인 함수 $[0, \infty) \to \mathbb{R}$는 $0$에서 미분가능하고 그 미분계수는 $0$ 이상이다.

(2)와 (3)에서는 $0$ 이상인 실수 $A$, $a$가 있어 모든 $y \ge 0$에서 $|f(y)| \le A\exp(ay^2)$이고 $4aT < 1$이라 하자. $f$가 유계이면 $a = 0$으로 둘 수 있어 $T$에 제한이 없다.

2. (**끝의 온도가 $0$인 경우**) $f(0) = 0$이라 하자. $S_T$에서의 $f$의 디리클레 문제의 해가 정확히 하나 있다. $y \ge 0$에서 $F(y) = f(y)$, $y < 0$에서 $F(y) = -f(-y)$로 정한 $F : \mathbb{R} \to \mathbb{R}$는 연속이고, 해는 $F$의 열핵 적분을 $S_T$로 제한한 것이다. $x \ge 0$, $0 < t \le T$에서
   $$
   \begin{aligned}
   &u(x, t) \\
   &\quad = \int_0^\infty \bigl(\mathsf{K}_{4\pi t}(x - y) \\
   &\qquad\quad - \mathsf{K}_{4\pi t}(x + y)\bigr) \\
   &\qquad\quad \cdot f(y)\,dy
   \end{aligned}
   $$
   이고 오른쪽은 절대수렴한다.
3. (**끝에서 열이 드나들지 않는 경우**) $S_T$에서의 $f$의 노이만 문제의 해가 정확히 하나 있다. $f(0)$에 대한 조건이나 $f$의 미분가능성에 대한 조건은 없다. 해는 $F(y) = f(|y|)$로 정한 연속함수 $F : \mathbb{R} \to \mathbb{R}$의 열핵 적분을 $S_T$로 제한한 것이고, $x \ge 0$, $0 < t \le T$에서
   $$
   \begin{aligned}
   &u(x, t) \\
   &\quad = \int_0^\infty \bigl(\mathsf{K}_{4\pi t}(x - y) \\
   &\qquad\quad + \mathsf{K}_{4\pi t}(x + y)\bigr) \\
   &\qquad\quad \cdot f(y)\,dy
   \end{aligned}
   $$
   이며 오른쪽은 절대수렴한다.
4. (값의 범위, 안정성, 두 해의 비교)
   - (i) $m$, $M$이 실수이고 모든 $y \ge 0$에서 $m \le f(y) \le M$이라 하자. $u$가 $S_T$에서의 $f$의 디리클레 문제나 노이만 문제의 해이면 $S_T$에서 $m \le u \le M$이다.
   - (ii) $\tilde{f} : [0, \infty) \to \mathbb{R}$도 연속이고 실수 $\eta$가 모든 $y \ge 0$에서 $|f(y) - \tilde{f}(y)| \le \eta$를 만족한다고 하자. $u$와 $\tilde{u}$가 $S_T$에서의 $f$와 $\tilde{f}$의 같은 종류의 문제의 해이면 $S_T$에서 $|u - \tilde{u}| \le \eta$이다.
   - (iii) (2)와 (3)의 가정이 모두 성립하고 모든 $y \ge 0$에서 $f(y) \ge 0$이며 $f$가 영함수가 아니라 하자. 디리클레 문제의 해를 $u_-$, 노이만 문제의 해를 $u_+$라 하면, $x > 0$이고 $0 < t \le T$인 모든 점에서 $0 < u_-(x, t) < u_+(x, t)$이다.
   - (iv) $f$가 유계라 하자. $f(0) = 0$이면, $[0, \infty) \times [0, \infty)$에서 연속이고 유계이며 $x > 0$, $t > 0$에서 열방정식의 해이고, 모든 $x \ge 0$에서 $u(x, 0) = f(x)$, 모든 $t > 0$에서 $u(0, t) = 0$인 함수 $u$가 정확히 하나 있다. $f(0) = 0$이라는 가정을 빼고 마지막 조건을 "모든 $t > 0$에서, $x$에서의 값이 $u(x, t)$인 함수 $[0, \infty) \to \mathbb{R}$가 $0$에서 미분가능하고 그 미분계수가 $0$이다"로 바꾸어도 그런 함수가 정확히 하나 있다.
:::

:::english
Let $T > 0$, $S_T = \{x \ge 0,\ 0 \le t \le T\}$ and $S_T^\circ = \{x > 0,\ 0 < t < T\}$ in $\mathbb{R}^2$, and let $f : [0, \infty) \to \mathbb{R}$ be continuous. For $u : S_T \to \mathbb{R}$ consider: (a) $u$ is continuous on $S_T$ and solves the heat equation in $S_T^\circ$; (b) $u(x, 0) = f(x)$ for $x \ge 0$; (c) $u(0, t) = 0$ for $0 < t < T$; (c′) for $0 < t < T$ the function on $[0, \infty)$ with value $u(x, t)$ at $x$ is differentiable at $0$ with derivative $0$; (d) $|u(x, t)| \le B\exp(bx^2)$ on $S_T$ for some reals $B, b \ge 0$. A solution of the **Dirichlet problem** for $f$ on $S_T$ satisfies (a), (b), (c), (d); a solution of the **Neumann problem** satisfies (a), (b), (c′), (d). Nothing is required in (c′) at $t = 0$ or $t = T$. Conditions (a), (b), (c) force $f(0) = 0$.

1. (Maximum principle on the half-line) Let $u$ satisfy (a), let $M$ be real, and suppose $u(x, t) \le A\exp(ax^2)$ on $S_T$ for some $A, a \ge 0$ and $u(x, 0) \le M$ for $x \ge 0$. If either (i) $u(0, t) \le M$ for $0 < t < T$, or (ii) for $0 < t < T$ the function on $[0, \infty)$ with value $u(x, t)$ at $x$ is differentiable at $0$ with derivative at least $0$, then $u \le M$ on $S_T$.

In (2) and (3) suppose $|f(y)| \le A\exp(ay^2)$ for $y \ge 0$, where $A, a \ge 0$ and $4aT < 1$.

2. (End held at temperature $0$) Let $f(0) = 0$. The Dirichlet problem for $f$ on $S_T$ has exactly one solution: the restriction of the heat kernel integral of the odd extension of $f$, which is continuous. For $x \ge 0$ and $0 < t \le T$ it is given by the first displayed integral, which converges absolutely.
3. (Insulated end) The Neumann problem for $f$ on $S_T$ has exactly one solution, with no condition on $f(0)$ and none on the differentiability of $f$: the restriction of the heat kernel integral of the even extension $f(|y|)$. For $x \ge 0$ and $0 < t \le T$ it is given by the second displayed integral, which converges absolutely.
4. (Range, stability, comparison)
   - (i) If $m \le f \le M$, then $m \le u \le M$ on $S_T$ for a solution $u$ of either problem.
   - (ii) If $|f - \tilde{f}| \le \eta$ on $[0, \infty)$ and $u$, $\tilde{u}$ solve the same kind of problem for $f$, $\tilde{f}$, then $|u - \tilde{u}| \le \eta$ on $S_T$.
   - (iii) Under the assumptions of both (2) and (3), let $f \ge 0$ and $f \ne 0$, and let $u_-$, $u_+$ be the solutions of the Dirichlet and the Neumann problem. Then $0 < u_-(x, t) < u_+(x, t)$ for $x > 0$ and $0 < t \le T$.
   - (iv) If $f$ is bounded and $f(0) = 0$, there is exactly one bounded continuous function on $[0, \infty) \times [0, \infty)$ that solves the heat equation for $x > 0$, $t > 0$, equals $f$ at $t = 0$ and vanishes at $x = 0$ for all $t > 0$. Without the assumption $f(0) = 0$ the same holds when the last condition is replaced by the vanishing of the derivative in $x$ at $x = 0$ for all $t > 0$.
:::

## 직관

아주 긴 막대가 한쪽에만 끝이 있다고 합시다. 끝을 얼음물에 담가 온도를 $0$으로 붙들어 두거나, 끝을 솜으로 싸서 열이 드나들지 못하게 합니다. 두 경우를 풀기 위해 새 핵을 찾을 필요는 없습니다. 막대를 반대쪽으로 늘려 양 끝이 없는 막대로 만들면 됩니다.

끝의 온도를 $0$으로 두고 싶으면, 늘린 쪽에 부호를 바꾼 온도를 놓습니다. 오른쪽에서 오는 열과 왼쪽에서 오는 "음의 열"이 가운데에서 언제나 꼭 지워지므로 $x = 0$의 온도는 계속 $0$입니다. 열이 드나들지 않게 하고 싶으면 늘린 쪽에 같은 온도를 거울처럼 놓습니다. 좌우가 늘 대칭이므로 가운데에서 온도의 그래프는 기울어질 수 없습니다. 기울기가 $0$이면 열이 흐르지 않습니다.

식에서는 $\mathsf{K}_{4\pi t}(x + y)$가 거울 쪽의 점 $-y$에서 온 열입니다. 빼면 온도가 $0$인 끝, 더하면 막힌 끝입니다. (4)의 (iii)은 끝을 막아 둔 막대가 끝을 $0$도로 붙든 막대보다 언제나 따뜻하다고 말합니다. 양의 열이 끝으로 빠져나가지 않기 때문입니다.

해가 하나뿐이라는 쪽은 조금 조심해야 합니다. 반직선 위의 아무 해나 뒤집어 넓힌 다음 실수 전체의 유일성 정리를 쓰고 싶지만, 그러려면 넓힌 함수가 $x = 0$에서도 방정식을 만족하는지부터 따져야 합니다. 해에 대해 아는 것은 $x > 0$에서 방정식을 만족한다는 것과 $x = 0$에서의 조건뿐입니다. 그래서 넓히지 않고, 반직선 위에서 비교함수로 최대 원리 (1)을 다시 증명합니다. 온도가 $0$인 끝에서는 유한한 막대에서와 똑같습니다. 막힌 끝에서는 최댓값이 끝에서 나올 수 없게 끝에서 살짝 기울어진 비교함수를 씁니다.

## 증명

:::idea
(1)은 티호노프의 유일성 정리와 같은 길로, 직사각형 $[0, R] \times [0, T']$의 최대 원리에 비교함수를 씁니다. 비교함수는 $\exp(2ay^2)$의 열핵 적분 $V$와 $k(x, t) = (x - 1)^2 + 2t$의 합입니다. $V$는 먼 끝 $x = R$을, $k$는 막힌 끝 $x = 0$을 맡습니다. 존재는 넓힌 함수의 열핵 적분이 홀함수이거나 짝함수라는 데서 나옵니다.
:::

:::hint
$k$는 열방정식의 해이고 $0$ 이상이며, $x = 0$에서 $x$에 대한 미분계수가 $-2$입니다. $-\mu k$를 더하면 막힌 끝에서 그래프가 오른쪽으로 올라갑니다. 그런 점이 최대점일 수 있나요?
:::

:::hint
$T \le \frac{1}{16a}$이면 $V$는 $0 \le t \le T$에서 정해지고 $V(x, t) \ge \exp(2ax^2)$입니다. $T$가 크면 시각을 나누어 이어 붙입니다. 끝의 조건도 구간마다 그대로 넘어가는지 확인하세요.
:::

:::hint
함수 $\varphi : \mathbb{R} \to \mathbb{R}$가 $0$에서 미분가능하고 짝함수이면 $\varphi'(0)$은 얼마일까요?
:::

:::proof
"초깃값 ($n$)"은 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 번호이다.

**1의 증명.** $a = 0$이면 $A \le A\exp(x^2)$이므로 $a$를 $1$로 바꾸어도 가정이 성립한다. 따라서 $a > 0$이라 하자.

*1단계: $T \le \frac{1}{16a}$인 경우.* $y$에서의 값이 $\exp(2ay^2)$인 함수의 열핵 적분을 $V$라 하자. $4 \cdot 2a \cdot T \le \frac{1}{2} < 1$이므로 초깃값 (1)과 (2)에 의해 $V$는 $\mathbb{R} \times [0, T]$에서 연속이고 $0 < t < T$에서 열방정식의 해이다. 초깃값 (3)의 등식에 의해 $q = 1 - 8at$로 두면 $\frac{1}{2} \le q \le 1$이고
$$
\begin{aligned}
V(x, t) &= \frac{1}{\sqrt{q}}\exp\Bigl(\frac{2ax^2}{q}\Bigr) \\
&\ge \exp(2ax^2)
\end{aligned}
$$
이다. $t$를 고정하면 $V(x, t)$의 $x$에 대한 미분계수는 $\frac{4ax}{q}V(x, t)$이므로 $x = 0$에서 $0$이다. 또
$$
k(x, t) = (x - 1)^2 + 2t
$$
로 두면 $\partial_2 k = 2 = \partial_1\partial_1 k$이므로 $k$도 열방정식의 해이고, $t \ge 0$에서 $k \ge 0$이며, $x$에 대한 미분계수는 $x = 0$에서 $-2$이다.

$\mu > 0$이라 하고 $S_T$에서
$$
z = u - M - \mu(V + k)
$$
로 두자. $z$는 $S_T$에서 연속이고 $S_T^\circ$에서 열방정식의 해이다([[partial-differential-equation|편미분방정식과 고전적 해]]의 (3)의 (i)). $S_T$의 점 $(x_1, t_1)$을 $t_1 < T$이게 고정하고, $T'$을 $0 < T' < T$, $t_1 \le T'$이게 잡는다. $x = R > 0$이면 $k \ge 0$이고 $\exp(aR^2) \ge 1$이므로
$$
\begin{aligned}
z(R, t) &\le A\exp(aR^2) + |M| \\
&\qquad - \mu\exp(2aR^2) \\
&\le \exp(aR^2)\bigl(A + |M| \\
&\qquad - \mu\exp(aR^2)\bigr)
\end{aligned}
$$
이다. $\exp(aR^2) \ge aR^2$이므로([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)) $aR^2 \ge \frac{A + |M|}{\mu}$이면 $z(R, t) \le 0$이다. $R$을 이 부등식과 $R > x_1$을 만족하게 잡는다.

직사각형 $Q = [0, R] \times [0, T']$에서 $z \le 0$임을 보인다. [[maximum-principle-for-the-heat-equation|열방정식의 최대 원리]]의 (1)의 (i)에 의해, $t = 0$이거나 $x = 0$이거나 $x = R$인 $Q$의 점 $p$가 있어 $Q$에서 $z \le z(p)$이다. $z(p) > 0$이라 하자. $z(x, 0) \le -\mu V(x, 0) < 0$이고 $x = R$에서 $z \le 0$이므로 $p = (0, t_0)$이고 $0 < t_0 \le T' < T$이다. (i)이 성립하면 $z(p) \le -\mu V(0, t_0) < 0$이 되어 모순이다. (ii)가 성립하면, $x$에서의 값이 $z(x, t_0)$인 함수는 $0$에서 미분가능하고 그 미분계수는 $0 - 0 + 2\mu = 2\mu$ 이상이다. 그러면 차분몫의 극한이 양수이므로 $0$에 가까운 $x > 0$에서 $z(x, t_0) > z(0, t_0) = z(p)$가 되어 모순이다. 따라서 $Q$에서 $z \le 0$이다.

특히 $u(x_1, t_1) \le M + \mu\bigl(V(x_1, t_1) + k(x_1, t_1)\bigr)$이다. 괄호 안의 수는 $\mu$에 무관하고 $\mu$는 아무 양수이므로 $u(x_1, t_1) \le M$이다. $t_1 = T$인 점에서는 $u$의 연속에서 같은 부등식을 얻는다.

*2단계: 일반의 $T$.* $\frac{T}{n} \le \frac{1}{16a}$인 자연수 $n$을 하나 잡고([[archimedean-property|아르키메데스 성질]]) $\tau = \frac{T}{n}$라 하자. $0 \le j \le n$인 정수 $j$에 대한 귀납으로 $0 \le t \le j\tau$인 $S_T$의 모든 점에서 $u \le M$임을 보인다. $j = 0$이면 가정이다. $j < n$이고 $j$에서 성립한다고 하자. $x \ge 0$, $0 \le t \le \tau$에서
$$
u_j(x, t) = u(x, j\tau + t)
$$
로 둔다. $u_j$는 연속이고 $x > 0$, $0 < t < \tau$에서 열방정식의 해이다([[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (3)의 (ii)와 (iii)). 상한이 $S_T$ 전체에서 주어져 있으므로 같은 $A$, $a$로 $u_j(x, t) \le A\exp(ax^2)$이고, 귀납 가정에 의해 $u_j(x, 0) = u(x, j\tau) \le M$이다. $0 < t < \tau$이면 $0 < j\tau + t < T$이므로 (i)이나 (ii)도 $u_j$와 $\tau$에 대하여 성립한다. $\tau \le \frac{1}{16a}$이므로 1단계에 의해 $0 \le t \le \tau$에서 $u_j \le M$이고, $j + 1$에서도 성립한다. $j = n$이면 (1)이다.

**4의 (ii)의 증명과 2, 3의 유일성.** $u$, $\tilde{u}$가 (4)의 (ii)와 같다고 하자. $\eta \ge 0$이다. $z = u - \tilde{u}$는 (가)를 만족하고, 두 해의 (라)에 나오는 상수로 어림하면 $|z(x, t)| \le B'\exp(b'x^2)$인 $B'$, $b'$이 있다. $z(x, 0) \le \eta$이고 $-z(x, 0) \le \eta$이다. 디리클레 문제이면 $0 < t < T$에서 $z(0, t) = 0 \le \eta$이고, 노이만 문제이면 $x$에 대한 $0$에서의 미분계수가 $0$이다. $z$와 $-z$에 (1)을 $M = \eta$로 쓰면 $|z| \le \eta$이다. $\tilde{f} = f$, $\eta = 0$으로 두면 두 문제의 해는 저마다 많아야 하나이다.

**2의 존재.** $f(0) = 0$이므로 $F$는 $0$에서도 연속이고, 모든 실수 $y$에서 $F(-y) = -F(y)$이고 $|F(y)| \le A\exp(ay^2)$이다. $F$의 열핵 적분을 $w$라 하자. $4aT < 1$이므로 초깃값 (1)과 (2)에 의해 $w$는 $\mathbb{R} \times [0, T]$에서 연속이고 $0 < t < T$에서 해이다. 초깃값 (3)에 의해 (라)가 성립하고, $x \ge 0$에서 $w(x, 0) = F(x) = f(x)$이다. $y$에서의 값이 $F(-y)$인 함수의 열핵 적분은 초깃값 (6)의 (iii)에 의해 $(x, t)$에서 $w(-x, t)$이고, (6)의 (i)에 의해 $-w(x, t)$이다. 따라서 $w(-x, t) = -w(x, t)$이고 $w(0, t) = 0$이다. $w$를 $S_T$로 제한한 것이 해이다.

$0 < t \le T$라 하자. 열핵 적분을 $0$에서 나누고([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (7)) $(-\infty, 0]$ 위의 적분에서 $y$를 $-y$로 바꾸면([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (ii))
$$
\begin{aligned}
&\int_{-\infty}^0 \mathsf{K}_{4\pi t}(x - y)F(y)\,dy \\
&\quad = \int_0^\infty \mathsf{K}_{4\pi t}(x + y)F(-y)\,dy \\
&\quad = -\int_0^\infty \mathsf{K}_{4\pi t}(x + y)f(y)\,dy
\end{aligned}
$$
이다. 이것이 (2)의 식이다. 열핵 적분이 절대수렴하므로 절댓값을 붙인 적분에 같은 계산을 하면 두 적분이 절대수렴하고, 따라서 (2)의 식도 절대수렴한다.

**3의 존재.** $F(y) = f(|y|)$는 연속이고 $F(-y) = F(y)$, $|F(y)| \le A\exp(ay^2)$이다. $F$의 열핵 적분 $w$는 앞에서처럼 (가), (나), (라)를 만족하고, 초깃값 (6)의 (iii)에 의해 $w(-x, t) = w(x, t)$이다. $0 < t < T$라 하고 $\varphi(x) = w(x, t)$로 정한 $\varphi : \mathbb{R} \to \mathbb{R}$를 생각하자. 초깃값 (1)에 의해 $\varphi$는 미분가능하고, $\varphi$가 짝함수이므로 $0$에서 $-x$에서의 차분몫은 $x$에서의 차분몫의 $-1$배이다. 따라서 $\varphi'(0) = -\varphi'(0)$이고 $\varphi'(0) = 0$이다. $\varphi$를 $[0, \infty)$로 제한해도 $0$에서의 미분계수는 $0$이므로([[derivative|미분계수와 도함수]]의 (2)) (다′)이 성립한다. 적분의 식은 (2)에서와 같은 계산이고, $F(-y) = f(y)$이므로 부호가 바뀌지 않는다.

**4의 나머지.** (i) $u$가 노이만 문제의 해이면 $u$와 $-u$에 (1)을 (ii)로, $M$과 $-m$을 상한으로 하여 쓴다. $u$가 디리클레 문제의 해이면 $f(0) = 0$이므로 $m \le 0 \le M$이고, $0 < t < T$에서 $u(0, t) = 0$이므로 (1)을 (i)로 쓸 수 있다.

(iii) $x > 0$, $0 < t \le T$이고 $y > 0$이면 $\frac{(x + y)^2}{4t} - \frac{(x - y)^2}{4t} = \frac{xy}{t} > 0$이므로
$$
\begin{aligned}
&\mathsf{K}_{4\pi t}(x - y) - \mathsf{K}_{4\pi t}(x + y) \\
&\quad = \mathsf{K}_{4\pi t}(x - y) \\
&\qquad \cdot \Bigl(1 - \exp\Bigl(-\frac{xy}{t}\Bigr)\Bigr) > 0
\end{aligned}
$$
이다. $f$가 연속이고 $0$ 이상이며 영함수가 아니고 $f(0) = 0$이므로 $f(y_0) > 0$인 $y_0 > 0$이 있다. (2)의 식의 피적분함수는 연속이고 $0$ 이상이며 $y_0$에서 양수이므로, $y_0$을 원소로 갖는 어떤 닫힌구간 $[c, d]$($0 < c < d$)에서 양의 상수 이상이다. 따라서 $u_-(x, t) > 0$이다(복소수값 함수의 이상적분의 (6)의 (ii)). 또 $u_+(x, t) - u_-(x, t) = 2\int_0^\infty \mathsf{K}_{4\pi t}(x + y)f(y)\,dy$이고 같은 까닭으로 양수이다.

(iv) $f$가 유계이면 $a = 0$으로 둘 수 있다. $F$를 (2)나 (3)의 것이라 하면 $F$의 열핵 적분은 $\mathbb{R} \times [0, \infty)$에서 정해지고, 초깃값 (4)에 의해 유계이다. 이것을 $[0, \infty) \times [0, \infty)$로 제한한 함수는 모든 $T$에서 $S_T$ 위의 해이므로 조건을 모두 만족한다. 조건을 만족하는 두 함수는 모든 $T > 0$에서 $S_T$에서의 같은 문제의 해이므로 같다.
:::

## 예시와 반례

:::example[두 막대에 남은 열의 양]
처음 온도가 $f(x) = x\exp(-x^2)$이고 끝이 $0$도인 막대를 봅시다. $r = 1 + 4t$로 두면 해는
$$
u(x, t) = \frac{x}{r\sqrt{r}}\exp\Bigl(-\frac{x^2}{r}\Bigr)
$$
입니다. 실제로 $\partial_1 u = \bigl(\frac{1}{x} - \frac{2x}{r}\bigr)u$, $\partial_1\partial_1 u = \bigl(\frac{4x^2}{r^2} - \frac{6}{r}\bigr)u = \partial_2 u$가 $x > 0$에서 성립하고, $u$는 유계이며 $u(0, t) = 0$입니다. 막대에 든 열은
$$
\int_0^\infty u(x, t)\,dx = \frac{1}{2\sqrt{1 + 4t}}
$$
로 $0$에 가까워집니다. 끝으로 빠져나가는 것입니다. 끝을 막은 막대에서 $f(x) = \exp(-x^2)$이면 해는 $\frac{1}{\sqrt{r}}\exp(-\frac{x^2}{r})$이고, 열의 양은 모든 시각에 $\frac{\sqrt{\pi}}{2}$입니다.
:::

:::example[막힌 끝의 온도]
$f(x) = x$이고 끝을 막았다고 합시다. 처음에는 끝이 가장 차갑고 $0$에서 $f$의 미분계수는 $1$입니다. (다′)은 $t > 0$에서만 기울기가 $0$이기를 바라므로 이 $f$도 괜찮습니다. (3)에 의해
$$
\begin{aligned}
u(0, t) &= 2\int_0^\infty \mathsf{K}_{4\pi t}(y)\,y\,dy \\
&= 2\sqrt{\frac{t}{\pi}}
\end{aligned}
$$
입니다. 끝의 온도가 $\sqrt{t}$에 비례해 오릅니다. 같은 $f$에서 끝을 $0$도로 두면 해는 시간에 따라 변하지 않는 $u(x, t) = x$입니다. (4)의 (iii)대로 앞의 막대가 더 따뜻합니다.
:::

:::counterexample[끝의 온도와 어긋나는 처음 온도]
$f = 1$이면 $f(0) \ne 0$이므로 디리클레 문제의 해는 없습니다. 그래도 (2)의 식을 $x \ge 0$, $t > 0$에서 계산하면
$$
u(x, t) = \int_{-x}^{x} \mathsf{K}_{4\pi t}(y)\,dy
$$
를 얻습니다. 이 함수는 $x > 0$, $t > 0$에서 열방정식의 해이고 $u(0, t) = 0$이며, $x > 0$을 고정하고 $t$를 $0$으로 보내면 $1$로 갑니다. 어긋나는 곳은 한 점 $(0, 0)$뿐입니다. [[heat-kernel|열핵]]의 (3)에 의해 $1 - u(x, t) \le \frac{4\sqrt{t}}{\sqrt{\pi}\,x}$이므로, 끝에서 $x$만큼 떨어진 곳에서는 $t$가 $x^2$보다 훨씬 작은 동안 온도가 거의 $1$입니다.
:::

## 확인 질문

:::check[(1)의 (ii)에서 비교함수에 k 를 더하지 않으면 어디에서 막히는가?]
$z = u - M - \mu V$로 두면 막힌 끝에서 $z$의 $x$에 대한 미분계수가 $0$ 이상이라는 것만 압니다. $0$이면 끝점이 최대점이어도 모순이 아닙니다. $-\mu k$를 더하면 미분계수가 $2\mu$ 이상이 되어, 끝에서 조금만 안으로 들어가도 값이 더 커집니다. 그래서 끝점이 최대점일 수 없습니다.
:::

:::check[(1)의 (i)은 (라)와 같은 두 쪽 어림이 필요한가?]
필요하지 않습니다. 상한 $u \le M$을 얻는 데에는 위쪽 어림 $u \le A\exp(ax^2)$만 씁니다. 유일성에서는 두 해의 차 $z$와 $-z$에 모두 (1)을 쓰므로 두 쪽의 어림이 모두 있어야 하고, 그래서 (라)에 절댓값이 들어 있습니다.
:::
