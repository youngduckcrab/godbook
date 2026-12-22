---
title: 양수의 복소 거듭제곱
title_en: Complex Powers of a Positive Real Number
aliases: [양의 실수의 복소수 제곱, 밑이 양수인 복소 거듭제곱, 복소수 지수, complex power with positive base]
kind: definition
field: complex-analysis
msc: ["30", "33B10"]
level: undergrad
summary: "양의 실수 x 와 복소수 s 에 대하여 x 의 s 제곱을 s 에 x 의 자연로그를 곱한 것의 복소 지수함수 값으로 정한 것이다. 지수가 실수이면 실수의 거듭제곱과 같고, 절댓값은 s 의 실수부만으로 정해지며, 지수법칙과 켤레, 코사인과 사인으로 나타낸 꼴이 성립한다."
requires: [natural-logarithm, real-power, exponential-function, complex-number, complex-field, modulus-of-complex-number, complex-conjugate, power-of-a-complex-number, complex-exponential-function, cosine-and-sine, power-of-a-real-number, laws-of-logarithm, periodicity-of-trigonometric-functions]
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "3절 식 (3.1) 뒤의 계산, p.5; Theorem 3.2 의 증명 첫 줄, p.6; 5절 Lemma 5.5 의 증명, p.11"
    checked: original
    note: "출처는 자연수 n 과 복소수 s 의 거듭제곱을 정의하지 않고 |n^s| = |e^{s log n}| = n^{Re s} 라는 계산(p.5)에서 n^s = e^{s log n} 으로 쓴다. 이 항목은 그 식을 양의 실수 밑의 정의로 삼는다. (2)는 이 계산이고, (4)의 실수부 등식은 Lemma 5.5 의 증명(p.11)에서 n^{−(σ+it)} 의 실수부를 구하는 계산이다. 출처의 log, e^z 는 여기의 ln, exp(z) 이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
양의 실수 전체의 집합 $\mathbb{R}_{>0}$과 자연로그 $\ln$은 [[natural-logarithm]], 양수의 실수 거듭제곱 $x^y$는 [[real-power]], 실수의 지수함수는 [[exponential-function]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 켤레는 [[complex-conjugate]], 복소수의 정수 거듭제곱은 [[power-of-a-complex-number]]의 것이다. 복소 지수함수 $\exp : \mathbb{C} \to \mathbb{C}$는 [[complex-exponential-function]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다.

**양수의 복소 거듭제곱.** $x \in \mathbb{R}_{>0}$이고 $s$가 복소수일 때 복소수
$$
x^s = \exp(\iota(\ln x)\, s)
$$
를 $x$의 $s$**제곱**(complex power)이라 한다. $x$를 **밑**, $s$를 **지수**라 한다. 실수를 복소수 자리에 쓰는 약속으로 $x^s = \exp(s \ln x)$로도 쓴다. **이 정의는 밑이 양의 실수일 때만 쓴다.** 밑이 양의 실수가 아닌 복소수이면 [[power-of-a-complex-number]]의 정수 지수의 거듭제곱만 있다.

다음이 성립한다. 아래에서 $x$, $y$는 $\mathbb{R}_{>0}$의 원소, $s$, $w$는 복소수, $u$, $t$, $c$는 실수, $n$은 정수이다.

1. (실수 지수, 정수 지수와의 일치) $x^{\iota(u)} = \iota(x^u)$이다. 오른쪽의 $x^u$는 실수의 거듭제곱이다. $x^{\iota(n)} = \iota(x)^n$이다. 오른쪽은 복소수의 정수 거듭제곱이다. 특히 $x^0 = 1$, $x^1 = \iota(x)$이고 $1^s = 1$이다. 따라서 실수 $u$를 복소수로 읽어 $x^u$라 써도 그 값은 실수의 $x^u$를 옮긴 것과 같다.
2. (절댓값) $x^s \ne 0$이고
   $$
   |x^s| = x^{\operatorname{Re} s}
   $$
   이다. 오른쪽은 실수의 거듭제곱이다. 특히 $|x^{it}| = 1$이다. 또 $1 \le x$이고 $c \le \operatorname{Re} s$이면 $|x^{-s}| \le x^{-c}$이다.
3. (지수법칙)
   - (i) $x^{s + w} = x^s x^w$, $x^{-s} = 1/x^s$, $x^{s - w} = x^s / x^w$이다.
   - (ii) $(xy)^s = x^s y^s$이고 $(x/y)^s = x^s / y^s$이다.
   - (iii) $(x^u)^s = x^{us}$이다. 여기서 $x^u$는 $\mathbb{R}_{>0}$의 원소인 실수의 거듭제곱이고 $us$는 $\iota(u)s$이다.
   - (iv) $(x^s)^n = x^{ns}$이다. 왼쪽은 $0$이 아닌 복소수 $x^s$의 정수 거듭제곱이다.
4. (코사인과 사인)
   $$
   \begin{aligned}
   x^{u + it} &= x^u \bigl(\cos(t \ln x) \\
   &\qquad + i \sin(t \ln x)\bigr)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Re} x^{-(u + it)} = x^{-u} \cos(t \ln x)$이고 $\operatorname{Im} x^{-(u + it)} = -x^{-u} \sin(t \ln x)$이다.
5. (켤레) $\overline{x^s} = x^{\overline{s}}$이다.
6. (지수함수의 값이 밑일 때) $\exp(t)^s = \exp(ts)$이다. 왼쪽의 $\exp(t)$는 $\mathbb{R}_{>0}$의 원소인 실수의 지수함수의 값이고, 오른쪽은 복소 지수함수의 $\iota(t)s$에서의 값이다.
:::

:::english
The set $\mathbb{R}_{>0}$ of positive real numbers and the natural logarithm $\ln$ are those of the entry on the natural logarithm, real powers $x^y$ of positive numbers those of the entry on real powers, and the real exponential function that of the entry on the exponential function. Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$ and the convention of writing a real number in place of a complex number are those of the entry on the field of complex numbers; moduli are those of the entry on the modulus, conjugates those of the entry on complex conjugates, and integer powers of complex numbers those of the entry on powers of a complex number. The complex exponential function $\exp : \mathbb{C} \to \mathbb{C}$ is that of the entry on the complex exponential function, and cosine and sine are those of the entry on cosine and sine.

**Complex powers of a positive number.** For $x \in \mathbb{R}_{>0}$ and a complex number $s$, the complex number
$$
x^s = \exp(\iota(\ln x)\, s)
$$
is called the $s$th **power** of $x$. We call $x$ the **base** and $s$ the **exponent**. By the convention of writing a real number in place of a complex number we also write $x^s = \exp(s \ln x)$. **This definition is used only when the base is a positive real number.** For a base that is a complex number other than a positive real, there are only the powers with integer exponents of the entry on powers of a complex number.

The following hold. Below, $x$, $y$ are elements of $\mathbb{R}_{>0}$, $s$, $w$ are complex numbers, $u$, $t$, $c$ are real numbers, and $n$ is an integer.

1. (Agreement with real exponents and integer exponents) $x^{\iota(u)} = \iota(x^u)$. The $x^u$ on the right is the real power. $x^{\iota(n)} = \iota(x)^n$. The right side is the integer power of a complex number. In particular $x^0 = 1$, $x^1 = \iota(x)$ and $1^s = 1$. Hence if a real $u$ is read as a complex number and $x^u$ is written, its value is the same as the real $x^u$ carried over.
2. (Modulus) $x^s \ne 0$ and
   $$
   |x^s| = x^{\operatorname{Re} s}.
   $$
   The right side is a real power. In particular $|x^{it}| = 1$. Moreover, if $1 \le x$ and $c \le \operatorname{Re} s$, then $|x^{-s}| \le x^{-c}$.
3. (Laws of exponents)
   - (i) $x^{s + w} = x^s x^w$, $x^{-s} = 1/x^s$ and $x^{s - w} = x^s / x^w$.
   - (ii) $(xy)^s = x^s y^s$ and $(x/y)^s = x^s / y^s$.
   - (iii) $(x^u)^s = x^{us}$. Here $x^u$ is the real power, an element of $\mathbb{R}_{>0}$, and $us$ is $\iota(u)s$.
   - (iv) $(x^s)^n = x^{ns}$. The left side is an integer power of the nonzero complex number $x^s$.
4. (Cosine and sine)
   $$
   \begin{aligned}
   x^{u + it} &= x^u \bigl(\cos(t \ln x) \\
   &\qquad + i \sin(t \ln x)\bigr).
   \end{aligned}
   $$
   Hence $\operatorname{Re} x^{-(u + it)} = x^{-u} \cos(t \ln x)$ and $\operatorname{Im} x^{-(u + it)} = -x^{-u} \sin(t \ln x)$.
5. (Conjugates) $\overline{x^s} = x^{\overline{s}}$.
6. (When the base is a value of the exponential function) $\exp(t)^s = \exp(ts)$. The $\exp(t)$ on the left is the value of the real exponential function, an element of $\mathbb{R}_{>0}$, and the right side is the value of the complex exponential function at $\iota(t)s$.
:::

## 직관

실수의 거듭제곱은 $x^u = \exp(u \ln x)$로 정했습니다. 복소 지수함수가 있으니 $u$ 자리에 복소수 $s$를 넣어도 뜻이 있습니다. 그것이 이 정의입니다. 밑은 여전히 양의 실수라서 $\ln x$는 실수 하나로 정해지고, 로그를 고르는 문제가 생기지 않습니다.

$s = u + it$로 쓰면 두 부분이 하는 일이 갈립니다. 실수부 $u$는 크기 $x^u$를 정하고, 허수부 $t$는 각 $t \ln x$만큼 돌립니다. $x \ne 1$이면 $t$가 커질수록 $x^{it}$는 단위원 위를 빙빙 돌고, 크기는 늘 $1$입니다($x = 1$이면 값이 늘 $1$입니다). 그래서 $n^{-s}$으로 만든 급수의 절대수렴은 $s$의 실수부만 보면 됩니다.

지수법칙은 대부분 그대로지만 $(x^s)^w = x^{sw}$는 조심해야 합니다. $s$가 실수가 아니면 $x^s$는 보통 양의 실수가 아니어서 왼쪽에 이 정의를 쓸 수 없습니다. 안쪽 지수가 실수이거나 바깥 지수가 정수일 때만 (3)의 (iii), (iv)로 씁니다.

## 증명

"덧셈 (n)"은 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]], "실수 (n)"은 [[real-power]]의 번호입니다. $L = \iota(\ln x)$로 두면 $x^s = \exp(Ls)$입니다.

:::proof
**1의 증명.** [[complex-field]]의 (2)에 의해 $L\,\iota(u) = \iota(u \ln x)$이므로 [[complex-exponential-function]]의 (2)에 의해 $x^{\iota(u)} = \exp(\iota(u \ln x)) = \iota(\exp(u \ln x)) = \iota(x^u)$이다. $n \ge 0$이면 실수 (1)에 의해 실수의 $x^n$은 [[power-of-a-real-number]]의 거듭제곱이고, [[power-of-a-complex-number]]의 (5)에 의해 $\iota(x^n) = \iota(x)^n$이다. $n < 0$이면 $k = -n$은 자연수이고, 실수 (2)와 같은 (5)에 의해 $\iota(x^{-k}) = \iota((x^k)^{-1}) = \iota(x)^{-k}$이다. $n = 0$, $n = 1$로 두면 $x^0 = 1$, $x^1 = \iota(x)$이다. $\ln 1 = 0$이므로 $1^s = \exp(0) = 1$이다.

**2의 증명.** 덧셈 (2)에 의해 $\exp(Ls) \ne 0$이다. [[complex-field]]의 (2)의 (ii)에 의해 $\operatorname{Re}(Ls) = (\ln x)\operatorname{Re} s$이므로 덧셈 (6)에 의해 $|x^s| = \exp((\ln x)\operatorname{Re} s) = x^{\operatorname{Re} s}$이다. $\operatorname{Re}(it) = 0$이므로 $|x^{it}| = x^0 = 1$이다. $1 \le x$이고 $c \le \operatorname{Re} s$라 하자. $x = 1$이면 $|x^{-s}| = 1 = x^{-c}$이다. $1 < x$이면 $-\operatorname{Re} s \le -c$이므로 실수 (6)의 (i)에 의해 $|x^{-s}| = x^{-\operatorname{Re} s} \le x^{-c}$이다.

**3의 증명.** (i) $L(s + w) = Ls + Lw$, $L(-s) = -(Ls)$, $L(s - w) = Ls - Lw$이므로 덧셈 (1), (2)에서 나온다. (ii) [[laws-of-logarithm|로그의 성질]]의 (1), (2)에 의해 $\ln(xy) = \ln x + \ln y$이고 $\ln(x/y) = \ln x - \ln y$이다. 따라서 $\iota(\ln(xy))s = \iota(\ln x)s + \iota(\ln y)s$이고 $\iota(\ln(x/y))s = \iota(\ln x)s - \iota(\ln y)s$이므로 덧셈 (1), (2)에서 나온다. (iii) 실수 (4)의 (i)에 의해 $x^u \in \mathbb{R}_{>0}$이고 $\ln(x^u) = u \ln x$이므로 $(x^u)^s = \exp(\iota(u \ln x)s) = \exp(L\,\iota(u)s) = x^{us}$이다. (iv) 덧셈 (3)에 의해 $\exp(Ls)^n = \exp(nLs) = \exp(L(ns))$이다.

**4의 증명.** $L(u + it) = \iota(u \ln x) + i\,\iota(t \ln x)$이므로 [[cosine-and-sine|코사인과 사인]]의 (5)에 의해 $x^{u + it} = \exp(u \ln x)\bigl(\cos(t \ln x) + i \sin(t \ln x)\bigr)$이고 $\exp(u \ln x) = x^u$이다. $u$, $t$를 $-u$, $-t$로 바꾸고 [[cosine-and-sine|코사인과 사인]]의 (3)을 쓰면 $x^{-(u + it)} = x^{-u}\bigl(\cos(t \ln x) - i \sin(t \ln x)\bigr)$이다. 실수부와 허수부를 읽으면 된다.

**5의 증명.** [[complex-conjugate]]의 (2), (4)에 의해 $\overline{Ls} = \overline{L}\,\overline{s} = L\overline{s}$이고, [[complex-exponential-function]]의 (4)에 의해 $\overline{\exp(Ls)} = \exp(\overline{Ls}) = \exp(L\overline{s})$이다.

**6의 증명.** [[exponential-function]]의 (1)에 의해 $\exp(t) \in \mathbb{R}_{>0}$이고 $\ln(\exp(t)) = t$이므로 $\exp(t)^s = \exp(\iota(t)s)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$2^i$]
$2^i = \cos(\ln 2) + i \sin(\ln 2)$이고 $|2^i| = 1$입니다. $\ln 2$는 약 $0.6931$이므로 $2^i$는 약 $0.7692 + 0.6390\,i$입니다. $2^{1 + i} = 2 \cdot 2^i$는 방향은 같고 절댓값이 $2$입니다.
:::

:::example[$0$이 아닌 지수에서 값이 $1$인 거듭제곱]
$s = 2\pi i / \ln 2$로 두면 $2^s = \exp(2\pi i) = 1$입니다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)). 실수의 거듭제곱에서는 $2^u = 1$이면 $u = 0$이지만, 복소 지수에서는 그렇지 않습니다. 그래서 $2^s = 2^w$에서 $s = w$를 얻을 수도 없습니다.
:::

:::counterexample[$(x^s)^w$와 $x^{sw}$가 다른 경우]
$x = 2$, $s = 2\pi i/\ln 2$, $w = 1/2$로 둡시다. 앞의 예시에서 $2^s = 1$이고, 이것을 양의 실수 $1$로 읽으면 $1^w = 1$입니다. 그런데 $sw = \pi i/\ln 2$이므로 $2^{sw} = \exp(\pi i) = -1$입니다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)). 곧 $x^s$가 양의 실수를 옮긴 복소수가 되는 경우에도, $s$가 실수가 아니면 $(x^s)^w = x^{sw}$라고 계산할 수 없습니다.
:::

## 확인 질문

:::check[$|10^{-2 + 5i}|$와 $|10^{-2 - 300i}|$는 각각 얼마인가?]
둘 다 $10^{-2} = 1/100$입니다. (2)에 의해 절댓값은 지수의 실수부 $-2$만으로 정해집니다.
:::

:::check[$x$가 양의 실수이고 $s$가 복소수일 때 $x^s$가 실수인 복소수이면 $s$도 실수인 복소수인가?]
아닙니다. $x = 1$이면 모든 $s$에서 $1^s = 1$입니다. $x \ne 1$이어도 $2^s = 1$인 $s = 2\pi i/\ln 2$가 있습니다. (4)에 의해 $x^{u + it}$가 실수인 복소수인 것은 정확히 $\sin(t \ln x) = 0$일 때입니다.
:::
