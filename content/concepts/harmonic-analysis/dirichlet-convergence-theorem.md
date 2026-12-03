---
title: 디리클레의 수렴 정리
title_en: Dirichlet's Convergence Theorem
aliases: [푸리에 급수의 점별 수렴 정리, 립시츠 조건과 푸리에 급수의 수렴, Dirichlet convergence theorem, pointwise convergence of Fourier series at a Lipschitz point]
kind: theorem
field: harmonic-analysis
msc: ["42A20"]
level: undergrad
summary: "적분가능한 2π-주기함수 f 와 실수 x 에 대하여, 0 < |t| < δ 에서 |f(x + t) − f(x)| ≤ M|t| 인 M ≥ 0, δ > 0 이 있으면 f 의 푸리에 급수는 x 에서 f(x) 로 수렴한다. 모든 점에서 이런 부등식이 하나의 M 으로 성립하는 경우, f 가 x 에서 미분가능한 경우와, 증명의 중심인 [0, π] 위의 적분 ∫_0^π ψ(t)D_N(t) dt 가 0 으로 간다는 보조 사실을 함께 진술한다."
requires: [absolute-value, triangle-inequality, lipschitz-continuity, order-properties-of-reals, bounded-function, riemann-integral, additivity-of-the-integral, continuous-implies-integrable, integrable-on-inner-intervals, continuity-of-sum-and-product, composition-of-continuous-functions, limit-of-a-function, derivative, cosine-and-sine, derivatives-of-cosine-and-sine, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, derivative-of-complex-valued-function, complex-valued-products-and-integration-by-parts, periodic-function, integral-of-periodic-function, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, riemann-lebesgue-lemma, dirichlet-kernel, fourier-partial-sum-as-integral]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.5소절 Localization, Theorem 11.8.10 과 그 증명 (pp.202–203); 11.8.2소절 Fourier series, Example 11.8.3 과 그 뒤 문단 (p.195); 11.8.5소절 Localization, Corollary 11.8.12 뒤 문단 (p.203); 11.8.7소절 Exercises, Exercise 11.8.2 (p.206)"
    checked: original
    note: "출처의 Theorem 11.8.10(p.202)은 2π-주기이고 [−π, π] 에서 리만 적분가능한 f 와 고정된 x 에 대하여, δ > 0 과 M 이 있어 t ∈ (−δ, δ) 이면 |f(x + t) − f(x)| ≤ M|t| 일 때 lim s_N(f; x) = f(x) 라고 진술한다. (1)이 이것이다. 증명(pp.202–203)은 s_N(f; x) − f(x) 를 (1/2π)∫_{−π}^{π} (f(x − t) − f(x))/sin(t/2)·sin((N + 1/2)t) dt 로 적고, sin θ = θ + h(θ), h(θ)/θ → 0 을 들어 M|t|/|sin(t/2)| 가 원점에서 연속이라고 하며, 그래서 몫이 원점 근처에서 유계이고 0 을 품지 않는 구간에서 '분명히' 리만 적분가능하므로 [−π, π] 에서 리만 적분가능하다고 한다. 이어서 sin((N + 1/2)t) = cos(t/2)sin(Nt) + sin(t/2)cos(Nt) 로 나누고 Theorem 11.8.9 로 두 적분이 0 으로 간다고 한다. 몫은 t = 0 에서 정의되지 않고, M|t|/|sin(t/2)| 도 t = 0 에서 값이 정해지지 않는다. 이 항목의 증명은 몫을 t = 0 에서 0 으로 두고, 몫의 유계를 극한 대신 |sin(t/2)| ≥ |t|/6 으로 얻으며, 적분가능성을 [c, π] 위의 적분가능성과 유계로 보이고, [−π, π] 대신 [0, π] 위의 대칭 꼴을 쓴다. (3)은 그 [0, π] 위의 부분을 따로 진술한 것이다. 출처는 정리 바로 뒤에서 'f 가 x 에서 연속미분가능하면 x 에서 수렴한다'를 연습으로 남기고, Exercise 11.8.2(p.206)는 어떤 열린구간 (a, b) 에서 연속미분가능한 f 에 대하여 (a, b) 의 모든 x 에서 lim s_N(f; x) = f(x) 임을 증명하게 한다. (4)는 x 에서 미분가능하다는 것만으로 같은 결론을 얻는다. Example 11.8.3 뒤 문단(p.195)은 일반적으로는 함수가 연속인 점에서도 푸리에 급수가 그 점의 값으로 수렴한다는 보장이 없다고 적고, 함수가 적어도 립시츠이면 수렴을 증명하겠다고 적는다. 반례 '계단함수의 0 에서의 부분합'의 s_N(h; 0) = 0 은 같은 문단의 's_N(h; 0) = 0 for all N' 과 같다. 예시 '절댓값 함수의 0 에서의 수렴'의 g 는 Example 11.8.3 의 둘째 함수 g(x) = |x| 의 주기적 연장(p.195)과 같은 함수이다. 확인 질문 '$x$를 품는 열린구간에서 $f$가 상수이면 (1)의 $M$은?'의 M = 0 은 출처가 Corollary 11.8.12 의 첫 주장을 정리에서 M = 0 으로 두어 얻는 것(p.203)과 같은 발상이다."
  - ref: lebl-diffyqs
    loc: "4.3절 More on the Fourier series, 4.3.2소절 Convergence, Theorem 4.3.1 (p.211)"
    checked: original
    note: "출처의 Theorem 4.3.1(p.211)은 주기가 2L 이고 조각마다 매끄러운(piecewise smooth) 함수의 푸리에 급수가 모든 t 에서 수렴하고, f 가 연속인 t 에서는 f(t) 로, 그렇지 않은 t 에서는 (f(t−) + f(t+))/2 로 수렴한다고 진술한다. 진술 뒤에는 불연속점에서 함수의 값을 고쳐 쓰는 이야기와 수렴의 빠르기에 관한 문단이 이어진다. 연속인 점에 관한 부분의 한 경우가 (1)이다. 출처는 a₀/2 꼴의 실수 꼴 급수를 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 보조 사실 (3)의 증명 길(ψ/sin(t/2) 의 유계와 리만–르베그)과 국소화 (2)의 극한 일치를 표본 확인했다."
added: 2026-12-03
---

:::statement
적분가능한 $2\pi$-주기함수는 [[fourier-coefficients|푸리에 계수]], 부분합 $s_N(f; x)$와 푸리에 급수가 $x$에서 수렴한다는 것은 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이고, 디리클레 핵 $D_N$은 [[dirichlet-kernel|디리클레 핵]]의 것이다. 복소수와 $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 그래서 $\psi(t)D_N(t)$는 복소수 $\psi(t)\,\iota(D_N(t))$를 뜻한다. 복소수값 함수의 적분가능과 적분, 적분 변수의 약속은 [[integral-of-complex-valued-function|복소수값 함수의 적분]], 실변수 복소수값 함수가 한 점에서 미분가능하다는 것은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이다.

$f$를 적분가능한 $2\pi$-주기함수, $x$를 실수라 하자. 아래 (1), (2)의 괄호 안의 이름은 가정의 모양을 가리키는 말이고 새 정의가 아니다. (2)의 가정은 실함수에 대한 [[lipschitz-continuity|립시츠 연속]]의 부등식을 복소수값 함수에 쓴 꼴이고, (1)의 가정은 $x$와 그 근처의 점 사이에서만 같은 꼴의 부등식을 요구한다. 다음이 성립한다.

1. (한 점의 립시츠 조건) $0$ 이상인 실수 $M$과 양의 실수 $\delta$가 있어, $0 < |t| < \delta$인 모든 실수 $t$에서
   $$
   |f(x + t) - f(x)| \le M|t|
   $$
   이면, $f$의 푸리에 급수는 $x$에서 $f(x)$로 수렴한다. 곧 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$인 모든 정수 $N$에서 $|s_N(f; x) - f(x)| < \varepsilon$이다.
2. (모든 점의 립시츠 조건) $0$ 이상인 실수 $M$이 있어 모든 실수 $y$, $z$에서 $|f(y) - f(z)| \le M|y - z|$이면, 모든 실수 $x$에서 $f$의 푸리에 급수는 $x$에서 $f(x)$로 수렴한다.
3. (반 주기 위의 적분) $\psi : [0, \pi] \to \mathbb{C}$가 적분가능하고, $0$ 이상인 실수 $M$과 양의 실수 $\delta$가 있어 $0 < t < \delta$인 $[0, \pi]$의 모든 $t$에서 $|\psi(t)| \le Mt$라 하자. $\psi(0)$은 어떤 복소수여도 된다. 그러면 $0$ 이상인 모든 정수 $N$에서 $t$에서의 값이 $\psi(t)D_N(t)$인 함수 $[0, \pi] \to \mathbb{C}$는 적분가능하고, 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$인 모든 정수 $N$에서
   $$
   \left|\int_0^\pi \psi(t)D_N(t)\,dt\right| < \varepsilon
   $$
   이다.
4. (미분가능한 점) $f$가 $x$에서 미분가능하면 (1)의 가정을 만족하는 $M$과 $\delta$가 있다. 따라서 $f$의 푸리에 급수는 $x$에서 $f(x)$로 수렴한다.
:::

:::english
Integrable $2\pi$-periodic functions are those of the entry on Fourier coefficients; partial sums $s_N(f; x)$ and convergence of a Fourier series at $x$ are those of the entry on partial sums of a Fourier series, and the Dirichlet kernel $D_N$ is that of the entry on the Dirichlet kernel. Complex numbers, $\operatorname{Re}$ and $\operatorname{Im}$ are those of the entry on complex numbers; the map $\iota$ and the convention of using real numbers in place of complex numbers are those of the entry on the complex field, and the modulus is that of the entry on the modulus of a complex number. Thus $\psi(t)D_N(t)$ means the complex number $\psi(t)\,\iota(D_N(t))$. Integrability and integrals of complex-valued functions and the convention on the variable of integration are those of the entry on the integral of a complex-valued function, and differentiability at a point of a complex-valued function of a real variable is that of the entry on derivatives of such functions.

Let $f$ be an integrable $2\pi$-periodic function and $x$ a real number. The names in parentheses in (1) and (2) below describe the shape of the hypotheses and are not new definitions. The hypothesis of (2) is the inequality of Lipschitz continuity for real functions written for a complex-valued function, and the hypothesis of (1) asks for the same kind of inequality only between $x$ and points near it. The following hold.

1. (Lipschitz condition at one point) If there are a real number $M \ge 0$ and a positive real number $\delta$ such that for every real $t$ with $0 < |t| < \delta$
   $$
   |f(x + t) - f(x)| \le M|t|,
   $$
   then the Fourier series of $f$ converges at $x$ to $f(x)$. That is, for every positive real number $\varepsilon$ there is an integer $N_0 \ge 0$ such that $|s_N(f; x) - f(x)| < \varepsilon$ for every integer $N \ge N_0$.
2. (Lipschitz condition at every point) If there is a real number $M \ge 0$ such that $|f(y) - f(z)| \le M|y - z|$ for all real $y$, $z$, then for every real $x$ the Fourier series of $f$ converges at $x$ to $f(x)$.
3. (An integral over half a period) Let $\psi : [0, \pi] \to \mathbb{C}$ be integrable, and suppose there are a real number $M \ge 0$ and a positive real number $\delta$ such that $|\psi(t)| \le Mt$ for every $t$ in $[0, \pi]$ with $0 < t < \delta$. The value $\psi(0)$ may be any complex number. Then for every integer $N \ge 0$ the function $[0, \pi] \to \mathbb{C}$ with value $\psi(t)D_N(t)$ at $t$ is integrable, and for every positive real number $\varepsilon$ there is an integer $N_0 \ge 0$ such that for every integer $N \ge N_0$
   $$
   \left|\int_0^\pi \psi(t)D_N(t)\,dt\right| < \varepsilon.
   $$
4. (Points of differentiability) If $f$ is differentiable at $x$, then there are $M$ and $\delta$ satisfying the hypothesis of (1). Hence the Fourier series of $f$ converges at $x$ to $f(x)$.
:::

## 직관

[[fourier-partial-sum-as-integral|부분합의 적분 표현]]에 의해 $s_N(f; x) - f(x)$는 $[0, \pi]$ 위에서 $\psi(t) = \bigl(f(x + t) - f(x)\bigr) + \bigl(f(x - t) - f(x)\bigr)$에 디리클레 핵 $D_N(t)$를 곱한 것의 적분을 $2\pi$로 나눈 것입니다. $0 < t \le \pi$이면 $D_N(t)$는 $\sin((N + \frac{1}{2})t)$를 $\sin(t/2)$로 나눈 것이므로, 이 적분은 $\psi(t)/\sin(t/2)$에 빠르게 진동하는 $\sin((N + \frac{1}{2})t)$를 곱한 것의 적분입니다. $\psi(t)/\sin(t/2)$가 적분가능하기만 하면 [[riemann-lebesgue-lemma|리만–르베그 보조정리]]에 의해 이 적분은 $0$으로 갑니다.

걸리는 곳은 $t = 0$ 근처뿐입니다. $\sin(t/2)$는 $t$가 $0$으로 가면 $0$으로 가므로, $\psi(t)$도 그만큼 빨리 $0$으로 가야 몫이 유계로 남습니다. (1)의 가정 $|f(x + t) - f(x)| \le M|t|$가 바로 그것을 보장합니다. 가정이 쓰이는 곳은 이 한 곳이고, $x$에서 떨어진 곳에서는 $f$가 적분가능하다는 것만 씁니다. 그래서 수렴하는지는 $x$ 근처의 $f$의 모양으로 정해집니다.

$f$가 $x$에서 연속이라는 것만으로는 이 증명이 되지 않습니다. $|f(x + t) - f(x)|$가 $0$으로 가더라도 $|t|$보다 느리게 갈 수 있고, 그러면 몫이 $t = 0$ 근처에서 유계라는 것을 얻지 못합니다. 반대로 $x$에서 미분가능하지 않아도 가정이 성립할 수 있습니다(아래 예시).

## 증명

:::idea
(3)은 몫 $k(t) = \psi(t)/\sin(t/2)$가 $[0, \pi]$에서 유계이고 적분가능하다는 것을 보이고, $\psi(t)D_N(t) = k(t)\sin((N + \frac{1}{2})t)$를 $\sin(Nt)$와 $\cos(Nt)$의 두 항으로 나눠 [[riemann-lebesgue-lemma|리만–르베그 보조정리]]의 (3)을 씁니다. (1)은 [[fourier-partial-sum-as-integral|부분합의 적분 표현]]의 (4)로 (3)에 돌아옵니다.
:::

:::hint
$0 < t \le \pi$이면 $\sin(t/2) \ge t/6$입니다. 그래서 $|\psi(t)| \le Mt$이면 $|\psi(t)/\sin(t/2)| \le 6M$입니다. $t = 0$ 한 점에서의 값은 적분에 영향을 주지 않습니다([[fourier-coefficients|푸리에 계수]]의 (7)의 (i)).
:::

:::proof
"핵 (n)"은 [[dirichlet-kernel]], "적분 표현 (n)"은 [[fourier-partial-sum-as-integral]], "곱 (n)"은 [[complex-valued-products-and-integration-by-parts]], "절댓값 (n)"은 [[modulus-of-complex-number]]의 번호이다. 이 증명에서 실함수를 복소수값 함수 자리에 쓸 때는 $\iota$로 옮긴 것을 뜻한다.

(3)을 먼저 증명한다.

**3의 증명.** [[properties-of-integral-of-complex-valued-function]]의 (2)에 의해 $|\psi|$는 적분가능하므로 [[riemann-integral]]의 (6)에 의해 유계이다. 곧 $[0, \pi]$의 모든 $t$에서 $|\psi(t)| \le B$인 $0$ 이상인 실수 $B$가 있다([[bounded-function]]). $\delta' = \min(\delta, \pi)$로 두면 $0 < \delta' \le \pi$이다.

핵 (6)에 의해 $0 < t \le \pi$이면 $|\sin(t/2)| \ge t/6 > 0$이다. $k : [0, \pi] \to \mathbb{C}$를 $k(0) = 0$, $0 < t \le \pi$이면 $k(t) = \psi(t) \cdot \bigl(1/\sin(t/2)\bigr)$로 정하자.

*$k$는 유계이다.* $0 < t < \delta'$이면 절댓값 (3), (5)와 가정에 의해 $|k(t)| = |\psi(t)|/|\sin(t/2)| \le Mt/(t/6) = 6M$이다. $\delta' \le t \le \pi$이면 $|\sin(t/2)| \ge t/6 \ge \delta'/6$이므로 $|k(t)| \le B/(\delta'/6) = 6B/\delta'$이다. 따라서 $K = 6M + 6B/\delta'$로 두면 $[0, \pi]$의 모든 $t$에서 $|k(t)| \le K$이고, 절댓값 (6)에 의해 $|\operatorname{Re} k(t)| \le K$, $|\operatorname{Im} k(t)| \le K$이다.

*$k$는 적분가능하다.* $0 < c < \pi$라 하자. [[cosine-and-sine|코사인과 사인]]의 $\sin$은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 연속함수이고, $t$에서의 값이 $t/2$인 함수는 [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에 의해 연속이므로 [[composition-of-continuous-functions]]의 (2)에 의해 $t$에서의 값이 $\sin(t/2)$인 함수 $[c, \pi] \to \mathbb{R}$는 연속이다. 이 함수는 $[c, \pi]$에서 $0$이 아니므로 같은 항목의 (3)에 의해 $u(t) = 1/\sin(t/2)$로 정한 $u : [c, \pi] \to \mathbb{R}$는 연속이고, [[continuous-implies-integrable]]의 (1)에 의해 적분가능하다. $\operatorname{Re} \psi$, $\operatorname{Im} \psi$는 [[additivity-of-the-integral]]의 (2)에 의해 $[c, \pi]$에서 적분가능하므로 $\psi$는 $[c, \pi]$에서 적분가능하다. 곱 (3)에 의해 $[c, \pi]$에서 $u\psi$, 곧 $k$를 $[c, \pi]$로 제한한 것은 적분가능하다. 따라서 $\operatorname{Re} k$와 $\operatorname{Im} k$는 유계이고 $0 < c < \pi$인 모든 $c$에서 $[c, \pi]$에서 적분가능하므로, [[integrable-on-inner-intervals]]의 (3)에 의해 $[0, \pi]$에서 적분가능하다. 곧 $k$는 적분가능하다.

*두 항으로 나누기.* $N$을 $0$ 이상인 정수라 하자. $t$에서의 값이 $\cos(t/2)$, $\sin(t/2)$, $\cos(Nt)$, $\sin(Nt)$, $D_N(t)$인 실함수는 연속이므로(핵 (2)의 (i)과 위와 같은 근거) 적분가능하고, 곱 (3)에 의해 $g_1(t) = k(t)\cos(t/2)$, $g_2(t) = k(t)\sin(t/2)$로 정한 $g_1, g_2 : [0, \pi] \to \mathbb{C}$와 $\psi D_N$, $g_1(t)\sin(Nt)$, $g_2(t)\cos(Nt)$는 $[0, \pi]$에서 적분가능하다. $0 < t \le \pi$이면 핵 (4)의 두 식에 의해
$$
\begin{aligned}
&\psi(t)D_N(t) \\
&\quad = k(t)\sin(t/2)D_N(t) \\
&\quad = k(t)\sin\bigl((N + \tfrac{1}{2})t\bigr) \\
&\quad = g_1(t)\sin(Nt) + g_2(t)\cos(Nt)
\end{aligned}
$$
이다. 두 함수 $\psi D_N$과 $g_1(t)\sin(Nt) + g_2(t)\cos(Nt)$는 $[0, \pi]$에서 많아야 $t = 0$ 한 점에서만 다르므로, [[fourier-coefficients|푸리에 계수]]의 (7)의 (i)과 [[properties-of-integral-of-complex-valued-function]]의 (1)에 의해
$$
\begin{aligned}
&\int_0^\pi \psi(t)D_N(t)\,dt \\
&\quad = \int_0^\pi g_1(t)\sin(Nt)\,dt \\
&\qquad + \int_0^\pi g_2(t)\cos(Nt)\,dt
\end{aligned}
$$
이다.

*$0$으로 가는 것.* $\varepsilon > 0$이라 하자. [[riemann-lebesgue-lemma|리만–르베그 보조정리]]의 (3)을 $a = 0$, $b = \pi$, $D = [0, \pi]$와 $g_1$에 쓰면 $0$ 이상인 정수 $N_1$이 있어 $N \ge N_1$에서 $\bigl|\int_0^\pi g_1(t)\sin(Nt)\,dt\bigr| < \varepsilon/2$이고, $g_2$에 쓰면 $N_2$가 있어 $N \ge N_2$에서 $\bigl|\int_0^\pi g_2(t)\cos(Nt)\,dt\bigr| < \varepsilon/2$이다. $N_0 = \max(N_1, N_2)$로 두면 $N \ge N_0$에서 [[complex-triangle-inequality]]의 (2)에 의해 $\bigl|\int_0^\pi \psi(t)D_N(t)\,dt\bigr| < \varepsilon/2 + \varepsilon/2 = \varepsilon$이다.

**1의 증명.** 적분 표현 (4)를 $a = b = f(x)$에 쓰면, $(a + b)/2 = f(x)$이므로 $0$ 이상인 모든 정수 $N$에서
$$
\begin{aligned}
&s_N(f; x) - f(x) \\
&\quad = \frac{1}{2\pi}\int_0^\pi \psi(t)D_N(t)\,dt
\end{aligned}
$$
이다. 여기서 $\psi(t) = \bigl(f(x + t) - f(x)\bigr) + \bigl(f(x - t) - f(x)\bigr)$이다. [[integral-of-periodic-function]]의 (3)에 의해 $t$에서의 값이 $f(x - t)$인 함수와 $f(t - (-x)) = f(x + t)$인 함수는 모든 닫힌구간에서 적분가능하고, 상수함수도 적분가능하므로([[integral-of-complex-valued-function]]의 (3)), [[properties-of-integral-of-complex-valued-function]]의 (1)에 의해 $\psi$를 $[0, \pi]$로 제한한 것은 적분가능하다. $0 < t < \delta$이면 가정을 $t$와 $-t$($0 < |-t| < \delta$)에 써서 $|f(x + t) - f(x)| \le Mt$, $|f(x - t) - f(x)| \le Mt$를 얻고, [[complex-triangle-inequality]]의 (2)에 의해 $|\psi(t)| \le 2Mt$이다.

$\varepsilon > 0$이라 하자. (3)을 $\psi$의 $[0, \pi]$로의 제한, $2M$, $\delta$와 양수 $2\pi\varepsilon$에 쓰면 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$에서 $\bigl|\int_0^\pi \psi(t)D_N(t)\,dt\bigr| < 2\pi\varepsilon$이고, 따라서 절댓값 (3), (5)에 의해 $|s_N(f; x) - f(x)| < \varepsilon$이다. 이것은 [[fourier-partial-sums|푸리에 급수의 부분합]]의 (4)의 (i)에 의해 $f$의 푸리에 급수가 $x$에서 $f(x)$로 수렴한다는 것이다.

**2의 증명.** $\delta = 1$로 두자. $0 < |t| < 1$이면 가정을 $y = x + t$, $z = x$에 써서 $|f(x + t) - f(x)| \le M|t|$이다. (1)을 쓴다.

**4의 증명.** 미분가능의 정의에 의해 실함수 $\operatorname{Re} f$와 $\operatorname{Im} f$는 [[derivative]]의 뜻으로 $x$에서 미분가능하다. $L_1 = (\operatorname{Re} f)'(x)$로 두자. [[derivative]]의 정의와 [[limit-of-a-function]]의 수렴의 정의를 $\varepsilon = 1$로 쓰면, 양의 실수 $\delta_1$이 있어 $0 < |t| < \delta_1$이면
$$
\left|\frac{\operatorname{Re} f(x + t) - \operatorname{Re} f(x)}{t} - L_1\right| < 1
$$
이다. 괄호 안의 몫을 $q$라 하면 [[triangle-inequality|삼각부등식]]의 (1)에 의해 $|q| \le |q - L_1| + |L_1| < 1 + |L_1|$이고, [[absolute-value]]의 (4)에 의해 $|\operatorname{Re} f(x + t) - \operatorname{Re} f(x)| = |q|\,|t| \le (|L_1| + 1)|t|$이다. 같은 방법으로 $L_2 = (\operatorname{Im} f)'(x)$와 $\delta_2$가 있어 $0 < |t| < \delta_2$이면 $|\operatorname{Im} f(x + t) - \operatorname{Im} f(x)| \le (|L_2| + 1)|t|$이다. $\delta = \min(\delta_1, \delta_2)$, $M = |L_1| + |L_2| + 2$로 두면 $0 < |t| < \delta$에서 절댓값 (6)에 의해
$$
\begin{aligned}
&|f(x + t) - f(x)| \\
&\quad \le |\operatorname{Re} f(x + t) - \operatorname{Re} f(x)| \\
&\qquad + |\operatorname{Im} f(x + t) - \operatorname{Im} f(x)| \\
&\quad \le M|t|
\end{aligned}
$$
이다. 나머지는 (1)이다.
:::

## 예시와 반례

:::example[절댓값 함수의 0 에서의 수렴]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (3)의 $g$는 $[-\pi, \pi]$에서 $g(x) = |x|$인 연속인 $2\pi$-주기함수입니다. $0 < |t| < \pi$이면 $|g(0 + t) - g(0)| = \bigl||t| - 0\bigr| = |t|$이므로, (1)의 가정이 $x = 0$, $M = 1$, $\delta = \pi$로 성립합니다. 따라서 $g$의 푸리에 급수는 $0$에서 $g(0) = 0$으로 수렴합니다. 같은 항목의 (3)에 의해 이것은
$$
\frac{\pi}{2} + \sum_{n=1}^{N} \frac{2\bigl((-1)^n - 1\bigr)}{\pi n^2}
$$
이 $N$이 커지면 $0$으로 간다는 것입니다. $g$는 $0$에서 미분가능하지 않으므로 (4)는 이 점에 쓸 수 없고, (1)은 쓸 수 있습니다.
:::

:::counterexample[계단함수의 0 에서의 부분합]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수 $h$는 $h(0) = 1$이고, 같은 항목의 (2)에 의해 $0$ 이상인 모든 $N$에서 $s_N(h; 0) = 0$입니다. 따라서 $h$의 푸리에 급수는 $0$에서 $0$으로 수렴하고 $h(0)$으로는 수렴하지 않습니다(극한은 하나뿐입니다. [[fourier-partial-sums|푸리에 급수의 부분합]]의 (5)).

(1)의 가정은 $x = 0$에서 성립하지 않습니다. $-\pi \le t < 0$이면 $h(t) = -1$이므로 $|h(0 + t) - h(0)| = 2$입니다. $M \ge 0$과 $\delta > 0$이 가정을 만족한다고 하고 $t = -\min(\delta, \pi, 2/(M + 1))/2$로 두면 $0 < |t| < \delta$이고 $2 \le M|t| \le M/(M + 1) < 1$이 되어 모순입니다. 이 예에서 보듯이 (1)의 가정을 빼면 결론이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[계단함수 $h$는 $0$의 오른쪽에서 (1)의 부등식을 만족하는가?]
만족합니다. $0 < t < \pi$이면 $h(t) = 1 = h(0)$이므로 $|h(0 + t) - h(0)| = 0 \le 0 \cdot t$입니다. 그런데 위 반례에서 보듯이 $h$의 푸리에 급수는 $0$에서 $h(0)$으로 수렴하지 않습니다. (1)의 가정은 $t$와 $-t$ 양쪽에 걸려 있고, 증명은 $f(x + t)$와 $f(x - t)$를 함께 씁니다. 한쪽만으로는 결론이 나오지 않습니다.
:::

:::check[$x$를 품는 열린구간에서 $f$가 상수이면 (1)의 $M$은?]
$M = 0$으로 됩니다. 열린구간이 $(a, b)$이고 $a < x < b$이면 $\delta = \min(x - a, b - x)$로 둘 때 $0 < |t| < \delta$에서 $f(x + t) = f(x)$이므로 $|f(x + t) - f(x)| = 0 \le 0 \cdot |t|$입니다. 따라서 $f$의 푸리에 급수는 $x$에서 $f(x)$로 수렴합니다. 이때 $f$가 $(a, b)$ 밖에서 어떤 값을 갖든 상관이 없습니다.
:::
