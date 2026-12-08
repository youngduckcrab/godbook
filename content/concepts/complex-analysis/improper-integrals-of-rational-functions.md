---
title: 유리함수의 이상적분
title_en: Improper Integrals of Rational Functions
aliases: [실계수 유리함수의 이상적분, 유수로 하는 유리함수의 이상적분, 위 반평면의 유수의 합, improper integral of a rational function, integral of p/q over the real line]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "실수에서 0 이 되지 않는 실계수 다항함수 q 와, 영함수이거나 차수가 q 의 차수보다 2 이상 작은 실계수 다항함수 p 에 대하여, 실수 전체 위의 p/q 의 이상적분이 절대수렴하고 그 값이 2πi 와 위 반평면에 있는 분모의 근들에서의 유수의 합의 곱이라는 것을 증명한다. 그 준비로 분모의 근이 유한 개이고 실수가 아니라는 것, 위 반원 경로열 위의 적분이 정함수를 곱한 경우에도 위 반평면의 유수의 합으로 계산된다는 것, 단순 근에서의 유수의 공식을 진술한다."
requires: [function, interval, order-properties-of-reals, derivative-of-power, derivative-rules, natural-logarithm, chain-rule, fundamental-theorem-of-calculus-first-form, absolute-value, real-valued-function, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, riemann-integral, oriented-integral, polynomial-function, coefficients-of-polynomial-function, odd-dimension-has-real-eigenvalue, real-power, finite-set, subset-of-finite-set, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, comparison-test-for-improper-integrals, absolute-convergence-of-improper-integrals, p-integrals, change-of-variables-in-improper-integrals, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, complex-plane-as-metric-space, open-set-in-metric-space, path-in-the-complex-plane, path-integral, length-of-path-and-ml-inequality, star-shaped-open-set, complex-derivative, complex-derivative-rules, complex-polynomial-function, roots-of-real-polynomial-functions, finitely-many-zeros-in-a-closed-disk, isolated-singularity, residue, computing-residues, residue-theorem-for-star-shaped-sets, integrals-over-semicircle-contours, segment-integral-of-polynomial-quotient, decay-of-polynomial-quotients]
proof: full
sources:
  - ref: beck-first-course-complex-analysis
    loc: "9장 연습문제 ex_improperintrationalfct, source/exercises-chap9.ptx:309–327; Taking Cauchy's Formulas to the Limit 절, Example ex_eximpropint, source/sec_cauchytothelimit.ptx:251–329"
    checked: original
    note: "출처 연습문제 ex_improperintrationalfct(exercises-chap9.ptx:309–327)는 실수에서 q(x) ≠ 0 이고 q 의 차수가 p 의 차수보다 2 이상 큰 다항식 p, q 에 대하여 ∫_{−∞}^{∞} p(x)/q(x) dx 가 2πi 와 위 반평면에 있는 p(z)/q(z) 의 극에서의 유수의 합의 곱과 같다는 것을 증명하게 한다. 이것이 (3)이다. 이 항목은 p 가 영함수인 경우를 포함하고, 이상적분이 절대수렴한다는 것도 진술한다. 출처 Example ex_eximpropint(sec_cauchytothelimit.ptx:251–329)는 ∫_{−∞}^{∞} dx/(x² + 1) = π 를 실수축의 선분 [−R, R] 과 위쪽 반원 γ_R 로 이루어진 경로 σ_R(R > 1)로 계산한다. 원호 위의 적분을 πR/(R² − 1) 로 누르고, R → ∞ 일 때 선분 위의 적분의 극한을 ∫_{−∞}^{∞} dx/(x² + 1) 로 적는다. 이 항목의 (3)의 증명은 양 끝이 이상인 적분이 두 끝을 따로 보내는 극한이라는 것을, 두 끝을 함께 보내는 꼴(양 끝이 이상인 적분 항목의 (3))과 절대수렴으로 잇는다."
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 Residue theorem, Example 5.3.6 과 Figure 5.2 (pp.133–134); 5.3절 연습문제, Exercise 5.3.3 (p.135)"
    checked: original
    note: "출처 Example 5.3.6(pp.133–134)은 ∫_{−∞}^{∞} 1/(1 + x²) dx 를 사이클 Γ_r = [−r, r] + γ_r(r > 1)과 유수 정리로 π 로 계산한다. 원호 위에서 |1 + z²| ≥ r² − 1 로 원호 위의 적분을 rπ/(r² − 1) 로 누르고, 대칭인 극한 lim_{r→∞} ∫_{−r}^{r} 로 값을 얻은 뒤, 'Why taking the symmetric limit suffices to compute the doubly improper integral is left to the reader. After all, usually one has to take two independent limits.'(p.134)라고 적는다. 이 항목의 (3)은 차수의 가정에서 절대수렴을 먼저 보이고, 두 끝을 함께 보내는 꼴로 그 대칭인 극한이 이상적분의 값과 같다는 것을 증명한다. 반례 '차수의 차가 1 인 x/(x² + 1)'은 그 문장이 말하는 대칭인 극한과 두 끝을 따로 보내는 극한의 차이를 보이는 예이다. 출처 Exercise 5.3.3(p.135)은 그 예에서 n(Γ_r; i) = 1 이고 n(Γ_r; −i) = 0 임을 엄밀히 증명하게 한다. 이 항목의 (2)의 증명은 그 자리에 반원 경로열 위의 적분의 (3)의 (i)과 (iii)을 쓴다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실계수 다항함수, 영함수 $o$, 차수 $\deg$는 [[polynomial-function|다항함수]]와 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 것이고, 실함수의 몫 $p/q$와 절댓값 $|f|$는 [[real-valued-function]]의 것이다. 이상적분과 그 수렴, 양 끝이 이상인 적분 $\int_{-\infty}^{\infty}$와 절대수렴은 [[improper-integral|이상적분]], [[improper-integral-on-open-interval|양 끝이 이상인 적분]], [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소수의 유한 합은 [[complex-finite-sum]], 유한집합은 [[finite-set]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 복소 다항함수, 실계수 다항함수의 계수로 만든 복소 다항함수는 [[complex-polynomial-function|복소 다항함수]]의 것이고, 실계수 다항함수의 복소수 근은 [[roots-of-real-polynomial-functions|실계수 다항함수의 복소수 근]]의 것이다. 정칙함수, 정함수, 미분계수 $Q'$은 [[complex-derivative|복소 미분]]의 것이고, 고립 특이점과 유한 개의 점을 뺀 집합에서의 유수 $\operatorname{Res}$는 [[isolated-singularity|고립 특이점]]과 [[residue|유수]]의 것이다. 위 반원 경로열 $\Gamma_R$은 [[integrals-over-semicircle-contours|반원 경로열 위의 적분]]의 것이고, 경로열의 경로 적분은 [[path-integral|경로 적분]]의 것이다.

아래에서 $p$, $q$는 실계수 다항함수이고 모든 실수 $x$에서 $q(x) \ne 0$이다. $P$, $Q$를 $p$, $q$의 계수로 만든 복소 다항함수라 하고
$$
\begin{aligned}
Z &= \{z \in \mathbb{C} : Q(z) = 0\}, \\
Z_+ &= \{w \in Z : \operatorname{Im} w > 0\}, \\
U &= \mathbb{C} - Z
\end{aligned}
$$
로 둔다. 곧 $Z$는 $q$의 복소수 근 전체의 집합이다. 정함수 $g : \mathbb{C} \to \mathbb{C}$에 대하여, $z$에서의 값이 $g(z)P(z)/Q(z)$인 함수 $U \to \mathbb{C}$를 $gP/Q$로 쓴다. $g$가 값이 $1$인 상수함수이면 이것은 $P/Q$이다.

1. (**분모의 근**) $Q$는 영함수가 아니고, $Z$는 유한집합이며, $Z$의 모든 점 $w$에서 $\operatorname{Im} w \ne 0$이다. 곧 $q$의 복소수 근 가운데 실수인 복소수는 없다. 따라서 $Z_+$는 유한집합이고, $Z$의 점은 $Z_+$의 점이거나 허수부가 음수이다. $Z_+$의 원소를 서로 다른 복소수 $z_1, \dots, z_n$($n$은 $0$ 이상인 정수)으로 늘어놓을 수 있다. 실수 $R_1$이 "$|z| \ge R_1$인 모든 복소수 $z$에서 $Q(z) \ne 0$"을 만족하면 $Z$의 모든 점 $w$에서 $|w| < R_1$이고, 그런 $R_1 \ge 1$이 있다. 정함수 $g$마다 $U$는 열린집합이고 $gP/Q : U \to \mathbb{C}$는 정칙함수이며, $Z$의 모든 점은 $gP/Q$의 고립 특이점이다. 여기서 $\operatorname{Res}(gP/Q, w)$는 유한 개의 점을 뺀 집합에서의 유수, 곧 $gP/Q$를 $\mathbb{C} - (Z - \{w\})$에서 $w$를 뺀 집합 위의 함수로 본 유수이다.
2. (**위 반원 경로열 위의 적분**) $g$가 정함수이고 $z_1, \dots, z_n$이 $Z_+$의 원소를 서로 다르게 늘어놓은 열이라 하자. 양의 실수 $R$이 $Z$의 모든 점 $w$에서 $|w| < R$을 만족하면, $\Gamma_R$의 상은 $U$의 부분집합이고
   $$
   \int_{\Gamma_R} \frac{gP}{Q} = 2\pi i \sum_{k=1}^{n} \operatorname{Res}\Bigl(\frac{gP}{Q}, z_k\Bigr)
   $$
   이다. $n = 0$이면 오른쪽은 $0$이다.
3. (**유리함수의 이상적분**) 여기에 더해 $p = o$이거나 $\deg q \ge \deg p + 2$라 하자. 그러면 $p/q : \mathbb{R} \to \mathbb{R}$는 연속함수이고, $p/q$의 $\mathbb{R}$ 위의 이상적분은 절대수렴하며, (2)의 $z_1, \dots, z_n$에 대하여
   $$
   \begin{aligned}
   &\iota\Bigl(\int_{-\infty}^{\infty} \frac{p(x)}{q(x)}\,dx\Bigr) \\
   &\quad = 2\pi i \sum_{k=1}^{n} \operatorname{Res}\Bigl(\frac{P}{Q}, z_k\Bigr)
   \end{aligned}
   $$
   이다. 따라서 오른쪽은 실수인 복소수이고, 이상적분의 값은 오른쪽의 실수부이다.
4. (**단순 근에서의 유수**) $g$가 정함수이고 $w \in Z$이며 $Q'(w) \ne 0$이면
   $$
   \operatorname{Res}\Bigl(\frac{gP}{Q}, w\Bigr) = \frac{g(w)P(w)}{Q'(w)}
   $$
   이다.
:::

:::english
Below, $p$ and $q$ are real polynomial functions with $q(x) \ne 0$ for every real $x$. Let $P$, $Q$ be the complex polynomial functions made from their coefficients, $Z = \{z \in \mathbb{C} : Q(z) = 0\}$, $Z_+ = \{w \in Z : \operatorname{Im} w > 0\}$ and $U = \mathbb{C} - Z$. For an entire function $g$, $gP/Q$ denotes the function $U \to \mathbb{C}$ with value $g(z)P(z)/Q(z)$ at $z$.

1. (Roots of the denominator) $Q$ is not the zero function, $Z$ is finite, and $\operatorname{Im} w \ne 0$ for every $w \in Z$. Hence $Z_+$ is finite, every point of $Z$ lies in $Z_+$ or has negative imaginary part, and the elements of $Z_+$ can be listed as distinct complex numbers $z_1, \dots, z_n$ ($n \ge 0$). If a real $R_1$ satisfies "$Q(z) \ne 0$ whenever $|z| \ge R_1$", then $|w| < R_1$ for all $w \in Z$, and such an $R_1 \ge 1$ exists. For every entire $g$, $U$ is open, $gP/Q : U \to \mathbb{C}$ is holomorphic, and every point of $Z$ is an isolated singularity of $gP/Q$; $\operatorname{Res}(gP/Q, w)$ is the residue with finitely many points removed.
2. (Integral over the upper semicircle) Let $g$ be entire and $z_1, \dots, z_n$ a listing of $Z_+$ without repetition. If a positive real $R$ satisfies $|w| < R$ for all $w \in Z$, then the image of $\Gamma_R$ lies in $U$ and
   $$
   \int_{\Gamma_R} \frac{gP}{Q} = 2\pi i \sum_{k=1}^{n} \operatorname{Res}\Bigl(\frac{gP}{Q}, z_k\Bigr);
   $$
   for $n = 0$ the right side is $0$.
3. (Improper integrals of rational functions) Assume moreover that $p = o$ or $\deg q \ge \deg p + 2$. Then $p/q : \mathbb{R} \to \mathbb{R}$ is continuous, its improper integral over $\mathbb{R}$ converges absolutely, and
   $$
   \begin{aligned}
   &\iota\Bigl(\int_{-\infty}^{\infty} \frac{p(x)}{q(x)}\,dx\Bigr) \\
   &\quad = 2\pi i \sum_{k=1}^{n} \operatorname{Res}\Bigl(\frac{P}{Q}, z_k\Bigr).
   \end{aligned}
   $$
   Hence the right side is a real complex number, and the integral is its real part.
4. (Residues at simple roots) If $g$ is entire, $w \in Z$ and $Q'(w) \ne 0$, then
   $$
   \operatorname{Res}\Bigl(\frac{gP}{Q}, w\Bigr) = \frac{g(w)P(w)}{Q'(w)}.
   $$
:::

## 직관

실수축 위의 선분 $[-R, R]$과 그 위의 반원을 이은 닫힌 경로열 $\Gamma_R$을 따라 $P/Q$를 적분하면, 반원 안에 들어온 분모의 근에서의 유수만 남습니다. $R$이 모든 근보다 크면 들어온 근은 정확히 위 반평면의 근이므로, 적분값은 $R$에 상관없이 $2\pi i$와 그 유수들의 합의 곱입니다. 이것이 (2)입니다. 아래 반평면의 근은 [[integrals-over-semicircle-contours|반원 경로열 위의 적분]]의 (3)의 (iii)에 의해 $\Gamma_R$ 위에서 $0$을 보탭니다.

한편 $\Gamma_R$ 위의 적분은 선분 위의 적분과 원호 위의 적분의 합입니다. 선분 위의 것은 실적분 $\int_{-R}^{R} p/q$를 옮긴 것이고, 원호 위의 것은 차수의 가정이 있으면 $|P/Q| \le C/R^2$와 원호의 길이 $\pi R$에 의해 $\pi C/R$ 이하라서 $R$이 커지면 작아집니다. 그래서 $\int_{-R}^{R} p/q$는 $R$이 커질 때 그 유수의 합에 다가갑니다.

이것만으로는 아직 $\int_{-\infty}^{\infty} p/q$의 값이 아닙니다. 양 끝이 이상인 적분은 두 끝을 따로 보낸 것이라, 대칭인 구간 $[-R, R]$만 보아서는 수렴을 알 수 없습니다(차수의 차가 $1$인 아래 반례에서는 대칭인 적분이 모두 $0$인데 이상적분은 발산합니다). 차수의 차가 $2$ 이상이면 $|p/q|$가 멀리서 $C/x^2$ 이하이므로 이상적분이 먼저 절대수렴하고, 수렴하는 이상적분에서는 두 끝을 함께 보내도 같은 값에 다가갑니다. 차수의 가정은 (3)에서만 쓰입니다. (2)는 차수와 상관없이 성립합니다.

## 증명

:::idea
(2)는 $\mathbb{C}$가 별 모양이므로 별 모양 집합의 유수 정리를 $Z$ 전체에 쓰고, 위 반평면의 근에는 반원 보조정리의 $2\pi i$를, 아래 반평면의 근에는 $0$을 넣는 것이다. (3)은 $|p/q| \le C/x^2$로 절대수렴을 먼저 보이고, 그 값 $I$와 $2\pi i\sum \operatorname{Res}$의 차를 모든 $\varepsilon$에 대해 $2\varepsilon$보다 작게 누른다. (4)는 유수의 계산의 단순 영점 공식을 근방에 제한해 옮긴 것이다.
:::

:::hint
(2)에서 $Z$의 원소를 늘어놓을 때 $Z_+$의 원소 $z_1, \dots, z_n$을 먼저, 허수부가 음수인 원소를 그 뒤에 두면 유수 정리의 합을 두 덩어리로 쪼갤 수 있다. (3)에서 $R$은 $R_0 + |r| + |s| + \pi C/\varepsilon$로 잡으면 필요한 부등식이 모두 성립한다.
:::

:::proof
아래에서 [[decay-of-polynomial-quotients|다항함수의 몫의 어림]]을 "어림", [[segment-integral-of-polynomial-quotient|실수 선분 위의 경로 적분]]을 "선분 적분", [[integrals-over-semicircle-contours|반원 경로열 위의 적분]]을 "반원 항목", [[complex-derivative-rules|복소 미분 법칙]]을 "미분 법칙", [[order-properties-of-reals|실수의 순서 성질]]을 "순서 성질", [[complex-polynomial-function|복소 다항함수]]를 "다항함수"로 줄여 쓴다. $\iota$가 단사인 환 준동형이라는 것은 [[complex-field]]의 (2)이다.

**1의 증명.** 다항함수의 (7)의 (ii)에 의해 $Q(\iota(0)) = \iota(q(0))$이고 $q(0) \ne 0$이므로 $Q(0) \ne 0$이다. 따라서 $Q$는 영함수가 아니고, $q$도 영함수 $o$가 아니다.

어림의 (2)에 의해 실수 $R_1 \ge 1$이 있어 $|z| \ge R_1$이면 $Q(z) \ne 0$이다. 이런 실수 $R_1$에서 $w \in Z$이면 $Q(w) = 0$이므로 $|w| \ge R_1$이 아니고, 순서 성질의 (1)의 (iii)에 의해 $|w| < R_1$이다. 따라서 $Z = \{z \in C(0, R_1) : Q(z) = 0\}$이다. 미분 법칙의 (4)의 (iii)에 의해 $Q$는 정함수이고, [[star-shaped-open-set|별 모양 열린집합]]의 (1)과 (2)에 의해 $\mathbb{C}$는 영역이며 $Q(0) \ne 0$이다. [[finitely-many-zeros-in-a-closed-disk|닫힌 원판 안의 영점]]의 (2)의 (iii)과 (1)을 $G = \mathbb{C}$, $f = Q$, 중심 $0$, 반지름 $R_1$로 쓰면 $Z$는 유한집합이다.

$w \in Z$이고 $\operatorname{Im} w = 0$이라 하자. [[complex-field]]의 (2)의 (iii)에 의해 $w = \iota(\operatorname{Re} w)$이므로 $\iota(\operatorname{Re} w)$는 $q$의 복소수 근이고, [[roots-of-real-polynomial-functions|실계수 다항함수의 복소수 근]]의 (1)에 의해 $q(\operatorname{Re} w) = 0$이다. 이것은 가정에 어긋나므로 $\operatorname{Im} w \ne 0$이다. 순서 성질의 (1)의 (iii)과 (iv)에 의해 $\operatorname{Im} w > 0$이거나 $\operatorname{Im} w < 0$이다. $Z_+ \subseteq Z$이므로 [[subset-of-finite-set]]의 (1)에 의해 $Z_+$는 유한집합이고, [[finite-set]]의 정의의 전단사로 그 원소를 서로 다른 $z_1, \dots, z_n$으로 늘어놓을 수 있다.

$g$를 정함수라 하자. 미분 법칙의 (2)에 의해 $z$에서의 값이 $g(z)P(z)$인 함수 $gP : \mathbb{C} \to \mathbb{C}$는 정함수이다. 미분 법칙의 (3)의 (iv)를 $G = \mathbb{C}$, 분자 $gP$, 분모 $Q$로 쓰면 $\{z : Q(z) \ne 0\} = U$는 열린집합이고 $(gP)|_U / Q|_U$는 정칙함수이며, 그 $z$에서의 값은 $g(z)P(z)/Q(z)$이므로 이것이 $gP/Q$이다. $Z$는 $\mathbb{C}$의 유한집합이고 $gP/Q$는 $\mathbb{C} - Z$ 위의 정칙함수이므로, [[isolated-singularity|고립 특이점]]의 (6)에 의해 $Z$의 모든 점은 그 고립 특이점이다.

**2의 증명.** $f = gP/Q$로 두자. 반원 항목의 (1)에 의해 $\Gamma_R$은 닫힌 경로열이고, 그 상은 $\sigma_{-R,R}$의 상 $\{\iota(x) : -R \le x \le R\}$와 $|z| = R$인 점들로 된 원호의 상의 합집합이다. 실수 $x$에서 $Q(\iota(x)) = \iota(q(x)) \ne 0$이고(다항함수의 (7)의 (ii)), $|z| = R$인 점 $z$는 $Z$의 모든 점 $w$와 $|w| < R$이라 다르므로, $\Gamma_R$의 상은 $U$의 부분집합이다.

$Z_- = \{w \in Z : \operatorname{Im} w < 0\}$은 유한집합이므로(subset-of-finite-set 의 (1)) 그 원소를 서로 다른 $y_1, \dots, y_l$로 늘어놓고, $N = n + l$이라 하며 $1 \le j \le l$에서 $z_{n+j} = y_j$로 둔다. (1)에 의해 $Z$의 점은 $Z_+$나 $Z_-$의 점이고 두 집합은 서로소이므로, $z_1, \dots, z_N$은 서로 다르고 $\{z_1, \dots, z_N\} = Z$이다. 별 모양 열린집합의 (1)에 의해 $\mathbb{C}$는 $0$에 대해 별 모양인 열린집합이다. [[residue-theorem-for-star-shaped-sets|별 모양 집합의 유수 정리]]를 $G = \mathbb{C}$, 별 모양의 기준점 $0$, 점 $z_1, \dots, z_N$, $f$, $\Gamma = \Gamma_R$로 쓰면
$$
\begin{gathered}
\int_{\Gamma_R} f = \sum_{k=1}^{N} \operatorname{Res}(f, z_k)\,c_k, \\
c_k = \int_{\Gamma_R} \frac{1}{z - z_k}\,dz
\end{gathered}
$$
이다. 이 정리의 $\operatorname{Res}(f, z_k)$는 $f$를 $\mathbb{C} - (Z - \{z_k\})$에서 $z_k$를 뺀 집합 위의 함수로 본 유수이므로 (1)의 것과 같다. $k \le n$이면 $\operatorname{Im} z_k > 0$이고 $|z_k| < R$이므로 반원 항목의 (3)의 (i)에 의해 $c_k = 2\pi i$이고, $k > n$이면 $\operatorname{Im} z_k < 0$이므로 (3)의 (iii)에 의해 $c_k = 0$이다. [[complex-finite-sum]]의 (3)으로 합을 $n$에서 쪼개고 (1), (4)를 쓰면
$$
\begin{aligned}
\int_{\Gamma_R} f &= \sum_{k=1}^{n} 2\pi i\,\operatorname{Res}(f, z_k) + \sum_{k=n+1}^{N} 0 \\
&= 2\pi i \sum_{k=1}^{n} \operatorname{Res}(f, z_k)
\end{aligned}
$$
이다. $n = 0$이어도 쪼개는 번호 $0$이 그 항목의 조건($m = 1$일 때 $0$ 이상 $N$ 이하)을 만족하므로 같다.

**3의 증명.** *연속.* [[odd-dimension-has-real-eigenvalue]]의 (1)에 의해 $p$와 $q$는 연속함수이고, 모든 실수에서 $q \ne 0$이므로 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $p/q : \mathbb{R} \to \mathbb{R}$와 $|p/q|$는 연속함수이다.

*어림.* 어림의 (4)를 $m = 2$로 쓰면 $P$, $Q$는 어림의 (3)의 가정을 만족하므로, 실수 $R_0 \ge 1$과 $C \ge 0$이 있어 $|z| \ge R_0$인 모든 복소수 $z$에서 $Q(z) \ne 0$이고 $|P(z)/Q(z)| \le C/|z|^2$이며, $|x| \ge R_0$인 모든 실수 $x$에서 $|p(x)/q(x)| \le C/|x|^2$이다.

*꼬리의 수렴.* 연속함수 $\varphi : [0, \infty) \to \mathbb{R}$가 $t \ge R_0$인 모든 $t$에서 $|\varphi(t)| \le C/t^2$을 만족하면 $\int_0^\infty |\varphi|$가 수렴한다는 것을 보이자. [[real-power]]의 (2)에 의해 양수 $t$에서 $t^{-2} = (t^2)^{-1}$이므로 $C/t^2 = Ct^{-2}$이다. $0 < R_0$이고 $1 < 2$이므로 [[p-integrals]]의 (1)에 의해 $\int_{R_0}^\infty t^{-2}\,dt$는 수렴하고, [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 $\int_{R_0}^\infty Ct^{-2}\,dt$도 수렴한다. $|\varphi|$는 연속이므로([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)) [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 국소 적분가능하고, $[R_0, \infty)$의 모든 $t$에서 $0 \le |\varphi(t)| \le Ct^{-2}$이므로 [[comparison-test-for-improper-integrals|비교 판정법]]의 (1)의 (i)에 의해 $\int_{R_0}^\infty |\varphi|$가 수렴한다. $R_0 \in [0, \infty)$이므로 이상적분의 (5)에 의해 $\int_0^\infty |\varphi|$가 수렴한다.

*절대수렴.* $[0, \infty)$ 위의 $p/q$의 제한은 연속이고([[continuous-function]]의 (5)), $t \ge R_0$이면 $|t| = t$이므로 꼬리의 수렴에 의해 $\int_0^\infty |p/q|$가 수렴한다. 왼쪽 끝을 보자. $t$에서의 값이 $-t$인 함수는 연속이므로(continuous-function 의 (4)와 continuity-of-sum-and-product 의 (1)), [[composition-of-continuous-functions]]의 (2)에 의해 $t$에서의 값이 $p(-t)/q(-t)$인 함수 $\varphi : [0, \infty) \to \mathbb{R}$는 연속이고, $t \ge R_0$이면 $|-t| = t$이므로 $|\varphi(t)| \le C/t^2$이다. 꼬리의 수렴에 의해 $\int_0^\infty |\varphi|$가 수렴한다. [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 (6)을 $b = 0$, $a = -\infty$, $J = (-\infty, 0]$, $m = -1$, $k = 0$과 $|p/q|$의 $J$로의 제한으로 쓰면 $c = 0$, $d = \infty$이고, $t$에서 $|p/q|(-t) = |\varphi(t)|$이므로 $\int_{-\infty}^{0} |p/q|$가 수렴한다. $|p/q|$는 $\mathbb{R}$에서 국소 적분가능하므로, [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 정의를 나누는 점 $0$으로 쓰면 $\int_{-\infty}^{\infty} |p/q|$가 수렴한다. 곧 $p/q$의 이상적분은 절대수렴하고, [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴]]의 (2)에 의해 수렴한다. 그 값을 $I$라 하자.

*값.* $g$를 값이 $1$인 상수함수로 두면 [[complex-derivative|복소 미분]]의 (5)에 의해 정함수이고 $gP/Q = P/Q$이다. $S = \sum_{k=1}^{n} \operatorname{Res}(P/Q, z_k)$로 두고, $\varepsilon$을 양의 실수라 하자. 양 끝이 이상인 적분의 (3)에 의해 실수 $r < s$가 있어, $c \le r$이고 $s \le d$인 모든 실수 $c$, $d$에서 $\bigl|\int_c^d p/q - I\bigr| < \varepsilon$이다. 이제
$$
R = R_0 + |r| + |s| + \frac{\pi C}{\varepsilon}
$$
로 둔다. 그러면 $R \ge R_0 \ge 1$이고, [[absolute-value]]의 (6)에 의해 $-R \le -|r| \le r$이고 $s \le |s| \le R$이며, $R \ge \pi C/\varepsilon$이므로 $\pi C/R \le \varepsilon$이다($C = 0$이면 바로, $C > 0$이면 순서 성질의 (6)의 (ii)에 의해). 어림에서 $|z| \ge R_0$이면 $Q(z) \ne 0$이므로 (1)에 의해 $Z$의 모든 점 $w$는 $|w| < R_0 \le R$이고, (2)에 의해
$$
\int_{\Gamma_R} \frac{P}{Q} = 2\pi i\,S
$$
이다. 경로열의 경로 적분의 정의에 의해 왼쪽은 $\int_{\sigma_{-R,R}} P/Q + A$이고, $A$는 원호 $\gamma_{0,R}^{[0,\pi]}$ 위의 적분이다. 선분 적분의 (4)를 $c = -R$, $d = R$로 쓰면 $\int_{\sigma_{-R,R}} P/Q = \iota\bigl(\int_{-R}^{R} p/q\bigr)$이다. 원호의 점 $z$는 $|z| = R \ge R_0$이므로 $|P(z)/Q(z)| \le C/R^2$이고, [[length-of-path-and-ml-inequality|경로의 길이와 ML 부등식]]의 (2)의 (i)과 반원 항목의 (4)에 의해 $|A| \le (C/R^2)\,\pi R = \pi C/R \le \varepsilon$이다. $-R < R$이므로 방향 있는 적분 $\int_{-R}^{R} p/q$는 리만 적분이고([[oriented-integral]]), $-R \le r$, $s \le R$이므로 $\bigl|\int_{-R}^{R} p/q - I\bigr| < \varepsilon$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 [[modulus-of-complex-number]]의 (5)에 의해
$$
\begin{aligned}
&|\iota(I) - 2\pi i\,S| \\
&\quad = \Bigl|\iota\Bigl(I - \int_{-R}^{R} \frac{p}{q}\Bigr) - A\Bigr| \\
&\quad \le \Bigl|I - \int_{-R}^{R} \frac{p}{q}\Bigr| + |A| < 2\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수였으므로, 실수 $\delta = |\iota(I) - 2\pi i\,S|$는 모든 양수 $\varepsilon'$에 대하여($\varepsilon = \varepsilon'/2$로 두어) $\delta \le \varepsilon'$이고, $0 \le \delta$이므로 순서 성질의 (9)에 의해 $\delta = 0$이다. modulus-of-complex-number 의 (1)에 의해 $\iota(I) = 2\pi i\,S$이다. [[complex-field]]의 (2)의 (ii)에 의해 $\operatorname{Im} \iota(I) = 0$이고 $\operatorname{Re} \iota(I) = I$이므로 마지막 문장이 나온다.

**4의 증명.** $f = gP/Q$, $G_w = \mathbb{C} - (Z - \{w\})$로 두자. 고립 특이점의 (6)에 의해 $G_w$는 $w$를 원소로 갖는 열린집합이고 $G_w - \{w\} = U$이며, $\operatorname{Res}(f, w)$는 $f$를 $G_w - \{w\}$ 위의 함수로 본 유수이다. 복소 미분의 (4)의 (i)에 의해 $h = (gP)|_{G_w}$와 $k = Q|_{G_w}$는 정칙함수이고, $k(w) = 0$, $k'(w) = Q'(w) \ne 0$이다. [[computing-residues|유수의 계산]]의 (4)를 $G = G_w$, 점 $w$, $h$, $k$로 쓰면 실수 $r > 0$이 있어 $V = B(w, r) \subseteq G_w$이고, $V - \{w\}$ 위의 함수 $h/k$의 유수는 $h(w)/k'(w) = g(w)P(w)/Q'(w)$이다. $V - \{w\} \subseteq G_w - \{w\} = U$이고 그 위에서 $h/k$의 값은 $f$의 값과 같으므로 $h/k = f|_{V - \{w\}}$이다. $V$는 $w \in V \subseteq G_w$인 열린집합이므로 [[residue|유수]]의 (2)의 (i)에 의해 $\operatorname{Res}(f|_{V - \{w\}}, w) = \operatorname{Res}(f, w)$이고, 결론을 얻는다. $\blacksquare$
:::

## 예시와 반례

:::example[4/(x² + 4x + 5) 의 이상적분]
$p(x) = 4$, $q(x) = x^2 + 4x + 5 = (x + 2)^2 + 1$이면 모든 실수에서 $q(x) \ge 1 > 0$이고 $\deg q = 2 \ge 0 + 2$입니다. $Q(z) = z^2 + 4z + 5$의 근은 $-2 + i$와 $-2 - i$이므로 $Z_+ = \{-2 + i\}$입니다. $Q'(z) = 2z + 4$이고 $Q'(-2 + i) = 2i \ne 0$이므로 (4)에 의해 $\operatorname{Res}(P/Q, -2 + i) = 4/(2i) = -2i$이고, (3)에 의해
$$
\begin{aligned}
\int_{-\infty}^{\infty} \frac{4}{x^2 + 4x + 5}\,dx &= 2\pi i\,(-2i) \\
&= 4\pi
\end{aligned}
$$
입니다. 분모가 짝함수가 아니어도 됩니다.
:::

:::counterexample[차수의 차가 1 인 x/(x² + 1)]
$p(x) = x$, $q(x) = x^2 + 1$이면 $\deg q = \deg p + 1$이라 (3)의 가정이 성립하지 않습니다. $x \ge 1$이면 $x^2 + 1 \le 2x^2$이므로 $x/(x^2 + 1) \ge 1/(2x) \ge 0$이고, [[p-integrals]]의 (1)에 의해 $\int_1^\infty x^{-1}\,dx$는 수렴하지 않고, [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 $1/(2x)$의 이상적분도 수렴하지 않습니다(수렴한다면 그 $2$배인 $x^{-1}$의 것도 수렴합니다). 따라서 [[comparison-test-for-improper-integrals|비교 판정법]]의 (1)의 (ii)에 의해 $\int_1^\infty x/(x^2 + 1)\,dx$도 $\infty$로 발산합니다. $\mathbb{R}$ 위의 이상적분이 수렴한다면 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (1)에 의해 나누는 점 $1$에서도 $\int_1^\infty$가 수렴해야 하므로, $\mathbb{R}$ 위의 이상적분은 발산합니다. 그런데 $Z_+ = \{i\}$이고 (4)에 의해 $\operatorname{Res}(P/Q, i) = i/(2i) = 1/2$이므로 $2\pi i \cdot \frac{1}{2} = \pi i$는 실수인 복소수도 아닙니다. (2)는 차수와 상관없으므로 $R > 1$이면 $\int_{\Gamma_R} P/Q = \pi i$입니다. 한편 $x$에서의 값이 $\tfrac{1}{2}\ln(x^2 + 1)$인 함수 $F : \mathbb{R} \to \mathbb{R}$는 [[derivative-of-power|거듭제곱 함수의 미분]]의 (1), [[derivative-rules|미분 법칙]]의 (6), [[natural-logarithm|자연로그]]의 (2), [[chain-rule|연쇄법칙]]의 (2)와 (3)에 의해 미분가능하고 $F'(x) = \tfrac{1}{2}(x^2 + 1)^{-1} \cdot 2x = x/(x^2 + 1)$입니다. $F' = p/q$는 3의 증명의 첫 문단과 같이 연속이라 [[improper-integral|이상적분]]의 (1)의 (iii)과 (i)에 의해 $-R$과 $R$ 사이에서 적분가능하므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해
$$
\begin{aligned}
\int_{-R}^{R} \frac{x}{x^2 + 1}\,dx &= F(R) - F(-R) \\
&= \tfrac{1}{2}\ln(R^2 + 1) \\
&\quad - \tfrac{1}{2}\ln(R^2 + 1) \\
&= 0
\end{aligned}
$$
이고, 따라서 원호 위의 적분이 $R$에 상관없이 $\pi i$입니다. 원호 위의 적분이 작아지지 않는 것이 차수의 차가 $1$일 때의 문제입니다.
:::

## 확인 질문

:::check[분모가 x² − 1 이면 (3)을 쓸 수 있는가?]
쓸 수 없습니다. $q(x) = x^2 - 1$은 $x = \pm 1$에서 $0$이므로 "모든 실수에서 $q(x) \ne 0$"이 성립하지 않고, $p/q$는 $\mathbb{R}$ 전체 위의 함수가 아닙니다. (1)의 "근이 실수가 아니다"도 이 가정에서 나옵니다.
:::

:::check[예시의 4/(z² + 4z + 5) 에서 R = 2 이면 (2)를 쓸 수 있는가?]
쓸 수 없습니다. $|-2 + i| = \sqrt{5} > 2$이므로 "$Z$의 모든 점 $w$에서 $|w| < R$"이 성립하지 않습니다. 이때는 두 근이 모두 반원 밖에 있어서, 별 모양 집합의 유수 정리와 반원 경로열 위의 적분의 (3)의 (ii), (iii)에 의해 $\int_{\Gamma_2} P/Q = 0$입니다. $R > \sqrt{5}$이면 (2)에 의해 $4\pi$입니다.
:::
