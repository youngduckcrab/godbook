---
title: 디리클레 지표인 르장드르·야코비 기호
title_en: Legendre and Jacobi Symbols as Dirichlet Characters
aliases: [르장드르 기호의 지표, 야코비 기호의 지표, 이차 지표, Legendre symbol as a Dirichlet character, Jacobi symbol as a Dirichlet character]
kind: theorem
field: number-theory
msc: ["11A15", "11A25"]
level: undergrad
summary: 홀수인 자연수 n 에서 정수 a 를 야코비 기호 (a/n) 으로 보내는 함수를 복소수 값으로 읽으면 법 n 의 실수값 디리클레 지표이다. 홀수인 소수 p 에서 르장드르 기호로 만든 이 지표는 주 지표가 아니고, 홀수인 자연수 m 에서 법 m² 의 야코비 기호로 만든 지표는 주 지표이다.
requires: [function, greatest-common-divisor, prime-number, even-and-odd, complex-field, legendre-symbol, jacobi-symbol, finite-sums-in-a-ring, dirichlet-character, real-dirichlet-characters]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:409216, lgsdchrval; set.mm:409237, lgsdchr"
    checked: original
    note: "출처 lgsdchr(set.mm:409237)는 N 이 홀수인 자연수이면 ℤ/Nℤ 의 원소 L(m) 을 (m /L N) 으로 보내는 함수 X 가 법 N 의 디리클레 지표이고 값이 실수라는 것이다(X e. D /\\ X : B --> RR). 주석은 이 함수를 'The Legendre symbol function' 이라 부르고 'a real Dirichlet character modulo N' 이라 한다. set.mm 의 /L 은 df-lgs(set.mm:407888)의 주석대로 크로네커 기호이고, 양의 홀수에 제한하면 야코비 기호이다. lgsdchrval(set.mm:409216)은 X(L(A)) = (A /L N) 이라는 것이다. 이 항목의 (1)이 같은 내용이고, set.mm 의 함수는 ℤ/Nℤ 위의 함수, 이 항목의 함수는 ℤ 위의 함수이다."
  - ref: dirichlet-1837-arithmetic-progressions
    loc: "§. 1, main.tex:86–107 (p.2)"
    checked: original
    note: "출처(main.tex:94–107, p.2)는 법이 소수 p 일 때 원시근 c 를 고정하고 c^γ ≡ n (mod p) 인 γ < p − 1 을 n 의 지수(index) γ_n 이라 하며, 곱의 지수는 지수의 합에서 p − 1 의 배수를 뺀 것이고, γ_n 은 n 이 p 의 이차잉여인지 아닌지에 따라 짝수이거나 홀수, 곧 르장드르 기호 (n/p) 가 +1 이나 −1 인 것에 따른다고 적는다. 그러면 (n/p) = (−1)^{γ_n} 이고, 이 항목의 (2)의 지표는 출처가 지수로 쓴 지표 가운데 지수에 −1 을 올린 것이다. 이 항목은 원시근과 지수를 쓰지 않고 르장드르 기호의 성질로 증명한다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 부분합 상수의 경계 경우와 지표표의 수치 확인"
---

:::statement
야코비 기호 $\left(\frac{a}{n}\right)$와 그 성질의 번호는 [[jacobi-symbol|야코비 기호]], 르장드르 기호와 그 성질의 번호는 [[legendre-symbol|르장드르 기호]]의 것이다. 법 $q$의 디리클레 지표, $\mathfrak{X}_q$와 주 지표 $\chi_0$는 [[dirichlet-character|법 q 의 디리클레 지표]], 실수값 디리클레 지표와 그 $s$는 [[real-dirichlet-characters|실수값 디리클레 지표]]의 것이고, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다.

다음이 성립한다.

1. (야코비 기호) $n$이 홀수인 자연수이면, 정수 $a$에서의 값이 $\iota\bigl(\left(\frac{a}{n}\right)\bigr)$인 함수 $\mathbb{Z} \to \mathbb{C}$는 법 $n$의 실수값 디리클레 지표이고, 그 $s$는 $a$에서의 값이 $\left(\frac{a}{n}\right)$인 함수이다.
2. (르장드르 기호) $p$가 홀수인 소수이면 $\left(\frac{a}{p}\right) = -1$인 정수 $a$가 있다. 따라서 (1)의 함수에서 $n = p$로 둔 것, 곧 정수 $a$에서의 값이 르장드르 기호 $\left(\frac{a}{p}\right)$인 법 $p$의 실수값 디리클레 지표는 주 지표가 아니다.
3. (제곱수인 법) $m$이 홀수인 자연수이면 $m^2$도 홀수인 자연수이고, (1)의 함수에서 $n = m^2$으로 둔 것은 법 $m^2$의 주 지표 $\chi_0$이다. 곧 모든 정수 $a$에서 $\left(\frac{a}{m^2}\right)$은 $\gcd(a, m^2) = 1$이면 $1$, 아니면 $0$이다.
:::

:::english
The Jacobi symbol $\left(\frac{a}{n}\right)$, the Legendre symbol and their numbered facts are those of the corresponding entries; Dirichlet characters modulo $q$, $\mathfrak{X}_q$ and $\chi_0$ are those of the entry on Dirichlet characters, real Dirichlet characters and their $s$ are those of the entry on real Dirichlet characters, and $\iota$ is that of the entry on the complex field.

The following hold.

1. (Jacobi symbol) If $n$ is an odd natural number, the function $\mathbb{Z} \to \mathbb{C}$ with value $\iota\bigl(\left(\frac{a}{n}\right)\bigr)$ at an integer $a$ is a real Dirichlet character modulo $n$, and its $s$ is the function with value $\left(\frac{a}{n}\right)$ at $a$.
2. (Legendre symbol) If $p$ is an odd prime, there is an integer $a$ with $\left(\frac{a}{p}\right) = -1$. Hence the function of (1) with $n = p$, the real Dirichlet character modulo $p$ whose value at $a$ is the Legendre symbol $\left(\frac{a}{p}\right)$, is not the principal character.
3. (Square moduli) If $m$ is an odd natural number, then $m^2$ is an odd natural number and the function of (1) with $n = m^2$ is the principal character $\chi_0$ modulo $m^2$. That is, for every integer $a$, $\left(\frac{a}{m^2}\right)$ is $1$ if $\gcd(a, m^2) = 1$ and $0$ otherwise.
:::

## 직관

야코비 기호 $\left(\frac{a}{n}\right)$은 $a$에 대해 곱셈적이고, $a$를 법 $n$으로 바꾸어도 값이 같으며, $n$과 서로소가 아닌 $a$에서 $0$입니다. 이것이 정확히 디리클레 지표의 판정 조건이므로, 정수인 그 값을 복소수로 읽기만 하면 법 $n$의 디리클레 지표가 됩니다. 값이 $-1$, $0$, $1$뿐이므로 실수값 디리클레 지표입니다.

법이 소수 $p$이면 이차비잉여가 있으므로 이 지표는 값 $-1$을 가져 주 지표가 아닙니다. 반면 법이 제곱수 $m^2$이면 야코비 기호는 $\left(\frac{a}{m}\right)^2$이므로 $m$과 서로소인 $a$에서 늘 $1$이고, 지표로는 주 지표와 같습니다. 야코비 기호가 늘 주 지표가 아닌 실수값 지표를 주는 것은 아닙니다.

## 증명

:::idea
(1)은 [[dirichlet-character|법 q 의 디리클레 지표]]의 (5)의 판정 조건 넷을 [[jacobi-symbol|야코비 기호]]의 (5)에서 하나씩 읽어 냅니다. (2)는 [[legendre-symbol|르장드르 기호]]의 (6)의 합이 $0$이라는 것에서 값 $-1$을 찾습니다. (3)은 [[jacobi-symbol|야코비 기호]]의 (4)로 $\left(\frac{a}{m^2}\right) = \left(\frac{a}{m}\right)^2$을 씁니다.
:::

:::hint
- $\iota$는 단사인 환 준동형이므로 $\iota(xy) = \iota(x)\iota(y)$이고 $\iota(1) = 1$, $\iota(0) = 0$입니다.
- $p - 1$개의 수가 모두 $1$이면 그 합은 $p - 1 \ge 2$입니다.
:::

:::proof
**1의 증명.** 정수 $a$에서의 값이 $\iota\bigl(\left(\frac{a}{n}\right)\bigr)$인 함수를 $f$라 하자. [[dirichlet-character|법 q 의 디리클레 지표]]의 (5)의 네 조건을 확인한다. 아래에서 $a$, $b$는 정수이다.

- (i) [[jacobi-symbol|야코비 기호]]의 (5)의 (iv)에 의해 $\left(\frac{1}{n}\right) = 1$이므로 $f(1) = \iota(1) = 1$이다([[complex-field|복소수체]]의 (2)의 (i)).
- (ii) $a \equiv b \pmod n$이면 야코비 기호의 (5)의 (i)에 의해 $\left(\frac{a}{n}\right) = \left(\frac{b}{n}\right)$이므로 $f(a) = f(b)$이다.
- (iii) 야코비 기호의 (5)의 (ii)와 $\iota$가 곱을 지킨다는 것([[complex-field|복소수체]]의 (2))에 의해 $f(ab) = \iota\bigl(\left(\frac{a}{n}\right)\left(\frac{b}{n}\right)\bigr) = f(a)f(b)$이다.
- (iv) $\gcd(a, n) \ne 1$이면 야코비 기호의 (5)의 (iii)에 의해 $\left(\frac{a}{n}\right) = 0$이므로 $f(a) = \iota(0) = 0$이다.

따라서 $f$는 법 $n$의 디리클레 지표이다. 야코비 기호의 (1)에 의해 $\left(\frac{a}{n}\right)$은 $-1$, $0$, $1$ 가운데 하나이므로 $f(a)$는 $-1$, $0$, $1$ 가운데 하나이고, [[real-dirichlet-characters|실수값 디리클레 지표]]의 (1)의 (iv)에 의해 $f$는 실수값 디리클레 지표이다. 정수 $a$에서의 값이 $\left(\frac{a}{n}\right)$인 함수를 $t : \mathbb{Z} \to \mathbb{Z}$라 하면 $f = \iota \circ t$이므로, 실수값 디리클레 지표의 (2)의 유일성에 의해 $f$의 $s$는 $t$이다.

**2의 증명.** $1 \le k \le p - 1$인 정수 $k$는 $p$로 나누어떨어지지 않으므로 [[legendre-symbol|르장드르 기호]]의 (1)에 의해 $\left(\frac{k}{p}\right)$는 $1$이나 $-1$이다. 이 가운데 $-1$인 것이 없다면 모든 항이 $1$이므로 르장드르 기호의 (6)의 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (iv)에 의해 $p - 1$이고, $p \ge 3$이므로 $p - 1 \ge 2$여서 (6)의 $0$과 어긋난다. 따라서 $\left(\frac{a}{p}\right) = -1$인 정수 $a$가 있다($1 \le a \le p - 1$인 것으로 잡을 수 있다).

야코비 기호의 (2)에 의해 $n = p$일 때 야코비 기호는 르장드르 기호와 같다. 이 $a$에서 (1)의 지표의 값은 $\iota(-1) = -1$이다. $p \nmid a$이므로 $\gcd(a, p) = 1$이고([[prime-number|소수]]의 약수는 $1$과 $p$뿐이다), 디리클레 지표의 (4)에 의해 $\chi_0(a) = 1$이다. $-1 \ne 1$이므로 이 지표는 $\chi_0$가 아니다.

**3의 증명.** $m$이 홀수이면 [[even-and-odd|짝수와 홀수]]에 의해 $m^2 = m \cdot m$도 홀수이다. 정수 $a$에서 야코비 기호의 (4)에 의해 $\left(\frac{a}{m^2}\right) = \left(\frac{a}{m}\right)\left(\frac{a}{m}\right)$이다. 야코비 기호의 (1)에 의해 $\left(\frac{a}{m}\right)$은 $-1$, $0$, $1$ 가운데 하나이므로 $\left(\frac{a}{m^2}\right)$은 $0$이나 $1$이다. 야코비 기호의 (5)의 (iii)을 $n = m^2$에 쓰면 $\left(\frac{a}{m^2}\right) = 0$인 것은 정확히 $\gcd(a, m^2) \ne 1$일 때이다. 따라서 $\left(\frac{a}{m^2}\right)$은 $\gcd(a, m^2) = 1$이면 $1$, 아니면 $0$이고, (1)의 지표의 값은 디리클레 지표의 (4)의 $\chi_0(a)$와 모든 정수 $a$에서 같다. $\blacksquare$
:::

## 예시와 반례

:::example[법 3 과 법 5 의 르장드르 기호]
$p = 3$이면 $\left(\frac{1}{3}\right) = 1$, $\left(\frac{2}{3}\right) = -1$, $\left(\frac{3}{3}\right) = 0$입니다($2$는 법 $3$의 이차비잉여입니다. $1^2$, $2^2$을 $3$으로 나눈 나머지는 모두 $1$이기 때문입니다). [[dirichlet-character|법 q 의 디리클레 지표]]의 (1)에 의해 $\mathfrak{X}_3$은 원소가 $\varphi(3) = 2$개이므로, $\mathfrak{X}_3$은 주 지표와 이 르장드르 기호의 지표 둘뿐입니다.

$p = 5$이면 $1^2, 2^2, 3^2, 4^2$을 $5$로 나눈 나머지가 $1, 4, 4, 1$이므로 이차잉여는 $1$, $4$이고, $a = 1, 2, 3, 4, 5$에서 $\left(\frac{a}{5}\right)$는 $1, -1, -1, 1, 0$입니다. 이것은 [[real-dirichlet-characters|실수값 디리클레 지표]]의 예 '법 5 의 실수값이 아닌 두 지표'에서 본 $\chi^2$의 $s$와 같습니다.
:::

:::counterexample[홀수인 법의 야코비 기호가 늘 주 지표가 아닌 것은 아니다]
(2)는 법이 소수일 때만 말합니다. 법이 $9 = 3^2$이면 (3)에 의해 야코비 기호 $\left(\frac{a}{9}\right)$로 만든 지표는 법 $9$의 주 지표입니다. 예컨대 $\left(\frac{2}{9}\right) = \left(\frac{2}{3}\right)^2 = (-1)^2 = 1$인데, $x^2 \equiv 2 \pmod 9$인 정수 $x$는 없습니다. 모든 정수는 법 $9$로 $0, 1, \dots, 8$ 가운데 하나와 합동이고, 그 제곱을 $9$로 나눈 나머지는 $0, 1, 4, 0, 7, 7, 0, 4, 1$이기 때문입니다. 야코비 기호의 값이 $1$이어도 제곱근이 없을 수 있다는 것은 [[jacobi-symbol|야코비 기호]]의 (6)에도 있습니다.
:::

## 확인 질문

:::check[야코비 기호 $\left(\frac{a}{15}\right)$로 만든 법 $15$의 지표는 주 지표인가?]
아닙니다. 야코비 기호의 정의에 의해 $\left(\frac{7}{15}\right) = \left(\frac{7}{3}\right)\left(\frac{7}{5}\right)$이고, 르장드르 기호의 (2)에 의해 $\left(\frac{7}{3}\right) = \left(\frac{1}{3}\right) = 1$, $\left(\frac{7}{5}\right) = \left(\frac{2}{5}\right) = -1$이므로 $\left(\frac{7}{15}\right) = -1$입니다. $\gcd(7, 15) = 1$이므로 주 지표의 값은 $1$입니다. ($\left(\frac{2}{15}\right) = (-1)(-1) = 1$처럼 값이 $1$인 자리만 보아서는 알 수 없습니다.)
:::

:::check[$n = 1$이면 (1)은 무엇을 말하는가?]
야코비 기호의 정의에 의해 모든 정수 $a$에서 $\left(\frac{a}{1}\right) = 1$이므로, (1)의 지표는 모든 값이 $1$인 함수입니다. [[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 이것은 법 $1$의 하나뿐인 지표 $\chi_0$이고, $1 = 1^2$이므로 (3)과도 맞습니다.
:::
