---
title: 베셀 함수의 푸아송 적분
title_en: Poisson's Integral for Bessel Functions
aliases: [베셀 함수의 푸아송 적분 표시, "Poisson's integral representation of Bessel functions", "Poisson integral for Bessel functions"]
kind: theorem
field: special-functions
msc: ["33C10"]
level: undergrad
summary: "차수가 −1/2 보다 크면 베셀 함수는 −1 부터 1 까지 (1 − s²)^(ν − 1/2) 에 cos(xs) 를 곱해 적분한 것이다. 지수함수를 급수로 펼쳐 항마다 베타 적분을 계산해 증명하고, 0 근처의 첫 항이 모든 x 에서 상한이 된다는 어림을 얻는다."
requires: [bessel-function, bessel-recurrence-relations, complex-number, complex-field, modulus-of-complex-number, complex-exponential-function, addition-law-of-complex-exponential, complex-beta-function, complex-gamma-function, gamma-function, gamma-of-one-half, factorial-from-zero, real-power, square-root-exists, cosine-and-sine, definition-of-pi, derivatives-of-cosine-and-sine, derivative-and-monotonicity, intermediate-value-theorem, periodicity-of-trigonometric-functions, improper-integral-of-complex-valued-function, calculus-of-complex-valued-improper-integrals, improper-integral-on-open-interval, improper-and-riemann-integral, termwise-integration-of-improper-integrals, uniform-convergence-and-complex-valued-integrals, exponential-power-series]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절, 식 (4.66) (p.123)"
    checked: original
    note: "출발점인 베셀 함수의 급수가 있는 자리이다. 이 항목은 이 급수의 계수를 베타 적분으로 바꾸어 적분 표시를 얻는다."
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 1절 The gamma and beta functions, 정의 9.2 (p.118); 정리 9.2 (pp.118–119)"
    checked: original
    note: "증명에서 항마다 쓰는 베타 적분의 정의와 그것을 감마함수로 쓴 식의 출처이다."
  - ref: zakrzewski-zoladek-hypergeometric
    loc: "Example 2.4, 식 (2.16) (p.10)"
    checked: original
    note: "차수가 ν 인 베셀 함수의 다른 적분 표시이다. 가중치가 (1 − τ) 의 거듭제곱이고, 적분하는 함수에 유수가 들어 있다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
베셀 함수 $\operatorname{J}_\nu$와 정함수 $\mathcal{C}_\nu$는 [[bessel-function|베셀 함수]]의 것이다. 복소수와 $i$, $\operatorname{Im}$은 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이다. 양의 실수에서의 $\Gamma$는 [[gamma-function|감마함수]], 계승은 [[factorial-from-zero]], 양수의 실수 거듭제곱은 [[real-power]], 제곱근은 [[square-root-exists]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]], 이상적분과 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다.

아래에서 $\int_{-1}^1$은 $(-1, 1)$ 위의, $\int_0^\pi$는 $(0, \pi)$ 위의 이상적분이다. $\nu$는 실수, $z$는 복소수, $x$는 양수이다. 다음이 성립한다.

1. (**$\mathcal{C}_\nu$의 적분 표시**) $\nu > -\frac{1}{2}$이면 다음 이상적분은 절대수렴하고
   $$
   \begin{aligned}
   &\mathcal{C}_\nu\Bigl(-\frac{z^2}{4}\Bigr) = \frac{1}{\sqrt{\pi}\,\Gamma(\nu + \frac{1}{2})} \\
   &\quad \cdot \int_{-1}^1 (1 - s^2)^{\nu-1/2}\exp(izs)\,ds
   \end{aligned}
   $$
   이다.
2. (**베셀 함수의 푸아송 적분**) $\nu > -\frac{1}{2}$이면
   $$
   \begin{aligned}
   &\operatorname{J}_\nu(x) = \frac{(x/2)^\nu}{\sqrt{\pi}\,\Gamma(\nu + \frac{1}{2})} \\
   &\quad \cdot \int_{-1}^1 (1 - s^2)^{\nu-1/2}\cos(xs)\,ds \\
   &\ = \frac{(x/2)^\nu}{\sqrt{\pi}\,\Gamma(\nu + \frac{1}{2})} \\
   &\quad \cdot \int_0^\pi (\sin\theta)^{2\nu}\cos(x\cos\theta)\,d\theta
   \end{aligned}
   $$
   이고, 두 이상적분은 절대수렴한다.
3. (**모든 $x$에서의 어림**)
   - (i) $\nu \ge -\frac{1}{2}$이면 모든 $x > 0$에서
     $$
     |\operatorname{J}_\nu(x)| \le \frac{1}{\Gamma(\nu + 1)}\Bigl(\frac{x}{2}\Bigr)^\nu
     $$
     이다.
   - (ii) $\nu > -\frac{1}{2}$이면 $\bigl|\mathcal{C}_\nu\bigl(-\frac{z^2}{4}\bigr)\bigr| \le \frac{\exp(|\operatorname{Im} z|)}{\Gamma(\nu + 1)}$이다. 따라서 $0$ 이상인 모든 정수 $n$에서
     $$
     \begin{aligned}
     |\operatorname{J}_n(z)| &\le \frac{1}{n!}\Bigl(\frac{|z|}{2}\Bigr)^n \\
     &\quad \cdot \exp(|\operatorname{Im} z|)
     \end{aligned}
     $$
     이다.
4. (**$(1 - s^2)^n$의 적분**) $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   &\int_{-1}^1 (1 - s^2)^n\exp(ixs)\,ds \\
   &\quad = n!\,\sqrt{\pi}\,\Bigl(\frac{2}{x}\Bigr)^{n+1/2}\operatorname{J}_{n+1/2}(x)
   \end{aligned}
   $$
   이다. 왼쪽은 닫힌구간 $[-1, 1]$ 위의 적분으로 읽어도 같다.
:::

:::english
The Bessel function $\operatorname{J}_\nu$ and the entire function $\mathcal{C}_\nu$ are those of the entry on Bessel functions. Complex numbers, $i$ and $\operatorname{Im}$, the convention for writing real numbers in the place of complex numbers, absolute values and the complex exponential function $\exp$ are those of their entries. The function $\Gamma$ on positive real numbers, factorials, real powers of positive numbers and square roots are those of their entries. Cosine and sine, $\pi$, and improper integrals with their absolute convergence are those of their entries.

Below, $\int_{-1}^1$ is an improper integral on $(-1, 1)$ and $\int_0^\pi$ one on $(0, \pi)$. Here $\nu$ is real, $z$ is complex and $x$ is positive. The following hold.

1. (Integral representation of $\mathcal{C}_\nu$) If $\nu > -\frac{1}{2}$, the following improper integral converges absolutely and
   $$
   \begin{aligned}
   &\mathcal{C}_\nu\Bigl(-\frac{z^2}{4}\Bigr) = \frac{1}{\sqrt{\pi}\,\Gamma(\nu + \frac{1}{2})} \\
   &\quad \cdot \int_{-1}^1 (1 - s^2)^{\nu-1/2}\exp(izs)\,ds .
   \end{aligned}
   $$
2. (Poisson's integral for Bessel functions) If $\nu > -\frac{1}{2}$, then
   $$
   \begin{aligned}
   &\operatorname{J}_\nu(x) = \frac{(x/2)^\nu}{\sqrt{\pi}\,\Gamma(\nu + \frac{1}{2})} \\
   &\quad \cdot \int_{-1}^1 (1 - s^2)^{\nu-1/2}\cos(xs)\,ds \\
   &\ = \frac{(x/2)^\nu}{\sqrt{\pi}\,\Gamma(\nu + \frac{1}{2})} \\
   &\quad \cdot \int_0^\pi (\sin\theta)^{2\nu}\cos(x\cos\theta)\,d\theta ,
   \end{aligned}
   $$
   and both improper integrals converge absolutely.
3. (Bounds for all $x$)
   - (i) If $\nu \ge -\frac{1}{2}$, then for all $x > 0$
     $$
     |\operatorname{J}_\nu(x)| \le \frac{1}{\Gamma(\nu + 1)}\Bigl(\frac{x}{2}\Bigr)^\nu .
     $$
   - (ii) If $\nu > -\frac{1}{2}$, then $\bigl|\mathcal{C}_\nu\bigl(-\frac{z^2}{4}\bigr)\bigr| \le \frac{\exp(|\operatorname{Im} z|)}{\Gamma(\nu + 1)}$. Hence for every integer $n$ at least $0$
     $$
     \begin{aligned}
     |\operatorname{J}_n(z)| &\le \frac{1}{n!}\Bigl(\frac{|z|}{2}\Bigr)^n \\
     &\quad \cdot \exp(|\operatorname{Im} z|) .
     \end{aligned}
     $$
4. (The integral of $(1 - s^2)^n$) For every integer $n$ at least $0$
   $$
   \begin{aligned}
   &\int_{-1}^1 (1 - s^2)^n\exp(ixs)\,ds \\
   &\quad = n!\,\sqrt{\pi}\,\Bigl(\frac{2}{x}\Bigr)^{n+1/2}\operatorname{J}_{n+1/2}(x) .
   \end{aligned}
   $$
   The left side may equally be read as an integral on the closed interval $[-1, 1]$.
:::

## 직관

푸아송 적분은 베셀 함수를 서로 다른 빠르기로 떨리는 코사인 $\cos(xs)$의 가중평균으로 봅니다. 빠르기 $s$는 $-1$과 $1$ 사이에 있고 가중치는 $(1 - s^2)^{\nu-1/2}$입니다. $\nu = \frac{1}{2}$이면 가중치가 고르므로 적분은 $\frac{2\sin x}{x}$이고, $\operatorname{J}_{1/2}$이 사인으로 쓰이는 까닭이 보입니다. $\nu$가 $-\frac{1}{2}$로 내려갈수록 가중치는 양 끝 $s = \pm 1$에 몰리고, 그 끝에 가까운 모습이 $\operatorname{J}_{-1/2}$의 $\cos x$입니다.

가중치의 합은 (3)의 상한을 줍니다. 코사인은 $1$을 넘지 않으므로 평균은 $x = 0$일 때의 값을 넘지 못합니다. 급수의 첫 항 $\frac{1}{\Gamma(\nu + 1)}\bigl(\frac{x}{2}\bigr)^\nu$이 $0$ 근처의 근삿값일 뿐 아니라 모든 $x$에서의 상한이라는 것은 급수만 보아서는 드러나지 않습니다.

베셀 적분과 닮았지만 쓰임이 다릅니다. 베셀 적분은 정수 차수에만 있고, 푸아송 적분은 $-\frac{1}{2}$보다 큰 모든 차수에 있습니다. 차수가 피적분함수의 위상이 아니라 가중치의 지수에 들어가기 때문입니다. 원판의 디리클레 문제를 푸는 식도 푸아송 적분이라고 부르지만, 그것과는 다른 식입니다.

## 증명

:::idea
$\exp(izs)$를 $s$의 급수로 펼쳐 항별로 적분한다. $s$의 홀수 거듭제곱은 사라지고, 짝수 거듭제곱의 적분은 베타 함수이다. $\Gamma(k + \frac{1}{2})$을 계승으로 쓰면 $\mathcal{C}_\nu$의 계수가 나온다.
:::

:::hint
$\int_0^1 s^{2k}(1 - s^2)^{\nu-1/2}\,ds$에서 $u = s^2$으로 치환해 보자.
:::

:::hint
(3)은 적분의 절댓값을 절댓값의 적분으로 누르고, $x = 0$일 때의 적분의 값을 쓴 것이다. $\nu = -\frac{1}{2}$은 따로 본다.
:::

:::proof
$\nu > -\frac{1}{2}$이라 하고 $s \in (-1, 1)$에서 $\omega(s) = (1 - s^2)^{\nu-1/2}$으로 쓴다. $\omega$는 연속이고 양수이다.

**1단계: 짝수와 홀수 거듭제곱의 적분.** $k$를 $0$ 이상인 정수라 하자. $k + \frac{1}{2} > 0$이고 $\nu + \frac{1}{2} > 0$이므로 $f(u) = u^{k-1/2}(1 - u)^{\nu-1/2}$의 $(0, 1)$ 위의 이상적분은 절대수렴하고 값은 $\operatorname{Beta}(k + \frac{1}{2}, \nu + \frac{1}{2})$이다([[complex-beta-function|복소 변수의 베타 함수]]의 (1)). $\varphi(s) = s^2$은 $(0, 1)$에서 연속미분가능하고 순증가하며 값 전체의 집합은 $(0, 1)$이다. $f(s^2) \cdot 2s = 2s^{2k}\omega(s)$이므로 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (1)에 의해
$$
\begin{aligned}
&2\int_0^1 s^{2k}\omega(s)\,ds \\
&\quad = \operatorname{Beta}\Bigl(k + \frac{1}{2}, \nu + \frac{1}{2}\Bigr)
\end{aligned}
$$
이다. $s^{2k}\omega(s)$는 $0$에서도 연속이므로 $[0, 1)$ 위의 이상적분도 같은 값으로 수렴한다([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (7), [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (4)). 치환과 부분적분의 (2)의 (ii)로 $s$를 $-s$로 바꾸면 $(-1, 0]$ 위의 값도 같다. 이상적분의 (7)에 의해
$$
\begin{aligned}
&\int_{-1}^1 s^{2k}\omega(s)\,ds \\
&\quad = \operatorname{Beta}\Bigl(k + \frac{1}{2}, \nu + \frac{1}{2}\Bigr)
\end{aligned}
$$
이다. $|s|^{2k+1}\omega(s) \le \omega(s)$이므로 $s^{2k+1}\omega(s)$의 이상적분도 절대수렴하고, $s$를 $-s$로 바꾸면 부호가 바뀌므로 그 값은 $0$이다.

**2단계: 항별 적분.** $z$를 고정하고 $f_m(s) = \frac{(iz)^m}{m!}\,s^m\omega(s)$로 두자($m \ge 0$). [[complex-exponential-function|복소 지수함수]]의 정의에 의해 모든 $s \in (-1, 1)$에서 $\sum_{m=0}^{\infty} f_m(s) = \omega(s)\exp(izs)$이다. $-1 < c < d < 1$이면 $[c, d]$에서 연속인 $\omega$는 어떤 수 $B$ 이하이고 $|f_m(s)| \le \frac{B|z|^m}{m!}$이므로, [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)의 (iv)에 의해 이 급수는 $[c, d]$ 위에서 고르게 수렴한다. 또 1단계의 $k = 0$인 경우에 의해
$$
\begin{aligned}
&\int_{-1}^1 |f_m(s)|\,ds \\
&\quad \le \frac{|z|^m}{m!}\operatorname{Beta}\Bigl(\frac{1}{2}, \nu + \frac{1}{2}\Bigr)
\end{aligned}
$$
이고 오른쪽의 급수는 [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 수렴한다. 따라서 [[termwise-integration-of-improper-integrals|이상적분의 항별 적분]]의 (4)를 쓸 수 있다. $m$이 홀수인 항의 적분은 $0$이므로 $\omega(s)\exp(izs)$의 이상적분은 절대수렴하고
$$
\begin{aligned}
&\int_{-1}^1 \omega(s)\exp(izs)\,ds \\
&\quad = \sum_{k=0}^{\infty} \frac{(-1)^kz^{2k}}{(2k)!} \\
&\qquad \cdot \operatorname{Beta}\Bigl(k + \frac{1}{2}, \nu + \frac{1}{2}\Bigr)
\end{aligned}
$$
이다.

**3단계: (1).** 복소 변수의 베타 함수의 (4)와 [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (2)에 의해
$$
\begin{aligned}
&\frac{1}{(2k)!}\operatorname{Beta}\Bigl(k + \frac{1}{2}, \nu + \frac{1}{2}\Bigr) \\
&\ = \frac{1}{(2k)!}\,\Gamma\Bigl(k + \frac{1}{2}\Bigr)\,\Gamma\Bigl(\nu + \frac{1}{2}\Bigr) \\
&\qquad \cdot \mathsf{G}(\nu + k + 1) \\
&\ = \sqrt{\pi}\,\Gamma\Bigl(\nu + \frac{1}{2}\Bigr)\,\frac{\mathsf{G}(\nu + k + 1)}{4^k\,k!}
\end{aligned}
$$
이다. 2단계에 넣으면 합은 $\sqrt{\pi}\,\Gamma(\nu + \frac{1}{2})\,\mathcal{C}_\nu\bigl(-\frac{z^2}{4}\bigr)$이다.

**4단계: (2).** (1)에서 $z = x$로 두고 $\bigl(\frac{x}{2}\bigr)^\nu$을 곱하면 왼쪽은 $\operatorname{J}_\nu(x)$이고 실수이다. 오른쪽에서 $\omega(s)\exp(ixs)$의 실수부는 $\omega(s)\cos(xs)$이므로 첫 등식을 얻는다. $|\omega(s)\cos(xs)| \le \omega(s)$이므로 이 이상적분은 절대수렴한다.

$(0, \pi)$에서 $\psi(\theta) = \cos\theta$는 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 연속미분가능하고 $\psi'(\theta) = -\sin\theta$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\sin\theta = \cos\bigl(\theta - \frac{\pi}{2}\bigr)$이고 $\bigl|\theta - \frac{\pi}{2}\bigr| < \frac{\pi}{2}$이므로 [[definition-of-pi|원주율]]의 (2)의 (iii)에 의해 $\sin\theta > 0$이다. 따라서 $\psi$는 순감소이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)), $(\cos\theta)^2 = 1 - (\sin\theta)^2 < 1$이므로 $-1 < \psi(\theta) < 1$이다. $\cos 0 = 1$이고 $\cos\pi = -1$이므로(주기성의 (1)) [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $(-1, 1)$의 모든 수가 $\psi$의 값이다. $1 - (\cos\theta)^2 = (\sin\theta)^2$이므로
$$
\begin{aligned}
&\omega(\cos\theta)\cos(x\cos\theta)\,|\psi'(\theta)| \\
&\quad = (\sin\theta)^{2\nu}\cos(x\cos\theta)
\end{aligned}
$$
이고, 치환과 부분적분의 (1)이 둘째 등식을 준다. 이것을 $\omega(s)|\cos(xs)|$에 쓰면 뒤의 이상적분도 절대수렴한다.

**5단계: (3).** $\nu > -\frac{1}{2}$이라 하자. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|s| < 1$에서
$$
\begin{aligned}
|\exp(izs)| &= \exp(-s\operatorname{Im} z) \\
&\le \exp(|\operatorname{Im} z|)
\end{aligned}
$$
이다. 이상적분의 (6)의 (i)과 1단계의 $k = 0$인 경우에 의해
$$
\begin{aligned}
&\Bigl|\int_{-1}^1 \omega(s)\exp(izs)\,ds\Bigr| \\
&\quad \le \exp(|\operatorname{Im} z|)\operatorname{Beta}\Bigl(\frac{1}{2}, \nu + \frac{1}{2}\Bigr) \\
&\quad = \exp(|\operatorname{Im} z|)\,\frac{\sqrt{\pi}\,\Gamma(\nu + \frac{1}{2})}{\Gamma(\nu + 1)}
\end{aligned}
$$
이다. (1)에 넣으면 (ii)의 앞의 식이고, $\nu = n$으로 두고 $\bigl(\frac{|z|}{2}\bigr)^n$을 곱하면 뒤의 식이다. $z = x$이면 $\operatorname{Im} z = 0$이므로 $\bigl(\frac{x}{2}\bigr)^\nu$을 곱해 (i)을 얻는다. $\nu = -\frac{1}{2}$이면 [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (4)에 의해
$$
\begin{aligned}
|\operatorname{J}_{-1/2}(x)| &= \sqrt{\frac{2}{\pi x}}\,|\cos x| \\
&\le \frac{1}{\sqrt{\pi}}\Bigl(\frac{x}{2}\Bigr)^{-1/2}
\end{aligned}
$$
이고 $\Gamma(\frac{1}{2}) = \sqrt{\pi}$이다.

**6단계: (4).** (1)에서 $\nu = n + \frac{1}{2}$, $z = x$로 두면 $\nu - \frac{1}{2} = n$이고 $\Gamma(n + 1) = n!$이며([[complex-gamma-function|복소 감마함수]]의 (4)), $\mathcal{C}_\nu\bigl(-\frac{x^2}{4}\bigr) = \bigl(\frac{x}{2}\bigr)^{-\nu}\operatorname{J}_\nu(x)$이다. 피적분함수의 실수부와 허수부는 $[-1, 1]$에서 연속이므로 [[improper-and-riemann-integral|이상적분과 리만 적분의 일치]]의 (1)의 (iii)에 의해 닫힌구간 위의 적분과 값이 같다.
:::

## 예시와 반례

:::example[$\nu = \frac{1}{2}$에서의 확인]
$\nu = \frac{1}{2}$이면 가중치는 $1$이고 $\Gamma(1) = 1$입니다. $\int_{-1}^1 \cos(xs)\,ds = \frac{2\sin x}{x}$이므로 (2)는
$$
\begin{aligned}
\operatorname{J}_{1/2}(x) &= \frac{1}{\sqrt{\pi}}\sqrt{\frac{x}{2}} \cdot \frac{2\sin x}{x} \\
&= \sqrt{\frac{2}{\pi x}}\,\sin x
\end{aligned}
$$
가 됩니다. [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (4)와 같은 식입니다.
:::

:::example[$\nu = 0$에서 두 적분 표시 견주기]
$\nu = 0$이면 (2)의 둘째 식은
$$
\operatorname{J}_0(x) = \frac{1}{\pi}\int_0^\pi \cos(x\cos\theta)\,d\theta
$$
입니다. 베셀 적분에서는 $\cos\theta$ 자리에 $\sin\theta$가 있습니다. $\theta$가 $0$부터 $\pi$까지 움직일 때 $|\cos\theta|$와 $|\sin\theta|$는 같은 값을 같은 빈도로 지나고 코사인은 짝함수이므로 두 적분의 값이 같습니다.
:::

:::counterexample[$\nu = -\frac{1}{2}$에서의 (2)]
$\nu = -\frac{1}{2}$이면 (2)의 오른쪽은 뜻이 없습니다. $\Gamma(0)$은 정의되지 않고, 가중치 $(1 - s^2)^{-1}$의 이상적분도 발산합니다. $0 \le s < 1$에서 $\frac{1}{1 - s^2} \ge \frac{1}{2(1 - s)}$이기 때문입니다. 그래도 (3)의 (i)은 이 차수에서 성립하고, $x = \pi$에서는 $|\cos\pi| = 1$이므로 등호가 성립합니다.
:::

:::counterexample[$-1 < \nu < -\frac{1}{2}$에서의 (3)]
(3)의 (i)은 $\nu \ge -\frac{1}{2}$을 벗어나면 거짓일 수 있습니다. $\nu = -\frac{3}{4}$이고 $x = \pi$일 때 오른쪽은 $\frac{1}{\Gamma(1/4)}\bigl(\frac{\pi}{2}\bigr)^{-3/4} = 0.1966\ldots$이지만, 급수로 계산한 $\operatorname{J}_{-3/4}(\pi)$의 값은 $-0.4\ldots$이어서 절댓값이 더 큽니다.
:::

## 확인 질문

:::check[$(1 - s^2)\cos(xs)$의 적분]
$x > 0$일 때 $\int_{-1}^1 (1 - s^2)\cos(xs)\,ds$를 사인과 코사인으로 쓰십시오.

**답.** (4)에서 $n = 1$이고, $\operatorname{J}_{3/2}(x) = \sqrt{\frac{2}{\pi x}}\bigl(\frac{\sin x}{x} - \cos x\bigr)$입니다. 실수부를 보면
$$
\begin{aligned}
&\sqrt{\pi}\,\Bigl(\frac{2}{x}\Bigr)^{3/2}\sqrt{\frac{2}{\pi x}}\Bigl(\frac{\sin x}{x} - \cos x\Bigr) \\
&\quad = \frac{4}{x^2}\Bigl(\frac{\sin x}{x} - \cos x\Bigr)
\end{aligned}
$$
입니다. $x$가 $0$으로 가면 이 값은 $\int_{-1}^1 (1 - s^2)\,ds = \frac{4}{3}$으로 갑니다.
:::

:::check[두 어림 가운데 어느 것이 좋은가]
실수 $x > 0$에서 $|\operatorname{J}_1(x)|$의 상한으로 (3)의 $\frac{x}{2}$와 [[bessel-function|베셀 함수]]의 (5)의 $\frac{x}{2}\exp\bigl(\frac{x^2}{8}\bigr)$ 가운데 어느 것이 작습니까? 복소수 $z = iy$($y > 0$)에서는 어떻습니까?

**답.** 실수에서는 $\exp\bigl(\frac{x^2}{8}\bigr) > 1$이므로 (3)이 늘 작습니다. $z = iy$이면 (3)은 $\frac{y}{2}\exp(y)$, 베셀 함수의 (5)는 $\frac{y}{2}\exp\bigl(\frac{y^2}{8}\bigr)$입니다. $y < 8$이면 뒤의 것이 작고, $y > 8$이면 (3)이 작으며, $y = 8$이면 같습니다.
:::
