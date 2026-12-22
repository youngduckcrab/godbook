---
title: 복소수값 함수의 이상적분
title_en: Improper Integral of a Complex-Valued Function
aliases: [복소수값 이상적분, 이상적분의 구간, 소진 구간열, 이상적분의 꼬리 어림, 복소수값 함수의 끝값, improper integral of a complex function, exhausting sequence of intervals]
kind: definition
field: real-analysis
msc: ["26A42", "40A10"]
level: undergrad
summary: "실변수 복소수값 함수의 이상적분을 실수부와 허수부의 이상적분으로 정한다. 한 끝이나 양 끝이 이상인 세 꼴의 구간을 함께 다루며, 두 끝을 한꺼번에 보내는 ε 판정, 식으로 정한 소진 구간열, 선형성, 절대수렴과 비교, 구간 나누기, 누르는 함수의 꼬리로 하는 오차 어림을 진술한다."
requires: [interval, unbounded-interval-notation, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, continuity-of-complex-operations, integral-of-complex-valued-function, improper-integral, improper-integral-on-open-interval, continuous-map, comparison-test-for-improper-integrals, cauchy-criterion-for-improper-integrals, improper-integral-of-nonnegative-function, properties-of-integral-of-complex-valued-function, archimedean-property, convergence-of-complex-sequences, complex-triangle-inequality, properties-of-improper-integrals, limits-preserve-inequalities, monotonicity-of-the-integral, fundamental-theorem-for-complex-valued-functions, addition-law-of-complex-exponential, limits-of-exponential-logarithm-and-powers, p-integrals]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.1.3소절 Complex-valued functions, 첫 두 문단 (p.142)"
    checked: original
    note: "출처(p.142)는 f = u + iv 로 쓰고 u 와 v 가 리만 적분가능할 때 f 가 리만 적분가능하다고 하며 ∫f 를 ∫u + i∫v 로 정한 뒤, 'We make the same definition for every other type of integral (improper, multivariable, etc.)'라고 적는다. 이 항목의 정의가 그 improper 의 경우이다. 같은 소절은 이어서 f = u + iv 의 도함수를 u′ + iv′ 으로 정한다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, Definition 3.4.1–3.4.3 과 그 뒤 문단들, trench_real_analysis.tex:11056–11139; Example 3.4.7, tex:11265–11282; Theorem 3.4.4, tex:11284–11297; Theorem 3.4.5, tex:11318–11331; Theorem 3.4.6, tex:11365–11385; Theorem 3.4.9 와 그 증명, tex:11706–11729; 연습문제 3.4.2, tex:11977–11979; 연습문제 3.4.4 의 (c), (d), 3.4.5 의 (b), tex:11986–12022"
    checked: original
    note: "출처는 실함수의 이상적분을 [a, b), (a, b], (a, b) 의 세 꼴로 정하고(Definition 3.4.1–3.4.3, a = −∞ 와 b = ∞ 를 허락한다) 값이 나누는 점에 따르지 않는다는 것을 연습문제 3.4.2 로 둔다. 이 항목의 '이상적분의 구간'은 그 세 꼴을 한 이름으로 부르는 것이다. 출처는 이상적분에 관한 정리를 [a, b) 에 대해 진술하고 다른 두 꼴은 독자에게 맡긴다(tex:11134–11139). 반례 '대칭 구간 위의 적분은 모두 0 인데 이상적분은 발산하는 예: 값이 it 인 함수'는 Example 3.4.7 의 함수 x 에 i 를 곱한 것이다. 이 항목은 (3)의 판정을 먼저 증명해 세 꼴을 함께 다룬다. Theorem 3.4.9(절대수렴하면 수렴한다)의 복소수값 꼴이 (6)의 (i)에 들어 있고, 증명은 실수부와 허수부에 비교 판정법을 쓴다. (5)의 선형성은 Theorem 3.4.4 의 복소수값 꼴이고, (6)의 (ii)의 유계 판정은 0 이상인 함수에 대한 Theorem 3.4.5 와, (6)의 (i)의 비교는 Theorem 3.4.6 과 같은 종류의 판정이다. 예시 '실수부가 음수인 상수를 곱한 지수함수의 적분'은 연습문제 3.4.4 의 (c)(exp(−px) 의 적분)와 같은 종류이고, 그 예에서 c₀ = −1 + i 로 둔 값의 허수부가 3.4.5 의 (b)(exp(−x) sin x 의 적분)이다. 확인 질문 '0 보다 크고 1 이하인 실수 t 에서 값이 (1 + i)/√t 인 함수의 이상적분은 수렴하는가?'의 실수부와 허수부는 연습문제 3.4.4 의 (d)(x^{−p} 의 (0, 1] 위의 적분)에서 p = 1/2 인 경우이다."
  - ref: lebl-basic-analysis
    loc: "5.5절 Improper integrals, Proposition 5.5.2 (p.214), Proposition 5.5.10, Example 5.5.11 (p.219); 5.5.2소절 Exercises, Exercise 5.5.5 (p.224), Exercise 5.5.11 (p.225)"
    checked: original
    note: "출처 Proposition 5.5.10 의 끝 문장은 ℝ 위의 이상적분이 수렴하면 [−a, a] 위의 적분이 그 값으로 간다는 것이고, 이 항목의 (4)의 (ii)가 다른 소진 구간열과 복소수값 함수에서도 같은 결론을 말한다. Exercise 5.5.11 은 [0, n] 위의 적분의 수열은 수렴하지만 이상적분은 없는 함수를 찾게 한다. 소진 구간열 하나에서의 수렴이 이상적분의 수렴을 뜻하지 않는다는 반례의 결론과 같은 발상이다. Example 5.5.11 은 x/|x| 의 [−a, a] 위의 적분이 모두 0 이지만 ℝ 위의 이상적분은 수렴하지 않는다는 예로, 반례 '대칭 구간 위의 적분은 모두 0 인데 이상적분은 발산하는 예: 값이 it 인 함수'와 같은 발상이다. 확인 질문 '0 보다 크고 1 이하인 실수 t 에서 값이 (1 + i)/√t 인 함수의 이상적분은 수렴하는가?'에 쓰는 적분은 Proposition 5.5.2 에서 p = 1/2 인 경우이고, Exercise 5.5.5(1/√|x| 의 [−1, 1] 위의 적분)의 반쪽이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
구간과 유계인 구간의 기호는 [[interval]], 유계가 아닌 구간의 기호는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 함수 $f, g : S \to \mathbb{C}$에 대한 $\operatorname{Re} f$, $\operatorname{Im} f$, $|f| : S \to \mathbb{R}$와 $f + g$, $wf$, $\overline{f} : S \to \mathbb{C}$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 머리말의 것이다. 복소수값 함수가 $[c, d]$에서 적분가능하다는 것과 적분 $\int_c^d f$는 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이고, 실함수의 국소 적분가능, 이상적분, 구간의 끝에서 수렴한다는 것은 [[improper-integral|이상적분]], 양 끝이 이상인 적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다. $\mathbb{R}$의 부분집합과 $\mathbb{C}$에는 보통의 거리를 주고, 함수의 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다.

**이상적분의 구간.** 다음 세 꼴 가운데 하나인 구간 $J$를 **이상적분의 구간**이라 한다: $a$가 실수이고 $b$가 실수이거나 $\infty$인 $[a, b)$; $b$가 실수이고 $a$가 실수이거나 $-\infty$인 $(a, b]$; $a$가 실수이거나 $-\infty$이고 $b$가 실수이거나 $\infty$인 $(a, b)$. $a$와 $b$가 모두 실수이면 $a < b$이고, $a = -\infty$, $b = \infty$인 $(a, b)$는 $\mathbb{R}$이다. $a$를 $J$의 왼쪽 끝, $b$를 $J$의 오른쪽 끝이라 한다. $\infty$와 $-\infty$는 기호의 일부이고 $J$의 원소가 아니다.

**국소 적분가능.** $I$가 구간이고 $f : I \to \mathbb{C}$라 하자. $f$가 $I$에서 **국소 적분가능하다**는 것은 정확히, $c < d$인 $I$의 모든 원소 $c$, $d$에서 $f$가 $[c, d]$에서 적분가능할 때이다.

**이상적분.** $J$가 이상적분의 구간이고 $f : J \to \mathbb{C}$가 $J$에서 국소 적분가능하다고 하자. 아래 (1)의 (i)에 의해 $\operatorname{Re} f$와 $\operatorname{Im} f$는 실함수로서 국소 적분가능하다. $f$의 **이상적분이 수렴한다**는 것은 정확히 $\operatorname{Re} f$의 이상적분과 $\operatorname{Im} f$의 이상적분이 모두 수렴할 때이다. 이때 복소수
$$
\int_J f = \int_a^b \operatorname{Re} f + \Bigl(\int_a^b \operatorname{Im} f\Bigr)\, i
$$
를 $f$의 이상적분의 값이라 한다. 수렴하지 않으면 **발산한다**고 한다. $f$의 이상적분이 **절대수렴한다**는 것은 정확히 실함수 $|f|$의 이상적분이 수렴할 때이다($|f|$는 (1)의 (i)에 의해 국소 적분가능하다). 국소 적분가능하지 않은 함수에는 이 말들을 쓰지 않는다.

**기호.** 실함수 $g : J \to \mathbb{R}$의 이상적분이 수렴할 때 그 값도 $\int_J g$로 쓴다. $\int_J f$는 $\int_a^b f$로도 쓰며, $a$, $b$ 자리에 $-\infty$, $\infty$가 들어갈 수 있다. 적분 변수를 써서 $\int_J f(t)\,dt$, $\int_a^b f(t)\,dt$로도 쓴다. $J = \mathbb{R}$이면 $\int_{-\infty}^{\infty} f$로 쓴다. $J \subseteq D \subseteq \mathbb{R}$이고 $h : D \to \mathbb{C}$이면 $\int_J h$는 $h$의 제한 $h|_J$의 이상적분을 뜻한다. $\int_a^b h$를 이 뜻으로 쓰는 것은 $a$, $b$ 가운데 실수이면서 $J$에 들지 않는 것이 $D$에도 들지 않을 때만이다.

**끝값.** $\varphi : J \to \mathbb{C}$이고 $L$이 복소수라 하자. $b \notin J$일 때 $\varphi$가 $J$의 **오른쪽 끝에서 $L$로 수렴한다**는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 $J$의 원소 $r$가 있어 $r \le x$인 $J$의 모든 원소 $x$에서 $|\varphi(x) - L| < \varepsilon$일 때이다. $a \notin J$일 때 **왼쪽 끝에서 $L$로 수렴한다**는 것은 "$r \le x$"를 "$x \le r$"로 바꾼 것이다. $\varphi$의 **오른쪽 끝값이 $L$이다**라는 것은 $b \in J$이면 $\varphi(b) = L$이라는 뜻이고, $b \notin J$이면 $\varphi$가 $J$의 오른쪽 끝에서 $L$로 수렴한다는 뜻이다. **왼쪽 끝값**도 $a$로 같게 정한다. 끝값은 있으면 하나뿐이다((9)의 (i)).

**소진 구간열.** $J$의 원소로 된 두 수열 $(c_n)$, $(d_n)$이 모든 자연수 $n$에서 $c_n < d_n$이고, $r < s$인 $J$의 모든 원소 $r$, $s$에 대하여 자연수 $N$이 있어 $n \ge N$인 모든 자연수 $n$에서 $c_n \le r$이고 $s \le d_n$이면, 닫힌구간의 열 $([c_n, d_n])$을 $J$의 **소진 구간열**이라 한다.

다음이 성립한다. 아래에서 $J$는 끝이 $a$, $b$인 이상적분의 구간이고, $f, h : J \to \mathbb{C}$와 $g : J \to \mathbb{R}$는 국소 적분가능하며, $w$는 복소수이다.

1. (국소 적분가능) $I$가 구간이고 $k : I \to \mathbb{C}$라 하자.
   - (i) $k$가 $I$에서 국소 적분가능한 것은 정확히 $\operatorname{Re} k$와 $\operatorname{Im} k$가 실함수로서 국소 적분가능할 때이다. 이때 $|k|$도 국소 적분가능하다.
   - (ii) $k$가 연속이면 국소 적분가능하다. $k$가 국소 적분가능하고 $I'$이 $I$에 포함되는 구간이면 $k|_{I'}$도 국소 적분가능하다.
   - (iii) $c < d$인 $I$의 모든 원소 $c$, $d$에서 $k|_{[c, d]}$가 연속이면 $k$는 연속이다.
2. (실함수와의 일치) $\iota \circ g$는 $J$에서 국소 적분가능하고, 그 이상적분이 수렴하는 것은 정확히 $g$의 이상적분이 수렴할 때이며, 이때 $\int_J \iota \circ g = \iota\bigl(\int_J g\bigr)$이다.
3. (두 끝을 함께 보내는 판정) 복소수 $L$에 대하여, $f$의 이상적분이 수렴하고 $\int_J f = L$인 것은 정확히 다음이 성립할 때이다: 모든 양의 실수 $\varepsilon$에 대하여 $r < s$인 $J$의 원소 $r$, $s$가 있어, $c \le r$이고 $s \le d$인 $J$의 모든 원소 $c$, $d$에서
   $$
   \Bigl|\int_c^d f - L\Bigr| < \varepsilon
   $$
   이다.
4. (소진)
   - (i) 다음 $c_n$, $d_n$은 $J$의 소진 구간열을 정하고, 모든 자연수 $n$에서 $c_{n+1} \le c_n$이고 $d_n \le d_{n+1}$이다. $a \in J$이면 $c_n = a$, $b \in J$이면 $d_n = b$로 두고, $J$에 들지 않는 끝에서는 다음으로 정한다. $a$, $b$가 모두 실수이면 $c_n = a + \frac{b - a}{3n}$, $d_n = b - \frac{b - a}{3n}$; $a$만 실수이면 $c_n = a + \frac{1}{n}$, $d_n = a + 2n$; $b$만 실수이면 $c_n = b - 2n$, $d_n = b - \frac{1}{n}$; 둘 다 실수가 아니면 $c_n = -n$, $d_n = n$. 이것을 $J$의 **표준 소진 구간열**이라 한다.
   - (ii) $f$의 이상적분이 수렴하고 $([c_n, d_n])$이 $J$의 소진 구간열이면, $n$번째 항이 $\int_{c_n}^{d_n} f$인 복소수열은 $\int_J f$로 수렴한다.
5. (선형성과 켤레) $f$와 $h$의 이상적분이 수렴하면 $f + h$, $f - h$, $wf$, $\overline{f}$의 이상적분도 수렴하고
   $$
   \begin{gathered}
   \int_J (f \pm h) = \int_J f \pm \int_J h, \\
   \int_J wf = w \int_J f, \quad \int_J \overline{f} = \overline{\int_J f}
   \end{gathered}
   $$
   이다. $f$와 $h$의 이상적분이 절대수렴하면 $f + h$, $f - h$, $wf$, $\overline{f}$의 이상적분도 절대수렴한다.
6. (절대수렴)
   - (i) (비교) $J$의 모든 원소 $x$에서 $|f(x)| \le g(x)$이고 $\int_J g$가 수렴하면, $f$의 이상적분은 절대수렴하고 수렴하며
     $$
     \Bigl|\int_J f\Bigr| \le \int_J |f| \le \int_J g
     $$
     이다. 특히 $f$의 이상적분이 절대수렴하면 수렴하고 $\bigl|\int_J f\bigr| \le \int_J |f|$이다.
   - (ii) (유계인 적분) 실수 $B$가 있어 $c < d$인 $J$의 모든 원소 $c$, $d$에서 $\int_c^d |f| \le B$이면, $f$의 이상적분은 절대수렴하고 $\int_J |f| \le B$이다. 거꾸로 $f$의 이상적분이 절대수렴하면 그런 모든 $c$, $d$에서 $\int_c^d |f| \le \int_J |f|$이다.
7. (구간 나누기) $p$가 $J$의 원소이고 $p \ne a$, $p \ne b$라 하자. $f$의 이상적분이 수렴하는 것은 정확히 $\int_a^p f$와 $\int_p^b f$가 모두 수렴할 때이고, 이때
   $$
   \int_J f = \int_a^p f + \int_p^b f
   $$
   이다. 여기서 $a \in J$이면 $\int_a^p f$는 $[a, p]$ 위의 적분이고 늘 수렴하는 것으로 보며, $a \notin J$이면 $(a, p]$ 위의 이상적분이다. $\int_p^b f$도 $b \in J$이면 $[p, b]$ 위의 적분, $b \notin J$이면 $[p, b)$ 위의 이상적분이다.
8. (꼬리의 어림) $J$의 모든 원소 $x$에서 $|f(x)| \le g(x)$이고 $\int_J g$가 수렴한다고 하자.
   - (i) $c < d$인 $J$의 모든 원소 $c$, $d$에서
     $$
     \begin{aligned}
     &\Bigl|\int_J f - \int_c^d f\Bigr| \\
     &\quad \le \int_J g - \int_c^d g
     \end{aligned}
     $$
     이다. 특히 오른쪽은 $0$ 이상이다.
   - (ii) 모든 양의 실수 $\varepsilon$에 대하여 $r < s$인 $J$의 원소 $r$, $s$가 있어, $c \le r$이고 $s \le d$인 $J$의 모든 원소 $c$, $d$에서 $\int_J g - \int_c^d g < \varepsilon$이다. $([c_n, d_n])$이 $J$의 소진 구간열이면 $n$번째 항이 $\int_J g - \int_{c_n}^{d_n} g$인 실수열은 $0$으로 수렴한다.
9. (끝값) $\varphi : J \to \mathbb{C}$라 하자.
   - (i) $\varphi$의 오른쪽 끝값이 $L$인 것은 정확히 $\operatorname{Re} \varphi$의 오른쪽 끝값이 $\operatorname{Re} L$이고 $\operatorname{Im} \varphi$의 오른쪽 끝값이 $\operatorname{Im} L$일 때이다. 여기서 실함수의 끝값도 같은 말로 정한다. 왼쪽 끝값도 같다. $\varphi$의 오른쪽(왼쪽) 끝값은 하나보다 많지 않다.
   - (ii) $b \notin J$이고, $\eta : J \to \mathbb{R}$가 $J$의 오른쪽 끝에서 $0$으로 수렴하며, $J$의 모든 원소 $x$에서 $|\varphi(x)| \le \eta(x)$이면, $\varphi$의 오른쪽 끝값은 $0$이다. $a \notin J$일 때 왼쪽 끝값도 같다.
:::

:::english
Intervals and the notation for bounded intervals are those of the entry on intervals, and the notation for unbounded intervals is that of its entry. Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, $i$, the operations of the field $\mathbb{C}$, the function $\iota$, the convention of writing real numbers in the place of complex numbers, conjugates, and the modulus are those of their entries. For functions $f, g : S \to \mathbb{C}$, the functions $\operatorname{Re} f$, $\operatorname{Im} f$, $|f| : S \to \mathbb{R}$ and $f + g$, $wf$, $\overline{f} : S \to \mathbb{C}$ are those of the preamble of the entry on continuity of complex operations. Integrability of a complex-valued function on $[c, d]$ and the integral $\int_c^d f$ are those of the entry on the integral of a complex-valued function; local integrability of real functions, improper integrals, and convergence at an end of an interval are those of the entry on improper integrals, and integrals improper at both ends are those of their entry. Subsets of $\mathbb{R}$ and $\mathbb{C}$ carry their usual metrics, and continuity is that of the entry on continuous maps between topological spaces.

**Intervals of improper integration.** An interval $J$ of one of the following three forms is called an **interval of improper integration**: $[a, b)$ with $a$ real and $b$ real or $\infty$; $(a, b]$ with $b$ real and $a$ real or $-\infty$; $(a, b)$ with $a$ real or $-\infty$ and $b$ real or $\infty$. If $a$ and $b$ are both real then $a < b$, and $(a, b)$ with $a = -\infty$, $b = \infty$ is $\mathbb{R}$. We call $a$ the left end and $b$ the right end of $J$. The symbols $\infty$ and $-\infty$ are parts of the notation and not elements of $J$.

**Local integrability.** Let $I$ be an interval and $f : I \to \mathbb{C}$. The function $f$ is **locally integrable** on $I$ exactly when $f$ is integrable on $[c, d]$ for all elements $c < d$ of $I$.

**Improper integral.** Let $J$ be an interval of improper integration and let $f : J \to \mathbb{C}$ be locally integrable on $J$. By (1)(i) below, $\operatorname{Re} f$ and $\operatorname{Im} f$ are locally integrable as real functions. The **improper integral of $f$ converges** exactly when the improper integrals of $\operatorname{Re} f$ and of $\operatorname{Im} f$ both converge. In that case the complex number
$$
\int_J f = \int_a^b \operatorname{Re} f + \Bigl(\int_a^b \operatorname{Im} f\Bigr)\, i
$$
is called the value of the improper integral of $f$. If it does not converge, it **diverges**. The improper integral of $f$ **converges absolutely** exactly when the improper integral of the real function $|f|$ converges ($|f|$ is locally integrable by (1)(i)). These words are not used for functions that are not locally integrable.

**Notation.** When the improper integral of a real function $g : J \to \mathbb{R}$ converges, its value is also written $\int_J g$. We also write $\int_a^b f$ for $\int_J f$, where $-\infty$ and $\infty$ may stand in the places of $a$ and $b$. With a variable of integration we write $\int_J f(t)\,dt$ or $\int_a^b f(t)\,dt$. If $J = \mathbb{R}$ we write $\int_{-\infty}^{\infty} f$. If $J \subseteq D \subseteq \mathbb{R}$ and $h : D \to \mathbb{C}$, then $\int_J h$ means the improper integral of the restriction $h|_J$. The notation $\int_a^b h$ is used in this sense only when those of $a$, $b$ that are real and not in $J$ are not in $D$ either.

**End values.** Let $\varphi : J \to \mathbb{C}$ and let $L$ be a complex number. When $b \notin J$, $\varphi$ **converges to $L$ at the right end** of $J$ exactly when for every positive real number $\varepsilon$ there is an element $r$ of $J$ such that $|\varphi(x) - L| < \varepsilon$ for all elements $x$ of $J$ with $r \le x$. When $a \notin J$, **converging to $L$ at the left end** is obtained by replacing "$r \le x$" by "$x \le r$". That **the right end value of $\varphi$ is $L$** means $\varphi(b) = L$ if $b \in J$, and means that $\varphi$ converges to $L$ at the right end of $J$ if $b \notin J$. The **left end value** is defined in the same way with $a$. An end value is unique if it exists ((9)(i)).

**Exhausting sequences.** Let $(c_n)$, $(d_n)$ be sequences of elements of $J$ with $c_n < d_n$ for every natural number $n$. If for all elements $r < s$ of $J$ there is a natural number $N$ such that $c_n \le r$ and $s \le d_n$ for all natural numbers $n \ge N$, then the sequence of closed intervals $([c_n, d_n])$ is called an **exhausting sequence of intervals** for $J$.

The following hold. Below, $J$ is an interval of improper integration with ends $a$, $b$; $f, h : J \to \mathbb{C}$ and $g : J \to \mathbb{R}$ are locally integrable; and $w$ is a complex number.

1. (Local integrability) Let $I$ be an interval and $k : I \to \mathbb{C}$.
   - (i) $k$ is locally integrable on $I$ exactly when $\operatorname{Re} k$ and $\operatorname{Im} k$ are locally integrable as real functions. In that case $|k|$ is locally integrable too.
   - (ii) If $k$ is continuous, it is locally integrable. If $k$ is locally integrable and $I'$ is an interval contained in $I$, then $k|_{I'}$ is locally integrable.
   - (iii) If $k|_{[c, d]}$ is continuous for all elements $c < d$ of $I$, then $k$ is continuous.
2. (Agreement with real functions) $\iota \circ g$ is locally integrable on $J$, its improper integral converges exactly when that of $g$ converges, and then $\int_J \iota \circ g = \iota\bigl(\int_J g\bigr)$.
3. (Criterion with both ends moving together) For a complex number $L$, the improper integral of $f$ converges with $\int_J f = L$ exactly when the following holds: for every positive real number $\varepsilon$ there are elements $r < s$ of $J$ such that
   $$
   \Bigl|\int_c^d f - L\Bigr| < \varepsilon
   $$
   for all elements $c$, $d$ of $J$ with $c \le r$ and $s \le d$.
4. (Exhaustion)
   - (i) The following $c_n$, $d_n$ give an exhausting sequence of intervals for $J$, and $c_{n+1} \le c_n$ and $d_n \le d_{n+1}$ for every natural number $n$. Put $c_n = a$ if $a \in J$ and $d_n = b$ if $b \in J$, and at the ends not in $J$ put: if $a$, $b$ are both real, $c_n = a + \frac{b - a}{3n}$, $d_n = b - \frac{b - a}{3n}$; if only $a$ is real, $c_n = a + \frac{1}{n}$, $d_n = a + 2n$; if only $b$ is real, $c_n = b - 2n$, $d_n = b - \frac{1}{n}$; if neither is real, $c_n = -n$, $d_n = n$. This is called the **standard exhausting sequence** of $J$.
   - (ii) If the improper integral of $f$ converges and $([c_n, d_n])$ is an exhausting sequence of intervals for $J$, then the complex sequence with $n$th term $\int_{c_n}^{d_n} f$ converges to $\int_J f$.
5. (Linearity and conjugation) If the improper integrals of $f$ and $h$ converge, then so do those of $f + h$, $f - h$, $wf$, $\overline{f}$, and
   $$
   \begin{gathered}
   \int_J (f \pm h) = \int_J f \pm \int_J h, \\
   \int_J wf = w \int_J f, \quad \int_J \overline{f} = \overline{\int_J f}.
   \end{gathered}
   $$
   If the improper integrals of $f$ and $h$ converge absolutely, then so do those of $f + h$, $f - h$, $wf$, $\overline{f}$.
6. (Absolute convergence)
   - (i) (Comparison) If $|f(x)| \le g(x)$ for all elements $x$ of $J$ and $\int_J g$ converges, then the improper integral of $f$ converges absolutely, converges, and
     $$
     \Bigl|\int_J f\Bigr| \le \int_J |f| \le \int_J g.
     $$
     In particular, if the improper integral of $f$ converges absolutely, then it converges and $\bigl|\int_J f\bigr| \le \int_J |f|$.
   - (ii) (Bounded integrals) If there is a real number $B$ with $\int_c^d |f| \le B$ for all elements $c < d$ of $J$, then the improper integral of $f$ converges absolutely and $\int_J |f| \le B$. Conversely, if the improper integral of $f$ converges absolutely, then $\int_c^d |f| \le \int_J |f|$ for all such $c$, $d$.
7. (Splitting the interval) Let $p$ be an element of $J$ with $p \ne a$ and $p \ne b$. The improper integral of $f$ converges exactly when $\int_a^p f$ and $\int_p^b f$ both converge, and then
   $$
   \int_J f = \int_a^p f + \int_p^b f.
   $$
   Here, if $a \in J$, $\int_a^p f$ is the integral over $[a, p]$ and is regarded as always convergent, and if $a \notin J$ it is the improper integral over $(a, p]$. Likewise $\int_p^b f$ is the integral over $[p, b]$ if $b \in J$ and the improper integral over $[p, b)$ if $b \notin J$.
8. (Tail estimate) Suppose $|f(x)| \le g(x)$ for all elements $x$ of $J$ and $\int_J g$ converges.
   - (i) For all elements $c < d$ of $J$,
     $$
     \begin{aligned}
     &\Bigl|\int_J f - \int_c^d f\Bigr| \\
     &\quad \le \int_J g - \int_c^d g.
     \end{aligned}
     $$
     In particular the right side is at least $0$.
   - (ii) For every positive real number $\varepsilon$ there are elements $r < s$ of $J$ such that $\int_J g - \int_c^d g < \varepsilon$ for all elements $c$, $d$ of $J$ with $c \le r$ and $s \le d$. If $([c_n, d_n])$ is an exhausting sequence of intervals for $J$, then the real sequence with $n$th term $\int_J g - \int_{c_n}^{d_n} g$ converges to $0$.
9. (End values) Let $\varphi : J \to \mathbb{C}$.
   - (i) The right end value of $\varphi$ is $L$ exactly when the right end value of $\operatorname{Re} \varphi$ is $\operatorname{Re} L$ and the right end value of $\operatorname{Im} \varphi$ is $\operatorname{Im} L$. Here end values of real functions are defined in the same words. The same holds for left end values. There is at most one right (left) end value of $\varphi$.
   - (ii) If $b \notin J$, $\eta : J \to \mathbb{R}$ converges to $0$ at the right end of $J$, and $|\varphi(x)| \le \eta(x)$ for all elements $x$ of $J$, then the right end value of $\varphi$ is $0$. The same holds for the left end value when $a \notin J$.
:::

## 직관

복소수값 함수의 이상적분은 새로운 극한이 아닙니다. 평면 위를 움직이는 점의 동서 성분과 남북 성분을 따로 적분하고, 두 결과를 다시 한 점으로 모은 것입니다. 그래서 실함수의 이상적분에서 증명한 것을 두 성분에 쓰면 대부분의 성질이 따라옵니다.

이 항목이 따로 챙기는 것은 두 가지입니다. 첫째는 구간의 꼴입니다. 한 끝만 이상인 구간과 양 끝이 이상인 구간을 늘 나누어 증명하면 글이 세 배로 길어집니다. (3)은 "$J$ 안의 닫힌구간 $[c, d]$를 충분히 넓게 잡으면 $\int_c^d f$가 $L$에 가깝다"는 한 문장으로 세 꼴을 함께 다룹니다. 끝 $a$가 $J$에 들면 $r = a$로 잡아 $c = a$만 남게 할 수 있습니다.

둘째는 (8)의 꼬리입니다. 사진의 가운데를 잘라 쓰면서 잘려 나간 가장자리의 넓이를 미리 재어 두는 것과 같습니다. $|f|$를 누르는 $g$의 적분이 수렴하면, $[c, d]$ 밖에서 $f$가 할 수 있는 일은 $g$의 남은 적분을 넘지 못합니다. 이 어림에는 $f$가 $g$를 통해서만 들어오므로, 같은 $g$로 누르는 함수가 여럿이면 모두에 같은 오차가 통합니다. 뒤 항목들은 이것으로 이상적분과 극한, 합, 다른 적분의 순서를 바꿉니다.

## 성질의 증명

:::proof
"이상 (n)", "양 끝 (n)", "비교 (n)", "코시 (n)", "0 이상 (n)"은 [[improper-integral]], [[improper-integral-on-open-interval]], [[comparison-test-for-improper-integrals]], [[cauchy-criterion-for-improper-integrals]], [[improper-integral-of-nonnegative-function]]의 번호이고, "적분 (n)", "적분 성질 (n)", "절댓값 (n)"은 [[integral-of-complex-valued-function]], [[properties-of-integral-of-complex-valued-function]], [[modulus-of-complex-number]]의 번호이다.

**1의 증명.** (i) 복소수값 함수가 $[c, d]$에서 적분가능하다는 것은 실수부와 허수부가 $[c, d]$에서 적분가능하다는 것이므로([[integral-of-complex-valued-function]]의 정의) 첫 문장이 나온다. $|k|$가 $[c, d]$에서 적분가능한 것은 적분 성질 (2)이다. (ii) 첫 문장은 적분 (3)이고, 둘째 문장은 $c < d$가 $I'$의 원소이면 $I$의 원소이기 때문이다.

(iii) $p \in I$와 양의 실수 $\varepsilon$을 잡자. $p$가 $I$의 최솟값이면 $c = p$로 두고, 아니면 $c < p$인 $I$의 원소 $c$를 하나 잡는다. $p$가 $I$의 최댓값이면 $d = p$, 아니면 $p < d$인 $I$의 원소 $d$를 하나 잡는다. 구간은 서로 다른 두 원소를 가지므로 $p$가 최솟값이면서 최댓값일 수는 없고, 따라서 $c < d$이다. $k|_{[c, d]}$가 $p$에서 연속이므로 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (i)에 의해 양의 실수 $\delta_1$이 있어 $|x - p| < \delta_1$인 $[c, d]$의 모든 $x$에서 $|k(x) - k(p)| < \varepsilon$이다. $\delta$를 $\delta_1$과, $c < p$이면 $p - c$, $p < d$이면 $d - p$ 가운데 가장 작은 것으로 둔다. $x \in I$이고 $|x - p| < \delta$이면 $x \in [c, d]$이다. 실제로 $c < p$이면 $p - x < p - c$에서 $c < x$이고, $c = p$이면 $p$가 최솟값이라 $c \le x$이며, 오른쪽도 같다. 따라서 $|k(x) - k(p)| < \varepsilon$이고, 다시 (6)의 (i)에 의해 $k$는 $p$에서 연속이다.

**2의 증명.** $\operatorname{Re}(\iota \circ g) = g$이고 $\operatorname{Im}(\iota \circ g)$는 값이 $0$인 상수함수이다. 뒤의 것은 모든 닫힌구간에서 적분이 $0$이므로 그 이상적분은 $0$으로 수렴한다. 정의에서 (2)가 나온다.

**3의 증명.** 먼저 $f$가 실함수이고 $L$이 실수인 경우를, 곧 $g : J \to \mathbb{R}$에 대하여 보인다.

(⇒) $\int_J g = L$이라 하고 $\varepsilon > 0$이라 하자. $J = (a, b)$이면 양 끝 (3)이다. $J = [a, b)$이면 정의에 의해 $J$의 원소 $r_0$이 있어 $r_0 \le x$인 $J$의 모든 $x$에서 $|\int_a^x g - L| < \varepsilon$이다. $r = a$로 두고, $s$는 $a < r_0$이면 $r_0$, $r_0 = a$이면 $a$보다 큰 $J$의 원소 하나로 둔다. $c \le r$인 $J$의 원소 $c$는 $a$뿐이고 $s \le d$이면 $r_0 \le d$이므로 $|\int_c^d g - L| < \varepsilon$이다. $J = (a, b]$이면 같은 논법에서 $s = b$로 둔다.

(⇐) 판정의 조건이 성립한다고 하자. $J = [a, b)$이면 $\varepsilon$에 대한 $r$, $s$에서, $s \le x$인 $J$의 모든 $x$에 대하여 $c = a$, $d = x$로 두면 $a \le r$이므로 $|\int_a^x g - L| < \varepsilon$이다. 곧 $\int_J g = L$이다. $J = (a, b]$도 같다. $J = (a, b)$라 하고 $p \in J$를 하나 잡자. $\varepsilon > 0$에 대하여 $\varepsilon/2$에 대한 $r$, $s$를 잡고 $s' = \max\{p, s\}$로 두면, $s' \le x_1$, $s' \le x_2$인 $J$의 모든 $x_1$, $x_2$에서 $\int_{x_1}^{x_2} g = \int_r^{x_2} g - \int_r^{x_1} g$이므로
$$
\begin{aligned}
\Bigl|\int_{x_1}^{x_2} g\Bigr| &\le \Bigl|\int_r^{x_2} g - L\Bigr| \\
&\quad + \Bigl|L - \int_r^{x_1} g\Bigr| < \varepsilon
\end{aligned}
$$
이다. 코시 (1)에 의해 $\int_p^b g$는 수렴한다. 왼쪽 끝에서도 $r' = \min\{p, r\}$와 $\int_{x_1}^{x_2} g = \int_{x_1}^{s} g - \int_{x_2}^{s} g$로 같은 어림이 나오므로 코시 (3)에 의해 $\int_a^p g$가 수렴한다. 따라서 $\int_J g$는 수렴한다. 그 값을 $L'$이라 하자. $\varepsilon > 0$마다 (⇒)이 주는 $r_1$, $s_1$과 가정이 주는 $r_2$, $s_2$에 대하여 $c = \min\{r_1, r_2\}$, $d = \max\{s_1, s_2\}$로 두면 $|L - L'| \le |L - \int_c^d g| + |\int_c^d g - L'| < 2\varepsilon$이다. $L \ne L'$이면 $\varepsilon = |L - L'|/2$에서 모순이므로 $L = L'$이다.

이제 $f : J \to \mathbb{C}$라 하자. $c < d$인 $J$의 원소에서 적분 (1)에 의해 $\int_c^d f - L$의 실수부는 $\int_c^d \operatorname{Re} f - \operatorname{Re} L$이고 허수부도 같다. $\int_J f = L$이면 $\varepsilon/2$에 대하여 $\operatorname{Re} f$, $\operatorname{Im} f$에서 얻은 $r_1$, $s_1$, $r_2$, $s_2$로 $r = \min\{r_1, r_2\}$, $s = \max\{s_1, s_2\}$를 두면, 절댓값 (6)의 $|z| \le |\operatorname{Re} z| + |\operatorname{Im} z|$에서 조건이 나온다. 거꾸로 조건이 성립하면 $|\operatorname{Re} z| \le |z|$, $|\operatorname{Im} z| \le |z|$이므로 실함수의 경우를 $\operatorname{Re} f$, $\operatorname{Re} L$과 $\operatorname{Im} f$, $\operatorname{Im} L$에 쓰면 된다.

**4의 증명.** (i) $a$, $b$가 모두 실수이면 $0 < \frac{b - a}{3n} \le \frac{b - a}{3}$이므로 $a < a + \frac{b - a}{3n} < b - \frac{b - a}{3n} < b$이다. $a$만 실수이면 $a < a + \frac{1}{n} \le a + 1 < a + 2n$이고, $b$만 실수이면 $b - 2n < b - 1 \le b - \frac{1}{n} < b$이며, 둘 다 실수가 아니면 $-n < n$이다. $J$에 드는 끝을 그 끝 자신으로 바꾸어도 $c_n < d_n$이고 $c_n$, $d_n \in J$이다. $\frac{1}{n + 1} \le \frac{1}{n}$이므로 $c_{n+1} \le c_n$이고 $d_n \le d_{n+1}$이다. $r < s$가 $J$의 원소라 하자. $a \in J$이면 모든 $n$에서 $c_n = a \le r$이다. $a \notin J$이면 [[archimedean-property]]에 의해 $c_N \le r$인 자연수 $N$이 있다: $a$가 실수이면 $a < r$이므로 $\frac{1}{N}$이 $\frac{3(r - a)}{b - a}$나 $r - a$보다 작게, $a = -\infty$이면 $N$이 $\frac{b - r}{2}$나 $-r$보다 크게 잡는다. $n \ge N$이면 $c_n \le c_N \le r$이다. 오른쪽 끝에서도 같은 방법으로 $s \le d_n$인 번호를 얻고, 둘 가운데 큰 번호를 쓴다.

(ii) $\varepsilon > 0$에 대하여 (3)의 $r$, $s$를 잡고 소진 구간열의 정의의 $N$을 잡으면, $n \ge N$에서 $c_n \le r$, $s \le d_n$이므로 $|\int_{c_n}^{d_n} f - \int_J f| < \varepsilon$이다. [[convergence-of-complex-sequences]]의 (1)이 결론이다.

**5의 증명.** 네 함수는 적분 성질 (1)에 의해 국소 적분가능하다. $F = \int_J f$, $H = \int_J h$로 두자. $\varepsilon > 0$에 대하여 $\varepsilon' = \varepsilon/(|w| + 1)$을 $f$에, $\varepsilon'$을 $h$에 써서 (3)의 두 쌍을 얻고, 작은 $r$와 큰 $s$를 잡는다. $c \le r$, $s \le d$이면 적분 성질 (1)에 의해
$$
\begin{aligned}
&\Bigl|\int_c^d (wf + h) - (wF + H)\Bigr| \\
&\quad \le |w|\,\Bigl|\int_c^d f - F\Bigr| + \Bigl|\int_c^d h - H\Bigr| \\
&\quad < |w|\,\varepsilon' + \varepsilon' = \varepsilon
\end{aligned}
$$
이다($|w|\,\varepsilon'$ 쪽은 $w = 0$이면 등호이지만 둘째 항이 순부등호이다). (3)에 의해 $\int_J (wf + h) = wF + H$이다. $h$를 값이 $0$인 함수로 두면 $wf$의 등식, $w = 1$로 두면 합의 등식, 합과 $-1$배를 이으면 차의 등식이다. 켤레는 $|\overline{z}| = |z|$(절댓값 (2))와 $\int_c^d \overline{f} - \overline{F} = \overline{\int_c^d f - F}$에서 나온다. 절대수렴은 $|f \pm h| \le |f| + |h|$([[complex-triangle-inequality]]의 (2)), $|wf| = |w|\,|f|$, $|\overline{f}| = |f|$이고 $|f| + |h|$와 $|w|\,|f|$의 이상적분이 [[properties-of-improper-integrals|이상적분의 성질]]의 (1), (5), (6)에 의해 수렴하므로, 비교 (1), (4), (5)에서 나온다.

**6의 증명.** (i) $0 \le |f| \le g$이므로 비교 (2)($J = [a, b)$), (4)($J = (a, b]$), (5)($J = (a, b)$)를 실함수 $|f|$에 쓰면 $\int_J |f|$가 수렴하고 $\int_J |f| \le \int_J g$이다. $|\operatorname{Re} f| \le |f|$, $|\operatorname{Im} f| \le |f|$이므로 같은 번호를 $\operatorname{Re} f$, $\operatorname{Im} f$에 쓰면 두 이상적분이 수렴하고, 따라서 $\int_J f$가 수렴한다. $([c_n, d_n])$을 $J$의 표준 소진 구간열이라 하면 적분 성질 (3)에 의해 $|\int_{c_n}^{d_n} f| \le \int_{c_n}^{d_n} |f|$이다. (4)의 (ii)에 의해 $\int_{c_n}^{d_n} f \to \int_J f$이고, [[complex-triangle-inequality]]의 (4)에 의해 $\bigl|\,|z_n| - |z|\,\bigr| \le |z_n - z|$이므로 왼쪽의 실수열은 $|\int_J f|$로 수렴한다. 오른쪽은 (4)의 (ii)와 (2)에 의해 $\int_J |f|$로 수렴한다. [[limits-preserve-inequalities]]의 (1)에 의해 $|\int_J f| \le \int_J |f|$이다. 마지막 문장은 $g = |f|$인 경우이다.

(ii) $|f|$는 $0$ 이상이다. $J = (a, b)$이면 0 이상 (6)이 두 주장을 모두 준다. $J = [a, b)$라 하자. $\int_c^d |f| \le B$이면 $0 \le B$이므로 집합 $\{\int_a^x |f| : x \in J\}$의 모든 원소는 $B$ 이하이다($x = a$이면 $0$). 0 이상 (1)에 의해 $\int_J |f|$는 수렴하고 그 집합의 상한이므로 $B$ 이하이다. 거꾸로 절대수렴하면 $\int_c^d |f| \le \int_a^c |f| + \int_c^d |f| = \int_a^d |f| \le \int_J |f|$이고, 마지막 부등식은 0 이상 (1)이다. $J = (a, b]$이면 0 이상 (5)의 (i)로 같다.

**7의 증명.** 실수부와 허수부에 쓰면 되므로 실함수 $g$에 대하여 보이면 충분하다. $J = [a, b)$이면 이상 (5)이고, $J = (a, b]$이면 이상 (5)의 왼쪽 끝의 경우이다. $J = (a, b)$이면, $\int_a^p g$와 $\int_p^b g$가 수렴할 때 $\int_J g$가 수렴하고 합과 같다는 것은 양 끝의 정의이고, $\int_J g$가 수렴하면 어떤 점에서 두 이상적분이 수렴하므로 양 끝 (1)에 의해 $p$에서도 수렴한다.

**8의 증명.** (i) $([c_n, d_n])$을 표준 소진 구간열이라 하자. 자연수 $N$이 있어 $n \ge N$이면 $c_n \le c$이고 $d \le d_n$이다. 그런 $n$에서 적분 (4)의 (iii)과 적분 성질 (3), 그리고 $|f| \le g$에 의해
$$
\begin{aligned}
&\Bigl|\int_{c_n}^{d_n} f - \int_c^d f\Bigr| = \Bigl|\int_{c_n}^{c} f + \int_d^{d_n} f\Bigr| \\
&\quad \le \int_{c_n}^{c} g + \int_d^{d_n} g \\
&\quad = \int_{c_n}^{d_n} g - \int_c^d g
\end{aligned}
$$
이다([[monotonicity-of-the-integral]]의 (6)의 (i). $c_n = c$나 $d_n = d$이면 그 적분은 $0$이다). $n \to \infty$로 두면 (6)의 (i)의 증명과 같은 방법으로 왼쪽은 $|\int_J f - \int_c^d f|$로, 오른쪽은 $\int_J g - \int_c^d g$로 수렴하고, [[limits-preserve-inequalities]]의 (2)에서 결론이 나온다. ((6)의 (i)에 의해 $\int_J f$는 수렴한다.)

(ii) 첫 문장은 (3)을 $\iota \circ g$에 쓴 것이고((2)), 둘째 문장은 (4)의 (ii)이다.

**9의 증명.** (i) $b \in J$이면 복소수의 같음이다. $b \notin J$이면 $z = \varphi(x) - L$에 절댓값 (6)의 $|\operatorname{Re} z| \le |z|$, $|\operatorname{Im} z| \le |z|$, $|z| \le |\operatorname{Re} z| + |\operatorname{Im} z|$를 쓴다. 한 방향은 같은 $r$로, 반대 방향은 $\varepsilon/2$에 대한 두 $r$ 가운데 큰 것으로 얻는다. 왼쪽 끝에서는 작은 것을 쓴다. 실함수의 끝에서의 극한은 하나뿐이므로(이상 (2)의 (iii), (iv)) 끝값도 하나뿐이다. (ii) $\varepsilon$에 대하여 $\eta$의 정의가 주는 $r$를 쓰면 $r \le x$에서 $|\varphi(x)| \le \eta(x) \le |\eta(x)| < \varepsilon$이다. 왼쪽 끝도 같다. $\blacksquare$
:::

## 예시와 반례

:::example[실수부가 음수인 상수를 곱한 지수함수의 적분]
$c_0$이 $\operatorname{Re} c_0 < 0$인 복소수이고 $x = \operatorname{Re} c_0$이라 합시다. $[0, \infty)$ 위의 $f(t) = \exp(c_0 t)$는 연속이고, [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (4)의 (i)에 의해 $d > 0$이면 $\int_0^d f = (\exp(c_0 d) - 1)/c_0$입니다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|\exp(c_0 d)| = \exp(xd)$이므로
$$
\Bigl|\int_0^d f + \frac{1}{c_0}\Bigr| = \frac{\exp(xd)}{|c_0|}
$$
입니다. $x < 0$이므로 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 극한]]의 (6)에 의해 $d$를 크게 하면 오른쪽은 $0$으로 갑니다. (3)에서 $r = 0$으로 잡으면
$$
\int_0^\infty \exp(c_0 t)\,dt = -\frac{1}{c_0}
$$
을 얻습니다. 예를 들어 $c_0 = -1 + i$이면 값은 $1/(1 - i) = (1 + i)/2$입니다. 또 $|f(t)| = \exp(xt)$의 이상적분이 $-1/x$로 수렴하므로 이 적분은 절대수렴하고, (6)의 (i)은 $1/|c_0| \le 1/|x|$이라는 부등식이 됩니다.
:::

:::counterexample[대칭 구간 위의 적분은 모두 0 인데 이상적분은 발산하는 예: 값이 it 인 함수]
$\mathbb{R}$ 위에서 $f(t) = it$로 둡시다. 모든 자연수 $n$에서 $\int_{-n}^{n} f = \bigl(\frac{n^2}{2} - \frac{n^2}{2}\bigr) i = 0$입니다. $[-n, n]$은 $\mathbb{R}$의 표준 소진 구간열이고 이 열은 $0$으로 수렴합니다. 그러나 $f$의 이상적분은 발산합니다. 수렴한다면 (7)에 의해 $\int_0^\infty t\,dt$가 수렴해야 하는데, $\int_0^d t\,dt = d^2/2$는 $d$를 크게 하면 어떤 실수에도 가까이 머물지 않습니다. (4)의 (ii)는 이미 수렴하는 이상적분의 값을 수열로 구하게 해 주는 것이고, 소진 구간열 하나에서의 수렴이 이상적분의 수렴을 뜻하지는 않습니다. (6)의 (ii)처럼 $|f|$의 적분이 유계임을 알면 사정이 다릅니다.
:::

## 확인 질문

:::check[0 보다 크고 1 이하인 실수 t 에서 값이 (1 + i)/√t 인 함수의 이상적분은 수렴하는가?]
수렴하고 값은 $2 + 2i$입니다. $J = (0, 1]$이고 실수부와 허수부가 모두 $t^{-1/2}$입니다. [[p-integrals]]의 (2)에서 $p = 1/2$이면 $\int_0^1 t^{-1/2}\,dt = 1/(1 - 1/2) = 2$이므로 정의에 의해 $\int_J f = 2 + 2i$입니다. 절댓값은 $\sqrt{2}\,t^{-1/2}$이므로 절대수렴하기도 합니다.
:::

:::check[|f| ≤ g 이고 g 의 이상적분이 3, 닫힌구간 [c, d] 위의 g 의 적분이 2.99 이면 f 의 이상적분을 [c, d] 위의 적분으로 어림할 때 오차는 얼마 이하인가?]
$0.01$ 이하입니다. (8)의 (i)의 오른쪽이 $3 - 2.99 = 0.01$입니다. $f = \iota \circ g$이면 오차가 정확히 $0.01$이므로 $g$만 알 때는 이보다 좋은 어림을 할 수 없습니다. 이 오차는 $f$가 무엇이든 $|f| \le g$이기만 하면 똑같이 통합니다.
:::
