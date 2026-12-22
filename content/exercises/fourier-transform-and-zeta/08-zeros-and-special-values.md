---
written_by: Claude
status: reviewed
sources:
  - ref: mathlib4-zeta
    loc: "riemannZeta_one_sub (RiemannZeta.lean:175–179) (문제 '음의 반정수에서의 값'과 '0 에서의 제타 함수의 미분계수'가 쓰는 비대칭꼴 함수 방정식), RiemannHypothesis (RiemannZeta.lean:181–186) (문제 '리만 가설과 동치인 조건 하나'의 리만 가설의 꼴)"
  - ref: perez-marco-riemann-hypothesis
    loc: "2.5절 The Riemann Hypothesis, pp.13–14 (영점의 대칭과 리만 가설. 문제 '리만 가설과 동치인 조건 하나')"
added: 2026-12-22
---

:::exercise[음의 반정수에서의 값]
[[asymmetric-functional-equation|비대칭꼴 함수 방정식]]의 (2)를 써서 $\zeta\bigl(-\frac{1}{2}\bigr)$은 $\zeta\bigl(\frac{3}{2}\bigr)$의 실수배로, $\zeta\bigl(-\frac{3}{2}\bigr)$은 $\zeta\bigl(\frac{5}{2}\bigr)$의 실수배로 나타내어라. 두 값의 부호는 무엇인가?
:::

:::solution
$x = \frac{3}{2}$을 넣는다. [[complex-gamma-function|복소 감마함수]]의 (2)와 (4)에 의해 $\Gamma\bigl(\frac{3}{2}\bigr) = \frac{1}{2}\sqrt{\pi}$이고, $\cos\frac{3\pi}{4} = -\frac{\sqrt{2}}{2}$이며, $(2\pi)^{3/2} = 2\sqrt{2}\,\pi\sqrt{\pi}$이다. 따라서
$$
\begin{aligned}
&\zeta\Bigl(-\frac{1}{2}\Bigr) \\
&\ = \frac{2}{2\sqrt{2}\,\pi\sqrt{\pi}} \cdot \Bigl(-\frac{\sqrt{2}}{2}\Bigr) \\
&\qquad \cdot \frac{\sqrt{\pi}}{2}\,\zeta\Bigl(\frac{3}{2}\Bigr) \\
&\ = -\frac{1}{4\pi}\,\zeta\Bigl(\frac{3}{2}\Bigr)
\end{aligned}
$$
이다.

$x = \frac{5}{2}$를 넣는다. $\Gamma\bigl(\frac{5}{2}\bigr) = \frac{3}{2} \cdot \frac{1}{2}\sqrt{\pi} = \frac{3\sqrt{\pi}}{4}$이고, $\cos\frac{5\pi}{4} = -\frac{\sqrt{2}}{2}$이며, $(2\pi)^{5/2} = 4\sqrt{2}\,\pi^2\sqrt{\pi}$이다. 따라서
$$
\begin{aligned}
&\zeta\Bigl(-\frac{3}{2}\Bigr) \\
&\ = \frac{2}{4\sqrt{2}\,\pi^2\sqrt{\pi}} \cdot \Bigl(-\frac{\sqrt{2}}{2}\Bigr) \\
&\qquad \cdot \frac{3\sqrt{\pi}}{4}\,\zeta\Bigl(\frac{5}{2}\Bigr) \\
&\ = -\frac{3}{16\pi^2}\,\zeta\Bigl(\frac{5}{2}\Bigr)
\end{aligned}
$$
이다.

$\zeta\bigl(\frac{3}{2}\bigr)$과 $\zeta\bigl(\frac{5}{2}\bigr)$는 항이 양수이고 첫 항이 $1$인 급수의 합이라 양수이므로 두 값은 모두 음수이다. [[zeta-extension-examples|넓힌 제타 함수를 읽는 예]]의 (3)에 $k = 1$을 넣은 것과 맞는다.
:::

:::exercise[자명한 영점에서의 미분계수]
$k$를 자연수라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\zeta'(-2k) \\
   &\ = \frac{(-1)^k\,(2k)!}{2\,(2\pi)^{2k}}\,\zeta(2k + 1)
   \end{aligned}
   $$
2. $\zeta'(-4)$를 $\zeta(5)$로 나타내어라.
3. $-2k - 2 < x < -2k$이고 $\zeta'(x) = 0$인 실수 $x$가 있음을 보여라.
:::

:::solution
1. [[trivial-zeros-of-zeta|자명한 영점]]의 (3)에 의해 $\zeta'(-2k) = \frac{(-1)^k\,k!}{2\pi^k}\,\Upsilon(2k + 1)$이고, [[completed-zeta-function|완비 제타 함수]]의 (3)에 의해
   $$
   \begin{aligned}
   &\Upsilon(2k + 1) \\
   &\ = \pi^{-k - 1/2}\,\Gamma\Bigl(k + \frac{1}{2}\Bigr)\,\zeta(2k + 1)
   \end{aligned}
   $$
   이다. [[gamma-duplication-formula|감마함수의 배가 공식]]의 (2)에 $s = k + \frac{1}{2}$을 넣으면 $\Gamma\bigl(k + \frac{1}{2}\bigr)\,\Gamma(k + 1) = 2^{-2k}\sqrt{\pi}\;\Gamma(2k + 1)$이고 $\Gamma(k + 1) = k!$, $\Gamma(2k + 1) = (2k)!$이므로([[complex-gamma-function|복소 감마함수]]의 (4))
   $$
   k!\,\Gamma\Bigl(k + \frac{1}{2}\Bigr) = \frac{(2k)!\,\sqrt{\pi}}{2^{2k}}
   $$
   이다. 이것을 넣으면
   $$
   \begin{aligned}
   &\zeta'(-2k) \\
   &\ = \frac{(-1)^k}{2\pi^k} \cdot \frac{(2k)!\,\sqrt{\pi}}{2^{2k}} \\
   &\qquad \cdot \pi^{-k - 1/2}\,\zeta(2k + 1) \\
   &\ = \frac{(-1)^k\,(2k)!}{2\,(2\pi)^{2k}}\,\zeta(2k + 1)
   \end{aligned}
   $$
   이다.
2. $k = 2$이면 $\frac{4!}{2\,(2\pi)^4} = \frac{24}{32\pi^4} = \frac{3}{4\pi^4}$이므로 $\zeta'(-4) = \frac{3\,\zeta(5)}{4\pi^4}$이다.
3. $1$이 아닌 실수 $x$에서 $\zeta(x)$는 실수이다([[zeta-on-the-punctured-plane|제타 함수를 ℂ − {1} 로 넓히기]]의 (5)). 그 값을 실수로 읽은 함수 $f : [-2k - 2, -2k] \to \mathbb{R}$는 [[complex-derivative|복소 미분]]의 (6)에 의해 미분가능하고 $f'(x) = \zeta'(x)$이며, 따라서 연속이다. "자명한 영점"의 (3)에 의해 $f(-2k - 2) = f(-2k) = 0$이므로 [[rolle-theorem|롤의 정리]]에 의해 $f'(x) = 0$인 $x$가 두 끝 사이에 있다.
:::

:::exercise[0 에서의 제타 함수의 미분계수]
오일러–마스케로니 상수 $\gamma_E$는 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 것이다. $\mathsf{Z}$는 [[regularized-zeta-function|함수 Z]]의 함수이고, $\mathsf{Z}(1) = 1$이며 [[zeta-near-one|1 근처의 제타 함수]]의 (1)에 의해 $\mathsf{Z}'(1) = \gamma_E$이다.

1. $\mathsf{G}'(1) = \gamma_E$이고 $\Gamma'(1) = -\gamma_E$임을 보여라.
2. 복소수 $w$에 대하여
   $$
   \begin{aligned}
   C(w) &= \exp\Bigl(\frac{\pi i w}{2}\Bigr) \\
   &\qquad + \exp\Bigl(-\frac{\pi i w}{2}\Bigr)
   \end{aligned}
   $$
   로 두자. 정함수 $q$가 있어 모든 $w$에서 $C(w) = (w - 1)\,q(w)$이고 $q(1) = -\pi$, $q'(1) = 0$임을 보여라.
3. $0 < |w - 1| < 1$인 모든 $w$에서
   $$
   \begin{aligned}
   &\zeta(1 - w) \\
   &\ = (2\pi)^{-w}\,q(w)\,\Gamma(w)\,\mathsf{Z}(w)
   \end{aligned}
   $$
   임을 보이고, 이로부터 $\zeta(0) = -\frac{1}{2}$과
   $$
   \zeta'(0) = -\frac{1}{2}\ln(2\pi)
   $$
   를 얻어라.
:::

:::solution
1. [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 $\mathsf{G}_n$은 인수 $n + 2$개, 곧 $s, s + 1, \dots, s + n$과 $n^{-s}$의 곱을 $n!$로 나눈 것이다. $s = 1$에서 인수가 모두 $0$이 아니고 $\mathsf{G}_n(1) = \frac{(n + 1)!}{n!\,n} = \frac{n + 1}{n}$이므로, [[complex-derivative-rules|복소 미분의 법칙]]의 (2)를 거듭 쓰고 [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1)을 쓰면
   $$
   \begin{aligned}
   &\mathsf{G}_n'(1) \\
   &\ = \frac{n + 1}{n}\Bigl(\sum_{k=1}^{n+1} \frac{1}{k} - \ln n\Bigr)
   \end{aligned}
   $$
   이다. $n$이 커지면 괄호는 $\gamma_E$로, 앞의 인수는 $1$로 수렴한다. $(\mathsf{G}_n)$은 $\mathsf{G}$로 국소적으로 고르게 수렴하므로("감마함수의 역수를 만드는 극한"의 (3)의 (ii)) [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (2)에 의해 $\mathsf{G}'(1) = \gamma_E$이다. $\operatorname{Re} s > 0$에서 $\Gamma(s)\,\mathsf{G}(s) = 1$이므로([[extended-gamma-function|감마함수의 연장과 극]]의 (1)의 (ii)) 양쪽을 $1$에서 미분하면 $\Gamma'(1)\,\mathsf{G}(1) + \Gamma(1)\,\mathsf{G}'(1) = 0$이고, $\mathsf{G}(1) = \Gamma(1) = 1$이므로 $\Gamma'(1) = -\gamma_E$이다.
2. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]에 의해 $C$는 정함수이고
   $$
   \begin{aligned}
   C'(w) &= \frac{\pi i}{2}\Bigl(\exp\Bigl(\frac{\pi i w}{2}\Bigr) \\
   &\qquad - \exp\Bigl(-\frac{\pi i w}{2}\Bigr)\Bigr), \\
   C''(w) &= -\frac{\pi^2}{4}\,C(w)
   \end{aligned}
   $$
   이다. $\exp\bigl(\frac{\pi i}{2}\bigr) = i$, $\exp\bigl(-\frac{\pi i}{2}\bigr) = -i$이므로 $C(1) = 0$, $C'(1) = \frac{\pi i}{2} \cdot 2i = -\pi$, $C''(1) = 0$이다. $C'(1) \ne 0$이므로 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (iii)에 의해 $1$은 중복도가 $1$인 영점이고, (1)의 (나)의 함수가 구하는 $q$이다. $C(w) = (w - 1)\,q(w)$를 한 번, 두 번 미분하면
   $$
   \begin{aligned}
   C'(w) &= q(w) + (w - 1)\,q'(w), \\
   C''(w) &= 2q'(w) \\
   &\qquad + (w - 1)\,q''(w)
   \end{aligned}
   $$
   이므로 $q(1) = C'(1) = -\pi$이고 $q'(1) = \frac{1}{2}C''(1) = 0$이다.
3. $0 < |w - 1| < 1$이면 $\operatorname{Re} w > 0$이고 $w \ne 1$이므로 [[asymmetric-functional-equation|비대칭꼴 함수 방정식]]의 (1)에 $s = w$를 넣을 수 있다. [[zeta-on-the-punctured-plane|제타 함수를 ℂ − {1} 로 넓히기]]의 (4)에 의해 $(w - 1)\,\zeta(w) = \mathsf{Z}(w)$이므로 $C(w)\,\zeta(w) = q(w)\,\mathsf{Z}(w)$이고, 구하는 등식이 나온다.

   양쪽은 모두 $|w - 1| < 1$에서 정칙이다. 왼쪽에서는 $1 - w \ne 1$이기 때문이다. $w = 1$에서 두 쪽은 연속이고 $1$ 가까이의 다른 점에서 같으므로 등식은 $w = 1$에서도 성립한다. 따라서
   $$
   \begin{aligned}
   \zeta(0) &= (2\pi)^{-1} \cdot (-\pi) \cdot 1 \cdot 1 \\
   &= -\frac{1}{2}
   \end{aligned}
   $$
   이다. 오른쪽의 네 인수는 $w = 1$에서 $0$이 아니다. 곱의 미분계수를 곱의 값으로 나눈 것은 인수마다 미분계수를 값으로 나눈 것의 합이므로, 등식을 $w = 1$에서 미분하면
   $$
   \begin{aligned}
   &-\zeta'(0) \\
   &\ = \zeta(0)\Bigl(-\ln(2\pi) + \frac{q'(1)}{q(1)} \\
   &\qquad + \frac{\Gamma'(1)}{\Gamma(1)} + \frac{\mathsf{Z}'(1)}{\mathsf{Z}(1)}\Bigr) \\
   &\ = -\frac{1}{2}\bigl(-\ln(2\pi) + 0 \\
   &\qquad - \gamma_E + \gamma_E\bigr) \\
   &\ = \frac{1}{2}\ln(2\pi)
   \end{aligned}
   $$
   이다.

$1$ 근처에서 제타 함수와 감마함수가 각각 내놓는 $\gamma_E$가 서로 지워져서, $0$에서의 미분계수에는 $\gamma_E$가 남지 않는다.
:::

:::exercise[1/2 에서의 로그 미분계수]
1. $\Upsilon'\bigl(\frac{1}{2}\bigr) = 0$임을 보이고, 이로부터
   $$
   \begin{aligned}
   &\frac{\zeta'(\frac{1}{2})}{\zeta(\frac{1}{2})} \\
   &\ = \frac{1}{2}\ln\pi - \frac{\Gamma'(\frac{1}{4})}{2\,\Gamma(\frac{1}{4})}
   \end{aligned}
   $$
   를 얻어라.
2. $x > 0$에 대하여 $\psi_0(x) = \Gamma'(x)/\Gamma(x)$로 두자(이 문제에서만 쓰는 이름). $\psi_0\bigl(\frac{1}{4}\bigr)$을 $\Gamma'(1)$로 나타내고
   $$
   \begin{aligned}
   &\frac{\zeta'(\frac{1}{2})}{\zeta(\frac{1}{2})} \\
   &\ = \frac{1}{2}\Bigl(\ln(8\pi) + \frac{\pi}{2} - \Gamma'(1)\Bigr)
   \end{aligned}
   $$
   임을 보여라.
3. $\Gamma'(1) \le 0$이고 $\zeta'\bigl(\frac{1}{2}\bigr) < 0$임을 보여라.
:::

:::solution
1. [[completed-zeta-function|완비 제타 함수]]의 (2)의 등식 $\Upsilon(1 - s) = \Upsilon(s)$를 미분하면 $-\Upsilon'(1 - s) = \Upsilon'(s)$이고, $s = \frac{1}{2}$을 넣으면 $2\Upsilon'\bigl(\frac{1}{2}\bigr) = 0$이다.

   $\frac{1}{2}$ 가까이에서 $\Upsilon(s) = \pi^{-s/2}\,\Gamma\bigl(\frac{s}{2}\bigr)\,\zeta(s)$이다([[zeta-on-the-punctured-plane|제타 함수를 ℂ − {1} 로 넓히기]]의 (2)의 (ii)). [[zeta-extension-examples|넓힌 제타 함수를 읽는 예]]의 (4)에 의해 $\zeta\bigl(\frac{1}{2}\bigr) < 0$이므로 오른쪽의 세 인수는 $\frac{1}{2}$에서 $0$이 아니다. 곱의 미분계수를 곱의 값으로 나눈 것은 인수마다 미분계수를 값으로 나눈 것의 합이므로
   $$
   \begin{aligned}
   0 &= -\frac{1}{2}\ln\pi + \frac{\Gamma'(\frac{1}{4})}{2\,\Gamma(\frac{1}{4})} \\
   &\qquad + \frac{\zeta'(\frac{1}{2})}{\zeta(\frac{1}{2})}
   \end{aligned}
   $$
   이다.
2. *반사 공식.* $0 < x < 1$이면 $\Gamma(x)\,\Gamma(1 - x) = \frac{\pi}{\sin(\pi x)}$이다([[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (5)). 양쪽의 도함수를 값으로 나누면
   $$
   \begin{aligned}
   &\psi_0(x) - \psi_0(1 - x) \\
   &\quad = -\frac{\pi\cos(\pi x)}{\sin(\pi x)}
   \end{aligned}
   $$
   이고, $x = \frac{1}{4}$이면 $\psi_0\bigl(\frac{1}{4}\bigr) - \psi_0\bigl(\frac{3}{4}\bigr) = -\pi$이다.

   *배가 공식.* $x > 0$이면 $\Gamma(x)\,\Gamma\bigl(x + \frac{1}{2}\bigr) = 2^{1 - 2x}\sqrt{\pi}\;\Gamma(2x)$이므로([[gamma-duplication-formula|감마함수의 배가 공식]]의 (2)) 같은 방법으로
   $$
   \begin{aligned}
   &\psi_0(x) + \psi_0\Bigl(x + \frac{1}{2}\Bigr) \\
   &\quad = -2\ln 2 + 2\psi_0(2x)
   \end{aligned}
   $$
   이다. $\psi_0(1) = \Gamma'(1)$이므로 $x = \frac{1}{2}$을 넣으면 $\psi_0\bigl(\frac{1}{2}\bigr) = \Gamma'(1) - 2\ln 2$이고, $x = \frac{1}{4}$을 넣으면
   $$
   \begin{aligned}
   &\psi_0\Bigl(\frac{1}{4}\Bigr) + \psi_0\Bigl(\frac{3}{4}\Bigr) \\
   &\quad = -2\ln 2 + 2\psi_0\Bigl(\frac{1}{2}\Bigr) \\
   &\quad = 2\Gamma'(1) - 6\ln 2
   \end{aligned}
   $$
   이다. 앞의 차와 더해 $2$로 나누면
   $$
   \psi_0\Bigl(\frac{1}{4}\Bigr) = \Gamma'(1) - 3\ln 2 - \frac{\pi}{2}
   $$
   이다. 1번에 넣고 $\ln\pi + 3\ln 2 = \ln(8\pi)$를 쓰면 구하는 등식이다.
3. [[complex-gamma-function|복소 감마함수]]의 (3)에 의해 $\Gamma'(1) = \int_0^\infty (\ln t)\exp(-t)\,dt$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 $x = \ln t$를 넣으면 $1 + \ln t \le t$이므로
   $$
   \begin{aligned}
   \Gamma'(1) &\le \int_0^\infty (t - 1)\exp(-t)\,dt \\
   &= \Gamma(2) - \Gamma(1) = 0
   \end{aligned}
   $$
   이다. $8\pi > 1$이므로 $\ln(8\pi) > 0$이고, 2번의 오른쪽은 양수이다. $\zeta\bigl(\frac{1}{2}\bigr) < 0$이므로 $\zeta'\bigl(\frac{1}{2}\bigr) < 0$이다.
:::

:::exercise[리만 가설과 동치인 조건 하나]
1. $\rho$가 제타 함수의 자명하지 않은 영점이면, $\operatorname{Re}\rho = \frac{1}{2}$인 것은 정확히 $\rho(1 - \rho)$가 실수인 복소수일 때임을 보여라.
2. 다음 둘이 동치임을 보여라. 어느 쪽이 성립하는지는 묻지 않는다.
   - (가) 리만 가설이 성립한다.
   - (나) 제타 함수의 모든 자명하지 않은 영점 $\rho$에서 $\rho(1 - \rho)$는 실수인 복소수이다.
3. 1번에서 "$\rho$가 자명하지 않은 영점이면"이라는 가정을 "$\rho$가 제타 함수의 영점이면"으로 바꾸면 거짓이 됨을 보여라.
:::

:::solution
1. $\rho = \frac{1}{2} + w$로 쓰면
   $$
   \begin{aligned}
   \rho(1 - \rho) &= \Bigl(\frac{1}{2} + w\Bigr)\Bigl(\frac{1}{2} - w\Bigr) \\
   &= \frac{1}{4} - w^2
   \end{aligned}
   $$
   이다. 실수 $a$, $b$로 $w = a + bi$라 쓰면 $\operatorname{Im}(w^2) = 2ab$이므로, $\rho(1 - \rho)$가 실수인 복소수인 것은 정확히 $ab = 0$일 때이다. $b = \operatorname{Im}\rho$이고 [[nontrivial-zeros-of-zeta|자명하지 않은 영점과 임계띠]]의 (3)에 의해 $b \ne 0$이므로, 이것은 $a = 0$, 곧 $\operatorname{Re}\rho = \frac{1}{2}$과 같은 말이다.
2. 리만 가설은 모든 자명하지 않은 영점 $\rho$에서 $\operatorname{Re}\rho = \frac{1}{2}$이라는 명제이다. 1번에 의해 $\rho$마다 이것은 $\rho(1 - \rho)$가 실수인 복소수라는 것과 같으므로 (가)와 (나)는 동치이다.
3. $-2$는 제타 함수의 영점이고 $-2 \cdot (1 + 2) = -6$은 실수이지만 $\operatorname{Re}(-2) \ne \frac{1}{2}$이다. 1번의 증명에서 자명하지 않은 영점이라는 가정은 $b \ne 0$을 얻는 데 쓰였고, 자명한 영점에서는 $b = 0$이다.
:::

:::exercise[자명하지 않은 영점의 높이를 다시 어림하기]
[[nontrivial-zeros-of-zeta|자명하지 않은 영점과 임계띠]]의 (3)은 $\rho$가 자명하지 않은 영점이면 $|\operatorname{Im}\rho| > 3$이라고 말한다. $3$을 $5$로 바꾸어 보자.

1. $0 \le x \le 1$이고 $t \ge 1$이면
   $$
   \begin{aligned}
   t^{x/2} + t^{(1 - x)/2} &\le 1 + \sqrt{t} \\
   &\le t + \frac{1}{\sqrt{t}}
   \end{aligned}
   $$
   임을 보여라.
2. $0 \le \operatorname{Re} s \le 1$이면 $|\mathsf{W}(s)| \le \mathsf{W}(2) = \frac{\pi}{6} - \frac{1}{2} < \frac{1}{30}$임을 보여라.
3. $\rho$가 자명하지 않은 영점이면 $|\operatorname{Im}\rho| > 5$임을 보여라.
:::

:::solution
1. $a = t^{x/2}$, $b = t^{(1 - x)/2}$는 모두 $1$ 이상이고 $ab = \sqrt{t}$이다. $(a - 1)(b - 1) \ge 0$을 전개하면 $a + b \le 1 + ab = 1 + \sqrt{t}$이다. $c = \sqrt{t} \ge 1$로 두면
   $$
   \begin{aligned}
   &c^2 + \frac{1}{c} - 1 - c \\
   &\quad = (c - 1)\Bigl(c - \frac{1}{c}\Bigr) \ge 0
   \end{aligned}
   $$
   이므로 둘째 부등식도 성립한다.
2. $x = \operatorname{Re} s$로 두면 [[theta-tail-integral|1 부터의 세타 적분]]의 (5)의 (i)에 의해 $|\mathsf{W}(s)| \le \mathsf{W}(x)$이다. $\mathsf{W}(x)$의 피적분함수는 $\frac{1}{2}(\mathsf{T}(t) - 1)\,t^{-1}\bigl(t^{x/2} + t^{(1 - x)/2}\bigr)$이고, $x = 2$이면 괄호는 $t + \frac{1}{\sqrt{t}}$이다. $\mathsf{T}(t) - 1 > 0$이므로([[theta-function|세타 함수]]의 (1)) 1번과 [[properties-of-improper-integrals|이상적분의 성질]]의 (3)에 의해 $\mathsf{W}(x) \le \mathsf{W}(2)$이다.

   $\Upsilon(2) = \pi^{-1}\,\Gamma(1)\,\zeta(2) = \frac{\pi}{6}$이므로 [[completed-zeta-function|완비 제타 함수]]의 (1)에 의해
   $$
   \begin{aligned}
   \mathsf{W}(2) &= \frac{\pi}{6} + \frac{1}{2(1 - 2)} \\
   &= \frac{\pi}{6} - \frac{1}{2}
   \end{aligned}
   $$
   이다. $\pi < \frac{16}{5}$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)) 이 수는 $\frac{16}{30} - \frac{1}{2} = \frac{1}{30}$보다 작다.
3. $\rho = x + iy$라 하면 "자명하지 않은 영점과 임계띠"의 (1)과 (2)에 의해 $0 < x < 1$이고 $\Upsilon(\rho) = 0$이다. 따라서 $\mathsf{W}(\rho) = \frac{1}{\rho(1 - \rho)}$이고, 2번에 의해 $|\rho|\,|1 - \rho| > 30$이다. 그런데
   $$
   \begin{aligned}
   &|\rho|^2\,|1 - \rho|^2 \\
   &\quad = (x^2 + y^2)\bigl((1 - x)^2 + y^2\bigr) \\
   &\quad \le (1 + y^2)^2
   \end{aligned}
   $$
   이므로 $1 + y^2 > 30$이고 $y^2 > 29 > 25$이다. 곧 $|y| > 5$이다.

이 문제는 자명하지 않은 영점이 있다고 말하지 않는다. 있다면 실수축에서 $5$보다 멀리 있다는 말이다.
:::

:::exercise[영점의 중복도와 부호]
[[completed-zeta-on-the-critical-line|임계선 위의 완비 제타 함수]]의 함수 $v(y) = \Upsilon\bigl(\frac{1}{2} + iy\bigr)$를 생각하자. 실수 $y_0$에 대하여 $\rho = \frac{1}{2} + iy_0$이 $\zeta$의 중복도 $m$인 영점이라고 **가정**하자.

1. $y_0$에서 $0$이 아닌 연속함수 $k : \mathbb{R} \to \mathbb{R}$가 있어 모든 실수 $y$에서 $v(y) = (y - y_0)^m\,k(y)$임을 보여라.
2. 양의 실수 $\delta$가 있어, $m$이 홀수이면 $v$는 $(y_0 - \delta, y_0)$과 $(y_0, y_0 + \delta)$에서 서로 반대의 부호를 갖고, $m$이 짝수이면 같은 부호를 가짐을 보여라. 두 구간 안에서 $v$는 $0$이 아니다.
3. "임계선 위의 영점은 $v$의 부호가 바뀌는 곳을 찾으면 하나도 빠뜨리지 않는다"는 말은 어떤 영점이 없을 때 옳은가?
:::

:::solution
1. [[nontrivial-zeros-of-zeta|자명하지 않은 영점과 임계띠]]의 (2)에 의해 $\rho$는 $\Upsilon$의 중복도 $m$인 영점이다. 실수부가 $\frac{1}{2}$인 $\rho$는 자명한 영점이 아니기 때문이다. [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)의 (나)에 의해 정칙함수 $g : \mathbb{C} - \{0, 1\} \to \mathbb{C}$가 있어 $g(\rho) \ne 0$이고 $\Upsilon(s) = (s - \rho)^m\,g(s)$이다. $s = \frac{1}{2} + iy$를 넣으면 $s - \rho = i(y - y_0)$이므로
   $$
   \begin{aligned}
   v(y) &= (y - y_0)^m\,k(y), \\
   k(y) &= i^m\,g\Bigl(\frac{1}{2} + iy\Bigr)
   \end{aligned}
   $$
   이다. $k$는 연속인 복소수값 함수이고 $k(y_0) \ne 0$이다. $y \ne y_0$이면 $k(y) = v(y)/(y - y_0)^m$이므로 $k(y)$는 실수인 복소수이다. 허수부 $\operatorname{Im} k$는 연속이고 $y_0$이 아닌 모든 점에서 $0$이므로 $y_0$에서도 $0$이다. 따라서 $k$의 값은 모두 실수이다.
2. $k$가 $y_0$에서 연속이고 $k(y_0) \ne 0$이므로, $|y - y_0| < \delta$인 모든 $y$에서 $k(y)$의 부호가 $k(y_0)$의 부호와 같은 양의 실수 $\delta$가 있다. $(y - y_0)^m$은 $y > y_0$이면 양수이고, $y < y_0$이면 $m$이 짝수일 때 양수, 홀수일 때 음수이다. 둘을 곱하면 된다.
3. 중복도가 짝수인 영점이 임계선 위에 없을 때이다. 1번과 2번에 의해 임계선 위의 영점에서 $v$의 부호가 바뀌는 것은 정확히 중복도가 홀수일 때이므로, 짝수인 것이 있으면 부호만 보고는 그것을 놓친다. "임계선 위의 완비 제타 함수"의 (4)는 부호가 바뀌면 영점이 있다는 한 방향만 말한다.
:::
