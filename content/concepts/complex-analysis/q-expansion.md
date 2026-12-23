---
title: 주기함수의 q-전개
title_en: q-Expansion of a Periodic Holomorphic Function
aliases: [q-전개, 큐 전개, ∞ 에서 유계, q-expansion, Fourier expansion at infinity, bounded at infinity]
kind: theorem
field: complex-analysis
msc: ["30", "11"]
level: undergrad
summary: "상반평면에서 정칙이고 z 를 z + 1 로 바꾸어도 값이 같은 함수는 q = exp(2πiz) 의 함수로 쓸 수 있다. 허수부가 큰 곳에서 유계이면 그 함수는 q 의 멱급수가 되고, 계수는 하나로 정해진다. 상수항과의 차는 허수부가 커질 때 exp(−2π Im z) 의 상수배 이하이다."
requires: [upper-half-plane, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-plane-as-metric-space, open-set-in-metric-space, power-of-a-complex-number, complex-exponential-function, addition-law-of-complex-exponential, derivative-of-complex-exponential, complex-exponential-is-onto, exponential-function, definition-of-pi, isolated-singularity, riemann-removable-singularity-theorem, logarithm-near-one, complex-derivative, complex-derivative-rules, holomorphic-functions-have-power-series, complex-power-series, radius-of-convergence-of-complex-power-series, complex-power-series-is-holomorphic, taylor-coefficients-of-complex-power-series, compact-subsets-of-complex-plane, complex-series, absolute-convergence-of-complex-series, holomorphic-derivatives-and-cauchy-estimates, recursion-theorem]
proof: full
sources:
  - ref: stein-modular-forms
    loc: "1.2절, (1.2.3) 의 앞뒤 문단, p.3–4; 식 (1.2.4), Proposition 1.7 과 그 뒤의 문장, p.4"
    checked: original
    note: "진술과 용어의 근거이다. 출처는 F(q(z)) = f(z) 인 함수 F 가 있다고 적고, F 를 0 의 근방에서 q 의 거듭제곱의 급수로 쓸 수 있을 때 그 식을 'q-expansion of f about ∞' 라 부른다. 음의 지수도 허락하는 말이고, 음의 지수가 없을 때를 'holomorphic at ∞' 라 한다. 이 항목은 음의 지수가 없는 것만 q-전개라 한다. 출처의 Proposition 1.7 은 이 급수가 모든 z 에서 수렴한다는 것이고, 열린 원판에서 정칙인 함수의 테일러 급수로 보인다. (3)의 (ii)에서 (iii)으로 가는 길이 이것이다. 출처는 F 가 정칙이라는 것을 따로 보이지 않는다. 상수항을 f(∞) 로 쓰는 것도 출처의 것이고, 출처는 z 가 i∞ 로 갈 때 e^{2πiz} 가 0 으로 간다는 것을 까닭으로 든다. (6)의 (iii)이 그 말이다."
  - ref: cohen-introduction-modular-forms
    loc: "1.1절 Fourier Series, p.3–4; 3.1절, Definition 3.1 과 Remarks 3.2 의 3, p.10"
    checked: original
    note: "출처는 허수부가 커질 때 유계라는 조건에서 음의 번호의 계수가 0 이라는 것을 계수의 적분 공식으로 보인다. 이 항목은 적분 대신 리만 제거가능 특이점 정리를 쓴다. 1.1절은 주기가 1 인 정칙함수를 정수 n 전체에 걸친 c(n)e^{2πinz} 의 합으로 쓰고, 예로 y > 0 에서 1/(e^{2πiz} − 1) = −Σ_{n≥0} e^{2πinz} 을 든다. 예시 '계수가 모두 $1$인 급수'의 함수는 이것의 부호를 바꾼 것이다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/QExpansion.lean:90 (eq_cuspFunction), 94 (differentiableAt_cuspFunction), 188 (hasSum_qExpansion), 262 (tendsto_atImInfty_of_hasSum_qExpansion), 279 (isBoundedAtImInfty_of_hasSum_qExpansion), 347 (exp_decay_sub_atImInfty), 766 (qExpansion_coeff_unique)"
    checked: original
    note: "(3)의 (i)에서 (iii)은 188, (iii)에서 (i)은 279, (4)는 766, (6)의 (ii)와 (iii)은 347 과 262 의 줄에 있다. 출처는 주기가 양의 실수 h 인 함수를 다루고, 이 항목은 h = 1 인 경우이다. (6)의 (ii)는 출처에서 큰 O 로 적혀 있고, 이 항목은 모든 c > 0 에서 상수 C 가 있다는 꼴로 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane]], 복소수와 $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이고, $\mathbb{C}$의 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space]]의 것이다. 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]], 고립 특이점과 제거가능 특이점은 [[isolated-singularity|고립 특이점]]의 것이고, 복소 멱급수는 [[complex-power-series]], 급수의 합과 절대수렴은 [[complex-series]]와 [[absolute-convergence-of-complex-series]]의 것이다.

**$\infty$에서 유계.** 함수 $f : \mathfrak{H} \to \mathbb{C}$가 **$\infty$에서 유계**(bounded at infinity)라는 것은 정확히, 실수 $Y$와 $M$이 있어 $\operatorname{Im} z \ge Y$인 모든 $z \in \mathfrak{H}$에서 $|f(z)| \le M$일 때이다. "$\infty$에서"는 이 말의 일부이고, $\infty$라는 점을 두지 않는다.

다음이 성립한다. 아래에서 $q$는 복소수이다.

1. ($q$의 범위) $z \in \mathfrak{H}$이면 $|\exp(2\pi i z)| = \exp(-2\pi \operatorname{Im} z)$이고 $0 < |\exp(2\pi i z)| < 1$이다. 거꾸로 $0 < |q| < 1$이면 $\exp(2\pi i z) = q$인 복소수 $z$가 있고, 그런 $z$는 모두 $\mathfrak{H}$의 점이며 서로 정수만큼 다르다.
2. ($q$의 함수) $f : \mathfrak{H} \to \mathbb{C}$가 모든 $z \in \mathfrak{H}$에서 $f(z + 1) = f(z)$이면, 모든 $z \in \mathfrak{H}$에서
   $$
   g(\exp(2\pi i z)) = f(z)
   $$
   인 함수 $g : B(0, 1) - \{0\} \to \mathbb{C}$가 정확히 하나 있다. $f$가 정칙함수이면 $g$도 정칙함수이고, 따라서 $0$은 $g$의 고립 특이점이다.
3. (멱급수로 쓰기) $f : \mathfrak{H} \to \mathbb{C}$가 정칙함수이고 모든 $z \in \mathfrak{H}$에서 $f(z + 1) = f(z)$이며 $g$가 (2)의 함수이면, 다음 셋은 서로 같은 말이다.
   - (i) $f$는 $\infty$에서 유계이다.
   - (ii) $0$은 $g$의 제거가능 특이점이다.
   - (iii) $0$부터 번호가 붙은 복소수열 $(a_n)_{n \ge 0}$이 있어 모든 $z \in \mathfrak{H}$에서
     $$
     f(z) = \sum_{n=0}^{\infty} a_n \exp(2\pi i z)^n
     $$
     이다.
4. (계수는 하나뿐이다) (3)의 (iii)의 등식을 만족하는 $(a_n)_{n \ge 0}$은 많아야 하나이고, 그 급수는 모든 $z \in \mathfrak{H}$에서 절대수렴한다.

**$q$-전개.** 정칙함수 $f : \mathfrak{H} \to \mathbb{C}$가 모든 $z \in \mathfrak{H}$에서 $f(z + 1) = f(z)$이고 $\infty$에서 유계일 때 $f$가 **$q$-전개를 갖는다**고 한다. 이때 (3)과 (4)가 주는 급수를 $f$의 **$q$-전개**($q$-expansion), $a_n$을 그 **계수**라 하고, $q = \exp(2\pi i z)$로 두어
$$
f(z) = \sum_{n=0}^{\infty} a_n q^n
$$
으로 쓴다. 상수항 $a_0$을 $f(\infty)$로도 쓴다.

5. (멱급수에서 만들기) $0$부터 번호가 붙은 복소수열 $(a_n)_{n \ge 0}$이 $0 < |q| < 1$인 모든 $q$에서 $\sum_{n=0}^{\infty} a_n q^n$이 수렴한다는 조건을 만족하면, $z$에서의 값이 $\sum_{n=0}^{\infty} a_n \exp(2\pi i z)^n$인 함수 $\mathfrak{H} \to \mathbb{C}$는 $q$-전개를 갖고 그 계수는 $(a_n)_{n \ge 0}$이다.
6. (어림) $f$가 $q$-전개를 갖고 $c$가 양의 실수라 하자.
   - (i) 실수 $M$이 있어 $\operatorname{Im} z \ge c$인 모든 $z$에서 $|f(z)| \le M$이다.
   - (ii) 실수 $C$가 있어 $\operatorname{Im} z \ge c$인 모든 $z$에서
     $$
     \begin{aligned}
     &|f(z) - f(\infty)| \\
     &\quad \le C \exp(-2\pi \operatorname{Im} z)
     \end{aligned}
     $$
     이다.
   - (iii) 모든 양의 실수 $\varepsilon$에 대하여 실수 $Y$가 있어 $\operatorname{Im} z \ge Y$인 모든 $z \in \mathfrak{H}$에서 $|f(z) - f(\infty)| < \varepsilon$이다.
:::

:::english
The upper half-plane $\mathfrak{H}$, complex numbers with $\operatorname{Re}$, $\operatorname{Im}$ and $i$, the modulus and powers are those of the entries bearing these names, and the open balls $B(a, r)$ and closed balls $C(a, r)$ of $\mathbb{C}$ are those of the entry on the metric of the complex plane. The complex exponential function $\exp$ and the number $\pi$ are those of their entries. Holomorphic functions are those of the entry on complex differentiation, isolated and removable singularities are those of the entry on isolated singularities, complex power series are those of the entry on complex power series, and the sum and the absolute convergence of a series are those of the entries on complex series and on absolute convergence of complex series.

**Bounded at infinity.** A function $f : \mathfrak{H} \to \mathbb{C}$ is **bounded at infinity** exactly when there are real numbers $Y$ and $M$ such that $|f(z)| \le M$ for every $z \in \mathfrak{H}$ with $\operatorname{Im} z \ge Y$. The words "at infinity" are part of the name; no point $\infty$ is introduced.

The following hold. Below, $q$ is a complex number.

1. (Range of $q$) If $z \in \mathfrak{H}$, then $|\exp(2\pi i z)| = \exp(-2\pi \operatorname{Im} z)$ and $0 < |\exp(2\pi i z)| < 1$. Conversely, if $0 < |q| < 1$, there is a complex number $z$ with $\exp(2\pi i z) = q$, and all such $z$ lie in $\mathfrak{H}$ and differ from one another by integers.
2. (Function of $q$) If $f : \mathfrak{H} \to \mathbb{C}$ satisfies $f(z + 1) = f(z)$ for every $z \in \mathfrak{H}$, there is exactly one function $g : B(0, 1) - \{0\} \to \mathbb{C}$ such that
   $$
   g(\exp(2\pi i z)) = f(z)
   $$
   for every $z \in \mathfrak{H}$. If $f$ is holomorphic, then so is $g$, and hence $0$ is an isolated singularity of $g$.
3. (Writing as a power series) If $f : \mathfrak{H} \to \mathbb{C}$ is holomorphic, $f(z + 1) = f(z)$ for every $z \in \mathfrak{H}$, and $g$ is the function of (2), then the following three are equivalent.
   - (i) $f$ is bounded at infinity.
   - (ii) $0$ is a removable singularity of $g$.
   - (iii) There is a sequence $(a_n)_{n \ge 0}$ of complex numbers, indexed from $0$, such that for every $z \in \mathfrak{H}$
     $$
     f(z) = \sum_{n=0}^{\infty} a_n \exp(2\pi i z)^n.
     $$
4. (Uniqueness of coefficients) At most one $(a_n)_{n \ge 0}$ satisfies the equality of (iii) in (3), and that series converges absolutely for every $z \in \mathfrak{H}$.

**$q$-expansion.** When a holomorphic function $f : \mathfrak{H} \to \mathbb{C}$ satisfies $f(z + 1) = f(z)$ for every $z \in \mathfrak{H}$ and is bounded at infinity, we say that $f$ **has a $q$-expansion**. The series given by (3) and (4) is then called the **$q$-expansion** of $f$, the $a_n$ are its **coefficients**, and with $q = \exp(2\pi i z)$ we write
$$
f(z) = \sum_{n=0}^{\infty} a_n q^n.
$$
The constant term $a_0$ is also written $f(\infty)$.

5. (Starting from a power series) If a sequence $(a_n)_{n \ge 0}$ of complex numbers, indexed from $0$, is such that $\sum_{n=0}^{\infty} a_n q^n$ converges for every $q$ with $0 < |q| < 1$, then the function $\mathfrak{H} \to \mathbb{C}$ whose value at $z$ is $\sum_{n=0}^{\infty} a_n \exp(2\pi i z)^n$ has a $q$-expansion, with coefficients $(a_n)_{n \ge 0}$.
6. (Estimates) Let $f$ have a $q$-expansion and let $c$ be a positive real number.
   - (i) There is a real number $M$ such that $|f(z)| \le M$ for every $z$ with $\operatorname{Im} z \ge c$.
   - (ii) There is a real number $C$ such that for every $z$ with $\operatorname{Im} z \ge c$
     $$
     \begin{aligned}
     &|f(z) - f(\infty)| \\
     &\quad \le C \exp(-2\pi \operatorname{Im} z).
     \end{aligned}
     $$
   - (iii) For every positive real number $\varepsilon$ there is a real number $Y$ such that $|f(z) - f(\infty)| < \varepsilon$ for every $z \in \mathfrak{H}$ with $\operatorname{Im} z \ge Y$.
:::

## 직관

$z$를 옆으로 $1$만큼 옮겨도 값이 같은 함수는 너비가 $1$인 세로 띠에서의 값으로 모두 정해집니다. $q = \exp(2\pi i z)$는 이 띠의 양쪽 변을 붙여 상반평면을 구멍 뚫린 원판 $0 < |q| < 1$로 감습니다. $z$가 위로 올라갈수록 $q$는 원판의 중심 $0$에 다가가고, 실수축에 다가가면 $|q|$는 $1$에 다가갑니다.

그래서 $f$를 $q$의 함수 $g$로 읽으면, "허수부가 큰 곳에서 $f$가 어떤가"라는 물음은 "$0$의 둘레에서 $g$가 어떤가"라는 물음이 됩니다. $f$가 $\infty$에서 유계라는 조건은 $g$가 $0$의 둘레에서 유계라는 것이고, 그러면 구멍은 메워집니다. 메운 함수는 원판 전체에서 정칙이므로 멱급수 하나로 쓰입니다.

(6)의 (ii)는 멱급수에서 상수항을 뺀 나머지가 $q$로 나누어떨어진다는 뜻입니다. $|q| = \exp(-2\pi \operatorname{Im} z)$는 허수부가 $1$ 늘 때마다 $\exp(-2\pi)$배, 곧 약 $0.0019$배가 됩니다. $f(z)$는 위로 올라가면 아주 빨리 상수항에 붙습니다. 다만 실수축 가까이에서는 $f$의 크기에 대해 아무 말도 하지 않습니다.

## 증명

:::idea
$q$에서 $z$로 되돌아가는 길은 정수만큼 어긋나지만, 주기 때문에 $f$의 값은 어긋나지 않는다. $q_0$의 둘레에서는 1 근처의 로그로 되돌아가는 정칙함수를 하나 만들 수 있고, 이것으로 $g$가 정칙임을 안다. 나머지는 구멍을 메우고 멱급수로 펴는 일이다.
:::

:::hint
$\exp(2\pi i z) = \exp(2\pi i z')$이면 $z$와 $z'$은 얼마나 다른가?
:::

:::hint
$q$가 $q_0 = \exp(2\pi i z_0)$에 가까우면 $q/q_0$은 $1$에 가깝다. 1 근처의 로그를 써서 $\exp(2\pi i w) = q$인 $w$를 $q$의 정칙함수로 적어 보라.
:::

:::hint
(6)의 (ii)에서는 메운 함수에서 $0$에서의 값을 빼고 $q$를 떼어 내라.
:::

:::proof
**1의 증명.** $\operatorname{Re}(2\pi i z) = -2\pi \operatorname{Im} z$이므로 모든 복소수 $z$에서
$$
|\exp(2\pi i z)| = \exp(-2\pi \operatorname{Im} z)
$$
이다([[addition-law-of-complex-exponential]]의 (6)). $\pi > 0$이고 실수의 지수함수는 순증가이며 $\exp(0) = 1$이므로([[exponential-function]]의 (1), (2)), 이 값이 $1$보다 작은 것은 정확히 $\operatorname{Im} z > 0$일 때이다. 지수함수의 값은 양수이므로 첫 문장이 성립한다. $0 < |q| < 1$이라 하자. [[complex-exponential-is-onto]]의 (1)에 의해 $\exp(w) = q$인 복소수 $w$가 있고, $z = w/(2\pi i)$이면 $\exp(2\pi i z) = q$이다. 이런 $z$에서는 $|\exp(2\pi i z)| < 1$이므로 $z \in \mathfrak{H}$이다. $\exp(2\pi i z) = \exp(2\pi i z')$이면 같은 항목의 (3)에 의해 $2\pi i(z - z') = 2\pi i k$인 정수 $k$가 있고 $z - z' = k$이다.

**2의 증명.** $n$에 대한 귀납으로 $0$ 이상인 모든 정수 $n$과 모든 $z \in \mathfrak{H}$에서 $f(z + n) = f(z)$이다. $z$를 $z - n$으로 바꾸면 $f(z) = f(z - n)$이므로, 모든 정수 $k$에서 $f(z + k) = f(z)$이다. $0 < |q| < 1$이라 하자. (1)에 의해 $\exp(2\pi i z) = q$인 $z \in \mathfrak{H}$가 있고, 그런 $z$는 서로 정수만큼 다르므로 $f(z)$는 그 모든 $z$에서 같은 수이다. 이 수를 $g(q)$로 정한다([[recursion-theorem]]의 (1)). 그러면 모든 $z \in \mathfrak{H}$에서 $g(\exp(2\pi i z)) = f(z)$이다. (1)에 의해 $B(0, 1) - \{0\}$의 모든 원소는 $\exp(2\pi i z)$($z \in \mathfrak{H}$) 꼴이므로 이런 $g$는 하나뿐이다.

$f$가 정칙함수라 하자. $B(0, 1) - \{0\}$은 열린집합이다([[isolated-singularity|고립 특이점]]의 (1)). $0 < |q_0| < 1$이고 $z_0 \in \mathfrak{H}$가 $\exp(2\pi i z_0) = q_0$이라 하자.
$$
U = B(0, 1) \cap B(q_0, |q_0|)
$$
은 $q_0$을 원소로 갖는 열린집합이고 $0 \notin U$이다. $q \in U$이면 $|q/q_0 - 1| = |q - q_0|/|q_0| < 1$이므로, [[logarithm-near-one|1 근처의 복소 로그]]의 $\operatorname{lg} : B(1, 1) \to \mathbb{C}$로
$$
w(q) = z_0 + \frac{\operatorname{lg}(q/q_0)}{2\pi i}
$$
를 정할 수 있다. 같은 항목의 (2)와 [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (5)에 의해 $w : U \to \mathbb{C}$는 정칙함수이다. 같은 항목의 (3)과 지수함수의 덧셈 법칙에 의해
$$
\begin{aligned}
\exp(2\pi i\,w(q)) &= \exp(2\pi i z_0) \cdot \frac{q}{q_0} \\
&= q
\end{aligned}
$$
이고, $0 < |q| < 1$이므로 (1)에 의해 $w(q) \in \mathfrak{H}$이다. 따라서 $U$의 모든 $q$에서 $g(q) = f(w(q))$이고, 연쇄법칙(복소 미분의 법칙의 (5))에 의해 $g|_U$는 정칙함수이다. [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $g$는 $q_0$에서 미분가능하다. $q_0$은 임의이므로 $g$는 정칙함수이다.

**보조정리.** $0$부터 번호가 붙은 복소수열 $(a_n)_{n \ge 0}$이 $0 < |q| < 1$인 모든 $q$에서 $\sum_{n=0}^{\infty} a_n q^n$이 수렴한다는 조건을 만족하면, 이 급수는 $B(0, 1)$의 모든 $q$에서 절대수렴하고 그 합을 $h(q)$로 정한 함수 $h : B(0, 1) \to \mathbb{C}$는 정칙함수이다.

증명. 중심이 $0$이고 계수가 $(a_n)_{n \ge 0}$인 복소 멱급수는 $q = 0$에서도 수렴하므로([[complex-power-series]]의 (2)) $B(0, 1)$의 모든 점에서 수렴한다. $|q| < 1$이면 $|q| < s < 1$인 실수 $s$에서도 수렴하므로 [[radius-of-convergence-of-complex-power-series|복소 멱급수의 수렴 반지름]]의 (5)의 (i)에 의해 $q$에서 절대수렴한다. [[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (5)의 (i)에 의해 이 복소 멱급수가 나타내는 함수의 정의역은 $B(0, 1)$을 포함하고, 그 함수는 [[complex-power-series-is-holomorphic|복소 멱급수의 항별 미분]]의 (2)에 의해 정칙이다. $h$는 그것의 제한이다.

**4의 증명.** $(a_n)_{n \ge 0}$과 $(b_n)_{n \ge 0}$이 모두 (3)의 (iii)의 등식을 만족한다고 하자. (1)에 의해 두 급수는 $0 < |q| < 1$인 모든 $q$에서 수렴하고 합이 같다. 보조정리의 함수를 각각 $h_1$, $h_2$라 하면 둘은 연속이고([[complex-derivative|복소 미분]]의 (3)) $B(0, 1) - \{0\}$에서 같으므로, 고립 특이점의 (3)의 (i)에 의해 $h_1 = h_2$이다. 복소 멱급수의 계수와 도함수의 (5)의 (ii)에 의해 모든 $n$에서 $a_n = b_n$이다. 절대수렴은 보조정리에서 나온다.

**5의 증명.** 보조정리의 $h$를 잡고 $E(z) = \exp(2\pi i z)$로 두면, 진술의 함수는 $z \in \mathfrak{H}$에서의 값이 $f(z) = h(E(z))$인 함수이다. $E$는 정칙함수이고([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)) (1)에 의해 $E(z) \in B(0, 1)$이므로 연쇄법칙에 의해 $f$는 정칙함수이다. (1)과 [[complex-exponential-is-onto]]의 (3)에 의해 $E(z + 1) = E(z)$이므로 $f(z + 1) = f(z)$이다. $c$가 양의 실수라 하고 $r = \exp(-2\pi c)$로 두면 $0 < r < 1$이다. $C(0, r)$는 $B(0, 1)$에 포함되는 콤팩트 부분집합이므로, 실수 $M$이 있어 $C(0, r)$의 모든 $q$에서 $|h(q)| \le M$이다([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)와 (4)의 (ii)). $\operatorname{Im} z \ge c$이면 $|E(z)| \le r$이므로
$$
|f(z)| = |h(E(z))| \le M
$$
이다. $c = 1$로 두면 $f$는 $\infty$에서 유계이다. 따라서 $f$는 $q$-전개를 갖고, (4)에 의해 그 계수는 $(a_n)_{n \ge 0}$이다.

**3의 증명.** (i)이면 (ii)이다. $\operatorname{Im} z \ge Y$이면 $|f(z)| \le M$이라 하자. $r = \min\{\exp(-2\pi Y), 1\}$로 둔다. $0 < |q| < r$이면 (1)에 의해 $q = \exp(2\pi i z)$인 $z \in \mathfrak{H}$가 있고, $\exp(-2\pi \operatorname{Im} z) < \exp(-2\pi Y)$이므로 $\operatorname{Im} z > Y$이고 $|g(q)| = |f(z)| \le M$이다. [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (1)에 의해 $0$은 제거가능 특이점이다.

(ii)이면 (iii)이다. $g$를 $0$에서 채운 정칙함수를 $h : B(0, 1) \to \mathbb{C}$라 하자. [[holomorphic-functions-have-power-series|정칙함수의 멱급수 전개]]의 (2)에서 $a = 0$, $R = 1$로 두면, $B(0, 1)$의 모든 $q$에서 $h(q) = \sum_{n=0}^{\infty} a_n q^n$인 $(a_n)_{n \ge 0}$이 있다. $z \in \mathfrak{H}$이면 $q = \exp(2\pi i z)$에서 $f(z) = g(q) = h(q)$이다.

(iii)이면 (i)이다. (1)에 의해 $(a_n)_{n \ge 0}$은 (5)의 가정을 만족하고, $f$는 (5)의 함수이다.

**6의 증명.** $f$의 계수를 $(a_n)_{n \ge 0}$이라 하면 $f$는 (5)의 함수이고, (i)은 (5)의 증명에서 보였다. 보조정리의 $h$에서 $h(0) = a_0 = f(\infty)$이다. 리만 제거가능 특이점 정리의 (2)에 의해, $B(0, 1)$의 모든 $q$에서
$$
h(q) = a_0 + q\,\varphi(q)
$$
인 정칙함수 $\varphi : B(0, 1) \to \mathbb{C}$가 있다. $r = \exp(-2\pi c)$로 두고 (5)의 증명에서처럼 $C(0, r)$에서 $|\varphi(q)| \le C$인 실수 $C$를 잡는다. $\operatorname{Im} z \ge c$이고 $q = \exp(2\pi i z)$이면 $|q| \le r$이므로
$$
\begin{aligned}
|f(z) - f(\infty)| &= |q|\,|\varphi(q)| \\
&\le C \exp(-2\pi \operatorname{Im} z)
\end{aligned}
$$
이다. 이것이 (ii)이다.

(iii) $c = 1$인 (ii)의 $C$를 잡는다. $C \ge 0$이다. [[exponential-function]]의 (4)에 의해 실수 $K$가 있어 $x < K$이면 $\exp(x) < \varepsilon/(C + 1)$이다. $Y \ge 1$이고 $-2\pi Y < K$인 실수 $Y$를 잡으면, $\operatorname{Im} z \ge Y$일 때 $|f(z) - f(\infty)| \le C\varepsilon/(C + 1) < \varepsilon$이다.
:::

## 예시와 반례

:::example[계수가 모두 $1$인 급수]
$|q| < 1$이면 $\sum_{n=0}^{\infty} q^n = 1/(1 - q)$입니다. (5)에 의해
$$
f(z) = \frac{1}{1 - \exp(2\pi i z)}
$$
은 $q$-전개를 갖고 모든 계수가 $1$이며 $f(\infty) = 1$입니다. $f(z) - 1 = q/(1 - q)$이므로 $\operatorname{Im} z \ge 1$에서는 (6)의 (ii)의 $C$로 $1/(1 - \exp(-2\pi))$를 쓸 수 있습니다. 이 수는 $1.0019$보다 작습니다.

이 $f$는 $\mathfrak{H}$ 전체에서는 유계가 아닙니다. $z = it$이고 $t$가 $0$으로 다가가면 $q = \exp(-2\pi t)$는 $1$로 다가가고 분모가 $0$으로 다가갑니다. (6)의 (i)에서 $c$가 양수여야 하는 까닭입니다.
:::

:::example[상수함수]
값이 모두 $c_0$인 함수의 계수는 $a_0 = c_0$이고, $n \ge 1$이면 $a_n = 0$입니다. $c_0 = 0$이면 모든 계수가 $0$입니다. 계수는 하나뿐이므로, 거꾸로 모든 계수가 $0$인 함수는 영함수뿐입니다.
:::

:::counterexample[$\infty$에서 유계가 아닌 주기함수 $\exp(-2\pi i z)$]
이 함수는 정칙이고 $z$를 $z + 1$로 바꾸어도 값이 같습니다. 그러나 절댓값이 $\exp(2\pi \operatorname{Im} z)$여서 위로 올라갈수록 한없이 커집니다. (2)의 함수는 $g(q) = 1/q$이고, $0$은 그 극입니다. 유계라는 가정을 빼면 $0$ 이상의 지수만으로는 쓸 수 없는 함수가 생깁니다.
:::

:::counterexample[주기가 $1$이 아닌 함수 $-1/z$]
$-1/z$는 $\mathfrak{H}$에서 정칙이고, $\operatorname{Im} z \ge 1$이면 $|{-1/z}| \le 1$이므로 $\infty$에서 유계입니다. 그러나 $z = i$에서의 값은 $i$이고 $z = i + 1$에서의 값은 $\dfrac{-1 + i}{2}$여서 $f(z + 1) = f(z)$가 깨집니다. $i$와 $i + 1$에서 $q$는 같은 수이므로 이 함수는 $q$의 함수로 쓸 수 없습니다.
:::

## 확인 질문

:::check[$f(z) = \exp(\pi i z)$는 $q$-전개를 갖는가?]
갖지 않습니다. $f(z + 1) = \exp(\pi i)\exp(\pi i z) = -f(z)$이고 $f$의 값은 $0$이 아니므로 $f(z + 1) \ne f(z)$입니다. $\infty$에서 유계이고 정칙이지만 주기가 맞지 않습니다. $f(z + 2) = f(z)$는 성립하므로, $f(2z)$는 $q$-전개를 갖습니다. 그 전개는 $q$ 한 항입니다.
:::

:::check[$f$가 $q$-전개를 갖고 $\mathfrak{H}$의 모든 점에서 $|f(z)| \le M$이면, 계수의 크기에 대해 무엇을 말할 수 있는가?]
모든 $n$에서 $|a_n| \le M$입니다. (2)의 $g$를 $0$에서 채운 함수 $h$는 $0$이 아닌 곳에서 $|h(q)| \le M$이고, 연속이므로 $0$에서도 그렇습니다. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (4)를 $a = 0$, $R = 1$로 쓰면 $n!\,|a_n| = |h^{(n)}(0)| \le n!\,M$입니다. 앞의 예 $1/(1 - q)$는 유계가 아닌데도 계수가 모두 $1$이므로, 거꾸로 계수가 유계라고 $f$가 유계인 것은 아닙니다.
:::
