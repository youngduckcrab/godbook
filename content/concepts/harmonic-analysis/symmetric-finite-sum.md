---
title: 양쪽 유한 합
title_en: Symmetric Finite Sum
aliases: [대칭 유한 합, −N 부터 N 까지의 합, symmetric finite sum, sum from −N to N]
kind: definition
field: harmonic-analysis
msc: ["40A05", "42A05"]
level: undergrad
summary: "0 이상인 정수 N 과 −N 이상 N 이하인 정수 n 마다 정해진 복소수 z_n 에 대하여, 합 Σ_{n=−N}^{N} z_n 을 z_0 에 z_k + z_{−k} (1 ≤ k ≤ N) 의 합을 더한 것으로 정의한다. 한 단계씩 늘리기, 선형성, 실수부·허수부·켤레, 절댓값, 첨자 뒤집기, 0 을 채워 범위 넓히기, 망원 합, 등비합, 유한 이중합의 순서 바꾸기, 함수의 합의 연속·적분·미분, 환의 유한 합과 같은 수라는 것을 진술한다."
requires: [mathematical-induction, number-groups, finite-sums-in-a-ring, periodicity-of-trigonometric-functions, recursion-theorem, interval, real-number-arithmetic, order-properties-of-reals, real-valued-function, finite-sum-of-reals, linearity-and-order-of-finite-sums, series-indexed-from-zero, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, complex-finite-sum, addition-law-of-complex-exponential, continuity-of-complex-operations, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, derivative-of-complex-valued-function]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8.1소절 Trigonometric polynomials (p.192); 11.8.4소절 The Dirichlet kernel and approximate delta functions (p.200)"
    checked: original
    note: "출처는 삼각다항식을 Σ_{n=−N}^{N} c_n e^{inx} 꼴의 합으로 적는다(p.192). 11.8.4소절(p.200)은 D_N(x) = Σ_{n=−N}^{N} e^{inx} 를 등비합으로 sin((N + 1/2)x)/sin(x/2) 로 바꾸며, 그 계산에서 (e^{ix} − 1)D_N(x) = e^{i(N+1)x} − e^{−iNx} 를 쓴다. (9)의 (ii)는 이 등식을 모든 실수 t 에서 진술한 것이다(출처의 계산도 이 등식에는 조건을 두지 않는다). 예시 'exp(int) 의 합을 t = π 에서'는 D_N(π) 의 값이고, 출처의 닫힌 꼴 sin((N + 1/2)x)/sin(x/2) 에 x = π 를 넣은 (−1)^N 과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 메모와 수치를 표본 확인했다. 같은 날 환의 유한 합과 같은 수라는 (12)를 더했고 지휘자가 증명을 읽었다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]], 정수 지수의 거듭제곱은 [[power-of-a-complex-number]]의 것이다. 복소수의 유한 합 $\sum_{k=m}^{n}$과 $0$부터의 합 $\sum_{k=0}^{K}$는 [[complex-finite-sum|복소수의 유한 합]]의 것이고, 실수의 유한 합은 [[finite-sum-of-reals|실수의 유한 합]] 항목과 [[series-indexed-from-zero]]의 것이다. 함수의 연속, 적분, 미분은 [[continuity-of-complex-operations|복소수 연산의 연속]], [[integral-of-complex-valued-function|복소수값 함수의 적분]], [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이다.

**양쪽 유한 합.** $N$을 $0$ 이상인 정수라 하고, $-N \le n \le N$인 정수 $n$마다 복소수 $z_n$이 $n$에 대한 식이나 이미 정해진 대상으로 하나씩 정해져 있다고 하자. $1 \le k \le N$이면 $-N \le -k < 0 < k \le N$이므로 $z_k + z_{-k}$는 $1 \le k \le N$에서 정해진 복소수이다. 복소수
$$
\sum_{n=-N}^{N} z_n = z_0 + \sum_{k=1}^{N} (z_k + z_{-k})
$$
를 $z_n$의 $n = -N$부터 $N$까지의 **양쪽 유한 합**(symmetric finite sum)이라 한다. 오른쪽의 합은 복소수의 유한 합이고, $N = 0$이면 빈 합이다. 항이 모두 실수 $x_n$이면 같은 식의 오른쪽을 실수의 유한 합으로 읽은 실수 $\sum_{n=-N}^{N} x_n = x_0 + \sum_{k=1}^{N} (x_k + x_{-k})$도 양쪽 유한 합이라 한다. 둘이 맞는다는 것이 아래 (2)이다. 합의 첨자는 기호 안에서만 쓰는 이름이고, 허수단위와 겹치지 않도록 $i$를 쓰지 않는다. 아래 끝이 음수인 합 기호 $\sum_{n=-N}^{N}$은 [[finite-sums-in-a-ring|환의 유한 합]]에서 덧셈군 $(\mathbb{C}, +)$나 $(\mathbb{R}, +)$의 합으로도 뜻이 있지만, 아래 (12)에 의해 이 정의의 양쪽 유한 합과 같은 수이다.

다음이 성립한다. 아래에서 $N$, $M$은 $0$ 이상인 정수이고, $z_n$, $w_n$은 식에 나오는 번호 $n$에서 정해진 복소수, $x_n$, $y_n$은 실수, $c$는 복소수이다.

1. (작은 경우와 한 단계) $N = 0$이면 $\sum_{n=-N}^{N} z_n = z_0$이고,
   $$
   \begin{aligned}
   \sum_{n=-(N+1)}^{N+1} z_n &= \sum_{n=-N}^{N} z_n \\
   &\quad + z_{N+1} + z_{-(N+1)}
   \end{aligned}
   $$
   이다. $-N \le n \le N$인 모든 $n$에서 $z_n = w_n$이면 $\sum_{n=-N}^{N} z_n = \sum_{n=-N}^{N} w_n$이다. 실수의 양쪽 유한 합에서도 같다.
2. (실수부, 허수부, 켤레, 실수) $\operatorname{Re} \sum_{n=-N}^{N} z_n = \sum_{n=-N}^{N} \operatorname{Re} z_n$이고 $\operatorname{Im} \sum_{n=-N}^{N} z_n = \sum_{n=-N}^{N} \operatorname{Im} z_n$이며(오른쪽은 실수의 양쪽 유한 합), $\overline{\sum_{n=-N}^{N} z_n} = \sum_{n=-N}^{N} \overline{z_n}$이다. 또 $\sum_{n=-N}^{N} \iota(x_n) = \iota\bigl(\sum_{n=-N}^{N} x_n\bigr)$이다.
3. (선형성)
   $$
   \begin{aligned}
   &\sum_{n=-N}^{N} (c\,z_n + w_n) \\
   &\quad = c \sum_{n=-N}^{N} z_n + \sum_{n=-N}^{N} w_n, \\
   &\sum_{n=-N}^{N} (z_n - w_n) \\
   &\quad = \sum_{n=-N}^{N} z_n - \sum_{n=-N}^{N} w_n
   \end{aligned}
   $$
   이고, 모든 항이 $c$인 합은 $\sum_{n=-N}^{N} c = (2N + 1)c$이다. 실수의 양쪽 유한 합에서도 같다.
4. (순서와 절댓값)
   - (i) $-N \le n \le N$인 모든 $n$에서 $x_n \le y_n$이면 $\sum_{n=-N}^{N} x_n \le \sum_{n=-N}^{N} y_n$이다. 모든 $n$에서 $0 \le x_n$이면 $0 \le \sum_{n=-N}^{N} x_n$이다.
   - (ii) $N \le M$이고 $-M \le n \le M$인 모든 $n$에서 $0 \le x_n$이면 $\sum_{n=-N}^{N} x_n \le \sum_{n=-M}^{M} x_n$이다.
   - (iii) $\bigl|\sum_{n=-N}^{N} z_n\bigr| \le \sum_{n=-N}^{N} |z_n|$이다. 오른쪽은 실수의 양쪽 유한 합이다.
5. (첨자 뒤집기) $-N \le n \le N$이면 $-N \le -n \le N$이므로 $z_{-n}$은 $-N \le n \le N$에서 정해진 복소수이고
   $$
   \sum_{n=-N}^{N} z_{-n} = \sum_{n=-N}^{N} z_n
   $$
   이다.
6. ($0$ 채우기) $N \le M$이고 $-M \le n \le M$인 정수 $n$마다 $z_n$이 정해져 있으며, $N < |n| \le M$인 모든 $n$에서 $z_n = 0$이면 $\sum_{n=-M}^{M} z_n = \sum_{n=-N}^{N} z_n$이다. 특히 $-N \le n \le N$에서 정해진 $z_n$을 $N < |n| \le M$에서 $0$으로 둔 항의 $-M$부터 $M$까지의 합은 $\sum_{n=-N}^{N} z_n$과 같다.
7. ($0$ 이상과 음수로 나누기)
   $$
   \sum_{n=-N}^{N} z_n = \sum_{n=0}^{N} z_n + \sum_{n=1}^{N} z_{-n}
   $$
   이다.
8. (망원 합) $-N \le n \le N + 1$인 정수 $n$마다 $z_n$이 정해져 있으면
   $$
   \sum_{n=-N}^{N} (z_{n+1} - z_n) = z_{N+1} - z_{-N}
   $$
   이다.
9. (등비합)
   - (i) $w$가 $0$이 아닌 복소수이면
     $$
     \begin{aligned}
     &(w - 1) \sum_{n=-N}^{N} w^n \\
     &\quad = w^{N+1} - w^{-N}
     \end{aligned}
     $$
     이다. 따라서 $w \ne 1$이면 $\sum_{n=-N}^{N} w^n = (w^{N+1} - w^{-N})/(w - 1)$이고, $w = 1$이면 $\sum_{n=-N}^{N} w^n = 2N + 1$이다.
   - (ii) 실수 $t$에서 모든 정수 $n$에 대하여 $\exp(int) = \exp(it)^n$이고,
     $$
     \begin{aligned}
     &(\exp(it) - 1) \\
     &\quad \cdot \sum_{n=-N}^{N} \exp(int) \\
     &= \exp(i(N + 1)t) \\
     &\quad - \exp(-iNt)
     \end{aligned}
     $$
     이다. 여기서 $int$는 $i\,\iota(n)\,\iota(t)$이다.
10. (유한 이중합의 순서 바꾸기)
    - (i) $m$, $q$가 $1 \le m$이고 $m - 1 \le q$인 정수이고, $-N \le n \le N$이고 $m \le k \le q$인 정수의 쌍 $(n, k)$마다 복소수 $z_{n, k}$가 정해져 있으면
      $$
      \begin{aligned}
      &\sum_{n=-N}^{N} \sum_{k=m}^{q} z_{n, k} \\
      &\quad = \sum_{k=m}^{q} \sum_{n=-N}^{N} z_{n, k}
      \end{aligned}
      $$
      이다. $-1$ 이상인 정수 $K$와 $0 \le k \le K$에 대하여 $\sum_{k=0}^{K}$로 바꾸어도 성립한다.
    - (ii) $-M \le j \le M$이고 $-N \le n \le N$인 정수의 쌍 $(j, n)$마다 복소수 $z_{j, n}$이 정해져 있으면
      $$
      \begin{aligned}
      &\sum_{j=-M}^{M} \sum_{n=-N}^{N} z_{j, n} \\
      &\quad = \sum_{n=-N}^{N} \sum_{j=-M}^{M} z_{j, n}
      \end{aligned}
      $$
      이다.
11. (함수의 합) $S \subseteq \mathbb{R}$이고 $-N \le n \le N$인 정수 $n$마다 함수 $g_n : S \to \mathbb{C}$가 정해져 있다고 하자. [[recursion-theorem|재귀 정리]]의 (1)에 의해 $x$에서의 값이 $\sum_{n=-N}^{N} g_n(x)$인 함수 $G : S \to \mathbb{C}$가 있다. $S$에는 $\mathbb{R}$의 부분공간 위상을 준다.
    - (i) 모든 $g_n$이 연속이면 $G$는 연속이다.
    - (ii) $[a, b] \subseteq S$($a < b$)이고 모든 $g_n$이 $[a, b]$에서 적분가능하면 $G$는 $[a, b]$에서 적분가능하고 $\int_a^b G = \sum_{n=-N}^{N} \int_a^b g_n$이다.
    - (iii) $S$가 구간이고 $c \in S$라 하자. 모든 $g_n$이 $c$에서 미분가능하면 $G$는 $c$에서 미분가능하고 $G'(c) = \sum_{n=-N}^{N} g_n'(c)$이다. 모든 $g_n$이 연속미분가능하면 $G$는 연속미분가능하다.
12. (환의 유한 합과의 일치) [[complex-field]]의 (1)에 의해 $\mathbb{C}$는 체이므로 $(\mathbb{C}, +)$는 덧셈 표기로 쓰는 아벨군이다. 이 군에서 [[finite-sums-in-a-ring|환의 유한 합]]의 합 기호로 쓴 $z_n$의 $n = -N$부터 $N$까지의 유한 합(시작 번호 $-N$, 끝 번호 $N$)은 이 항목의 양쪽 유한 합 $\sum_{n=-N}^{N} z_n$과 같은 복소수이다. 실수 $x_n$의 양쪽 유한 합도 덧셈군 $(\mathbb{R}, +)$([[number-groups|수로 이루어진 군]]의 (2))에서 그 항목의 합 기호로 쓴 합과 같은 실수이다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field; the conjugate, the modulus, and integer powers are those of the corresponding entries. The finite sums $\sum_{k=m}^{n}$ of complex numbers and the sums $\sum_{k=0}^{K}$ from $0$ are those of the entry on finite sums of complex numbers, and finite sums of real numbers are those of the entries on finite sums of reals and on series indexed from zero. Continuity, integrals, and derivatives of functions are those of the entries on continuity of complex operations, on the integral of a complex-valued function, and on derivatives of complex-valued functions of a real variable.

**Symmetric finite sums.** Let $N$ be an integer with $N \ge 0$, and suppose that for each integer $n$ with $-N \le n \le N$ a complex number $z_n$ is determined, as an expression in $n$ or by objects already defined. If $1 \le k \le N$ then $-N \le -k < 0 < k \le N$, so $z_k + z_{-k}$ is a complex number determined for $1 \le k \le N$. The complex number
$$
\sum_{n=-N}^{N} z_n = z_0 + \sum_{k=1}^{N} (z_k + z_{-k})
$$
is called the **symmetric finite sum** of the $z_n$ from $n = -N$ to $N$. The sum on the right is a finite sum of complex numbers, and it is the empty sum when $N = 0$. If all terms are real numbers $x_n$, the real number $\sum_{n=-N}^{N} x_n = x_0 + \sum_{k=1}^{N} (x_k + x_{-k})$, whose right-hand side is read as a finite sum of real numbers, is also called a symmetric finite sum. That the two agree is item (2) below. The index of summation is a name used only inside the symbol, and we do not use $i$ for it, to avoid a clash with the imaginary unit. A summation symbol $\sum_{n=-N}^{N}$ with a negative lower limit also has a meaning as a sum in the additive group $(\mathbb{C}, +)$ or $(\mathbb{R}, +)$ in the sense of the entry on finite sums in a ring, but by item (12) below it is the same number as the symmetric finite sum of this definition.

The following hold. Below, $N$, $M$ are integers with $N, M \ge 0$, $z_n$, $w_n$ are complex numbers determined for the indices $n$ occurring in the formulas, $x_n$, $y_n$ are real numbers, and $c$ is a complex number.

1. (Small case and one step) If $N = 0$ then $\sum_{n=-N}^{N} z_n = z_0$, and
   $$
   \begin{aligned}
   \sum_{n=-(N+1)}^{N+1} z_n &= \sum_{n=-N}^{N} z_n \\
   &\quad + z_{N+1} + z_{-(N+1)}.
   \end{aligned}
   $$
   If $z_n = w_n$ for all $n$ with $-N \le n \le N$, then $\sum_{n=-N}^{N} z_n = \sum_{n=-N}^{N} w_n$. The same holds for symmetric finite sums of real numbers.
2. (Real part, imaginary part, conjugate, real numbers) $\operatorname{Re} \sum_{n=-N}^{N} z_n = \sum_{n=-N}^{N} \operatorname{Re} z_n$ and $\operatorname{Im} \sum_{n=-N}^{N} z_n = \sum_{n=-N}^{N} \operatorname{Im} z_n$ (the right-hand sides are symmetric finite sums of real numbers), and $\overline{\sum_{n=-N}^{N} z_n} = \sum_{n=-N}^{N} \overline{z_n}$. Moreover $\sum_{n=-N}^{N} \iota(x_n) = \iota\bigl(\sum_{n=-N}^{N} x_n\bigr)$.
3. (Linearity)
   $$
   \begin{aligned}
   &\sum_{n=-N}^{N} (c\,z_n + w_n) \\
   &\quad = c \sum_{n=-N}^{N} z_n + \sum_{n=-N}^{N} w_n, \\
   &\sum_{n=-N}^{N} (z_n - w_n) \\
   &\quad = \sum_{n=-N}^{N} z_n - \sum_{n=-N}^{N} w_n,
   \end{aligned}
   $$
   and a sum all of whose terms equal $c$ is $\sum_{n=-N}^{N} c = (2N + 1)c$. The same holds for symmetric finite sums of real numbers.
4. (Order and modulus)
   - (i) If $x_n \le y_n$ for all $n$ with $-N \le n \le N$, then $\sum_{n=-N}^{N} x_n \le \sum_{n=-N}^{N} y_n$. If $0 \le x_n$ for all $n$, then $0 \le \sum_{n=-N}^{N} x_n$.
   - (ii) If $N \le M$ and $0 \le x_n$ for all $n$ with $-M \le n \le M$, then $\sum_{n=-N}^{N} x_n \le \sum_{n=-M}^{M} x_n$.
   - (iii) $\bigl|\sum_{n=-N}^{N} z_n\bigr| \le \sum_{n=-N}^{N} |z_n|$. The right-hand side is a symmetric finite sum of real numbers.
5. (Reversing the index) If $-N \le n \le N$ then $-N \le -n \le N$, so $z_{-n}$ is a complex number determined for $-N \le n \le N$, and
   $$
   \sum_{n=-N}^{N} z_{-n} = \sum_{n=-N}^{N} z_n.
   $$
6. (Padding with zeros) If $N \le M$, $z_n$ is determined for each integer $n$ with $-M \le n \le M$, and $z_n = 0$ for all $n$ with $N < |n| \le M$, then $\sum_{n=-M}^{M} z_n = \sum_{n=-N}^{N} z_n$. In particular, if $z_n$ determined for $-N \le n \le N$ is set to $0$ for $N < |n| \le M$, the sum of these terms from $-M$ to $M$ equals $\sum_{n=-N}^{N} z_n$.
7. (Splitting into nonnegative and negative indices)
   $$
   \sum_{n=-N}^{N} z_n = \sum_{n=0}^{N} z_n + \sum_{n=1}^{N} z_{-n}.
   $$
8. (Telescoping sums) If $z_n$ is determined for each integer $n$ with $-N \le n \le N + 1$, then
   $$
   \sum_{n=-N}^{N} (z_{n+1} - z_n) = z_{N+1} - z_{-N}.
   $$
9. (Geometric sums)
   - (i) If $w$ is a nonzero complex number, then
     $$
     \begin{aligned}
     &(w - 1) \sum_{n=-N}^{N} w^n \\
     &\quad = w^{N+1} - w^{-N}.
     \end{aligned}
     $$
     Hence if $w \ne 1$ then $\sum_{n=-N}^{N} w^n = (w^{N+1} - w^{-N})/(w - 1)$, and if $w = 1$ then $\sum_{n=-N}^{N} w^n = 2N + 1$.
   - (ii) For a real number $t$ we have $\exp(int) = \exp(it)^n$ for every integer $n$, and
     $$
     \begin{aligned}
     &(\exp(it) - 1) \\
     &\quad \cdot \sum_{n=-N}^{N} \exp(int) \\
     &= \exp(i(N + 1)t) \\
     &\quad - \exp(-iNt).
     \end{aligned}
     $$
     Here $int$ means $i\,\iota(n)\,\iota(t)$.
10. (Interchanging finite double sums)
    - (i) If $m$, $q$ are integers with $1 \le m$ and $m - 1 \le q$, and a complex number $z_{n, k}$ is determined for each pair of integers $(n, k)$ with $-N \le n \le N$ and $m \le k \le q$, then
      $$
      \begin{aligned}
      &\sum_{n=-N}^{N} \sum_{k=m}^{q} z_{n, k} \\
      &\quad = \sum_{k=m}^{q} \sum_{n=-N}^{N} z_{n, k}.
      \end{aligned}
      $$
      The same holds with $\sum_{k=0}^{K}$ for an integer $K \ge -1$ and $0 \le k \le K$.
    - (ii) If a complex number $z_{j, n}$ is determined for each pair of integers $(j, n)$ with $-M \le j \le M$ and $-N \le n \le N$, then
      $$
      \begin{aligned}
      &\sum_{j=-M}^{M} \sum_{n=-N}^{N} z_{j, n} \\
      &\quad = \sum_{n=-N}^{N} \sum_{j=-M}^{M} z_{j, n}.
      \end{aligned}
      $$
11. (Sums of functions) Let $S \subseteq \mathbb{R}$, and suppose that for each integer $n$ with $-N \le n \le N$ a function $g_n : S \to \mathbb{C}$ is given. By item (1) of the recursion theorem there is a function $G : S \to \mathbb{C}$ whose value at $x$ is $\sum_{n=-N}^{N} g_n(x)$. Give $S$ the subspace topology of $\mathbb{R}$.
    - (i) If every $g_n$ is continuous, then $G$ is continuous.
    - (ii) If $[a, b] \subseteq S$ ($a < b$) and every $g_n$ is integrable on $[a, b]$, then $G$ is integrable on $[a, b]$ and $\int_a^b G = \sum_{n=-N}^{N} \int_a^b g_n$.
    - (iii) Let $S$ be an interval and $c \in S$. If every $g_n$ is differentiable at $c$, then $G$ is differentiable at $c$ and $G'(c) = \sum_{n=-N}^{N} g_n'(c)$. If every $g_n$ is continuously differentiable, then $G$ is continuously differentiable.
12. (Agreement with finite sums in a ring) Since $\mathbb{C}$ is a field, $(\mathbb{C}, +)$ is an abelian group written additively. The finite sum of the $z_n$ from $n = -N$ to $N$ (starting index $-N$, final index $N$) written with the summation symbol of the entry on finite sums in a ring in this group is the same complex number as the symmetric finite sum $\sum_{n=-N}^{N} z_n$ of this entry. Likewise, the symmetric finite sum of real numbers $x_n$ is the same real number as the sum written with that symbol in the additive group $(\mathbb{R}, +)$.
:::

## 직관

푸리에 급수의 부분합은 $\exp(inx)$를 $n = -N$부터 $N$까지 더한 것입니다. [[complex-finite-sum|복소수의 유한 합]]은 첨자가 $1$ 이상인 것만 있으므로, 음의 첨자를 쓰는 합을 이 항목에서 따로 정합니다. [[finite-sums-in-a-ring|환의 유한 합]]은 시작 번호가 음수여도 되지만, 그렇게 읽어도 같은 수라는 것이 (12)입니다. 이 항목은 가운데 항 $z_0$에서 시작해 바깥으로 한 쌍씩 $z_k + z_{-k}$를 더해 가는 방식으로 정합니다. 이렇게 정하면 $N$을 하나 늘릴 때 양 끝에 두 항이 붙는다는 것이 바로 보이고((1)), $n$과 $-n$을 바꾸어도 쌍이 그대로이므로 (5)가 성립합니다.

나머지 성질은 모두 유한 합의 성질을 쌍마다 쓴 것입니다. 특히 (6)은 차수가 다른 두 합을 비교할 때 짧은 쪽에 $0$을 채워 같은 범위로 맞추는 것이고, (10)은 두 겹의 유한 합에서 더하는 순서를 바꾸어도 된다는 것입니다. 유한 개를 더하는 것이므로 순서를 바꾸는 데 수렴 조건이 필요하지 않습니다.

(9)의 (ii)에서 $t = 0$이면 $\exp(it) - 1 = 0$이므로 양변이 모두 $0$이고, 합 자체는 (9)의 (i)의 $w = 1$인 경우로 $2N + 1$입니다. 그래서 등비합의 나눗셈 꼴은 $\exp(it) \ne 1$일 때만 씁니다.

## 증명

:::idea
정의를 펼쳐 복소수의 유한 합의 성질을 쌍 $z_k + z_{-k}$에 쓰거나, $N$에 대한 귀납법으로 (1)의 한 단계를 되풀이한다.
:::

:::hint
(10)의 (ii)는 바깥 합을 정의대로 펼친 다음 (10)의 (i)을 쓰면 됩니다.
:::

:::proof
"유한 합 (n)"은 [[complex-finite-sum|복소수의 유한 합]]의 번호이고, 실수의 유한 합에서는 [[finite-sum-of-reals|실수의 유한 합]] 항목과 [[linearity-and-order-of-finite-sums]]의 같은 내용의 번호를 쓴다. 체의 계산은 [[complex-field]]의 (1)이다. 여러 번 귀납법을 쓰는 곳은 [[mathematical-induction|수학적 귀납법]]을 $0$ 이상인 정수 $N$에 대해 쓴 것이다.

**1의 증명.** $N = 0$이면 $\sum_{k=1}^{0}$은 빈 합이므로(유한 합 (2)) 합은 $z_0$이다. 유한 합 (2)에 의해 $\sum_{k=1}^{N+1} (z_k + z_{-k}) = \sum_{k=1}^{N} (z_k + z_{-k}) + (z_{N+1} + z_{-(N+1)})$이므로 정의의 양변에 $z_0$을 더하면 한 단계의 식이 된다. 항이 같으면 $z_0 = w_0$이고 쌍 $z_k + z_{-k} = w_k + w_{-k}$가 같으므로 유한 합 (1)에 의해 합이 같다. 실수에서도 [[finite-sum-of-reals]]의 (2)–(4)로 같다.

**2의 증명.** [[complex-number]]의 (2)에 의해 합의 실수부는 실수부의 합이므로
$$
\begin{aligned}
&\operatorname{Re} \sum_{n=-N}^{N} z_n \\
&\quad = \operatorname{Re} z_0 + \sum_{k=1}^{N} \operatorname{Re}(z_k + z_{-k}) \\
&\quad = \operatorname{Re} z_0 + \sum_{k=1}^{N} (\operatorname{Re} z_k + \operatorname{Re} z_{-k})
\end{aligned}
$$
이고(첫 등식에 유한 합 (1)), 이것이 실수의 양쪽 유한 합이다. 허수부도 같다. 켤레는 [[complex-conjugate]]의 (2)와 유한 합 (5)로 같은 계산이다. $\iota$는 [[complex-field]]의 (2)에 의해 덧셈을 지키므로 $\iota(x_0 + \sum_k (x_k + x_{-k})) = \iota(x_0) + \sum_k (\iota(x_k) + \iota(x_{-k}))$이고(유한 합 (6)), 이것이 왼쪽이다.

**3의 증명.** 쌍마다 $(c z_k + w_k) + (c z_{-k} + w_{-k}) = c(z_k + z_{-k}) + (w_k + w_{-k})$이므로 유한 합 (1), (4)에 의해
$$
\begin{aligned}
&\sum_{n=-N}^{N} (c\,z_n + w_n) \\
&\quad = c z_0 + w_0 + c\sum_{k=1}^{N} (z_k + z_{-k}) \\
&\qquad + \sum_{k=1}^{N} (w_k + w_{-k})
\end{aligned}
$$
이고, 이것을 묶으면 오른쪽이 된다. 차도 같다. 모든 항이 $c$이면 쌍은 $2c$이고 유한 합 (4)의 상수의 합으로 $c + N(2c) = (2N + 1)c$이다. 실수에서는 [[linearity-and-order-of-finite-sums]]의 (1), (2)로 같다.

**4의 증명.** (i) 쌍마다 $x_k + x_{-k} \le y_k + y_{-k}$이므로([[order-properties-of-reals|실수의 순서의 성질]]) [[linearity-and-order-of-finite-sums]]의 (3)에 의해 쌍의 합이 비교되고, $x_0 \le y_0$을 더하면 된다. 둘째 문장은 $y_n = 0$으로 두고 (3)의 상수의 합 $0$을 쓴다. (ii) $M$에 대한 귀납법이다. $M = N$이면 같다. $M$에서 성립하고 $M + 1$까지 $0 \le x_n$이면, (1)에 의해 $\sum_{-(M+1)}^{M+1} x_n = \sum_{-M}^{M} x_n + x_{M+1} + x_{-(M+1)} \ge \sum_{-M}^{M} x_n \ge \sum_{-N}^{N} x_n$이다. (iii) 유한 합 (7)과 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해
$$
\begin{aligned}
\Bigl|\sum_{n=-N}^{N} z_n\Bigr| &\le |z_0| + \sum_{k=1}^{N} |z_k + z_{-k}| \\
&\le |z_0| + \sum_{k=1}^{N} (|z_k| + |z_{-k}|)
\end{aligned}
$$
이고(둘째 부등식에 [[linearity-and-order-of-finite-sums]]의 (3)), 오른쪽이 $\sum_{n=-N}^{N} |z_n|$이다.

**5의 증명.** $-0 = 0$이므로 왼쪽의 정의는 $z_0 + \sum_{k=1}^{N} (z_{-k} + z_{k})$이고, 쌍마다 $z_{-k} + z_k = z_k + z_{-k}$이므로 유한 합 (1)에 의해 오른쪽과 같다.

**6의 증명.** $M$에 대한 귀납법이다. $M = N$이면 같다. $M$에서 성립하고 $N < M + 1$이면, (1)과 $z_{M+1} = z_{-(M+1)} = 0$에 의해 $\sum_{-(M+1)}^{M+1} z_n = \sum_{-M}^{M} z_n + 0 + 0 = \sum_{-N}^{N} z_n$이다. 둘째 문장은 첫째 문장이다.

**7의 증명.** 유한 합 (8)에 의해 $N \ge 0$이면 $\sum_{n=0}^{N} z_n = z_0 + \sum_{n=1}^{N} z_n$이고, 유한 합 (4)에 의해 $\sum_{n=1}^{N} z_n + \sum_{n=1}^{N} z_{-n} = \sum_{n=1}^{N} (z_n + z_{-n})$이다. 둘을 더하면 정의의 오른쪽이다.

**8의 증명.** $N$에 대한 귀납법이다. $N = 0$이면 (1)에 의해 왼쪽은 $z_1 - z_0$이다. $N$에서 성립한다고 하고 $-(N + 1) \le n \le N + 2$에서 $z_n$이 정해져 있다고 하자. (1)과 귀납 가정에 의해 $N + 1$의 합은
$$
\begin{aligned}
&(z_{N+1} - z_{-N}) + (z_{N+2} - z_{N+1}) \\
&\quad + (z_{-N} - z_{-(N+1)}) \\
&\quad = z_{N+2} - z_{-(N+1)}
\end{aligned}
$$
이다.

**9의 증명.** (i) [[power-of-a-complex-number|복소수의 거듭제곱]]의 (2)에 의해 모든 정수 $n$에서 $w^{n+1} = w^n w$이므로 $(w - 1)w^n = w^{n+1} - w^n$이다. (3)과 (8)에 의해 $(w - 1)\sum_{n=-N}^{N} w^n = \sum_{n=-N}^{N} (w^{n+1} - w^n) = w^{N+1} - w^{-N}$이다. $w \ne 1$이면 양변을 $w - 1$로 나눈다. $w = 1$이면 모든 정수 $n$에서 $1^n = 1$이므로($n \ge 0$이면 같은 항목의 (3)의 (i), $n < 0$이면 음의 지수의 정의와 $1^{-1} = 1$에 의해 $1^n = 1^{-n} = 1$) (3)의 상수의 합으로 $2N + 1$이다. (ii) [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)을 $z = it$에 쓰면 $\exp(int) = \exp(\iota(n) \cdot it) = \exp(it)^n$이고, 같은 항목의 (2)에 의해 $\exp(it) \ne 0$이다. (i)을 $w = \exp(it)$에 쓰고 $\exp(it)^{N+1} = \exp(i(N + 1)t)$, $\exp(it)^{-N} = \exp(-iNt)$를 쓴다.

**10의 증명.** (i) $q$에 대한 귀납법이다. $q = m - 1$이면 안쪽 합이 모두 빈 합 $0$이고, (3)에 의해 $\sum_{n=-N}^{N} 0 = 0$이므로 양변이 $0$이다. $q$에서 성립하면, 유한 합 (2)로 안쪽 합을 $\sum_{k=m}^{q} z_{n, k} + z_{n, q+1}$로 쓰고 (1), (3)에 의해
$$
\begin{aligned}
&\sum_{n=-N}^{N} \sum_{k=m}^{q+1} z_{n, k} \\
&\quad = \sum_{n=-N}^{N} \sum_{k=m}^{q} z_{n, k} + \sum_{n=-N}^{N} z_{n, q+1} \\
&\quad = \sum_{k=m}^{q} \sum_{n=-N}^{N} z_{n, k} + \sum_{n=-N}^{N} z_{n, q+1}
\end{aligned}
$$
이며, 유한 합 (2)에 의해 이것은 $\sum_{k=m}^{q+1} \sum_{n=-N}^{N} z_{n, k}$이다. $0$부터의 합은 정의에 의해 $\sum_{k=0}^{K} z_{n, k} = \sum_{j=1}^{K+1} z_{n, j-1}$이므로 앞의 경우에서 나온다.

(ii) 정의와 (1)에 의해 왼쪽은
$$
\begin{aligned}
&\sum_{n=-N}^{N} z_{0, n} \\
&\quad + \sum_{k=1}^{M} \Bigl(\sum_{n=-N}^{N} z_{k, n} + \sum_{n=-N}^{N} z_{-k, n}\Bigr) \\
&= \sum_{n=-N}^{N} z_{0, n} \\
&\quad + \sum_{k=1}^{M} \sum_{n=-N}^{N} (z_{k, n} + z_{-k, n})
\end{aligned}
$$
이다(둘째 줄에 (3)과 유한 합 (1)). (i)을 $m = 1$, $q = M$으로 쓰면 둘째 항은 $\sum_{n=-N}^{N} \sum_{k=1}^{M} (z_{k, n} + z_{-k, n})$이고, (3)으로 첫째 항과 합치면 $\sum_{n=-N}^{N} \bigl(z_{0, n} + \sum_{k=1}^{M} (z_{k, n} + z_{-k, n})\bigr)$이다. 안쪽이 정의에 의해 $\sum_{j=-M}^{M} z_{j, n}$이다.

**11의 증명.** $N$에 대한 귀납법이다. $N = 0$이면 $G = g_0$이다. $N$에서 성립한다고 하고 $N + 1$까지의 $g_n$을 생각하자. $G_N$을 $N$까지의 합의 함수라 하면 (1)에 의해 모든 $x$에서 $G_{N+1}(x) = G_N(x) + g_{N+1}(x) + g_{-(N+1)}(x)$이므로 $G_{N+1} = G_N + g_{N+1} + g_{-(N+1)}$이다. (i)은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)으로 합이 연속이다. (ii)는 $[a, b]$로 제한한 함수에 [[properties-of-integral-of-complex-valued-function]]의 (1)을 쓰면 합이 적분가능하고 적분이 합이며, (1)의 한 단계로 $\int_a^b G_{N+1} = \sum_{-N}^{N} \int_a^b g_n + \int_a^b g_{N+1} + \int_a^b g_{-(N+1)} = \sum_{-(N+1)}^{N+1} \int_a^b g_n$이다. (iii)은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (4)로 같은 계산이다.

**12의 증명.** 이 증명에서 "환의 합 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호이고, $R_K$는 $(\mathbb{C}, +)$에서 그 항목의 합 기호로 쓴 $z_n$의 $n = -K$부터 $K$까지의 합이다. $0 \le K \le N$인 정수 $K$에 대해 $R_K = \sum_{n=-K}^{K} z_n$(양쪽 유한 합)임을 $K$에 대한 귀납법으로 보인다. $K = 0$이면 환의 합 (1)에 의해 $R_0 = z_0$이고, (1)에 의해 양쪽 유한 합도 $z_0$이다. $K + 1 \le N$이고 $K$에서 성립한다고 하자. $-(K+1) \le K + 1$이므로 환의 합 (2)의 둘째 문장에 의해 $R_{K+1}$은 $z_{-(K+1)}$에 시작 번호 $-K$, 끝 번호 $K + 1$인 합을 더한 것이고, $-K - 1 \le K$이므로 환의 합 (2)의 첫째 문장에 의해 그 합은 $R_K + z_{K+1}$이다. 덧셈의 교환법칙과 결합법칙([[complex-field]]의 (1))으로
$$
\begin{aligned}
R_{K+1} &= z_{-(K+1)} + (R_K + z_{K+1}) \\
&= R_K + z_{K+1} + z_{-(K+1)}
\end{aligned}
$$
이다. 귀납 가정과 (1)의 한 단계에 의해 이것은 $\sum_{n=-(K+1)}^{K+1} z_n$이다. $K = N$이면 주장이다. 실수에서는 같은 논증을 $(\mathbb{R}, +)$와 실수의 양쪽 유한 합의 (1), [[real-number-arithmetic]]의 교환법칙과 결합법칙으로 한다. $\blacksquare$
:::

## 예시와 반례

:::example[N = 2 인 합을 직접 펼치기]
$z_n = n^2 + in$으로 두면
$$
\begin{aligned}
\sum_{n=-2}^{2} z_n &= z_0 + (z_1 + z_{-1}) \\
&\quad + (z_2 + z_{-2}) \\
&= 0 + (1 + i + 1 - i) \\
&\quad + (4 + 2i + 4 - 2i) = 10
\end{aligned}
$$
입니다. 허수부의 합 $\sum_{n=-2}^{2} n$은 쌍마다 $k + (-k) = 0$이므로 $0$이고, 실수부의 합은 $0 + 2 + 8 = 10$입니다.
:::

:::example[exp(int) 의 합을 t = π 에서]
$t = \pi$이면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(i\pi) = -1$이므로 (9)의 (ii)에서 $\exp(in\pi) = (-1)^n$입니다. (9)의 (i)을 $w = -1$에 쓰면 $(-2)\sum_{n=-N}^{N} (-1)^n = (-1)^{N+1} - (-1)^{-N} = (-1)^{N+1} - (-1)^{N} = -2(-1)^N$이므로 $\sum_{n=-N}^{N} (-1)^n = (-1)^N$입니다. $N = 1$이면 $-1 + 1 - 1 = -1$이고 맞습니다.
:::

## 확인 질문

:::check[$\sum_{n=-3}^{3} n^3$은?]
$0$입니다. 쌍마다 $k^3 + (-k)^3 = 0$이고 $0^3 = 0$입니다.
:::

:::check[$z_n = 5$가 $|n| \le 1$이고 $z_n = 0$이 $2 \le |n| \le 4$일 때 $\sum_{n=-4}^{4} z_n$은?]
(6)에 의해 $\sum_{n=-1}^{1} z_n$과 같고, (3)에 의해 $(2 \cdot 1 + 1) \cdot 5 = 15$입니다.
:::
