---
title: 실수값 디리클레 지표
title_en: Real Dirichlet Characters
aliases: [실 디리클레 지표, 실지표, 실수값이 아닌 디리클레 지표, real Dirichlet character, real-valued Dirichlet character, quadratic Dirichlet character]
kind: theorem
field: number-theory
msc: ["11A25", "11N13"]
level: undergrad
summary: 법 q 의 디리클레 지표 χ 의 값이 모두 실수이면 실수값 디리클레 지표라 한다. 이것은 χ 의 켤레가 χ 인 것, χ² 이 주 지표인 것, 값이 −1, 0, 1 뿐인 것, χ 가 U(q) 의 실수값 지표에서 온 것과 같다. 실수값 디리클레 지표는 값이 −1, 0, 1 인 정수값 함수 s 로 χ = ι∘s 라 쓸 수 있고, s 는 주기가 q 이고 모든 두 정수의 곱에서 값의 곱을 갖는다. 실수값이 아닌 디리클레 지표는 그 켤레와 다르고 둘 다 주 지표가 아니다.
requires: [function, function-composition, greatest-common-divisor, congruence-modulo-n, integers-modulo-n, group-of-units-modulo-n, subgroup, subgroup-criteria, complex-field, complex-conjugate, modulus-of-complex-number, linear-characters, dual-group-of-finite-abelian-group, real-valued-characters-of-abelian-groups, dirichlet-character, products-and-conjugates-of-dirichlet-characters]
proof: full
sources:
  - ref: avigad-morris-dirichlet-character
    loc: "3.4절 Contemporary proofs of Dirichlet's theorem, main.tex:357–365 (p.19)"
    checked: original
    note: "출처(main.tex:357–361, p.19)는 디리클레 지표를 세 부류로 나눈다. 첫째는 주 지표 χ₀ 하나이고, 둘째는 'all those characters which take only real values (i.e. 0 or ±1), other than the principal character', 셋째는 'those characters which take at least one complex value' 이다. 이 항목의 정의는 둘째 부류에 주 지표를 더한 것이고, (1)의 (iv)가 괄호 안의 '0 or ±1' 이다. 출처는 셋째 부류에서 L(s, χ) 의 극한이 0 이 아니라는 것은 어렵지 않고 둘째 부류가 훨씬 어려우며 디리클레가 이차 형식의 이론을 썼다고 적는다(main.tex:365). 이 사이트는 '복소 지표'라는 이름 대신 '실수값이 아닌 디리클레 지표'라고 쓴다."
  - ref: mathlib4-dirichlet
    loc: "Mathlib/NumberTheory/LSeries/Nonvanishing.lean:99 (zetaMul_prime_pow_nonneg), 115 (zetaMul_nonneg); Mathlib/NumberTheory/DirichletCharacter/Basic.lean:542 (Odd), 545 (Even), 547 (even_or_odd)"
    checked: original
    note: "출처 Nonvanishing.lean 의 zetaMul_prime_pow_nonneg(99줄)과 zetaMul_nonneg(115줄)는 가정을 hχ : χ ^ 2 = 1 로 두고, 115줄 위의 주석은 이런 지표를 'quadratic character' 라 부른다. 증명(105줄)은 MulChar.isQuadratic_iff_sq_eq_one 으로 각 소수에서의 값이 0, 1, −1 가운데 하나라는 것을 쓴다. 이 항목의 (1)의 (iii)과 (iv)가 같다는 것이다. Basic.lean 의 Odd(542줄)와 Even(545줄)은 ψ(−1) = −1, ψ(−1) = 1 을 정의로 두고 even_or_odd(547줄)는 둘 가운데 하나라는 것이다. 이 항목의 (2)의 s(−1) 이 1 이나 −1 이라는 것에 해당한다."
  - ref: metamath-set-mm
    loc: "set.mm:406497, dchr1re; set.mm:409237, lgsdchr"
    checked: original
    note: "출처 dchr1re(set.mm:406497)는 주석 'The principal Dirichlet character is a real character.' 와 함께 주 지표의 값이 모두 실수라는 것이고 이 항목의 (4)의 첫 문장이다. lgsdchr(set.mm:409237)의 주석은 홀수인 자연수 N 에서 m 을 (m/N) 으로 보내는 함수를 'a real Dirichlet character modulo N' 이라 부르고, 진술은 그 함수가 지표이며 값이 실수라는 것이다(X : B --> RR). set.mm 은 값이 실수인 지표를 정의로 따로 두지 않고 이 꼴로 쓴다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 부분합 상수의 경계 경우와 지표표의 수치 확인"
---

:::statement
$q$는 자연수이다. $U(q)$, $\widehat{U(q)}$, $u_{U(q)}$, $\chi_\lambda$, $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]]의 것이고, 점마다 곱, 켤레 $\overline{\chi}$, 군 $\mathfrak{X}_q$와 그 안의 거듭제곱 $\chi^2 = \chi\chi$는 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 것이다. $U(q)$의 실수값 지표는 [[real-valued-characters-of-abelian-groups|실수값 지표]]의 것이고, 함수 $\iota$, 실수인 복소수와 $\iota(\mathbb{R})$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 합성 $\iota \circ s$는 [[function-composition|합성함수]]의 것이다.

**실수값 디리클레 지표.** $\chi \in \mathfrak{X}_q$의 값 $\chi(n)$이 모든 정수 $n$에서 실수인 복소수이면, 곧 $\chi(n) \in \iota(\mathbb{R})$이면, $\chi$를 법 $q$의 **실수값 디리클레 지표**(real Dirichlet character)라 한다. 실수값 디리클레 지표가 아닌 $\chi \in \mathfrak{X}_q$를 **실수값이 아닌 디리클레 지표**라 한다.

다음이 성립한다.

1. (판정) $\lambda \in \widehat{U(q)}$이고 $\chi = \chi_\lambda$이면 다음 다섯은 서로 같다.
   - (i) $\chi$는 실수값 디리클레 지표이다.
   - (ii) $\overline{\chi} = \chi$이다.
   - (iii) 군 $\mathfrak{X}_q$에서 $\chi^2 = \chi_0$이다. 곧 모든 정수 $n$에서 $\chi(n)^2 = \chi_0(n)$이다.
   - (iv) 모든 정수 $n$에서 $\chi(n)$은 $-1$, $0$, $1$ 가운데 하나이다.
   - (v) $\lambda$는 $U(q)$의 실수값 지표이다.
2. (정수값 함수로 쓰기) $\chi$가 법 $q$의 실수값 디리클레 지표이면 $\chi = \iota \circ s$인 함수 $s : \mathbb{Z} \to \mathbb{Z}$가 정확히 하나 있다. 곧 모든 정수 $n$에서 $\chi(n) = \iota(s(n))$이다. 이 $s$와 모든 정수 $m$, $n$에 대하여 다음이 성립한다.
   - (i) $s(n)$은 $-1$, $0$, $1$ 가운데 하나이고, $s(n) = 0$인 것은 정확히 $\gcd(n, q) \ne 1$일 때이다. $\gcd(n, q) = 1$이면 $s(n)^2 = 1$이다.
   - (ii) $s(1) = 1$이고 $s(mn) = s(m)s(n)$이다.
   - (iii) $m \equiv n \pmod q$이면 $s(m) = s(n)$이다. 특히 $s(n + q) = s(n)$이다.
   - (iv) $s(-1)$은 $1$이나 $-1$이다.
3. (실수값이 아닌 지표) $\chi \in \mathfrak{X}_q$가 실수값이 아닌 디리클레 지표이면 $\overline{\chi} \ne \chi$이고, $\chi \ne \chi_0$이며 $\overline{\chi} \ne \chi_0$이다. 또 $\overline{\chi}$도 실수값이 아닌 디리클레 지표이다.
4. (주 지표와 부분군) 주 지표 $\chi_0$는 실수값 디리클레 지표이고, 그 $s$는 $\gcd(n, q) = 1$이면 $1$, 아니면 $0$인 함수이다. 법 $q$의 실수값 디리클레 지표 전체의 집합은 군 $\mathfrak{X}_q$의 [[subgroup|부분군]]이다.
:::

:::english
Let $q$ be a natural number. $U(q)$, $\widehat{U(q)}$, $u_{U(q)}$, $\chi_\lambda$, $\mathfrak{X}_q$, $\chi_0$ and the numbered facts about them are those of the entry on Dirichlet characters; the pointwise product, the conjugate $\overline{\chi}$, the group $\mathfrak{X}_q$ and powers $\chi^2 = \chi\chi$ in it are those of the entry on products and conjugates. Real-valued characters of $U(q)$, $\iota$, real complex numbers and composition are those of the corresponding entries.

**Real Dirichlet characters.** If $\chi \in \mathfrak{X}_q$ takes a real complex number $\chi(n) \in \iota(\mathbb{R})$ at every integer $n$, then $\chi$ is called a **real Dirichlet character** modulo $q$. A $\chi \in \mathfrak{X}_q$ that is not a real Dirichlet character is called a **non-real Dirichlet character**.

The following hold.

1. (Criterion) For $\lambda \in \widehat{U(q)}$ and $\chi = \chi_\lambda$, the following five are equivalent.
   - (i) $\chi$ is a real Dirichlet character.
   - (ii) $\overline{\chi} = \chi$.
   - (iii) $\chi^2 = \chi_0$ in the group $\mathfrak{X}_q$, that is, $\chi(n)^2 = \chi_0(n)$ for all integers $n$.
   - (iv) $\chi(n)$ is one of $-1$, $0$, $1$ for every integer $n$.
   - (v) $\lambda$ is a real-valued character of $U(q)$.
2. (As an integer-valued function) If $\chi$ is a real Dirichlet character modulo $q$, there is exactly one function $s : \mathbb{Z} \to \mathbb{Z}$ with $\chi = \iota \circ s$, that is, $\chi(n) = \iota(s(n))$ for all integers $n$. For this $s$ and all integers $m$, $n$:
   - (i) $s(n)$ is one of $-1$, $0$, $1$, and $s(n) = 0$ exactly when $\gcd(n, q) \ne 1$. If $\gcd(n, q) = 1$, then $s(n)^2 = 1$.
   - (ii) $s(1) = 1$ and $s(mn) = s(m)s(n)$.
   - (iii) If $m \equiv n \pmod q$, then $s(m) = s(n)$; in particular $s(n + q) = s(n)$.
   - (iv) $s(-1)$ is $1$ or $-1$.
3. (Non-real characters) If $\chi \in \mathfrak{X}_q$ is a non-real Dirichlet character, then $\overline{\chi} \ne \chi$, $\chi \ne \chi_0$ and $\overline{\chi} \ne \chi_0$. Moreover $\overline{\chi}$ is also a non-real Dirichlet character.
4. (The principal character and a subgroup) The principal character $\chi_0$ is a real Dirichlet character, and its $s$ is $1$ at integers coprime to $q$ and $0$ elsewhere. The set of real Dirichlet characters modulo $q$ is a subgroup of the group $\mathfrak{X}_q$.
:::

## 직관

디리클레 지표 $\chi_\lambda$는 $q$와 서로소인 정수에서 $\lambda$의 값을 갖고 나머지에서 $0$입니다. $0$은 실수이므로, $\chi_\lambda$의 값이 모두 실수인지는 $\lambda$의 값이 모두 실수인지에 달려 있습니다. $U(q)$의 1차원 지표의 값은 절댓값이 $1$이므로 실수이면 $1$이나 $-1$이고, 그래서 실수값 디리클레 지표의 값은 $-1$, $0$, $1$ 셋뿐입니다.

켤레를 취하면 값이 실수인 자리는 그대로이고 실수가 아닌 자리는 바뀝니다. 그래서 "켤레가 자기 자신"이 "값이 모두 실수"와 같은 말이 됩니다. 또 $\overline{\chi}$는 $\chi$의 역원이므로, 이것은 $\chi$가 자기 자신의 역원, 곧 $\chi^2 = \chi_0$이라는 말과도 같습니다. 여기서 $\chi^2 = \chi_0$은 "$\chi(n)^2 = 1$"이 아닙니다. $q$와 서로소가 아닌 자리에서는 양쪽이 $0$입니다.

값이 $-1$, $0$, $1$뿐이므로 실수값 디리클레 지표는 정수값 함수 $s$를 $\iota$로 옮긴 것으로 볼 수 있습니다. 뒤에서 약수에 대한 합처럼 실수의 순서를 쓰는 계산을 할 때는 복소수 $\chi(n)$ 대신 정수 $s(n)$을 씁니다.

## 증명

:::idea
$\chi = \chi_\lambda$의 값과 $\lambda$의 값을 맞대어 (1)의 (i), (iv), (v)를 [[real-valued-characters-of-abelian-groups|실수값 지표]]의 (1)로 옮기고, (ii), (iii)은 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 (1)과 $\lambda$에 $\chi_\lambda$를 대응시키는 함수의 단사성으로 옮깁니다. (2)는 $\iota$가 단사라는 것과 디리클레 지표의 값의 성질에서 옵니다.
:::

:::hint
- $U(q)$의 모든 원소는 $q$와 서로소인 정수 $n$의 동치류 $[n]$입니다([[group-of-units-modulo-n|법 n 의 단원군]]의 정의).
- $\chi_\lambda = \chi_{\lambda'}$이면 $\lambda = \lambda'$입니다([[dirichlet-character|법 q 의 디리클레 지표]]의 (1)).
- $\iota$는 단사이고 $\iota(-1) = -1$, $\iota(0) = 0$, $\iota(1) = 1$입니다([[complex-field|복소수체]]의 (2)).
:::

:::proof
$U(q)$의 원소는 $\gcd(n, q) = 1$인 정수 $n$의 동치류 $[n]$이고([[group-of-units-modulo-n|법 n 의 단원군]]의 정의와 (1)), 그런 $n$에서 $\chi_\lambda(n) = \lambda([n])$이다. 이것을 (가)라 부른다.

**1의 증명.** (i)과 (v): $\chi(n)$이 모든 정수 $n$에서 실수이면, $u \in U(q)$마다 (가)의 $n$을 잡아 $\lambda(u) = \chi(n)$이 실수이므로 $\lambda$는 실수값 지표이다. 거꾸로 $\lambda$가 실수값 지표이면 $\gcd(n, q) = 1$인 $n$에서 $\chi(n) = \lambda([n])$은 실수이고, 나머지 $n$에서 $\chi(n) = 0$은 실수이다. 따라서 (i)과 (v)는 같다.

(v)와 (iv): $\lambda$가 실수값 지표이면 [[real-valued-characters-of-abelian-groups|실수값 지표]]의 (1)의 (iv)에 의해 $\lambda$의 값은 $1$이나 $-1$이므로 $\chi$의 값은 $1$, $-1$, $0$ 가운데 하나이다. 거꾸로 (iv)이면 $\chi$의 값은 모두 실수이므로 (i)이고, 따라서 (v)이다.

(v)와 (ii): [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 (1)에 의해 $\overline{\chi} = \overline{\chi_\lambda} = \chi_{\overline{\lambda}}$이다. [[dirichlet-character|법 q 의 디리클레 지표]]의 (1)에 의해 $\chi_{\overline{\lambda}} = \chi_\lambda$인 것은 정확히 $\overline{\lambda} = \lambda$일 때이고, 실수값 지표의 (1)에 의해 이것은 정확히 $\lambda$가 실수값 지표일 때이다.

(v)와 (iii): 곱과 켤레의 (1)에 의해 $\chi^2 = \chi_\lambda\chi_\lambda = \chi_{\lambda\lambda}$이고 $\chi_0 = \chi_{u_{U(q)}}$이므로, 디리클레 지표의 (1)에 의해 $\chi^2 = \chi_0$인 것은 정확히 군 $\widehat{U(q)}$에서 $\lambda^2 = \lambda\lambda = u_{U(q)}$일 때이고, 실수값 지표의 (1)에 의해 이것은 정확히 $\lambda$가 실수값 지표일 때이다. 군 $\mathfrak{X}_q$의 곱은 점마다 곱이므로 $\chi^2 = \chi_0$은 모든 정수 $n$에서 $\chi(n)^2 = \chi_0(n)$이라는 것이다.

**2의 증명.** (1)의 (iv)에 의해 각 정수 $n$에서 $\chi(n)$은 $\iota(-1) = -1$, $\iota(0) = 0$, $\iota(1) = 1$ 가운데 하나이다([[complex-field|복소수체]]의 (2)의 (i)). $s(n)$을 $\chi(n) = \iota(s(n))$인 $-1$, $0$, $1$ 가운데 하나로 정한다. $\iota$가 단사이므로 그런 정수는 하나뿐이고, 같은 까닭으로 $\chi = \iota \circ s$인 정수값 함수 $s$는 이것 하나뿐이다. 실제로 $s'$도 그런 함수이면 모든 $n$에서 $\iota(s'(n)) = \chi(n) = \iota(s(n))$이므로 $s'(n) = s(n)$이다.

(i): 디리클레 지표의 (2)의 (iii)에 의해 $\chi(n) = 0$, 곧 $s(n) = 0$인 것은 정확히 $\gcd(n, q) \ne 1$일 때이다. $\gcd(n, q) = 1$이면 $s(n)$은 $1$이나 $-1$이므로 $s(n)^2 = 1$이다.

(ii), (iii): 디리클레 지표의 (2)에 의해 $\iota(s(1)) = \chi(1) = 1 = \iota(1)$이고 $\iota(s(mn)) = \chi(mn) = \chi(m)\chi(n) = \iota(s(m))\iota(s(n)) = \iota(s(m)s(n))$이며, $m \equiv n \pmod q$이면 $\iota(s(m)) = \chi(m) = \chi(n) = \iota(s(n))$이다. $\iota$가 단사이므로 $s(1) = 1$, $s(mn) = s(m)s(n)$, $s(m) = s(n)$이다. $(n + q) - n = q$이므로 $n + q \equiv n \pmod q$이다.

(iv): 디리클레 지표의 (3)에 의해 $\chi(-1)$은 $1$이나 $-1$이고, $\iota$가 단사이므로 $s(-1)$도 그렇다.

**3의 증명.** $\chi$가 실수값이 아니면 (1)에서 (ii)가 성립하지 않으므로 $\overline{\chi} \ne \chi$이다. 아래 (4)에 의해 $\chi_0$는 실수값 디리클레 지표이므로 $\chi \ne \chi_0$이고, 곱과 켤레의 (2)에 의해 $\overline{\chi} = \chi_0$인 것은 정확히 $\chi = \chi_0$일 때이므로 $\overline{\chi} \ne \chi_0$이다. $\overline{\chi}$가 실수값 디리클레 지표라면 (1)에 의해 $\overline{\overline{\chi}} = \overline{\chi}$이고, [[complex-conjugate|켤레복소수]]의 (1)에 의해 $\overline{\overline{\chi}} = \chi$이므로 $\chi = \overline{\chi}$가 되어 앞의 것과 어긋난다.

**4의 증명.** 디리클레 지표의 (4)에 의해 $\chi_0$의 값은 $1$이나 $0$이므로 (1)의 (iv)에 의해 $\chi_0$는 실수값 디리클레 지표이고, (2)의 $s$는 $\gcd(n, q) = 1$이면 $1$, 아니면 $0$이다. 실수값 디리클레 지표 전체의 집합을 $R$이라 하면 $\chi_0 \in R$이므로 $R$은 공집합이 아니다. $\chi, \chi' \in R$이면 곱과 켤레의 (2)에 의해 $\chi'$의 역원은 $\overline{\chi'} = \chi'$이고, 모든 정수 $n$에서 $(\chi\overline{\chi'})(n) = \chi(n)\chi'(n)$은 두 실수인 복소수의 곱이므로 실수이다([[complex-field|복소수체]]의 (2)의 (iii)). 따라서 $\chi\overline{\chi'} \in R$이고, [[subgroup-criteria|부분군 판정법]]의 (2)에 의해 $R$은 부분군이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 5 의 실수값이 아닌 두 지표]
[[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 예 '법 5 의 지표 하나와 그 켤레'의 지표 $\chi$는 $n = 1, 2, 3, 4, 5$에서 값이 $1, i, -i, -1, 0$이므로 실수값이 아닌 디리클레 지표이고, 켤레 $\overline{\chi}$의 값 $1, -i, i, -1, 0$과 다릅니다. (1)의 (iii)도 실패합니다. $\chi(2)^2 = i^2 = -1$인데 $\chi_0(2) = 1$입니다. 반면 $\chi^2$의 값 $1, -1, -1, 1, 0$은 모두 $-1$, $0$, $1$이므로 $\chi^2$은 실수값 디리클레 지표이고, 그 $s$는 $n = 1, 2, 3, 4, 5$에서 $1, -1, -1, 1, 0$입니다.
:::

:::counterexample[값이 모두 실수여도 χ(n)² = 1 이 모든 n 에서 성립하지는 않는다]
(1)의 (iii)은 $\chi(n)^2 = \chi_0(n)$이지 $\chi(n)^2 = 1$이 아닙니다. 법 $4$의 주 지표가 아닌 지표 $\chi$([[dirichlet-character|법 q 의 디리클레 지표]]의 예 '법 4 의 두 디리클레 지표')는 실수값 디리클레 지표이지만 $\chi(2)^2 = 0 \ne 1$입니다. 모든 정수에서 $\chi(n)^2 = 1$인 디리클레 지표는 $\chi(q) \ne 0$이어야 하므로 $q = 1$일 때만 있고, 그때는 $\chi = \chi_0$뿐입니다.
:::

## 확인 질문

:::check[$q = 1$이나 $q = 2$이면 실수값이 아닌 디리클레 지표가 있는가?]
없습니다. [[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 이때 $\mathfrak{X}_q = \{\chi_0\}$이고, (4)에 의해 $\chi_0$는 실수값 디리클레 지표입니다. (3)에 따르면 실수값이 아닌 지표가 있으면 주 지표가 아닌 지표가 있어야 하므로, 실수값이 아닌 지표는 $q \ge 3$에서만 나올 수 있습니다.
:::

:::check[실수값 디리클레 지표 $\chi$의 $s$에서 $s(n)^2$은 무엇인가?]
$s(n)^2$은 (2)의 (i)에 의해 $\gcd(n, q) = 1$이면 $1$이고, 아니면 $s(n) = 0$이므로 $0$입니다. 곧 $s(n)^2$은 (4)의 주 지표의 $s$의 값과 같고, 이것이 (1)의 (iii) $\chi^2 = \chi_0$을 정수로 쓴 것입니다.
:::
