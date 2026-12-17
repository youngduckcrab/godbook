---
title: 실수값 디리클레 지표의 약수 합
title_en: The Divisor Sum of a Real Dirichlet Character
aliases: [실 지표의 약수 합, 지표의 약수 합, r(n), 1 ∗ χ, divisor sum of a real character, divisor sum of a quadratic character]
kind: theorem
field: number-theory
msc: ["11A25", "11N13"]
level: undergrad
summary: 법 q 의 실수값 디리클레 지표 χ 를 정수값 함수 s 로 쓰고, 자연수 n 의 양의 약수 d 에서 s(d) 를 더한 정수를 r(n) 이라 한다. r 는 곱셈적이고, 소수의 거듭제곱에서의 값은 s(p) 가 1, 0, −1 인 세 경우로 정해진다. 그래서 모든 r(n) 은 0 이상이고 제곱수에서는 1 이상이다. x 이하의 n 에서 r(n) 에 무게를 곱해 더한 합은 곱이 x 이하인 쌍 위의 합으로 쓸 수 있다.
requires: [function, real-number-arithmetic, order-properties-of-reals, floor-function, even-and-odd, prime-number, greatest-common-divisor, common-divisor-divides-gcd, euclids-lemma, prime-power-divisors, prime-factorization-exists, strong-induction, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, divisor-pairs, arithmetic-function, dirichlet-convolution, multiplicative-functions-closed-under-convolution, complex-field, group-homomorphism, sum-over-a-finite-set-in-an-abelian-group, dirichlet-character, real-dirichlet-characters]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:414305, dchrisum0fval; set.mm:414321, dchrisum0fmul; set.mm:414357, dchrisum0flblem1; set.mm:414452, dchrisum0flblem2; set.mm:414504, dchrisum0flb"
    checked: original
    note: "출처는 가정 dchrisum0f.f(set.mm:414301)로 자연수 b 에서 값이 Σ_{v | b} X(L(v)) 인 함수 F 를 두고(X 는 지표, L(v) 는 v 의 잉여류), dchrisum0fval(414305)은 그 값을 적으며 주석(414303–414304)은 F 를 'the divisor sum of a Dirichlet character' 라 부른다. 이 항목의 r 가 χ 가 실수값일 때의 F 이고 (1)의 (ii)가 그 값의 식이다. dchrisum0fmul(414321)은 gcd(A, B) = 1 인 자연수에서 F(AB) = F(A)F(B) 이고, 주석(414317–414320)은 F 가 'a multiplicative function (but not completely multiplicative)' 이라 하며 Shapiro 의 책의 Equation 9.4.27 이라 적는다. 이 항목의 (2)이고, 예시 'r(5)r(5) ≠ r(25)' 가 보이는 것이 그 주석의 'not completely multiplicative' 이다. dchrisum0flb(414504)는 가정 dchrisum0flb.r(414337)로 지표의 값이 실수라 두고 if(√A ∈ ℕ, 1, 0) ≤ F(A) 를 진술하며, 주석(414500–414503)은 'lower bounded by zero everywhere and one at the squares' 라 하고 Equation 9.4.29 라 적는다. 이 항목의 (4)이다. 그 증명은 dchrisum0flblem1(414357, 주석 'Base case, prime power.')이 소수의 거듭제곱에서, dchrisum0flblem2(414452, 주석 'Induction over relatively prime factors')가 서로소인 인수로 나누는 귀납으로 하고, 이 항목의 (3)과 (4)의 증명과 같은 길이다. Shapiro 의 번호는 set.mm 주석이 적는 것이고 이 사이트는 책에서 확인하지 못했다."
  - ref: mathlib4-dirichlet
    loc: "Mathlib/NumberTheory/LSeries/Nonvanishing.lean:84 (zetaMul), 88 (isMultiplicative_zetaMul), 99 (zetaMul_prime_pow_nonneg), 115 (zetaMul_nonneg)"
    checked: original
    note: "출처는 상수함수 1 인 산술함수와 χ 의 디리클레 곱을 zetaMul χ 로 정의하고(84줄, 그 위의 주석 82–83줄은 'the convolution of the constant function 1 with χ' 라 한다), isMultiplicative_zetaMul(88줄)은 지표에 다른 가정 없이 그것이 곱셈적이라는 것이다. zetaMul_prime_pow_nonneg(99줄)는 χ ^ 2 = 1 인 지표와 소수 p 에서 zetaMul χ (p ^ k) 가 0 이상이라는 것이고, 증명(105–112줄)은 χ(p) 가 0, 1, −1 인 세 경우로 나눈다. zetaMul_nonneg(115줄)는 모든 n 에서 0 이상이라는 것이고, 소인수분해에 따른 곱으로 소수의 거듭제곱의 경우로 돌린다(119–121줄). 이 항목의 (2), (3), (4)의 첫 문장이 같은 내용이다. 머리 주석(74–79줄)은 이 함수가 χ 가 이차 지표일 때 곱셈적이고 0 이상인 실수 값을 갖는다는 것을 보인다고 적는다."
  - ref: veklych-nonvanishing-real-characters
    loc: "main.tex:28–33 (pp.1–2)"
    checked: original
    note: "출처(main.tex:28, p.1)는 ζ(s) 와 L(s, χ) 의 디리클레 급수를 곱한 급수의 계수 c_n 이 1 과 χ 의 디리클레 곱, 곧 n 의 약수 l 에서 χ(l) 을 더한 것이고, χ 의 곱셈성에 의해 n 을 나누는 소수 p 마다 1 + χ(p) + ⋯ + χ(p)^a 꼴의 인수의 곱이라고 적는다(a 는 n 에서 p 의 지수). 이어 χ(p) 가 1, −1, 0 만 될 수 있으므로 a 가 홀수이면 그 인수가 1 + a, 0, 1 가운데 하나이고 짝수이면 1 + a, 1 가운데 하나라 적고(main.tex:30–31, p.2), 그래서 c_n ≥ 0 이고 n 이 제곱수이면 c_n ≥ 1 이라 적는다(main.tex:33, p.2). χ 가 실수값일 때 c_n 이 이 항목의 r(n) 이고, 출처의 두 경우는 이 항목의 (3), 결론은 (4)이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. set.mm 의 근거 줄과 폰 망골트 합의 어림을 수치로 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]]의 것이고, 실수값 디리클레 지표와 정수값 함수 $s$는 [[real-dirichlet-characters|실수값 디리클레 지표]]의 것이다. 산술함수, 곱셈적, 완전 곱셈적, $\mathbf{1}$은 [[arithmetic-function|산술함수]], 디리클레 곱 $\ast$는 [[dirichlet-convolution|디리클레 곱]]의 것이다. $\operatorname{Div}(n)$, $\operatorname{Div}_2(n)$, 약수 위의 합 $\sum_{d \mid n}$과 곱이 $x$ 이하인 쌍의 집합 $H(x)$는 [[divisor-pairs|약수의 쌍]]의 것이고, 소수의 거듭제곱 $p^k$($p^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. 실수의 유한 합 $\sum_{n=1}^{N}$은 [[finite-sum-of-reals|실수의 유한 합]], 유한집합 위의 실수의 합은 [[sum-over-a-finite-set|유한집합 위의 합]], 유한집합 위의 복소수의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, $\iota$는 [[complex-field|복소수체]]의 것이다.

$\chi$를 법 $q$의 실수값 디리클레 지표라 하고, $s : \mathbb{Z} \to \mathbb{Z}$를 $\chi = \iota \circ s$인 하나뿐인 함수라 하자(실수값 디리클레 지표의 (2)). 자연수 $n$에서의 값이 $s(n)$인 산술함수를 $s_{\mathbb{N}}$으로 쓴다. 이 이름은 이 항목 안에서만 쓴다.

**약수 합 $r$.** 자연수 $n$에 대하여
$$
r(n) = \sum_{d \mid n} s(d)
$$
로 두고, 이 정수를 $\chi$의 **약수 합**이라 한다. 이 강의에서 $r(n)$은 그때 다루는 실수값 디리클레 지표 $\chi$의 이 수를 가리킨다.

다음이 성립한다.

1. (여러 꼴)
   - (i) $s_{\mathbb{N}}$은 완전 곱셈적이고, $r = s_{\mathbb{N}} \ast \mathbf{1}$이다.
   - (ii) 모든 자연수 $n$에서 $\iota\bigl(r(n)\bigr) = \sum_{d \in \operatorname{Div}(n)} \chi(d)$이다. 오른쪽은 체 $\mathbb{C}$의 덧셈군에서 계산한다.
   - (iii) 모든 자연수 $n$에서 $r(n) = \sum_{(a, b) \in \operatorname{Div}_2(n)} s(a)$이다.
2. (곱셈성) $r$는 곱셈적이다. 곧 $r(1) = 1$이고, $\gcd(m, n) = 1$인 자연수 $m$, $n$에서 $r(mn) = r(m)\,r(n)$이다.
3. (소수의 거듭제곱) $p$가 소수이면 $s(p)$는 $1$, $0$, $-1$ 가운데 하나이고, $s(p) = 0$인 것은 정확히 $p \mid q$일 때이다. $0$ 이상인 정수 $k$에서 다음이 성립한다.
   - (i) $s(p) = 1$이면 $r(p^k) = k + 1$이다.
   - (ii) $s(p) = 0$이면 $r(p^k) = 1$이다.
   - (iii) $s(p) = -1$이면 $k$가 짝수일 때 $r(p^k) = 1$이고, $k$가 홀수일 때 $r(p^k) = 0$이다.
4. (부호) 모든 자연수 $n$에서 $r(n) \ge 0$이고, 모든 자연수 $m$에서 $r(m \cdot m) \ge 1$이다.
5. (곱이 $x$ 이하인 쌍 위의 합) $x$가 $0 \le x$인 실수이고, $1 \le n \le \lfloor x \rfloor$인 정수 $n$마다 실수 $g(n)$이 정해져 있으면
   $$
   \begin{aligned}
   &\sum_{n=1}^{\lfloor x \rfloor} r(n)\, g(n) \\
   &\quad = \sum_{(a, b) \in H(x)} s(a)\, g(ab)
   \end{aligned}
   $$
   이다. 오른쪽은 [[sum-over-a-finite-set|유한집합 위의 합]]이고, $(a, b) \in H(x)$이면 $1 \le ab \le \lfloor x \rfloor$이므로 $g(ab)$가 정해진다. $x < 1$이면 두 수는 모두 $0$이다.
:::

:::english
Let $q$ be a natural number, let $\chi$ be a real Dirichlet character modulo $q$, and let $s : \mathbb{Z} \to \mathbb{Z}$ be the unique function with $\chi = \iota \circ s$. Let $s_{\mathbb{N}}$ be the arithmetic function with values $s(n)$ (a name used only in this entry). For a natural number $n$, the integer $r(n) = \sum_{d \mid n} s(d)$ is called the **divisor sum** of $\chi$; in this course $r(n)$ denotes this number for the real character under consideration. Then:

1. (Several forms) (i) $s_{\mathbb{N}}$ is completely multiplicative and $r = s_{\mathbb{N}} \ast \mathbf{1}$. (ii) $\iota(r(n)) = \sum_{d \in \operatorname{Div}(n)} \chi(d)$. (iii) $r(n) = \sum_{(a, b) \in \operatorname{Div}_2(n)} s(a)$.
2. (Multiplicativity) $r$ is multiplicative.
3. (Prime powers) For a prime $p$, $s(p) \in \{1, 0, -1\}$, and $s(p) = 0$ exactly when $p \mid q$. For integers $k \ge 0$: if $s(p) = 1$ then $r(p^k) = k + 1$; if $s(p) = 0$ then $r(p^k) = 1$; if $s(p) = -1$ then $r(p^k)$ is $1$ for even $k$ and $0$ for odd $k$.
4. (Sign) $r(n) \ge 0$ for all natural numbers $n$, and $r(m \cdot m) \ge 1$ for all natural numbers $m$.
5. (Sum over pairs with product at most $x$) For real $x \ge 0$ and real numbers $g(n)$ given for $1 \le n \le \lfloor x \rfloor$, $\sum_{n=1}^{\lfloor x \rfloor} r(n) g(n) = \sum_{(a, b) \in H(x)} s(a) g(ab)$; both are $0$ when $x < 1$.
:::

## 직관

$\chi$의 값은 $-1$, $0$, $1$이므로 약수 위의 합 $r(n)$은 음수가 될 수도 있을 것처럼 보입니다. 그런데 $s$가 곱을 곱으로 보내므로 $r$는 곱셈적이고, $r(n)$은 $n$의 소인수분해에 나오는 소수의 거듭제곱마다의 값 $r(p^k) = 1 + s(p) + s(p)^2 + \cdots + s(p)^k$의 곱입니다. 이 값은 $s(p)$가 $1$이면 $k + 1$, $0$이면 $1$, $-1$이면 $1, 0, 1, 0, \dots$이 번갈아 나오므로 언제나 $0$ 이상이고, 곱도 $0$ 이상입니다.

$n$이 제곱수이면 모든 지수 $k$가 짝수이고, 짝수 $k$에서는 세 경우 모두 $r(p^k) \ge 1$이므로 곱도 $1$ 이상입니다. 그래서 $r(n)$을 모두 더하면 적어도 제곱수의 개수만큼은 커집니다. $\chi$가 실수값이 아니면 $\sum_{d \mid n} \chi(d)$는 실수가 아닐 수 있어서 이런 크기 비교를 할 수 없습니다.

(5)는 $r(n)$이 $n$의 약수의 쌍 $(a, b)$ 위의 $s(a)$의 합이라는 것을 $n \le x$에서 더해, 곱이 $x$ 이하인 쌍 전체 위의 합으로 바꾼 것입니다. 그러면 $r$의 합을 첫째 성분과 둘째 성분으로 나누어 계산할 수 있습니다.

## 증명

:::idea
(1)과 (2)는 $s$가 곱을 곱으로 보낸다는 것과, 곱셈적 함수에 $\mathbf{1}$을 디리클레 곱한 것이 곱셈적이라는 정리입니다. (3)은 그 정리가 주는 $r(p^k) = 1 + \sum_{j=1}^{k} s(p)^j$에서 세 경우를 계산합니다. (4)는 $n$에서 한 소수의 거듭제곱 $p^k$를 떼어 $r(n) = r(p^k)\, r(m)$으로 쓰고 $m$에 강한 귀납을 씁니다.
:::

:::hint
$s(p) = -1$일 때는 "$k$가 짝수이면 $(-1)^k = 1$이고 $r(p^k) = 1$, 홀수이면 $(-1)^k = -1$이고 $r(p^k) = 0$"을 함께 $k$에 대한 귀납으로 보입니다.
:::

:::hint
$m = p^e m'$이고 $p \nmid m'$이면 $m \cdot m = p^{2e} (m' \cdot m')$이고, 유클리드의 보조정리에 의해 $p \nmid m' \cdot m'$입니다.
:::

:::proof
[[real-dirichlet-characters|실수값 디리클레 지표]]의 번호를 "실 지표의"로, [[arithmetic-function|산술함수]]의 번호를 "산술함수의"로, [[prime-power-divisors|소수의 거듭제곱인 약수]]의 번호를 "거듭제곱의"로 인용한다.

**(1).** (i): 실 지표의 (2)의 (ii)에 의해 $s(1) = 1$이고 모든 자연수 $m$, $n$에서 $s(mn) = s(m)s(n)$이므로 $s_{\mathbb{N}}$은 완전 곱셈적이다. [[dirichlet-convolution|디리클레 곱]]의 정의에 의해 $(s_{\mathbb{N}} \ast \mathbf{1})(n) = \sum_{d \mid n} s(d)\,\mathbf{1}(n/d) = \sum_{d \mid n} s(d) = r(n)$이다.

(ii): [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 덧셈군 $(\mathbb{R}, +)$에서 $\mathbb{C}$의 덧셈군으로의 [[group-homomorphism|군 준동형]]이다. 약수 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (ii)에 의해 덧셈군 $(\mathbb{R}, +)$에서 만든 합과 같으므로, 그 항목의 (5)의 (i)에 의해 $\iota(r(n)) = \sum_{d \in \operatorname{Div}(n)} \iota(s(d)) = \sum_{d \in \operatorname{Div}(n)} \chi(d)$이다.

(iii): [[divisor-pairs|약수의 쌍]]의 (3)의 (i)을 $t(a, b) = s(a)$에 쓰면 $\sum_{(a, b) \in \operatorname{Div}_2(n)} s(a) = \sum_{d \mid n} s(d) = r(n)$이다.

**(2).** 산술함수의 (1)에 의해 완전 곱셈적인 $s_{\mathbb{N}}$은 곱셈적이고, [[multiplicative-functions-closed-under-convolution|곱셈적 함수의 디리클레 곱]]의 (3)의 (i)에 의해 $s_{\mathbb{N}} \ast \mathbf{1} = r$는 곱셈적이다.

**(3).** 실 지표의 (2)의 (i)에 의해 $s(p)$는 $-1$, $0$, $1$ 가운데 하나이고, $s(p) = 0$인 것은 정확히 $\gcd(p, q) \ne 1$일 때이다. $\gcd(p, q)$는 $p$의 양의 약수이므로 [[prime-number|소수]]의 정의에 의해 $1$이나 $p$이다. $\gcd(p, q) = p$이면 $p \mid q$이고([[greatest-common-divisor|최대공약수]]), 거꾸로 $p \mid q$이면 $p$는 $p$와 $q$의 공약수이므로 [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]에 의해 $p \mid \gcd(p, q)$이고 $\gcd(p, q) \ne 1$이다. 따라서 $s(p) = 0$인 것은 정확히 $p \mid q$일 때이다.

곱셈적 함수의 디리클레 곱의 (3)의 (i)을 $f = s_{\mathbb{N}}$에 쓰면 $r(p^k) = 1 + \sum_{j=1}^{k} s(p^j)$이다. $j \ge 1$에서 $s(p^j) = s(p)^j$이다. 실제로 $j = 1$이면 거듭제곱의 (1)의 (i)에 의해 $p^1 = p$이고, $s(p^j) = s(p)^j$이면 거듭제곱의 (1)의 (i)과 실 지표의 (2)의 (ii)에 의해 $s(p^{j+1}) = s(p^j \cdot p) = s(p)^j s(p) = s(p)^{j+1}$이다.

(i) $s(p) = 1$이면 모든 항이 $1$이므로 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (2)에 의해 $r(p^k) = 1 + k$이다.

(ii) $s(p) = 0$이면 $j \ge 1$에서 $s(p)^j = 0$이므로 합은 $0$이고 $r(p^k) = 1$이다.

(iii) $s(p) = -1$이라 하자. $u_k = 1 + \sum_{j=1}^{k} (-1)^j$로 두고, "$k$가 짝수이면 $(-1)^k = 1$이고 $u_k = 1$이며, $k$가 홀수이면 $(-1)^k = -1$이고 $u_k = 0$"을 $k$에 대한 귀납으로 보인다. $k = 0$은 짝수이고 $(-1)^0 = 1$, $u_0 = 1$이다([[finite-sum-of-reals|실수의 유한 합]]의 (2)). $k$에서 성립한다고 하자. [[even-and-odd|짝수와 홀수]]에 의해 $k$가 짝수이면 $k + 1$은 홀수이고 $(-1)^{k+1} = (-1)^k(-1) = -1$, 실수의 유한 합의 (3)에 의해 $u_{k+1} = u_k + (-1)^{k+1} = 1 - 1 = 0$이다. $k$가 홀수이면 $k + 1$은 짝수이고 $(-1)^{k+1} = (-1)(-1) = 1$, $u_{k+1} = 0 + 1 = 1$이다. $r(p^k) = u_k$이므로 (iii)이 성립한다.

**(4).** 세 경우 모두 $r(p^k)$는 $k + 1$, $1$, $0$ 가운데 하나이므로 $r(p^k) \ge 0$이고, $k$가 짝수이면 $k + 1$이나 $1$이므로 $r(p^k) \ge 1$이다.

*$r(n) \ge 0$.* [[strong-induction|강한 귀납법]]을 $n \ge 1$에 쓴다. [[divisor-pairs|약수의 쌍]]의 (1)의 (ii)에 의해 $\operatorname{Div}(1) = \{1\}$이므로 $r(1) = s(1) = 1 \ge 0$이다. $n \ge 2$이고 $1 \le m' < n$인 모든 $m'$에서 $r(m') \ge 0$이라 하자. [[prime-factorization-exists|소인수분해의 존재]]에 의해 $n$을 나누는 소수 $p$가 있다. 거듭제곱의 (5)에 의해 $n = p^e m$, $p \nmid m$인 $0$ 이상인 정수 $e$와 자연수 $m$이 있고, $p^1 \mid n$이므로 $e \ge 1$이다. 거듭제곱의 (2)에 의해 $p^e \ge p \ge 2$이므로 $n = p^e m \ge 2m > m$이다. 이 항목의 (2)와 산술함수의 (4)에 의해 $r(n) = r(p^e)\,r(m)$이고, $r(p^e) \ge 0$, 귀납 가정에 의해 $r(m) \ge 0$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iv)에 의해 $r(n) \ge 0$이다.

*$r(m \cdot m) \ge 1$.* 다시 강한 귀납법을 $m \ge 1$에 쓴다. $r(1 \cdot 1) = r(1) = 1$이다. $m \ge 2$이고 $1 \le m'' < m$인 모든 $m''$에서 $r(m'' \cdot m'') \ge 1$이라 하자. 위와 같이 $m$을 나누는 소수 $p$와 $m = p^e m'$, $p \nmid m'$, $e \ge 1$, $m' < m$인 $e$, $m'$을 잡는다. 거듭제곱의 (1)의 (ii)와 곱셈의 교환·결합법칙에 의해 $m \cdot m = p^{2e} (m' \cdot m')$이다. $p \mid m' \cdot m'$이면 [[euclids-lemma|유클리드의 보조정리]]의 (1)에 의해 $p \mid m'$이 되어 모순이므로 $p \nmid m' \cdot m'$이다. 이 항목의 (2)와 산술함수의 (4)에 의해 $r(m \cdot m) = r(p^{2e})\, r(m' \cdot m')$이다. $2e$는 짝수이므로 $r(p^{2e}) \ge 1$이고, 귀납 가정에 의해 $r(m' \cdot m') \ge 1$이다. 순서의 (4)의 (iii)에 의해 $r(p^{2e})\,r(m' \cdot m') \ge 1 \cdot r(m' \cdot m') \ge 1$이다.

**(5).** $N = \lfloor x \rfloor$로 두자. $1 \le n \le N$인 정수 $n$에서 (1)의 (iii)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)에 의해 $r(n)\,g(n) = \sum_{(a, b) \in \operatorname{Div}_2(n)} s(a)\,g(n)$이고, $(a, b) \in \operatorname{Div}_2(n)$이면 $ab = n$이므로 각 항은 $s(a)\,g(ab)$이다. $(a, b) \in H(x)$이면 $ab$는 $1 \le ab \le x$인 정수이므로 [[floor-function|바닥 함수]]의 (1)에 의해 $ab \le N$이고, $H(x)$ 위의 함수 $t(a, b) = s(a)\,g(ab)$가 정해진다. 약수의 쌍의 (5)의 첫째 등식에 의해
$$
\begin{aligned}
&\sum_{(a, b) \in H(x)} t(a, b) \\
&\quad = \sum_{n=1}^{N} \sum_{(a, b) \in \operatorname{Div}_2(n)} t(a, b) \\
&\quad = \sum_{n=1}^{N} r(n)\,g(n)
\end{aligned}
$$
이다. 둘째 등식은 실수의 유한 합의 (4)(범위 안의 항에만 의존)이다. $x < 1$이면 $N = 0$이고 약수의 쌍의 (5)의 마지막 문장에 의해 두 수는 $0$이다.
:::

## 예시와 반례

:::example[법 4 와 법 3 의 r(n)]
법 $4$의 주 지표가 아닌 지표에서 $s(n)$은 $n \equiv 1 \pmod 4$이면 $1$, $n \equiv 3 \pmod 4$이면 $-1$, 짝수이면 $0$입니다. $r(1), r(2), \dots, r(30)$은
$$
\begin{gathered}
1, 1, 0, 1, 2, 0, 0, 1, 1, 2, \\
0, 0, 2, 0, 0, 1, 2, 1, 0, 2, \\
0, 0, 0, 0, 3, 2, 0, 0, 2, 0
\end{gathered}
$$
입니다. $s(5) = 1$이므로 $r(5) = 2$, $r(25) = 3$이고, $s(3) = -1$이므로 $r(3) = 0$, $r(9) = 1$, $r(27) = 0$이며, $2 \mid 4$이므로 $2$의 거듭제곱에서는 늘 $1$입니다. 법 $3$의 주 지표가 아닌 지표($s(n)$은 $n \equiv 1$이면 $1$, $n \equiv 2$이면 $-1$, $3 \mid n$이면 $0$)에서는
$$
\begin{gathered}
1, 0, 1, 1, 0, 0, 2, 0, 1, 0, \\
0, 1, 2, 0, 0, 1, 0, 0, 2, 0, \\
2, 0, 0, 0, 1, 0, 1, 2, 0, 0
\end{gathered}
$$
입니다. 두 표 모두 음수가 없고, 제곱수 $1, 4, 9, 16, 25$에서 $1$ 이상입니다.
:::

:::example[r(5)r(5) ≠ r(25)]
법 $4$의 위 지표에서 $r(5) = 2$이므로 $r(5)\,r(5) = 4$이지만 $r(25) = 3$입니다. 그래서 $r$는 곱셈적이지만 완전 곱셈적은 아닙니다. (2)가 $\gcd(m, n) = 1$을 요구하는 까닭이 이것입니다.
:::

:::example[실수값이 아닌 지표에서는]
법 $5$에서 $\chi(2) = i$인 디리클레 지표 $\chi$를 생각하면 $\sum_{d \mid 2} \chi(d) = 1 + i$이고 $\sum_{d \mid 4} \chi(d) = 1 + i + i^2 = i$입니다. 이 값들은 실수인 복소수가 아니므로 "$0$ 이상"이라는 비교 자체를 할 수 없습니다. (4)는 $\chi$가 실수값이어서 $s$를 쓸 수 있을 때의 진술입니다.
:::

## 역사와 맥락

Metamath 의 set.mm 과 Lean 의 mathlib 은 모두 디리클레 정리의 형식 증명에서, 상수함수 $1$과 지표의 디리클레 곱이 곱셈적이고 실수값 지표에서는 값이 $0$ 이상이라는 것을 따로 정리로 둡니다. set.mm 은 여기에 제곱수에서 $1$ 이상이라는 것을 함께 진술합니다.

## 확인 질문

:::check[법 $4$의 위 지표에서 $r(45)$는 얼마입니까?]
$45 = 3^2 \cdot 5$이고 $\gcd(9, 5) = 1$이므로 (2)에 의해 $r(45) = r(9)\,r(5)$입니다. $s(3) = -1$이고 지수 $2$는 짝수이므로 $r(9) = 1$, $s(5) = 1$이므로 $r(5) = 2$이고, $r(45) = 2$입니다. 약수 $1, 3, 5, 9, 15, 45$에서 $s$를 직접 더해도 $1 - 1 + 1 + 1 - 1 + 1 = 2$입니다.
:::

:::check[$q = 1$이면 $r(n)$은 무엇입니까?]
법 $1$의 디리클레 지표는 주 지표 하나이고 모든 정수에서 $1$이므로 $s(d) = 1$입니다. 그래서 $r(n)$은 $n$의 양의 약수의 개수입니다. 이때 (3)은 모든 소수에서 $s(p) = 1$인 경우로, $r(p^k) = k + 1$입니다.
:::
