---
title: 초기하급수
title_en: The Hypergeometric Series
aliases: [가우스 초기하함수, 정규화한 초기하급수, 2F1, "hypergeometric function", "Gauss hypergeometric series", "regularized hypergeometric function"]
kind: definition
field: special-functions
msc: ["33C05"]
level: undergrad
summary: "올림 계승으로 계수를 쓴 급수 F(a, b; c; z) 와, c 가 0 이하의 정수여도 정해지는 정규화한 급수를 정의한다. 다항식이 되는 경우와 수렴 반지름, 도함수, 세 매개변수 각각에 대한 정칙성, c 가 0 이하의 정수일 때의 값을 구하고, 복소수 지수의 이항급수를 증명한다."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, complex-polynomial-function, factorial-from-zero, rising-factorial, gamma-limit-product, extended-gamma-function, complex-series, absolute-convergence-of-complex-series, complex-power-series, radius-of-convergence-of-complex-power-series, complex-power-series-is-holomorphic, complex-derivative, complex-derivative-rules, series-of-holomorphic-functions, derivative-of-complex-exponential, addition-law-of-complex-exponential, principal-logarithm, zero-derivative-on-a-region, complex-power-of-a-positive-real, limit-laws-for-complex-sequences, basic-limits]
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 2절 Hypergeometric series, 식 (9.24)–(9.27), p.120; Remark 9.3 과 정리 9.5, p.121; 식 (9.36), p.125; 3절 The hypergeometric function, 정의 9.3, p.125; 정리 9.8 뒤의 a = b = c = 1 인 예, p.126; 9장 연습문제 6 의 (a), p.139"
    checked: original
    note: "출처는 매개변수가 위에 p 개, 아래에 q 개인 급수를 정의하고 수렴을 비 판정법으로 따진다. 이 항목은 p = 2, q = 1 인 경우이다. (1)의 (i)이 Remark 9.3, (ii)가 정리 9.5 의 (ii)에 해당한다. 출처는 정의 9.3 에서 |x| < 1 밖의 값을 해석적 연장으로 정하지만, 이 항목의 기호는 급수의 합만 뜻한다. (4)의 F 에 관한 문장은 연습문제 6 의 (a)가 묻는 것이다. (6)은 (9.36)이고 출처는 이것을 이항정리라 부르며 증명 없이 적는다. 반례 '$z = 2$에서의 $F(1, 1; 1; z)$'은 출처가 p.126 에서 드는 a = b = c = 1 인 예와 같은 함수이다."
  - ref: mathlib4-special-functions
    loc: "ordinaryHypergeometricSeries, Mathlib/Analysis/SpecialFunctions/OrdinaryHypergeometric.lean:72; ordinaryHypergeometric, OrdinaryHypergeometric.lean:83; ordinaryHypergeometricSeries_symm, OrdinaryHypergeometric.lean:122; ordinaryHypergeometricSeries_radius_eq_one, OrdinaryHypergeometric.lean:208; regularizedHGFunCoeff, Mathlib/Analysis/SpecialFunctions/RegularizedHypergeometric.lean:68; deriv_regularizedHGFun, RegularizedHypergeometric.lean:436; regularizedGaussHGFun, RegularizedHypergeometric.lean:467; ordinaryHypergeometric_div_Gamma_eq, RegularizedHypergeometric.lean:497; radius_regularizedGaussHGFunSeries_eq_one, RegularizedHypergeometric.lean:519"
    checked: original
    note: "차례로 급수와 그 합의 정의, a 와 b 의 대칭, 반지름이 1 이라는 것, 정규화한 계수의 정의, 정규화한 급수의 도함수, 매개변수가 셋인 경우의 정의, (2)의 등식, 정규화한 급수의 반지름에 대응한다. 출처는 c 가 0 이하의 정수일 때에도 첫 번째 급수를 정의한다. 0 의 역수를 0 으로 두는 약속 때문이고, 이 항목은 그때 F 를 정의하지 않는다. 출처의 정규화한 급수는 매개변수의 개수를 정하지 않은 꼴이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 공식과 예시의 값을 25자리로 계산해 맞추고 경계에서 거짓이던 설명 문장 아홉을 고쳤다. 지휘자가 진술·증명의 계수 계산과 예시를 다시 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 열린 공 $B(0, 1)$은 [[complex-plane-as-metric-space|복소평면의 거리]], 계승은 [[factorial-from-zero|0부터의 계승]]의 것이다. 올림 계승 $a^{\overline{n}}$은 [[rising-factorial|올림 계승]], 정함수 $\mathsf{G}$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]], $0$ 이하의 정수를 뺀 복소평면 $P$와 그 위의 $\Gamma = 1/\mathsf{G}$는 [[extended-gamma-function|감마함수의 연장과 극]]의 것이다. 복소 멱급수와 그 수렴과 합은 [[complex-power-series|복소 멱급수]], 수렴 반지름은 [[radius-of-convergence-of-complex-power-series|복소 멱급수의 수렴 반지름]], 복소 다항함수는 [[complex-polynomial-function|복소 다항함수]], 정칙함수와 정함수는 [[complex-derivative|복소 미분]], $\Omega$와 $\operatorname{Log}$는 [[principal-logarithm|주 로그]]의 것이다.

아래에서 $a$, $b$, $c$, $z$는 복소수이다.

**초기하급수.** $c \in P$라 하자. 중심이 $0$이고 $n$번째 계수가 $\frac{a^{\overline{n}}\,b^{\overline{n}}}{c^{\overline{n}}\,n!}$인 복소 멱급수를 매개변수가 $a$, $b$, $c$인 **초기하급수**(hypergeometric series)라 하고, $z$에서 수렴할 때 그 합을
$$
{}_2F_1(a, b; c; z) = \sum_{n=0}^{\infty} \frac{a^{\overline{n}}\,b^{\overline{n}}}{c^{\overline{n}}\,n!}\,z^n
$$
으로 쓴다. $c \in P$이므로 분모는 $0$이 아니다. $c \notin P$이면 이 기호를 쓰지 않는다.

**정규화한 초기하급수.** 모든 복소수 $c$에 대하여, 중심이 $0$이고 $n$번째 계수가 $\frac{a^{\overline{n}}\,b^{\overline{n}}}{n!}\,\mathsf{G}(c + n)$인 복소 멱급수를 **정규화한 초기하급수**(regularized hypergeometric series)라 하고, $z$에서 수렴할 때 그 합을
$$
\begin{aligned}
&{}_2\mathbf{F}_1(a, b; c; z) \\
&\quad = \sum_{n=0}^{\infty} \frac{a^{\overline{n}}\,b^{\overline{n}}}{n!}\,\mathsf{G}(c + n)\,z^n
\end{aligned}
$$
으로 쓴다.

앞의 아래 첨자 $2$와 뒤의 아래 첨자 $1$은 기호의 일부로, 분자와 분모의 매개변수의 개수이다. 두 기호 모두 급수가 수렴하는 $z$에서만 쓴다. 다음이 성립한다.

1. (**수렴**)
   - (i) $a$와 $b$ 가운데 하나가 $0$ 이하의 정수 $-m$이면 $n > m$인 모든 항이 $0$이다. 따라서 두 급수는 모든 $z$에서 수렴하고, 그 합은 $n = 0$부터 $m$까지의 유한 합이며 $z$의 복소 다항함수이다.
   - (ii) $a$, $b \in P$이면 두 급수의 수렴 반지름은 $1$이다.
   - (iii) 따라서 언제나 $|z| < 1$이면 두 급수는 절대수렴하고, 두 합은 $B(0, 1)$에서 $z$의 정칙함수이다. ${}_2F_1(a, b; c; 0) = 1$이고 ${}_2\mathbf{F}_1(a, b; c; 0) = \mathsf{G}(c)$이다.
2. (두 급수의 관계) $c \in P$이면 한 급수가 수렴하는 $z$에서 다른 급수도 수렴하고
   $$
   {}_2\mathbf{F}_1(a, b; c; z) = \mathsf{G}(c)\,{}_2F_1(a, b; c; z)
   $$
   이다.
3. (**대칭과 도함수**) 두 합은 $a$와 $b$를 바꾸어도 같다. $|z| < 1$이면 $z$에 대한 도함수는
   $$
   \begin{aligned}
   &{}_2\mathbf{F}_1'(a, b; c; z) \\
   &\ = ab\;{}_2\mathbf{F}_1(a + 1, b + 1; c + 1; z)
   \end{aligned}
   $$
   이고, $c \in P$이면
   $$
   \begin{aligned}
   &{}_2F_1'(a, b; c; z) \\
   &\ = \frac{ab}{c}\;{}_2F_1(a + 1, b + 1; c + 1; z)
   \end{aligned}
   $$
   이다. $a$와 $b$ 가운데 하나가 음의 정수이면 두 식은 모든 $z$에서 성립한다.
4. (**매개변수에 대한 정칙성**) $|z| < 1$인 $z$를 고정하자. $a$, $b$, $c$ 가운데 둘을 고정하고 나머지 하나의 함수로 보면 ${}_2\mathbf{F}_1(a, b; c; z)$는 정함수이다. 따라서 ${}_2F_1(a, b; c; z)$는 $c \in P$와 $b$를 고정하면 $a$의 정함수, $c \in P$와 $a$를 고정하면 $b$의 정함수이고, $a$와 $b$를 고정하면 $c$의 함수로서 $P$에서 정칙이다.
5. ($c$가 $0$ 이하의 정수일 때) $m$이 $0$ 이상인 정수이고 $|z| < 1$이면
   $$
   \begin{aligned}
   &{}_2\mathbf{F}_1(a, b; -m; z) \\
   &\ = \frac{a^{\overline{m+1}}\,b^{\overline{m+1}}}{(m + 1)!}\,z^{m+1} \\
   &\quad \cdot {}_2F_1(a + m + 1, b + m + 1; \\
   &\qquad\qquad m + 2; z)
   \end{aligned}
   $$
   이다.
6. (**복소 이항급수**) $|z| < 1$이면 $1 - z \in \Omega$이고
   $$
   \begin{aligned}
   &\exp\bigl(-a\operatorname{Log}(1 - z)\bigr) \\
   &\quad = \sum_{n=0}^{\infty} \frac{a^{\overline{n}}}{n!}\,z^n
   \end{aligned}
   $$
   이다. $b \in P$이면 오른쪽은 ${}_2F_1(a, b; b; z)$이다. $x$가 $|x| < 1$인 실수이면 왼쪽은 $z = x$에서 양수의 복소 거듭제곱 $(1 - x)^{-a}$이다.
7. (실수에서의 값) $a$, $b$, $c$가 실수이고 $x$가 $|x| < 1$인 실수이면 ${}_2\mathbf{F}_1(a, b; c; x)$는 실수이고, $c \in P$이면 ${}_2F_1(a, b; c; x)$도 실수이다. 이 값으로 정한 실함수 $(-1, 1) \to \mathbb{R}$는 미분가능하고 그 도함수는 (3)의 식이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, the absolute value that of the entry on the modulus, the open ball $B(0, 1)$ that of the entry on the metric of the complex plane, and factorials those of the entry on factorials from zero. The rising factorial $a^{\overline{n}}$ is that of the entry on rising factorials, the entire function $\mathsf{G}$ that of the entry on the limit giving the reciprocal of the gamma function, and the complex plane $P$ without the integers at most $0$ and $\Gamma = 1/\mathsf{G}$ on it those of the entry on the extension of the gamma function and its poles. Complex power series, their convergence and sums are those of the entry on complex power series, the radius of convergence that of the entry on the radius of convergence of complex power series, complex polynomial functions those of the entry on complex polynomial functions, holomorphic and entire functions those of the entry on complex differentiation, and $\Omega$ and $\operatorname{Log}$ those of the entry on the principal logarithm.

Below, $a$, $b$, $c$ and $z$ are complex numbers.

**Hypergeometric series.** Let $c \in P$. The complex power series with centre $0$ whose $n$th coefficient is $\frac{a^{\overline{n}}\,b^{\overline{n}}}{c^{\overline{n}}\,n!}$ is called the hypergeometric series with parameters $a$, $b$, $c$, and when it converges at $z$ its sum is written
$$
{}_2F_1(a, b; c; z) = \sum_{n=0}^{\infty} \frac{a^{\overline{n}}\,b^{\overline{n}}}{c^{\overline{n}}\,n!}\,z^n .
$$
Since $c \in P$, the denominator is not $0$. If $c \notin P$, this symbol is not used.

**Regularized hypergeometric series.** For every complex number $c$, the complex power series with centre $0$ whose $n$th coefficient is $\frac{a^{\overline{n}}\,b^{\overline{n}}}{n!}\,\mathsf{G}(c + n)$ is called the regularized hypergeometric series, and when it converges at $z$ its sum is written
$$
\begin{aligned}
&{}_2\mathbf{F}_1(a, b; c; z) \\
&\quad = \sum_{n=0}^{\infty} \frac{a^{\overline{n}}\,b^{\overline{n}}}{n!}\,\mathsf{G}(c + n)\,z^n .
\end{aligned}
$$

The subscript $2$ in front and the subscript $1$ behind are part of the symbol; they are the numbers of parameters in the numerator and in the denominator. Both symbols are used only at those $z$ where the series converges. The following hold.

1. (Convergence)
   - (i) If one of $a$ and $b$ is an integer $-m$ at most $0$, then every term with $n > m$ is $0$. Hence both series converge for every $z$, and their sums are finite sums from $n = 0$ to $m$ and are complex polynomial functions of $z$.
   - (ii) If $a$, $b \in P$, the radius of convergence of both series is $1$.
   - (iii) Hence in every case both series converge absolutely if $|z| < 1$, and both sums are holomorphic functions of $z$ on $B(0, 1)$. We have ${}_2F_1(a, b; c; 0) = 1$ and ${}_2\mathbf{F}_1(a, b; c; 0) = \mathsf{G}(c)$.
2. (Relation between the two series) If $c \in P$, then at every $z$ where one of the series converges the other converges too, and
   $$
   {}_2\mathbf{F}_1(a, b; c; z) = \mathsf{G}(c)\,{}_2F_1(a, b; c; z) .
   $$
3. (Symmetry and derivative) Both sums are unchanged when $a$ and $b$ are exchanged. If $|z| < 1$, the derivative with respect to $z$ is
   $$
   \begin{aligned}
   &{}_2\mathbf{F}_1'(a, b; c; z) \\
   &\ = ab\;{}_2\mathbf{F}_1(a + 1, b + 1; c + 1; z) ,
   \end{aligned}
   $$
   and if $c \in P$, then
   $$
   \begin{aligned}
   &{}_2F_1'(a, b; c; z) \\
   &\ = \frac{ab}{c}\;{}_2F_1(a + 1, b + 1; c + 1; z) .
   \end{aligned}
   $$
   If one of $a$ and $b$ is a negative integer, both formulas hold for every $z$.
4. (Holomorphy in the parameters) Fix $z$ with $|z| < 1$. If two of $a$, $b$, $c$ are fixed, then ${}_2\mathbf{F}_1(a, b; c; z)$ is an entire function of the remaining one. Hence ${}_2F_1(a, b; c; z)$ is an entire function of $a$ when $c \in P$ and $b$ are fixed, an entire function of $b$ when $c \in P$ and $a$ are fixed, and holomorphic on $P$ as a function of $c$ when $a$ and $b$ are fixed.
5. (When $c$ is an integer at most $0$) If $m$ is an integer at least $0$ and $|z| < 1$, then
   $$
   \begin{aligned}
   &{}_2\mathbf{F}_1(a, b; -m; z) \\
   &\ = \frac{a^{\overline{m+1}}\,b^{\overline{m+1}}}{(m + 1)!}\,z^{m+1} \\
   &\quad \cdot {}_2F_1(a + m + 1, b + m + 1; \\
   &\qquad\qquad m + 2; z) .
   \end{aligned}
   $$
6. (Complex binomial series) If $|z| < 1$, then $1 - z \in \Omega$ and
   $$
   \begin{aligned}
   &\exp\bigl(-a\operatorname{Log}(1 - z)\bigr) \\
   &\quad = \sum_{n=0}^{\infty} \frac{a^{\overline{n}}}{n!}\,z^n .
   \end{aligned}
   $$
   If $b \in P$, the right-hand side is ${}_2F_1(a, b; b; z)$. If $x$ is a real number with $|x| < 1$, the left-hand side at $z = x$ is the complex power $(1 - x)^{-a}$ of a positive number.
7. (Values at real numbers) If $a$, $b$, $c$ are real and $x$ is a real number with $|x| < 1$, then ${}_2\mathbf{F}_1(a, b; c; x)$ is real, and if $c \in P$, then ${}_2F_1(a, b; c; x)$ is real too. The real function $(-1, 1) \to \mathbb{R}$ given by these values is differentiable, and its derivative is given by the formulas in (3).
:::

## 직관

등비급수는 이웃한 두 항의 비가 일정한 급수입니다. 비가 일정하지는 않지만 번호 $n$의 유리식인 급수를 생각하면 그 다음으로 단순한 급수가 됩니다. 초기하급수에서 $n$번째 항과 그다음 항의 비는
$$
\frac{(a + n)(b + n)}{(c + n)(n + 1)}\,z
$$
입니다. $n$이 커지면 이 비는 $z$로 가므로, 멀리 간 항들은 등비급수처럼 움직입니다. 항이 도중에 $0$이 되지 않는 한 수렴 반지름이 $1$인 까닭이 이것입니다.

$a$나 $b$가 $0$ 이하의 정수이면 분자의 인수가 언젠가 $0$이 되어 급수가 다항식으로 끝납니다. 같은 일이 분모의 $c$에서 일어나면 $0$으로 나누게 됩니다. 그래서 $c$는 $0$ 이하의 정수가 아니어야 합니다. 그런데 $c$를 움직이며 생각할 때에는 이 빠진 점들이 거추장스럽습니다. 전체에 $1/\Gamma(c)$를 곱하면 $\frac{1}{\Gamma(c)\,c^{\overline{n}}}$이 $\frac{1}{\Gamma(c + n)} = \mathsf{G}(c + n)$이 되고, $\mathsf{G}$는 모든 복소수에서 정해진 함수이므로 빠진 점이 사라집니다. 이것이 정규화한 급수입니다. (5)는 빠졌던 점에서 그 값이 무엇인지를 말합니다. 앞쪽의 항 $m + 1$개가 지워지고, 남은 것은 다시 초기하급수에 $z$의 거듭제곱을 곱한 것입니다.

(4)는 $z$를 고정하고 매개변수를 움직여도 좋은 함수라는 말입니다. 매개변수에 조건을 붙여 등식을 증명한 뒤 일치 정리로 그 조건을 떼어 낼 때 쓰입니다.

책에 따라 올림 계승을 $(a)_n$으로 쓰고, ${}_2F_1$의 첨자를 빼고 $F(a, b; c; z)$로 쓰기도 합니다. 아래의 예시에서도 첨자를 빼고 씁니다. 또 많은 책은 같은 기호를 $|z| < 1$ 밖까지 해석적으로 넓힌 함수의 이름으로도 씁니다. 이 사이트에서 이 기호는 급수의 합만 뜻합니다.

## 성질의 증명

:::proof
$n$이 $0$ 이상인 정수일 때 정규화한 급수의 계수를
$$
B_n = \frac{a^{\overline{n}}\,b^{\overline{n}}}{n!}\,\mathsf{G}(c + n)
$$
으로 둔다. [[rising-factorial|올림 계승]]의 (1)과 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (4)의 (i), 곧 $\mathsf{G}(c + n) = (c + n)\,\mathsf{G}(c + n + 1)$에 의해
$$
\begin{aligned}
&(n + 1)(c + n)\,B_{n+1} \\
&\quad = (a + n)(b + n)\,B_n
\end{aligned}
$$
이다.

**2의 증명.** $c \in P$라 하자. 올림 계승의 (2)에 의해 $\mathsf{G}(c) = c^{\overline{n}}\,\mathsf{G}(c + n)$이고 $c^{\overline{n}} \ne 0$이므로, $B_n$은 초기하급수의 $n$번째 계수의 $\mathsf{G}(c)$배이다. $\mathsf{G}(c) \ne 0$이므로 [[complex-series|복소 급수]]의 (5)에서 결론이 나온다.

**1의 증명.** (2)에 의해 $c \in P$일 때 두 급수의 계수는 $0$이 아닌 상수배의 차이뿐이므로, 수렴하는 점과 수렴 반지름이 같다. 따라서 정규화한 급수만 보면 된다.

(i) $a = -m$이면 올림 계승의 (3)에 의해 $n > m$에서 $a^{\overline{n}} = 0$이다. $b = -m$이어도 같다. 나머지는 [[complex-series|복소 급수]]의 (4)와 복소 다항함수의 정의에서 나온다.

(ii) $a$, $b \in P$이면 모든 $n$에서 $a^{\overline{n}}$과 $b^{\overline{n}}$은 $0$이 아니다. $N$을 $|c|$보다 큰 자연수라 하면 $n \ge N$에서 $c + n$은 $0$ 이하의 정수가 아니므로 $\mathsf{G}(c + n) \ne 0$이고 $B_n \ne 0$이다. 그런 $n$에서
$$
\begin{aligned}
\frac{|B_{n+1}|}{|B_n|} &= \frac{|a + n|\,|b + n|}{|c + n|\,(n + 1)} \\
&= \frac{\bigl|1 + \frac{a}{n}\bigr|\,\bigl|1 + \frac{b}{n}\bigr|}{\bigl|1 + \frac{c}{n}\bigr|\,\bigl(1 + \frac{1}{n}\bigr)}
\end{aligned}
$$
이고, [[basic-limits|기본적인 극한]]의 (2)와 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2), (4), (5)에 의해 $n$이 커지면 이 비는 $1$로 수렴한다. [[radius-of-convergence-of-complex-power-series|복소 멱급수의 수렴 반지름]]의 (6)의 (ii)에 의해 수렴 반지름은 $1$이다.

(iii) (i)의 경우에는 $0$이 아닌 항이 유한 개이고 (ii)의 경우에는 같은 항목의 (1)에 의해 절대수렴한다. 두 경우 모두 [[complex-power-series-is-holomorphic|복소 멱급수의 항별 미분]]의 (2)에 의해 합은 $B(0, 1)$에서 정칙이다. $z = 0$에서의 값은 $0$번째 계수이다.

**3의 증명.** 대칭은 계수의 식에서 바로 보인다. 올림 계승의 (1)에 의해 $a^{\overline{n+1}} = a\,(a + 1)^{\overline{n}}$이므로
$$
\begin{aligned}
&(n + 1)\,B_{n+1} \\
&\ = ab\,\frac{(a + 1)^{\overline{n}}\,(b + 1)^{\overline{n}}}{n!} \\
&\qquad \cdot \mathsf{G}\bigl((c + 1) + n\bigr)
\end{aligned}
$$
이다. 항별 미분의 (2)에 의해 이것이 $B(0, 1)$에서 도함수의 $n$번째 계수이므로 첫 식이 나온다. $c \in P$이면 $c \ne 0$이고 $c + 1 \in P$이며 $\mathsf{G}(c) = c\,\mathsf{G}(c + 1)$이다. 첫 식에 (2)를 넣고 $\mathsf{G}(c)$로 나누면 둘째 식이 나온다. $a$나 $b$가 음의 정수이면 $a + 1$이나 $b + 1$은 $0$ 이하의 정수이므로 두 식의 양변은 (1)의 (i)에 의해 모든 $z$에서 정해지고, 항별 미분의 (2)를 $\mathbb{C}$에서 쓰면 된다.

**4의 증명.** $R \ge 1$인 실수 $R$과 $N \ge R + 1$인 자연수 $N$을 잡고, $|a|$, $|b|$, $|c| \le R$이라 하자. $n > N$이라 하자. 올림 계승의 (6)을 번호 $n - 1$에 쓰면 $n - 1 \ge 1$이므로
$$
\begin{aligned}
|a^{\overline{n}}| &\le M_R\,(n - 1)!\,(n - 1)^{\operatorname{Re} a} \\
&\le M_R\,(n - 1)!\,n^R
\end{aligned}
$$
이고 $b$에서도 같다. 또 올림 계승의 (2)에 의해
$$
\begin{aligned}
&\mathsf{G}(c + N) \\
&\quad = (c + N)^{\overline{n-N}}\,\mathsf{G}(c + n)
\end{aligned}
$$
이다. $0 \le k < n - N$이면 $|c + N + k| \ge N - R + k \ge k + 1$이므로 $|(c + N)^{\overline{n-N}}| \ge (n - N)!$이고, 감마함수의 역수를 만드는 극한의 (3)의 (i)에 의해 $|\mathsf{G}(c + N)| \le M_{R+N}$이므로
$$
|\mathsf{G}(c + n)| \le \frac{M_{R+N}}{(n - N)!}
$$
이다. $(n - 1)! \le n!$이고 $(n - 1)! \le n^N\,(n - N)!$이므로, $K = M_R^2\,M_{R+N}$으로 두면
$$
|B_n z^n| \le K\,n^{2R+N}\,|z|^n
$$
이다. $n \le N$이면 $|a^{\overline{n}}| \le (R + n)^n$이고 $|\mathsf{G}(c + n)| \le M_{R+n}$이므로 $|B_n z^n| \le (R + n)^{2n}\,M_{R+n}$이다. 두 어림의 오른쪽은 $R$, $N$, $z$, $n$으로만 정해진다. $L$을 $2R + N$ 이상인 자연수라 하면 $z \ne 0$일 때 $n^L |z|^n$의 이웃한 두 항의 비 $(1 + \frac{1}{n})^L |z|$는 $|z| < 1$로 수렴하므로, [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (4)의 (iii)과 (3)에 의해 오른쪽의 급수는 수렴한다. $z = 0$이면 분명하다.

$a$, $b$, $c$ 가운데 둘을 고정하고 나머지 하나를 $s$라 하자. $s$의 함수로서 $B_n z^n$은 복소 다항함수의 상수배이거나 $\mathsf{G}(s + n)$의 상수배이므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (2), (5)에 의해 정함수이다. 임의의 점 $s_0$에서 $|s_0| + 1$과 고정한 두 수의 절댓값이 모두 $R$ 이하이도록 $R$을 잡으면, 위의 어림이 $B(s_0, 1)$의 모든 $s$에서 성립한다. 따라서 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 원판마다 누르는 조건이 만족되고, 그 (2)와 (4)에 의해 합은 정함수이다. ${}_2F_1$에 관한 문장은 (2)와, $\Gamma$가 $P$에서 정칙이라는 것에서 나온다.

**5의 증명.** $c = -m$이면 $n \le m$에서 $-m + n$은 $0$ 이하의 정수이므로 $\mathsf{G}(-m + n) = 0$이고 $B_n = 0$이다. $n = m + 1 + k$이고 $k \ge 0$이면 같은 항목의 (6)의 (ii)에 의해 $\mathsf{G}(1 + k) = 1/k!$이고, 올림 계승의 (1)에 의해
$$
\begin{aligned}
a^{\overline{m+1+k}} &= a^{\overline{m+1}}\,(a + m + 1)^{\overline{k}}, \\
(m + 1 + k)! &= (m + 1)!\,(m + 2)^{\overline{k}}
\end{aligned}
$$
이다. 둘째 식은 $1^{\overline{j}} = j!$에서 나온다. $b$에서도 같다. 이것을 $B_n$에 넣고 [[complex-series|복소 급수]]의 (4)와 (5)로 공통인 인수를 꺼내면 된다.

**6의 증명.** $|z| < 1$이면 $\operatorname{Re}(1 - z) > 0$이므로 [[principal-logarithm|주 로그]]의 (1)의 (i)에 의해 $1 - z \in \Omega$이다. $g_n = a^{\overline{n}}/n!$로 두자. $1^{\overline{n}} = n!$이므로 $g_n$은 매개변수가 $a$, $1$, $1$인 초기하급수의 계수이고, (1)의 (iii)에 의해 $g(z) = \sum_{n=0}^{\infty} g_n z^n$은 $B(0, 1)$에서 정칙이며 $g(0) = 1$이다. $(n + 1)\,g_{n+1} = (a + n)\,g_n$이므로 $(1 - z)\,g'(z)$의 $n$번째 계수는
$$
\begin{aligned}
&(n + 1)\,g_{n+1} - n\,g_n \\
&\quad = (a + n)\,g_n - n\,g_n = a\,g_n
\end{aligned}
$$
이다. 곧 $(1 - z)\,g'(z) = a\,g(z)$이다. $h(z) = g(z)\exp\bigl(a\operatorname{Log}(1 - z)\bigr)$로 두면 주 로그의 (2)와 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1), 복소 미분의 법칙의 (2)와 (5)에 의해
$$
\begin{aligned}
h'(z) &= \Bigl(g'(z) - \frac{a\,g(z)}{1 - z}\Bigr) \\
&\qquad \cdot \exp\bigl(a\operatorname{Log}(1 - z)\bigr) \\
&= 0
\end{aligned}
$$
이다. $h(0) = \exp(0) = 1$이므로 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (2)에 의해 $h$의 값은 모두 $1$이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해 $\exp(w)\exp(-w) = 1$이므로 첫 등식이 나온다. $b \in P$이면 $b^{\overline{n}} \ne 0$이므로 약분하여 둘째 문장을 얻고, $x$가 실수이면 $\operatorname{Log}(1 - x) = \ln(1 - x)$이므로 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 정의에서 셋째 문장이 나온다.

**7의 증명.** $c$가 실수이면 감마함수의 역수를 만드는 극한의 (5)에 의해 $\mathsf{G}(c + n)$은 실수이므로 모든 항이 실수이고, [[complex-series|복소 급수]]의 (3)에 의해 합도 실수이다. 도함수는 [[complex-derivative|복소 미분]]의 (6)에서 나온다.
:::

## 예시와 반례

:::example[등비급수]
$b \in P$일 때 $F(1, b; b; z)$의 계수는 $\frac{1^{\overline{n}}}{n!} = 1$이므로
$$
F(1, b; b; z) = \sum_{n=0}^{\infty} z^n = \frac{1}{1 - z}
$$
입니다($|z| < 1$). (6)에서 $a = 1$로 둔 것과 같습니다. $\exp\bigl(-\operatorname{Log}(1 - z)\bigr) = \frac{1}{1 - z}$이기 때문입니다.
:::

:::example[다항식이 되는 경우]
$a = -2$이면 셋째 항까지만 남아
$$
\begin{aligned}
&F(-2, b; c; z) \\
&\quad = 1 - \frac{2b}{c}\,z + \frac{b(b + 1)}{c(c + 1)}\,z^2
\end{aligned}
$$
입니다. $(-2)^{\overline{2}} = (-2)(-1) = 2$가 $2!$과 약분되었습니다. 이 식은 $|z| \ge 1$에서도 씁니다. $b = c$이면 $(1 - z)^2$이 되어 (6)과 맞습니다.
:::

:::example[$c = 0$에서의 정규화한 급수]
$F(1, 1; 0; z)$라는 기호는 쓰지 않지만 정규화한 급수는 있습니다. (5)에서 $m = 0$으로 두면
$$
{}_2\mathbf{F}_1(1, 1; 0; z) = z\,F(2, 2; 2; z)
$$
이고, (6)에 의해 $F(2, 2; 2; z) = \frac{1}{(1 - z)^2}$이므로 값은 $\frac{z}{(1 - z)^2}$입니다. 정의로 바로 계산해도 $n \ge 1$에서 계수가 $\frac{n!\,n!}{n!}\,\mathsf{G}(n) = \frac{n!}{(n - 1)!} = n$이므로 $\sum_{n=1}^{\infty} n z^n$이고, 같은 함수입니다.
:::

:::counterexample[$z = 2$에서의 $F(1, 1; 1; z)$]
$|z| < 1$에서 $F(1, 1; 1; z) = \frac{1}{1 - z}$이고, 오른쪽은 $z = 2$에서도 값 $-1$을 가집니다. 그러나 $F(1, 1; 1; 2) = -1$이라고 쓸 수 없습니다. 급수 $\sum_{n=0}^{\infty} 2^n$이 발산하기 때문입니다. $\frac{1}{1 - z}$은 급수의 합을 원판 밖으로 넓힌 함수이지 급수의 합이 아닙니다.
:::

## 확인 질문

:::check[$(1 - z)^{-1/2}$의 계수]
$|z| < 1$일 때 $\exp\bigl(-\frac{1}{2}\operatorname{Log}(1 - z)\bigr)$을 멱급수로 쓰고, $n$번째 계수를 계승으로 나타내십시오.

**답.** (6)에서 $a = \frac{1}{2}$로 두면 $n$번째 계수는 $\frac{(1/2)^{\overline{n}}}{n!}$입니다. [[rising-factorial|올림 계승]]의 (4)에서 $a = 1$로 두면 $(2n)! = 4^n\,(1/2)^{\overline{n}}\,n!$이므로, 계수는 $\frac{(2n)!}{4^n\,(n!)^2}$입니다. 처음 몇 개는 $1$, $\frac{1}{2}$, $\frac{3}{8}$입니다.
:::

:::check[도함수의 공식과 이항급수]
(3)의 도함수의 공식을 $F(a, b; b; z)$에 쓰고, (6)의 왼쪽을 미분한 것과 맞는지 확인하십시오.

**답.** $b \in P$이면 (3)에 의해 도함수는 $\frac{ab}{b}\,F(a + 1, b + 1; b + 1; z) = a\,F(a + 1, b + 1; b + 1; z)$이고, (6)에 의해 이것은 $a\exp\bigl(-(a + 1)\operatorname{Log}(1 - z)\bigr)$입니다. 왼쪽을 미분하면 $\frac{a}{1 - z}\exp\bigl(-a\operatorname{Log}(1 - z)\bigr)$이고, $\frac{1}{1 - z} = \exp\bigl(-\operatorname{Log}(1 - z)\bigr)$이므로 둘은 같습니다.
:::
