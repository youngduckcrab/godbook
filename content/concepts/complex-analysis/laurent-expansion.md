---
title: 로랑 전개
title_en: Laurent Expansion
aliases: [로랑 정리, 로랑 급수의 존재, 원환 영역 위의 로랑 전개, 로랑 계수, existence of Laurent series, Laurent's theorem]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "원환 영역 위의 정칙함수는 원 위의 적분으로 정한 계수의 로랑 급수로 그 영역의 모든 점에서 나타내어지고, 그런 로랑 급수는 하나뿐이라는 것을 증명한다. 원환 영역의 코시 적분 공식의 두 원 위의 적분을 각각 원 위의 기하급수로 전개하고 항별로 적분하는 방법이다. 계수가 반지름에 따르지 않는다는 것, 원 위의 함숫값의 위 어림으로 계수를 누르는 부등식, 두 부분이 수렴하는 더 넓은 집합, 원판 위의 정칙함수를 제한한 경우도 함께 진술한다."
requires: [complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, power-of-a-real-number, complex-series, complex-power-series, laurent-series, convergence-of-laurent-series, annulus, complex-plane-as-metric-space, complex-derivative, complex-derivative-rules, path-in-the-complex-plane, path-integral, length-of-path-and-ml-inequality, integrals-over-circles, cauchy-theorem-on-annulus, cauchy-integral-formula-on-annulus, holomorphic-functions-have-power-series, definition-of-pi, complex-exponential-function, complex-conjugate]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.4절 Laurent series, Theorem 4.4.2 (p.104), 그 증명 (p.105–107), 증명 뒤 문단 (p.107), 연습문제 4.4.2 (p.108); 3.1절 연습문제 3.1.3 (p.54); 3.3절 Consequences of Cauchy, Theorem 3.3.8 과 그 뒤 문단 (p.79); 5.2절 Isolated singularities, Theorem 5.2.2 (p.125)"
    checked: original
    note: "출처 Theorem 4.4.2(p.104)는 0 ≤ r₁ < r₂ ≤ ∞ 이고 f 가 ann(p; r₁, r₂) 위의 정칙함수이면 정수 n 마다 하나뿐인 c_n 이 있어 f(z) = Σ_{n=−∞}^{∞} c_n (z − p)^n 이 ann(p; r₁, r₂) 의 콤팩트 부분집합 위에서 고르게 절대수렴하고, c_n 은 r₁ < s < r₂ 인 반지름 s 의 원 위의 (2πi)⁻¹∫ f(z)/(z − p)^{n+1} dz 라고 진술한다. 이 항목은 r₂ 가 실수인 경우만 다루고, 출처의 c_n(n ≥ 0)을 c_n, c_{−n}(n ≥ 1)을 d_n 으로 쓴다. (1)이 존재와 계수 공식이고, 유일성은 로랑 급수의 수렴 (5)로 따로 진술한다. 출처의 증명(p.105–106)은 r₁ < s₁ < s₂ < r₂ 인 두 원의 차로 된 순환 Γ 에 호몰로지판 코시 적분 공식(Theorem 4.2.2)을 쓰고, 바깥 원 위에서는 Theorem 3.3.1 처럼 기하급수로 전개하며 급수와 적분의 순서를 바꾸는 까닭은 그 정리와 같다고 적고, 안쪽 원 위에서는 반대 방향의 기하급수로 전개한다. 이 항목의 증명은 호몰로지 대신 원환 영역의 코시 적분 공식을 쓰고, 순서를 바꾸는 것은 M 판정법과 항별 경로 적분으로 적는다. 출처는 계수가 s 에 따르지 않는다는 것을 순환 ∂Δ_s(p) − ∂Δ_{s₁}(p) 가 호몰로지로 0 이라는 것과 코시 정리(Theorem 4.2.3)로 얻는다(p.106). 이 항목은 원환 영역의 코시 정리 (1)로 얻는다. 출처 증명의 수렴 부분(p.106)은 양의 부분이 |z − p| < s₂ 만 썼으므로 Δ_{s₂}(p) 에서, 음의 부분이 |z − p| > s₁ 만 썼으므로 ℂ ∖ Δ_{s₁}(p) 에서 수렴한다고 적는다. (2)가 이것을 r₂ 와 r₁ 까지 넓힌 것이다. Theorem 4.4.2 의 증명 뒤 문단(p.107)은 e^{1/z} 의 로랑 급수 Σ_{n=−∞}^{0} z^n/(−n)! 과 ann(0; 1, ∞) 에서의 1/(1 − z) = −Σ_{n≤−1} z^n 을 예로 들고, 로랑 급수의 유일성 때문에 어떻게 얻든 상관없다고 적는다. 예시 'exp(1/z) 를 중심을 뺀 원판에서'는 첫 예와 같은 함수이다. 반례 '정칙이 아닌 연속함수에는 반지름마다 다른 수가 나온다'의 적분은 3.1절의 연습문제 3.1.3(p.54: 반지름 r 인 원 위의 z̄ⁿ 의 적분)에서 n = 1 인 경우와 같은 계산이다. 연습문제 4.4.2(p.108)는 원판 Δ_r(p) 위의 정칙함수의 ann(p; r₁, r₂) 에서의 로랑 급수가 음의 계수가 모두 0 이고 나머지가 p 에서의 멱급수의 계수라는 것을 보이게 한다. (4)가 그것이다. 계수의 어림 (3)은 출처 4.4절에 명제로 없다(검색어 'estimate', 'bound', 'Cauchy estimate', 'max', '≤' 로 4.4절(p.103–108)을 찾았고 연습문제 4.4.1–4.4.9 를 읽었다). 원판 위의 정칙함수에 대해서는 출처 Theorem 3.3.8(Cauchy estimates, p.79)이 멱급수의 계수에 |c_n| ≤ ‖f‖_{∂Δ_r(p)}/rⁿ 을 진술하고 원 위의 적분을 어림해 증명한다. (3)의 첫째 부등식은 같은 꼴을 로랑 계수에 쓴 것이고 증명도 같은 길이다. 출처는 그 뒤 문단(p.79)에서 f(z) = (M/rⁿ)(z − p)ⁿ 이면 같음이 된다고 적는다. 예시 '계수의 어림이 같음이 되는 예'는 이것을 음의 거듭제곱 (z − a)^{−3} 에서 본 같은 발상이다. 확인 질문 'R₁ = 0 이고 원 위의 |f| 가 r 에 상관없는 한 수 M 이하이면 d_k 는 무엇인가?'의 결론(음의 거듭제곱 부분이 없다)은 출처 Theorem 5.2.2(Riemann extension theorem, p.125: 한 점 근처에서 유계인 정칙함수의 그 점은 제거가능 특이점)와 같은 결론이고, 출처는 (z − p)²f(z) 의 미분으로 증명한다."
  - ref: beck-first-course-complex-analysis
    loc: "Laurent Series 절, 첫 Example, source/sec_LaurentSeries.ptx:46–53, Theorem holomorphiclaurent 와 그 뒤 문단, 195–218, 그 증명, 219–311, Corollary laurentunique, 317–327; Power Series and Holomorphic Functions 절의 Corollary cauchyestimate, source/sec_powerseriesholom.ptx:413–446"
    checked: original
    note: "출처 Theorem holomorphiclaurent(195–213줄)는 R₁ < |z − z₀| < R₂ 에서 정칙인 f 가 그 집합에서 c_k = (2πi)⁻¹∫_{C[z₀,r]} f(w)/(w − z₀)^{k+1} dw(R₁ < r < R₂)인 로랑 급수로 나타내어진다고 진술한다. 이 항목의 (1)이 그것이다. 출처의 증명(219–311줄)은 중심을 0 으로 옮긴 g 를 두고(221–223줄) R₁ < r₁ < |z| < r₂ < R₂ 인 두 원 γ₁, γ₂ 로 된 경로 γ 에 코시 적분 공식(cauchyformula)을 써서 γ₂ 위의 적분에서 γ₁ 위의 적분을 뺀 꼴을 얻고(224–236줄), 두 원 위의 1/(w − z) 를 기하급수로 전개해 급수와 적분의 순서를 바꾼 뒤(seriesintegral, 250–297줄), 정리 뒤 문단(214–218줄)과 증명의 끝(299–303줄)에서 호모토피판 코시 정리로 두 원을 반지름 r 인 원으로 바꾼다. 이 항목의 증명이 같은 순서이고, 원을 바꾸는 단계는 원환 영역의 코시 정리 (1)로 한다. Corollary laurentunique(317–327줄)는 증명 없이 유일성을 진술한다. 이 항목은 로랑 급수의 수렴 (5)를 인용한다. 출처의 첫 Example(46–53줄)은 절 첫머리의 급수가 exp(1/z) 의 중심 0 의 로랑 급수라고 적는다. 예시 'exp(1/z) 를 중심을 뺀 원판에서'와 같은 함수이다. 출처 Corollary cauchyestimate(sec_powerseriesholom.ptx:413–446)는 원판 위에서 |f| ≤ M 이면 |f^{(k)}(w)| ≤ k!M/R^k 라고 진술하고 원 위의 적분을 어림해 증명한다. (3)의 첫째 부등식과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
원환 영역 $\operatorname{ann}(a; R_1, R_2)$는 [[annulus|원환 영역]], 열린 공 $B(a, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 정칙함수는 [[complex-derivative|복소 미분]], 원 경로 $\gamma_{a,r}$와 그 상은 [[path-in-the-complex-plane|경로]], 경로 적분은 [[path-integral|경로 적분]], $\pi$는 [[definition-of-pi|원주율]]의 것이다. 로랑 급수, 그 멱급수 부분과 음의 거듭제곱 부분, 수렴과 합, "$E$ 위에서 $f$로 수렴한다"는 [[laurent-series|로랑 급수]]의 것이다. 실수의 거듭제곱은 [[power-of-a-real-number]]의 것이다.

$a$를 복소수, $R_1$, $R_2$를 $0 \le R_1 < R_2$인 실수라 하고,
$$
\begin{gathered}
U = \operatorname{ann}(a; R_1, R_2), \\
V = \{z \in \mathbb{C} : R_1 < |z - a|\}
\end{gathered}
$$
로 두며, $f : U \to \mathbb{C}$가 정칙함수라 하자. 정수 $m$마다 $z$에서의 값이 $f(z)(z - a)^m$인 함수 $U \to \mathbb{C}$는 정칙함수이고, $R_1 < r < R_2$이면 $\gamma_{a,r}$의 상 위에서 연속이다(아래 증명).

**로랑 계수.** $R_1 < r < R_2$인 실수 $r$에 대하여
$$
\begin{aligned}
c_k &= \frac{1}{2\pi i} \int_{\gamma_{a,r}} f(z) \\
&\qquad \cdot (z - a)^{-k-1}\,dz \quad (k \ge 0), \\
d_k &= \frac{1}{2\pi i} \int_{\gamma_{a,r}} f(z) \\
&\qquad \cdot (z - a)^{k-1}\,dz \quad (k \ge 1)
\end{aligned}
$$
로 둔다. 이 값들은 $r$에 따르지 않는다(아래 (1)). 이것들을 $f$의 $U$ 위의 **로랑 계수**라 하고, 중심이 $a$이고 계수가 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$인 로랑 급수를 $f$의 $U$ 위의 **로랑 전개**(Laurent expansion)라 한다.

1. (계수는 반지름에 따르지 않는다) $R_1 < r < R_2$이고 $R_1 < r' < R_2$이면, 위 식의 오른쪽은 $r$에서와 $r'$에서 같은 값이다.
2. (**로랑 전개**) $f$의 $U$ 위의 로랑 전개는 $U$ 위에서 $f$로 수렴한다. 곧 $U$의 모든 점 $w$에서 두 부분이 모두 수렴하고
   $$
   \begin{aligned}
   f(w) &= \sum_{k=0}^{\infty} c_k (w - a)^k \\
   &\quad + \sum_{k=1}^{\infty} d_k (w - a)^{-k}
   \end{aligned}
   $$
   이다. 거꾸로 중심이 $a$인 로랑 급수가 $U$ 위에서 $f$로 수렴하면, 그 계수는 $f$의 $U$ 위의 로랑 계수와 같다. 또 로랑 전개의 멱급수 부분은 $B(a, R_2)$의 모든 점에서, 음의 거듭제곱 부분은 $V$의 모든 점에서 절대수렴하고, $R_1 < s$인 모든 실수 $s$에서 실수 항 $|d_k|\,(s^{-1})^k$($k \ge 1$)의 급수가 수렴한다.
3. (계수의 어림) $R_1 < r < R_2$이고, 실수 $M$이 $\gamma_{a,r}$의 상의 모든 점 $z$에서 $|f(z)| \le M$을 만족한다고 하자(그런 $M$은 있다). 그러면 $0$ 이상인 모든 정수 $k$에서 $|c_k|\,r^k \le M$이고, 모든 자연수 $k$에서 $|d_k| \le M\,r^k$이다.
4. (원판 위의 정칙함수를 제한한 경우) $F : B(a, R_2) \to \mathbb{C}$가 정칙함수이고 $U$의 모든 점 $z$에서 $F(z) = f(z)$이면, 모든 자연수 $k$에서 $d_k = 0$이고, $0$ 이상인 모든 정수 $k$에서 $c_k$는 [[holomorphic-functions-have-power-series|정칙함수의 멱급수 전개]]의 (1)을 $F$, $G = B(a, R_2)$, $R = R_2$로 쓴 계수 $c_k$와 같다.
:::

:::english
Let $a$ be a complex number, $0 \le R_1 < R_2$ real, $U = \operatorname{ann}(a; R_1, R_2)$, $V = \{z \in \mathbb{C} : R_1 < |z - a|\}$, and $f : U \to \mathbb{C}$ holomorphic. For each integer $m$ the function on $U$ with value $f(z)(z - a)^m$ at $z$ is holomorphic and continuous on the image of $\gamma_{a,r}$ for $R_1 < r < R_2$.

**Laurent coefficients.** For real $r$ with $R_1 < r < R_2$ put $c_k = \frac{1}{2\pi i}\int_{\gamma_{a,r}} f(z)(z - a)^{-k-1}\,dz$ ($k \ge 0$) and $d_k = \frac{1}{2\pi i}\int_{\gamma_{a,r}} f(z)(z - a)^{k-1}\,dz$ ($k \ge 1$). These do not depend on $r$. They are the **Laurent coefficients** of $f$ on $U$, and the Laurent series with center $a$ and these coefficients is the **Laurent expansion** of $f$ on $U$.

1. (Independence of the radius) For $R_1 < r, r' < R_2$ the integrals above agree.
2. (**Laurent expansion**) The Laurent expansion of $f$ on $U$ converges to $f$ on $U$: for every $w \in U$ both parts converge and $f(w) = \sum_{k=0}^{\infty} c_k (w - a)^k + \sum_{k=1}^{\infty} d_k (w - a)^{-k}$. Conversely, any Laurent series with center $a$ converging to $f$ on $U$ has the Laurent coefficients of $f$ as coefficients. Moreover, the power series part converges absolutely on $B(a, R_2)$, the negative power part converges absolutely on $V$, and the series of $|d_k|\,(s^{-1})^k$ converges for every real $s > R_1$.
3. (Coefficient estimates) If $R_1 < r < R_2$ and $|f(z)| \le M$ on the image of $\gamma_{a,r}$ (such $M$ exists), then $|c_k|\,r^k \le M$ for $k \ge 0$ and $|d_k| \le M\,r^k$ for $k \ge 1$.
4. (Restriction of a function holomorphic on a disc) If $F : B(a, R_2) \to \mathbb{C}$ is holomorphic and $F = f$ on $U$, then $d_k = 0$ for all $k \ge 1$, and $c_k$ equals the coefficient $c_k$ of (1) of the entry on power series expansions of holomorphic functions applied to $F$, $G = B(a, R_2)$, $R = R_2$.
:::

## 직관

원판 위의 정칙함수는 원판의 코시 적분 공식의 $1/(z - w)$를 원 위에서 기하급수로 전개해 멱급수로 나타냈습니다. 원환 영역에서는 원환 영역의 코시 적분 공식이 바깥 원 위의 적분과 안쪽 원 위의 적분의 차로 $f(w)$를 줍니다. 바깥 원 위에서는 $w$가 원의 안쪽에 있으므로 $1/(z - w)$를 $w - a$의 거듭제곱으로 전개하고, 이것이 멱급수 부분이 됩니다. 안쪽 원 위에서는 $w$가 원의 바깥쪽에 있으므로 $1/(z - w)$를 $(w - a)^{-1}$의 거듭제곱으로 전개하고, 이것이 음의 거듭제곱 부분이 됩니다.

두 원은 $w$마다 다르게 잡지만, 원환 영역의 코시 정리에 의해 원 위의 적분이 반지름에 따르지 않으므로 계수는 $w$에 따르지 않는 하나의 수열이 됩니다. 그리고 [[convergence-of-laurent-series|로랑 급수의 수렴]]의 계수 공식에 의해 같은 함수로 수렴하는 로랑 급수는 이것 하나뿐입니다.

계수의 어림 (3)은 계수 공식에 ML 부등식을 쓴 것입니다. 원의 길이는 $2\pi r$이고 원 위에서 $|(z - a)^{-k-1}|$은 $r^k \cdot r$의 역수이므로, $2\pi$가 약분되어 $|c_k|\,r^k \le M$이 남습니다.

## 증명

:::idea
$w \in U$를 고정하고 $|w - a|$를 사이에 두는 두 반지름 $r_1 < |w - a| < r_2$를 식으로 정한다. 원환 영역의 코시 적분 공식으로 $f(w)$를 두 원 위의 적분의 차로 쓰고, 바깥 원 위에서는 원 경로 위의 적분의 (2)의 (i), 안쪽 원 위에서는 (2)의 (ii)의 기하급수 전개에 $f$를 곱해 M 판정법과 함께 항별로 적분한다. 항별 적분의 값이 로랑 계수이고, 반지름을 바꾸어도 같다는 것은 원환 영역의 코시 정리이다.
:::

:::hint
바깥 원 위에서 $z$에서의 값이 $f(z)(w - a)^n (z - a)^{-n-1}$인 함수의 절댓값은 원 위의 $|f|$의 위 어림 $M_2$에 대해 $M_2\,r_2^{-1}\kappa^n$ 이하이다($\kappa = |w - a|\,r_2^{-1} < 1$).
:::

:::hint
안쪽 원 위의 전개는 $n \ge 0$에서 $-(z - a)^n (w - a)^{-n-1}$이다. 여기에 $f(z)$를 곱해 적분하면 $(w - a)^{-n-1}$ 곱하기 $\int f(z)(z - a)^n\,dz$가 나오고, 이것은 $2\pi i\,d_{n+1}$이다.
:::

:::proof
**계수의 함수가 정칙이라는 것.** $z \in U$에서 $z - a \ne 0$이다. $z$에서의 값이 $z - a$인 함수는 [[complex-derivative|복소 미분]]의 (5)에 의해 정칙함수이고 그 값은 열린집합 $\mathbb{C} - \{0\}$에 있으며, [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (i), (ii)에 의해 $w$에서의 값이 $w^m$인 함수는 $m \ge 0$이면 $\mathbb{C}$ 위에서, $m < 0$이면 $\mathbb{C} - \{0\}$ 위에서 정칙함수이다. 연쇄법칙 (5)와 곱의 법칙 (2)에 의해 $z$에서의 값이 $f(z)(z - a)^m$인 함수 $U \to \mathbb{C}$는 정칙함수이다. 복소 미분 (3)에 의해 연속이고, $R_1 < r < R_2$이면 [[annulus|원환 영역]]의 (4)에 의해 $\gamma_{a,r}$의 상은 $U$의 부분집합이므로 그 위에서 연속이다.

**1의 증명.** 정수 $m$마다 앞 문단의 정칙함수에 [[cauchy-theorem-on-annulus|원환 영역의 코시 정리]]의 (1)을 쓰면 $\int_{\gamma_{a,r}} f(z)(z - a)^m\,dz = \int_{\gamma_{a,r'}} f(z)(z - a)^m\,dz$이다. $m = -k - 1$($k \ge 0$)과 $m = k - 1$($k \ge 1$)로 쓰면 된다.

**2의 증명.** $w \in U$를 고정하고 $\delta = |w - a|$라 하면 $R_1 < \delta < R_2$이다.
$$
r_1 = \frac{R_1 + \delta}{2}, \qquad r_2 = \frac{\delta + R_2}{2}
$$
로 두면 $R_1 < r_1 < \delta < r_2 < R_2$이다. $K_1$, $K_2$를 $\gamma_{a,r_1}$, $\gamma_{a,r_2}$의 상이라 하자. [[cauchy-integral-formula-on-annulus|원환 영역의 코시 적분 공식]]의 (1)에 의해
$$
\begin{aligned}
f(w) = \frac{1}{2\pi i} \Biggl( &\int_{\gamma_{a,r_2}} \frac{f(z)}{z - w}\,dz \\
&- \int_{\gamma_{a,r_1}} \frac{f(z)}{z - w}\,dz \Biggr)
\end{aligned}
$$
이다. [[length-of-path-and-ml-inequality|경로의 길이와 ML 부등식]]의 (2)의 (ii)에 의해 $K_j$의 모든 점에서 $|f(z)| \le M_j$인 실수 $M_j$($j = 1, 2$)가 있다.

*바깥 원.* $|w - a| < r_2$이므로 [[integrals-over-circles|원 경로 위의 적분]]의 (2)의 (i)에 의해 $\kappa = \delta\,r_2^{-1}$은 $0 \le \kappa < 1$이고, $z \in K_2$에서 $\sum_{n=0}^{\infty} (w - a)^n (z - a)^{-n-1} = 1/(z - w)$이며 $|(w - a)^n (z - a)^{-n-1}| = r_2^{-1}\kappa^n$이다. $0$ 이상인 정수 $n$마다 $z$에서의 값이
$$
\varphi_n(z) = f(z)\,(w - a)^n (z - a)^{-n-1}
$$
인 함수 $\varphi_n : U \to \mathbb{C}$를 둔다. 앞 문단에 의해 $\varphi_n$은 $K_2$ 위에서 연속이고, $z \in K_2$에서 $|\varphi_n(z)| \le M_2\,r_2^{-1}\kappa^n$이며, 실수 항 $M_2\,r_2^{-1}\kappa^n$의 급수는 같은 항목의 (2)의 (i)에 의해 수렴한다. [[complex-series|복소 급수]]의 (5)에 의해 $z \in K_2$에서 $\sum_{n=0}^{\infty} \varphi_n(z) = f(z)/(z - w)$이다. 경로의 길이와 ML 부등식의 (4)의 (ii)(0부터 번호가 붙은 열)에 의해
$$
\int_{\gamma_{a,r_2}} \frac{f(z)}{z - w}\,dz = \sum_{n=0}^{\infty} \int_{\gamma_{a,r_2}} \varphi_n
$$
이다. [[path-integral|경로 적분]]의 (1)에 의해 $\int_{\gamma_{a,r_2}} \varphi_n = (w - a)^n \int_{\gamma_{a,r_2}} f(z)(z - a)^{-n-1}\,dz = 2\pi i\,c_n (w - a)^n$이다(계수는 (1)에 의해 $r = r_2$로 계산해도 된다). 따라서 항 $c_n (w - a)^n$의 급수는 수렴하고
$$
\frac{1}{2\pi i} \int_{\gamma_{a,r_2}} \frac{f(z)}{z - w}\,dz = \sum_{n=0}^{\infty} c_n (w - a)^n
$$
이다(복소 급수 (5)로 $2\pi i$를 나눈다). 곧 로랑 전개의 멱급수 부분은 $w$에서 수렴한다.

*안쪽 원.* $|w - a| > r_1$이므로 원 경로 위의 적분의 (2)의 (ii)에 의해 $\kappa' = r_1\,\delta^{-1}$은 $0 < \kappa' < 1$이고, $z \in K_1$에서 $t_n(z) = -(z - a)^n (w - a)^{-n-1}$로 두면 $\sum_{n=0}^{\infty} t_n(z) = 1/(z - w)$이며 $|t_n(z)| = \delta^{-1}\kappa'^n$이다. $0$ 이상인 정수 $n$마다 $z$에서의 값이
$$
\psi_n(z) = -f(z)\,(z - a)^n (w - a)^{-n-1}
$$
인 함수 $\psi_n : U \to \mathbb{C}$를 두면, 바깥 원에서와 같이 $\psi_n$은 $K_1$ 위에서 연속이고 $|\psi_n(z)| \le M_1\,\delta^{-1}\kappa'^n$이며, $z \in K_1$에서 $\sum_{n=0}^{\infty} \psi_n(z) = f(z)/(z - w)$이다. 항별 경로 적분과 경로 적분 (1)에 의해
$$
\int_{\gamma_{a,r_1}} \frac{f(z)}{z - w}\,dz = \sum_{n=0}^{\infty} \int_{\gamma_{a,r_1}} \psi_n
$$
이고, $\int_{\gamma_{a,r_1}} \psi_n = -(w - a)^{-n-1} \int_{\gamma_{a,r_1}} f(z)(z - a)^n\,dz = -2\pi i\,d_{n+1} (w - a)^{-(n+1)}$이다(로랑 계수의 정의에서 $k = n + 1$이면 $(z - a)^{k-1} = (z - a)^n$). 따라서 $0$ 이상인 정수 $n$에서 정해진 항 $d_{n+1}(w - a)^{-(n+1)}$의 급수는 수렴하고
$$
\begin{aligned}
&-\frac{1}{2\pi i} \int_{\gamma_{a,r_1}} \frac{f(z)}{z - w}\,dz \\
&\quad = \sum_{n=0}^{\infty} d_{n+1} (w - a)^{-(n+1)}
\end{aligned}
$$
이다. 이 0부터 번호가 붙은 복소수열을 한 칸 옮긴 수열([[complex-series|복소 급수]]의 정의)은 $k$번째 항이 $d_k (w - a)^{-k}$인 복소수열, 곧 $w$에서의 음의 거듭제곱 부분의 항이다. 따라서 음의 거듭제곱 부분은 $w$에서 수렴하고, 그 합은 오른쪽과 같은 $\sum_{k=1}^{\infty} d_k (w - a)^{-k}$이다.

두 결과를 원환 영역의 코시 적분 공식에 넣으면 로랑 전개는 $w$에서 수렴하고 그 합이 $f(w)$이다. $w \in U$는 아무것이나였으므로 로랑 전개는 $U$ 위에서 $f$로 수렴한다.

거꾸로 중심이 $a$인 로랑 급수가 $U$ 위에서 $f$로 수렴하면, 그것과 로랑 전개는 $U$의 모든 점에서 같은 합을 가지므로 [[convergence-of-laurent-series|로랑 급수의 수렴]]의 (5)의 (i)에 의해 계수가 같다. 남은 문장은 로랑 전개가 $U$의 모든 점에서 수렴하므로 로랑 급수의 수렴의 (1)의 (iii)과 (2)의 (ii)에서 나온다.

**3의 증명.** $K$를 $\gamma_{a,r}$의 상이라 하자. 그런 $M$이 있다는 것은 경로의 길이와 ML 부등식의 (2)의 (ii)이다. $z \in K$이면 $|z - a| = r$이므로 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)에 의해 $|(z - a)^{-k-1}| = (r^{k+1})^{-1}$이고, $k \ge 1$이면 $|(z - a)^{k-1}| = r^{k-1}$이다. 따라서 $K$에서
$$
\begin{gathered}
\bigl|f(z)(z - a)^{-k-1}\bigr| \le M\,(r^{k+1})^{-1}, \\
\bigl|f(z)(z - a)^{k-1}\bigr| \le M\,r^{k-1}
\end{gathered}
$$
이다. ML 부등식 (2)의 (i)과 $\ell(\gamma_{a,r}) = 2\pi r$(같은 항목의 (1))에 의해
$$
\begin{aligned}
2\pi\,|c_k| &= \Bigl| \int_{\gamma_{a,r}} f(z)(z - a)^{-k-1}\,dz \Bigr| \\
&\le M\,(r^{k+1})^{-1} \cdot 2\pi r \\
&= 2\pi M\,(r^k)^{-1}
\end{aligned}
$$
이다($|2\pi i| = 2\pi$). $2\pi r^k$를 곱하면 $|c_k|\,r^k \le M$이다. 같은 계산으로 $2\pi\,|d_k| \le M\,r^{k-1} \cdot 2\pi r = 2\pi M\,r^k$이므로 $|d_k| \le M\,r^k$이다.

**4의 증명.** [[holomorphic-functions-have-power-series|정칙함수의 멱급수 전개]]의 (2)를 $F$, $G = B(a, R_2)$, $R = R_2$에 쓰면, 그 항목의 (1)의 계수 $(b_k)_{k \ge 0}$(여기서는 이 이름으로 쓴다)를 계수로 하는 중심 $a$의 복소 멱급수가 $B(a, R_2)$의 모든 점 $z$에서 수렴하고 합이 $F(z)$이다. $U \subseteq B(a, R_2)$이고 $U$ 위에서 $F = f$이므로, 이 복소 멱급수는 $U$의 모든 점에서 수렴하고 그 합이 $f$의 값, 곧 (2)에 의해 로랑 전개의 합과 같다. [[convergence-of-laurent-series|로랑 급수의 수렴]]의 (5)의 (ii)에 의해 $b_k = c_k$이고 $d_k = 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[원판 위의 정칙함수를 원환 영역으로 제한하면]
$f$를 복소 지수함수 $\exp$를 $\operatorname{ann}(0; 1, 2)$로 제한한 함수라 합시다. $\exp$는 $B(0, 2)$ 위에서 정칙이므로 (4)에 의해 모든 $d_k$는 $0$이고, $c_k$는 $\exp$의 $0$에서의 멱급수의 계수 $1/k!$입니다([[complex-exponential-function|복소 지수함수]]의 정의와 [[convergence-of-laurent-series|로랑 급수의 수렴]]의 (5)의 (ii)). 계수 공식으로 보면, 예컨대 $d_1 = (2\pi i)^{-1} \int_{\gamma_{0,3/2}} \exp$이고, 이것이 $0$이라는 것은 원판의 코시 정리와 같은 내용입니다. 원환 영역 위의 로랑 전개는 함수가 구멍 안에서도 정칙이면 그 함수의 멱급수와 같아집니다.
:::

:::example[exp(1/z) 를 중심을 뺀 원판에서]
$z \ne 0$에서의 값이 $\exp(1/z)$인 함수를 $\operatorname{ann}(0; 0, R_2)$($R_2$는 아무 양수)로 제한한 것을 $f$라 합시다. [[complex-exponential-function|복소 지수함수]]의 정의에서 $\exp(1/z) = \sum_{k=0}^{\infty} (1/z)^k/k!$이므로([[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)로 $(1/z)^k = z^{-k}$이고, [[complex-series|복소 급수]]의 (4)로 첫째 항 $1$을 뗀다), $c_0 = 1$, $k \ge 1$에서 $c_k = 0$, $d_k = 1/k!$인 로랑 급수가 $0$이 아닌 모든 점에서 수렴하고 합이 $\exp(1/z)$입니다. [[convergence-of-laurent-series|로랑 급수의 수렴]]의 (3)에 의해 $f$는 정칙함수이고, (2)의 "거꾸로"에 의해 이 로랑 급수가 $f$의 로랑 전개입니다. 계수 공식으로 읽으면 모든 $r > 0$에서
$$
\int_{\gamma_{0,r}} \exp(1/z)\,dz = 2\pi i\,d_1 = 2\pi i
$$
입니다. 음의 거듭제곱 부분의 계수가 하나도 $0$이 아니므로, 이 함수는 $0$을 중심으로 하는 어떤 복소 멱급수와도 중심을 뺀 원판 위에서 같아질 수 없습니다([[convergence-of-laurent-series|로랑 급수의 수렴]]의 (5)의 (ii)).
:::

:::example[계수의 어림이 같음이 되는 예]
$f$를 $\operatorname{ann}(a; 0, 1)$ 위의 값이 $(z - a)^{-3}$인 함수라 합시다. 로랑 전개는 $d_3 = 1$이고 나머지 계수가 모두 $0$인 로랑 급수입니다(이 로랑 급수는 모든 $z \ne a$에서 합이 $(z - a)^{-3}$이므로 (2)의 "거꾸로"). $0 < r < 1$인 원 위에서 $|f(z)| = (r^3)^{-1}$이므로 $M = (r^3)^{-1}$로 두면, (3)은 $|d_3| \le (r^3)^{-1} r^3 = 1$을 주고 실제로 $|d_3| = 1$입니다. 이 경우 (3)의 부등식은 같음입니다.
:::

:::counterexample[정칙이 아닌 연속함수에는 반지름마다 다른 수가 나온다]
$f(z) = \overline{z}$를 $\operatorname{ann}(0; 0, 1)$ 위의 함수로 봅시다. 원 $|z| = r$ 위에서 $z\,\overline{z} = r^2$이므로 $\overline{z} = r^2 z^{-1}$이고, [[integrals-over-circles|원 경로 위의 적분]]의 (1)에 의해
$$
\frac{1}{2\pi i} \int_{\gamma_{0,r}} \overline{z}\,dz = \frac{r^2}{2\pi i} \int_{\gamma_{0,r}} z^{-1}\,dz = r^2
$$
입니다. 이 값은 $r$에 따라 바뀝니다. $f$는 정칙함수가 아니므로 (1)의 가정을 만족하지 않고, 로랑 계수가 정해지지 않습니다. 실제로 $f$로 수렴하는 로랑 급수가 있다면 [[convergence-of-laurent-series|로랑 급수의 수렴]]의 (4)에 의해 이 적분이 $d_1$과 같아 $r$에 따르지 않아야 하므로, $\operatorname{ann}(0; 0, 1)$ 위에서 $\overline{z}$로 수렴하는 로랑 급수는 없습니다.
:::

## 확인 질문

:::check[R₁ = 0 이고 원 위의 |f| 가 r 에 상관없는 한 수 M 이하이면 d_k 는 무엇인가?]
(3)에 의해 $0 < r < R_2$인 모든 $r$에서 $|d_k| \le M\,r^k$입니다. $d_k \ne 0$인 자연수 $k$가 있다고 해 봅시다. 그러면 $M > 0$이고, $r$을 $R_2/2$, $1/2$, $|d_k|/(2M)$ 가운데 가장 작은 수로 두면 $0 < r < 1$이므로 $r^k \le r$이고 $M\,r^k \le M\,r \le |d_k|/2 < |d_k|$가 되어 어긋납니다. 따라서 모든 자연수 $k$에서 $d_k = 0$입니다. 곧 이런 함수의 로랑 전개에는 음의 거듭제곱 부분이 없고, 로랑 전개는 멱급수 부분만 남습니다.
:::

:::check[f 를 더 작은 원환 영역으로 제한하면 로랑 전개는 어떻게 되는가?]
$R_1 \le R'_1 < R'_2 \le R_2$이면 $\operatorname{ann}(a; R'_1, R'_2) \subseteq U$이고, $R'_1 < r < R'_2$인 원 위의 적분은 $f$와 그 제한에서 같으므로 로랑 계수가 같습니다. 곧 제한한 함수의 로랑 전개는 원래의 로랑 전개와 같은 로랑 급수입니다. 반면 정칙이 아닌 점을 사이에 둔 서로 다른 원환 영역에서는 같은 식의 함수라도 로랑 전개가 다를 수 있습니다.
:::
