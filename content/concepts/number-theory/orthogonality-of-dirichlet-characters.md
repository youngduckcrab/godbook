---
title: 디리클레 지표의 직교 관계
title_en: Orthogonality Relations for Dirichlet Characters
aliases: [디리클레 지표의 합, 디리클레 지표로 잉여류 골라내기, orthogonality of Dirichlet characters, sum of a Dirichlet character]
kind: theorem
field: number-theory
msc: ["11A25", "11N13"]
level: undergrad
summary: 법 q 의 디리클레 지표 χ 를 연속한 q 개의 정수에서 더하면 χ 가 주 지표일 때 φ(q), 아니면 0 이다. 한 정수 n 과 q 와 서로소인 정수 a 에서, 지표마다 a 에서의 값의 켤레와 n 에서의 값을 곱해 모든 지표에 걸쳐 더하면 n ≡ a (mod q) 일 때 φ(q), 아니면 0 이다. 그래서 유한집합 위의 합에서 법 q 로 a 와 합동인 정수로 가는 원소만 골라 더한 것을 지표를 곱한 합들로 쓸 수 있다.
requires: [function, injective-surjective-bijective, finite-set, greatest-common-divisor, euler-phi-function, congruence-modulo-n, congruence-arithmetic, residues-modulo-n, equivalence-classes-equal-iff-related, coprime-to-modulus, integers-modulo-n, group-of-units-modulo-n, complex-field, complex-conjugate, complex-finite-sum, sum-over-a-finite-set-in-an-abelian-group, dual-group-of-finite-abelian-group, characters-of-finite-abelian-groups, roots-of-unity, orthogonality-of-characters-of-abelian-groups, dirichlet-character, products-and-conjugates-of-dirichlet-characters]
proof: full
sources:
  - ref: mathlib4-dirichlet
    loc: "Mathlib/NumberTheory/DirichletCharacter/Orthogonality.lean:61 (sum_characters_eq_zero), 71 (sum_characters_eq), 82 (sum_char_inv_mul_char_eq)"
    checked: original
    note: "출처(Orthogonality.lean:58–66)의 sum_characters_eq_zero 는 ZMod n 의 원소 a ≠ 1 에서 법 n 의 디리클레 지표 전체에 걸친 χ a 의 합이 0 이라는 것이고, 증명(63–66)은 χ a ≠ 1 인 χ 를 잡아 지표를 곱하는 전단사로 합이 그 χ a 배와 같음을 보인다. 71줄의 sum_characters_eq 는 그 합이 a = 1 이면 n.totient, 아니면 0 이라는 것이고 이 항목의 (4)이다. 82줄의 sum_char_inv_mul_char_eq 는 a 가 단원이면 χ(a⁻¹)χ(b) 의 합이 a = b 이면 n.totient, 아니면 0 이라는 것이고 이 항목의 (3)이다(단원에서 χ(a⁻¹) 은 χ(a) 의 켤레이다). 출처의 지표는 ZMod n 위의 함수이고 이 항목의 지표는 ℤ 위의 함수이다. 이 항목은 두 식을 유한 아벨군의 지표의 직교 관계에서 옮겨 얻는다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.2절 Group characters, Corollary 3.5 (main.tex:281–291, p.16); 3.4절 Contemporary proofs of Dirichlet's theorem, main.tex:343–353 (p.18); 6.4절 De la Vallée-Poussin, main.tex:732–762 (p.37–38)"
    checked: original
    note: "출처 Corollary 3.5(main.tex:281–287, p.16)는 유한 아벨군 G 의 g, h 에서 Σ_{χ∈Ĝ} χ(g) conj χ(h) 가 g = h 이면 |G|, 아니면 0 이라는 것이다. 출처(main.tex:343–353, p.18)는 log L(s, χ) 의 식 양쪽에 conj χ(m) 을 곱해 법 k 의 디리클레 지표 전체에 걸쳐 더하고, 합의 순서를 바꾼 뒤 Corollary 3.5 로 q ≡ m (mod k) 인 소수 q 만 남긴다('the crucial use of Corollary 3.5 to pick out the primes in the relevant residue class'). 이 항목의 (5)가 그 계산을 유한 합에서 진술한 것이다. 출처(main.tex:732–762, p.37–38)는 드 라 발레 푸생이 1896년 논문에서 지표 전체에 걸친 합 S_χ χ(n) 이 n ≡ 1 (mod M) 이 아니면 0 이고 그때는 φ(M) 이라고 적었다고 인용한다. 이 항목의 (4)가 이것이다."
  - ref: dirichlet-1837-arithmetic-progressions
    loc: "§. 1, main.tex:90–98, 150–155 (p.2–3); §. 6, main.tex:746–788 (p.13–14)"
    checked: original
    note: "출처(§. 6, main.tex:746–788, p.13–14)는 법이 소수 p 인 경우에 1, Ω, …, Ω^{p−2} 에 대응하는 식들에 차례로 1, Ω^{−γ_m}, …, Ω^{−(p−2)γ_m} 을 곱해 더하고, 1 + Ω^{hγ−γ_m} + ⋯ + Ω^{(p−2)(hγ−γ_m)} 이 hγ − γ_m ≡ 0 (mod p − 1) 일 때 p − 1, 아니면 0 이며 이 합동이 q^h ≡ m (mod p) 와 같다고 적는다. 지표를 원시근의 지수 γ 로 쓴 꼴의 (3)과 (5)이다. 출처는 § 1(main.tex:90–98, 150–155, p.2–3)에서 원시근 c 를 하나 고정해 n 의 지수 γ_n 을 정하고, ω^{p−1} = 1 의 p − 1 개의 근을 한 근 Ω 의 거듭제곱 Ω^0, …, Ω^{p−2} 로 쓴다. 예시 '법 5 의 지표 넷으로 잉여류 골라내기'는 이 계산에서 p = 5, 원시근 c = 2 로 둔 경우와 같은 발상이다(지표의 값을 생성원 [2] 에서의 값 ω ∈ {1, i, −1, −i} 의 거듭제곱으로 정한다)."
  - ref: metamath-set-mm
    loc: "set.mm:406765, dchrsum; set.mm:406852, sumdchr; set.mm:406871, dchr2sum; set.mm:406904, sum2dchr"
    checked: original
    note: "출처에서 법 n 의 디리클레 지표는 ℤ/nℤ 위의 함수이고, 아래 네 정리의 합 가운데 원소에 대한 합은 ℤ/nℤ 의 원소 전체 B 에 걸친다. dchrsum(set.mm:406765)은 지표 X 의 값을 B 전체에서 더하면 X 가 주 지표일 때 φ(n), 아니면 0 이라는 것이고 이 항목의 (1)에 해당한다. sumdchr(set.mm:406852)는 고정한 A ∈ B 에서 지표 전체에 걸친 x(A) 의 합이 A = 1 이면 φ(n), 아니면 0 이라는 것으로 (4)에 해당한다. dchr2sum(set.mm:406871)은 X(a)·conj Y(a) 를 a ∈ B 에서 더하면 X = Y 일 때 φ(n), 아니면 0 이라는 것으로 (2)에 해당하고, sum2dchr(set.mm:406904)은 A ∈ B 와 단원 C 에서 지표 전체에 걸친 x(A)·conj x(C) 의 합이 A = C 이면 φ(n), 아니면 0 이라는 것으로 (3)에 해당한다. 주석은 dchrsum 을 Shapiro 의 Theorem 6.5.1(p. 230)의 일부로, sumdchr 를 Theorem 6.5.1(p. 230)로, dchr2sum 과 sum2dchr 를 Theorem 6.5.2(p. 232)의 일부로 적는다. Shapiro 의 번호와 쪽은 set.mm 의 주석이 적는 것이고 이 항목은 그 책으로 확인하지 않았다. 이 항목의 (1), (2)는 B 대신 연속한 q 개의 정수에서 더한다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 인용의 원문 대조, q = 1, 2 경계 확인"
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$와 주 지표 $\chi_0$는 [[dirichlet-character|법 q 의 디리클레 지표]], 점마다 곱 $\chi\chi'$과 켤레 $\overline{\chi}$는 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 것이다. 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 유한 합 $\sum_{n=M+1}^{M+q}$는 [[complex-finite-sum|복소수의 유한 합]], 유한집합 위의 합 $\sum_{x \in X}$, $\sum_{\chi \in \mathfrak{X}_q}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고 체 $\mathbb{C}$의 덧셈군에서 계산한다. 아래의 $\frac{1}{\varphi(q)}$은 복소수 $\iota(\varphi(q))^{-1}$이다.

다음이 성립한다.

1. (연속한 $q$개의 정수에서의 합) $\chi \in \mathfrak{X}_q$이고 $M$이 $0$ 이상인 정수이면
   $$
   \begin{aligned}
   &\sum_{n=M+1}^{M+q} \chi(n) \\
   &\quad = \begin{cases} \iota(\varphi(q)) & (\chi = \chi_0), \\ 0 & (\chi \ne \chi_0) \end{cases}
   \end{aligned}
   $$
   이다.
2. (두 지표) $\chi, \chi' \in \mathfrak{X}_q$이고 $M$이 $0$ 이상인 정수이면
   $$
   \begin{aligned}
   &\sum_{n=M+1}^{M+q} \chi(n)\,\overline{\chi'(n)} \\
   &\quad = \begin{cases} \iota(\varphi(q)) & (\chi = \chi'), \\ 0 & (\chi \ne \chi') \end{cases}
   \end{aligned}
   $$
   이다.
3. (지표에 대한 합) $a$, $n$이 정수이고 $\gcd(a, q) = 1$이면
   $$
   \begin{aligned}
   &\sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)}\,\chi(n) \\
   &\quad = \begin{cases} \iota(\varphi(q)) & (n \equiv a \pmod q), \\ 0 & (n \not\equiv a \pmod q) \end{cases}
   \end{aligned}
   $$
   이다. $\gcd(n, q) \ne 1$이면 $n \not\equiv a \pmod q$이고 합의 모든 항이 $0$이다.
4. (한 정수에서의 값의 합) $n$이 정수이면
   $$
   \begin{aligned}
   &\sum_{\chi \in \mathfrak{X}_q} \chi(n) \\
   &\quad = \begin{cases} \iota(\varphi(q)) & (n \equiv 1 \pmod q), \\ 0 & (n \not\equiv 1 \pmod q) \end{cases}
   \end{aligned}
   $$
   이다.
5. (잉여류 골라내기) $X$가 유한집합이고 $p : X \to \mathbb{Z}$와 $t : X \to \mathbb{C}$가 함수이며, $a$가 $\gcd(a, q) = 1$인 정수라 하자. $X_a = \{x \in X : p(x) \equiv a \pmod q\}$로 두면($X_a$는 공집합일 수 있다)
   $$
   \begin{aligned}
   &\sum_{x \in X_a} t(x) \\
   &\quad = \frac{1}{\varphi(q)} \sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)} \\
   &\qquad \cdot \sum_{x \in X} \chi(p(x))\,t(x)
   \end{aligned}
   $$
   이다. 오른쪽은 $\chi$에서의 값이 $\overline{\chi(a)} \sum_{x \in X} \chi(p(x))\,t(x)$인 함수 $\mathfrak{X}_q \to \mathbb{C}$의 합에 $\iota(\varphi(q))^{-1}$을 곱한 것이다.
:::

:::english
Let $q$ be a natural number. $\mathfrak{X}_q$, the principal character $\chi_0$, pointwise products and conjugates, complex conjugation, $\iota$ and the reading convention, finite sums $\sum_{n=M+1}^{M+q}$ and sums over finite sets (computed in the additive group of $\mathbb{C}$) are those of the corresponding entries. Below, $\frac{1}{\varphi(q)}$ is the complex number $\iota(\varphi(q))^{-1}$.

The following hold.

1. (Sum over $q$ consecutive integers) For $\chi \in \mathfrak{X}_q$ and an integer $M \ge 0$,
   $$
   \begin{aligned}
   &\sum_{n=M+1}^{M+q} \chi(n) \\
   &\quad = \begin{cases} \iota(\varphi(q)) & (\chi = \chi_0), \\ 0 & (\chi \ne \chi_0). \end{cases}
   \end{aligned}
   $$
2. (Two characters) For $\chi, \chi' \in \mathfrak{X}_q$ and an integer $M \ge 0$,
   $$
   \begin{aligned}
   &\sum_{n=M+1}^{M+q} \chi(n)\,\overline{\chi'(n)} \\
   &\quad = \begin{cases} \iota(\varphi(q)) & (\chi = \chi'), \\ 0 & (\chi \ne \chi'). \end{cases}
   \end{aligned}
   $$
3. (Sum over characters) For integers $a$, $n$ with $\gcd(a, q) = 1$,
   $$
   \begin{aligned}
   &\sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)}\,\chi(n) \\
   &\quad = \begin{cases} \iota(\varphi(q)) & (n \equiv a \pmod q), \\ 0 & (n \not\equiv a \pmod q). \end{cases}
   \end{aligned}
   $$
   If $\gcd(n, q) \ne 1$, then $n \not\equiv a \pmod q$ and every term of the sum is $0$.
4. (Sum of values at one integer) For an integer $n$,
   $$
   \begin{aligned}
   &\sum_{\chi \in \mathfrak{X}_q} \chi(n) \\
   &\quad = \begin{cases} \iota(\varphi(q)) & (n \equiv 1 \pmod q), \\ 0 & (n \not\equiv 1 \pmod q). \end{cases}
   \end{aligned}
   $$
5. (Picking out a residue class) Let $X$ be a finite set, $p : X \to \mathbb{Z}$ and $t : X \to \mathbb{C}$ functions, and $a$ an integer with $\gcd(a, q) = 1$. With $X_a = \{x \in X : p(x) \equiv a \pmod q\}$ (possibly empty),
   $$
   \begin{aligned}
   &\sum_{x \in X_a} t(x) \\
   &\quad = \frac{1}{\varphi(q)} \sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)} \\
   &\qquad \cdot \sum_{x \in X} \chi(p(x))\,t(x).
   \end{aligned}
   $$
:::

## 직관

연속한 $q$개의 정수 $M + 1, \dots, M + q$는 법 $q$의 잉여류를 하나씩 지납니다. 그 가운데 $q$와 서로소인 것은 $U(q)$의 원소를 하나씩 지나고, 나머지에서는 $\chi$의 값이 $0$입니다. 그래서 (1)의 합은 $U(q)$의 1차원 지표 $\lambda$를 $U(q)$ 전체에서 더한 것과 같고, 아벨군의 지표의 직교 관계에 의해 $\lambda$가 모든 값이 $1$인 지표일 때만 $|U(q)| = \varphi(q)$이고 나머지에서는 $0$입니다. (1)은 블록의 시작 $M$에 상관없이 성립합니다.

(3)은 방향을 바꾸어 정수 $n$을 고정하고 지표 전체에 걸쳐 더합니다. $n$이 $q$와 서로소이면 이것은 지표군에서의 둘째 직교 관계이고, $[n] = [a]$일 때만 $\varphi(q)$입니다. $n$이 $q$와 서로소가 아니면 모든 $\chi(n)$이 $0$이므로 합도 $0$이고, 이때 $n$은 $a$와 합동일 수 없습니다. $a$가 $q$와 서로소라고 가정한 것은 이 때문입니다. 서로소가 아닌 $a$에서는 모든 $\overline{\chi(a)}$가 $0$이어서 $n \equiv a$일 때도 합이 $0$입니다.

(5)는 (3)을 도구로 쓴 것입니다. $\frac{1}{\varphi(q)}\sum_{\chi}\overline{\chi(a)}\chi(p(x))$는 $p(x) \equiv a$일 때 $1$, 아니면 $0$이므로, 이것을 $t(x)$에 곱해 더하면 $p(x)$가 $a$와 합동인 $x$만 남습니다. 소수나 정수를 법 $q$의 한 잉여류로 제한한 합을 다룰 때, 제한이 없는 합에 지표를 곱한 것들로 바꾸어 쓰는 길이 이것입니다.

## 증명

:::idea
(1)은 $M + 1, \dots, M + q$ 가운데 $q$와 서로소인 정수를 $U(q)$의 원소에 하나씩 대응시켜 아벨군의 지표의 직교 관계의 (1)로 옮깁니다. (2)는 $\chi\overline{\chi'}$에 (1)을 씁니다. (3)은 지표에 대한 합을 지표군 위의 합으로 옮겨 아벨군의 직교 관계의 (3)을 씁니다. (5)는 두 유한 합의 순서를 바꾸고 (3)을 씁니다.
:::

:::hint
- 정수 $a$에서 $[a] \in U(q)$인 것은 정확히 $\gcd(a, q) = 1$일 때입니다([[group-of-units-modulo-n|법 n 의 단원군]]의 (1)).
- $0$ 이상 $q - 1$ 이하인 두 정수가 법 $q$로 합동이면 같습니다([[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)).
- $\mathfrak{X}_q$ 위의 합은 $\widehat{U(q)}$ 위의 합으로 옮길 수 있습니다([[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 (5)).
:::

:::proof
아래에서 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 정수 $b$, $c$에서 $[b] = [c]$인 것은 정확히 $b \equiv c \pmod q$일 때이다. 이것을 (가)라 부른다. [[group-of-units-modulo-n|법 n 의 단원군]]의 (1)에 의해 정수 $b$에서 $[b] \in U(q)$인 것은 정확히 $\gcd(b, q) = 1$일 때이다. 이것을 (나)라 부른다. [[euler-phi-function|오일러 피 함수]]의 (2)에 의해 $\varphi(q) \ge 1$이므로 [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(\varphi(q)) \ne 0$이다.

**1의 증명.** $I = \{n \in \mathbb{Z} : M + 1 \le n \le M + q\}$로 두자.

*첫째 단계: $n$에 $[n]$을 대응시키는 함수 $I \to \mathbb{Z}_q$는 전단사이다.* $n, n' \in I$이고 $[n] = [n']$이면 (가)에 의해 $n \equiv n' \pmod q$이고, [[congruence-arithmetic|합동식의 계산]]의 (4)에 의해 $n - (M + 1) \equiv n' - (M + 1) \pmod q$이다. 두 수는 $0$ 이상 $q - 1$ 이하이므로 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 같고, $n = n'$이다. 거꾸로 $[b] \in \mathbb{Z}_q$이면 [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 $b - (M + 1) \equiv r \pmod q$이고 $0 \le r \le q - 1$인 정수 $r$이 있다. $n = M + 1 + r$로 두면 $n \in I$이고, 합동식의 계산의 (1)에 의해 $b \equiv n \pmod q$이므로 (가)에 의해 $[n] = [b]$이다.

*둘째 단계.* $I_U = \{n \in I : \gcd(n, q) = 1\}$로 두고, $n \in I_U$에 $[n]$을 대응시키는 함수를 $\rho : I_U \to U(q)$라 하자. (나)에 의해 값이 $U(q)$에 든다. 첫째 단계에 의해 $\rho$는 단사이다. $u \in U(q)$이면 첫째 단계에 의해 $[n] = u$인 $n \in I$가 있고, (나)에 의해 $\gcd(n, q) = 1$이므로 $n \in I_U$이고 $\rho(n) = u$이다. 따라서 $\rho$는 전단사이다.

*셋째 단계.* $\chi = \chi_\lambda$라 하자. $k$에 $M + k$를 대응시키는 함수 $\{1, \dots, q\} \to I$는 전단사이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (iii)과 [[complex-finite-sum|복소수의 유한 합]]의 (3)의 첨자 옮기기에 의해
$$
\begin{aligned}
\sum_{n \in I} \chi(n) &= \sum_{k=1}^{q} \chi(M + k) \\
&= \sum_{n=M+1}^{M+q} \chi(n)
\end{aligned}
$$
이다. $n \in I - I_U$이면 $\chi(n) = 0$이므로 아벨군 값의 유한집합 위의 합의 (7)의 (iii)과 (3)에 의해
$$
\begin{aligned}
\sum_{n \in I} \chi(n) &= \sum_{n \in I_U} \lambda(\rho(n)) \\
&= \sum_{u \in U(q)} \lambda(u)
\end{aligned}
$$
이다. [[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]]의 (1)에 의해 이 합은 $\lambda = u_{U(q)}$이면 $\iota(|U(q)|) = \iota(\varphi(q))$이고([[group-of-units-modulo-n|법 n 의 단원군]]의 (5)), 아니면 $0$이다. [[dirichlet-character|법 q 의 디리클레 지표]]의 (1)에 의해 $\lambda = u_{U(q)}$인 것은 정확히 $\chi_\lambda = \chi_{u_{U(q)}} = \chi_0$일 때이다.

**2의 증명.** [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 (1)에 의해 $\chi\overline{\chi'} \in \mathfrak{X}_q$이고, 정수 $n$에서 그 값은 $\chi(n)\overline{\chi'(n)}$이다. 같은 항목의 (2)에 의해 $\overline{\chi'}$은 군 $\mathfrak{X}_q$에서 $\chi'$의 역원이므로, $\chi\overline{\chi'} = \chi_0$인 것은 양쪽에 $\chi'$을 곱해 보면 정확히 $\chi = \chi'$일 때이다. (1)을 $\chi\overline{\chi'}$에 쓰면 (2)가 나온다.

**3의 증명.** 디리클레 지표의 곱과 켤레의 (5)에 의해
$$
\sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)}\,\chi(n) = \sum_{\lambda \in \widehat{U(q)}} \overline{\chi_\lambda(a)}\,\chi_\lambda(n)
$$
이다. $\gcd(a, q) = 1$이므로 모든 $\lambda$에서 $\chi_\lambda(a) = \lambda([a])$이다.

$\gcd(n, q) = 1$이라 하자. 그러면 $\chi_\lambda(n) = \lambda([n])$이고, 오른쪽은 $\sum_{\lambda} \overline{\lambda([a])}\,\lambda([n])$이다. 아벨군의 지표의 직교 관계의 (3)을 $G = U(q)$, $g = [a]$, $h = [n]$에 쓰면 이 합은 $[a] = [n]$이면 $\iota(|U(q)|) = \iota(\varphi(q))$, 아니면 $0$이다. (가)에 의해 $[a] = [n]$인 것은 정확히 $n \equiv a \pmod q$일 때이다.

$\gcd(n, q) \ne 1$이라 하자. 모든 $\lambda$에서 $\chi_\lambda(n) = 0$이므로 모든 항이 $0$이고, 아벨군 값의 유한집합 위의 합의 (4)의 (iii)에 의해 합은 $0$이다. 또 $n \equiv a \pmod q$였다면 법과 서로소인 수의 성질의 (1)에 의해 $\gcd(n, q) = 1$이었을 것이므로 $n \not\equiv a \pmod q$이다. 두 경우 모두 (3)의 식이 성립한다.

**4의 증명.** (3)을 $a = 1$에 쓴다. 오일러 피 함수의 (2)에 의해 $\gcd(1, q) = 1$이고, 디리클레 지표의 (2)의 (i)에 의해 모든 $\chi$에서 $\chi(1) = 1$이므로 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{\chi(1)} = 1$이다.

**5의 증명.** $x \in X$마다 (3)을 $n = p(x)$에 쓰면
$$
\sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)}\,\chi(p(x))
$$
는 $x \in X_a$이면 $\iota(\varphi(q))$, 아니면 $0$이다. 아벨군 값의 유한집합 위의 합의 (6)의 (i)(환 $\mathbb{C}$)과 (9)에 의해
$$
\begin{aligned}
&\sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)} \sum_{x \in X} \chi(p(x))\,t(x) \\
&\quad = \sum_{\chi \in \mathfrak{X}_q} \sum_{x \in X} \overline{\chi(a)}\,\chi(p(x))\,t(x) \\
&\quad = \sum_{x \in X} \sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)}\,\chi(p(x))\,t(x) \\
&\quad = \sum_{x \in X} t(x) \sum_{\chi \in \mathfrak{X}_q} \overline{\chi(a)}\,\chi(p(x))
\end{aligned}
$$
이다. 마지막 합의 $x$에서의 항은 $x \in X_a$이면 $\iota(\varphi(q))\,t(x)$이고 아니면 $0$이므로, 같은 항목의 (7)의 (iii)과 (6)의 (i)에 의해 마지막 합은 $\iota(\varphi(q)) \sum_{x \in X_a} t(x)$이다. 양변에 $\iota(\varphi(q))^{-1}$을 곱하면 (5)가 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[법 5 의 지표 넷으로 잉여류 골라내기]
$U(5)$는 $[2]$로 생성되는 순환군이므로($[2]^2 = [4]$, $[2]^3 = [3]$, $[2]^4 = [1]$) [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (ii)에 의해 $U(5)$의 1차원 지표는 $[2]$에서의 값이 $\mu_4 = \{1, i, -1, -i\}$([[roots-of-unity|1 의 거듭제곱근]]의 (5))의 원소마다 하나씩 있습니다. 따라서 법 $5$의 디리클레 지표는 $\chi(2)$가 $1, i, -1, -i$인 넷입니다. $\chi(2) = \omega$인 지표의 값은 $n = 1, 2, 3, 4, 5$에서 $1, \omega, \omega^3, \omega^2, 0$입니다($[3] = [2]^3$, $[4] = [2]^2$). (1)을 $\chi(2) = i$인 지표에서 확인하면 $1 + i + (-i) + (-1) + 0 = 0$입니다. (3)을 $a = 2$, $n = 7$에서 확인하면 $\overline{\chi(2)}\chi(7) = \overline{\omega}\,\omega = 1$이므로 합은 $4 = \varphi(5)$이고, 실제로 $7 \equiv 2 \pmod 5$입니다. $a = 2$, $n = 3$이면 항은 $\overline{\omega}\,\omega^3 = \omega^2$이고 $\omega^2$은 $1, -1, 1, -1$이므로 합이 $0$입니다.
:::

:::counterexample[법과 서로소가 아닌 첫째 항에서는 골라내지 못한다]
(3)과 (5)의 가정 $\gcd(a, q) = 1$을 빼면 식이 틀립니다. $q = 4$, $a = 2$, $n = 6$이면 $6 \equiv 2 \pmod 4$인데, 모든 $\chi \in \mathfrak{X}_4$에서 $\chi(2) = 0$이므로([[dirichlet-character|법 q 의 디리클레 지표]]의 (2)의 (iii)) $\sum_{\chi} \overline{\chi(2)}\chi(6) = 0 \ne \iota(\varphi(4))$입니다. 그래서 (5)의 오른쪽도 $0$이 되어, $p(x) \equiv 2 \pmod 4$인 $x$가 있어도 왼쪽의 합을 주지 못합니다.
:::

## 확인 질문

:::check[$q = 1$이면 (1)과 (4)는 무엇을 말하는가?]
[[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $\mathfrak{X}_1 = \{\chi_0\}$이고 모든 값이 $1$입니다. (1)의 합은 항 하나 $\chi_0(M + 1) = 1 = \iota(\varphi(1))$이고, $\chi \ne \chi_0$인 경우는 일어나지 않습니다. 모든 정수는 법 $1$로 $1$과 합동이므로 (4)의 합은 늘 $1 = \iota(\varphi(1))$입니다.
:::

:::check[(1)에서 $M + 1, \dots, M + q$ 대신 $q$개가 아닌 연속한 정수에서 더하면 비주 지표의 합이 $0$이라고 할 수 있는가?]
할 수 없습니다. 법 $4$의 비주 지표 $\chi$는 $1, 2, 3, 4$에서 $1, 0, -1, 0$이므로 네 수에서의 합은 $0$이지만, $1$ 하나에서의 합은 $1$이고 $1, 2$ 두 수에서의 합도 $1$입니다. (1)은 정확히 $q$개의 연속한 정수, 곧 잉여류를 하나씩 지나는 블록에서만 말합니다.
:::

:::check[(5)에서 $X = \{1, \dots, 10\}$, $p(x) = x$, $t(x) = 1$, $q = 3$, $a = 2$이면 왼쪽은 무엇인가?]
$X_2$는 $1$부터 $10$까지에서 $3$으로 나눈 나머지가 $2$인 수 $\{2, 5, 8\}$이므로 왼쪽은 $3$입니다. 오른쪽에서 $\mathfrak{X}_3$은 원소가 $\varphi(3) = 2$개이고, 주 지표가 아닌 지표 $\chi$는 $\chi(2)^2 = \chi(4) = \chi(1) = 1$이고 $\chi(2) \ne 1$이므로(그렇지 않으면 $\chi = \chi_0$) $\chi(2) = -1$입니다. 그러면 $\sum_{x=1}^{10}\chi_0(x) = 7$, $\sum_{x=1}^{10}\chi(x) = 1$입니다. $\overline{\chi_0(2)} = 1$, $\overline{\chi(2)} = -1$이므로 오른쪽은 $\frac{1}{2}(7 - 1) = 3$입니다.
:::
