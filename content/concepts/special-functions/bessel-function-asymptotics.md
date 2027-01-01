---
title: 베셀 함수의 점근 전개
title_en: Asymptotics of Bessel Functions for Large Argument
aliases: [베셀 함수의 점근 공식, 한켈 전개, "asymptotic expansion of Bessel functions", "Hankel's asymptotic expansion"]
kind: theorem
field: special-functions
msc: ["33C10", "41A60", "34E05"]
level: undergrad
summary: "모든 실수 차수 ν 에서 베셀 함수는 x 가 커질 때 √(2/(πx)) 에 cos(x − νπ/2 − π/4) 를 곱한 것에 다가가고 차는 x^(−3/2) 의 상수배 이하이다. 1/x 의 거듭제곱을 곱한 항을 차례로 더해 어림을 원하는 차수까지 좋게 하고, 반정수 차수에서는 그 합이 유한한 등식이 된다는 것을 증명한다."
requires: [bessel-function, real-power, square-root-exists, definition-of-pi, cosine-and-sine, rising-factorial, factorial-from-zero, derivative, complex-number, complex-field, modulus-of-complex-number, complex-exponential-function, asymptotic-expansion, bessel-recurrence-relations, bessel-differential-equation, derivative-and-monotonicity, exponential-function, derivative-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, p-integrals, improper-integral-of-complex-valued-function, periodicity-of-trigonometric-functions, poisson-integral-for-bessel-functions, calculus-of-complex-valued-improper-integrals, oscillatory-integral-with-an-endpoint-singularity, addition-law-of-complex-exponential, derivatives-of-cosine-and-sine, gamma-function, complex-series, exponential-power-series]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "5.5절 Oscillation theory, Problem 5.31 (p.175)"
    checked: original
    note: "베셀 방정식의 해의 점근식을 둘째 항까지 적는 연습문제이다. 위상과 진폭은 해에 따라 정해지는 상수 b, a 로 남겨 두고, 프뤼퍼 변환을 쓰라는 힌트를 준다. 이 항목의 (1)과 (2)는 제1종 베셀 함수에서 그 상수를 정하고, (3)은 항의 개수를 늘린다. 제곱근을 곱해 1계 항을 없애는 첫 단계는 힌트와 같고, 그 뒤는 프뤼퍼 변환 대신 적분으로 어림한다. 출처의 도함수의 식은 둘째 항이 맞지 않는다. 차수가 1/2 일 때의 해 x^(−1/2) sin x 의 도함수에는 −x^(−3/2) sin x 의 절반이 있는데 출처의 식에서는 그 항이 0 이다. (2)는 첫째 항만 말하므로 이것과 상관없다."
  - ref: temme-uniform-asymptotic
    loc: "2.1절, Example 2.2, 식 (2.4)–(2.7) (p.6)과 그 뒤의 설명 (p.7); 4.2절 The Airy-type expansion, Figure 2 와 식 (4.19) (p.22), 식 (4.26), (4.27) (p.23)"
    checked: original
    note: "변형 베셀 함수 K 의 점근 전개이다. 출처의 계수 c_n(ν)/(n! 8^n) 은 이 항목의 a_n(ν) 와 같다. 출처는 ν 가 ±1/2, ±3/2, … 이면 전개가 끝나 유한한 등식이 된다는 것과 ν 가 크면 전개의 성질이 깨진다는 것을 적고, 다른 베셀 함수의 전개도 이 예에서 얻을 수 있다고 말한다. 출처의 방법은 왓슨 보조정리이고, 이 항목은 미분방정식으로 계수를 정한다. 4.2절은 차수가 커질 때의 전개를 에어리 함수로 적고, 차수 50 의 그래프로 x 가 차수를 지날 때 떨리기 시작하는 것을 보인다. 반례 '모든 차수에 통하는 상수 $C$' 의 끝에 적은 현상이다."
  - ref: zakrzewski-zoladek-hypergeometric
    loc: "2.2절, Example 2.4, 식 (2.15) (p.9); 2.3.3소절, Theorem 3, 식 (2.42)와 (2.43) (p.16)"
    checked: original
    note: "위쪽 매개변수가 없는 초기하함수가 t 가 커질 때 갖는 첫째 항과 그 상수이다. 아래쪽 매개변수가 ν + 1 하나일 때 식 (2.15)를 따라 t = −x²/4 로 두면 (1)의 첫째 항이 나온다. 출처는 정류위상과 끝점 가까이의 적분의 어림으로 증명하며, 이 상수가 주어진 부채꼴에서 지배적인 해에 대해서만 옳다고 적는다(p.15–16). t 가 음수이면 두 해의 크기가 같다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
베셀 함수 $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$는 [[bessel-function|베셀 함수]]의 것이다. 도함수는 [[derivative]], 양수의 실수 거듭제곱은 [[real-power]], 제곱근은 [[square-root-exists]], $\pi$는 [[definition-of-pi|원주율]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], 올림 계승 $a^{\overline{n}}$은 [[rising-factorial|올림 계승]], 계승은 [[factorial-from-zero]]의 것이다.

$\nu$는 실수, $x$는 양수, $n$과 $N$은 $0$ 이상인 정수이다.
$$
\begin{aligned}
\omega_\nu(x) &= x - \frac{\nu\pi}{2} - \frac{\pi}{4}, \\
a_n(\nu) &= \frac{(-1)^n}{2^n\,n!}\Bigl(\frac12 - \nu\Bigr)^{\overline{n}}\Bigl(\frac12 + \nu\Bigr)^{\overline{n}}
\end{aligned}
$$
으로 둔다. $a_0(\nu) = 1$이고
$$
a_{n+1}(\nu) = \frac{\nu^2 - (n + \frac12)^2}{2(n + 1)}\,a_n(\nu)
$$
이다. 이 기호들은 이 항목과 이 항목을 인용하는 곳에서 쓴다. 다음이 성립한다.

1. (**첫째 항**) 실수 $C$가 있어 모든 $x \ge 1$에서
   $$
   \begin{aligned}
   &\Bigl| \operatorname{J}_\nu(x) - \sqrt{\frac{2}{\pi x}}\,\cos\omega_\nu(x) \Bigr| \\
   &\quad \le C x^{-3/2}
   \end{aligned}
   $$
   이다.
2. (도함수) 실수 $C$가 있어 모든 $x \ge 1$에서
   $$
   \begin{aligned}
   &\Bigl| \operatorname{J}_\nu'(x) + \sqrt{\frac{2}{\pi x}}\,\sin\omega_\nu(x) \Bigr| \\
   &\quad \le C x^{-3/2}
   \end{aligned}
   $$
   이다.
3. (**$N$번째 항까지**) 모든 $N$에 대하여 실수 $C$가 있어 모든 $x \ge 1$에서
   $$
   \begin{aligned}
   &\Bigl| \sqrt{\frac{\pi x}{2}}\,\operatorname{J}_\nu(x) \\
   &\quad - \sum_{n=0}^{N} \frac{a_n(\nu)}{x^n} \\
   &\qquad \cdot \cos\Bigl(\omega_\nu(x) + \frac{n\pi}{2}\Bigr) \Bigr| \\
   &\quad \le C x^{-N-1}
   \end{aligned}
   $$
   이다. $N = 2$일 때의 합은 다음과 같다.
   $$
   \begin{aligned}
   &\cos\omega_\nu(x) - \frac{4\nu^2 - 1}{8x}\sin\omega_\nu(x) \\
   &\ - \frac{(4\nu^2 - 1)(4\nu^2 - 9)}{128x^2}\cos\omega_\nu(x)
   \end{aligned}
   $$
4. (**합이 끝나는 차수**)
   - (i) $m$이 $0$ 이상인 정수이고 $|\nu| = m + \frac12$이면, $n > m$인 모든 $n$에서 $a_n(\nu) = 0$이고 모든 $x > 0$에서
     $$
     \begin{aligned}
     &\sqrt{\frac{\pi x}{2}}\,\operatorname{J}_\nu(x) \\
     &\ = \sum_{n=0}^{m} \frac{a_n(\nu)}{x^n} \\
     &\qquad \cdot \cos\Bigl(\omega_\nu(x) + \frac{n\pi}{2}\Bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $|\nu|$가 그런 꼴이 아니면 모든 $n$에서 $a_n(\nu) \ne 0$이고, 어느 $x > 0$에서도 급수
     $$
     \begin{aligned}
     &\sum_{n=0}^{\infty} \frac{a_n(\nu)}{x^n} \\
     &\quad \cdot \cos\Bigl(\omega_\nu(x) + \frac{n\pi}{2}\Bigr)
     \end{aligned}
     $$
     는 수렴하지 않는다.

(1)과 (2)의 $C$는 $\nu$로, (3)의 $C$는 $\nu$와 $N$으로 정해지고 $x$와 상관없다. $\nu$와 상관없는 $C$가 있다고는 말하지 않는다.
:::

:::english
The Bessel functions $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$ are those of their entry. Derivatives, real powers of positive numbers, square roots, $\pi$, cosine and sine, rising factorials $a^{\overline{n}}$ and factorials are those of their entries.

Let $\nu$ be a real number, $x$ a positive number, and $n$, $N$ nonnegative integers. Put
$$
\begin{aligned}
\omega_\nu(x) &= x - \frac{\nu\pi}{2} - \frac{\pi}{4}, \\
a_n(\nu) &= \frac{(-1)^n}{2^n\,n!}\Bigl(\frac12 - \nu\Bigr)^{\overline{n}}\Bigl(\frac12 + \nu\Bigr)^{\overline{n}} .
\end{aligned}
$$
Then $a_0(\nu) = 1$ and
$$
a_{n+1}(\nu) = \frac{\nu^2 - (n + \frac12)^2}{2(n + 1)}\,a_n(\nu) .
$$
This notation is used in this entry and where this entry is cited. The following hold.

1. (**Leading term**) There is a real number $C$ such that for every $x \ge 1$
   $$
   \begin{aligned}
   &\Bigl| \operatorname{J}_\nu(x) - \sqrt{\frac{2}{\pi x}}\,\cos\omega_\nu(x) \Bigr| \\
   &\quad \le C x^{-3/2} .
   \end{aligned}
   $$
2. (Derivative) There is a real number $C$ such that for every $x \ge 1$
   $$
   \begin{aligned}
   &\Bigl| \operatorname{J}_\nu'(x) + \sqrt{\frac{2}{\pi x}}\,\sin\omega_\nu(x) \Bigr| \\
   &\quad \le C x^{-3/2} .
   \end{aligned}
   $$
3. (**Up to the $N$th term**) For every $N$ there is a real number $C$ such that for every $x \ge 1$
   $$
   \begin{aligned}
   &\Bigl| \sqrt{\frac{\pi x}{2}}\,\operatorname{J}_\nu(x) \\
   &\quad - \sum_{n=0}^{N} \frac{a_n(\nu)}{x^n} \\
   &\qquad \cdot \cos\Bigl(\omega_\nu(x) + \frac{n\pi}{2}\Bigr) \Bigr| \\
   &\quad \le C x^{-N-1} .
   \end{aligned}
   $$
   For $N = 2$ the sum is
   $$
   \begin{aligned}
   &\cos\omega_\nu(x) - \frac{4\nu^2 - 1}{8x}\sin\omega_\nu(x) \\
   &\ - \frac{(4\nu^2 - 1)(4\nu^2 - 9)}{128x^2}\cos\omega_\nu(x) .
   \end{aligned}
   $$
4. (**Orders for which the sum terminates**)
   - (i) If $m$ is a nonnegative integer and $|\nu| = m + \frac12$, then $a_n(\nu) = 0$ for every $n > m$, and for every $x > 0$
     $$
     \begin{aligned}
     &\sqrt{\frac{\pi x}{2}}\,\operatorname{J}_\nu(x) \\
     &\ = \sum_{n=0}^{m} \frac{a_n(\nu)}{x^n} \\
     &\qquad \cdot \cos\Bigl(\omega_\nu(x) + \frac{n\pi}{2}\Bigr) .
     \end{aligned}
     $$
   - (ii) If $|\nu|$ is not of that form, then $a_n(\nu) \ne 0$ for every $n$, and for no $x > 0$ does the series
     $$
     \begin{aligned}
     &\sum_{n=0}^{\infty} \frac{a_n(\nu)}{x^n} \\
     &\quad \cdot \cos\Bigl(\omega_\nu(x) + \frac{n\pi}{2}\Bigr)
     \end{aligned}
     $$
     converge.

The $C$ in (1) and (2) is determined by $\nu$, and the $C$ in (3) by $\nu$ and $N$; they do not depend on $x$. It is not claimed that $C$ can be chosen independently of $\nu$.
:::

## 직관

$v(x) = \sqrt{x}\,\operatorname{J}_\nu(x)$는 $v'' + v = \frac{\nu^2 - 1/4}{x^2}v$를 만족합니다. $x$가 크면 오른쪽은 아주 작으므로 $v$는 $v'' + v = 0$의 해, 곧 진폭과 위상이 정해진 코사인 하나에 다가갑니다. 용수철에 달린 추를 아주 약하게, 그것도 갈수록 더 약하게 건드리는 것과 같습니다. 건드린 양을 모두 더해도 유한하므로($\frac{1}{x^2}$의 적분이 수렴하므로) 추는 결국 한 가지 떨림으로 자리를 잡습니다.

방정식은 여기까지만 말합니다. 어떤 진폭과 위상으로 자리 잡는지는 해마다 다르고, $0$ 근처의 급수로 정한 $\operatorname{J}_\nu$가 멀리서 어떤 위상을 갖는지는 방정식만으로 알 수 없습니다. 이 둘을 잇는 것이 푸아송 적분입니다. 적분은 모든 $x$에서 성립하므로 $0$ 근처의 정보를 멀리까지 나릅니다. 차수가 $1$ 늘 때마다 위상이 $\frac{\pi}{2}$씩 늦어지는 것은 점화식이 알려 줍니다.

(3)의 합은 [[asymptotic-expansion|점근 전개]]와 같은 쓰임새입니다. 다만 그 항목의 정의에서는 계수가 상수인데 여기서는 계수 자리에 $x$와 함께 떨리는 코사인이 곱해져 있으므로, 정의를 그대로 쓰지 않고 오차의 부등식으로 적었습니다.

## 증명

:::idea
$V(x) = \sqrt{\pi x/2}\,\operatorname{J}_\nu(x)$의 방정식에서 $V - iV'$이 $z\exp(ix)$ 꼴로 다가간다는 것을 먼저 보인다. 상수 $z$는 차수가 작을 때 푸아송 적분으로 정하고 점화식으로 모든 차수에 옮긴다. 더 많은 항은 방정식에 넣어 오차를 적분으로 되풀이해 줄인다.
:::

:::hint
$V^2 + V'^2$을 미분해 $V$와 $V'$이 유계임을 보이자. 그다음 $\exp(-ix)(V - iV')$의 도함수는 얼마나 작은가?
:::

:::hint
푸아송 적분에서 $s = 1 - t$로 바꾸면 끝점 $t = 0$에 특이점 $t^{\nu - 1/2}$이 있는 진동 적분이 된다.
:::

:::hint
$r'' + r = h$이고 $r$과 $r'$이 무한대에서 $0$으로 가면 $|r(x)| \le \int_x^\infty |h|$이다.
:::

:::proof
복소수와 그 $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소수에서의 $\exp$는 [[complex-exponential-function]], 실수에서의 $\exp$는 [[exponential-function]]의 것이다.

$k = \nu^2 - \frac14$, $V(x) = \sqrt{\frac{\pi x}{2}}\,\operatorname{J}_\nu(x)$로 두자. 차수를 밝힐 때는 $V_\nu$로 쓴다. [[bessel-differential-equation|베셀 방정식]]의 (4)에 의해 $(0, \infty)$에서
$$
V'' + V = \frac{k}{x^2}V
$$
이다. 이것을 식 1이라 부른다. $a_n(\nu)$의 점화식은 [[rising-factorial|올림 계승]]의 (1)과
$$
\begin{aligned}
&\Bigl(\frac12 - \nu + n\Bigr)\Bigl(\frac12 + \nu + n\Bigr) \\
&\quad = \Bigl(n + \frac12\Bigr)^2 - \nu^2
\end{aligned}
$$
에서 나온다. 실수 $\theta$에서 $|\exp(i\theta)| = 1$인 것([[addition-law-of-complex-exponential]]의 (5))을 되풀이하여 쓴다.

**1단계: $V$와 $V'$은 유계이다.** $x_0 > 0$이라 하고 $E = V^2 + V'^2$으로 두자. 식 1에 의해 $E' = 2V'(V + V'') = \frac{2k}{x^2}VV'$이고 $2|VV'| \le E$이므로 $E' \le \frac{|k|}{x^2}E$이다. 따라서 $x$에서의 값이 $E(x)\exp\bigl(\frac{|k|}{x}\bigr)$인 함수의 도함수
$$
\Bigl(E'(x) - \frac{|k|}{x^2}E(x)\Bigr)\exp\Bigl(\frac{|k|}{x}\Bigr)
$$
는 $0$ 이하이고, 이 함수는 단조감소이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)). $\exp\bigl(\frac{|k|}{x}\bigr) \ge 1$이므로 $x \ge x_0$이면 $E(x) \le E(x_0)\exp\bigl(\frac{|k|}{x_0}\bigr)$이다. 그러므로 실수 $M$이 있어 모든 $x \ge x_0$에서 $|V(x)| \le M$이고 $|V'(x)| \le M$이다.

**2단계: 한 가지 떨림으로 다가간다.** $x_0 = 1$로 두고 $Z(x) = \exp(-ix)(V(x) - iV'(x))$라 하자. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5)와 (8), 식 1에 의해
$$
\begin{aligned}
Z'(x) &= \exp(-ix)\bigl(-iV - V' \\
&\qquad + V' - iV''\bigr) \\
&= -\frac{ik}{x^2}\exp(-ix)V(x)
\end{aligned}
$$
이므로 $|Z'(x)| \le \frac{|k|M}{x^2}$이다. [[p-integrals]]의 (1)과 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (i)에 의해 $[x, \infty)$ 위의 $Z'$의 이상적분은 절대수렴하고 그 절댓값은 $\frac{|k|M}{x}$ 이하이다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 $Z$는 $\infty$에서 어떤 복소수 $z_\nu$로 수렴하고 $|Z(x) - z_\nu| \le \frac{|k|M}{x}$이다. $V - iV' = Z(x)\exp(ix)$의 실수부와 허수부를 읽으면 모든 $x \ge 1$에서
$$
\begin{aligned}
\bigl|V(x) - \operatorname{Re}\bigl(z_\nu\exp(ix)\bigr)\bigr| &\le \frac{|k|M}{x}, \\
\bigl|V'(x) + \operatorname{Im}\bigl(z_\nu\exp(ix)\bigr)\bigr| &\le \frac{|k|M}{x}
\end{aligned}
$$
이다. 이 두 부등식을 식 2라 부른다.

$z$, $z'$이 복소수이고 $\operatorname{Re}(z\exp(ix)) - \operatorname{Re}(z'\exp(ix))$가 $\infty$에서 $0$으로 수렴하면 $z = z'$이다. $x = 2\pi j$와 $x = 2\pi j - \frac{\pi}{2}$($j$는 자연수)에서 이 값은 각각 $\operatorname{Re}(z - z')$과 $\operatorname{Im}(z - z')$이기 때문이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)과 (2)). 이것을 유일성이라 부른다.

**3단계: $z_\nu$의 값.** 모든 실수 $\nu$에서
$$
z_\nu = \exp\Bigl(-\frac{i\nu\pi}{2} - \frac{i\pi}{4}\Bigr)
$$
임을 보이자.

*차수를 $1$ 옮기기.* [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (2)에 의해 $\operatorname{J}_{\nu+1} = \frac{\nu}{x}\operatorname{J}_\nu - \operatorname{J}_\nu'$이고, $V_\nu' = \sqrt{\frac{\pi x}{2}}\bigl(\operatorname{J}_\nu' + \frac{1}{2x}\operatorname{J}_\nu\bigr)$이므로
$$
V_{\nu+1} = \frac{\nu + \frac12}{x}V_\nu - V_\nu'
$$
이다. 식 2와 1단계에 의해 $V_{\nu+1}(x) - \operatorname{Im}(z_\nu\exp(ix))$는 $\infty$에서 $0$으로 수렴하고, $\operatorname{Im} w = \operatorname{Re}(-iw)$이므로 유일성에 의해 $z_{\nu+1} = -iz_\nu$이다. $\exp\bigl(-\frac{i\pi}{2}\bigr) = -i$이므로 위의 식은 $\nu$에서 성립하는 것과 $\nu + 1$에서 성립하는 것이 같다. 모든 실수는 $-\frac12 < \nu \le \frac12$인 $\nu$에 정수를 더한 것이므로 이 범위에서 보이면 된다.

*$\nu = \frac12$.* 같은 항목의 (4)에 의해 $V_{1/2}(x) = \sin x = \operatorname{Re}(-i\exp(ix))$이고, $-i = \exp\bigl(-\frac{i\pi}{4} - \frac{i\pi}{4}\bigr)$이다.

*$-\frac12 < \nu < \frac12$.* $\mu = \nu + \frac12$로 두면 $0 < \mu < 1$이다. [[poisson-integral-for-bessel-functions|베셀 함수의 푸아송 적분]]의 (2)에서 적분하는 함수는 짝함수이므로 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)에 의해 $(-1, 1)$ 위의 적분은 $[0, 1)$ 위의 적분의 두 배이고, $s = 1 - t$로 바꾸면 $1 - s^2 = t(2 - t)$이므로
$$
\begin{aligned}
\operatorname{J}_\nu(x) &= \frac{2(x/2)^\nu}{\sqrt{\pi}\,\Gamma(\mu)}\operatorname{Re}\bigl(\exp(ix)I(x)\bigr), \\
I(x) &= \int_0^1 t^{\mu-1}(2 - t)^{\mu-1} \\
&\qquad\quad \cdot \exp(-ixt)\,dt
\end{aligned}
$$
이다($\Gamma$는 [[gamma-function|감마함수]]의 것이다). $g(t) = (2 - t)^{\mu-1}$은 $[0, 1]$에서 연속미분가능하고 $g(0) = 2^{\mu-1}$이므로, [[oscillatory-integral-with-an-endpoint-singularity|끝점에 특이점이 있는 진동 적분]]의 (5)를 $b = 1$, $\sigma = -1$로 쓰면 실수 $C_1$이 있어 모든 $x > 0$에서
$$
\begin{aligned}
&\Bigl| I(x) - 2^{\mu-1}\Gamma(\mu)\exp\Bigl(-\frac{i\pi\mu}{2}\Bigr)x^{-\mu} \Bigr| \\
&\quad \le \frac{C_1}{x}
\end{aligned}
$$
이다. $2 \cdot 2^{-\nu} \cdot 2^{\mu-1} = \sqrt{2}$이고 $x^{\nu-\mu} = x^{-1/2}$이므로, $\sqrt{\frac{\pi x}{2}}$를 곱하면 어떤 실수 $C_2$로
$$
\begin{aligned}
&\Bigl| V(x) - \cos\Bigl(x - \frac{\pi\mu}{2}\Bigr) \Bigr| \\
&\quad \le C_2\,x^{\nu-1/2}
\end{aligned}
$$
이다. $\nu < \frac12$이므로 오른쪽은 $\infty$에서 $0$으로 수렴한다. $\frac{\pi\mu}{2} = \frac{\nu\pi}{2} + \frac{\pi}{4}$이므로 식 2와 유일성에 의해 $z_\nu$는 위의 값이다.

**4단계: (1)과 (2).** $z_\nu\exp(ix) = \exp(i\omega_\nu(x))$이므로 식 2는 모든 $x \ge 1$에서
$$
\begin{aligned}
|V(x) - \cos\omega_\nu(x)| &\le \frac{|k|M}{x}, \\
|V'(x) + \sin\omega_\nu(x)| &\le \frac{|k|M}{x}
\end{aligned}
$$
이라는 말이다. 첫째에 $\sqrt{\frac{2}{\pi x}}$를 곱하면 (1)이다. $\operatorname{J}_\nu'(x) = \sqrt{\frac{2}{\pi x}}\bigl(V'(x) - \frac{1}{2x}V(x)\bigr)$이고 $|V(x)| \le M$이므로 둘째에서 (2)를 얻는다.

**5단계: 더 많은 항을 방정식에 넣기.** $a_n = a_n(\nu)$로 줄여 쓰고
$$
W(x) = \sum_{n=0}^{N} a_n i^n x^{-n}\exp(i\omega_\nu(x))
$$
로 두자. $i^n\exp(i\omega) = \exp\bigl(i(\omega + \frac{n\pi}{2})\bigr)$이므로 $\operatorname{Re} W$는 (3)의 합이다. $x^{-n}\exp(i\omega_\nu(x))$를 두 번 미분하면 이 함수에 $-1 - \frac{2in}{x} + \frac{n(n+1)}{x^2}$을 곱한 것이 되므로
$$
\begin{aligned}
&W'' + W - \frac{k}{x^2}W \\
&\ = \sum_{n=0}^{N} a_n i^n\Bigl(-\frac{2in}{x^{n+1}} \\
&\qquad + \frac{n(n + 1) - k}{x^{n+2}}\Bigr) \\
&\qquad \cdot \exp(i\omega_\nu(x))
\end{aligned}
$$
이다. $n(n + 1) - k = (n + \frac12)^2 - \nu^2$이므로 점화식은 $a_n\bigl(n(n + 1) - k\bigr) = -2(n + 1)a_{n+1}$이라는 말이다. 한편 $n + 1$번째 항의 $-2i(n + 1)a_{n+1}i^{n+1}$은 $2(n + 1)a_{n+1}i^n$과 같다. 그래서 $0 \le n < N$일 때 $x^{-n-2}$의 계수는 지워지고, $n = 0$의 첫 항은 $0$이며, 남는 것은
$$
\begin{aligned}
&-2(N + 1)a_{N+1}i^N x^{-N-2} \\
&\quad \cdot \exp(i\omega_\nu(x))
\end{aligned}
$$
뿐이다. $r = V - \operatorname{Re} W$로 두면 식 1과 견주어 모든 $x > 0$에서
$$
\begin{aligned}
|r'' + r| &\le \frac{|k|}{x^2}|r| \\
&\quad + \frac{2(N + 1)|a_{N+1}|}{x^{N+2}}
\end{aligned}
$$
이다. 이것을 식 3이라 부른다. $W - \exp(i\omega_\nu)$와 $W' - i\exp(i\omega_\nu)$는 $\infty$에서 $0$으로 수렴하므로, 4단계에 의해 $r$과 $r'$은 $\infty$에서 $0$으로 수렴한다.

**6단계: 오차의 적분.** $x > 0$이고 $X > x$라 하자. $s$에서의 값이 $\sin(s - x)r'(s) - \cos(s - x)r(s)$인 함수의 도함수는 $\sin(s - x)\bigl(r''(s) + r(s)\bigr)$이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)), [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)에 의해
$$
\begin{aligned}
&\int_x^X \sin(s - x)\bigl(r''(s) + r(s)\bigr)\,ds \\
&\quad = \sin(X - x)r'(X) \\
&\qquad - \cos(X - x)r(X) + r(x)
\end{aligned}
$$
이다. $h : [x, \infty) \to \mathbb{R}$가 연속이고 $|r'' + r| \le h$이며 $h$의 이상적분이 수렴하면, $X$를 키워
$$
|r(x)| \le \int_x^\infty h(s)\,ds
$$
를 얻는다. 이것을 식 4라 부른다.

**7단계: (3).** $B_0$을 $[1, \infty)$에서 $|r|$의 상한이 되는 실수라 하자($V$는 1단계에 의해, $\operatorname{Re} W$는 분명히 유계이다). $0 \le j \le N$이고 모든 $x \ge 1$에서 $|r(x)| \le B_j x^{-j}$이면, 식 3, 식 4와 [[p-integrals]]의 (1)에 의해 모든 $x \ge 1$에서
$$
\begin{aligned}
|r(x)| &\le \frac{|k|B_j}{(j + 1)x^{j+1}} + \frac{2|a_{N+1}|}{x^{N+1}} \\
&\le B_{j+1}x^{-j-1}, \\
B_{j+1} &= \frac{|k|B_j}{j + 1} + 2|a_{N+1}|
\end{aligned}
$$
이다. $j = 0, 1, \dots, N$에 차례로 쓰면 $|r(x)| \le B_{N+1}x^{-N-1}$이고, 이것이 (3)이다. $N = 2$의 식은 $a_1 = \frac{4\nu^2 - 1}{8}$, $a_2 = \frac{(4\nu^2 - 1)(4\nu^2 - 9)}{128}$과 $\cos(\omega + \frac{\pi}{2}) = -\sin\omega$, $\cos(\omega + \pi) = -\cos\omega$에서 나온다.

**8단계: (4)의 (i).** $\nu^2 = (m + \frac12)^2$이므로 점화식에 의해 $a_{m+1} = 0$이고, 그 뒤의 항도 모두 $0$이다. $N = m$으로 두면 식 3은 $|r'' + r| \le \frac{|k|}{x^2}|r|$이 된다. $x_0 > 0$이라 하고 $B$를 $[x_0, \infty)$에서 $|r|$의 상한이 되는 실수라 하자. 모든 $x \ge x_0$에서 $|r(x)| \le B\frac{|k|^j}{j!\,x^j}$이면 식 4에 의해 모든 $x \ge x_0$에서 $|r(x)| \le B\frac{|k|^{j+1}}{(j + 1)!\,x^{j+1}}$이므로, $j$에 대한 귀납법에 의해 이 부등식은 $0$ 이상인 모든 정수 $j$에서 성립한다. $x$를 고정하면 $\frac{1}{j!}\bigl(\frac{|k|}{x}\bigr)^j$은 수렴하는 급수의 항이므로([[exponential-power-series]]) $j$가 커질 때 $0$으로 수렴한다. 따라서 $r(x) = 0$이다. $x_0$은 아무 양수여도 되므로 모든 $x > 0$에서 그렇다.

**9단계: (4)의 (ii).** $0$ 이상인 어느 정수 $n$에서도 $\nu^2 \ne (n + \frac12)^2$이므로 점화식에 의해 모든 $a_n$은 $0$이 아니다. $x > 0$을 고정하면
$$
\Bigl|\frac{a_{n+1}x^{-n-1}}{a_n x^{-n}}\Bigr| = \frac{|\nu^2 - (n + \frac12)^2|}{2(n + 1)x}
$$
은 $n$이 커질 때 위로 유계가 아니게 커지므로, 어떤 번호부터는 $2$보다 크다. 그러므로 $|a_n|x^{-n}$은 어떤 번호부터 $n$에 대해 순증가하고 $0$으로 수렴하지 않는다. $|\cos(\omega + \frac{n\pi}{2})|$는 $n$이 짝수이면 $|\cos\omega|$, 홀수이면 $|\sin\omega|$이고 이 둘이 함께 $0$일 수는 없으므로, 급수의 항은 $0$으로 수렴하지 않는다. 따라서 급수는 수렴하지 않는다([[complex-series|복소 급수]]).
:::

## 예시와 반례

:::example[$\operatorname{J}_0(10)$의 어림]
$\nu = 0$이면 $a_1 = -\frac18$, $a_2 = \frac{9}{128}$, $a_3 = -\frac{75}{1024}$입니다. $x = 10$에서 (3)의 합에 $\sqrt{\frac{2}{10\pi}}$를 곱한 값은 다음과 같습니다.

| $N$ | 어림값 |
|---|---|
| $0$ | $-0.246761$ |
| $1$ | $-0.246103$ |
| $2$ | $-0.245929$ |
| $3$ | $-0.245933$ |

실제 값은 $\operatorname{J}_0(10) = -0.245936\ldots$입니다. $|a_n|10^{-n}$은 $n = 20$일 때 $3.6 \cdot 10^{-10}$쯤으로 가장 작고 그 뒤로는 커집니다. 항을 한없이 더하는 것은 도움이 되지 않습니다.
:::

:::example[$\nu = \frac52$의 유한한 식]
$a_1\bigl(\frac52\bigr) = 3$, $a_2\bigl(\frac52\bigr) = 3$, $a_3\bigl(\frac52\bigr) = 0$이고 $\omega_{5/2}(x) = x - \frac{3\pi}{2}$이므로 $\cos\omega = -\sin x$, $\sin\omega = \cos x$입니다. (4)의 (i)에 의해 모든 $x > 0$에서

$$
\begin{aligned}
&\sqrt{\frac{\pi x}{2}}\,\operatorname{J}_{5/2}(x) \\
&\quad = -\sin x - \frac{3}{x}\cos x + \frac{3}{x^2}\sin x
\end{aligned}
$$

입니다. [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (5)에서 $P_2(t) = 3t^2 - 1$, $Q_2(t) = -3t$를 넣은 식과 같습니다.
:::

:::counterexample[모든 차수에 통하는 상수 $C$]
실수 $C$ 하나로 모든 $\nu \ge 0$과 모든 $x \ge 1$에서 $\bigl|\sqrt{\frac{\pi x}{2}}\operatorname{J}_\nu(x) - \cos\omega_\nu(x)\bigr| \le \frac{C}{x}$라고 해 봅시다. $x = 2\pi j + \frac{\pi}{4}$($j$는 자연수)를 고정하고 $\nu = 2m$($m$은 자연수)으로 두면 $|\cos\omega_\nu(x)| = |\cos(x - \frac{\pi}{4})| = 1$입니다. 그런데 [[poisson-integral-for-bessel-functions|베셀 함수의 푸아송 적분]]의 (3)에 의해 $|\operatorname{J}_{2m}(x)| \le \frac{1}{(2m)!}\bigl(\frac{x}{2}\bigr)^{2m}$이고, 이것은 $m$이 커질 때 $0$으로 수렴합니다. 그러면 $1 \le \frac{C}{x}$가 모든 $j$에서 성립해야 하는데, $x > C$가 되는 $j$가 있으므로 어긋납니다.

차수가 크면 베셀 함수는 한참 동안 $0$에 붙어 있다가 떨리기 시작합니다. (1)은 차수를 먼저 정하고 그 뒤에 $x$를 키울 때의 말입니다.
:::

## 확인 질문

:::check[차수 $n$과 $-n$($n$은 자연수)에서 (1)의 어림값은 서로 맞는가?]
맞습니다. $\omega_{-n}(x) = \omega_n(x) + n\pi$이므로 $\cos\omega_{-n}(x) = (-1)^n\cos\omega_n(x)$이고, 이것은 $\operatorname{J}_{-n} = (-1)^n\operatorname{J}_n$과 들어맞습니다. $a_n(\nu)$도 $\nu$의 부호를 바꾸어도 같은 값입니다.
:::

:::check[$\operatorname{J}_\nu(x)^2 + \operatorname{J}_{\nu+1}(x)^2$은 $x$가 클 때 얼마쯤인가?]
$\frac{2}{\pi x}$쯤입니다. $\omega_{\nu+1}(x) = \omega_\nu(x) - \frac{\pi}{2}$이므로 (1)에 의해 $\sqrt{\frac{\pi x}{2}}\operatorname{J}_{\nu+1}(x)$는 $\sin\omega_\nu(x)$와 $\frac1x$의 상수배 이하만큼 다릅니다. 제곱해 더하면 떨림이 지워져 $\frac{\pi x}{2}\bigl(\operatorname{J}_\nu(x)^2 + \operatorname{J}_{\nu+1}(x)^2\bigr)$은 $1$로 수렴합니다.
:::
