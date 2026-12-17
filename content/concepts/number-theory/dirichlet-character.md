---
title: 법 q 의 디리클레 지표
title_en: Dirichlet Characters Modulo q
aliases: [디리클레 지표, 주 지표, 법 q 의 주 지표, Dirichlet character, principal character]
kind: definition
field: number-theory
msc: ["11A25", "11N13"]
level: undergrad
summary: 자연수 q 와 법 q 의 단원군 U(q) 의 1차원 지표 λ 에서, q 와 서로소인 정수 n 에는 λ([n]) 을, 서로소가 아닌 정수에는 0 을 대응시키는 함수 ℤ → ℂ 를 법 q 의 디리클레 지표라 한다. 법 q 의 디리클레 지표는 정확히 φ(q) 개이고, 1 에서 1, 법 q 로 합동인 두 정수에서 같은 값, 모든 두 정수의 곱에서 값의 곱을 갖는다. 값이 0 인 것은 q 와 서로소가 아닌 정수에서뿐이고 나머지 값은 절댓값이 1 이다. U(q) 의 모든 값이 1 인 지표에서 온 것을 주 지표 χ₀ 라 한다. 이 성질들로 디리클레 지표를 판정할 수 있다.
requires: [function, injective-surjective-bijective, subset-of-finite-set, prime-number, divisibility, inverse-modulo-n, greatest-common-divisor, euler-phi-function, congruence-modulo-n, congruence-arithmetic, equivalence-classes-equal-iff-related, coprime-to-modulus, integers-modulo-n, group, group-homomorphism, group-of-units-modulo-n, complex-field, modulus-of-complex-number, power-of-a-complex-number, sum-over-a-finite-set-in-an-abelian-group, character-of-a-representation, linear-characters, dual-group-of-finite-abelian-group]
proof: full
sources:
  - ref: avigad-morris-dirichlet-character
    loc: "3.3절 Dirichlet characters and L-series, main.tex:298–308 (p.17); 3.4절 Contemporary proofs of Dirichlet's theorem, main.tex:357–359 (p.19); 6.4절 De la Vallée-Poussin, main.tex:732 (p.37)"
    checked: original
    note: "출처(main.tex:298, p.17)는 1 이상인 정수 k 를 법으로 두고, k 와 서로소인 잉여류들이 곱셈으로 이루는 군을 (ℤ/kℤ)* 로, 그 원소의 개수를 φ(k) 로 쓴다. 이어서(main.tex:300–308) (ℤ/kℤ)* 위의 지표 χ 를 n 이 k 와 서로소이면 χ(n mod k), 아니면 0 인 함수 X : ℤ → ℂ 로 'lifted' 한 것을 'a Dirichlet character modulo k' 라 부른다. 이 항목의 정의가 이것이고, 출처의 X 가 이 항목의 χ_λ, 출처의 χ 가 이 항목의 λ 이다. 출처(main.tex:308)는 'Dirichlet characters are completely multiplicative, which is to say, X(mn) = X(m)X(n) for every m and n in ℤ' 라고 증명 없이 적고, 두 쪽 사이에 'one-to-one correspondence' 가 있으므로 같은 기호 χ 를 쓴다고 한다. 이 항목의 (2)의 (iv)가 완전 곱셈성이고 증명은 이 항목이 썼으며, (1)이 그 일대일 대응이다. 이 항목은 둘을 λ 와 χ_λ 로 나누어 쓴다. 출처(main.tex:359, p.19)는 서로소인 수에서 1, 아니면 0 인 지표를 'the principal character χ₀' 라 부른다. 이 항목의 (4)의 이름과 기호가 이것이다. 출처(main.tex:732, p.37)는 드 라 발레 푸생이 1896년 논문에서 든 'very important relations' 가운데 첫째와 둘째로 모든 지표와 n, n′ 에서 χ(n)χ(n′) = χ(nn′) 이라는 것과 n ≡ n′ (mod M) 이면 χ(n) = χ(n′) 이라는 것을 적는다. 이 항목의 (2)의 (iv)와 (ii)가 이것이다. 출처의 법은 k 이고 이 항목은 q 로 쓴다."
  - ref: mathlib4-dirichlet
    loc: "Mathlib/NumberTheory/DirichletCharacter/Basic.lean:42 (DirichletCharacter), 56 (apply_ne_zero_iff), 204 (level_one), 219 (map_zero'); Mathlib/NumberTheory/DirichletCharacter/Bounds.lean:35 (unit_norm_eq_one), 41 (norm_neg_one), 44 (norm_le_one)"
    checked: original
    note: "출처(Basic.lean:42)는 법 n 의 디리클레 지표를 ZMod n 에서 R 로의 곱셈 지표 MulChar (ZMod n) R 로 정의한다. 단원이 아닌 원소에서 값이 0 인 곱셈적 함수이다. 이 항목은 정의역을 ℤ 로 두고, 그런 함수가 정확히 디리클레 지표라는 것을 (5)로 진술한다. 출처 Basic.lean:56 의 apply_ne_zero_iff 는 정수 a 에서 χ a ≠ 0 인 것이 a 가 n 과 서로소일 때라는 것이고 이 항목의 (2)의 (iii)이다. Basic.lean:204 의 level_one 은 법 1 의 디리클레 지표가 1 뿐이라는 것이고, Basic.lean:219 의 map_zero' 는 n ≠ 1 이면 χ 0 = 0 이라는 것이다. 둘 다 이 항목의 (4)에 있다. Bounds.lean:35, 41, 44 는 단원에서 값의 노름이 1, −1 에서 노름이 1, 모든 값의 노름이 1 이하라는 것이고 이 항목의 (3)이다."
  - ref: metamath-set-mm
    loc: "set.mm:405839, df-dchr; set.mm:406056, dchrzrh1; set.mm:406074, dchrzrhmul; set.mm:406153, dchrn0; set.mm:406397, dchrabs; set.mm:406825, dchrhash"
    checked: original
    note: "출처 df-dchr(set.mm:405839–405843)는 법 n 의 디리클레 지표의 군을 ℤ/nℤ 의 곱셈 모노이드에서 ℂ 의 곱셈 모노이드로의 모노이드 준동형 가운데 단원이 아닌 원소에서 값이 0 인 것 전체로 정의하고 연산을 점마다 곱으로 둔다. 주석(set.mm:405834–405837)은 모노이드 준동형과 점마다 곱만 말하고, 단원이 아닌 원소에서 0 이라는 조건은 정의 식에 있다. 정의역이 ℤ/nℤ 이므로 이 항목의 (5)의 판정과 같은 내용을 정의로 삼은 것이다. 정수에서의 값은 ℤ → ℤ/nℤ 를 거쳐 읽는다. dchrzrh1(set.mm:406056)은 1 에서의 값이 1, dchrzrhmul(set.mm:406074)은 주석 'A Dirichlet character is completely multiplicative' 와 함께 정수 A, C 에서 X(L(A·C)) = X(L(A))·X(L(C)) 이고 이 항목의 (2)의 (i), (iv)이다. dchrn0(set.mm:406153)은 값이 0 이 아닌 것이 정확히 단원에서라는 것으로 (2)의 (iii), dchrabs(set.mm:406397)는 단원에서 절댓값이 1 이라는 것으로 (3)이다. dchrhash(set.mm:406825)는 주석 'There are exactly φ(N) Dirichlet characters modulo N. Part of Theorem 6.5.1 of [Shapiro] p. 230.' 과 함께 원소의 개수를 진술하고 (1)이다. Shapiro 의 번호와 쪽은 set.mm 의 주석이 적는 것이고 이 항목은 그 책으로 확인하지 않았다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 인용의 원문 대조, q = 1, 2 경계 확인"
---

:::statement
$q$는 자연수이다. $\mathbb{Z}_q$, 동치류 $[n]$과 그 곱 $[m][n] = [mn]$은 [[integers-modulo-n|법 n의 정수]], 법 $q$의 단원군 $U(q)$는 [[group-of-units-modulo-n|법 n 의 단원군]], $\gcd$와 서로소는 [[greatest-common-divisor|최대공약수]], 합동은 [[congruence-modulo-n|합동]], $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. $U(q)$는 유한 아벨군이고 그 지표군 $\widehat{U(q)}$와 상수함수 $u_{U(q)}$는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 것이다. 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]], 거듭제곱은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 것이다.

**디리클레 지표.** $\lambda \in \widehat{U(q)}$이면, 정수 $n$에서의 값이
$$
\chi_\lambda(n) = \begin{cases} \lambda([n]) & (\gcd(n, q) = 1), \\ 0 & (\gcd(n, q) \ne 1) \end{cases}
$$
인 함수 $\chi_\lambda : \mathbb{Z} \to \mathbb{C}$를 정한다. $\gcd(n, q) = 1$이면 $[n] \in U(q)$이므로 첫째 줄이 뜻을 갖는다. 이런 꼴의 함수, 곧 어떤 $\lambda \in \widehat{U(q)}$에 대하여 $\chi = \chi_\lambda$인 함수 $\chi : \mathbb{Z} \to \mathbb{C}$를 **법 $q$의 디리클레 지표**(Dirichlet character modulo $q$)라 하고, 그 전체의 집합을
$$
\mathfrak{X}_q = \{\chi_\lambda : \lambda \in \widehat{U(q)}\}
$$
로 쓴다. $u_{U(q)}$에서 온 것 $\chi_0 = \chi_{u_{U(q)}}$를 법 $q$의 **주 지표**(principal character)라 한다. 디리클레 지표의 값은 정수에서 정해지고, $U(q)$의 1차원 지표의 값은 $U(q)$의 원소에서 정해진다. 아래에서 $\chi$는 늘 디리클레 지표이고 $\lambda$는 늘 $U(q)$의 1차원 지표이다.

다음이 성립한다.

1. (원소의 개수) $\lambda, \lambda' \in \widehat{U(q)}$이고 $\chi_\lambda = \chi_{\lambda'}$이면 $\lambda = \lambda'$이다. 따라서 $\lambda$에 $\chi_\lambda$를 대응시키는 함수 $\widehat{U(q)} \to \mathfrak{X}_q$는 전단사이고, $\mathfrak{X}_q$는 원소가 $\varphi(q)$개인 유한집합이다. $\chi \in \mathfrak{X}_q$이면 $\chi = \chi_\lambda$인 $\lambda$는 $\gcd(n, q) = 1$인 모든 정수 $n$에서 $\lambda([n]) = \chi(n)$인 하나뿐인 원소이다.
2. (값의 성질) $\chi \in \mathfrak{X}_q$이고 $m$, $n$이 정수이면 다음이 성립한다.
   - (i) $\chi(1) = 1$이다.
   - (ii) $m \equiv n \pmod q$이면 $\chi(m) = \chi(n)$이다. 특히 $\chi(n + q) = \chi(n)$이다.
   - (iii) $\chi(n) \ne 0$인 것은 정확히 $\gcd(n, q) = 1$일 때이다.
   - (iv) $\chi(mn) = \chi(m)\chi(n)$이다.
3. (절댓값과 거듭제곱) $\chi \in \mathfrak{X}_q$이고 $n$이 정수이면 $|\chi(n)| \le 1$이다. $\gcd(n, q) = 1$이면 $|\chi(n)| = 1$이고 $\chi(n)^{\varphi(q)} = 1$이다. $\chi(-1)$은 $1$이나 $-1$이다.
4. (주 지표) $\chi_0(n)$은 $\gcd(n, q) = 1$이면 $1$, 아니면 $0$이다. $q = 1$이면 $\mathfrak{X}_1 = \{\chi_0\}$이고 모든 정수 $n$에서 $\chi_0(n) = 1$이다. $q \ge 2$이면 모든 $\chi \in \mathfrak{X}_q$에서 $\chi(0) = 0$이다. $\chi_0$이 아닌 법 $q$의 디리클레 지표가 있는 것은 정확히 $\varphi(q) \ge 2$일 때이고, 그때 $q \ge 3$이다. $q = 1$이나 $q = 2$이면 $\varphi(q) = 1$이고 $\mathfrak{X}_q = \{\chi_0\}$이다.
5. (판정) 함수 $f : \mathbb{Z} \to \mathbb{C}$가 법 $q$의 디리클레 지표인 것은 정확히 다음 넷이 모두 성립할 때이다.
   - (i) $f(1) = 1$이다.
   - (ii) $m \equiv n \pmod q$인 모든 정수 $m$, $n$에서 $f(m) = f(n)$이다.
   - (iii) 모든 정수 $m$, $n$에서 $f(mn) = f(m)f(n)$이다.
   - (iv) $\gcd(n, q) \ne 1$인 모든 정수 $n$에서 $f(n) = 0$이다.
:::

:::english
Let $q$ be a natural number. $\mathbb{Z}_q$ with its classes $[n]$, the group of units $U(q)$, $\gcd$, congruence, $\varphi$, the character group $\widehat{U(q)}$ with $u_{U(q)}$, $\iota$, the modulus and powers of complex numbers are those of the corresponding entries.

**Dirichlet characters.** For $\lambda \in \widehat{U(q)}$ define $\chi_\lambda : \mathbb{Z} \to \mathbb{C}$ by
$$
\chi_\lambda(n) = \begin{cases} \lambda([n]) & (\gcd(n, q) = 1), \\ 0 & (\gcd(n, q) \ne 1). \end{cases}
$$
A function $\chi : \mathbb{Z} \to \mathbb{C}$ of this form is a **Dirichlet character modulo $q$**, and the set of them is
$$
\mathfrak{X}_q = \{\chi_\lambda : \lambda \in \widehat{U(q)}\}.
$$
The character $\chi_0 = \chi_{u_{U(q)}}$ is the **principal character** modulo $q$. Below, $\chi$ always denotes a Dirichlet character and $\lambda$ a one-dimensional character of $U(q)$.

The following hold.

1. (Number) If $\chi_\lambda = \chi_{\lambda'}$, then $\lambda = \lambda'$. Hence the map sending $\lambda$ to $\chi_\lambda$ is a bijection $\widehat{U(q)} \to \mathfrak{X}_q$, and $\mathfrak{X}_q$ is a finite set with $\varphi(q)$ elements. For $\chi \in \mathfrak{X}_q$, the $\lambda$ with $\chi = \chi_\lambda$ is the unique one with $\lambda([n]) = \chi(n)$ whenever $\gcd(n, q) = 1$.
2. (Values) For $\chi \in \mathfrak{X}_q$ and integers $m$, $n$:
   - (i) $\chi(1) = 1$.
   - (ii) If $m \equiv n \pmod q$, then $\chi(m) = \chi(n)$; in particular $\chi(n + q) = \chi(n)$.
   - (iii) $\chi(n) \ne 0$ exactly when $\gcd(n, q) = 1$.
   - (iv) $\chi(mn) = \chi(m)\chi(n)$.
3. (Modulus and powers) $|\chi(n)| \le 1$ for every integer $n$. If $\gcd(n, q) = 1$, then $|\chi(n)| = 1$ and $\chi(n)^{\varphi(q)} = 1$. The value $\chi(-1)$ is $1$ or $-1$.
4. (Principal character) $\chi_0(n)$ is $1$ if $\gcd(n, q) = 1$ and $0$ otherwise. If $q = 1$, then $\mathfrak{X}_1 = \{\chi_0\}$ and $\chi_0(n) = 1$ for every integer $n$. If $q \ge 2$, then $\chi(0) = 0$ for every $\chi \in \mathfrak{X}_q$. There is a Dirichlet character modulo $q$ other than $\chi_0$ exactly when $\varphi(q) \ge 2$, and then $q \ge 3$. If $q = 1$ or $q = 2$, then $\varphi(q) = 1$ and $\mathfrak{X}_q = \{\chi_0\}$.
5. (Criterion) A function $f : \mathbb{Z} \to \mathbb{C}$ is a Dirichlet character modulo $q$ exactly when all of the following hold:
   - (i) $f(1) = 1$;
   - (ii) $f(m) = f(n)$ for all integers $m \equiv n \pmod q$;
   - (iii) $f(mn) = f(m)f(n)$ for all integers $m$, $n$;
   - (iv) $f(n) = 0$ for every integer $n$ with $\gcd(n, q) \ne 1$.
:::

## 직관

$U(q)$의 1차원 지표 $\lambda$는 법 $q$로 서로소인 잉여류에만 값을 줍니다. 정수 위에서 쓰려면 정수 $n$을 그 잉여류 $[n]$으로 보내 $\lambda$에 넣고, 잉여류가 $U(q)$에 들지 않는 정수, 곧 $q$와 서로소가 아닌 정수에는 $0$을 줍니다. 이렇게 만든 함수 $\chi_\lambda$가 디리클레 지표입니다. 값은 주기 $q$로 되풀이되고, $q$와 서로소인 자리에서는 단위원 위의 $1$ 의 거듭제곱근이며, 나머지 자리에서는 $0$입니다.

$\lambda$는 곱을 곱으로 보내므로 $\chi_\lambda$도 $q$와 서로소인 두 정수의 곱에서 값의 곱을 줍니다. 그런데 $\chi_\lambda$는 **모든** 두 정수 $m$, $n$에서 $\chi(mn) = \chi(m)\chi(n)$입니다. 한쪽이라도 $q$와 서로소가 아니면 곱 $mn$도 서로소가 아니어서 양쪽이 모두 $0$이 되기 때문입니다. 서로소가 아닌 자리에 $0$을 준 것이 이 성질을 지키는 선택입니다.

거꾸로 (5)는 디리클레 지표를 $U(q)$를 거치지 않고 알아보는 방법입니다. 주기 $q$이고, $1$에서 $1$이고, 곱을 곱으로 보내고, $q$와 서로소가 아닌 곳에서 $0$이면 디리클레 지표입니다. $q$와 서로소인 곳에서 값이 $0$이 아니라는 것은 따로 요구하지 않아도 됩니다. $q$와 서로소인 $n$에는 $nb \equiv 1$인 $b$가 있어 $f(n)f(b) = f(nb) = f(1) = 1$이기 때문입니다.

## 증명

:::idea
(1)은 $U(q)$의 모든 원소가 $q$와 서로소인 정수의 잉여류라는 것에서 나오고, 개수는 지표군의 개수 $|\widehat{U(q)}| = |U(q)| = \varphi(q)$를 옮깁니다. (2)–(4)는 $\lambda$의 성질을 정수로 옮기는데, 곱셈성에서는 "$m$이 $q$와 서로소가 아니면 $mn$도 서로소가 아니다"를 $\mathbb{Z}_q$의 역원으로 보입니다. (5)는 $\lambda([n]) = f(n)$으로 $U(q)$의 1차원 지표를 만듭니다.
:::

:::hint
- 정수 $a$에서 $[a] \in U(q)$인 것은 정확히 $\gcd(a, q) = 1$일 때입니다([[group-of-units-modulo-n|법 n 의 단원군]]의 (1)).
- $\mathbb{Z}_q$의 원소 $P$에 $PQ = QP = [1]$인 $Q$가 있으면 $P \in U(q)$입니다(같은 항목의 (3)).
- 1차원 지표의 값은 $0$이 아니고 절댓값이 $1$이며, $|G|$ 제곱하면 $1$입니다([[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (3)).
:::

:::proof
아래에서 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 정수 $a$, $b$에서 $[a] = [b]$인 것은 정확히 $a \equiv b \pmod q$일 때이다. 이것을 (가)라 부른다. 또 [[group-of-units-modulo-n|법 n 의 단원군]]의 (1)에 의해 정수 $a$에서 $[a] \in U(q)$인 것은 정확히 $\gcd(a, q) = 1$일 때이다. 이것을 (나)라 부른다.

먼저 다음을 보인다.

**(다)** 정수 $m$, $n$ 가운데 하나라도 $q$와 서로소가 아니면 $mn$도 $q$와 서로소가 아니다.

$\gcd(m, q) \ne 1$이라 하자($n$ 쪽도 같다). $\gcd(mn, q) = 1$이라고 가정하면 (나)에 의해 $[mn] \in U(q)$이고, 군 $U(q)$에서 $[mn]$의 역원 $[b]$가 있다. $Q = [n][b]$로 두면 [[integers-modulo-n|법 n의 정수]]의 (2), (3)에 의해 $[m]Q = [mn][b] = [1]$이고 곱셈의 교환법칙으로 $Q[m] = [1]$이다. 단원군의 (3)에 의해 $[m] \in U(q)$이고, (나)에 의해 $\gcd(m, q) = 1$이 되어 가정에 어긋난다. 따라서 $\gcd(mn, q) \ne 1$이다.

**1의 증명.** $\chi_\lambda = \chi_{\lambda'}$이라 하고 $u \in U(q)$라 하자. 단원군의 (1)의 정의에 의해 $u = [n]$이고 $\gcd(n, q) = 1$인 정수 $n$이 있다. 그러면 $\lambda(u) = \chi_\lambda(n) = \chi_{\lambda'}(n) = \lambda'(u)$이다. $u$가 아무것이었으므로 $U(q)$ 위의 함수로서 $\lambda = \lambda'$이다. 따라서 $\lambda$에 $\chi_\lambda$를 대응시키는 함수는 단사이고, $\mathfrak{X}_q$의 정의에 의해 전사이다. [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (2)에 의해 $\widehat{U(q)}$는 원소가 $|U(q)|$개인 유한집합이고, 단원군의 (5)에 의해 $|U(q)| = \varphi(q)$이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)의 첫 문장에 의해 전단사로 대응하는 $\mathfrak{X}_q$도 원소가 $\varphi(q)$개인 유한집합이다.

$\chi = \chi_\lambda$이면 $\gcd(n, q) = 1$인 모든 $n$에서 $\lambda([n]) = \chi(n)$이다. $\lambda'$도 이 성질을 가지면 그런 $n$마다 $\chi_{\lambda'}(n) = \lambda'([n]) = \chi(n)$이고, $\gcd(n, q) \ne 1$이면 $\chi_{\lambda'}(n) = 0 = \chi(n)$이므로 $\chi_{\lambda'} = \chi_\lambda$이고, 위에 의해 $\lambda' = \lambda$이다.

아래에서 $\chi = \chi_\lambda$이다.

**2의 증명.** (i) [[euler-phi-function|오일러 피 함수]]의 (2)에 의해 $1 \in P_q$이므로 $\gcd(1, q) = 1$이다. 단원군의 (2)에 의해 $[1]$은 $U(q)$의 항등원이고, 지표군의 (3)의 (i)에 의해 $\chi(1) = \lambda([1]) = 1$이다.

(ii) $m \equiv n \pmod q$라 하자. [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (1)에 의해 $\gcd(m, q) = 1$인 것은 정확히 $\gcd(n, q) = 1$일 때이다. 둘 다 서로소이면 (가)에 의해 $[m] = [n]$이므로 $\chi(m) = \lambda([m]) = \lambda([n]) = \chi(n)$이고, 둘 다 서로소가 아니면 $\chi(m) = 0 = \chi(n)$이다. $(n + q) - n = q \cdot 1$이므로 $n + q \equiv n \pmod q$이다.

(iii) $\gcd(n, q) = 1$이면 지표군의 (3)의 (i)에 의해 $\chi(n) = \lambda([n]) \ne 0$이다. $\gcd(n, q) \ne 1$이면 정의에 의해 $\chi(n) = 0$이다.

(iv) $m$, $n$이 둘 다 $q$와 서로소이면 법과 서로소인 수의 성질의 (2)에 의해 $\gcd(mn, q) = 1$이고, $[mn] = [m][n]$이며 $\lambda$가 준동형이므로 $\chi(mn) = \lambda([m][n]) = \lambda([m])\lambda([n]) = \chi(m)\chi(n)$이다. 하나라도 서로소가 아니면 (다)에 의해 $\gcd(mn, q) \ne 1$이므로 $\chi(mn) = 0$이고, $\chi(m)$, $\chi(n)$ 가운데 하나가 $0$이므로 $\chi(m)\chi(n) = 0$이다.

**3의 증명.** $\gcd(n, q) = 1$이면 지표군의 (3)의 (i)에 의해 $|\chi(n)| = |\lambda([n])| = 1$이고, (3)의 (iii)과 $|U(q)| = \varphi(q)$에 의해 $\chi(n)^{\varphi(q)} = \lambda([n])^{\varphi(q)} = 1$이다. $\gcd(n, q) \ne 1$이면 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|\chi(n)| = |0| = 0$이다. 어느 쪽이든 $|\chi(n)| \le 1$이다.

(2)의 (iv)와 (i)에 의해 $z = \chi(-1)$은 $z^2 = \chi((-1)(-1)) = \chi(1) = 1$을 만족한다. 따라서 체 $\mathbb{C}$에서 $(z - 1)(z + 1) = z^2 - 1 = 0$이다([[complex-field|복소수체]]). $z \ne 1$이면 $z - 1$의 역수가 있어 $z + 1 = (z - 1)^{-1}(z - 1)(z + 1) = 0$이므로 $z = -1$이다. 따라서 $\chi(-1) = 1$이거나 $\chi(-1) = -1$이다.

**4의 증명.** $\gcd(n, q) = 1$이면 $\chi_0(n) = u_{U(q)}([n]) = 1$이고, 아니면 정의에 의해 $0$이다.

$q = 1$이라 하자. 정수 $n$에서 $n - 1 = 1 \cdot (n - 1)$이므로 $n \equiv 1 \pmod 1$이고, (2)의 (i)의 증명에서 본 것처럼 $\gcd(1, 1) = 1$이므로 법과 서로소인 수의 성질의 (1)에 의해 $\gcd(n, 1) = 1$이다. 따라서 모든 $n$에서 $\chi_0(n) = 1$이다. 단원군의 (4)에 의해 $U(1) = \{[0]\}$은 원소가 하나인 군이고, 지표군의 (6)에 의해 $\widehat{U(1)} = \{u_{U(1)}\}$이다. 따라서 $\mathfrak{X}_1 = \{\chi_0\}$이다.

$q \ge 2$라 하자. [[greatest-common-divisor|최대공약수]]의 (iv)에 의해 $\gcd(0, q) = q \ne 1$이므로 (2)의 (iii)에 의해 $\chi(0) = 0$이다.

$\chi_0 \in \mathfrak{X}_q$이고 (1)에 의해 $\mathfrak{X}_q$는 원소가 $\varphi(q)$개이다. $\chi \in \mathfrak{X}_q$이고 $\chi \ne \chi_0$이면 $\{\chi_0\}$는 $\mathfrak{X}_q$와 다른 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $1 = |\{\chi_0\}| < \varphi(q)$이다. 거꾸로 $\varphi(q) \ge 2$이면 원소가 하나인 $\{\chi_0\}$은 $\mathfrak{X}_q$와 원소의 개수가 달라 $\mathfrak{X}_q$와 같지 않으므로 $\chi_0$이 아닌 $\chi \in \mathfrak{X}_q$가 있다. [[euler-phi-function|오일러 피 함수]]의 (3)에 의해 $\varphi(1) = 1$이고, $2$는 소수이므로 같은 항목의 (4)에 의해 $\varphi(2) = 1$이다. 따라서 $\varphi(q) \ge 2$이면 $q \ne 1, 2$, 곧 $q \ge 3$이고, $q = 1, 2$이면 $\mathfrak{X}_q$는 원소가 하나여서 $\{\chi_0\}$이다.

**5의 증명.** $f = \chi_\lambda$이면 (i)–(iv)는 (2)의 (i), (ii), (iv)와 정의이다.

거꾸로 $f$가 (i)–(iv)를 만족한다고 하자. $u \in U(q)$이면 $u = [n]$, $\gcd(n, q) = 1$인 정수 $n$이 있고, 다른 정수 $n'$도 $u = [n']$이면 (가)에 의해 $n \equiv n' \pmod q$이므로 (ii)에 의해 $f(n) = f(n')$이다. 따라서 $u = [n]$일 때 값이 $f(n)$인 함수 $\lambda : U(q) \to \mathbb{C}$가 하나로 정해진다.

$u = [n] \in U(q)$의 군 $U(q)$에서의 역원을 $[b]$라 하면 $[nb] = [1]$이므로 (가)에 의해 $nb \equiv 1 \pmod q$이고, (ii), (iii), (i)에 의해 $f(n)f(b) = f(nb) = f(1) = 1$이다. 따라서 $\lambda(u) = f(n) \ne 0$이다. $u = [m]$, $v = [n]$이 $U(q)$의 원소이면 $uv = [mn]$이므로 (iii)에 의해 $\lambda(uv) = f(mn) = f(m)f(n) = \lambda(u)\lambda(v)$이다. 따라서 $\lambda$는 군 $U(q)$에서 곱셈군 $\mathbb{C}^{\times}$로의 [[group-homomorphism|준동형]], 곧 $U(q)$의 [[linear-characters|1차원 지표]]이고 $\lambda \in \widehat{U(q)}$이다.

$\gcd(n, q) = 1$이면 $\chi_\lambda(n) = \lambda([n]) = f(n)$이고, $\gcd(n, q) \ne 1$이면 (iv)에 의해 $\chi_\lambda(n) = 0 = f(n)$이다. 따라서 $f = \chi_\lambda \in \mathfrak{X}_q$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 4 의 두 디리클레 지표]
$q = 4$이면 $\gcd(n, 4) = 1$인 것은 $n$이 홀수일 때이고, $U(4) = \{[1], [3]\}$은 원소가 둘인 군이며 $[3][3] = [9] = [1]$입니다. (1)에 의해 법 $4$의 디리클레 지표는 $\varphi(4) = 2$개입니다. 하나는 주 지표 $\chi_0$이고, 값은 $n$이 홀수이면 $1$, 짝수이면 $0$입니다.

다른 하나는 $\lambda([1]) = 1$, $\lambda([3]) = -1$인 $\lambda$에서 온 $\chi = \chi_\lambda$입니다. 이 $\lambda$는 1차원 지표입니다. 곱의 표 $[1][1] = [3][3] = [1]$, $[1][3] = [3][1] = [3]$과 값의 곱 $1 \cdot 1 = (-1)(-1) = 1$, $1 \cdot (-1) = (-1) \cdot 1 = -1$이 맞기 때문입니다. $n = 0, 1, 2, \dots, 7$에서 $\chi(n)$은 $0, 1, 0, -1, 0, 1, 0, -1$입니다. $-1 \equiv 3 \pmod 4$이므로 (2)의 (ii)에 의해 $\chi(-1) = \chi(3) = -1$이고 $\chi_0(-1) = \chi_0(3) = 1$입니다. 둘 다 (3)의 말대로 $1$이나 $-1$입니다. (2)의 (iv)도 확인할 수 있습니다. $\chi(3 \cdot 7) = \chi(21) = \chi(1) = 1$이고 $\chi(3)\chi(7) = (-1)(-1) = 1$입니다.
:::

:::counterexample[모든 값이 1 인 함수는 법이 2 이상이면 디리클레 지표가 아니다]
모든 정수에서 값이 $1$인 함수 $f : \mathbb{Z} \to \mathbb{C}$는 (5)의 (i)–(iii)을 모두 만족합니다. 그러나 $q \ge 2$이면 $\gcd(q, q) = q \ne 1$인데 $f(q) = 1 \ne 0$이므로 (iv)를 어깁니다. 따라서 $f \notin \mathfrak{X}_q$이고, 특히 주 지표 $\chi_0$와도 다릅니다. $\chi_0$는 $q$와 서로소가 아닌 정수에서 $0$입니다. $q = 1$일 때만 (4)에 의해 $f = \chi_0$입니다.
:::

## 확인 질문

:::check[법 2 의 디리클레 지표는 몇 개이고 무엇인가?]
$\varphi(2) = 1$이므로 (1)에 의해 하나뿐이고, 그것은 주 지표 $\chi_0$입니다. 값은 $n$이 홀수이면 $1$, 짝수이면 $0$입니다.
:::

:::check[$\chi \in \mathfrak{X}_q$이고 $\gcd(n, q) = 1$이면 $\chi(n)$의 역수는 무엇인가?]
$\gcd(n, q) = 1$이면 법 $q$에서 $n$의 [[inverse-modulo-n|역원]] $b$, 곧 $nb \equiv 1 \pmod q$인 정수 $b$가 있고, (2)에 의해 $\chi(n)\chi(b) = \chi(nb) = \chi(1) = 1$이므로 $\chi(n)^{-1} = \chi(b)$입니다. 또 (3)에 의해 $|\chi(n)| = 1$이므로 역수는 켤레 $\overline{\chi(n)}$과도 같습니다.
:::

:::check[(2)의 (iv)에서 $m = 0$이면 무엇을 말하는가?]
$\chi(0) = \chi(0)\chi(n)$입니다. $q \ge 2$이면 (4)에 의해 양쪽이 $0$이라 아무것도 말하지 않습니다. $q = 1$이면 $\chi_0(0) = 1$이고 $\chi_0(n) = 1$이라 $1 = 1 \cdot 1$입니다.
:::
