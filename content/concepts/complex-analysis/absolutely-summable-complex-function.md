---
title: 복소수값 함수의 합
title_en: Sums of Complex-Valued Functions over a Set
aliases: [절대합가능한 복소수값 함수, 복소수의 절대합가능한 모임, 정수 전체 위의 합, absolutely summable complex function, summable family of complex numbers]
kind: theorem
field: complex-analysis
msc: ["40A05", "40B05"]
level: undergrad
proof: full
summary: 집합 A 위의 복소수값 함수 f 가 절대합가능하다는 것을 |f| 의 합이 유한하다는 것으로 정하고, 그 합을 실수부의 합과 허수부의 합으로 만든 복소수로 정한다. 실숫값 함수의 합, 유한 합, 절대수렴하는 급수의 합, 양쪽으로 절대수렴하는 수열의 합과 같은 수임을 보이고, 선형성, 삼각부등식, 전단사로 옮기기, 조각으로 나누어 더하기, 곱집합 위에서 순서를 바꾸어 더하기, 두 합의 곱을 증명한다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, function-composition, finite-set, number-of-elements-is-unique, absolute-value, order-properties-of-reals, real-function-space, extended-nonnegative-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, series-indexed-from-zero, harmonic-series-diverges, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, complex-finite-sum, complex-series, absolute-convergence-of-complex-series, symmetric-finite-sum, fourier-partial-sums, periodization]
sources:
  - ref: mathlib4-modular-forms
    loc: "tsum_eisSummand_eq_tsum_sigma_mul_cexp_pow, Mathlib/NumberTheory/ModularForms/EisensteinSeries/QExpansion.lean:219–241; summable_prod_mul_pow 와 tsum_prod_pow_eq_tsum_sigma, Mathlib/NumberTheory/TsumDivisorsAntidiagonal.lean:101–119"
    checked: original
    note: "출처는 ℤ × ℤ, ℕ+ × ℕ+ 같은 집합 위의 복소수의 합을 합의 차례 없이 다루고, 합의 순서를 바꾸거나 조각으로 나눌 때마다 합할 수 있다는 것(Summable)을 근거로 든다. 이 항목의 (4)–(6)과 (8)이 그런 자리에서 쓰는 사실이다. 정의와 증명은 출처에서 옮기지 않았고, 실숫값 함수에 대한 absolutely-summable-function 의 것을 실수부와 허수부에 써서 얻었다."
  - ref: rose-introduction-modular-forms
    loc: "Remark 4, p.3–4"
    checked: original
    note: "출처는 이중 급수의 합의 차례를 바꾸는 것이 'This can only be done if the sum is absolutely convergent' 라고 적고, 절대수렴하지 않는 경우에는 변환식이 달라진다고 적는다. 이 항목의 (6)은 절대합가능하면 바꾸어도 된다는 쪽을 증명한다. 반례 '조심해서 짝을 지으면 있는 극한'은 절대합가능하지 않을 때 정수 전체 위의 합을 정하지 않는 까닭을 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$[0, \infty]$와 $[0, \infty)$는 [[extended-nonnegative-reals]], 집합 위의 $0$ 이상인 항의 합 $\sum_{a \in A} u(a)$와 $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$은 [[sum-of-nonnegative-terms-over-a-set]], 실숫값 함수가 절대합가능하다는 것과 그 합은 [[absolutely-summable-function]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 복소수의 유한 합은 [[complex-finite-sum]], 급수의 합 $\sum_{n=m}^{\infty}$는 [[complex-series]], 그 절대수렴은 [[absolute-convergence-of-complex-series]], 양쪽 유한 합은 [[symmetric-finite-sum]], 정수로 번호가 붙은 복소수열은 [[fourier-partial-sums]], 그것이 양쪽으로 절대수렴한다는 것과 양쪽 합의 극한은 [[periodization]]의 것이다.

$A$를 집합, $f : A \to \mathbb{C}$를 함수라 하자. $a$에서의 값이 $|f(a)|$, $\operatorname{Re} f(a)$, $\operatorname{Im} f(a)$, $\overline{f(a)}$인 함수를 $|f|$, $\operatorname{Re} f$, $\operatorname{Im} f$, $\overline{f}$로 쓴다.

**절대합가능.** $f$가 $A$ 위에서 **절대합가능하다**(absolutely summable)는 것은 정확히 $\sum_{a \in A} |f(a)| < \infty$일 때이다. 이때 아래 (1)의 (i)에 의해 $\operatorname{Re} f$와 $\operatorname{Im} f$는 절대합가능한 실숫값 함수이고, 복소수
$$
\begin{aligned}
\sum_{a \in A} f(a) = {}&\iota\Bigl(\sum_{a \in A} \operatorname{Re} f(a)\Bigr) \\
&+ \iota\Bigl(\sum_{a \in A} \operatorname{Im} f(a)\Bigr) i
\end{aligned}
$$
를 $f$의 $A$ **위의 합**이라 한다. 절대합가능하지 않은 $f$에는 이 기호를 쓰지 않는다. $f$가 $A$를 포함하는 집합에서 정의되어 있으면 $A$로의 제한에 대해 말하고, "$\sum_{a \in A}(a\text{에 대한 식})$"은 그 식으로 정한 함수의 합이다. 합의 첨자는 기호 안에서만 쓰는 이름이다. (1), (7), (8)에 의해 이 기호는 이미 있는 합의 기호와 겹치는 곳에서 같은 수를 나타낸다.

다음이 성립한다. 아래에서 $A$, $B$, $C$, $J$는 집합이고 $f$, $g$는 $A$ 위에서 절대합가능한 복소수값 함수이며 $c$는 복소수이다.

1. (실수부와 허수부, 다른 합과의 일치)
   - (i) 함수 $h : A \to \mathbb{C}$가 절대합가능한 것은 정확히 $\operatorname{Re} h$와 $\operatorname{Im} h$가 모두 절대합가능한 실숫값 함수일 때이다. $\sum_{a \in A} f(a)$의 실수부는 $\sum_{a \in A} \operatorname{Re} f(a)$이고 허수부는 $\sum_{a \in A} \operatorname{Im} f(a)$이다.
   - (ii) $u : A \to \mathbb{R}$이면, $a$에서의 값이 $\iota(u(a))$인 함수가 절대합가능한 것은 정확히 $u$가 절대합가능한 실숫값 함수일 때이고, 이때 $\sum_{a \in A} \iota(u(a)) = \iota\bigl(\sum_{a \in A} u(a)\bigr)$이다. $u$의 모든 값이 $0$ 이상이면 오른쪽의 $\sum_{a \in A} u(a)$는 $0$ 이상인 항의 합과 같은 수이다.
   - (iii) $A$가 유한집합이면 모든 함수 $h : A \to \mathbb{C}$가 절대합가능하다. 이때 $n = |A|$이고 $e : \{1, \dots, n\} \to A$가 전단사이면 $\sum_{a \in A} h(a) = \sum_{k=1}^{n} h(e(k))$이다. 특히 $A = \emptyset$이면 합은 $0$이고, $A = \{b\}$이면 합은 $h(b)$이며, 모든 값이 $c$이면 합은 $|A|\,c$이다.
2. (선형성과 켤레) $a$에서의 값이 $c f(a) + g(a)$, $f(a) - g(a)$, $\overline{f(a)}$인 함수는 절대합가능하고
   $$
   \begin{aligned}
   &\sum_{a \in A} \bigl(c f(a) + g(a)\bigr) \\
   &\quad = c \sum_{a \in A} f(a) + \sum_{a \in A} g(a), \\
   &\sum_{a \in A} \bigl(f(a) - g(a)\bigr) \\
   &\quad = \sum_{a \in A} f(a) - \sum_{a \in A} g(a), \\
   &\sum_{a \in A} \overline{f(a)} = \overline{\sum_{a \in A} f(a)}
   \end{aligned}
   $$
   이다. 특히 $\sum_{a \in A} c f(a) = c \sum_{a \in A} f(a)$이다.
3. (비교와 삼각부등식)
   - (i) $\bigl| \sum_{a \in A} f(a) \bigr| \le \sum_{a \in A} |f(a)|$이다.
   - (ii) $h : A \to \mathbb{C}$이고 $w : A \to [0, \infty)$가 $\sum_{a \in A} w(a) < \infty$이며 모든 $a \in A$에서 $|h(a)| \le w(a)$이면, $h$는 절대합가능하고 $\bigl| \sum_{a \in A} h(a) \bigr| \le \sum_{a \in A} w(a)$이다.
4. (전단사로 옮기기) $\varphi : B \to A$가 전단사이고 $h : A \to \mathbb{C}$이면, $h$가 $A$ 위에서 절대합가능한 것은 정확히 $h \circ \varphi$가 $B$ 위에서 절대합가능할 때이고, 이때 $\sum_{b \in B} h(\varphi(b)) = \sum_{a \in A} h(a)$이다.
5. (부분집합과 서로소인 조각)
   - (i) $E \subseteq A$이면 $f$의 $E$로의 제한과 $A - E$로의 제한은 절대합가능하고 $\sum_{a \in A} f(a) = \sum_{a \in E} f(a) + \sum_{a \in A - E} f(a)$이다. 모든 $a \in A - E$에서 $f(a) = 0$이면 $\sum_{a \in A} f(a) = \sum_{a \in E} f(a)$이다.
   - (ii) $p : A \to J$가 함수이고 $A_j = \{a \in A : p(a) = j\}$라 하자. $h : A \to \mathbb{C}$가 절대합가능한 것은 정확히 $\sum_{j \in J} \sum_{a \in A_j} |h(a)| < \infty$일 때이다. 이때 모든 $j \in J$에서 $h$의 $A_j$로의 제한은 절대합가능하고, $j$에서의 값이 $\sum_{a \in A_j} h(a)$인 함수 $J \to \mathbb{C}$도 절대합가능하며
     $$
     \sum_{a \in A} h(a) = \sum_{j \in J} \sum_{a \in A_j} h(a)
     $$
     이다.
6. (곱집합 위의 합)
   - (i) (순서 바꾸기) $h : B \times C \to \mathbb{C}$가 절대합가능한 것은 정확히 $\sum_{b \in B} \sum_{d \in C} |h(b, d)| < \infty$일 때이다. 이때 모든 $b \in B$에서 $d$에서의 값이 $h(b, d)$인 함수는 $C$ 위에서 절대합가능하고, $b$에서의 값이 $\sum_{d \in C} h(b, d)$인 함수는 $B$ 위에서 절대합가능하며, $b$와 $d$의 자리를 바꾼 것도 같고
     $$
     \begin{aligned}
     &\sum_{(b, d) \in B \times C} h(b, d) \\
     &\quad = \sum_{b \in B} \sum_{d \in C} h(b, d) \\
     &\quad = \sum_{d \in C} \sum_{b \in B} h(b, d)
     \end{aligned}
     $$
     이다.
   - (ii) (두 합의 곱) $u : B \to \mathbb{C}$와 $v : C \to \mathbb{C}$가 절대합가능하면 $(b, d)$에서의 값이 $u(b)\,v(d)$인 함수는 $B \times C$ 위에서 절대합가능하고
     $$
     \begin{aligned}
     &\sum_{(b, d) \in B \times C} u(b)\,v(d) \\
     &\quad = \Bigl(\sum_{b \in B} u(b)\Bigr)\Bigl(\sum_{d \in C} v(d)\Bigr)
     \end{aligned}
     $$
     이다.
7. (급수와의 일치)
   - (i) $h : \mathbb{N} \to \mathbb{C}$가 절대합가능한 것은 정확히 $n$번째 항이 $h(n)$인 복소수열의 급수가 절대수렴할 때이고, 이때 $\sum_{a \in \mathbb{N}} h(a) = \sum_{n=1}^{\infty} h(n)$이다.
   - (ii) $e : \mathbb{N} \to A$가 전단사이면, $h : A \to \mathbb{C}$가 절대합가능한 것은 정확히 $n$번째 항이 $h(e(n))$인 복소수열의 급수가 절대수렴할 때이고, 이때 $\sum_{a \in A} h(a) = \sum_{n=1}^{\infty} h(e(n))$이다.
   - (iii) $h : \mathbb{Z}_{\ge 0} \to \mathbb{C}$가 절대합가능한 것은 정확히 0부터 번호가 붙은 복소수열 $(h(n))_{n \ge 0}$의 급수가 절대수렴할 때이고, 이때 $\sum_{a \in \mathbb{Z}_{\ge 0}} h(a) = \sum_{n=0}^{\infty} h(n)$이다.
8. (정수 전체 위의 합) $h : \mathbb{Z} \to \mathbb{C}$라 하자.
   - (i) $h$가 $\mathbb{Z}$ 위에서 절대합가능한 것은 정확히 정수로 번호가 붙은 복소수열 $(h(n))_{n \in \mathbb{Z}}$가 양쪽으로 절대수렴할 때이고, 이때
     $$
     \begin{aligned}
     &\sum_{n \in \mathbb{Z}} h(n) \\
     &\quad = \lim_{N \to \infty} \sum_{n=-N}^{N} h(n) \\
     &\quad = h(0) \\
     &\qquad + \sum_{n=1}^{\infty} \bigl(h(n) + h(-n)\bigr) \\
     &\quad = \sum_{n=0}^{\infty} h(n) + \sum_{n=1}^{\infty} h(-n)
     \end{aligned}
     $$
     이며, 오른쪽에 나온 급수는 모두 절대수렴한다.
   - (ii) $0$이 아닌 모든 정수 $n$에서 $|h(n)| \le K/n^2$인 실수 $K$가 있으면 $h$는 $\mathbb{Z}$ 위에서 절대합가능하다.
:::

:::english
The set $[0, \infty]$ and its subset $[0, \infty)$ are those of the entry on extended nonnegative reals, the sum $\sum_{a \in A} u(a)$ of nonnegative terms over a set and $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$ those of the entry on such sums, and absolute summability of real-valued functions and their sums those of the entry on absolutely summable functions. Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$, the function $\iota$ and the convention of writing reals in place of complex numbers those of the entry on the field of complex numbers, conjugates those of the entry on complex conjugates, and absolute values those of the entry on the modulus. Finite sums of complex numbers are those of the entry on finite sums of complex numbers, sums of series $\sum_{n=m}^{\infty}$ those of the entry on complex series, their absolute convergence that of the entry on absolute convergence of complex series, symmetric finite sums those of the entry on symmetric finite sums, sequences of complex numbers indexed by the integers those of the entry on partial sums of Fourier series, and their absolute convergence on both sides and the limit of symmetric sums those of the entry on periodization.

Let $A$ be a set and $f : A \to \mathbb{C}$ a function. We write $|f|$, $\operatorname{Re} f$, $\operatorname{Im} f$, $\overline{f}$ for the functions whose values at $a$ are $|f(a)|$, $\operatorname{Re} f(a)$, $\operatorname{Im} f(a)$, $\overline{f(a)}$.

**Absolute summability.** We say that $f$ is **absolutely summable** over $A$ exactly when $\sum_{a \in A} |f(a)| < \infty$. In this case $\operatorname{Re} f$ and $\operatorname{Im} f$ are absolutely summable real-valued functions by (1)(i) below, and the complex number
$$
\begin{aligned}
\sum_{a \in A} f(a) = {}&\iota\Bigl(\sum_{a \in A} \operatorname{Re} f(a)\Bigr) \\
&+ \iota\Bigl(\sum_{a \in A} \operatorname{Im} f(a)\Bigr) i
\end{aligned}
$$
is called the **sum** of $f$ over $A$. The symbol is not used for $f$ that is not absolutely summable. If $f$ is defined on a set containing $A$, we speak of its restriction to $A$, and "$\sum_{a \in A}(\text{an expression in } a)$" is the sum of the function given by that expression. The index of the sum is a name used only inside the symbol. By (1), (7) and (8), this symbol denotes the same number as the existing symbols for sums wherever they overlap.

The following hold. Below, $A$, $B$, $C$, $J$ are sets, $f$ and $g$ are complex-valued functions absolutely summable over $A$, and $c$ is a complex number.

1. (Real and imaginary parts, agreement with other sums)
   - (i) A function $h : A \to \mathbb{C}$ is absolutely summable exactly when $\operatorname{Re} h$ and $\operatorname{Im} h$ are both absolutely summable real-valued functions. The real part of $\sum_{a \in A} f(a)$ is $\sum_{a \in A} \operatorname{Re} f(a)$ and its imaginary part is $\sum_{a \in A} \operatorname{Im} f(a)$.
   - (ii) If $u : A \to \mathbb{R}$, the function whose value at $a$ is $\iota(u(a))$ is absolutely summable exactly when $u$ is an absolutely summable real-valued function, and then $\sum_{a \in A} \iota(u(a)) = \iota\bigl(\sum_{a \in A} u(a)\bigr)$. If all values of $u$ are at least $0$, the sum $\sum_{a \in A} u(a)$ on the right is the same number as the sum of nonnegative terms.
   - (iii) If $A$ is a finite set, every function $h : A \to \mathbb{C}$ is absolutely summable. In this case, if $n = |A|$ and $e : \{1, \dots, n\} \to A$ is a bijection, then $\sum_{a \in A} h(a) = \sum_{k=1}^{n} h(e(k))$. In particular the sum is $0$ if $A = \emptyset$, it is $h(b)$ if $A = \{b\}$, and it is $|A|\,c$ if all values are $c$.
2. (Linearity and conjugates) The functions whose values at $a$ are $c f(a) + g(a)$, $f(a) - g(a)$ and $\overline{f(a)}$ are absolutely summable, and
   $$
   \begin{aligned}
   &\sum_{a \in A} \bigl(c f(a) + g(a)\bigr) \\
   &\quad = c \sum_{a \in A} f(a) + \sum_{a \in A} g(a), \\
   &\sum_{a \in A} \bigl(f(a) - g(a)\bigr) \\
   &\quad = \sum_{a \in A} f(a) - \sum_{a \in A} g(a), \\
   &\sum_{a \in A} \overline{f(a)} = \overline{\sum_{a \in A} f(a)}.
   \end{aligned}
   $$
   In particular $\sum_{a \in A} c f(a) = c \sum_{a \in A} f(a)$.
3. (Comparison and the triangle inequality)
   - (i) $\bigl| \sum_{a \in A} f(a) \bigr| \le \sum_{a \in A} |f(a)|$.
   - (ii) If $h : A \to \mathbb{C}$, if $w : A \to [0, \infty)$ satisfies $\sum_{a \in A} w(a) < \infty$, and if $|h(a)| \le w(a)$ for all $a \in A$, then $h$ is absolutely summable and $\bigl| \sum_{a \in A} h(a) \bigr| \le \sum_{a \in A} w(a)$.
4. (Transport by a bijection) If $\varphi : B \to A$ is a bijection and $h : A \to \mathbb{C}$, then $h$ is absolutely summable over $A$ exactly when $h \circ \varphi$ is absolutely summable over $B$, and then $\sum_{b \in B} h(\varphi(b)) = \sum_{a \in A} h(a)$.
5. (Subsets and disjoint pieces)
   - (i) If $E \subseteq A$, the restrictions of $f$ to $E$ and to $A - E$ are absolutely summable and $\sum_{a \in A} f(a) = \sum_{a \in E} f(a) + \sum_{a \in A - E} f(a)$. If $f(a) = 0$ for all $a \in A - E$, then $\sum_{a \in A} f(a) = \sum_{a \in E} f(a)$.
   - (ii) Let $p : A \to J$ be a function and $A_j = \{a \in A : p(a) = j\}$. A function $h : A \to \mathbb{C}$ is absolutely summable exactly when $\sum_{j \in J} \sum_{a \in A_j} |h(a)| < \infty$. In this case the restriction of $h$ to $A_j$ is absolutely summable for every $j \in J$, the function $J \to \mathbb{C}$ whose value at $j$ is $\sum_{a \in A_j} h(a)$ is absolutely summable as well, and
     $$
     \sum_{a \in A} h(a) = \sum_{j \in J} \sum_{a \in A_j} h(a).
     $$
6. (Sums over a product set)
   - (i) (Changing the order) A function $h : B \times C \to \mathbb{C}$ is absolutely summable exactly when $\sum_{b \in B} \sum_{d \in C} |h(b, d)| < \infty$. In this case, for every $b \in B$ the function whose value at $d$ is $h(b, d)$ is absolutely summable over $C$, the function whose value at $b$ is $\sum_{d \in C} h(b, d)$ is absolutely summable over $B$, the same holds with the roles of $b$ and $d$ exchanged, and
     $$
     \begin{aligned}
     &\sum_{(b, d) \in B \times C} h(b, d) \\
     &\quad = \sum_{b \in B} \sum_{d \in C} h(b, d) \\
     &\quad = \sum_{d \in C} \sum_{b \in B} h(b, d).
     \end{aligned}
     $$
   - (ii) (Product of two sums) If $u : B \to \mathbb{C}$ and $v : C \to \mathbb{C}$ are absolutely summable, the function whose value at $(b, d)$ is $u(b)\,v(d)$ is absolutely summable over $B \times C$ and
     $$
     \begin{aligned}
     &\sum_{(b, d) \in B \times C} u(b)\,v(d) \\
     &\quad = \Bigl(\sum_{b \in B} u(b)\Bigr)\Bigl(\sum_{d \in C} v(d)\Bigr).
     \end{aligned}
     $$
7. (Agreement with series)
   - (i) A function $h : \mathbb{N} \to \mathbb{C}$ is absolutely summable exactly when the series of the sequence of complex numbers with $n$th term $h(n)$ converges absolutely, and then $\sum_{a \in \mathbb{N}} h(a) = \sum_{n=1}^{\infty} h(n)$.
   - (ii) If $e : \mathbb{N} \to A$ is a bijection, a function $h : A \to \mathbb{C}$ is absolutely summable exactly when the series of the sequence of complex numbers with $n$th term $h(e(n))$ converges absolutely, and then $\sum_{a \in A} h(a) = \sum_{n=1}^{\infty} h(e(n))$.
   - (iii) A function $h : \mathbb{Z}_{\ge 0} \to \mathbb{C}$ is absolutely summable exactly when the series of the sequence of complex numbers $(h(n))_{n \ge 0}$ indexed from $0$ converges absolutely, and then $\sum_{a \in \mathbb{Z}_{\ge 0}} h(a) = \sum_{n=0}^{\infty} h(n)$.
8. (Sums over all integers) Let $h : \mathbb{Z} \to \mathbb{C}$.
   - (i) $h$ is absolutely summable over $\mathbb{Z}$ exactly when the sequence of complex numbers $(h(n))_{n \in \mathbb{Z}}$ indexed by the integers converges absolutely on both sides, and then
     $$
     \begin{aligned}
     &\sum_{n \in \mathbb{Z}} h(n) \\
     &\quad = \lim_{N \to \infty} \sum_{n=-N}^{N} h(n) \\
     &\quad = h(0) \\
     &\qquad + \sum_{n=1}^{\infty} \bigl(h(n) + h(-n)\bigr) \\
     &\quad = \sum_{n=0}^{\infty} h(n) + \sum_{n=1}^{\infty} h(-n),
     \end{aligned}
     $$
     where all the series on the right converge absolutely.
   - (ii) If there is a real number $K$ with $|h(n)| \le K/n^2$ for all nonzero integers $n$, then $h$ is absolutely summable over $\mathbb{Z}$.
:::

## 직관

급수는 항을 한 줄로 세워 앞에서부터 더합니다. 그런데 정수의 쌍 $(m, n)$마다 하나씩 있는 복소수를 모두 더하고 싶을 때는 자연스러운 한 줄이 없습니다. $m$마다 먼저 더할 수도 있고, 원점에서 먼 정도가 같은 것끼리 묶어 더할 수도 있습니다. 이 항목은 절댓값의 합이 유한하면 어떻게 더해도 같은 수가 나온다는 것을 한곳에 모아 둡니다.

새로 증명할 것은 많지 않습니다. 복소수는 실수부와 허수부의 두 실수이고 둘 다 절댓값이 $|f(a)|$ 이하이므로, 실숫값 함수의 정리를 두 번 쓰면 됩니다. 두 번 쓰는 것만으로 나오지 않는 것은 (3)의 (i)입니다. 실수부와 허수부를 따로 어림하면 상수가 붙습니다. 그래서 합 전체를 돌려 양의 실수로 만든 뒤 실수부만 봅니다.

세 가지 쓰임을 기억해 두면 좋습니다. (5)의 묶어서 더하기, (6)의 순서를 바꾸어 더하기, 그리고 (8)의 $n$과 $-n$을 짝지어 더하기입니다. 어느 것이나 먼저 확인할 것은 절댓값의 합이 유한한지 하나뿐입니다.

## 증명

아래에서 "음이 아닌 합 (n)"은 [[sum-of-nonnegative-terms-over-a-set]]의 번호이고, "실수 (n)"은 [[absolutely-summable-function]]의 번호이다.

:::idea
$|\operatorname{Re} z|$와 $|\operatorname{Im} z|$는 $|z|$ 이하이고 $|z|$는 그 둘의 합 이하이다. 그래서 절대합가능하다는 것은 실수부와 허수부로 나누어 판정할 수 있고, 등식은 실숫값 함수의 등식 두 개가 된다.
:::

:::hint
합 $S$가 $0$이 아니면 $u = \overline{S}/|S|$를 곱해 보세요. $uS$는 양의 실수입니다.
:::

:::hint
(8)에서는 정수 $n$을 $|n|$으로 보내는 함수로 $\mathbb{Z}$를 나눕니다. 조각은 $\{0\}$과 $\{k, -k\}$입니다.
:::

:::proof
**1의 증명.** (i) [[modulus-of-complex-number|복소수의 절댓값]]의 (6)에 의해 모든 $a \in A$에서 $|\operatorname{Re} h(a)| \le |h(a)|$, $|\operatorname{Im} h(a)| \le |h(a)|$이고 $|h(a)| \le |\operatorname{Re} h(a)| + |\operatorname{Im} h(a)|$이다. $h$가 절대합가능하면 음이 아닌 합 (3)에 의해 $\operatorname{Re} h$와 $\operatorname{Im} h$의 절댓값의 합이 유한하다. 거꾸로 이 두 합이 유한하면 음이 아닌 합 (3), (4)에 의해 $\sum_{a \in A} |h(a)| < \infty$이다. 둘째 문장은 합의 정의와 [[complex-field]]의 (4)이다.

(ii) $\operatorname{Re} \iota(u(a)) = u(a)$이고 $\operatorname{Im} \iota(u(a)) = 0$이다. 값이 $0$인 함수는 절대합가능하고 그 합은 $0$이므로(음이 아닌 합 (5)와 실수 (1)의 (ii)) (i)에서 나온다. 마지막 문장은 실수 (1)의 (ii)이다.

(iii) 실수 (1)의 (i)에 의해 $\operatorname{Re} h$와 $\operatorname{Im} h$는 절대합가능하고 그 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 합이다. 그 정의에 의해 두 합은 $\sum_{k=1}^{n} \operatorname{Re} h(e(k))$와 $\sum_{k=1}^{n} \operatorname{Im} h(e(k))$이고, [[complex-finite-sum]]의 정의에 의해 이것은 $\sum_{k=1}^{n} h(e(k))$의 실수부와 허수부이다. $A = \emptyset$이면 $n = 0$이어서 빈 합 $0$이고, $A = \{b\}$이면 $n = 1$이어서 $h(b)$이며, 모든 값이 $c$이면 [[complex-finite-sum]]의 (4)에 의해 $nc$이다.

**2의 증명.** 모든 $a$에서 $|c f(a) + g(a)| \le |c|\,|f(a)| + |g(a)|$이므로([[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)), 음이 아닌 합 (3), (4)에 의해 $cf + g$의 절댓값의 합은 $|c| \sum_{a \in A} |f(a)| + \sum_{a \in A} |g(a)|$ 이하이고 유한하다. $c = \alpha + \beta i$($\alpha$, $\beta$는 실수)로 쓰면
$$
\begin{aligned}
&\operatorname{Re}\bigl(cf(a) + g(a)\bigr) \\
&\quad = \alpha \operatorname{Re} f(a) - \beta \operatorname{Im} f(a) \\
&\qquad + \operatorname{Re} g(a), \\
&\operatorname{Im}\bigl(cf(a) + g(a)\bigr) \\
&\quad = \alpha \operatorname{Im} f(a) + \beta \operatorname{Re} f(a) \\
&\qquad + \operatorname{Im} g(a)
\end{aligned}
$$
이다. $F = \sum_{a \in A} f(a)$, $G = \sum_{a \in A} g(a)$로 두고 실수 (3)을 쓰면 왼쪽 두 함수의 합은 각각 $\alpha \operatorname{Re} F - \beta \operatorname{Im} F + \operatorname{Re} G$와 $\alpha \operatorname{Im} F + \beta \operatorname{Re} F + \operatorname{Im} G$, 곧 $cF + G$의 실수부와 허수부이다. $g$가 값이 $0$인 함수이면 $cf$에 대한 식이고, $c = -1$로 두고 $f$와 $g$의 자리를 바꾸면 차에 대한 식이다. 켤레는 $|\overline{f(a)}| = |f(a)|$이고 $\operatorname{Re} \overline{f(a)} = \operatorname{Re} f(a)$, $\operatorname{Im} \overline{f(a)} = -\operatorname{Im} f(a)$이므로 실수 (3)에서 나온다.

**3의 증명.** (i) $S = \sum_{a \in A} f(a)$로 둔다. $S = 0$이면 왼쪽이 $0$이다. $S \ne 0$이면 $u = \overline{S}/|S|$로 둔다. $|u| = 1$이고 $uS = |S|$이다([[modulus-of-complex-number|복소수의 절댓값]]의 (2), (4)). (2)와 (1)의 (i)에 의해 $|S| = \operatorname{Re}(uS) = \sum_{a \in A} \operatorname{Re}(u f(a))$이고, 모든 $a$에서 $\operatorname{Re}(u f(a)) \le |u f(a)| = |f(a)|$이므로 실수 (4)의 (i)과 실수 (1)의 (ii)에 의해 이 합은 $\sum_{a \in A} |f(a)|$ 이하이다.

(ii) 음이 아닌 합 (3)에 의해 $\sum_{a \in A} |h(a)| \le \sum_{a \in A} w(a) < \infty$이다. 나머지는 (i)이다.

**4의 증명.** 음이 아닌 합 (7)에 의해 $\sum_{b \in B} |h(\varphi(b))| = \sum_{a \in A} |h(a)|$이다. 합의 등식은 $\operatorname{Re} h$와 $\operatorname{Im} h$에 실수 (6)을 쓴 것이다.

**5의 증명.** (i) 음이 아닌 합 (3)에 의해 두 제한은 절대합가능하고, 등식은 $\operatorname{Re} f$와 $\operatorname{Im} f$에 실수 (5)를 쓴 것이다.

(ii) 음이 아닌 합 (8)에 의해 $\sum_{a \in A} |h(a)| = \sum_{j \in J} \sum_{a \in A_j} |h(a)|$이다. 이것이 첫 문장이다. 이 값이 유한하면 음이 아닌 합 (5)에 의해 모든 $j$에서 $\sum_{a \in A_j} |h(a)| < \infty$이므로 $h$의 $A_j$로의 제한은 절대합가능하다. (3)의 (i)에 의해 $\bigl| \sum_{a \in A_j} h(a) \bigr| \le \sum_{a \in A_j} |h(a)|$이고 오른쪽의 $J$ 위의 합이 유한하므로, (3)의 (ii)에 의해 $j$에서의 값이 $\sum_{a \in A_j} h(a)$인 함수도 절대합가능하다. 그 실수부와 허수부는 (1)의 (i)에 의해 $\sum_{a \in A_j} \operatorname{Re} h(a)$와 $\sum_{a \in A_j} \operatorname{Im} h(a)$이므로, 등식은 $\operatorname{Re} h$와 $\operatorname{Im} h$에 실수 (7)을 쓴 것이다.

**6의 증명.** (i) 음이 아닌 합 (9)에 의해 $|h|$의 $B \times C$ 위의 합은 $\sum_{b \in B} \sum_{d \in C} |h(b, d)|$이고 $\sum_{d \in C} \sum_{b \in B} |h(b, d)|$이기도 하다. 이 값이 유한하면 (5)의 (ii)의 증명과 같이 안쪽 합이 모두 정해지고 안쪽 합을 값으로 하는 함수가 절대합가능하다. 등식은 $\operatorname{Re} h$와 $\operatorname{Im} h$에 실수 (8)을 쓴 것이다.

(ii) $|u(b)\,v(d)| = |u(b)|\,|v(d)|$이므로 음이 아닌 합 (9)의 마지막 문장에 의해 절댓값의 합은 두 실수 $\sum_{b \in B} |u(b)|$와 $\sum_{d \in C} |v(d)|$의 곱이고 유한하다. (i)과 (2)를 두 번 쓰면
$$
\begin{aligned}
&\sum_{(b, d) \in B \times C} u(b)\,v(d) \\
&\quad = \sum_{b \in B} \Bigl(u(b) \sum_{d \in C} v(d)\Bigr) \\
&\quad = \Bigl(\sum_{b \in B} u(b)\Bigr)\Bigl(\sum_{d \in C} v(d)\Bigr)
\end{aligned}
$$
이다.

**7의 증명.** (i) 음이 아닌 합 (10)의 (ii)에 의해 $\sum_{a \in \mathbb{N}} |h(a)| < \infty$인 것은 정확히 $n$번째 항이 $|h(n)|$인 실수열의 급수가 수렴할 때이고, 이것이 절대수렴의 정의이다. 이때 실수 (9)의 (i)에 의해 $\operatorname{Re} h$와 $\operatorname{Im} h$의 $\mathbb{N}$ 위의 합은 $\sum_{n=1}^{\infty} \operatorname{Re} h(n)$과 $\sum_{n=1}^{\infty} \operatorname{Im} h(n)$이고, [[complex-series|복소 급수]]의 (2)에 의해 이것은 $\sum_{n=1}^{\infty} h(n)$의 실수부와 허수부이다.

(ii) (4)를 $\varphi = e$로 쓰고 (i)을 $h \circ e$에 쓴다.

(iii) (i)의 증명에서 음이 아닌 합 (10)의 (ii)를 (10)의 (iii)으로, 실수 (9)의 (i)을 (9)의 (iii)으로, 합 $\sum_{n=1}^{\infty}$을 $\sum_{n=0}^{\infty}$으로 바꾼다.

**8의 증명.** (i) $p : \mathbb{Z} \to \mathbb{Z}_{\ge 0}$을 $p(n) = |n|$으로 정한다. $p(n) = 0$인 $n$은 $0$뿐이고, $k \ge 1$이면 $p(n) = k$인 $n$은 서로 다른 두 정수 $k$, $-k$이다. $|h|$의 이 조각 위의 합은 음이 아닌 합 (1)의 (i), (ii)에 의해 각각 $|h(0)|$과 $|h(k)| + |h(-k)|$이다. 따라서 (5)의 (ii)와 음이 아닌 합 (10)의 (iii)에 의해 $h$가 절대합가능한 것은 정확히 $0$에서의 값이 $|h(0)|$이고 $k \ge 1$에서의 값이 $|h(k)| + |h(-k)|$인 0부터 번호가 붙은 실수열의 급수가 수렴할 때이고, [[series-indexed-from-zero]]의 (8)에 의해 정확히 $k$번째 항이 $|h(k)| + |h(-k)|$인 실수열의 급수가 수렴할 때이다. 이것은 $(h(n))_{n \in \mathbb{Z}}$가 양쪽으로 절대수렴한다는 말의 뜻이다.

이때 $h$의 조각 위의 합은 (1)의 (iii)과 (5)의 (i)에 의해 $h(0)$과 $h(k) + h(-k)$이므로, (5)의 (ii), (7)의 (iii), [[complex-series|복소 급수]]의 (4)에 의해
$$
\begin{aligned}
&\sum_{n \in \mathbb{Z}} h(n) \\
&\quad = h(0) + \sum_{k=1}^{\infty} \bigl(h(k) + h(-k)\bigr)
\end{aligned}
$$
이다. 나머지 두 등식과 급수들의 절대수렴은 [[periodization|함수의 주기화]]의 (1)의 (i)이다.

(ii) [[periodization|함수의 주기화]]의 (1)의 (ii)에 의해 $(h(n))_{n \in \mathbb{Z}}$는 양쪽으로 절대수렴하므로 (i)에서 나온다.
:::

## 예시와 반례

:::example[$w^{|n|}$의 합]
$w$가 $|w| < 1$인 복소수이고 $h(n) = w^{|n|}$이라 합시다. $n \ge 1$에서 $|h(n)| + |h(-n)| = 2|w|^n$이고 공비가 $|w|$인 등비급수는 수렴하므로 $h$는 $\mathbb{Z}$ 위에서 절대합가능합니다. (8)의 (i)과 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)의 (i)에 의해
$$
\begin{aligned}
\sum_{n \in \mathbb{Z}} w^{|n|} &= \sum_{n=0}^{\infty} w^n + \sum_{n=1}^{\infty} w^n \\
&= \frac{1}{1 - w} + \frac{w}{1 - w} \\
&= \frac{1 + w}{1 - w}
\end{aligned}
$$
입니다. $w = i/2$이면 $\dfrac{2 + i}{2 - i} = \dfrac{3 + 4i}{5}$이고, 이 값의 절댓값 $1$은 (3)의 (i)이 말하는 상한 $\dfrac{1 + 1/2}{1 - 1/2} = 3$보다 작습니다.
:::

:::example[대각선으로 묶어 얻는 급수]
$|w| < 1$이고 $(m, n) \in \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$에서 $h(m, n) = w^m w^n$이라 합시다. (6)의 (ii)에 의해 $h$는 절대합가능하고 합은 $\dfrac{1}{(1 - w)^2}$입니다. 같은 합을 $p(m, n) = m + n$으로 나누어 더해 봅시다. $m + n = N$인 쌍은 $(0, N), \dots, (N, 0)$의 $N + 1$개이고 거기서 $h$의 값은 모두 $w^N$이므로, (5)의 (ii), (1)의 (iii), (7)의 (iii)에 의해
$$
\frac{1}{(1 - w)^2} = \sum_{N=0}^{\infty} (N + 1) w^N
$$
입니다. 묶는 방법만 바꾸어 새 등식이 나왔습니다.
:::

:::counterexample[조심해서 짝을 지으면 있는 극한]
$h(0) = 0$이고 $n \ne 0$이면 $h(n) = 1/n$인 함수 $h : \mathbb{Z} \to \mathbb{C}$를 봅시다. $h(n) + h(-n) = 0$이므로 모든 $N$에서 $\sum_{n=-N}^{N} h(n) = 0$이고 양쪽 합의 극한은 $0$입니다. 그러나 $|h(n)| + |h(-n)| = 2/n$이고 조화급수는 발산하므로 $h$는 절대합가능하지 않고, 이 항목은 $\sum_{n \in \mathbb{Z}} h(n)$을 정하지 않습니다.

값을 주지 않는 데에는 까닭이 있습니다. $-N$부터 $2N$까지 더하면 $\sum_{n=N+1}^{2N} 1/n$이 남고, 이 수는 [[harmonic-series-diverges]]의 (1)에 의해 언제나 $1/2$ 이상입니다. 더하는 범위를 넓혀 가는 방법에 따라 결과가 달라집니다.
:::

## 확인 질문

:::check[$h$가 $\mathbb{Z}$ 위에서 절대합가능하면 $\sum_{n \in \mathbb{Z}} h(n + 5) = \sum_{n \in \mathbb{Z}} h(n)$인가?]
그렇습니다. $n$을 $n + 5$로 보내는 함수 $\mathbb{Z} \to \mathbb{Z}$는 전단사이므로 (4)에서 나옵니다. $\sum_{n=-N}^{N}$의 극한만 보면 끝의 항 열 개를 따로 챙겨야 하는데, 집합 위의 합으로 보면 그럴 일이 없습니다.
:::

:::check[안쪽 합 $\sum_{d \in C} h(b, d)$가 모두 정해지고 $\sum_{b \in B} \bigl| \sum_{d \in C} h(b, d) \bigr| < \infty$이면 $h$는 $B \times C$ 위에서 절대합가능한가?]
아닙니다. $B = \mathbb{N}$, $C = \{1, 2\}$이고 $h(b, 1) = 1$, $h(b, 2) = -1$이면 안쪽 합은 모두 $0$이어서 바깥 합도 $0$이지만, 절댓값의 합은 $\sum_{b \in \mathbb{N}} 2 = \infty$입니다. (6)의 (i)에서 절댓값은 가장 안쪽, 곧 $|h(b, d)|$에 붙어야 합니다.
:::
