---
title: 근으로 정한 순환 부호
title_en: Cyclic Codes Defined by Roots
aliases: [근으로 정한 순환 부호, 최소다항식의 최소공배수, cyclic code defined by roots, zeros of a cyclic code]
kind: theorem
proof: full
field: information-theory
msc: ["94B15", "12E20"]
level: undergrad
summary: 유한체 F 를 단사인 준동형 ι 로 넓힌 유한체 E 의 원소 β 마다 그 최소다항식을 F 위의 다항식 m_β 로 되돌려 정한다. F 위의 다항식이 β 를 근으로 갖는 것은 정확히 m_β 로 나누어떨어질 때이고, β 를 q 제곱해도 m_β 는 같고, m_β 의 근은 정확히 β 를 q 제곱하기를 거듭해 얻는 원소들이어서 그 개수가 m_β 의 차수이다. 위수가 n 인 원소 ω 의 거듭제곱 몇 개의 최소다항식을 모아 최소공배수 g 를 잡으면 g 는 Xⁿ − 1 을 나누고, g 가 생성하는 순환 부호의 부호어는 정확히 그 다항식이 그 거듭제곱들을 모두 근으로 갖는 단어이다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, division-theorem, ring, field, ring-homomorphism, integers-modulo-n, finite-integral-domain-is-a-field, integral-domain, order-of-an-element, characteristic-of-a-ring, subfield, extension-field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, irreducible-polynomial, quotient-ring, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, factor-theorem-for-polynomials, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, order-of-a-finite-field, frobenius-map, element-of-order-n-in-extension-of-finite-field, least-common-multiple-of-polynomials, vector-space-over-a-field, block-code-and-minimum-distance, linear-code, cyclic-shift-and-cyclic-code, vectors-as-residues-mod-xn-minus-one, generator-polynomial-of-cyclic-code, cyclic-code-examples]
sources:
  - ref: judson-abstract-algebra
    loc: "22장 Finite Fields, 22.2절 Polynomial Codes 의 BCH Codes 소절, Theorem 22.22 와 그 증명, p.288; 같은 소절의 BCH 부호의 정의 문단, p.287; Example 22.23, p.288; 22.4절 Exercise 21, p.290; 22.5절 Additional Exercises: Error Correction for BCH Codes 의 Exercise 1, p.291; 22.4절 Exercise 4, 8, p.289; Hints and Answers 의 22.4.4, p.334; 23장 Galois Theory, 23.1절 Field Automorphisms 의 Corollary 23.9 의 증명, p.295; 22.2절 Example 22.17, p.284; Hints and Answers 의 22.4.11, p.334"
    checked: original
    note: "출처 Theorem 22.22 는 ℤ₂ 위의 BCH 부호 C = ⟨g(t)⟩ 에 대하여 (1) C 는 최소 거리가 d 이상인 BCH 부호, (2) 부호어 다항식 f(t) 가 C 에 드는 것은 1 ≤ i < d 에서 f(ω^i) = 0 일 때, (3) E 위의 성분을 갖는 행렬 H(행이 (1, ω^i, …, ω^{(n−1)i})) 가 C 의 parity-check matrix 라는 세 조건이 동치라고 진술한다. 이 항목의 (3)의 (iii)은 (1)⇔(2)의 부호어 판정을 아무 유한체 F 와 0 이상인 정수의 유한집합 A 로 넓혀 진술한 것이다. 출처의 (3)의 H 는 확대체 E 위의 행렬이어서 이 사이트의 검사 행렬(F 위의 행렬)이 아니므로 싣지 않았고, (2)의 (i)의 합의 꼴이 그 행렬로 곱한 것에 해당한다. 출처의 (1)⇒(2) 증명 둘째 문단은 'Conversely, suppose that f(ω^i) = 0 for 1 ≤ i ≤ d' 라고 적는데(원문 줄 14514), 진술의 범위는 1 ≤ i < d 이다. 출처의 (3)⇒(1) 증명은 근을 갖는 가장 작은 다항식이 g = lcm[m₁(x), …, m_{2r}(x)] 라고 적는다. 출처는 ℤ₂ 를 E 의 부분체로 보고 최소다항식을 ℤ₂ 위에서 잡는다. 이 항목은 F 를 ι 로 E 에 넣고, ι(F) 위의 최소다항식을 F[X] 로 되돌린 것을 m_β 로 부른다((1)). Example 22.23 은 ω 가 1 + x + x⁴ 의 근일 때 'ω² and ω⁴ are also roots of m₁(x)' 라고 적는데, 이것은 (1)의 (vi)(q = 2)의 경우이다. 출처 Exercise 21(p.290)은 유한체의 프로베니우스 사상 α ↦ α^p 가 자기동형이라는 연습문제이다. (1)의 (vi), (vii)의 증명이 쓰는 q제곱 사상이 ι(F) 를 고정한다는 것은 출처 Corollary 23.9 의 증명(p.295)이 |F| = pⁿ 일 때 σ(α) = α^{pⁿ} 이 F 를 고정한다고 하는 것과 같다. 22.4절 Exercise 4(p.289)는 x³ + x² + 1 의 근 α 로 원소가 8 개인 체를 만들고 x³ + x² + 1 이 ℤ₂(α) 에서 분해됨을 보이라 하고, 그 힌트(p.334)는 α 말고 두 근을 더 찾으라 한다. 이것은 (1)의 (viii)(q = 2 이고 β 가 원소가 8 개인 체의 1 이 아닌 원소이면 m_β 의 근이 β, β², β⁴ 이다)와 (4)의 (ii)를 f₂ 에 쓴 경우와 같은 대상이다. Exercise 8(p.289)은 ℤ₂[x]/⟨x³ + x + 1⟩ 과 ℤ₂[x]/⟨x³ + x² + 1⟩ 이 동형인지 묻는데, (4)의 (iii)은 두 다항식 f₁, f₂ 가 모두 같은 체 E 안에 근을 갖는다는 것을 보인다. 22.5절 Exercise 1(p.291)은 받은 단어 w(t) 에 대하여 s_i = w(ω^i)(i = 1, …, 2r)를 증후라 부르고 'w(t) is a code polynomial if and only if s_i = 0 for all i' 를 보이라는 연습문제로, (3)의 (iii)의 ℤ₂, A = {1, …, 2r} 인 경우이다. (4)가 쓰는 x⁷ − 1 = (1 + x)(1 + x + x³)(1 + x² + x³) 은 Example 22.17(p.284)의 분해이고, 22.4절 Exercise 11 의 힌트(p.334)도 이 분해를 쓰라고 한다. 예시 '길이 7인 이진 순환 부호를 근 하나로 판정하기'의 순환 부호는 Example 22.17 에서 1 + t + t³ 이 생성하는 (7, 4)-block code 와 같은 부호이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$F$와 $E$는 [[order-of-a-finite-field|유한체]]이고 $q = |F|$이며, $\iota : F \to E$는 $\iota(1) = 1$인 단사인 [[ring-homomorphism|환 준동형]]이라 하자. [[extension-field|확대체]]의 (3)의 (iii)에 의해 $\iota(F)$는 $E$의 부분체이고, $\iota$의 공역을 $\iota(F)$로 둔 함수 $\iota_0 : F \to \iota(F)$는 환 동형사상이다. $E = F$이고 $\iota$가 항등함수인 경우도 허락한다. 다항식환 $F[X]$, 계수 $\operatorname{coef}_k$, 상수 다항식과 읽는 약속, 나누어떨어짐 $g \mid h$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 대입한 값 $f(r)$과 계수를 $\iota$로 옮긴 다항식 $f^{\iota} \in E[X]$는 [[evaluation-homomorphism|대입 준동형]]의 것이다. [[subfield|부분체]]의 (3)의 (iv)에 의해 $\iota(F)[X] \subseteq E[X]$이다. 기약은 [[irreducible-polynomial|기약 다항식]]의 뜻이고, $\gamma \in E$의 $\iota(F)$ 위에서의 대수적, 최소다항식, 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이며, 차수 $[E : \iota(F)]$는 [[extension-field|확대체]]의 것이다. 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 위수가 $n$인 원소는 [[element-of-order-n-in-extension-of-finite-field|유한체의 확대에서 위수가 n인 원소]]의 것이며, 최소공배수 $\operatorname{lcm}$은 [[least-common-multiple-of-polynomials|다항식의 최소공배수]]의 것이다. $\mathcal{R}_n$, $\pi_n$, $\operatorname{pol}$, $\lambda_n$은 [[vectors-as-residues-mod-xn-minus-one|단어와 Xⁿ − 1 로 나눈 나머지의 대응]]의 것이고, 순환 부호, 생성 다항식, "$g$가 생성하는 길이 $n$인 순환 부호"는 [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 것이다.

**$F$ 위의 최소다항식 $m_\beta$.** $\beta \in E$가 $\iota(F)$ 위에서 대수적이면(아래 (1)의 (i)에 의해 늘 그렇다), $c^{\iota}$가 $\beta$의 $\iota(F)$ 위의 최소다항식인 $c \in F[X]$가 정확히 하나 있다. 이 $c$를 $m_\beta$로 쓰고 $\beta$의 ($\iota$를 거친) **$F$ 위의 최소다항식**이라 한다. $\iota$를 밝혀야 하면 "$\iota$에 대한 $m_\beta$"라고 쓴다. 아래첨자는 $E$의 원소이고, [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (7)의 $m_K$(아래첨자가 밑체)와는 다른 쓰임이다.

다음이 성립한다. 아래에서 $\beta \in E$, $c \in F[X]$이다.

1. (최소다항식 $m_\beta$)
   - (i) $\beta$는 $\iota(F)$ 위에서 대수적이다. 따라서 $m_\beta$가 정해진다.
   - (ii) $m_\beta$는 $F$ 위의 모닉 기약 다항식이고, $\deg m_\beta$는 $\beta$의 $\iota(F)$ 위의 차수와 같으며, $1 \le \deg m_\beta \le [E : \iota(F)]$이다.
   - (iii) $c^{\iota}(\beta) = 0$인 것은 정확히 $F[X]$에서 $m_\beta \mid c$일 때이다.
   - (iv) $h \in F[X]$가 $F$ 위의 모닉 기약 다항식이고 $h^{\iota}(\beta) = 0$이면 $h = m_\beta$이다.
   - (v) $a \in F$이고 $\beta = \iota(a)$이면 $m_\beta = X - a$이다. 특히 $m_1 = X - 1$이다.
   - (vi) $m_{\beta^q} = m_\beta$이다. 따라서 $0$ 이상인 모든 정수 $k$에서 $m_{\beta^{q^k}} = m_\beta$이다(지수 $q^k$는 정수의 거듭제곱이다).
   - (vii) $\gamma \in E$에 대하여 $\gamma^q = \gamma$인 것은 정확히 $\gamma \in \iota(F)$일 때이다.
   - (viii) $\beta^{q^d} = \beta$인 자연수 $d$가 있다. $d$가 그런 자연수 가운데 가장 작은 것이고 $S = \{\beta^{q^k} : 0 \le k \le d - 1\}$이라 하자($\beta$에 따라 정해지는, 이 (viii) 안의 이름이다). 그러면 $\beta^{q^0}, \beta^{q^1}, \dots, \beta^{q^{d-1}}$은 서로 달라서 $S$는 원소가 정확히 $d$개인 유한집합이고, $0$ 이상인 모든 정수 $k$에서 $\beta^{q^k} \in S$이며, $E[X]$에서
     $$
     m_\beta^{\iota} = \prod_{\gamma \in S} (X - \gamma)
     $$
     이다. 따라서 $\deg m_\beta = d$이다. 또 $\gamma \in E$에 대하여 $m_\gamma = m_\beta$인 것은 정확히 $\gamma \in S$일 때이다.
2. (단어의 값과 대표의 선택) $n$이 자연수라 하자.
   - (i) $x \in F^n$이고 $\gamma \in E$이면 $\operatorname{pol}(x)^{\iota}(\gamma) = \sum_{k=1}^{n} \iota(x_k)\,\gamma^{k-1}$이다.
   - (ii) $\omega$가 $E$의 위수가 $n$인 원소이고 $i$가 $0$ 이상인 정수이면 $(\omega^i)^n = 1$이고 $m_{\omega^i} \mid X^n - 1$이다.
   - (iii) (ii)의 $\omega$, $i$와 $h, h' \in F[X]$에 대하여 $X^n - 1 \mid h - h'$이면 $h^{\iota}(\omega^i) = h'^{\iota}(\omega^i)$이다. 특히 $x \in F^n$이고 $\lambda_n(x) = \pi_n(h)$이면 $\operatorname{pol}(x)^{\iota}(\omega^i) = h^{\iota}(\omega^i)$이다. 곧 $\mathcal{R}_n$의 원소 $\pi_n(h)$에 대하여 $h^{\iota}(\omega^i)$는 대표 $h$의 선택에 상관없다.
3. (근으로 정한 순환 부호) $n$이 자연수이고 $\omega$가 $E$의 위수가 $n$인 원소이며, $A$가 $0$ 이상인 정수의 공집합이 아닌 유한집합이라 하자. $\{m_{\omega^i} : i \in A\}$는 모닉 다항식으로 이루어진 공집합이 아닌 $F[X]$의 유한 부분집합이므로 그 최소공배수
   $$
   g = \operatorname{lcm}\{m_{\omega^i} : i \in A\}
   $$
   가 정해진다.
   - (i) $g$는 모닉이고 $X^n - 1$을 나누며, 모든 $i \in A$에서 $g^{\iota}(\omega^i) = 0$이다.
   - (ii) $h \in F[X]$에 대하여 $g \mid h$인 것은 정확히 모든 $i \in A$에서 $h^{\iota}(\omega^i) = 0$일 때이다.
   - (iii) $C$가 $g$가 생성하는 길이 $n$인 순환 부호이면, $x \in F^n$에 대하여 다음 셋은 서로 같다: $x \in C$이다, 모든 $i \in A$에서 $\operatorname{pol}(x)^{\iota}(\omega^i) = 0$이다, 모든 $i \in A$에서 $\sum_{k=1}^{n} \iota(x_k)\,(\omega^i)^{k-1} = 0$이다. 또 $h \in F[X]$에 대하여 $\pi_n(h) \in \lambda_n(C)$인 것은 정확히 모든 $i \in A$에서 $h^{\iota}(\omega^i) = 0$일 때이다.
   - (iv) $C$가 (iii)의 순환 부호이고 $C'$이 $F$ 위의 길이 $n$인 순환 부호이며 그 생성 다항식이 $g'$이면, $C' \subseteq C$인 것은 정확히 모든 $i \in A$에서 $g'^{\iota}(\omega^i) = 0$일 때이다.
4. (길이 $7$인 이진 경우) $F = \mathbb{Z}_2$, $n = 7$이고 $\omega$가 $E$의 위수가 $7$인 원소라 하자. $f_1 = X^3 + X + 1$, $f_2 = X^3 + X^2 + 1 \in \mathbb{Z}_2[X]$로 쓴다($\mathbb{Z}_2$의 원소 $[1]$을 $1$로 줄여 쓴다).
   - (i) $m_{\omega^0} = X + 1$이다.
   - (ii) $m_{\omega} = m_{\omega^2} = m_{\omega^4}$이고 $m_{\omega^3} = m_{\omega^5} = m_{\omega^6}$이며, $\{m_\omega, m_{\omega^3}\} = \{f_1, f_2\}$이다. 특히 $m_\omega \ne m_{\omega^3}$이다.
   - (iii) $\omega^6$도 $E$의 위수가 $7$인 원소이고 $m_{\omega^6} \ne m_\omega$이다. 따라서 $m_{\omega^i} = f_1$인 $E$의 위수가 $7$인 원소 $\omega^i$가 있고, $m_{\omega^j} = f_2$인 것도 있다.
:::

:::english
Let $F$ and $E$ be finite fields with $q = |F|$, and $\iota : F \to E$ an injective ring homomorphism with $\iota(1) = 1$; then $\iota(F)$ is a subfield of $E$ and $\iota_0 : F \to \iota(F)$ (the corestriction) is a ring isomorphism. The case $E = F$ with $\iota$ the identity is allowed. Polynomials, divisibility, degree, monic, values, the coefficient map sending $f$ to $f^{\iota}$, irreducibility, minimal polynomials over $\iota(F)$, powers, elements of order $n$, $\operatorname{lcm}$, $\mathcal{R}_n$, $\pi_n$, $\operatorname{pol}$, $\lambda_n$, cyclic codes and generator polynomials are those of the cited entries.

**The minimal polynomial $m_\beta$ over $F$.** If $\beta \in E$ is algebraic over $\iota(F)$ (by (1)(i) it always is), there is exactly one $c \in F[X]$ such that $c^{\iota}$ is the minimal polynomial of $\beta$ over $\iota(F)$. We write it $m_\beta$ and call it the **minimal polynomial of $\beta$ over $F$** (via $\iota$).

Below $\beta \in E$ and $c \in F[X]$.

1. (The minimal polynomial $m_\beta$)
   - (i) $\beta$ is algebraic over $\iota(F)$, so $m_\beta$ is defined.
   - (ii) $m_\beta$ is a monic irreducible polynomial over $F$, $\deg m_\beta$ equals the degree of $\beta$ over $\iota(F)$, and $1 \le \deg m_\beta \le [E : \iota(F)]$.
   - (iii) $c^{\iota}(\beta) = 0$ exactly when $m_\beta \mid c$ in $F[X]$.
   - (iv) If $h \in F[X]$ is monic irreducible over $F$ and $h^{\iota}(\beta) = 0$, then $h = m_\beta$.
   - (v) If $\beta = \iota(a)$ with $a \in F$, then $m_\beta = X - a$; in particular $m_1 = X - 1$.
   - (vi) $m_{\beta^q} = m_\beta$; hence $m_{\beta^{q^k}} = m_\beta$ for every integer $k \ge 0$.
   - (vii) For $\gamma \in E$, $\gamma^q = \gamma$ exactly when $\gamma \in \iota(F)$.
   - (viii) There is a natural number $d$ with $\beta^{q^d} = \beta$. If $d$ is the least one and $S = \{\beta^{q^k} : 0 \le k \le d - 1\}$, then $\beta^{q^0}, \dots, \beta^{q^{d-1}}$ are distinct, so $S$ has exactly $d$ elements; $\beta^{q^k} \in S$ for every integer $k \ge 0$; and $m_\beta^{\iota} = \prod_{\gamma \in S} (X - \gamma)$ in $E[X]$. Hence $\deg m_\beta = d$. Moreover, for $\gamma \in E$, $m_\gamma = m_\beta$ exactly when $\gamma \in S$.
2. (Values of words; choice of representative) Let $n$ be a natural number.
   - (i) For $x \in F^n$ and $\gamma \in E$, $\operatorname{pol}(x)^{\iota}(\gamma) = \sum_{k=1}^{n} \iota(x_k)\gamma^{k-1}$.
   - (ii) If $\omega$ is an element of order $n$ of $E$ and $i \ge 0$ is an integer, then $(\omega^i)^n = 1$ and $m_{\omega^i} \mid X^n - 1$.
   - (iii) With $\omega$, $i$ as in (ii) and $h, h' \in F[X]$, if $X^n - 1 \mid h - h'$ then $h^{\iota}(\omega^i) = h'^{\iota}(\omega^i)$. In particular, if $\lambda_n(x) = \pi_n(h)$ then $\operatorname{pol}(x)^{\iota}(\omega^i) = h^{\iota}(\omega^i)$; the value depends only on $\pi_n(h)$.
3. (Cyclic codes defined by roots) Let $n$ be a natural number, $\omega$ an element of order $n$ of $E$, and $A$ a nonempty finite set of integers $\ge 0$. Put $g = \operatorname{lcm}\{m_{\omega^i} : i \in A\}$.
   - (i) $g$ is monic, divides $X^n - 1$, and $g^{\iota}(\omega^i) = 0$ for all $i \in A$.
   - (ii) For $h \in F[X]$, $g \mid h$ exactly when $h^{\iota}(\omega^i) = 0$ for all $i \in A$.
   - (iii) If $C$ is the cyclic code of length $n$ generated by $g$, then for $x \in F^n$ the following are equivalent: $x \in C$; $\operatorname{pol}(x)^{\iota}(\omega^i) = 0$ for all $i \in A$; $\sum_{k=1}^{n} \iota(x_k)(\omega^i)^{k-1} = 0$ for all $i \in A$. Also $\pi_n(h) \in \lambda_n(C)$ exactly when $h^{\iota}(\omega^i) = 0$ for all $i \in A$.
   - (iv) If $C'$ is a cyclic code of length $n$ over $F$ with generator polynomial $g'$, then $C' \subseteq C$ exactly when $g'^{\iota}(\omega^i) = 0$ for all $i \in A$.
4. (The binary case of length $7$) Let $F = \mathbb{Z}_2$, $n = 7$, $\omega$ an element of order $7$ of $E$, $f_1 = X^3 + X + 1$, $f_2 = X^3 + X^2 + 1$.
   - (i) $m_{\omega^0} = X + 1$.
   - (ii) $m_{\omega} = m_{\omega^2} = m_{\omega^4}$, $m_{\omega^3} = m_{\omega^5} = m_{\omega^6}$, and $\{m_\omega, m_{\omega^3}\} = \{f_1, f_2\}$; in particular $m_\omega \ne m_{\omega^3}$.
   - (iii) $\omega^6$ is also an element of order $7$ and $m_{\omega^6} \ne m_\omega$. Hence some element $\omega^i$ of order $7$ has $m_{\omega^i} = f_1$ and some $\omega^j$ has $m_{\omega^j} = f_2$.
:::

## 직관

순환 부호는 생성 다항식 $g$ 하나로 정해지고, 부호어는 다항식이 $g$로 나누어떨어지는 단어입니다([[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]). "나누어떨어진다"를 "근을 갖는다"로 바꿔 읽을 수 있으면 부호어를 판정하기가 쉬워집니다. 다항식 하나로 나누는 대신 몇 개의 점에서 값을 계산해 $0$인지 보면 되기 때문입니다. 그런데 $g$의 근은 보통 $F$ 안에 없습니다. 예를 들어 $\mathbb{Z}_2$ 위의 $X^3 + X + 1$은 $\mathbb{Z}_2$ 안에 근이 없습니다. 그래서 $F$를 더 큰 유한체 $E$로 넓혀 그 안의 근을 씁니다.

$E$의 원소 $\beta$를 근으로 갖는 $F$ 위의 다항식은 정확히 하나의 모닉 기약 다항식 $m_\beta$의 배수입니다((1)의 (iii)). 이것은 $\beta$의 최소다항식이고, 이 사이트에서는 $F$를 $E$에 동일시하지 않고 $\iota$로 넣으므로 $\iota(F)$ 위의 최소다항식을 계수를 되돌려 $F[X]$의 원소로 씁니다. 여러 원소 $\omega^i$($i \in A$)를 모두 근으로 갖는 다항식은 그 최소다항식들의 공배수이고, 공배수는 정확히 최소공배수 $g$의 배수입니다((3)의 (ii)). 그러니 "$g$로 나누어떨어진다"와 "$\omega^i$들을 모두 근으로 갖는다"가 같은 말입니다.

$\omega$의 위수가 $n$이면 $\omega^i$는 모두 $X^n - 1$의 근이어서 $g$가 $X^n - 1$을 나누고, 따라서 $g$는 길이 $n$인 순환 부호를 정합니다((3)의 (i)). 단어 $x$의 다항식에 $\omega^i$를 넣은 값은 $\sum_k \iota(x_k)(\omega^i)^{k-1}$이어서, 부호어 판정은 $E$ 안에서 하는 일차식 몇 개의 계산이 됩니다((3)의 (iii)).

$A$에 든 원소가 많아도 최소다항식은 겹칠 수 있습니다. $\beta$와 $\beta^q$의 최소다항식은 같기 때문입니다((1)의 (vi)). $\iota(F)$의 원소는 모두 $a^q = a$를 만족하므로, $q$제곱하는 것이 $E$의 환 준동형이면서 $\iota(F)$를 고정해 $F$ 위의 다항식의 근을 근으로 보냅니다. 거꾸로 $m_\beta$의 근은 $\beta$를 거듭 $q$제곱해 나오는 원소뿐이고, 그 개수가 $m_\beta$의 차수입니다((1)의 (viii)). 그래서 $\{1, 2\}$처럼 $A$를 늘려도 이진의 경우($q = 2$) $g$는 그대로일 수 있고, 최소공배수가 곱과 다를 수 있습니다.

## 증명

:::idea
$m_\beta$에 관한 것은 모두 $\iota(F)$ 위의 최소다항식의 성질을 동형사상 $\iota_0$의 계수 사상으로 $F[X]$에 옮긴 것이다. (1)의 (vi)은 $q$제곱 사상이 $\iota(F)$를 고정하는 환 준동형이라는 것에서 나온다. (1)의 (viii)은 $\beta$의 $q$제곱들의 일차식을 모두 곱한 다항식이 $q$제곱으로 바뀌지 않아 계수가 $\iota(F)$에 들고((vii)), 차수를 비교하면 최소다항식과 같아진다는 것이다. (3)은 공배수와 최소공배수의 관계에 (1)의 (iii)을 넣은 것이다.
:::

:::hint[1]
$c^{\iota}$와 $c^{\iota_0}$은 계수가 같으므로 $E[X]$의 같은 원소이다. 그래서 $\iota(F)$ 위의 진술을 $\iota_0$의 계수 사상으로 그대로 $F$ 위의 진술로 바꿀 수 있다.
:::

:::hint[2]
(1)의 (vi): $E$에서 $q$제곱하는 사상 $\operatorname{Fr}_q$는 환 준동형이고 $\operatorname{Fr}_q \circ \iota = \iota$이다. 대입 준동형의 (5)를 $\operatorname{Fr}_q$에 쓴다.
:::

:::proof
[[evaluation-homomorphism|대입 준동형]]을 "대입 항목", [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]을 "최소다항식 항목", [[irreducible-polynomial|기약 다항식]]을 "기약 항목", [[least-common-multiple-of-polynomials|다항식의 최소공배수]]를 "lcm 항목", [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]을 "거듭제곱 항목", [[order-of-a-finite-field|유한체의 원소 개수]]를 "유한체 항목"으로 줄여 부르고 그 번호로 인용한다. 최소다항식 항목은 $\iota(F)$를 그 항목의 $F$로 하여 쓴다.

**준비.** $c \in F[X]$이면 $c^{\iota} \in E[X]$와 $c^{\iota_0} \in \iota(F)[X]$는 모든 $k$에서 $\operatorname{coef}_k$가 $\iota(\operatorname{coef}_k(c))$로 같으므로, [[subfield|부분체]]의 (3)의 (iv)로 $\iota(F)[X] \subseteq E[X]$로 볼 때 같은 원소이다. 아래에서는 이 둘을 구별하지 않는다. $\iota_0$이 환 동형사상이므로 [[irreducible-polynomial|기약 항목]]의 (7)을 $\sigma = \iota_0$에 쓸 수 있다. 곧 $c$에 $c^{\iota_0}$을 대응시키는 계수 사상은 환 동형사상 $F[X] \to \iota(F)[X]$이고, 모닉, 차수, 나누어떨어짐, 기약을 보존하고 되돌린다.

**정의가 맞음.** $\beta$가 $\iota(F)$ 위에서 대수적이고 $u \in \iota(F)[X]$가 그 최소다항식이라 하자. 계수 사상 $F[X] \to \iota(F)[X]$가 전단사이므로 $c^{\iota_0} = u$인 $c \in F[X]$가 정확히 하나 있고, 준비에 의해 이것이 $c^{\iota} = u$인 하나뿐인 $c$이다.

**(1)의 (i).** $Q = |E|$라 하면 유한체 항목의 (6)에 의해 모든 $\beta \in E$에서 $\beta^Q = \beta$이다. 체에서 $0 \ne 1$이므로 $Q \ge 2$이고, $X^Q - X \in \iota(F)[X]$는 차수가 $Q$인 모닉 다항식이고 영이 아니다([[degree-of-a-polynomial|다항식의 차수]]의 (2), (3)). 대입 항목의 (2)에 의해 $(X^Q - X)(\beta) = \beta^Q - \beta = 0$이므로 $\beta$는 $\iota(F)$ 위에서 대수적이다.

**(1)의 (ii).** $u = m_\beta^{\iota_0}$은 최소다항식 항목의 (3)의 (i)에 의해 $\iota(F)$ 위의 모닉 기약 다항식이고 $\deg u \ge 1$이다. 기약 항목의 (7)의 (i), (iii)에 의해 $m_\beta$는 모닉이고 $F$ 위에서 기약이며 $\deg m_\beta = \deg u$이고, $\deg u$는 정의에 의해 $\beta$의 $\iota(F)$ 위의 차수이다. 유한체 항목의 (4)를 $E$와 그 부분체 $\iota(F)$에 쓰면 $E$는 $\iota(F)$의 유한 확대이다. [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (iii)에 의해 $[\iota(F)(\beta) : \iota(F)] = \deg u$이고, $\iota(F)(\beta)$는 $\iota(F)$를 품는 $E$의 부분체이므로 [[extension-field|확대체]]의 (2)의 (iii)에 의해 $\deg u \le [E : \iota(F)]$이다.

**(1)의 (iii).** 최소다항식 항목의 (4)에 의해 $c^{\iota}(\beta) = 0$인 것은 정확히 $\iota(F)[X]$에서 $m_\beta^{\iota_0} \mid c^{\iota_0}$일 때이고, 기약 항목의 (7)의 (ii)에 의해 이것은 $F[X]$에서 $m_\beta \mid c$와 같다.

**(1)의 (iv).** (iii)에 의해 $m_\beta \mid h$이다. $m_\beta$와 $h$는 모닉 기약 다항식이므로 기약 항목의 (3)의 (iv)에 의해 $h = m_\beta$이다.

**(1)의 (v).** 대입 항목의 (3)에 의해 $(X - a)^{\iota} = X - \iota(a) = X - \beta$이고, 최소다항식 항목의 (6)에 의해 $\beta \in \iota(F)$의 최소다항식은 $X - \beta$이다. 정의의 유일성에 의해 $m_\beta = X - a$이다. $\iota(1) = 1$이므로 $\beta = 1$, $a = 1$에 쓰면 $m_1 = X - 1$이다.

**(1)의 (vi).** $p = \operatorname{char} F$라 하자. 유한체 항목의 (1), (3)에 의해 $p$는 소수이고 $q = p^r$인 자연수 $r$이 있다. $\iota$가 단사이고 $\iota(1) = 1$이므로 [[characteristic-of-a-ring|환의 표수]]의 (5)의 (ii)에 의해 $\operatorname{char} E = p$이다. 따라서 [[frobenius-map|프로베니우스 사상]]의 (1)에 의해 $E$의 $\operatorname{Fr}_q : E \to E$, $\operatorname{Fr}_q(\gamma) = \gamma^q$는 $\operatorname{Fr}_q(1) = 1$인 환 준동형이다. $a \in F$이면 거듭제곱 항목의 (9)와 유한체 항목의 (6)에 의해 $\operatorname{Fr}_q(\iota(a)) = \iota(a)^q = \iota(a^q) = \iota(a)$이므로 $\operatorname{Fr}_q \circ \iota = \iota$이다. $c = m_\beta$에 대입 항목의 (5)와 (4)를 쓰면
$$
\begin{aligned}
0 &= \operatorname{Fr}_q\bigl(c^{\iota}(\beta)\bigr) \\
&= (c^{\iota})^{\operatorname{Fr}_q}(\beta^q) \\
&= c^{\operatorname{Fr}_q \circ \iota}(\beta^q) = c^{\iota}(\beta^q)
\end{aligned}
$$
이다(처음의 $0$은 $c^{\iota}(\beta) = 0$이고 $0^q = 0$이기 때문이다. 거듭제곱 항목의 (6)의 (v)). (iii)을 $\beta^q$에 쓰면 $m_{\beta^q} \mid m_\beta$이고, 둘 다 모닉 기약 다항식이므로 기약 항목의 (3)의 (iv)에 의해 $m_{\beta^q} = m_\beta$이다. 둘째 문장은 $k$에 대한 귀납이다. $k = 0$이면 $\beta^{q^0} = \beta^1 = \beta$이고, $m_{\beta^{q^k}} = m_\beta$이면 앞 문장을 $\beta^{q^k}$에 써서 $m_{(\beta^{q^k})^q} = m_{\beta^{q^k}} = m_\beta$이며, 거듭제곱 항목의 (6)의 (iii)에 의해 $(\beta^{q^k})^q = \beta^{q^{k+1}}$이다.

**(1)의 (vii).** $K = \{\gamma \in E : \gamma^q = \gamma\}$라 하자. (vi)의 증명에서 본 것처럼 모든 $a \in F$에서 $\iota(a)^q = \iota(a)$이므로 $\iota(F) \subseteq K$이다. $\iota_0 : F \to \iota(F)$는 전단사이므로 [[finite-set|유한집합]]의 (F4)에 의해 $\iota(F)$는 원소를 $q$개 갖는다. 거꾸로 체에서 $0 \ne 1$이므로 $q \ge 2$이고, $X^q - X \in E[X]$는 차수가 $q$인 모닉 다항식이며 영이 아니다([[degree-of-a-polynomial|다항식의 차수]]의 (2), (3)). 대입 항목의 (2)에 의해 $K$는 $E$ 안의 $X^q - X$의 근 전체의 집합이고, $E$는 체이므로 [[integral-domain|정역]]이어서 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 $K$는 원소의 개수가 $q$ 이하인 유한집합이다. $\iota(F) \subseteq K$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $q = |\iota(F)| \le |K| \le q$이고, 따라서 $|\iota(F)| = |K|$이며 그 (2)에 의해 $\iota(F) = K$이다.

**(1)의 (viii).** 지수는 모두 $0$ 이상인 정수이고, 정수의 거듭제곱에서 $q^j q^k = q^{j+k}$이며, 거듭제곱 항목의 (6)의 (iii)에 의해 $(\gamma^{q^j})^{q^k} = \gamma^{q^{j+k}}$이다. 아래에서 이것을 "지수법칙"이라 부른다.

*$d$가 있다.* $K_0 = [E : \iota(F)]$라 하자. 유한체 항목의 (4)를 $E$와 그 부분체 $\iota(F)$에 쓰면 $K_0 \ge 1$이고 $|E| = q^{K_0}$이다($E$가 유한 확대이고 $|E| \ge 2 > 1 = q^0$이므로 $K_0 \ne 0$이다). 유한체 항목의 (6)에 의해 $\beta^{q^{K_0}} = \beta$이다. 따라서 $\beta^{q^d} = \beta$인 자연수 $d$의 집합은 공집합이 아니고, [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 원소 $d$가 있다.

*서로 다르다.* $0 \le i < j \le d - 1$이고 $\beta^{q^i} = \beta^{q^j}$라 하자. 양쪽을 $q^{d-j}$제곱하면 지수법칙에 의해 $\beta^{q^{i+d-j}} = \beta^{q^d} = \beta$이다. 그런데 $1 \le i + d - j \le d - 1$이므로 $d$가 가장 작다는 것과 어긋난다. 따라서 $k$에 $\beta^{q^k}$를 대응시키는 함수 $\{0, \dots, d - 1\} \to S$는 전단사이고, $S$는 원소를 정확히 $d$개 갖는다.

*모든 $k$에서 $\beta^{q^k} \in S$.* 먼저 $0$ 이상인 모든 정수 $s$에서 $\beta^{q^{sd}} = \beta$이다. $s = 0$이면 $\beta^{q^0} = \beta^1 = \beta$이고, $\beta^{q^{sd}} = \beta$이면 지수법칙에 의해 $\beta^{q^{(s+1)d}} = (\beta^{q^{sd}})^{q^d} = \beta^{q^d} = \beta$이다. [[division-theorem|나눗셈 정리]]에 의해 $k \ge 0$을 $d$로 나누어 $k = sd + r$($0 \le r \le d - 1$)로 쓰면($s \le -1$이면 $k \le -d + r < 0$이므로 $s \ge 0$이다) 지수법칙에 의해 $\beta^{q^k} = (\beta^{q^{sd}})^{q^r} = \beta^{q^r} \in S$이다.

*$q$제곱은 $S$의 전단사이다.* (vi)의 증명의 $\operatorname{Fr}_q : E \to E$는 환 준동형이고, $E$가 정역이므로 [[frobenius-map|프로베니우스 사상]]의 (3)에 의해 단사이다. $\gamma = \beta^{q^k} \in S$이면 지수법칙에 의해 $\gamma^q = \beta^{q^{k+1}} \in S$이므로, $\gamma$에 $\gamma^q$를 대응시키는 함수 $\phi : S \to S$가 있고 단사이다. 그 상 $\phi(S)$는 $\phi$로 $S$와 전단사이므로 원소를 $d$개 갖고, $\phi(S) \subseteq S$이므로 유한집합의 부분집합의 (2)에 의해 $\phi(S) = S$이다. 곧 $\phi$는 전단사이다.

*곱의 계수.* $P = \prod_{\gamma \in S} (X - \gamma) \in E[X]$라 하자. [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]](아래 "곱 항목")의 (10)의 (i)에 의해 $P$는 차수가 $d$인 모닉 다항식이다. 곱 항목의 (10)의 (ii)를 $\varphi = \operatorname{Fr}_q$에 쓰고 (3)을 전단사 $\phi$에 쓰면
$$
\begin{aligned}
P^{\operatorname{Fr}_q} &= \prod_{\gamma \in S} (X - \gamma^q) \\
&= \prod_{\gamma \in S} \bigl(X - \phi(\gamma)\bigr) = P
\end{aligned}
$$
이다. 대입 항목의 (3)에 의해 모든 $k$에서 $\operatorname{coef}_k(P^{\operatorname{Fr}_q}) = \operatorname{coef}_k(P)^q$이므로 $\operatorname{coef}_k(P)^q = \operatorname{coef}_k(P)$이고, (vii)에 의해 $P$의 계수는 모두 $\iota(F)$에 속한다. [[polynomial-ring|다항식환]]의 (7)의 (i)에 의해 $P \in \iota(F)[X]$이다.

*$P$가 최소다항식이다.* $u = m_\beta^{\iota}$를 $\beta$의 $\iota(F)$ 위의 최소다항식이라 하자. 곱 항목의 (10)의 (iii)에 의해 $P$의 $E$ 안의 근 전체의 집합은 $S$이고, $\beta = \beta^{q^0} \in S$이므로 $P(\beta) = 0$이다. 최소다항식 항목의 (4)에 의해 $\iota(F)[X]$에서 $u \mid P$이다. 한편 $\gamma \in S$이면 (vi)에 의해 $m_\gamma = m_\beta$이므로 $u = m_\gamma^{\iota}$이고, 최소다항식 항목의 (3)의 (i)에 의해 $u(\gamma) = 0$이다. 곧 $S$는 $u$의 $E$ 안의 근 전체의 집합에 포함되고, 인수 정리와 근의 개수의 (4)와 유한집합의 부분집합의 (1)에 의해 $d = |S| \le \deg u$이다. $P = uw$인 $w \in \iota(F)[X]$를 잡으면 $P \ne 0$이므로 $w \ne 0$이고, 다항식의 차수의 (6)에 의해 $d = \deg P = \deg u + \deg w \ge d + \deg w$이므로 $\deg w = 0$이고, $w$는 상수 다항식이다. $P$와 $u$의 최고차계수가 $1$이므로 같은 (6)에 의해 $w$의 최고차계수, 곧 $w$는 $1$이다. 따라서 $m_\beta^{\iota} = u = P$이고, (ii)에 의해 $\deg m_\beta = \deg u = d$이다.

*$m_\gamma = m_\beta$인 $\gamma$.* $\gamma \in S$이면 위에서 본 것처럼 $m_\gamma = m_\beta$이다. 거꾸로 $m_\gamma = m_\beta$이면 최소다항식 항목의 (3)의 (i)에 의해 $P(\gamma) = m_\gamma^{\iota}(\gamma) = 0$이므로, 곱 항목의 (10)의 (iii)에 의해 $\gamma \in S$이다.

**(2)의 (i).** [[vectors-as-residues-mod-xn-minus-one|대응]]의 (1)의 (i)에 의해 $k \ge n$이면 $\operatorname{coef}_k(\operatorname{pol}(x)) = 0$이고 $0 \le j \le n - 1$이면 $\operatorname{coef}_j(\operatorname{pol}(x)) = x_{j+1}$이다. 대입 항목의 (6)을 $N = n - 1$에 쓰면 $\operatorname{pol}(x)^{\iota}(\gamma) = \sum_{j=0}^{n-1} \iota(x_{j+1})\gamma^j$이고, 첨자를 $k = j + 1$로 바꾸면([[finite-sums-in-a-ring|환의 유한 합]]의 정의) 주장의 합이다.

**(2)의 (ii).** 거듭제곱 항목의 (6)의 (iii), (v)에 의해 $(\omega^i)^n = \omega^{in} = (\omega^n)^i = 1^i = 1$이다. 대입 항목의 (3)에 의해 $(X^n - 1)^{\iota} = X^n - 1$이고, 대입 항목의 (2)에 의해 그 $\omega^i$에서의 값은 $(\omega^i)^n - 1 = 0$이다. (1)의 (iii)에 의해 $m_{\omega^i} \mid X^n - 1$이다.

**(2)의 (iii).** $h - h' = (X^n - 1)u$인 $u \in F[X]$가 있다. 대입 항목의 (6)에 의해 $f$에 $f^{\iota}(\omega^i)$를 대응시키는 함수는 상수 $c$를 $\iota(c)$로, $X$를 $\omega^i$로 보내는 환 준동형 $F[X] \to E$이므로
$$
\begin{aligned}
&h^{\iota}(\omega^i) - h'^{\iota}(\omega^i) \\
&\quad= \bigl((\omega^i)^n - 1\bigr)\,u^{\iota}(\omega^i) = 0
\end{aligned}
$$
이다((ii)). 둘째 문장은 대응의 (2)의 (iii)에 의해 $X^n - 1 \mid h - \operatorname{pol}(x)$이므로 첫 문장이다. $\pi_n(h) = \pi_n(h')$이면 [[quotient-ring|몫환]]과 대응의 (2)의 (i)에 의해 $X^n - 1 \mid h - h'$이므로 셋째 문장이 나온다.

**(3)의 (i).** 각 $m_{\omega^i}$는 (1)의 (ii)에 의해 모닉이어서 영이 아니고, $A$가 공집합이 아닌 유한집합이므로 그 상 $\{m_{\omega^i} : i \in A\}$도 그렇다. lcm 항목의 (2)의 (i)에 의해 $g$는 모닉이다. (2)의 (ii)에 의해 $X^n - 1$은 이 집합의 공배수이므로 lcm 항목의 (2)의 (ii)에 의해 $g \mid X^n - 1$이다. $i \in A$이면 lcm 항목의 (2)의 (i)에 의해 $m_{\omega^i} \mid g$이고 (1)의 (iii)에 의해 $g^{\iota}(\omega^i) = 0$이다.

**(3)의 (ii).** (1)의 (iii)에 의해, 모든 $i \in A$에서 $h^{\iota}(\omega^i) = 0$인 것은 정확히 모든 $i \in A$에서 $m_{\omega^i} \mid h$, 곧 $h$가 $\{m_{\omega^i} : i \in A\}$의 공배수일 때이다. lcm 항목의 (2)의 (ii)에 의해 이것은 $g \mid h$와 같다.

**(3)의 (iii).** (i)에 의해 $g$는 $X^n - 1$을 나누는 모닉 다항식이므로 [[generator-polynomial-of-cyclic-code|생성 다항식]]의 (4)에 의해 $C$가 정해지고 그 생성 다항식은 $g$이다. 생성 다항식의 (2)의 (ii)에 의해 $x \in C$인 것은 정확히 $g \mid \operatorname{pol}(x)$일 때이고, (ii)에 의해 이것은 모든 $i \in A$에서 $\operatorname{pol}(x)^{\iota}(\omega^i) = 0$인 것과 같으며, (2)의 (i)에 의해 셋째 조건과 같다. 마지막 문장은 생성 다항식의 (2)의 (ii)의 둘째 문장($\pi_n(h) \in \lambda_n(C)$인 것은 정확히 $g \mid h$일 때)과 (ii)이다.

**(3)의 (iv).** 생성 다항식의 (3)에 의해 $C' \subseteq C$인 것은 정확히 $g \mid g'$일 때이고, (ii)에 의해 이것은 모든 $i \in A$에서 $g'^{\iota}(\omega^i) = 0$인 것과 같다.

**(4).** $\mathbb{Z}_2$와 $E$의 표수는 $2$이므로($E$의 표수는 (1)의 (vi)의 증명과 같다) $E$에서 $-1 = 1$이다. $\iota(1) = 1$, $\iota(0) = 0$이므로 대입 항목의 (6)에 의해 $\gamma \in E$에서 $f_1^{\iota}(\gamma) = \gamma^3 + \gamma + 1$, $f_2^{\iota}(\gamma) = \gamma^3 + \gamma^2 + 1$, $(X + 1)^{\iota}(\gamma) = \gamma + 1$이다. [[cyclic-code-examples|순환 부호의 예]]의 (1)에 의해 $\mathbb{Z}_2[X]$에서 $X^7 - 1 = (X + 1) f_1 f_2$이고 세 인수는 서로 다른 모닉 기약 다항식이다.

(i) (1)의 (v)에 의해 $m_{\omega^0} = m_1 = X - 1 = X + 1$이다.

(ii) $1 \le i \le 6$이라 하자. [[element-of-order-n-in-extension-of-finite-field|위수 항목]]의 (2)의 (i)에 의해 $\omega^i \ne \omega^0 = 1$이므로 $\omega^i + 1 \ne 0$이다. (2)의 (ii)에 의해 $(\omega^i)^7 - 1 = 0$이고, 대입 항목의 (6)의 환 준동형으로 계산하면 $0 = (\omega^i + 1)\,f_1^{\iota}(\omega^i)\,f_2^{\iota}(\omega^i)$이다. 체에서 곱이 $0$이므로 $f_1^{\iota}(\omega^i) = 0$이거나 $f_2^{\iota}(\omega^i) = 0$이고, (1)의 (iv)에 의해 $m_{\omega^i} \in \{f_1, f_2\}$이다. $q = 2$에서 (1)의 (vi)을 $\beta = \omega$, $\omega^2$, $\omega^3$, $\omega^6$에 쓰고 위수 항목의 (2)의 (i)로 지수를 $7$로 나눈 나머지로 바꾸면($\omega^8 = \omega$, $\omega^{12} = \omega^5$)
$$
\begin{aligned}
m_\omega &= m_{\omega^2} = m_{\omega^4}, \\
m_{\omega^3} &= m_{\omega^6} = m_{\omega^5}
\end{aligned}
$$
이다. 남은 것은 $m_\omega \ne m_{\omega^6}$이고, 이것은 (iii)에서 보인다. 그러면 $m_\omega$와 $m_{\omega^3} = m_{\omega^6}$은 $\{f_1, f_2\}$의 서로 다른 원소이므로 $\{m_\omega, m_{\omega^3}\} = \{f_1, f_2\}$이다.

(iii) 위수 항목의 (2)의 (ii)에 의해 $\omega^6 \cdot \omega = \omega^7 = 1$이므로 $\omega^6 = \omega^{-1}$이다. $\omega^6$의 위수는 $7$을 나누고([[order-of-an-element|원소의 위수]]의 (2), $(\omega^6)^7 = 1$) $\omega^6 \ne 1$이므로 $1$이 아니며, $7$은 소수이므로 $7$이다. $\gamma = \omega^{-1}$이라 하면 체에서
$$
\begin{aligned}
\gamma^3 f_1^{\iota}(\omega) &= 1 + \gamma^2 + \gamma^3 = f_2^{\iota}(\gamma), \\
\gamma^3 f_2^{\iota}(\omega) &= 1 + \gamma + \gamma^3 = f_1^{\iota}(\gamma)
\end{aligned}
$$
이다($\gamma\omega = 1$이고 거듭제곱 항목의 (6)). $\gamma^3 \ne 0$이다. $m_\omega = f_1$이면 (1)의 (iii)에 의해 $f_1^{\iota}(\omega) = 0$이므로 $f_2^{\iota}(\gamma) = 0$이고 (1)의 (iv)에 의해 $m_{\omega^6} = f_2 \ne f_1$이다. $m_\omega = f_2$이면 같은 방법으로 $m_{\omega^6} = f_1 \ne f_2$이다. 어느 쪽이든 $m_{\omega^6} \ne m_\omega$이고, $\omega$와 $\omega^6$ 가운데 하나의 $m$이 $f_1$, 다른 하나의 $m$이 $f_2$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[길이 7인 이진 순환 부호를 근 하나로 판정하기]
$F = \mathbb{Z}_2$, $n = 7$이라 합시다. $\mathbb{Z}_2$에서 $7 \cdot 1 = 1 \ne 0$이므로 [[element-of-order-n-in-extension-of-finite-field|유한체의 확대에서 위수가 n인 원소]]의 (4)에 의해 위수가 $7$인 원소 $\omega$를 갖는 유한체 $E$와 $\iota$가 있고, (4)의 (iii)에 의해 $\omega$를 골라 $m_\omega = X^3 + X + 1$로 둘 수 있습니다. 이때 $\omega^3 = \omega + 1$입니다.

$A = \{1\}$이면 $g = \operatorname{lcm}\{X^3 + X + 1\} = X^3 + X + 1$이고([[least-common-multiple-of-polynomials|다항식의 최소공배수]]의 (4)의 (i)), (3)의 (iii)에 의해 $g$가 생성하는 순환 부호 $C$의 부호어는 정확히 $\operatorname{pol}(x)^{\iota}(\omega) = 0$인 단어입니다. 단어 $1101000$은 $1 + \omega + \omega^3 = 1 + \omega + \omega + 1 = 0$이므로 부호어이고, $1000000$은 값이 $1 \ne 0$이므로 부호어가 아닙니다. $0100010$은 $\omega + \omega^5$이고, $\omega^4 = \omega^2 + \omega$, $\omega^5 = \omega^3 + \omega^2 = \omega^2 + \omega + 1$이므로 값이 $\omega^2 + 1 \ne 0$입니다($\omega^2 = 1$이면 $\omega$의 위수가 $2$ 이하). 따라서 부호어가 아닙니다.

$A = \{1, 2, 4\}$로 늘려도 (4)의 (ii)에 의해 세 최소다항식이 모두 $X^3 + X + 1$이므로 $g$와 $C$는 그대로입니다.
:::

:::example[원소가 다섯인 체 안에서 넓히지 않고]
$F = E = \mathbb{Z}_5$이고 $\iota$가 항등함수라 합시다. $2^1 = 2$, $2^2 = 4$, $2^3 = 3$, $2^4 = 1$이므로 $\omega = 2$는 위수가 $4$인 원소입니다. (1)의 (v)에 의해 $m_{\omega^i} = X - 2^i$입니다. $A = \{0, 1\}$이면 $X - 1$과 $X - 2$는 서로 다른 모닉 기약 다항식이므로 lcm 항목의 (5)에 의해
$$
\begin{aligned}
g &= (X - 1)(X - 2) \\
&= X^2 + 2X + 2
\end{aligned}
$$
입니다($-3 = 2$). (3)의 (iii)에 의해 $g$가 생성하는 길이 $4$인 순환 부호의 부호어는 정확히 $x_1 + x_2 + x_3 + x_4 = 0$이고 $x_1 + 2x_2 + 4x_3 + 3x_4 = 0$인 단어입니다. 예를 들어 $0113$은 $0 + 1 + 1 + 3 = 5 = 0$, $0 + 2 + 4 + 9 = 15 = 0$이므로 부호어입니다.
:::

:::counterexample[최소다항식을 곱한 것이 생성 다항식과 다른 경우]
첫째 예시의 $F = \mathbb{Z}_2$, $n = 7$, $m_\omega = X^3 + X + 1$에서 $A = \{1, 2\}$라 합시다. (4)의 (ii)에 의해 $m_\omega = m_{\omega^2}$이므로 $g = \operatorname{lcm}\{m_\omega, m_{\omega^2}\} = X^3 + X + 1$입니다. 그런데 곱 $m_\omega m_{\omega^2} = (X^3 + X + 1)^2$은 $X^7 - 1$을 나누지 않습니다. $f_1 = X^3 + X + 1$, $f_2 = X^3 + X^2 + 1$로 쓰고 $f_1^2 u = X^7 - 1 = (X + 1) f_1 f_2$인 $u$가 있다고 하면, $f_1 \bigl(f_1 u - (X + 1) f_2\bigr) = 0$이고 $\mathbb{Z}_2[X]$는 정역이므로([[degree-of-a-polynomial|다항식의 차수]]의 (6)) $f_1 u = (X + 1) f_2$입니다. 양변을 $\omega$에서 계산하면 왼쪽은 $0$이고 오른쪽은 $(\omega + 1)(\omega^3 + \omega^2 + 1)$입니다. $\omega \ne 1$이고, (4)의 (ii)에 의해 $f_2 = m_{\omega^3} \ne m_\omega$이므로 (1)의 (iii)에 의해 $\omega^3 + \omega^2 + 1 \ne 0$이어서 모순입니다. 곱은 순환 부호를 정하지도 못합니다. 그래서 (3)은 곱이 아니라 최소공배수를 씁니다. 최소다항식들이 서로 다를 때만 둘이 같습니다(lcm 항목의 (5)).
:::

## 확인 질문

:::check[$E = F$이고 $\iota$가 항등함수이면 $m_\beta$는 무엇인가?]
$\beta \in E = F$이므로 $\beta = \iota(\beta)$이고, (1)의 (v)에 의해 $m_\beta = X - \beta$이다. 이때 (3)의 $g$는 서로 다른 $\omega^i$의 일차식 $X - \omega^i$들의 최소공배수이다.
:::

:::check[$\mathbb{Z}_2$에서 $n = 7$, $A = \{0, 1, 3\}$이면 $g$가 생성하는 순환 부호는 무엇인가?]
(4)에 의해 $m_{\omega^0} = X + 1$이고 $m_\omega$, $m_{\omega^3}$은 $X^3 + X + 1$과 $X^3 + X^2 + 1$이다. 세 다항식은 서로 다른 모닉 기약 다항식이므로 $g$는 그 곱 $X^7 - 1$이고([[least-common-multiple-of-polynomials|다항식의 최소공배수]]의 (5), [[cyclic-code-examples|순환 부호의 예]]의 (1)), [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 (2)의 (iii)에 의해 순환 부호는 $\{0\}$이다.
:::

:::check[(2)의 (iii)이 없으면 무엇이 문제인가?]
$\mathcal{R}_n$의 원소 $\pi_n(h)$는 대표 $h$를 여럿 갖는다. $h$에 $\omega^i$를 넣은 값이 대표마다 다르면 "$\pi_n(h)$에서의 값"이라는 말이 뜻을 갖지 못한다. $(\omega^i)^n = 1$이라서 $X^n - 1$의 배수를 더해도 값이 바뀌지 않는다.
:::
