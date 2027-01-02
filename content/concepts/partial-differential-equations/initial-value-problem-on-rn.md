---
title: ℝⁿ 의 초깃값 문제와 매끄러워짐
title_en: The Initial Value Problem for the Heat Equation on ℝⁿ
aliases: [전체 공간의 열방정식의 초깃값 문제, ℝⁿ 의 열핵 적분, 열방정식의 평활화, 열방정식의 코시 문제, Cauchy problem for the heat equation, heat kernel integral, smoothing effect of the heat equation, parabolic smoothing]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35K15", "35B65"]
level: grad
summary: "처음 온도를 열핵으로 평균하면 ℝⁿ 의 열방정식의 해가 된다. 처음 온도는 연속이 아니어도 되고 exp(a‖x‖²) 만큼 커져도 된다. 해는 곧바로 매끄러워지고, 연속점에서는 처음 온도로 돌아간다. 도함수의 크기와 무작위 걷기의 평균과의 차이도 어림한다."
requires: [euclidean-metric-on-rn, continuous-map, standard-inner-product, cauchy-schwarz-inequality, partial-differential-equation, heat-equation-in-n-variables, heat-kernel-on-rn, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, gaussian-integral, parameter-integrals-over-open-sets, convolution-on-rn, smooth-map-on-a-subset, k-times-continuously-differentiable, vector-fields-and-forms, taylor-theorem, limits-of-exponential-logarithm-and-powers, exponential-function, derivative, finite-sum-of-reals, initial-value-problem-for-the-heat-equation]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Higher Dimensional Heat Equation 소절의 Theorem 과 그 증명 (heat.tex:404–488), 이어지는 Proposition (heat.tex:490–506) 과 Remarks 의 첫째, 둘째 항목 (heat.tex:510–524); One Dimensional Heat (Diffusion) Equation 소절 (heat.tex:132–228)"
    checked: original
    note: "출처의 정리는 f 가 L^p(1 ≤ p ≤ ∞)의 원소일 때 해라는 것, f 가 유계이고 연속이면 초깃값까지 연속이라는 것, p < ∞ 이면 t → 0 에서 L^p 의 뜻으로 f 로 간다는 것이다((1), (2)와 (8)의 앞부분). Proposition 은 해가 무한히 미분가능하다는 것이며, Remarks 는 f 가 Ce^{‖x‖²/(4T)} 이하로 커져도 0 < t < T 에서 해이고 f 가 연속이면 콤팩트 집합마다 고르게 f 로 간다고 증명 없이 적는다. n = 1 이고 f 가 연속이고 적분가능한 경우는 앞 소절에서 따로 증명한다. 이 항목은 그 증가 조건을 a 로 적고 f 의 연속을 가정하지 않는다. 적분 안에서 미분하는 근거를 국소적으로 누르는 함수로 적었고, (3)–(7)과 (8)의 적분의 식은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.1.2절 The Cauchy problem for the heat equation, 식 (611)–(617) (pp.189–190)"
    checked: original
    note: "출처는 n = 1 에서 처음 온도가 유한한 구간 밖에서 0 이어도 모든 t > 0 과 모든 x 에서 해가 0 이 아니라고 적는다. (4)의 양수성, 그리고 시각 0.001 에 먼 곳의 온도를 묻는 확인 질문과 같은 대상이다. t → 0+ 에서 처음 자료로 간다는 식 (614)는 핵이 한 점으로 모인다는 말로 설명한다."
  - ref: laugesen-harmonic-analysis
    loc: "15장 Fourier integrals: summability in norm, Connection to PDEs 의 2번 (p.94)"
    checked: original
    note: "출처는 적분가능한 f 와 열핵의 합성곱이 열방정식을 풀고 Theorem 15.7 의 뜻으로 처음 값 f 를 가진다고 적는다. (8)의 앞부분과 맞대응한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리를 주고, $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 열방정식 $\partial_tu = \operatorname{lap} u$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], 열핵 $H$와 $\mathsf{K}^n_{4\pi t}$, 번호 열 $\alpha$의 포물 길이 $|\alpha|_*$는 [[heat-kernel-on-rn|ℝⁿ 의 열핵]], $\partial_\alpha$는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이다. 상자마다 적분가능, 절대적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]], 매끄럽다는 것은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이고 $x$에 대한 것이다.

$f : \mathbb{R}^n \to \mathbb{R}$가 상자마다 적분가능하고, $0$ 이상인 실수 $A$, $a$가 있어 모든 $y \in \mathbb{R}^n$에서
$$
|f(y)| \le A\exp(a\lVert y \rVert^2)
$$
이라 하자. $f$가 연속이라고는 가정하지 않는다. $t > 0$이고 $4at < 1$일 때
$$
\begin{aligned}
u(x, t) &= \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi t}(x - y)\,f(y)\,dy
\end{aligned}
$$
로 정한 함수를 $f$의 **열핵 적분**이라 한다. $a = 0$이면 모든 $t > 0$에서 정해진다. (1)–(7)에서 $x$, $t$는 $t > 0$, $4at < 1$인 것이다.

1. (**매끄러운 해**) 위의 적분은 절대수렴한다. 곧 피적분함수는 절대적분가능하다. $u$는 $\{(x, t) : t > 0,\ 4at < 1\}$에서 매끄럽고 열방정식의 해이며, 모든 번호 열 $\alpha$에서
   $$
   \begin{aligned}
   &\partial_\alpha u(x, t) \\
   &\ = \int_{\mathbb{R}^n} (\partial_\alpha H)(x - y, t)f(y)\,dy
   \end{aligned}
   $$
   이고 이 적분도 절대수렴한다.
2. (**초깃값**) $f$가 점 $x_0$에서 연속이면, $(x, t)$가 $t > 0$을 지키며 $(x_0, 0)$으로 갈 때 $u(x, t)$는 $f(x_0)$으로 간다. 따라서 $f$가 연속이면, $u(x, 0) = f(x)$로 늘인 $u$는 $\{(x, t) : t \ge 0,\ 4at < 1\}$에서 연속이다.
3. (크기)
   $$
   \begin{aligned}
   |u(x, t)| &\le \frac{A}{(1 - 4at)^{n/2}} \\
   &\quad \cdot \exp\Bigl(\frac{a\lVert x \rVert^2}{1 - 4at}\Bigr)
   \end{aligned}
   $$
   이다. $f(y) = A\exp(a\lVert y \rVert^2)$이면 등식이다.
4. (값의 범위와 양수성) 실수 $m$, $M$이 모든 $y$에서 $m \le f(y) \le M$을 만족하면 $m \le u(x, t) \le M$이다. 모든 $y$에서 $f(y) \ge 0$이고 $f$가 어떤 점에서 연속이며 그 값이 양수이면, $u(x, t) > 0$이다.
5. (**반군 성질**) $s, t > 0$이고 $4a(s + t) < 1$이면
   $$
   \begin{aligned}
   &u(x, s + t) \\
   &\ = \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi t}(x - y)\,u(y, s)\,dy
   \end{aligned}
   $$
   이고 오른쪽은 절대수렴한다.
6. (**도함수의 크기**) $B \ge 0$이고 모든 $y$에서 $|f(y)| \le B$이면, $n$과 $\alpha$만으로 정해지는 실수 $C_\alpha$로
   $$
   \begin{aligned}
   |\partial_\alpha u(x, t)| &\le C_\alpha B\,t^{-|\alpha|_*/2}, \\
   \lVert \operatorname{grad} u(x, t) \rVert &\le \frac{B}{\sqrt{\pi t}}
   \end{aligned}
   $$
   이다.
7. (**무작위 걷기와의 차이**) $h > 0$이고 $e_1, \dots, e_n$이 $\mathbb{R}^n$의 표준기저라 하자. 함수 $v : \mathbb{R}^n \to \mathbb{R}$에 대하여
   $$
   \begin{aligned}
   (A_hv)(x) &= \frac{1}{2n}\sum_{j=1}^{n} \bigl(v(x + he_j) \\
   &\qquad\quad + v(x - he_j)\bigr)
   \end{aligned}
   $$
   로 둔다. $f$가 네 번 [[k-times-continuously-differentiable|연속미분가능]]하고 길이 $4$ 이하인 모든 번호 열의 편도함수가 유계이며 모든 $i$, $j$에서 $|\partial_i\partial_i\partial_j\partial_jf| \le M_4$라 하자. $m$이 자연수이고 $t = \dfrac{mh^2}{2n}$이면 모든 $x$에서
   $$
   |(A_h^mf)(x) - u(x, t)| \le \frac{n\,t\,h^2M_4}{3}
   $$
   이다. $A_h^m$은 $A_h$를 $m$번 한 것이다.
8. (**절대적분가능한 처음 온도**) $f$가 위의 증가 조건 대신 절대적분가능하다고 하자. 그러면 모든 $x$와 모든 $t > 0$에서 위의 식으로 $u(x, t)$가 정해지고, (1)이 $\mathbb{R}^n \times (0, \infty)$에서, (2)의 첫 문장이 그대로 성립하며, 모든 $t > 0$에서
   $$
   \begin{aligned}
   \int_{\mathbb{R}^n} u(x, t)\,dx &= \int_{\mathbb{R}^n} f, \\
   \int_{\mathbb{R}^n} |u(x, t)|\,dx &\le \int_{\mathbb{R}^n} |f|, \\
   \sup_{x} |u(x, t)| &\le \frac{1}{(4\pi t)^{n/2}}\int_{\mathbb{R}^n} |f|
   \end{aligned}
   $$
   이다. 이때의 $u$도 $f$의 열핵 적분이라 한다.
:::

:::english
Let $f : \mathbb{R}^n \to \mathbb{R}$ be integrable on every box with $|f(y)| \le A\exp(a\lVert y \rVert^2)$ for all $y$, where $A, a \ge 0$. Continuity of $f$ is not assumed. For $t > 0$ with $4at < 1$ the **heat kernel integral** of $f$ is $u(x, t) = \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi t}(x - y)f(y)\,dy$. In (1)–(7) let $t > 0$ and $4at < 1$.

1. (**Smooth solution**) The integral converges absolutely. The function $u$ is smooth on $\{t > 0,\ 4at < 1\}$, solves $\partial_tu = \operatorname{lap} u$, and $\partial_\alpha u(x, t) = \int (\partial_\alpha H)(x - y, t)f(y)\,dy$ for every $\alpha$, again absolutely convergent.
2. (**Initial values**) If $f$ is continuous at $x_0$, then $u(x, t) \to f(x_0)$ as $(x, t) \to (x_0, 0)$ with $t > 0$. Hence if $f$ is continuous, $u$ extended by $u(x, 0) = f(x)$ is continuous on $\{t \ge 0,\ 4at < 1\}$.
3. (Size) $|u(x, t)| \le A(1 - 4at)^{-n/2}\exp(a\lVert x \rVert^2/(1 - 4at))$, with equality when $f(y) = A\exp(a\lVert y \rVert^2)$.
4. (Range and positivity) If $m \le f \le M$, then $m \le u \le M$. If $f \ge 0$ and $f$ is continuous with a positive value at some point, then $u(x, t) > 0$.
5. (**Semigroup property**) If $s, t > 0$ and $4a(s + t) < 1$, then $u(x, s + t) = \int \mathsf{K}^n_{4\pi t}(x - y)u(y, s)\,dy$, absolutely convergent.
6. (**Derivative bounds**) If $|f| \le B$, then $|\partial_\alpha u(x, t)| \le C_\alpha B\,t^{-|\alpha|_*/2}$ with $C_\alpha$ depending only on $n$ and $\alpha$, and $\lVert \operatorname{grad} u(x, t) \rVert \le B/\sqrt{\pi t}$.
7. (**Comparison with a random walk**) Let $h > 0$ and $(A_hv)(x) = \frac{1}{2n}\sum_j (v(x + he_j) + v(x - he_j))$. Suppose $f$ is four times continuously differentiable, its partial derivatives up to order $4$ are bounded, and $|\partial_i\partial_i\partial_j\partial_jf| \le M_4$ for all $i, j$. If $m$ is a positive integer and $t = mh^2/(2n)$, then $|(A_h^mf)(x) - u(x, t)| \le n\,t\,h^2M_4/3$ for all $x$.
8. (**Absolutely integrable data**) Suppose $f$ is absolutely integrable instead of satisfying the growth bound. Then $u(x, t)$ is defined by the same formula for all $x$ and all $t > 0$, (1) holds on $\mathbb{R}^n \times (0, \infty)$, the first sentence of (2) holds, and $\int u(x, t)\,dx = \int f$, $\int |u(x, t)|\,dx \le \int |f|$, $\sup_x |u(x, t)| \le (4\pi t)^{-n/2}\int |f|$ for all $t > 0$.
:::

## 직관

처음 온도 $f$를 자리 $y$마다 놓인 작은 열 덩어리 $f(y)\,dy$의 모임으로 봅시다. 덩어리 하나가 시각 $t$에 자리 $x$에 보낸 몫은 $\mathsf{K}^n_{4\pi t}(x - y)f(y)\,dy$입니다. 방정식이 선형이므로 모두 더하면 됩니다. 다르게 읽으면 $u(x, t)$는 $x$ 둘레의 처음 온도를 너비 $\sqrt{t}$ 정도로 평균한 값입니다. 평균이라고 읽으면 (4)는 당연하고, $t$가 $0$으로 가면 평균하는 범위가 한 점으로 줄어들므로 (2)도 당연합니다.

평균을 내는 무게 $\mathsf{K}^n_{4\pi t}(x - y)$는 $x$와 $t$에 대해 매끄럽습니다. 미분은 무게에만 걸리고 $f$에는 걸리지 않습니다. 그래서 $f$가 끊어져 있어도 $t > 0$인 순간 해는 매끄러워집니다. 매끄러워진 정도를 수로 적은 것이 (6)이고, 시각의 지수는 포물 길이로 셉니다.

멀리서 $f$가 커져도 되는 정도에는 한계가 있습니다. 무게가 $e^{-\lVert y \rVert^2/(4t)}$로 줄어들므로 $f$가 $e^{a\lVert y \rVert^2}$로 커지면 $\frac{1}{4t} > a$인 동안만 평균이 됩니다. 시각 $\frac{1}{4a}$은 멀리 있던 많은 열이 한꺼번에 도착하는 때입니다.

(7)은 열방정식이 어디에서 오는지를 수로 확인합니다. 한 걸음에 $2n$개의 방향 가운데 하나로 $h$만큼 가는 입자를 생각하면, $A_h^mf(x)$는 $x$에서 떠나 $m$걸음 간 자리의 $f$의 평균입니다. 한 걸음에 시각이 $\frac{h^2}{2n}$씩 흐른다고 읽으면 $h$가 작을 때 이 평균이 해에 가깝고, 차이는 $h^2$의 크기입니다. 직선의 경우는 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]에서 연속인 $f$에 대해 보았습니다.

## 증명

:::idea
(1)과 (8)은 피적분함수의 모든 편도함수를 $(x, t)$ 가까이에서 한 함수로 누르는 일입니다. (3)은 가우스 적분을 정확히 계산한 것이고 (2)의 먼 부분을 누르는 데도 쓰입니다. (7)은 한 걸음의 차이를 테일러 정리로 어림하고 $m$번 더합니다.
:::

:::hint
$4at < 1$을 다 쓰려면 $P(z)e^{-\lVert z \rVert^2/4}$을 $e^{-\theta\lVert z \rVert^2/4}$의 상수배로 누르되 $\theta$를 $1$에 가깝게 잡아야 합니다.
:::

:::hint
(7)에서 시각 $\tau = \frac{h^2}{2n}$ 뒤의 해를 $S_\tau f$로 쓰고, $A_h^m - S_\tau^m$을 $A_h - S_\tau$가 한 번씩 들어간 $m$개의 합으로 나누어 보세요.
:::

:::proof
**3의 증명.** $r = x_j$, $c = \frac{1 - 4at}{4t}$, $r_0 = \frac{r}{1 - 4at}$로 두면
$$
\begin{aligned}
&-\frac{(r - q)^2}{4t} + aq^2 \\
&\quad = -c(q - r_0)^2 + \frac{ar^2}{1 - 4at}
\end{aligned}
$$
이다. $q^2$의 계수는 양쪽 모두 $-c$, $q$의 계수는 $\frac{r}{2t} = 2cr_0$이고, 상수항은 $-\frac{r^2}{4t} = -cr_0^2 + \frac{ar^2}{1 - 4at}$이다. $c > 0$이므로 [[gaussian-integral|가우스 적분]]의 (5)와 평행이동에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}} \mathsf{K}_{4\pi t}(r - q)e^{aq^2}\,dq \\
&\quad = \frac{1}{\sqrt{1 - 4at}}\exp\Bigl(\frac{ar^2}{1 - 4at}\Bigr)
\end{aligned}
$$
이다. 좌표마다 곱하면([[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)) $f(y) = Ae^{a\lVert y \rVert^2}$인 경우의 등식이다. 일반 $f$에서는 피적분함수의 절댓값이 이 경우의 것 이하이므로 적분이 절대수렴하고 (3)의 부등식이 성립한다.

**1의 증명.** $t_0 > 0$, $4at_0 < 1$이고 $x_0 \in \mathbb{R}^n$이라 하자. $t_1 > t_0$을 $4at_1 < 1$이 되게 잡고, $4at_1 < \theta < 1$인 $\theta$를 잡고, $0 < \eta < 1$을 $b = \frac{\theta(1 - \eta)}{4t_1} - a > 0$이 되게 잡는다. $\alpha$를 정하자. ℝⁿ 의 열핵의 (2)의 (i)에서 $|P_\alpha(z)|e^{-(1 - \theta)\lVert z \rVert^2/4}$은 $z$에 대해 유계이므로([[limits-of-exponential-logarithm-and-powers|지수함수·로그·거듭제곱의 극한]]의 (6)) 상수 $c_1$이 있어
$$
\begin{aligned}
&|\partial_\alpha H(z, t)| \\
&\quad \le c_1t^{-(|\alpha|_* + n)/2}e^{-\theta\lVert z \rVert^2/(4t)}
\end{aligned}
$$
이다. $\frac{t_0}{2} < t < t_1$이고 $\lVert x - x_0 \rVert < 1$이라 하고 $R = \lVert x_0 \rVert + 1$로 쓰자. $2\lVert x \rVert\lVert y \rVert \le \eta\lVert y \rVert^2 + \frac{1}{\eta}\lVert x \rVert^2$이므로 $\lVert x - y \rVert^2 \ge (1 - \eta)\lVert y \rVert^2 - \frac{R^2}{\eta}$이다. 따라서 $x$, $t$에 무관한 상수 $c_2$로
$$
\begin{aligned}
&|(\partial_\alpha H)(x - y, t)f(y)| \\
&\quad \le c_2e^{-b\lVert y \rVert^2}
\end{aligned}
$$
이고, 오른쪽은 $\mathbb{R}^n$에서 적분할 수 있다. [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)을 $k((x, t), y) = H(x - y, t)$, $w = f$에 쓰면, $u$는 $(x_0, t_0)$의 둘레에서 모든 편도함수를 연속으로 갖고 그것은 적분 안에서 미분한 것이다. 점 $(x_0, t_0)$은 아무 점이었다. ℝⁿ 의 열핵의 (1)에 의해 $\partial_tH - \operatorname{lap} H = 0$이므로 $\partial_tu - \operatorname{lap} u = 0$이다.

**2의 증명.** $\int \mathsf{K}^n_{4\pi t} = 1$이므로 $u(x, t) - f(x_0) = \int \mathsf{K}^n_{4\pi t}(x - y)(f(y) - f(x_0))\,dy$이다. $\varepsilon > 0$이라 하고, $\lVert y - x_0 \rVert < \delta$이면 $|f(y) - f(x_0)| \le \varepsilon$인 $\delta > 0$을 잡는다. $\lVert x - x_0 \rVert < \frac{\delta}{2}$라 하자. $\lVert y - x_0 \rVert \ge \delta$이면 $\lVert x - y \rVert \ge \frac{\delta}{2}$이므로 ℝⁿ 의 열핵의 (3)에 의해 $H(x - y, t) \le 2^{n/2}e^{-\delta^2/(32t)}H(x - y, 2t)$이다. 어느 $y$에서나 피적분함수의 절댓값은
$$
\begin{aligned}
&\varepsilon H(x - y, t) \\
&\ + 2^{n/2}e^{-\delta^2/(32t)}H(x - y, 2t) \\
&\quad \cdot \bigl(Ae^{a\lVert y \rVert^2} + |f(x_0)|\bigr)
\end{aligned}
$$
이하이다. $16at \le 1$인 $t$만 보면 $1 - 8at \ge \frac12$이므로, 시각 $2t$에서 (3)을 써서
$$
\begin{aligned}
&|u(x, t) - f(x_0)| \\
&\ \le \varepsilon + 2^{n/2}e^{-\delta^2/(32t)} \\
&\qquad \cdot \bigl(2^{n/2}Ae^{2a\lVert x \rVert^2} + |f(x_0)|\bigr)
\end{aligned}
$$
이다. $(x, t) \to (x_0, 0)$일 때 둘째 항은 $0$으로 가므로 (2)의 첫 문장이 성립한다. $f$가 연속이면 $t = 0$인 점에서의 연속은 첫 문장과 $f$의 연속에서, $t > 0$인 점에서의 연속은 (1)에서 나온다.

**4의 증명.** $\mathsf{K}^n_{4\pi t}(x - y)$는 양수이고 $y$에 대한 적분이 $1$이므로 $m \le f \le M$에 곱해 적분하면 첫 문장이다. $f \ge 0$이면 $u(x, t) \ge 0$이다. $u(x, t) = 0$이면 $0$ 이상인 함수 $\mathsf{K}^n_{4\pi t}(x - y)f(y)$의 적분이 $0$이므로, 이 함수의 모든 연속점에서 값이 $0$이다([[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)). $f$가 연속이고 양수인 점에서 이것은 거짓이다.

**5의 증명.** $x$를 고정하고 $\mathbb{R}^{2n}$에서
$$
\begin{aligned}
&F(y \frown z) \\
&\ = \mathsf{K}^n_{4\pi t}(x - y)\,\mathsf{K}^n_{4\pi s}(y - z)\,f(z)
\end{aligned}
$$
라 하자. 연속함수와 $z$만의 상자마다 적분가능한 함수의 곱이므로 상자마다 적분가능하다. (1)의 증명의 어림에서 $y$가 상자 안에 있는 동안 $\mathsf{K}^n_{4\pi s}(y - z)|f(z)|$는 $z$의 적분할 수 있는 한 함수로 눌린다. $z$가 상자 안에 있는 동안에는 $|f(z)|$가 유계이고 $\mathsf{K}^n_{4\pi s} \le (4\pi s)^{-n/2}$이므로, $|F|$는 $\mathsf{K}^n_{4\pi t}(x - y)$의 상수배로 눌린다. 그래서 반복적분의 (3)에 의해 $F$와, 두 묶음의 순서를 바꾼 함수가 모두 단면 조건을 만족한다. (3)에 의해
$$
\begin{aligned}
&\int \mathsf{K}^n_{4\pi s}(y - z)|f(z)|\,dz \\
&\ \le \frac{A}{(1 - 4as)^{n/2}}\exp\Bigl(\frac{a\lVert y \rVert^2}{1 - 4as}\Bigr)
\end{aligned}
$$
이고, $4t \cdot \frac{a}{1 - 4as} < 1$은 $4a(s + t) < 1$과 같다. 따라서 이것에 $\mathsf{K}^n_{4\pi t}(x - y)$를 곱한 적분은 유한하고 $F$는 절대적분가능하다(반복적분의 (2)의 (ii)). [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)의 (ii)로 순서를 바꾸면, $z$를 바깥에 둔 적분의 안쪽은 $f(z)\int \mathsf{K}^n_{4\pi t}(x - y)\mathsf{K}^n_{4\pi s}(y - z)\,dy = f(z)\mathsf{K}^n_{4\pi(s + t)}(x - z)$이다(ℝⁿ 의 열핵의 (4)).

**6의 증명.** (1)의 식에서 $|\partial_\alpha u(x, t)| \le B\int |\partial_\alpha H(x - y, t)|\,dy$이고 ℝⁿ 의 열핵의 (2)의 (ii)를 쓴다. $\operatorname{grad} u(x, t) \ne 0$이면 $\omega$를 그 방향의 단위벡터라 하자. $\lVert \operatorname{grad} u(x, t) \rVert = \int (\partial_\omega H)(x - y, t)f(y)\,dy$이므로 같은 항목의 (7)에 의해 $\frac{B}{\sqrt{\pi t}}$ 이하이다.

**7의 증명.** $f$가 유계이므로 $a = 0$으로 볼 수 있다. 유계이고 상자마다 적분가능한 $v$와 $s > 0$에 대하여 $v$의 시각 $s$의 열핵 적분을 $S_sv$로 쓴다.

*한 걸음.* $v$가 $f$와 같은 가정을 같은 $M_4$로 만족한다고 하고 $\tau = \frac{h^2}{2n}$이라 하자. 한 변수 함수 $v(x + re_j)$에 [[taylor-theorem|테일러 정리]]를 네 번째 도함수까지 쓰면
$$
\begin{aligned}
&v(x + he_j) + v(x - he_j) - 2v(x) \\
&\quad - h^2\partial_j\partial_jv(x)
\end{aligned}
$$
의 절댓값은 $\frac{h^4M_4}{12}$ 이하이다. $j$에 대해 더하고 $2n$으로 나누면
$$
|A_hv - v - \tau\operatorname{lap} v| \le \frac{h^4M_4}{24}
$$
이다. 한편 [[convolution-on-rn|ℝⁿ 의 합성곱]]의 (3)에 의해 길이 $4$ 이하인 $\alpha$가 $1, \dots, n$만을 항으로 가지면 $\partial_\alpha(S_sv) = S_s(\partial_\alpha v)$이다. 그래서 $s > 0$에서
$$
\begin{aligned}
\partial_s(S_sv) &= S_s(\operatorname{lap} v), \\
\partial_s\partial_s(S_sv) &= S_s(\operatorname{lap}\operatorname{lap} v)
\end{aligned}
$$
이고, $|\operatorname{lap}\operatorname{lap} v| \le n^2M_4$이므로 (4)에 의해 둘째 식의 크기는 $n^2M_4$ 이하이다. (2)에 의해 $s \to 0+$에서 $S_s(\operatorname{lap} v)(x) \to \operatorname{lap} v(x)$, $S_sv(x) \to v(x)$이다. 그러므로 $|\partial_s(S_sv)(x) - \operatorname{lap} v(x)| \le n^2M_4s$이고, $S_sv(x) - v(x) - s\operatorname{lap} v(x)$의 크기는 $\frac{n^2M_4s^2}{2}$ 이하이다($\frac{n^2M_4s^2}{2}$에서 이 함수를 빼거나 더한 것의 도함수가 $0$ 이상이다). $s = \tau$로 두면 이 상한은 $\frac{h^4M_4}{8}$이고
$$
\begin{aligned}
|A_hv - S_\tau v| &\le \frac{h^4M_4}{24} + \frac{h^4M_4}{8} \\
&= \frac{h^4M_4}{6}
\end{aligned}
$$
이다.

*$m$걸음.* $k \ge 0$마다 $v_k = S_\tau^kf$로 쓰자($v_0 = f$). $\partial_\alpha v_k = S_\tau^k(\partial_\alpha f)$이므로 (4)에 의해 $v_k$도 같은 $M_4$로 같은 가정을 만족한다. $A_h$는 선형이고 $|v| \le \beta$이면 $|A_hv| \le \beta$이다.
$$
\begin{aligned}
&A_h^mf - S_\tau^mf \\
&\quad = \sum_{k=0}^{m-1} A_h^{m-1-k}(A_hv_k - S_\tau v_k)
\end{aligned}
$$
이므로 왼쪽의 크기는 $m\frac{h^4M_4}{6}$ 이하이다. (5)에 의해 $S_\tau^mf(x) = u(x, m\tau) = u(x, t)$이고, $m = \frac{2nt}{h^2}$을 넣으면 $\frac{nth^2M_4}{3}$이다.

**8의 증명.** $t_0 > 0$이고 $\frac{t_0}{2} < t < 2t_0$이면 ℝⁿ 의 열핵의 (2)의 (ii)에 의해 $|\partial_\alpha H(z, t)|$는 $z$와 $t$에 무관한 상수 이하이다. 따라서 $(\partial_\alpha H)(x - y, t)f(y)$는 $|f(y)|$의 상수배로 눌리고, (1)의 증명의 끝부분이 그대로 통한다. (2)의 첫 문장에서는 $\varepsilon$, $\delta$를 같게 잡으면 피적분함수의 절댓값이 $\varepsilon H(x - y, t) + (4\pi t)^{-n/2}e^{-\delta^2/(16t)}|f(y)| + |f(x_0)|2^{n/2}e^{-\delta^2/(32t)}H(x - y, 2t)$ 이하이다. 둘째와 셋째 항의 적분은 $x$에 무관한 상한을 갖고, 그 상한은 $t \to 0+$에서 $0$으로 간다.

$u(\cdot, t)$는 ℝⁿ 의 합성곱 $f * \mathsf{K}^n_{4\pi t}$이고 $\int \mathsf{K}^n_{4\pi t} = 1$이므로, 그 항목의 (2)에 의해 절대적분가능하고 첫 등식과 둘째 부등식이 성립한다. 마지막 부등식은 $\mathsf{K}^n_{4\pi t} \le (4\pi t)^{-n/2}$에서 나온다.
:::

## 예시와 반례

:::example[정육면체에 갇힌 열]
$f$가 상자 $[-1, 1]^n$에서 $1$이고 밖에서 $0$이라 합시다. $f$는 연속이 아니지만 (1)을 쓸 수 있습니다. $u(x, t) = \prod_{j=1}^{n} \int_{-1}^{1} \mathsf{K}_{4\pi t}(x_j - q)\,dq$이고, $t > 0$이면 매끄럽습니다. 꼭짓점 $(1, \dots, 1)$에서는 인수마다 $\int_0^2 \mathsf{K}_{4\pi t}(q)\,dq$가 되어 $t \to 0+$에서 $\frac12$로 가므로, $u$는 $2^{-n}$으로 갑니다. 그 점에서 $f$의 값은 $1$입니다. (2)가 연속점에서만 말한다는 것을 보여 줍니다. 꼭짓점 둘레에서 상자가 차지하는 몫이 $2^{-n}$이라는 것이 이 수의 뜻입니다.
:::

:::example[도함수의 크기를 재는 보기]
$n = 1$이고 $f$가 $x > 0$에서 $1$, $x < 0$에서 $-1$, $x = 0$에서 $0$이라 합시다. $\partial_1u(0, t) = 2\,\mathsf{K}_{4\pi t}(0) = \frac{1}{\sqrt{\pi t}}$입니다. $B = 1$이므로 (6)의 둘째 부등식에서 등호가 됩니다. 상수 $\frac{1}{\sqrt{\pi}}$을 더 줄일 수 없습니다.
:::

:::counterexample[정해진 시각에 터지는 해]
$f(y) = e^{a\lVert y \rVert^2}$이고 $a > 0$이면 (3)에 의해 $u(0, t) = (1 - 4at)^{-n/2}$입니다. 모든 처음 온도가 유한해도 시각 $\frac{1}{4a}$에 가까워지면 원점의 온도가 한없이 커집니다. $4at < 1$이라는 조건을 없앨 수 없습니다.
:::

:::counterexample[끊어진 처음 온도에서는 연속으로 시작하지 않는다]
위의 보기의 부호 함수에서 모든 $t > 0$에 대해 $u(0, t) = 0$이지만, $x = \sqrt{t}$를 따라 원점으로 가면 $u(\sqrt{t}, t) = 2\int_0^1 \mathsf{K}_{4\pi}(q)\,dq > 0$으로 일정합니다. 두 길의 극한이 다르므로 $f(0)$을 어떻게 정해도 $u$는 $(0, 0)$까지 연속으로 늘어나지 않습니다. $t > 0$에서 매끄러운 것과 처음 시각까지 연속인 것은 다른 이야기입니다.
:::

## 확인 질문

:::check[f 가 0 이상이고 유계인 집합 밖에서 0 이며 어떤 연속점에서 양수일 때, 시각 0.001 에 아주 먼 곳의 온도는 0 인가?]
아닙니다. (4)에 의해 $t > 0$이면 어디서나 양수입니다. 열방정식에서는 열이 얼마든지 빨리 퍼집니다. 다만 그 크기는 $e^{-\varrho^2/(4t)}$ 정도여서($\varrho$는 그 집합까지의 거리) 실제로는 잴 수 없을 만큼 작습니다.
:::

:::check[(6)에 의하면 유계인 처음 온도에서 ∂₁∂₂u 와 ∂ₜu 는 각각 t 의 몇 제곱으로 어림되는가?]
둘 다 $t^{-1}$입니다. 번호 열 $(1, 2)$의 포물 길이는 $1 + 1 = 2$이고 $(n + 1)$의 포물 길이도 $2$이기 때문입니다($n \ge 2$).
:::
