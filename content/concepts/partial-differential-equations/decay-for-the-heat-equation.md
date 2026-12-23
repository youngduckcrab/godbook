---
title: 열방정식의 해가 줄어드는 속도
title_en: Decay of Solutions of the Heat Equation
aliases: [열방정식의 해의 감소, 열방정식의 큰 시각에서의 모습, 온도의 제곱 적분, 열방정식의 에너지 논법, decay of solutions of the heat equation, large-time behavior of the heat equation, energy method for the heat equation]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35B40"]
level: undergrad
summary: "두 끝의 온도가 0 인 막대에서 온도의 제곱의 적분은 사인 계수로 적히고, 시간이 t 만큼 지날 때마다 e^(−2t) 배 이하로 줄어든다. 등호는 처음 온도가 sin x 의 배수일 때뿐이다. 온도 자체는 첫째 항의 모양에 e^(−4t) 의 빠르기로 가까워진다. 두 끝이 막힌 막대에서는 평균 온도가 변하지 않고 온도가 그 평균으로 고르게 간다."
requires: [heat-equation-on-an-interval, sine-series-solution-of-the-heat-equation, even-and-odd-functions, parseval-theorem, integral-inner-product, continuity-of-parameter-integral, partial-derivative, derivative, leibniz-integral-rule, integration-by-parts, sum-of-a-series, laws-of-exponential-function]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "4.6절 PDEs, separation of variables, and the heat equation, 4.6.2 소절 Separation of variables (p.237), 4.6.3 소절 Insulated ends (p.240), 4.6.4 소절 Exercises (p.242)"
    checked: original
    note: "p.237 은 시각이 커지면 나머지 항이 훨씬 빨리 줄어 첫 항의 어림이 점점 좋아지고, 큰 시각에서는 첫 한두 항만 필요할 수도 있다고 예를 들어 설명한다. (6)은 이것을 상수를 밝힌 부등식으로 적은 것이다. p.240 은 두 끝이 단열된 막대에서 a₀/2 가 처음 온도의 평균이고, 평균 온도는 변하지 않으며 온도가 그 상수로 간다고 말한다. (7)의 내용이다. 예시 '사인 하나로 된 처음 온도'의 경우는 연습문제 4.6.105 의 처음 온도 100 sin(2πx) 와 같은 종류이다. 그 연습문제는 가운데 x = 1/2 의 온도와, 최고 온도가 처음의 절반이 되는 시각을 묻는다. 연습문제 4.6.11 은 두 끝이 막히고 처음 온도가 cos²(πx) 인 막대에서 평균 온도와, 최댓값과 최솟값의 차가 절반이 되는 시각을 묻는다. (7)과 같은 상황이다. 제곱의 적분에 관한 (3)–(5)는 푸리에 급수의 파스발 정리와 부분적분으로 증명한다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Addendum 절, heat.tex:1793–1813"
    checked: original
    note: "포물형 방정식을 다루는 고전적인 방법의 하나로 'energy methods' 를 이름만 든다. 이 항목의 (4)는 제곱의 적분을 시간으로 미분하는 계산이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$S = [0, \pi] \times [0, \infty)$이고, 초깃값이 $f$인 디리클레 문제의 해와 노이만 문제의 해는 [[heat-equation-on-an-interval|구간 위의 열방정식의 초기–경계값 문제]]의 것이다. 연속함수 $\varphi : [0, \pi] \to \mathbb{R}$의 사인 계수 $b_n(\varphi)$와 코사인 계수 $a_m(\varphi)$는 [[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]]의 것이다. $f : [0, \pi] \to \mathbb{R}$는 연속함수이고 $K = \max |f|$이다. $u : S \to \mathbb{R}$와 $t \ge 0$에 대하여 $x$에서의 값이 $u(x, t)$인 함수 $[0, \pi] \to \mathbb{R}$를 $u(\cdot, t)$로 쓴다.

(2)–(6)에서는 $f(0) = f(\pi) = 0$이고 $u$는 $f$를 초깃값으로 하는 디리클레 문제의 해이다. $b_n = b_n(f)$로 줄여 쓰고, $t \ge 0$에서
$$
E(t) = \int_0^\pi u(x, t)^2\,dx
$$
로 둔다. $E$는 이 항목에서만 쓰는 이름이다.

1. (끝값이 $0$인 연속함수의 사인 계수) $\varphi : [0, \pi] \to \mathbb{R}$가 연속이고 $\varphi(0) = \varphi(\pi) = 0$이라 하자.
   - (i) $n$번째 항이 $b_n(\varphi)^2$인 급수는 수렴하고
     $$
     \begin{aligned}
     &\int_0^\pi \varphi(x)^2\,dx \\
     &\quad = \frac{\pi}{2}\sum_{n=1}^{\infty} b_n(\varphi)^2
     \end{aligned}
     $$
     이다.
   - (ii) 모든 자연수 $n$에서 $b_n(\varphi) = 0$이면 $\varphi$는 영함수이다. 따라서 끝값이 $0$이고 사인 계수가 모두 같은 두 연속함수는 같다.
   - (iii) $n$번째 항이 $|b_n(\varphi)|$인 급수가 수렴하면 $[0, \pi]$의 모든 $x$에서 $\varphi(x) = \sum_{n=1}^{\infty} b_n(\varphi)\sin(nx)$이다.
2. (시각 $t$의 사인 계수) 모든 $t \ge 0$과 자연수 $n$에서 $b_n(u(\cdot, t)) = b_n\exp(-n^2t)$이다.
3. (제곱의 적분) 모든 $t \ge 0$에서 $n$번째 항이 $b_n^2\exp(-2n^2t)$인 급수는 수렴하고
   $$
   E(t) = \frac{\pi}{2}\sum_{n=1}^{\infty} b_n^2\exp(-2n^2t)
   $$
   이다.
4. ($E$의 도함수) $E : [0, \infty) \to \mathbb{R}$는 연속이다. $t > 0$에서 $u(\cdot, t)$는 $[0, \pi]$에서(끝점에서도) 미분가능하다. 그 도함수의 $x$에서의 값을 $\partial_1 u(x, t)$로 쓰면 $E$는 모든 $t > 0$에서 미분가능하고
   $$
   E'(t) = -2\int_0^\pi \bigl(\partial_1 u(x, t)\bigr)^2\,dx
   $$
   이다.
5. (감소) $0 \le s < t$이면
   $$
   E(t) \le \exp(-2(t - s))\,E(s)
   $$
   이다. 어떤 $s < t$에서 등호가 성립하는 것은 정확히 $[0, \pi]$의 모든 $x$에서 $f(x) = b_1\sin x$일 때이고, 이때 $0 \le s < t$인 모든 $s$, $t$에서 등호가 성립한다.
6. (큰 시각)
   - (i) $S$의 모든 점에서 $|u(x, t)| \le 4K\exp(-t)$이다.
   - (ii) $m$이 자연수이고 $n < m$인 모든 자연수 $n$에서 $b_n = 0$이면, $[0, \pi]$의 모든 $x$와 모든 $t \ge 1$에서
     $$
     \begin{aligned}
     &\bigl|u(x, t) - b_m\exp(-m^2t) \\
     &\qquad\quad \cdot \sin(mx)\bigr| \\
     &\quad \le 4K\exp(-(m + 1)^2t)
     \end{aligned}
     $$
     이다. $m = 1$이면 $b_n$에 대한 가정은 없다.
7. (두 끝이 막힌 막대) $f$의 끝값에 대한 가정 없이 $u$가 $f$를 초깃값으로 하는 노이만 문제의 해라 하자.
   - (i) 모든 $t \ge 0$과 $0$ 이상인 정수 $m$에서 $a_m(u(\cdot, t)) = a_m(f)\exp(-m^2t)$이다. 특히 모든 $t \ge 0$에서
     $$
     \begin{aligned}
     &\frac{1}{\pi}\int_0^\pi u(x, t)\,dx \\
     &\quad = \frac{1}{\pi}\int_0^\pi f(x)\,dx \\
     &\quad = \frac{a_0(f)}{2}
     \end{aligned}
     $$
     이다.
   - (ii) $[0, \pi]$의 모든 $x$와 모든 $t \ge 1$에서
     $$
     \begin{aligned}
     &\Bigl|u(x, t) - \frac{a_0(f)}{2}\Bigr| \\
     &\quad \le 4K\exp(-t)
     \end{aligned}
     $$
     이다.
:::

:::english
Let $S = [0, \pi] \times [0, \infty)$, let $f : [0, \pi] \to \mathbb{R}$ be continuous and $K = \max|f|$. The coefficients $b_n$ and $a_m$ are the real sine and cosine coefficients of continuous functions on $[0, \pi]$, and $u(\cdot, t)$ is the function on $[0, \pi]$ with value $u(x, t)$ at $x$. In (2)–(6) assume $f(0) = f(\pi) = 0$, let $u$ be the solution of the Dirichlet problem for the heat equation with initial value $f$, write $b_n = b_n(f)$, and put $E(t) = \int_0^\pi u(x, t)^2\,dx$ for $t \ge 0$.

1. (Sine coefficients of continuous functions with end values $0$) Let $\varphi : [0, \pi] \to \mathbb{R}$ be continuous with $\varphi(0) = \varphi(\pi) = 0$. (i) $\int_0^\pi \varphi(x)^2\,dx$ is $\frac{\pi}{2}$ times the sum of the convergent series with terms $b_n(\varphi)^2$. (ii) If all $b_n(\varphi)$ are $0$, then $\varphi = 0$. (iii) If the series with terms $|b_n(\varphi)|$ converges, then $\varphi(x) = \sum_{n=1}^{\infty} b_n(\varphi)\sin(nx)$ on $[0, \pi]$.
2. (Sine coefficients at time $t$) $b_n(u(\cdot, t)) = b_n\exp(-n^2t)$ for all $t \ge 0$ and $n \ge 1$.
3. (Integral of the square) For every $t \ge 0$ the series with terms $b_n^2\exp(-2n^2t)$ converges, and $E(t)$ is $\frac{\pi}{2}$ times its sum.
4. (Derivative of $E$) $E$ is continuous on $[0, \infty)$. For $t > 0$ the function $u(\cdot, t)$ is differentiable on $[0, \pi]$, ends included. Writing $\partial_1 u(x, t)$ for its derivative, $E$ is differentiable at every $t > 0$ and $E'(t) = -2\int_0^\pi (\partial_1 u(x, t))^2\,dx$.
5. (Decay) If $0 \le s < t$, then $E(t) \le \exp(-2(t - s))E(s)$. Equality holds for some $s < t$ exactly when $f(x) = b_1\sin x$ on $[0, \pi]$, and then it holds for all $0 \le s < t$.
6. (Large times) (i) $|u(x, t)| \le 4K\exp(-t)$ on $S$. (ii) If $m \ge 1$ and $b_n = 0$ for all $n < m$, then for $t \ge 1$ the difference of $u(x, t)$ and $b_m\exp(-m^2t)\sin(mx)$ has absolute value at most $4K\exp(-(m + 1)^2t)$. For $m = 1$ nothing is assumed about the $b_n$.
7. (Insulated ends) Without any assumption on the end values of $f$, let $u$ be the solution of the Neumann problem with initial value $f$. (i) $a_m(u(\cdot, t)) = a_m(f)\exp(-m^2t)$ for all $t \ge 0$ and $m \ge 0$. In particular the mean of $u(\cdot, t)$ over $[0, \pi]$ equals the mean $\frac{a_0(f)}{2}$ of $f$ for every $t \ge 0$. (ii) $\bigl|u(x, t) - \frac{a_0(f)}{2}\bigr| \le 4K\exp(-t)$ for $0 \le x \le \pi$ and $t \ge 1$.
:::

## 직관

두 끝이 얼음에 닿은 막대는 식습니다. 얼마나 빨리 식는지를 하나의 수로 재려고 온도의 제곱을 막대 전체에서 적분한 $E(t)$를 봅니다. 열의 양은 온도의 적분이므로 $E$가 열의 양은 아닙니다. 온도가 $0$에서 얼마나 떨어져 있는지를 재는 수입니다.

$E$를 보는 길이 둘 있습니다. 하나는 계수입니다. 진동수가 $n$인 물결은 $\exp(-n^2t)$로 줄어들므로 그 제곱은 $\exp(-2n^2t)$로 줄어듭니다. 가장 느리게 줄어드는 것이 $n = 1$인 물결이고, 그래서 전체가 $\exp(-2t)$보다 느리게 줄 수는 없습니다. 다른 물결이 조금이라도 섞여 있으면 이것보다 빨리 줄어듭니다. 이것이 (5)와 그 등호입니다.

다른 하나는 (4)입니다. 급수를 쓰지 않고 방정식과 부분적분만으로 얻습니다. $E$가 줄어드는 속도는 온도의 기울기의 제곱의 적분입니다. 온도가 가파르게 출렁일수록 빨리 줄어들고, 기울기가 어디서나 $0$일 때에만 줄어들기를 멈춥니다. 급수의 식을 쓰지 않으므로 그런 식이 없는 문제에서도 시도해 볼 수 있는 논법입니다. 두 끝의 온도가 $0$이라는 조건은 부분적분에서 끝점의 항을 없애는 자리에 쓰입니다.

오래 지나면 남는 것은 가장 느린 물결의 모양뿐입니다. 처음 온도가 어떤 모양이었든 $b_1 \ne 0$이면 $\exp(t)u(x, t)$는 $b_1\sin x$에 가까워집니다. 두 끝이 막힌 막대에서는 진동수가 $0$인 물결, 곧 상수가 줄어들지 않고 남습니다. 열이 나갈 곳이 없으므로 평균 온도가 그대로이고, 온도는 그 평균으로 고르게 퍼집니다.

## 증명

:::idea
유한 합은 계수를 알고 있고, 해는 유한 합에 고르게 가까우므로 해의 계수도 압니다. (1)과 (3)은 홀인 주기적 연장에 파스발 정리를 쓴 것이고, (5)는 (3)의 급수를 항마다 비교한 것입니다. (4)는 적분 기호 안에서 미분하고 부분적분합니다. (6)과 (7)의 (ii)는 급수의 꼬리의 어림입니다.
:::

:::hint
$t > 0$에서 급수의 $N$번째까지의 합과 $u(\cdot, t)$의 차는 $N$이 크면 어디서나 작습니다. $\varphi$가 어디서나 작으면 $b_n(\varphi)$도 작습니다.
:::

:::hint
$u^2$을 $t$로 미분하면 $2u\,\partial_2 u = 2u\,\partial_1\partial_1 u$입니다. $x$에 대하여 부분적분하세요.
:::

:::hint
(5)의 등호에서는 두 급수의 차의 각 항이 $0$ 이상입니다. $n \ge 2$인 항은 언제 $0$일까요?
:::

:::proof
**1의 증명.** (i) [[even-and-odd-functions|짝함수와 홀함수]]의 (6)에 의해 $[0, \pi]$에서 $\varphi$와 같은 연속인 홀 $2\pi$-주기함수 $\Phi : \mathbb{R} \to \mathbb{R}$가 있다. 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (ii)에 의해 $a_m(\iota \circ \Phi) = 0$, $b_n(\iota \circ \Phi) = \iota(b_n(\varphi))$이다. [[parseval-theorem|파스발 정리(푸리에 급수)]]의 (4)에 의해 $n$번째 항이 $b_n(\varphi)^2$인 급수는 수렴하고
$$
\frac{1}{\pi}\int_{-\pi}^{\pi} \Phi(x)^2\,dx = \sum_{n=1}^{\infty} b_n(\varphi)^2
$$
이다. $\Phi^2$은 짝함수이므로 짝함수와 홀함수의 (3)에 의해 왼쪽은 $\frac{2}{\pi}\int_0^\pi \varphi(x)^2\,dx$이다.

(ii) (i)에 의해 $\int_{-\pi}^{\pi}\Phi(x)^2\,dx = 0$이므로 [[integral-inner-product|적분 내적]]의 (3)과 (4)의 (iii)에 의해 $\Phi$는 영함수이다. 둘째 문장은 두 함수의 차에 첫째 문장을 쓴 것이다. 차의 사인 계수는 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (i)에 의해 사인 계수의 차이다.

(iii) 사인 급수와 코사인 급수로 만든 열방정식의 해의 (3)을 $\alpha_n = 0$, $\beta_n = b_n(\varphi)$로 쓰면,
$$
\begin{aligned}
z(x, t) &= \sum_{n=1}^{\infty} b_n(\varphi)\exp(-n^2t) \\
&\qquad\quad \cdot \sin(nx)
\end{aligned}
$$
로 정한 $z : \mathbb{R} \times [0, \infty) \to \mathbb{R}$는 연속이다. $\varphi$를 초깃값으로 하는 디리클레 문제의 해를 $w$라 하면 구간 위의 열방정식의 초기–경계값 문제의 (1)에 의해 $0 \le x \le \pi$, $t > 0$에서 $w(x, t) = z(x, t)$이다. $w$와 $z$는 둘 다 $S$에서 연속이므로 $t \to 0$으로 보내면 $\varphi(x) = w(x, 0) = z(x, 0)$이다.

**2의 증명.** $t = 0$이면 $u(\cdot, 0) = f$이다. $t > 0$이라 하자. 구간 위의 열방정식의 초기–경계값 문제의 (1)에 의해 $u(\cdot, t)$는 계수가 $\beta_n = b_n$이고 코사인 항이 없는 급수의 합이다. 자연수 $N$에 대하여
$$
p_N(x) = \sum_{k=1}^{N} b_k\exp(-k^2t)\sin(kx)
$$
라 하면, 사인 급수와 코사인 급수로 만든 열방정식의 해의 (2)에 의해 $0$으로 수렴하는 수열 $(\eta_N)$이 있어 $[0, \pi]$에서 $|u(\cdot, t) - p_N| \le \eta_N$이다. 그 항목의 (5)의 (iii)에 의해 $N \ge n$이면 $b_n(p_N) = b_n\exp(-n^2t)$이고, (5)의 (i)에 의해
$$
\begin{aligned}
&\bigl|b_n(u(\cdot, t)) - b_n\exp(-n^2t)\bigr| \\
&\quad = \bigl|b_n\bigl(u(\cdot, t) - p_N\bigr)\bigr| \le 2\eta_N
\end{aligned}
$$
이다. 왼쪽은 $N$에 따르지 않으므로 $0$이다.

**3의 증명.** $t \ge 0$이면 $u(\cdot, t)$는 연속이고 끝값이 $0$이다. (1)의 (i)을 여기에 쓰고 (2)를 넣는다.

**4의 증명.** $T > 0$이라 하자. $u$는 $[0, \pi] \times [0, T]$에서 연속이고 $u^2$도 그렇다. [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (3)에 의해 $E$는 $[0, T]$에서 연속이다. $T$는 아무 양수이므로 $E$는 $[0, \infty)$에서 연속이다.

구간 위의 열방정식의 초기–경계값 문제의 (4)의 (iii)의 함수를 $U : \mathbb{R} \times (0, \infty) \to \mathbb{R}$라 하자. $U$는 모든 $m$에서 $m$번 연속미분가능하고 열방정식의 해이며 $[0, \pi] \times (0, \infty)$에서 $u$와 같다. 따라서 $t > 0$에서 $u(\cdot, t)$는 $[0, \pi]$에서 미분가능하고 그 도함수의 값은 $\partial_1 U(x, t)$이다([[partial-derivative|편도함수와 방향 미분계수]]의 (2), [[derivative|미분계수와 도함수]]의 (2)). $0 < c < d$라 하자. $[0, \pi] \times [c, d]$에서 $U^2$과 그 $t$에 대한 도함수 $2U\,\partial_2 U$는 연속이다. [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)에 의해 $E$는 $[c, d]$에서 미분가능하고
$$
\begin{aligned}
E'(t) &= 2\int_0^\pi U(x, t)\,\partial_2 U(x, t)\,dx \\
&= 2\int_0^\pi U(x, t)\,\partial_1\partial_1 U(x, t)\,dx
\end{aligned}
$$
이다. 모든 $t > 0$은 어떤 $c < t < d$에 들므로 모든 $t > 0$에서 그렇다. [[integration-by-parts|부분적분]]의 (1)을 $x$에서의 값이 $U(x, t)$와 $\partial_1 U(x, t)$인 두 함수에 쓴다. $U(0, t) = U(\pi, t) = 0$이므로 끝점의 항은 없고
$$
E'(t) = -2\int_0^\pi \bigl(\partial_1 U(x, t)\bigr)^2\,dx
$$
이다.

**5의 증명.** $0 \le s < t$라 하자. (3)과 [[sum-of-a-series|급수의 합의 기호]]의 (3)에 의해
$$
\begin{aligned}
&\exp(-2(t - s))E(s) - E(t) \\
&\quad = \frac{\pi}{2}\sum_{n=1}^{\infty} b_n^2\exp(-2n^2s)\,q_n, \\
&q_n = \exp(-2(t - s)) \\
&\qquad\quad - \exp(-2n^2(t - s))
\end{aligned}
$$
이다. $q_1 = 0$이고 $n \ge 2$이면 $q_n > 0$이다. 모든 항이 $0$ 이상이므로 부등식을 얻는다. 등호가 성립하면 급수의 합의 기호의 (4)의 (ii)에 의해 모든 항이 $0$이고, 따라서 $n \ge 2$인 모든 $n$에서 $b_n = 0$이다. $x$에서의 값이 $b_1\sin x$인 함수의 사인 계수도 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (iii)에 의해 $b_1, 0, 0, \dots$이므로 (1)의 (ii)에 의해 $f(x) = b_1\sin x$이다.

거꾸로 $f(x) = b_1\sin x$이면 같은 (iii)에 의해 $n \ge 2$에서 $b_n = 0$이고, 위의 급수의 항이 모두 $0$이므로 $0 \le s < t$인 모든 $s$, $t$에서 등호가 성립한다.

**6의 증명.** 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (i)에 의해 $|b_n| \le 2K$이다. 코사인 항이 없으므로 그 항목의 (2)를 $B = 2K$로 쓰면 $t > 0$과 $0$ 이상인 모든 정수 $N$에서
$$
\begin{aligned}
&\Bigl|u(x, t) - \sum_{n=1}^{N} b_n\exp(-n^2t)\sin(nx)\Bigr| \\
&\quad \le \frac{2K\exp(-(N + 1)^2t)}{1 - \exp(-t)}
\end{aligned}
$$
이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $\exp(1) \ge 2$이므로, $t \ge 1$이면 $1 - \exp(-t) \ge 1/2$이고 오른쪽은 $4K\exp(-(N + 1)^2t)$ 이하이다. $N = m$으로 두면 (ii)이고, $N = 0$으로 두면 $t \ge 1$에서 (i)이다.

$0 \le t < 1$이면 구간 위의 열방정식의 초기–경계값 문제의 (4)의 (i)에 의해 $|u(x, t)| \le K$이다. 지수함수의 덧셈 법칙의 (4)에서 $\exp(1/2) < 2$이므로 $\exp(1) < 4$이고, $4\exp(-t) > 4\exp(-1) > 1$이다. 따라서 이때에도 (i)이 성립한다.

**7의 증명.** (i) $t = 0$이면 $u(\cdot, 0) = f$이다. $t > 0$이면 (2)의 증명과 같다. 구간 위의 열방정식의 초기–경계값 문제의 (3)의 급수에서 $N$번째까지의 합은 $N$이 커지면 $[0, \pi]$에서 $u(\cdot, t)$에 고르게 가까워지고, $N \ge m$이면 그 합의 $m$번째 코사인 계수는 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (iii)에 의해 $a_m(f)\exp(-m^2t)$이다. $m = 0$이면 $a_0(u(\cdot, t)) = a_0(f)$이고, 이것을 $2$로 나눈 것이 둘째 식이다.

(ii) $|a_n(f)| \le 2K$이고 사인 항이 없으므로 (6)의 증명의 어림을 $N = 0$으로 쓴다. 이때 급수의 상수항 $a_0(f)/2$를 뺀다.
:::

## 예시와 반례

:::example[사인 하나로 된 처음 온도]
$m$이 자연수이고 $f(x) = \sin(mx)$이면 $u(x, t) = \exp(-m^2t)\sin(mx)$이고 $E(t) = \frac{\pi}{2}\exp(-2m^2t)$입니다. $\partial_1 u = m\exp(-m^2t)\cos(mx)$이므로 (4)의 오른쪽은
$$
-2m^2 \cdot \frac{\pi}{2}\exp(-2m^2t)
$$
이고 $E'(t)$와 같습니다. $m = 1$이면 (5)의 부등식이 모든 $s < t$에서 등식이고, $m \ge 2$이면 모든 $s < t$에서 등호 없는 부등식입니다.
:::

:::example[첫째 물결이 없는 처음 온도]
$f(x) = \sin(2x) - \sin(3x)$이면 $b_1 = 0$, $b_2 = 1$, $b_3 = -1$이고
$$
\begin{aligned}
u(x, t) &= \exp(-4t)\sin(2x) \\
&\quad - \exp(-9t)\sin(3x)
\end{aligned}
$$
입니다. (6)의 (ii)를 $m = 2$로 쓰면 큰 시각의 모양은 $\sin(2x)$이고, 막대의 가운데 $x = \pi/2$를 사이에 두고 온도의 부호가 다릅니다.
:::

:::counterexample[끝의 온도가 0 이 아닌 막대]
$f(x) = 1$인 디리클레 문제의 해는 $u(x, t) = 1$입니다. 두 끝의 온도도 $1$로 두기 때문입니다. $\int_0^\pi u(x, t)^2\,dx$는 언제나 $\pi$이므로 (5)의 부등식은 성립하지 않습니다. 끝값이 $0$이라는 가정을 뺄 수 없습니다. 끝값이 $0$이 아닌 막대에서 (5)를 쓸 수 있는 것은 두 끝값을 잇는 일차함수를 뺀 나머지입니다.
:::

## 확인 질문

:::check[(4)와 (5)를 함께 쓰면 함수 하나에 대한 부등식이 나오는가?]
나옵니다. $h > 0$에 대하여 (5)는 $E(t + h) - E(t) \le (\exp(-2h) - 1)E(t)$라고 말합니다. $h$로 나누고 $h \to 0$으로 보내면 $E'(t) \le -2E(t)$이고, (4)를 넣으면
$$
\begin{aligned}
&\int_0^\pi u(x, t)^2\,dx \\
&\quad \le \int_0^\pi \bigl(\partial_1 u(x, t)\bigr)^2\,dx
\end{aligned}
$$
입니다. 시각 $t$를 하나 정해 놓으면 $x$만의 함수 $u(\cdot, t)$에 대한 부등식입니다.
:::

:::check[길이가 두 배인 막대는 얼마나 천천히 식는가?]
길이가 $\ell$이고 계수가 $1$인 막대의 온도는 $u(\pi x/\ell, \pi^2t/\ell^2)$입니다. $\ell = 2\pi$이면 시각이 $t/4$로 바뀌므로, (5)의 $\exp(-2(t - s))$ 자리에 $\exp(-(t - s)/2)$가 옵니다. 같은 만큼 식는 데에 네 배의 시간이 걸립니다.
:::
