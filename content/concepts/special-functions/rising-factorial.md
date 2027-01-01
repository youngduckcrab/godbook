---
title: 올림 계승
title_en: The Rising Factorial
aliases: [포흐하머 기호, 상승 계승, "Pochhammer symbol", "rising factorial", "shifted factorial"]
kind: definition
field: special-functions
msc: ["33B15", "05A10"]
level: undergrad
summary: "복소수 a 에서 시작해 1 씩 늘려 가며 n 개를 곱한 a(a + 1)⋯(a + n − 1) 을 정의한다. 감마함수의 몫으로 쓰는 식, 0 이 되는 경우, 두 배 길이를 반씩 나누는 식, 일반화한 이항계수와의 관계를 보이고, n 이 커질 때 두 올림 계승의 몫이 n 의 거듭제곱처럼 움직인다는 것을 증명한다."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-factor-theorem, complex-power-of-a-positive-real, factorial-from-zero, gamma-limit-product, extended-gamma-function, zeros-of-reciprocal-gamma, binomial-series, convergence-of-complex-sequences, limit-laws-for-complex-sequences, basic-limits, gamma-of-one-half]
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 1절 The gamma and beta functions, 정의 9.1 과 식 (9.1), (9.4), p.115; 2절 Hypergeometric series, 식 (9.33), p.123; 9장 연습문제 3, p.138; 4절, 정리 9.14 의 증명 가운데의 등식, p.133; 5절 Binomial sums, p.134"
    checked: original
    note: "출처는 이 곱을 (a)_n 으로 쓴다. (9.4)가 (2)의 몫의 식이고, 출처는 그것을 점화식 Γ(z + 1) = zΓ(z) 에서 얻는다. (9.1)은 감마함수를 n! n^(z − 1)/(z)_n 의 극한으로 정의하는 식이다. 이 항목의 (6)은 길이가 n + 1 인 올림 계승으로 쓰고, 그 역수의 극한을 말한다. (9.33)은 두 올림 계승의 몫이 n 의 거듭제곱에 가까워진다는 것을 (9.1)에서 읽는다. (7)의 극한이 그것에 대응한다. 연습문제 3 의 도움말이 (4)에 해당하는 등식을 배가 공식의 증명에 쓴다. p.133 의 (−1)^j n!/(n − j)! = (−n)_j 가 (3)에, p.134 의 이항계수를 (−1)^n (−α)_n/n! 로 쓰는 식이 (5)에 대응한다."
  - ref: mathlib4-special-functions
    loc: "Complex.Gamma_add_nat_div_Gamma_eq, Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean:473"
    checked: original
    note: "출처는 올림 계승을 ascPochhammer 라는 다항식의 값으로 쓰고, 0 이하의 정수가 아닌 z 에서 Γ(z + n)/Γ(z) 가 그 값이라는 것을 n 에 대한 귀납법으로 증명한다. (2)의 앞부분이다. 이 항목은 감마함수의 연장 항목의 관계식을 쓴다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장 둘, 표시말이 제목과 다른 링크 다섯, 빠진 근거와 연습문제와의 겹침 메모를 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소수의 열의 곱과 빈 곱은 [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 것이다. 양수의 복소 거듭제곱은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], 계승은 [[factorial-from-zero|0부터의 계승]], 일반화한 이항계수 $\binom{\alpha}{n}$은 [[binomial-series|이항급수]]의 것이다. 함수 $\mathsf{G}_n$과 정함수 $\mathsf{G}$, 상수 $M_R$은 [[gamma-limit-product|감마함수의 역수를 만드는 극한]], $0$ 이하의 정수를 뺀 복소평면 $P$와 그 위의 $\Gamma$는 [[extended-gamma-function|감마함수의 연장과 극]], 복소수열의 극한은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 것이다.

**올림 계승.** 복소수 $a$와 $0$ 이상인 정수 $n$에 대하여, $k$번째 항이 $a + k - 1$인 길이 $n$인 열의 곱을
$$
a^{\overline{n}} = a(a + 1) \cdots (a + n - 1)
$$
로 쓰고, $a$에서 시작하는 길이 $n$인 **올림 계승**(rising factorial)이라 한다. $n = 0$이면 빈 곱이므로 $a^{\overline{0}} = 1$이고, $a^{\overline{1}} = a$이다. $n$ 위의 막대는 이 기호의 일부이고 켤레를 뜻하지 않는다.

다음이 성립한다. 아래에서 $a$, $b$는 복소수이고 $m$, $n$은 $0$ 이상인 정수이다.

1. (이어 붙이기) $a^{\overline{m+n}} = a^{\overline{m}}\,(a + m)^{\overline{n}}$이다. 특히
   $$
   \begin{aligned}
   a^{\overline{n+1}} &= a^{\overline{n}}\,(a + n) \\
   &= a\,(a + 1)^{\overline{n}}
   \end{aligned}
   $$
   이다. 또 $1^{\overline{n}} = n!$이다.
2. (**감마함수와의 관계**) $\mathsf{G}(a) = a^{\overline{n}}\,\mathsf{G}(a + n)$이다. $a \in P$이면 $a + n \in P$이고
   $$
   a^{\overline{n}} = \frac{\Gamma(a + n)}{\Gamma(a)}
   $$
   이다.
3. (**$0$이 되는 경우**) $a^{\overline{n}} = 0$인 것은 정확히 $a = -j$이고 $0 \le j < n$인 정수 $j$가 있을 때이다. 특히 $a \in P$이면 모든 $n$에서 $a^{\overline{n}} \ne 0$이다. 또 $n \le m$이면
   $$
   (-m)^{\overline{n}} = (-1)^n\,\frac{m!}{(m - n)!}
   $$
   이고, $n > m$이면 $(-m)^{\overline{n}} = 0$이다.
4. (두 배의 길이)
   $$
   a^{\overline{2n}} = 4^n \Bigl(\frac{a}{2}\Bigr)^{\overline{n}} \Bigl(\frac{a + 1}{2}\Bigr)^{\overline{n}}
   $$
   이다.
5. (이항계수) $\alpha$가 실수이면
   $$
   \binom{\alpha}{n} = (-1)^n\,\frac{(-\alpha)^{\overline{n}}}{n!}
   $$
   이다.
6. (**$n$이 커질 때**) $n$이 자연수이면
   $$
   \mathsf{G}_n(a) = \frac{a^{\overline{n+1}}}{n!\,n^a}
   $$
   이다. 따라서 $n$번째 항이 오른쪽인 복소수열은 $\mathsf{G}(a)$로 수렴한다. 또 $R$이 $0$ 이상인 실수이고 $|a| \le R$이면 모든 자연수 $n$에서
   $$
   \bigl|a^{\overline{n+1}}\bigr| \le M_R\,n!\,n^{\operatorname{Re} a}
   $$
   이다.
7. (**두 올림 계승의 몫**) $b \in P$라 하자. 그러면
   $$
   \lim_{n \to \infty} \frac{a^{\overline{n}}}{b^{\overline{n}}}\,n^{b - a} = \Gamma(b)\,\mathsf{G}(a)
   $$
   이다. 따라서 $a$와 $b$로 정해지는 실수 $C$가 있어 모든 자연수 $n$에서
   $$
   \Bigl|\frac{a^{\overline{n}}}{b^{\overline{n}}}\Bigr| \le C\,n^{\operatorname{Re}(a - b)}
   $$
   이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, the absolute value that of the entry on the modulus, and products of lists of complex numbers and the empty product those of the entry on the complex factor theorem and factorization. Complex powers of positive numbers are those of the entry on complex powers of a positive real, factorials those of the entry on factorials from zero, and the generalized binomial coefficients $\binom{\alpha}{n}$ those of the entry on the binomial series. The functions $\mathsf{G}_n$, the entire function $\mathsf{G}$ and the constant $M_R$ are those of the entry on the limit giving the reciprocal of the gamma function, the complex plane $P$ without the integers at most $0$ and $\Gamma$ on it those of the entry on the extension of the gamma function and its poles, and limits of complex sequences those of the entry on the convergence of complex sequences.

**Rising factorial.** For a complex number $a$ and an integer $n$ at least $0$, we write the product of the list of length $n$ whose $k$th term is $a + k - 1$ as
$$
a^{\overline{n}} = a(a + 1) \cdots (a + n - 1)
$$
and call it the rising factorial of length $n$ starting at $a$. If $n = 0$ it is the empty product, so $a^{\overline{0}} = 1$, and $a^{\overline{1}} = a$. The bar over $n$ is part of the symbol and does not mean a conjugate.

The following hold. Below, $a$ and $b$ are complex numbers, and $m$ and $n$ are integers at least $0$.

1. (Joining) $a^{\overline{m+n}} = a^{\overline{m}}\,(a + m)^{\overline{n}}$. In particular
   $$
   \begin{aligned}
   a^{\overline{n+1}} &= a^{\overline{n}}\,(a + n) \\
   &= a\,(a + 1)^{\overline{n}} .
   \end{aligned}
   $$
   Also $1^{\overline{n}} = n!$.
2. (Relation to the gamma function) $\mathsf{G}(a) = a^{\overline{n}}\,\mathsf{G}(a + n)$. If $a \in P$, then $a + n \in P$ and
   $$
   a^{\overline{n}} = \frac{\Gamma(a + n)}{\Gamma(a)} .
   $$
3. (When it is $0$) $a^{\overline{n}} = 0$ exactly when there is an integer $j$ with $a = -j$ and $0 \le j < n$. In particular, if $a \in P$, then $a^{\overline{n}} \ne 0$ for every $n$. Also, if $n \le m$, then
   $$
   (-m)^{\overline{n}} = (-1)^n\,\frac{m!}{(m - n)!} ,
   $$
   and if $n > m$, then $(-m)^{\overline{n}} = 0$.
4. (Twice the length)
   $$
   a^{\overline{2n}} = 4^n \Bigl(\frac{a}{2}\Bigr)^{\overline{n}} \Bigl(\frac{a + 1}{2}\Bigr)^{\overline{n}} .
   $$
5. (Binomial coefficients) If $\alpha$ is a real number, then
   $$
   \binom{\alpha}{n} = (-1)^n\,\frac{(-\alpha)^{\overline{n}}}{n!} .
   $$
6. (For large $n$) If $n$ is a natural number, then
   $$
   \mathsf{G}_n(a) = \frac{a^{\overline{n+1}}}{n!\,n^a} .
   $$
   Hence the complex sequence whose $n$th term is the right-hand side converges to $\mathsf{G}(a)$. Also, if $R$ is a real number at least $0$ and $|a| \le R$, then for every natural number $n$
   $$
   \bigl|a^{\overline{n+1}}\bigr| \le M_R\,n!\,n^{\operatorname{Re} a} .
   $$
7. (Quotient of two rising factorials) Let $b \in P$. Then
   $$
   \lim_{n \to \infty} \frac{a^{\overline{n}}}{b^{\overline{n}}}\,n^{b - a} = \Gamma(b)\,\mathsf{G}(a) .
   $$
   Hence there is a real number $C$ determined by $a$ and $b$ such that for every natural number $n$
   $$
   \Bigl|\frac{a^{\overline{n}}}{b^{\overline{n}}}\Bigr| \le C\,n^{\operatorname{Re}(a - b)} .
   $$
:::

## 직관

계승 $n!$은 $1$에서 시작해 $1$씩 늘려 가며 $n$개를 곱한 것입니다. 시작하는 수를 $1$ 대신 아무 복소수 $a$로 바꾼 것이 올림 계승입니다. 감마함수는 $\Gamma(a + 1) = a\,\Gamma(a)$를 만족하므로, $a$에서 $a + n$까지 한 칸씩 올라갈 때마다 인수가 하나씩 붙습니다. 그 인수들을 모은 것이 $a^{\overline{n}}$이고, (2)는 이것을 적은 것입니다.

감마함수의 몫은 $a$가 $0$ 이하의 정수일 때 뜻이 없지만 올림 계승은 그때에도 정해집니다. $a = -m$에서 시작하면 $m$걸음 뒤에 $0$을 만나고, 그 뒤로는 곱이 계속 $0$입니다. 올림 계승을 계수에 쓰는 급수가 이런 $a$에서 유한 합으로 끝나는 까닭이 이것입니다.

$a$가 $0$ 이하의 정수가 아니면 $a^{\overline{n}}$은 $n$이 클 때 계승처럼 빠르게 커집니다. 그러나 같은 길이의 두 올림 계승을 나누면 계승의 크기는 지워지고 $n^{a-b}$만 남습니다. (7)이 이것을 말합니다.

책에 따라 표기가 다릅니다. 초기하급수를 다루는 책은 흔히 $(a)_n$으로 쓰고 포흐하머 기호라 부릅니다. 조합론에서는 같은 기호 $(a)_n$을 $a(a - 1) \cdots (a - n + 1)$의 뜻으로 쓰기도 하므로, 이 사이트는 올라간다는 것이 눈에 보이는 $a^{\overline{n}}$을 씁니다.

## 성질의 증명

:::proof
**1의 증명.** $n$에 대한 귀납법을 쓴다. $n = 0$이면 두 쪽이 모두 $a^{\overline{m}}$이다. $n$에서 성립하면 [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (1)의 (i)에 의해
$$
\begin{aligned}
a^{\overline{m+n+1}} &= a^{\overline{m+n}}\,(a + m + n) \\
&= a^{\overline{m}}\,(a + m)^{\overline{n}} \\
&\qquad \cdot \bigl((a + m) + n\bigr) \\
&= a^{\overline{m}}\,(a + m)^{\overline{n+1}}
\end{aligned}
$$
이다. $a^{\overline{n+1}}$의 두 식은 $(m, n)$ 자리에 $(n, 1)$과 $(1, n)$을 넣은 것이다. $1^{\overline{0}} = 1 = 0!$이고 $1^{\overline{n+1}} = 1^{\overline{n}}\,(n + 1)$이므로, [[factorial-from-zero|0부터의 계승]]의 (1)과 귀납법에 의해 $1^{\overline{n}} = n!$이다.

**2의 증명.** 첫 등식은 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (4)의 (ii)이고, 둘째 문장은 [[extended-gamma-function|감마함수의 연장과 극]]의 (2)의 (ii)에서 양변을 $\Gamma(a) \ne 0$으로 나눈 것이다.

**3의 증명.** [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (1)의 (ii)에 의해 $a^{\overline{n}} = 0$인 것은 정확히 어떤 $k \in \{1, \dots, n\}$에서 $a + k - 1 = 0$일 때이다. $j = k - 1$로 두면 첫 문장이다. $a \in P$이면 그런 $j$가 없으므로 둘째 문장이 나온다.

$n > m$이면 $j = m$으로 두어 $(-m)^{\overline{n}} = 0$이다. $n \le m$인 경우는 $n$에 대한 귀납법으로 보인다. $n = 0$이면 두 쪽이 모두 $1$이다. $n$에서 성립하고 $n + 1 \le m$이면 (1)에 의해
$$
\begin{aligned}
(-m)^{\overline{n+1}} &= (-1)^n\,\frac{m!}{(m - n)!}\,(-m + n) \\
&= (-1)^{n+1}\,\frac{m!}{(m - n - 1)!}
\end{aligned}
$$
이다. 여기서 $(m - n)! = (m - n - 1)!\,(m - n)$을 썼다.

**4의 증명.** $n$에 대한 귀납법을 쓴다. $n = 0$이면 두 쪽이 모두 $1$이다. $n$에서 $n + 1$로 갈 때 (1)에 의해 왼쪽에는 $(a + 2n)(a + 2n + 1)$이 곱해지고, 오른쪽에는
$$
\begin{aligned}
&4\Bigl(\frac{a}{2} + n\Bigr)\Bigl(\frac{a + 1}{2} + n\Bigr) \\
&\quad = (a + 2n)(a + 2n + 1)
\end{aligned}
$$
이 곱해진다.

**5의 증명.** 오른쪽을 $r_n$이라 하자. $r_0 = 1$이고, (1)에 의해
$$
\begin{aligned}
r_{n+1} &= r_n \cdot (-1) \cdot \frac{-\alpha + n}{n + 1} \\
&= r_n \cdot \frac{\alpha - n}{n + 1}
\end{aligned}
$$
이다. 이것은 [[binomial-series|이항급수]]의 진술에서 $\binom{\alpha}{n}$을 정하는 점화식이므로, 귀납법에 의해 모든 $n$에서 $r_n = \binom{\alpha}{n}$이다.

**6의 증명.** $\mathsf{G}_n$의 정의에서 $a(a + 1) \cdots (a + n) = a^{\overline{n+1}}$이고 $n^{-a} = 1/n^a$이므로 첫 등식이 나온다. 수렴은 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (3)이다. $|a| \le R$이면 같은 항목의 (2)의 (ii)에 의해 $|\mathsf{G}_n(a)| \le M_R$이고, [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)에 의해 $|n^a| = n^{\operatorname{Re} a}$이므로 어림이 나온다.

**7의 증명.** 자연수 $n$에 대하여
$$
c_n = \frac{a^{\overline{n}}}{b^{\overline{n}}}\,n^{b - a}
$$
로 둔다. (3)에 의해 분모는 $0$이 아니다. (1)에 의해 $a^{\overline{n+1}} = a^{\overline{n}}\,(a + n)$이고 $b^{\overline{n+1}} = b^{\overline{n}}\,(b + n)$이며, $b^{\overline{n+1}} \ne 0$이므로 $b + n \ne 0$이고 (6)에 의해 $\mathsf{G}_n(b) \ne 0$이다. (6)의 식을 나누고 $a + n = n\bigl(1 + \frac{a}{n}\bigr)$, $b + n = n\bigl(1 + \frac{b}{n}\bigr)$으로 쓰면
$$
c_n \Bigl(1 + \frac{a}{n}\Bigr) = \frac{\mathsf{G}_n(a)}{\mathsf{G}_n(b)}\Bigl(1 + \frac{b}{n}\Bigr)
$$
이다.

$b \in P$이므로 [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]의 (1)의 (i)에 의해 $\mathsf{G}(b) \ne 0$이다. [[basic-limits|기본적인 극한]]의 (2)와 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2), (5)의 (i), (6)의 (i)에 의해 오른쪽은 $\mathsf{G}(a)/\mathsf{G}(b) = \Gamma(b)\,\mathsf{G}(a)$로 수렴하고, $1 + \frac{a}{n}$은 $1$로 수렴한다. $K$를 $|a|$보다 큰 자연수라 하면 $n > K$에서 $1 + \frac{a}{n} \ne 0$이므로, 같은 항목의 (5)의 (i)을 $K$-꼬리에 쓰면 $(c_n)$의 $K$-꼬리가 $\Gamma(b)\,\mathsf{G}(a)$로 수렴한다. [[convergence-of-complex-sequences|복소수열의 수렴]]의 (1)의 꼴로 보면 $(c_n)$ 자신도 같은 값으로 수렴한다.

같은 항목의 (4)에 의해 수렴하는 복소수열은 유계이므로, 모든 자연수 $n$에서 $|c_n| \le C$인 실수 $C$가 있다. $|n^{b - a}| = n^{\operatorname{Re}(b - a)}$이므로 둘째 어림이 나온다.
:::

## 예시와 반례

:::example[$\frac{1}{2}$에서 시작하는 올림 계승]
(4)에서 $a = 1$로 두면 $(2n)! = 1^{\overline{2n}} = 4^n\,(1/2)^{\overline{n}}\,1^{\overline{n}}$이므로
$$
\Bigl(\frac{1}{2}\Bigr)^{\overline{n}} = \frac{(2n)!}{4^n\,n!}
$$
입니다. $n = 3$이면 왼쪽은 $\frac{1}{2} \cdot \frac{3}{2} \cdot \frac{5}{2} = \frac{15}{8}$이고 오른쪽은 $\frac{720}{64 \cdot 6} = \frac{15}{8}$입니다. $\Gamma(1/2) = \sqrt{\pi}$를 곱하면 (2)에 의해 $\Gamma(n + \frac{1}{2})$이 되고, 이것은 [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (2)와 같은 식입니다.

(7)을 $a = 1/2$, $b = 1$에 쓰면 $\frac{(2n)!}{4^n\,(n!)^2}\sqrt{n}$이 $\Gamma(1)\,\mathsf{G}(1/2) = 1/\sqrt{\pi}$로 수렴한다는 것도 나옵니다.
:::

:::example[$-3$에서 시작하는 올림 계승]
길이 $n = 0, 1, 2, 3, 4$에서 $(-3)^{\overline{n}}$은 차례로 $1$, $-3$, $6$, $-6$, $0$입니다. 넷째 인수가 $-3 + 3 = 0$이므로 $n \ge 4$이면 모두 $0$입니다. (3)의 식으로도 $(-3)^{\overline{2}} = \frac{3!}{1!} = 6$, $(-3)^{\overline{3}} = -\frac{3!}{0!} = -6$입니다. $b \in P$이면 (7)의 극한은 $\Gamma(b)\,\mathsf{G}(-3) = 0$이고, 이 경우 수열의 항이 넷째부터 이미 $0$입니다.
:::

:::counterexample[거듭제곱의 지수법칙을 그대로 쓴 식]
$a^{m+n} = a^m a^n$을 흉내 내어 $a^{\overline{m+n}} = a^{\overline{m}}\,a^{\overline{n}}$이라고 쓰면 틀릴 수 있습니다. $a = 2$, $m = n = 2$이면 왼쪽은 $2 \cdot 3 \cdot 4 \cdot 5 = 120$이고 오른쪽은 $(2 \cdot 3)^2 = 36$입니다. 둘째 곱은 첫째 곱이 끝난 자리 $a + m = 4$에서 시작해야 합니다. $2^{\overline{2}} \cdot 4^{\overline{2}} = 6 \cdot 20 = 120$입니다.
:::

## 확인 질문

:::check[$(-m)^{\overline{n}}$과 이항계수]
$m$이 $0$ 이상인 정수이고 $0 \le n \le m$일 때, (3)과 (5)를 써서 $\binom{m}{n}$을 계승으로 나타내십시오. $n > m$이면 어떻게 됩니까?

**답.** (5)에서 $\alpha = m$으로 두면 $\binom{m}{n} = (-1)^n (-m)^{\overline{n}}/n!$입니다. $n \le m$이면 (3)에 의해
$$
\binom{m}{n} = \frac{m!}{n!\,(m - n)!}
$$
입니다. $n > m$이면 $(-m)^{\overline{n}} = 0$이므로 $\binom{m}{n} = 0$입니다.
:::

:::check[$\frac{a}{a + n}$을 올림 계승의 몫으로]
$a \in P$이고 $n$이 $0$ 이상인 정수일 때 $\dfrac{a^{\overline{n}}}{(a + 1)^{\overline{n}}} = \dfrac{a}{a + n}$임을 보이고, (7)의 극한과 맞는지 확인하십시오.

**답.** (1)에 의해 $a\,(a + 1)^{\overline{n}} = a^{\overline{n}}\,(a + n)$입니다. $a \in P$이면 $a + 1 \in P$이므로 $(a + 1)^{\overline{n}} \ne 0$이고, $a + n \ne 0$이므로 나누면 됩니다. (7)에서 $b = a + 1$로 두면 왼쪽은 $\frac{an}{a + n}$의 극한 $a$이고, 오른쪽은 $\Gamma(a + 1)\,\mathsf{G}(a) = a\,\Gamma(a)\,\mathsf{G}(a) = a$입니다.
:::
