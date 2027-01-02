---
title: 열방정식에서 방법이 통하지 않는 예
title_en: Where Methods for the Heat Equation Fail
aliases: [열방정식 풀이법의 한계, 열방정식의 반례 모음, failure of methods for the heat equation]
kind: proposition
field: partial-differential-equations
msc: ["35K05", "35K20", "35A02", "65M12"]
level: grad
summary: "열핵 적분, 유일성, 닮음해, 반사, 사인 급수, 거꾸로 풀기, 양함수 차분법이 저마다 어떤 자료에서 무너지는지를 일곱 가지 예로 증명한다. 예마다 깨진 가정이 무엇이고 대신 무엇을 쓰는지 적는다."
requires: [heat-equation-in-n-variables, initial-value-problem-on-rn, heat-kernel-on-rn, fourier-transform-on-rn, integral-on-an-open-set, uniqueness-for-the-heat-equation-on-rn, tychonoff-nonuniqueness-example, constant-flux-and-contact-temperature, robin-condition-on-a-half-line, one-heat-problem-four-ways, l2-space-of-an-open-set, dirichlet-eigenvalues-of-a-bounded-open-set, backward-uniqueness-for-the-heat-equation, regularized-backward-heat-problem, explicit-scheme-for-the-heat-equation]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Higher Dimensional Heat Equation 소절의 Remarks 의 둘째와 셋째 항목 (heat.tex:513–547)"
    checked: original
    note: "둘째 항목은 |f(x)| ≤ Ce^{‖x‖²/(4T)} 이면 열핵과의 합성곱이 시각 T 까지 해라는 것이고, 셋째 항목은 크기의 조건이 없을 때 처음 값이 0 인 영이 아닌 해이다. (1)과 (2)의 틀을 여기서 가져왔다. 시각 1/4 을 넘는 해가 없다는 것과 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.3.4절 식 (3.57) (p.281), 3.3.10절 (p.288)"
    checked: original
    note: "양함수 차분법의 조건 F ≤ 1/2 과, F = 0.51 에서 계산한 값이 커지는 것에 대한 설명이다. 출처의 F 가 여기의 r 이다. (7)의 진술은 이 사이트의 양함수 차분법 항목의 것이다."
  - ref: jakobsen-introduction-to-pdes
    loc: "5.1 The finite difference method for the heat equation (pp.25–29), 7.6 Stability theory, energy conservation and dispersion 의 거꾸로 된 열방정식 (pp.96–97)"
    checked: original
    note: "5.1절은 격자비 0.49 와 0.51 의 계산을 견주고 1/2 이하라는 조건을 얻는다. (7)과 같은 현상이다. 7.6절은 시각을 거슬러 푸는 문제가 잘 놓인 문제가 아니라는 것을 보인다. (6)은 그런 문제에 해가 없을 수도 있다는 것을 한 온도로 보인다."
proof: full
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
열방정식 $\partial_tu = \operatorname{lap} u$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], 열핵 적분은 [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]], $\mathsf{K}^n_{4\pi t}$는 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 것이고 $\mathsf{K}_{4\pi t} = \mathsf{K}^1_{4\pi t}$이다. $n$은 자연수이다. 구간의 끝점에서의 미분계수는 한쪽 미분계수이다.

1. (**너무 빨리 커지는 처음 온도**) $f : \mathbb{R}^n \to \mathbb{R}$를 $f(y) = \exp(\lVert y \rVert^2)$이라 하자.
   - (i) $x \in \mathbb{R}^n$, $t > 0$일 때 $y$의 함수 $\mathsf{K}^n_{4\pi t}(x - y)f(y)$가 $\mathbb{R}^n$에서 절대적분가능한 것은 정확히 $t < \frac{1}{4}$일 때이다. 그때 열핵 적분은
     $$
     \begin{aligned}
     u(x, t) &= \frac{1}{(1 - 4t)^{n/2}} \\
     &\quad \cdot \exp\Bigl(\frac{\lVert x \rVert^2}{1 - 4t}\Bigr)
     \end{aligned}
     $$
     이고 $t \to \frac{1}{4}$이면 모든 $x$에서 한없이 커진다.
   - (ii) $f$는 절대적분가능하지 않으므로 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]이 정해지지 않는다.
   - (iii) $T \ge \frac{1}{4}$이면 다음을 모두 만족하는 $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}$는 없다. $u$는 연속이고, $\mathbb{R}^n \times (0, T)$에서 열방정식의 해이며, $u(x, 0) = f(x)$이고, $0$ 이상인 실수 $A$, $a$로 모든 점에서 $|u(x, t)| \le A\exp(a\lVert x \rVert^2)$이다.
2. (**크기를 묻지 않은 해**) $T > 0$이면 $\mathbb{R}^n \times [0, T]$에서 연속이고 $\mathbb{R}^n \times (0, T)$에서 열방정식의 해이며 $t = 0$에서 $0$인 함수는 한없이 많다. 그 가운데 $0$ 이상인 어떤 실수 $A$, $a$로 모든 점에서 $|u(x, t)| \le A\exp(a\lVert x \rVert^2)$인 것은 영함수뿐이다.
3. (**유한한 막대의 닮음해**) $\ell > 0$이고 $\alpha$가 실수, $\varphi : (0, \infty) \to \mathbb{R}$가 함수이며 $0 < x \le \ell$, $t > 0$에서 $u(x, t) = t^{-\alpha}\varphi(x/\sqrt{t})$라 하자. 모든 $t > 0$에서 $u(\ell, t) = 0$이면 $u = 0$이다.
4. (**로뱅 벽에서의 반사**) $h > 0$이고 $f : [0, \infty) \to \mathbb{R}$가 연속이고 유계이며 $f \ge 0$이고 영함수가 아니라 하자. $x \ge 0$, $t > 0$에서
   $$
   \begin{aligned}
   &u_\pm(x, t) = \int_0^\infty \bigl(\mathsf{K}_{4\pi t}(x - y) \\
   &\qquad \pm \mathsf{K}_{4\pi t}(x + y)\bigr)f(y)\,dy
   \end{aligned}
   $$
   로 두면 모든 $t > 0$에서
   $$
   \begin{aligned}
   \partial_1u_+(0, t) &= 0 < h\,u_+(0, t), \\
   \partial_1u_-(0, t) &> 0 = h\,u_-(0, t)
   \end{aligned}
   $$
   이다. 곧 짝으로 늘이든 홀로 늘이든 로뱅 조건 $\partial_1u(0, t) = h\,u(0, t)$는 어느 시각에도 성립하지 않는다.
5. (**어긋난 모서리의 사인 급수**) [[one-heat-problem-four-ways|열방정식의 한 문제를 네 가지로 풀기]]의 해 $u$와 사인 급수를 $K$항에서 끊은 $S_K$에 대하여, $K \to \infty$일 때 $S_K$는 모든 $\tau > 0$에서 $[0, 1] \times [\tau, \infty)$ 위에서 $u$로 고르게 수렴하지만 $(0, 1) \times (0, \infty)$ 위에서는 고르게 수렴하지 않는다.
6. (**과거가 없는 온도**) $\Omega = (0, 1)$이고 $g \in \mathbf{L}^2(\Omega)$가 값이 $1$인 상수함수가 주는 원소라 하자. 어떤 $T > 0$과 어떤 $f \in \mathbf{L}^2(\Omega)$에서도 $f$의 디리클레 열흐름의 시각 $T$에서의 값은 $g$가 아니다.
7. (**큰 격자비**) $r > \frac{1}{2}$, $T > 0$이고 $C$가 실수라 하자. 짝수인 $J$와, 절댓값이 $\frac{1}{J}$ 이하인 초깃값이 있어, $h = \pi/J$, $k = rh^2$인 [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 값 가운데 시각 $T$ 이하에서 절댓값이 $C$ 이상인 것이 있다.
:::

:::english
Solutions of $\partial_tu = \operatorname{lap} u$, the heat-kernel integral and $\mathsf{K}^n_{4\pi t}$ are those of the entries on the heat equation, the initial value problem and the heat kernel in $\mathbb{R}^n$; $\mathsf{K}_{4\pi t} = \mathsf{K}^1_{4\pi t}$, and $n$ is a positive integer. Derivatives at the endpoints of an interval are one-sided.

1. (Initial temperature growing too fast) Let $f : \mathbb{R}^n \to \mathbb{R}$ be $f(y) = \exp(\lVert y \rVert^2)$.
   - (i) For $x \in \mathbb{R}^n$ and $t > 0$, the function $\mathsf{K}^n_{4\pi t}(x - y)f(y)$ of $y$ is absolutely integrable on $\mathbb{R}^n$ if and only if $t < \frac{1}{4}$. Then the heat-kernel integral is $u(x, t) = (1 - 4t)^{-n/2}\exp\bigl(\frac{\lVert x \rVert^2}{1 - 4t}\bigr)$, which grows without bound at every $x$ as $t \to \frac{1}{4}$.
   - (ii) $f$ is not absolutely integrable, so its Fourier transform is not defined.
   - (iii) If $T \ge \frac{1}{4}$, there is no $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ with all of the following: $u$ is continuous, solves the heat equation on $\mathbb{R}^n \times (0, T)$, satisfies $u(x, 0) = f(x)$, and $|u(x, t)| \le A\exp(a\lVert x \rVert^2)$ everywhere for some nonnegative real $A$, $a$.
2. (Solutions of unrestricted size) For $T > 0$ there are infinitely many functions that are continuous on $\mathbb{R}^n \times [0, T]$, solve the heat equation on $\mathbb{R}^n \times (0, T)$ and vanish at $t = 0$. Among them only the zero function satisfies $|u(x, t)| \le A\exp(a\lVert x \rVert^2)$ everywhere for some nonnegative real $A$, $a$.
3. (Similarity solutions on a finite rod) Let $\ell > 0$, $\alpha$ real, $\varphi : (0, \infty) \to \mathbb{R}$ a function and $u(x, t) = t^{-\alpha}\varphi(x/\sqrt{t})$ for $0 < x \le \ell$, $t > 0$. If $u(\ell, t) = 0$ for all $t > 0$, then $u = 0$.
4. (Reflection at a Robin wall) Let $h > 0$ and let $f : [0, \infty) \to \mathbb{R}$ be continuous, bounded, nonnegative and not identically zero. For $x \ge 0$, $t > 0$ put $u_\pm(x, t) = \int_0^\infty \bigl(\mathsf{K}_{4\pi t}(x - y) \pm \mathsf{K}_{4\pi t}(x + y)\bigr)f(y)\,dy$. Then for every $t > 0$, $\partial_1u_+(0, t) = 0 < h\,u_+(0, t)$ and $\partial_1u_-(0, t) > 0 = h\,u_-(0, t)$. Thus neither the even nor the odd extension satisfies the Robin condition $\partial_1u(0, t) = h\,u(0, t)$ at any time.
5. (Sine series with a mismatched corner) Let $u$ be the solution in the entry on one heat problem solved in four ways and $S_K$ its sine series cut off after $K$ terms. As $K \to \infty$, $S_K$ converges to $u$ uniformly on $[0, 1] \times [\tau, \infty)$ for every $\tau > 0$, but not uniformly on $(0, 1) \times (0, \infty)$.
6. (A temperature without a past) Let $\Omega = (0, 1)$ and let $g \in \mathbf{L}^2(\Omega)$ be the element given by the constant function $1$. For no $T > 0$ and no $f \in \mathbf{L}^2(\Omega)$ is $g$ the value at time $T$ of the Dirichlet heat flow of $f$.
7. (Large mesh ratio) Let $r > \frac{1}{2}$, $T > 0$ and let $C$ be a real number. There are an even $J$ and initial values of absolute value at most $\frac{1}{J}$ for which the explicit difference scheme with $h = \pi/J$, $k = rh^2$ has a value of absolute value at least $C$ at some time not exceeding $T$.
:::

## 직관

방법이 무너지는 자리에는 늘 빠뜨린 가정이 있습니다. 일곱 예를 깨진 가정과 대신 쓸 방법으로 정리하면 다음과 같습니다.

- (1)에서는 먼 곳의 열이 너무 많습니다. 시각 $t$의 열핵은 거리 $d$의 열을 $e^{-d^2/(4t)}$으로 줄여서 가져오는데, $e^{d^2}$인 온도를 누르려면 $t < \frac{1}{4}$이어야 합니다. 그 시각이 지나면 크기를 누르는 해가 아예 없으므로 다른 방법을 찾을 일이 아닙니다.
- (2)에서는 방정식과 처음 값만 적고 크기를 적지 않았습니다. 식을 하나 찾았더라도 크기를 확인해야 바로 그 해라고 말할 수 있습니다.
- (3)에서는 막대의 길이 $\ell$이 길이의 잣대입니다. 짧은 시간에는 반직선의 닮음해로 어림하고, 정확한 답은 영상의 합이나 급수로 구합니다.
- (4)에서는 로뱅 조건에 길이 $\frac{1}{h}$이 들어 있습니다. 거울상 하나로는 모자라고, [[robin-condition-on-a-half-line|로뱅 조건의 반직선]]의 핵처럼 영상을 반직선을 따라 이어 놓아야 합니다.
- (5)에서는 처음 값과 끝의 값이 모서리에서 다릅니다. 시각이 $0$에서 떨어져 있으면 급수를 그대로 쓰고, $0$에 가까우면 영상의 합을 씁니다.
- (6)에서는 시간을 거꾸로 돌렸습니다. 잰 온도를 그대로 되돌리지 않고, 선험 한계를 정해 [[regularized-backward-heat-problem|거꾸로 푸는 문제의 정칙화]]를 합니다.
- (7)에서는 시각의 간격이 자리의 간격에 비해 큽니다. $r \le \frac{1}{2}$이 되게 줄이거나 음함수 방법으로 바꿉니다.

## 증명

:::idea
(1)은 지수의 이차식의 부호를 보고, 뒷부분은 유일성 정리로 해를 열핵 적분과 같게 만든 뒤 시각 $\frac{1}{4}$로 간다. (4)는 반사한 해의 끝에서의 값과 기울기를 핵으로 적는다. (6)은 상수함수의 사인 계수가 천천히 줄어드는 것을 쓴다. 나머지는 앞 항목의 결과를 옮겨 읽는 것이다.
:::

:::hint[1단계: (1)의 발산]
$t \ge \frac{1}{4}$이고 $\langle x, y \rangle \ge 0$이면 $-\frac{\lVert x - y \rVert^2}{4t} + \lVert y \rVert^2$은 얼마 이상인가?
:::

:::hint[2단계: (1)의 해가 없음]
해가 있다면 $0 < t < \frac{1}{4}$에서 그것은 어떤 함수인가? $x = 0$에서 $t \to \frac{1}{4}$로 보내라.
:::

:::proof
**1의 증명.** (i) $0 < t < \frac{1}{4}$이면 ℝⁿ 의 초깃값 문제와 매끄러워짐의 (1)과 (3)을 $A = a = 1$로 쓰면 절대적분가능하고, $f(y) = \exp(\lVert y \rVert^2)$이므로 (3)의 등식이 적은 식이다. $1 - 4t \to 0+$이면 이 값은 $(1 - 4t)^{-n/2}$ 이상이므로 한없이 커진다.

$t \ge \frac{1}{4}$이라 하자. $\langle x, y \rangle \ge 0$인 $y$에서
$$
\begin{aligned}
&-\frac{\lVert x - y \rVert^2}{4t} + \lVert y \rVert^2 \\
&\quad = \Bigl(1 - \frac{1}{4t}\Bigr)\lVert y \rVert^2 + \frac{\langle x, y \rangle}{2t} - \frac{\lVert x \rVert^2}{4t} \\
&\quad \ge -\frac{\lVert x \rVert^2}{4t}
\end{aligned}
$$
이다. 그러므로 $\mathsf{K}^n_{4\pi t}(x - y)f(y)$는 이런 $y$에서 어떤 양수 $c$ 이상이다. 이런 $y$의 집합은 $\mathbb{R}^n$이거나 닫힌 반공간이므로 한 변이 아무리 긴 상자도 품고, 상자 위의 적분은 $c$와 그 부피의 곱 이상이다. 따라서 절대적분가능하지 않다([[integral-on-an-open-set|열린집합 위의 적분]]).

(ii) $f \ge 1$이므로 같은 까닭으로 절대적분가능하지 않다.

(iii) 그런 $u$가 있다고 하자. $0 < T' < \frac{1}{4}$이면 [[uniqueness-for-the-heat-equation-on-rn|증가 조건과 유일성]]의 (3)을 $B = b = 1$로 $[0, T']$에 쓸 수 있으므로($4bT' < 1$), $0 < t \le T'$에서 $u$는 $f$의 열핵 적분이다. $T'$은 $\frac{1}{4}$에 얼마든지 가까워도 되므로 $0 < t < \frac{1}{4}$에서 $u(0, t) = (1 - 4t)^{-n/2}$이다. $t \to \frac{1}{4}$이면 이것은 한없이 커지는데, $u$는 $(0, \frac{1}{4})$에서 연속이므로 모순이다.

**2의 증명.** [[tychonoff-nonuniqueness-example|티호노프의 유일하지 않은 해]]의 (5)를 $w = 0$에 쓰면 그런 함수가 실수 $c$마다 하나씩 있고 서로 다르다. 영함수도 그런 함수이므로, 크기의 조건을 만족하는 것은 증가 조건과 유일성의 (2)에 의해 영함수와 같다.

**3의 증명.** [[constant-flux-and-contact-temperature|정해진 열류와 접촉 온도]]의 (3)의 (i)에 의해 $\varphi = 0$이다.

**4의 증명.** $t > 0$을 고정한다. $F_+(y) = f(|y|)$라 하고, $F_-$를 $y > 0$에서 $f(y)$, $y < 0$에서 $-f(-y)$, $F_-(0) = 0$으로 정한다. 둘 다 유계이고 원점을 뺀 곳에서 연속이므로 상자마다 적분가능하고, $u_\pm$는 $F_\pm$의 열핵 적분을 $x \ge 0$으로 제한한 것이다. ℝⁿ 의 초깃값 문제와 매끄러워짐의 (1)에 의해 그 열핵 적분은 $\mathbb{R} \times (0, \infty)$에서 매끄럽고, $\partial_1\mathsf{K}_{4\pi t}(z) = -\frac{z}{2t}\mathsf{K}_{4\pi t}(z)$이므로 $x = 0$에서의 미분계수는
$$
\partial_1u_\pm(0, t) = \int_{\mathbb{R}} \frac{y}{2t}\,\mathsf{K}_{4\pi t}(y)F_\pm(y)\,dy
$$
이다. $F_+$는 짝함수이고 $F_-$는 홀함수이며 $\mathsf{K}_{4\pi t}$는 짝함수이므로
$$
\begin{aligned}
\partial_1u_+(0, t) &= 0, \\
u_+(0, t) &= 2\int_0^\infty \mathsf{K}_{4\pi t}(y)f(y)\,dy, \\
\partial_1u_-(0, t) &= \int_0^\infty \frac{y}{t}\,\mathsf{K}_{4\pi t}(y)f(y)\,dy, \\
u_-(0, t) &= 0
\end{aligned}
$$
이다. $f$는 연속이고 $0$ 이상이며 영함수가 아니므로 $(0, \infty)$의 어떤 구간에서 양수이고, 가운데의 두 적분은 양수이다.

**5의 증명.** 한 문제를 네 가지로 풀기의 (4)에 의해 $t \ge \tau$이면 $|u - S_K|$는 $\dfrac{2}{(K + 1)\pi} \cdot \dfrac{1}{1 - e^{-3\pi^2\tau}}$ 이하이고, 이것은 $K \to \infty$일 때 $0$으로 간다. 고르게 수렴하지 않는다는 것은 그 항목의 (5)이다.

**6의 증명.** $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이고 $g = J_\Omega1$이다. [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)에 의해 $\Omega$의 디리클레 고윳값은 $\lambda_k = k^2\pi^2$이고 서로 다르며, $\sqrt{2}\sin k\pi x$가 주는 원소 $e_k$들이 고유벡터로 된 정규직교 기저이다. $k$가 홀수이면
$$
\langle g, e_k \rangle = \sqrt{2}\int_0^1 \sin k\pi x\,dx = \frac{2\sqrt{2}}{k\pi}
$$
이다. $T > 0$이면 홀수 $k$에서
$$
e^{2\lambda_kT}\langle g, e_k \rangle^2 = \frac{8e^{2k^2\pi^2T}}{k^2\pi^2} \ge 16T
$$
이므로($e^y \ge y$) 이 항들의 급수는 수렴하지 않는다. [[backward-uniqueness-for-the-heat-equation|로그 볼록성과 거꾸로의 유일성]]의 (5)에 의해 시각 $T$의 값이 $g$인 열흐름은 없다.

**7의 증명.** 열방정식의 양함수 차분법의 (5)를 $M = C$로 쓴 것이다. 거기의 초깃값 $f_J$는 $|f_J| \le \frac{1}{J}$을 만족한다.
:::

## 예시와 반례

:::example[수로 보는 시각 $\frac{1}{4}$]
$n = 1$, $f(y) = e^{y^2}$이면 원점의 온도는 $u(0, t) = (1 - 4t)^{-1/2}$입니다. $t = 0.2$에서 약 $2.24$, $t = 0.24$에서 $5$, $t = 0.2499$에서 $50$입니다. 원점의 처음 온도는 $1$인데도 먼 곳의 열이 한꺼번에 몰려옵니다.

처음 온도를 $e^{y^2/100}$으로 바꾸면 크기를 바꾸는 대칭에 의해 같은 일이 $t = 25$에서 일어납니다. 지수가 이차식인 한 시각만 미룰 뿐입니다. $e^{|y|}$처럼 지수가 일차식이면 모든 시각에서 열핵 적분이 정해집니다.
:::

:::example[과거가 있는 온도와 없는 온도]
$\Omega = (0, 1)$에서 $\sin\pi x$는 어느 $T$에서나 과거가 있습니다. $e^{\pi^2T}\sin\pi x$에서 시작하면 됩니다. 사인 유한 개의 일차결합도 그렇습니다.

상수 $1$은 (6)에 의해 과거가 없습니다. 그런데 $1$의 사인 급수를 앞의 몇 항에서 끊은 것은 과거가 있습니다. 끊은 자리를 뒤로 미룰수록 $\mathbf{L}^2$의 노름으로 $1$에 가까워지지만 그 과거는 한없이 커집니다. $k = 9$의 항까지 남기면 $T = 0.1$만큼 앞의 온도에서 $k = 9$의 계수는 $\frac{4}{9\pi}e^{81\pi^2/10} \approx 8 \times 10^{33}$입니다.
:::

:::counterexample[양함수 차분법의 한 걸음]
$r = 1$이고 $f(x_1) = 1$, 나머지 격자점에서 $0$이면 한 걸음 뒤 $U_{1,1} = 1 - 2r = -1$입니다. 처음 온도가 모두 $0$ 이상이고 끝의 온도가 $0$인데 음의 온도가 나왔습니다. 격자를 줄여도 $r$이 그대로이면 같은 수가 나옵니다([[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 (2)의 (iii)).
:::

## 확인 질문

:::check[$n = 1$이고 처음 온도가 $f(y) = e^{-y^2}$이면 (1)과 같은 일이 일어나는가? $t$를 거꾸로 돌리면 어떤가?]
$t > 0$에서는 일어나지 않습니다. $f$가 유계이므로 열핵 적분은 모든 $t > 0$에서 정해지고 $u(x, t) = \frac{1}{\sqrt{1 + 4t}}\exp\bigl(-\frac{x^2}{1 + 4t}\bigr)$입니다. 이 식은 $t > -\frac{1}{4}$에서도 열방정식의 해이지만 $t \to -\frac{1}{4}$이면 $x = 0$에서 한없이 커집니다. 이 식으로는 처음 시각에서 시간 $\frac{1}{4}$보다 더 앞으로 거슬러 갈 수 없습니다.
:::

:::check[(4)에서 $f \ge 0$이라는 가정을 빼면 로뱅 조건이 어떤 시각에 우연히 성립할 수 있는가?]
그럴 수 있습니다. $u_+(0, t) = 2\int_0^\infty \mathsf{K}_{4\pi t}(y)f(y)\,dy$는 $f$의 부호가 바뀌면 어떤 $t$에서 $0$이 될 수 있고, 그 시각에는 $\partial_1u_+(0, t) = 0 = h\,u_+(0, t)$입니다. 로뱅 문제의 해가 되려면 모든 시각에서 성립해야 합니다.
:::
