---
title: 한 잉여류 위의 폰 망골트 합
title_en: The von Mangoldt Sum over a Residue Class
aliases: [잉여류의 Λ(n)/n 의 합, 법 q 로 a 인 n 의 Λ(n)/n 의 합, von Mangoldt sum over an arithmetic progression, residue class von Mangoldt sum]
kind: theorem
field: number-theory
msc: ["11N13"]
level: undergrad
summary: q 와 서로소인 정수 a 와 1 이상인 실수 x 에서, x 이하이고 법 q 로 a 인 자연수 n 의 Λ(n)/n 의 합에 φ(q) 를 곱한 것은 법 q 의 모든 디리클레 지표 χ 에 걸친 χ(a) 의 켤레와 S_χ(x) 의 곱의 합이다. 실수부를 취하면 주 지표의 항 Re S_χ₀(x) 와 나머지 지표의 항으로 나뉘고, 나머지 항은 각각 |S_χ(x)| 이하이다.
requires: [real-number-arithmetic, order-properties-of-reals, floor-function, sum-over-a-finite-set, congruence-modulo-n, greatest-common-divisor, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-finite-sum, group-homomorphism, sum-over-a-finite-set-in-an-abelian-group, von-mangoldt-function, dirichlet-character, products-and-conjugates-of-dirichlet-characters, orthogonality-of-dirichlet-characters, von-mangoldt-sum-for-principal-character, euler-phi-function, dirichlet-characters-examples, twisted-sums-examples]
proof: full
sources:
  - ref: mathlib4-dirichlet
    loc: "Mathlib/NumberTheory/LSeries/PrimesInAP.lean:91–93 (residueClass), 222 (residueClass_apply), 232 (residueClass_eq); 머리 주석 16–30"
    checked: original
    note: "PrimesInAP.lean:91–93 은 n 이 법 q 로 a 이면 Λ(n), 아니면 0 인 함수 ℕ → ℝ 를 residueClass a 로 정하고, 222 의 residueClass_apply 는 a 가 ZMod q 의 가역원(IsUnit)일 때 모든 n 에서 그 값이 (φ(q))⁻¹ Σ_χ χ(a⁻¹)χ(n)Λ(n) 이라는 것이며 232 의 residueClass_eq 는 같은 것을 함수의 등식으로 적는다. 머리 주석(16–30)은 증명의 둘째 단계를 'Show that this function can be written as a linear combination of functions of the form χ * Λ (pointwise product) with Dirichlet characters χ mod q' 라 적는다. mathlib 은 χ(a⁻¹) 를 쓰고 이 항목은 χ(a) 의 켤레를 쓴다(직교 관계의 (3)의 꼴). mathlib 은 이 등식을 n 마다 두고 L 급수로 넘어가며, 이 항목은 x 까지 더한 꼴로 진술한다."
  - ref: metamath-set-mm
    loc: "set.mm:414620, rpvmasum2"
    checked: original
    note: "rpvmasum2(set.mm:414620)는 φ(N) 과 x 이하이고 법 N 으로 A 인 n 의 Λ(n)/n 의 합의 곱에서 (log x)(1 − |W|) 를 뺀 것이 O(1) 이라는 것이고(W 는 X(n)/n 의 급수의 합이 0 인 주 지표가 아닌 지표의 집합, 414605), 주석(414613–414619)은 이것을 Shapiro 의 책의 Equation 9.4.3 이라 적는다. Shapiro 의 번호는 set.mm 주석이 적는 것이고 이 사이트는 책에서 확인하지 못했다. 이 항목은 그 근사식의 출발점인 등식을 상수 없이 진술한다."
  - ref: dirichlet-1837-arithmetic-progressions
    loc: "§. 6, main.tex:746–797 (pp.13–14)"
    checked: original
    note: "출처(§. 6, main.tex:749–797, pp.13–14)는 법이 홀수인 소수 p 일 때 log L 의 급수 전개 가운데 근 1, Ω, …, Ω^{p−2} 에 대응하는 것들에 차례로 1, Ω^{−γ_m}, …, Ω^{−(p−2)γ_m} 을 곱해 더하여, q^h ≡ m (mod p) 인 소수 q 와 자연수 h 위의 1/(h q^{h(1+ϱ)}) 의 합을 (1/(p − 1))(log L_0 + Ω^{−γ_m} log L_1 + ⋯ + Ω^{−(p−2)γ_m} log L_{p−2}) 로 쓴다. 이 항목의 (1)은 같은 골라내기를 log L 대신 x 까지의 폰 망골트 합 S_χ(x) 에 쓴 것이고, 출처의 Ω^{−hγ_m} 자리에 χ(a) 의 켤레가 온다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 법 7 의 지표 부분합 T 와 |T|^2 를 다시 계산하고 Dirichlet 1837 의 5절과 6절을 번역본 원문으로 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]]의 것이고, 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], $S_\chi$는 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]], 폰 망골트 함수 $\Lambda$는 [[von-mangoldt-function|폰 망골트 함수]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 합동은 [[congruence-modulo-n|합동]], $\gcd$는 [[greatest-common-divisor|최대공약수]], 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 유한집합 위의 실수의 합은 [[sum-over-a-finite-set|유한집합 위의 합]], 유한집합 위의 복소수의 합 $\sum_{\chi \in \mathfrak{X}_q}$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고 체 $\mathbb{C}$의 덧셈군에서 계산한다. 복소수 자리에 쓴 실수는 [[complex-field|복소수체]]의 (3)의 약속대로 $\iota$로 옮긴 것으로 읽고, 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

**한 잉여류 위의 합.** 정수 $a$와 $x \ge 1$인 실수 $x$에서 $\{n \in \mathbb{N} : n \le x,\ n \equiv a \pmod q\}$는 $\{1, \dots, \lfloor x \rfloor\}$의 부분집합이므로 유한집합이고, 그 위의 $\Lambda(n)/n$의 합을
$$
\sum_{\substack{1 \le n \le x \\ n \equiv a \pmod q}} \frac{\Lambda(n)}{n}
$$
로 쓴다. 이 집합은 공집합일 수 있고, 그때 합은 $0$이다.

다음이 성립한다. 아래에서 $a$는 $\gcd(a, q) = 1$인 정수이고 $x$는 $x \ge 1$인 실수이다.

1. (지표로 쓰기)
   $$
   \begin{aligned}
   &\varphi(q) \sum_{\substack{1 \le n \le x \\ n \equiv a \pmod q}} \frac{\Lambda(n)}{n} \\
   &\quad = \sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)}\, S_\chi(x)
   \end{aligned}
   $$
   이다. 오른쪽은 $\chi$에서의 값이 $\overline{\chi(a)}\, S_\chi(x)$인 함수 $\mathfrak{X}_q \to \mathbb{C}$의 합이고, 왼쪽은 실수를 $\iota$로 옮긴 것이다.
2. (실수부) $\chi$에서의 값이 실수 $\operatorname{Re}\bigl(\overline{\chi(a)}\, S_\chi(x)\bigr)$인 함수의 $\mathfrak{X}_q - \{\chi_0\}$ 위의 합을 써서
   $$
   \begin{aligned}
   &\varphi(q) \sum_{\substack{1 \le n \le x \\ n \equiv a \pmod q}} \frac{\Lambda(n)}{n} \\
   &\quad = \operatorname{Re} S_{\chi_0}(x) \\
   &\qquad + \sum_{\chi \in \mathfrak{X}_q - \{\chi_0\}} \operatorname{Re}\bigl(\overline{\chi(a)}\, S_\chi(x)\bigr)
   \end{aligned}
   $$
   이다. 이것은 실수 사이의 등식이다. $q = 1$이나 $q = 2$이면 $\mathfrak{X}_q - \{\chi_0\}$은 공집합이고 마지막 합은 $0$이다.
3. (한 항의 크기) 모든 $\chi \in \mathfrak{X}_q$에서 $\bigl|\operatorname{Re}\bigl(\overline{\chi(a)}\, S_\chi(x)\bigr)\bigr| \le |S_\chi(x)|$이다. $a = 1$이면 모든 $\chi \in \mathfrak{X}_q$에서 $\operatorname{Re}\bigl(\overline{\chi(1)}\, S_\chi(x)\bigr) = \operatorname{Re} S_\chi(x)$이다.
4. (부호와 위의 한계)
   $$
   0 \le \sum_{\substack{1 \le n \le x \\ n \equiv a \pmod q}} \frac{\Lambda(n)}{n} \le \sum_{n=1}^{\lfloor x \rfloor} \frac{\Lambda(n)}{n}
   $$
   이다.
:::

:::english
Let $q$ be a natural number and $a$ an integer with $\gcd(a, q) = 1$, and let $x \ge 1$ be real. $\mathfrak{X}_q$, $\chi_0$, $S_\chi$, $\Lambda$, $\varphi$ are those of the corresponding entries, and the sum over $1 \le n \le x$, $n \equiv a \pmod q$ is the sum over that finite set.

1. $\varphi(q) \sum_{n \le x,\ n \equiv a} \Lambda(n)/n = \sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)}\, S_\chi(x)$.
2. $\varphi(q) \sum_{n \le x,\ n \equiv a} \Lambda(n)/n = \operatorname{Re} S_{\chi_0}(x) + \sum_{\chi \ne \chi_0} \operatorname{Re}\bigl(\overline{\chi(a)}\, S_\chi(x)\bigr)$, an identity of real numbers.
3. $\bigl|\operatorname{Re}\bigl(\overline{\chi(a)}\, S_\chi(x)\bigr)\bigr| \le |S_\chi(x)|$ for every $\chi$, and for $a = 1$ this real part is $\operatorname{Re} S_\chi(x)$.
4. $0 \le \sum_{n \le x,\ n \equiv a} \Lambda(n)/n \le \sum_{n=1}^{\lfloor x \rfloor} \Lambda(n)/n$.
:::

## 직관

[[orthogonality-of-dirichlet-characters|디리클레 지표의 직교 관계]]의 (3)에 의해, $\gcd(a, q) = 1$이면 정수 $n$마다 $\sum_{\chi} \overline{\chi(a)}\chi(n)$은 $n \equiv a \pmod q$일 때 $\varphi(q)$, 아닐 때 $0$입니다. 그래서 $\Lambda(n)/n$에 이 합을 곱해 $n \le x$에서 더하면, 법 $q$로 $a$인 $n$의 항만 $\varphi(q)$배로 남습니다. 더하는 순서를 바꾸면 지표마다 $\overline{\chi(a)}$와 $\sum_{n} \chi(n)\Lambda(n)/n = S_\chi(x)$의 곱이 나옵니다. 그것이 (1)입니다.

왼쪽은 실수이므로 오른쪽도 실수인 복소수이고, 실수부만 보아도 정보를 잃지 않습니다. 주 지표의 항은 $\overline{\chi_0(a)} = 1$이라 $\operatorname{Re} S_{\chi_0}(x)$이고, 이것은 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 (3)에 의해 $\ln x$와 상수만큼만 다릅니다. 나머지 지표의 항이 모두 유계이면 왼쪽은 $\ln x$와 상수만큼만 다르고, 그러면 법 $q$로 $a$인 $n$의 $\Lambda(n)/n$의 합이 $x$와 함께 커진다는 것을 알게 됩니다. (2)와 (3)은 그 계산을 위해 실수부로 나눈 꼴입니다.

$\gcd(a, q) \ne 1$이면 직교 관계의 (3)을 쓸 수 없고, 실제로 (1)이 성립하지 않을 수 있습니다(아래 예).

## 증명

:::idea
직교 관계의 (5)(잉여류 골라내기)를 $X = \{1, \dots, \lfloor x \rfloor\}$, $p(n) = n$, $t(n) = \Lambda(n)/n$에 쓰고, 양변에 $\varphi(q)$를 곱합니다. (2)는 (1)의 실수부를 주 지표와 나머지로 나눈 것입니다.
:::

:::hint
$X$ 위의 합 $\sum_{n \in X} \chi(n)\,\Lambda(n)/n$은 $S_\chi(x)$이고, $X_a = \{n \in X : n \equiv a \pmod q\}$는 한 잉여류 위의 합의 집합과 같습니다.
:::

:::proof
$N = \lfloor x \rfloor$로 두고 $X = \{1, \dots, N\}$이라 하자. $1 \le x$이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $1 \le N \le x$이고, 자연수 $n$에서 $n \le x$인 것은 정확히 $n \le N$일 때이다(같은 항목의 (1)의 (i)). 그래서 $X_a = \{n \in X : n \equiv a \pmod q\}$는 정의의 집합 $\{n \in \mathbb{N} : n \le x,\ n \equiv a \pmod q\}$와 같다. 아벨군 값의 유한집합 위의 합의 번호를 "집합 합의"로, 디리클레 지표는 [[dirichlet-character|법 q 의 디리클레 지표]]의 번호를 "지표의"로 인용한다.

**(1).** 함수 $p : X \to \mathbb{Z}$를 $p(n) = n$으로, $t : X \to \mathbb{C}$를 $t(n) = \iota(\Lambda(n)/n)$으로 두자. [[orthogonality-of-dirichlet-characters|디리클레 지표의 직교 관계]]의 (5)에 의해
$$
\begin{aligned}
&\sum_{n \in X_a} t(n) \\
&\quad = \iota(\varphi(q))^{-1} \sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)} \\
&\qquad\quad \cdot \sum_{n \in X} \chi(n)\, t(n)
\end{aligned}
$$
이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 덧셈군 $(\mathbb{R}, +)$에서 $\mathbb{C}$의 덧셈군으로의 [[group-homomorphism|군 준동형]]이므로, 집합 합의 (5)의 (i)과 (2)의 (ii)에 의해 왼쪽은 실수의 합 $\sum_{n \in X_a} \Lambda(n)/n$을 $\iota$로 옮긴 것이고, 이것이 한 잉여류 위의 합이다. 또 $\chi \in \mathfrak{X}_q$마다 집합 합의 (2)의 (i)에 의해 $\sum_{n \in X} \chi(n)\, t(n) = \sum_{n=1}^{N} \chi(n)\Lambda(n)/n$이고, $x \ge 1$이므로 $S_\chi$의 정의에 의해 이것은 $S_\chi(x)$이다. 양변에 $\iota(\varphi(q))$를 곱하면, $\varphi(q) \ge 1$이므로 복소수체의 (2)의 (i)에 의해 $\iota(\varphi(q)) \ne 0$이고 $\iota(\varphi(q))\iota(\varphi(q))^{-1} = 1$이며, 복소수체의 (2)에 의해 $\iota(\varphi(q))$와 실수의 합을 옮긴 것의 곱은 그 곱을 옮긴 것이다. 그래서 (1)을 얻는다.

**(2).** [[complex-number|복소수]]의 (2)에 의해 $\operatorname{Re}(z + w) = \operatorname{Re} z + \operatorname{Re} w$이므로 $\operatorname{Re}$는 $\mathbb{C}$의 덧셈군에서 $(\mathbb{R}, +)$로의 군 준동형이다. (1)의 양변의 실수부를 취하면, 복소수체의 (2)의 (ii)에 의해 왼쪽은 실수 $\varphi(q) \sum \Lambda(n)/n$이고, 집합 합의 (5)의 (i)에 의해 오른쪽은 $\chi$에서의 값이 $\operatorname{Re}\bigl(\overline{\chi(a)}\, S_\chi(x)\bigr)$인 함수의 덧셈군 $(\mathbb{R}, +)$에서의 합이며, 집합 합의 (2)의 (ii)에 의해 이것은 [[sum-over-a-finite-set|유한집합 위의 합]]의 합과 같다. 유한집합 위의 합의 (5)의 (ii)를 $E = \{\chi_0\}$에 쓰고 (1)의 (iii)을 쓰면, 이 합은 $\chi_0$의 항과 $\mathfrak{X}_q - \{\chi_0\}$ 위의 합의 합이다. 지표의 (4)에 의해 $\gcd(a, q) = 1$이므로 $\chi_0(a) = 1$이고, [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{1} = 1$이므로 $\chi_0$의 항은 $\operatorname{Re} S_{\chi_0}(x)$이다. 그래서 (2)의 등식을 얻는다. $q = 1$이나 $q = 2$이면 지표의 (4)에 의해 $\mathfrak{X}_q = \{\chi_0\}$이므로 $\mathfrak{X}_q - \{\chi_0\}$은 공집합이고, 유한집합 위의 합의 (1)의 (ii)에 의해 마지막 합은 $0$이다.

**(3).** [[modulus-of-complex-number|복소수의 절댓값]]의 (6), (3), (2)에 의해 $\bigl|\operatorname{Re}\bigl(\overline{\chi(a)}\, S_\chi(x)\bigr)\bigr| \le |\overline{\chi(a)}|\,|S_\chi(x)| = |\chi(a)|\,|S_\chi(x)|$이고, 지표의 (3)에 의해 $|\chi(a)| \le 1$이므로 이것은 $|S_\chi(x)|$ 이하이다. $a = 1$이면 지표의 (2)의 (i)에 의해 $\chi(1) = 1$이고 켤레복소수의 (4)에 의해 $\overline{1} = 1$이므로 $\overline{\chi(1)}\, S_\chi(x) = S_\chi(x)$이다.

**(4).** [[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (ii)에 의해 모든 자연수 $n$에서 $0 \le \Lambda(n)/n$이다. 유한집합 위의 합의 (4)의 (ii)에 의해 왼쪽 부등식을 얻고, $X_a \subseteq X$이므로 같은 항목의 (5)의 (iii)과 (2)의 (i)에 의해 오른쪽 부등식을 얻는다.
:::

## 예시와 반례

:::example[법 5, a = 2, x = 10 에서]
$10$ 이하이고 법 $5$로 $2$인 자연수는 $2$, $7$이므로 한 잉여류 위의 합은 $\frac{\ln 2}{2} + \frac{\ln 7}{7} \approx 0.6246$이고, (1)의 왼쪽은 그 $4$배 $\approx 2.4982$입니다. [[dirichlet-characters-examples|디리클레 지표의 예]]의 (3)의 지표를 $\chi(2) = \omega$인 것으로 쓰면, $S_\chi(10)$은
$$
\begin{aligned}
&\omega\Bigl(\frac{\ln 2}{2} + \frac{\ln 7}{7}\Bigr) + \omega^3\Bigl(\frac{\ln 3}{3} + \frac{\ln 2}{8}\Bigr) \\
&\quad + \omega^2\Bigl(\frac{\ln 2}{4} + \frac{\ln 3}{9}\Bigr)
\end{aligned}
$$
입니다($n = 5, 10$의 항은 $\chi(5) = \chi(10) = 0$이고 $n = 1, 6$의 항은 $\Lambda = 0$입니다). $\omega$는 $1, i, -1, -i$ 가운데 하나이고 넷 모두에서 $\overline{\omega} = \omega^3$, $\omega^4 = 1$이므로 $\overline{\chi(2)}\, S_\chi(10)$의 세 괄호의 계수는 차례로 $1$, $\omega^2$, $\omega$입니다. $\omega$가 $1, i, -1, -i$를 돌 때 $\omega$의 합과 $\omega^2$의 합은 $0$이므로, 네 지표에 걸친 합은 첫째 괄호의 $4$배만 남아 (1)의 왼쪽과 같습니다.
:::

:::example[법 4, a = 1 에서 (2)]
법 $4$에서 $\mathfrak{X}_4 = \{\chi_0, \chi\}$이고 $a = 1$이면 (2)는 $2 \sum_{n \le x,\ n \equiv 1} \Lambda(n)/n = \operatorname{Re} S_{\chi_0}(x) + \operatorname{Re} S_\chi(x)$입니다. [[twisted-sums-examples|지표를 곱한 합의 예]]의 (4)에 의해 $x = 10$에서 두 $S$의 합의 절반은 $\frac{\ln 5}{5} + \frac{\ln 3}{9}$이고, 이것이 $10$ 이하이고 법 $4$로 $1$인 $n = 1, 5, 9$의 항의 합입니다.
:::

:::example[gcd(a, q) ≠ 1 이면 (1)이 깨진다]
$q = 4$, $a = 2$, $x = 10$이라 하자. $10$ 이하이고 법 $4$로 $2$인 자연수는 $2, 6, 10$이고 $\Lambda(6) = \Lambda(10) = 0$이므로, 한 잉여류 위의 합은 $\frac{\ln 2}{2}$이고 그 $\varphi(4) = 2$배는 $\ln 2 \ne 0$입니다. 그런데 법 $4$의 두 지표는 짝수에서 $0$이므로 $\overline{\chi(2)} = 0$이고 (1)의 오른쪽은 $0$입니다. 직교 관계의 (3)이 $\gcd(a, q) = 1$을 가정하는 까닭입니다.
:::

:::example[q = 1 에서]
$q = 1$이면 모든 정수가 법 $1$로 $a$이고 $\mathfrak{X}_1 = \{\chi_0\}$, $\varphi(1) = 1$입니다. (1)은 $\sum_{n=1}^{\lfloor x \rfloor} \Lambda(n)/n = S_{\chi_0}(x)$, 곧 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 $S_{\chi_0}(x)$의 정의 그 자체이고, (4)의 두 부등식 가운데 오른쪽은 등호입니다.
:::

## 역사와 맥락

디리클레는 1837 년의 논문에서 지표에 대응하는 식들에 $1$의 거듭제곱근을 곱해 더하는 방법으로 한 등차수열의 항만 남겼습니다. 형식 증명 라이브러리 mathlib 은 디리클레 정리의 증명 첫머리에서 한 잉여류에 제한한 폰 망골트 함수를 지표를 곱한 폰 망골트 함수의 선형결합으로 쓰고, Metamath 의 set.mm 은 이 선형결합을 $x$까지 더한 근사식에서 $L(1, \chi) = 0$인 지표의 개수를 셉니다.

## 확인 질문

:::check[(1)의 오른쪽이 실수인 복소수인 까닭은 무엇입니까?]
왼쪽이 실수를 $\iota$로 옮긴 것이기 때문입니다. 등식의 양쪽은 같은 복소수이므로 오른쪽의 허수부도 $0$입니다. 지표마다의 항 $\overline{\chi(a)}\, S_\chi(x)$는 실수가 아닐 수 있지만, 그 합은 실수입니다.
:::

:::check[$x$가 $1$ 이상 $2$ 미만이면 (1)의 두 쪽은 얼마입니까?]
$\lfloor x \rfloor = 1$이고 $\Lambda(1) = 0$이므로, 한 잉여류 위의 합은 $1 \equiv a \pmod q$이든 아니든 $0$이고, 모든 $\chi$에서 $S_\chi(x) = \chi(1)\Lambda(1)/1 = 0$입니다. 두 쪽 모두 $0$입니다.
:::
