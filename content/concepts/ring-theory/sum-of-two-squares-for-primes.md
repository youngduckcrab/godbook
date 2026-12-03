---
title: 페르마의 두 제곱수 정리
title_en: Fermat's Theorem on Sums of Two Squares
aliases: [두 제곱수의 합인 소수, 4k + 1 꼴의 소수는 두 제곱수의 합이다, Fermat's two squares theorem, primes that are sums of two squares]
kind: theorem
field: ring-theory
msc: ["11A41", "11R11", "13F07"]
level: undergrad
summary: 소수 p 에 대하여 p 가 두 제곱수의 합인 것, p = 2 이거나 4 로 나눈 나머지가 1 인 것, ι(p) 가 ℤ[i] 의 기약원이 아닌 것, 노름이 p 인 가우스 정수가 있는 것은 모두 같다. 증명은 x² ≡ −1 (mod p) 인 x 로 ι(x² + 1) = (ι(x) + i)(ι(x) − i) 를 만들고, ℤ[i] 에서 기약원이 소원이라는 것을 쓴다. 따라서 두 제곱수의 합인 소수는 끝없이 있다.
requires: [divisibility, prime-number, well-ordering-principle, even-and-odd, integer-cancellation, congruence-modulo-n, quadratic-residue, legendre-symbol-of-minus-one, sum-of-two-squares-obstruction, prime-divisors-of-quadratic-values, prime-power-divisors, ring, field, ideal, polynomial-ring, divisibility-in-integral-domains, euclidean-domain-examples, complex-field, gaussian-integers, norm-of-gaussian-integer, gaussian-integers-are-euclidean]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "1.2절 The Sequence of Prime Numbers, Proposition 1.2.5 의 증명 뒤 문단과 Theorem 1.2.7 (p.14); 5.7절 Sums of Two Squares, Theorem 5.7.1 과 그 뒤의 예 (p.117), SAGE Example 5.7.2, Definition 5.7.3 과 Lemma 5.7.4 (p.118), Theorem 5.7.1 (⇒) 의 증명과 (5.7.1) 아래의 문단 (p.119), Lemma 5.7.5 와 Theorem 5.7.1 (⇐) 의 증명 (pp.119–120), Remark 5.7.6 과 SAGE Example 5.7.7 (p.120); 5.8절 Exercises 5.10 (p.122)"
    checked: original
    note: "출처 Theorem 5.7.1(p.117)은 양의 정수 n 이 두 제곱수의 합인 것은 n 의 소인수 가운데 p ≡ 3 (mod 4) 인 것의 지수가 모두 짝수일 때라고 진술한다. 이 항목의 (1)의 (i)과 (ii)의 동치는 그 정리를 n 이 소수인 경우에 읽은 것이다. 출처는 (5.7.1) 아래 문단(p.119)에서 2 = 1² + 1² 이고 p ≡ 1 (mod 4) 인 소수가 두 제곱수의 합임을 보이면 된다고 적은 뒤, (⇐)의 증명(pp.119–120)에서 Proposition 4.2.1 로 r² ≡ −1 (mod p) 인 r 을 얻고 연분수의 Lemma 5.7.5 로 0 < b² + c² < 2p, p ∣ b² + c² 인 b, c 를 만들어 b² + c² = p 를 얻는다. 이 항목은 같은 r(이 항목의 x)에서 시작하되 연분수 대신 ℤ[i] 에서 ι(x² + 1) = (ι(x) + i)(ι(x) − i) 와 '기약원은 소원' 으로 ι(p) 를 쪼갠다. 출처의 (⇒)의 증명(p.119)은 gcd(x, y) 와 Lemma 5.7.4(p.118, 원시 표현이 있는 n 은 p ≡ 3 (mod 4) 인 소인수를 갖지 않는다)를 쓰며, 이 항목의 (i)⇒(ii)는 그 대신 정수론 2 강의의 sum-of-two-squares-obstruction (3)을 쓴다. 출처는 가우스 정수를 쓰지 않고, 이 정리에 '페르마' 라는 이름을 붙이지 않는다(두 책에서 'Fermat' 가 나오는 곳은 페르마의 소정리, 페르마 인수분해, 페르마의 마지막 정리, 2^(2^n) + 1 꼴의 수에 관한 페르마의 추측과 인명 색인이다). 연습문제 5.10(p.122)은 홀수인 소수 p 가 x² + 2y² 꼴인 것이 p ≡ 1, 3 (mod 8) 일 때라는 것을 보이라고 하며, 같은 꼴의 문제를 다른 이차식으로 묻는다. 출처는 Theorem 5.7.1 뒤(p.117)에서 5 = 1² + 2² 이고 7 은 두 제곱수의 합이 아니라고 적고, SAGE Example 5.7.2(p.118)는 23 이 두 제곱수의 합이 아니고 389 = 10² + 17² 이라고 계산한다. 반례 '$4$로 나눈 나머지가 $3$인 소수 $19$' 는 7, 23 과 같은 종류의 소수이고, 예시 '$41$을 두 제곱수의 합으로 쓰기' 는 5, 389 와 같은 종류이다. 그 예시가 증명을 따라 표현을 계산하는 것은 Remark 5.7.6 과 SAGE Example 5.7.7(p.120)이 (⇐) 의 증명에서 p ≡ 1 (mod 4) 인 소수의 표현을 계산하는 알고리즘을 얻는 것과 같은 발상이다(출처는 연분수로, 이 항목은 ℤ[i] 의 나눗셈으로 한다). 반례 '소수가 아닌 $21$' 은 출처가 p.117 에서 3 으로 나누어떨어지고 9 로는 나누어떨어지지 않아 두 제곱수의 합이 아니라고 하는 2001(4 로 나눈 나머지가 1)과 같은 종류의 수이다. (3)이 말하는 q ≡ 1 (mod 4) 인 소수가 끝없이 있다는 것은 출처 Theorem 1.2.7(Dirichlet, p.14, 증명 없이 진술)의 a = 4, b = 1 경우이고, 출처는 4x − 1 꼴의 소수가 끝없이 있다는 Proposition 1.2.5 의 증명 뒤(p.14)에 그 증명이 4x + 1 꼴에는 통하지 않는다고 적는다."
  - ref: judson-abstract-algebra
    loc: "6.5절 Exercises, 연습문제 8 (p.79); 18.4절 Exercises, 연습문제 2 (p.235)"
    checked: original
    note: "출처 연습문제 6.8(p.79)은 p = 4n + 3 이 소수이면 x² ≡ −1 (mod p) 의 해가 없음을 페르마의 소정리로 보이라는 것이고, 이 항목의 증명이 인용하는 legendre-symbol-of-minus-one (3)의 한쪽과 같은 내용이다. 연습문제 18.2(p.235)는 ℤ[i] 가 UFD 라고 적고 5, 1 + 3i, 6 + 8i, 2 를 기약원의 곱으로 나타내라고 하며, 그 가운데 5 와 2 의 분해가 (2)의 ι(p) = αᾱ 꼴이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ[i] 가 체가 아니라는 출처 문장(L9699)을 원문으로 확인하고 노름 진술을 따졌다."
added: 2026-12-03
---

:::statement
가우스 정수와 $\mathbb{Z}[i]$, 켤레 $\overline{\alpha}$, 정수 $n$을 옮긴 $\iota(n)$은 [[gaussian-integers|가우스 정수]]의 것이고, 노름 $N(\alpha)$는 [[norm-of-gaussian-integer|가우스 정수의 노름]]의 것이다. 기약원과 연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. 합동 $a \equiv b \pmod n$은 [[congruence-modulo-n|합동]]의 것이고, 정수의 제곱 $a^2 = a \cdot a$이다.

**두 제곱수의 합.** 정수 $n$이 **두 제곱수의 합**(sum of two squares)인 것은 정확히 $n = a^2 + b^2$인 정수 $a$, $b$가 있을 때이다. [[sum-of-two-squares-obstruction|두 제곱수의 합과 4k + 3 꼴의 소수]]의 (3)의 "$n = x^2 + y^2$인 정수 $x$, $y$는 없다"는 $n$이 두 제곱수의 합이 아니라는 것이다. 노름의 정의와 가우스 정수의 (3)에 의해, $n$이 두 제곱수의 합인 것은 정확히 $N(\alpha) = n$인 가우스 정수 $\alpha$가 있을 때이다.

다음이 성립한다.

1. (소수의 판정) $p$가 [[prime-number|소수]]이면 다음 네 조건은 서로 동치이다.
   - (i) $p$는 두 제곱수의 합이다.
   - (ii) $p = 2$이거나 $p \equiv 1 \pmod 4$이다.
   - (iii) $\iota(p)$는 $\mathbb{Z}[i]$의 기약원이 아니다.
   - (iv) $N(\alpha) = p$인 가우스 정수 $\alpha$가 있다.
2. (분해) $p$가 소수이고 $\alpha$가 $N(\alpha) = p$인 가우스 정수이면 $\iota(p) = \alpha\overline{\alpha}$이고, $\alpha$와 $\overline{\alpha}$는 $\mathbb{Z}[i]$의 기약원이다. 특히 $p = a^2 + b^2$인 정수 $a$, $b$가 있으면 $\iota(p) = (a + bi)(a + (-b)i)$이고 두 인수는 기약원이다.
3. (끝없이 있다) $k$가 자연수이고 $p_1, \dots, p_k$가 소수이면, $p_1, \dots, p_k$ 어느 것과도 다르고 두 제곱수의 합인 소수 $q$가 있다.
:::

:::english
Gaussian integers, $\mathbb{Z}[i]$, the conjugate $\overline{\alpha}$ and $\iota(n)$ for an integer $n$ are those of the entry on Gaussian integers, and the norm $N(\alpha)$ is that of the entry on the norm of a Gaussian integer. Irreducible elements and associates are those of the entry on divisibility in integral domains. The congruence $a \equiv b \pmod n$ is that of the entry on congruences, and the square of an integer is $a^2 = a \cdot a$.

**Sum of two squares.** An integer $n$ is a **sum of two squares** if and only if there are integers $a$, $b$ with $n = a^2 + b^2$. The phrase "there are no integers $x$, $y$ with $n = x^2 + y^2$" in item (3) of the entry on sums of two squares and primes of the form $4k + 3$ says that $n$ is not a sum of two squares. By the definition of the norm and item (3) of the entry on Gaussian integers, $n$ is a sum of two squares if and only if there is a Gaussian integer $\alpha$ with $N(\alpha) = n$.

The following hold.

1. (Criterion for primes) If $p$ is a prime, the following four conditions are equivalent.
   - (i) $p$ is a sum of two squares.
   - (ii) $p = 2$ or $p \equiv 1 \pmod 4$.
   - (iii) $\iota(p)$ is not an irreducible element of $\mathbb{Z}[i]$.
   - (iv) There is a Gaussian integer $\alpha$ with $N(\alpha) = p$.
2. (Factorization) If $p$ is a prime and $\alpha$ is a Gaussian integer with $N(\alpha) = p$, then $\iota(p) = \alpha\overline{\alpha}$, and $\alpha$ and $\overline{\alpha}$ are irreducible elements of $\mathbb{Z}[i]$. In particular, if there are integers $a$, $b$ with $p = a^2 + b^2$, then $\iota(p) = (a + bi)(a + (-b)i)$ and both factors are irreducible.
3. (There are always more) If $k$ is a natural number and $p_1, \dots, p_k$ are primes, then there is a prime $q$, different from each of $p_1, \dots, p_k$, that is a sum of two squares.
:::

## 직관

소수를 $4$로 나눈 나머지를 보면 $2$를 빼고는 $1$이거나 $3$입니다. $5 = 1^2 + 2^2$, $13 = 2^2 + 3^2$, $17 = 1^2 + 4^2$처럼 나머지가 $1$인 소수는 두 제곱수의 합으로 쓰이고, $3$, $7$, $11$처럼 나머지가 $3$인 소수는 그렇게 쓰이지 않습니다. (1)은 이것이 모든 소수에서 그렇다는 정리입니다.

가우스 정수로 보면 이 정리는 인수분해에 관한 것입니다. $p = a^2 + b^2$은 $\iota(p) = (a + bi)(a - bi)$, 곧 $\iota(p)$가 노름이 $p$인 두 인수로 쪼개진다는 것과 같습니다. 그래서 "언제 두 제곱수의 합인가"는 "정수의 소수 $p$가 $\mathbb{Z}[i]$에서 언제 더 쪼개지는가"가 됩니다((iii)).

$p \equiv 1 \pmod 4$일 때 쪼개지는 까닭은 이렇습니다. 이때 $x^2 + 1$이 $p$의 배수인 정수 $x$가 있고, $\mathbb{Z}[i]$에서 $x^2 + 1 = (x + i)(x - i)$입니다. $\iota(p)$가 쪼개지지 않는다면 $\mathbb{Z}[i]$에서 기약원은 소원이므로([[gaussian-integers-are-euclidean|가우스 정수는 유클리드 정역이다]]) $\iota(p)$가 $x + i$나 $x - i$를 나누어야 하는데, 그러면 $p$가 허수부 $\pm 1$을 나누게 되어 어긋납니다. 증명은 $x$를 얻을 때와 노름 $p^2$을 $p \cdot p$로만 쪼갤 수 있다는 것을 쓸 때 $p$가 소수라는 것을 씁니다. 소수가 아닌 수에서는 (1)이 성립하지 않습니다(아래 둘째 반례).

## 증명

:::idea
(ii)⇒(iii)⇒(iv)⇒(i)⇒(ii)의 순서로 보인다. (ii)⇒(iii)은 $p \mid x^2 + 1$인 $x$로 $\iota(p)$가 소원이 아님을 보이고, $\mathbb{Z}[i]$에서 기약원은 소원이라는 것을 쓴다. (iii)⇒(iv)는 $\iota(p)$를 가역원이 아닌 두 인수로 쪼개고 노름 $p^2$의 약수를 본다. (i)⇒(ii)는 정수론 2 강의의 $4k + 3$ 꼴 소수의 판정을 $n = p$에 쓴다. (2)는 노름의 성질에서, (3)은 정수론 2 강의의 $4x + 1$ 꼴 소수에서 나온다.
:::

:::hint
(ii)⇒(iii)에서 $\iota(p) \mid \iota(x) + i$이면 [[gaussian-integers|가우스 정수]]의 (6)에 의해 $p$는 허수부 $1$을 나눕니다.
:::

:::hint
(iii)⇒(iv)에서 $\iota(p) = \alpha\beta$이고 $\alpha$, $\beta$가 가역원이 아니면 $N(\alpha)N(\beta) = p^2$이고 $N(\alpha) \ne 1$, $N(\beta) \ne 1$입니다. $p^2$의 양의 약수는 $1$, $p$, $p^2$뿐입니다.
:::

:::proof
**쓰는 사실.** 정수의 순서는 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1), (L2)를 쓰고, 정수의 계산 법칙은 정렬 원리의 진술에서 받아들인 것을, 정수끼리의 합·곱이 정수라는 것과 모든 정수가 짝수이거나 홀수라는 것은 [[even-and-odd|짝수와 홀수]]의 것을 쓴다. "가우스 정수의 ($k$)", "노름의 ($k$)", "유클리드의 ($k$)"는 각각 [[gaussian-integers|가우스 정수]], [[norm-of-gaussian-integer|가우스 정수의 노름]], [[gaussian-integers-are-euclidean|가우스 정수는 유클리드 정역이다]]의 ($k$)이다. 소수 $p$는 $p \ge 2$이고, 노름의 (2)에 의해 $N(\iota(p)) = p^2$이다.

**보조 사실.** *소수 $p$에 대하여 $\iota(p) \ne 0$이고 $\iota(p)$는 가역원이 아니다. 또 $p \nmid 1$이고 $p \nmid -1$이다.* $p \ge 2$이고 $2 > 0$이므로 (Z3)에 의해 $p^2 = p \cdot p \ge 2p \ge 4$이다. 따라서 $p^2 \ne 0$, $p^2 \ne 1$이고((L1)), 노름의 (3), (4)에 의해 $\iota(p) \ne 0$이고 $\iota(p)$는 가역원이 아니다. $p \mid 1$이면 $p$는 $1$의 양의 약수이므로 소수의 진술에 의해 $p \le 1$인데, 이것은 $1 < 2 \le p$와 어긋난다((L1)). $p \mid -1$이면 $-1 = pc$인 정수 $c$가 있고 $1 = p(-c)$이므로 $p \mid 1$이 되어 어긋난다.

**(ii)⇒(iii).** $p = 2$이면 노름의 (7)에 의해 $\iota(2) = (1 + i)(1 - i)$이고 두 인수는 노름이 $2$여서 노름의 (4)에 의해 가역원이 아니다. 따라서 $\iota(2)$는 기약원이 아니다.

$p \equiv 1 \pmod 4$라 하자. $p$는 짝수가 아니다. $p = 2c$이면 $2$는 $p$의 양의 약수이므로 소수의 정의에 의해 $2 = 1$이거나 $2 = p$인데, $2 \ne 1$이고 $p = 2$이면 $2 \equiv 1 \pmod 4$, 곧 $4 \mid 1$이 되어 $4 \le 1$이므로 어긋난다. 따라서 $p$는 홀수인 소수이고, [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $x^2 \equiv -1 \pmod p$인 정수 $x$가 있다. 합동의 정의에 의해 $p \mid x^2 - (-1) = x^2 + 1$이므로 $x^2 + 1 = pk$인 정수 $k$가 있다. 가우스 정수의 (1)로
$$
\begin{aligned}
&(x + 1i)(x + (-1)i) \\
&\quad = (x^2 + 1) + (-x + x)i \\
&\quad = (x^2 + 1) + 0i
\end{aligned}
$$
이고, 가우스 정수의 (5)에 의해 이것은 $\iota(x^2 + 1) = \iota(pk) = \iota(p)\iota(k)$이다. 따라서 $\iota(p) \mid (x + i)(x - i)$이다.

$\iota(p)$가 기약원이라고 하자. 유클리드의 (3)에 의해 $\iota(p)$는 소원이므로, 소원의 정의에 의해 $\iota(p) \mid x + 1i$이거나 $\iota(p) \mid x + (-1)i$이다. 가우스 정수의 (6)에 의해 앞의 경우는 $p \mid 1$이고 뒤의 경우는 $p \mid -1$인데, 보조 사실에 의해 둘 다 성립하지 않는다. 따라서 $\iota(p)$는 기약원이 아니다.

**(iii)⇒(iv).** 보조 사실에 의해 $\iota(p)$는 $0$이 아니고 가역원이 아니다. 기약원의 정의에 의해, $\iota(p)$가 기약원이 아니므로 $\iota(p) = \alpha\beta$이고 $\alpha$, $\beta$가 모두 가역원이 아닌 $\alpha, \beta \in \mathbb{Z}[i]$가 있다. 노름의 (2)에 의해 $N(\alpha)N(\beta) = N(\iota(p)) = p^2$이다. $\iota(p) \ne 0$이므로 $\alpha \ne 0$, $\beta \ne 0$이고, 노름의 (3), (4)에 의해 $N(\alpha) \ge 1$, $N(\alpha) \ne 1$, $N(\beta) \ne 1$이다. 따라서 $N(\alpha)$는 $p^2$의 양의 약수이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $N(\alpha)$는 $p^0 = 1$, $p^1 = p$, $p^2$ 가운데 하나이다. $N(\alpha) = p^2$이면 $p^2 \cdot 1 = p^2 = p^2 N(\beta)$이고 $p^2 \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $N(\beta) = 1$이 되어 어긋난다. 따라서 $N(\alpha) = p$이다.

**(iv)⇒(i).** 가우스 정수의 (3)에 의해 $\alpha = a + bi$인 정수 $a$, $b$가 있고, 노름의 정의에 의해 $p = N(\alpha) = a^2 + b^2$이다.

**(i)⇒(ii).** $p = a^2 + b^2$이고 $p \ne 2$라 하자. (ii)⇒(iii)에서처럼 $p$는 짝수가 아니므로 홀수인 소수이고, [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $p \equiv 1 \pmod 4$이거나 $p \equiv 3 \pmod 4$이다. $p \equiv 3 \pmod 4$라 하자. $p \mid p$이다. $p^2 \mid p$이면 $p^2$은 $p$의 양의 약수이므로 소수의 진술에 의해 $p^2 \le p$인데, $p \ge 2$와 (Z3)에 의해 $p^2 \ge 2p = p + p > p$이므로 (L1)과 어긋난다. 따라서 $p^2 \nmid p$이고, [[sum-of-two-squares-obstruction|두 제곱수의 합과 4k + 3 꼴의 소수]]의 (3)을 $n = p$로 쓰면 $p = x^2 + y^2$인 정수 $x$, $y$가 없다. 이것은 $p = a^2 + b^2$과 어긋나므로 $p \equiv 1 \pmod 4$이다.

**2.** 노름의 (1)에 의해 $\alpha\overline{\alpha} = \iota(N(\alpha)) = \iota(p)$이다. 노름의 (2)에 의해 $N(\overline{\alpha}) = N(\alpha) = p$이고, $p$는 소수이므로 노름의 (6)에 의해 $\alpha$와 $\overline{\alpha}$는 기약원이다. $p = a^2 + b^2$이면 $\alpha = a + bi$로 두면 $N(\alpha) = p$이고 가우스 정수의 (4)에 의해 $\overline{\alpha} = a + (-b)i$이다.

**3.** [[prime-divisors-of-quadratic-values|이차식의 값의 소인수]]의 (4)에 의해 $p_1, \dots, p_k$ 어느 것과도 다르고 $q \equiv 1 \pmod 4$인 소수 $q$가 있다. (1)의 (ii)⇒(i)에 의해 $q$는 두 제곱수의 합이다. $\blacksquare$
:::

## 예시와 반례

:::example[$41$을 두 제곱수의 합으로 쓰기]
$2 \le a \le 6$인 $a$마다 $41 = 2 \cdot 20 + 1 = 3 \cdot 13 + 2 = 4 \cdot 10 + 1 = 5 \cdot 8 + 1 = 6 \cdot 6 + 5$로 나머지가 $0$이 아니고 $7^2 = 49 > 41$이므로, [[quadratic-residue|이차잉여]]의 (8)에 의해 $41$은 소수입니다. $41 = 4 \cdot 10 + 1$이므로 $41 \equiv 1 \pmod 4$입니다.

증명을 따라가 봅니다. $9^2 + 1 = 82 = 41 \cdot 2$이므로 $x = 9$입니다. $\iota(41)$과 $9 + i$에 [[gaussian-integers-are-euclidean|가우스 정수는 유클리드 정역이다]]의 (1)의 나눗셈을 되풀이합니다. $N(9 + i) = 82$이고 $41 \cdot \overline{(9 + i)} = 369 - 41i$이며 $369 = 4 \cdot 82 + 41$, $-41 = (-1) \cdot 82 + 41$이고 $2 \cdot 41 \le 82$이므로 몫은 $4 - i$입니다.
$$
\begin{aligned}
(9 + i)(4 - i) &= 37 - 5i, \\
\iota(41) &= (9 + i)(4 - i) \\
&\quad + (4 + 5i)
\end{aligned}
$$
이고, 다음으로 $9 + i = (4 + 5i)(1 - i)$이어서 나머지가 $0$입니다. [[euclidean-domain-examples|유클리드 정역의 예]]의 (1)을 두 번 쓰고 $0\mathbb{Z}[i] = \{0\}$을 쓰면
$$
\begin{aligned}
&\iota(41)\mathbb{Z}[i] + (9 + i)\mathbb{Z}[i] \\
&\quad = (4 + 5i)\mathbb{Z}[i]
\end{aligned}
$$
이므로 $4 + 5i$는 $\iota(41)$을 나눕니다. 실제로 $N(4 + 5i) = 16 + 25 = 41$이고 $41 = 4^2 + 5^2$이며, (2)에 의해 $\iota(41) = (4 + 5i)(4 - 5i)$는 기약원 두 개의 곱입니다.
:::

:::counterexample[$4$로 나눈 나머지가 $3$인 소수 $19$]
$19 = 4 \cdot 4 + 3$이므로 $19 \equiv 3 \pmod 4$이고, $2 \le a \le 4$인 $a$마다 $19 = 2 \cdot 9 + 1 = 3 \cdot 6 + 1 = 4 \cdot 4 + 3$이며 $5^2 = 25 > 19$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $19$는 소수입니다. (1)의 (ii)가 성립하지 않으므로 (i), (iii), (iv)도 성립하지 않습니다. $19$는 두 제곱수의 합이 아니고, $\iota(19)$는 $\mathbb{Z}[i]$의 기약원이며, 노름이 $19$인 가우스 정수는 없습니다. 정수에서 소수인 $19$가 $\mathbb{Z}[i]$에서도 더 쪼개지지 않습니다.
:::

:::counterexample[소수가 아닌 $21$]
$21 = 4 \cdot 5 + 1$이므로 $21 \equiv 1 \pmod 4$이고, $\iota(21) = \iota(3)\iota(7)$이며 노름이 $9$와 $49$인 두 인수는 가역원이 아니므로 $\iota(21)$은 기약원이 아닙니다. 그런데 $3 \mid 21$이고 $21 = 2 \cdot 9 + 3$이므로 $9 \nmid 21$이며, $3 \equiv 3 \pmod 4$인 소수이므로 [[sum-of-two-squares-obstruction|두 제곱수의 합과 4k + 3 꼴의 소수]]의 (3)에 의해 $21$은 두 제곱수의 합이 아닙니다. 노름이 $21$인 가우스 정수도 없습니다. (1)의 "$p$가 소수"를 빼면 (ii)⇒(i)도 (iii)⇒(i)도 성립하지 않습니다.
:::

## 확인 질문

:::check[$37$은 두 제곱수의 합인가? 그렇다면 $\iota(37)$을 기약원의 곱으로 나타내라.]
그렇습니다. $2 \le a \le 6$인 $a$마다 $37$을 $a$로 나눈 나머지가 $1$, $1$, $1$, $2$, $1$이고 $7^2 = 49 > 37$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $37$은 소수이고, $37 = 4 \cdot 9 + 1$이므로 (1)에 의해 두 제곱수의 합입니다. 실제로 $37 = 1^2 + 6^2$이고, (2)에 의해 $\iota(37) = (1 + 6i)(1 - 6i)$는 기약원 두 개의 곱입니다.
:::

:::check[$\iota(53)$을 $\mathbb{Z}[i]$의 기약원 두 개의 곱으로 나타내라.]
$2 \le a \le 7$인 $a$마다 $53$을 $a$로 나눈 나머지가 $1$, $2$, $1$, $3$, $5$, $4$이고 $8^2 = 64 > 53$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $53$은 소수이고, $53 = 4 \cdot 13 + 1$이므로 (1)에 의해 두 제곱수의 합입니다. $a^2 \le 53$인 $a$에서 $53 - a^2$이 제곱수인지 보면 $53 - 4 = 49 = 7^2$이므로 $53 = 2^2 + 7^2$이고, (2)에 의해 $\iota(53) = (2 + 7i)(2 - 7i)$이며 두 인수는 기약원입니다.
:::
