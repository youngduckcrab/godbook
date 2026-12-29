---
title: 정수적으로 닫힌 정역
title_en: Integrally Closed Domain
aliases: [정규 정역, normal domain, integrally closed domain]
kind: definition
field: ring-theory
msc: ["13B22", "13G05"]
level: undergrad
summary: 분수체의 원소 가운데 정역 위에서 정수적인 것이 그 정역의 원소뿐이면 정수적으로 닫힌 정역이라 한다. 유일 인수분해 정역과 주 아이디얼 정역이 그렇고, 이 성질은 분수환으로 옮겨지며, 정수적인 원소의 최소다항식의 계수가 정역 안에 들게 한다.
requires: [field, integral-domain, subring, subfield, ring-homomorphism, well-ordering-principle, principal-ideal-domain, greatest-common-divisor-in-a-pid, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, field-of-fractions, universal-property-of-field-of-fractions, algebraic-element-and-minimal-polynomial, splitting-field, maximal-and-prime-ideals, maximal-condition-on-submodules, ring-of-fractions, local-global-principle-for-modules, ring-of-integers-of-a-number-field, subrings-z-sqrt-d-in-ring-of-integers, integral-element-over-a-ring, integral-closure-in-a-ring]
sources:
  - ref: stacks-project-algebra
    loc: "절 Normal rings, Definition 0309, algebra.tex:7985–7989; Lemma 034L, algebra.tex:7991–8000; Lemma 00GZ, algebra.tex:8072–8086; Lemma 030A, algebra.tex:8136–8154; Lemma 00GY, algebra.tex:8054–8070; Lemma 030B, algebra.tex:8183–8205; 절 Going down for integral over normal, Lemma 00H6, algebra.tex:8439–8503; Lemma 00H7, algebra.tex:8505–8522; 절 Factorization, Lemma 0AFV, algebra.tex:29618–29637"
    checked: original
    note: "출처는 이런 정역을 'normal' 이라 부른다. (3)은 Lemma 0AFV, (4)는 00GY, (5)는 030B 이다. 030B 는 정역에 조건을 두지 않지만, 이 항목은 극대 아이디얼마다 확인하는 정리를 쓰므로 극대 조건을 갖는 정역만 다룬다. (6)의 앞부분은 Lemma 00H7 이다. 최소다항식의 계수가 정수적임을 보이는 줄거리가 출처와 같다. 출처는 Lemma 00H6 에서 관계식의 다항식이 일차식의 곱이 되는 확대체를 잡아, 최소다항식의 계수가 정수적인 근들의 다항식임을 쓴다. (3)의 증명은 출처의 증명과 달리 분모의 길이가 가장 작은 표현을 잡고, 주 아이디얼 정역은 최대공약원으로 따로 다룬다. 주 아이디얼 정역의 경우는 Lemma 00GZ 이고 출처도 분자와 분모의 공약수를 없앤 표현을 쓴다. 다항식환 F[X_1, …, X_n] 의 경우는 정수적으로 닫힌 정역 R 에서 R[x] 도 그렇다는 Lemma 030A 를 되풀이해도 얻는다. (7)은 정수적으로 닫힌 정역 안의 정수적 폐포에 대한 Lemma 034L 에서 그 정역이 체인 경우이고, 출처는 증명을 'Omitted.' 라고 적는다. 이 항목은 (7)을 정수적 폐포의 폐포가 자기 자신이라는 것에서, (8)을 직접 계산으로 보였다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 작은 환에서 정리를 전수로 셈하고, 출처 메모의 절 이름과 줄을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$D$가 [[integral-domain|정역]]이고, 체 $\operatorname{Frac} D$와 단사 환 준동형 $\iota_D : D \to \operatorname{Frac} D$가 [[field-of-fractions|분수체]]의 것이라 하자. 정수적이라는 말은 [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 뜻이다.

**정의.** $D$가 **정수적으로 닫힌 정역**(integrally closed domain)인 것은 정확히, $\iota_D(D)$ 위에서 정수적인 $\operatorname{Frac} D$의 원소가 모두 $\iota_D(D)$에 속할 때이다. 곧 $\iota_D(D)$가 $\operatorname{Frac} D$ 안에서 정수적으로 닫혀 있을 때이다([[integral-closure-in-a-ring|정수적 폐포와 추이성]]).

다음이 성립한다.

1. (다른 체 안에서 보기) $E$가 [[field|체]]이고 $\varphi : D \to E$가 단사인 [[ring-homomorphism|환 준동형]]이라 하자. $K_\varphi = \{\varphi(a)\varphi(b)^{-1} : a, b \in D,\ b \ne 0\}$은 $E$의 [[subfield|부분체]]이고, $D$가 정수적으로 닫힌 정역인 것은 정확히 $\varphi(D)$ 위에서 정수적인 $K_\varphi$의 원소가 모두 $\varphi(D)$에 속할 때이다. 특히 동형인 두 정역은 하나가 정수적으로 닫힌 정역이면 다른 하나도 그렇다.
2. (체) 체는 정수적으로 닫힌 정역이다.
3. (유일 인수분해 정역과 주 아이디얼 정역) [[unique-factorization-domain|유일 인수분해 정역]]과 [[principal-ideal-domain|주 아이디얼 정역]]은 정수적으로 닫힌 정역이다. 특히 $\mathbb{Z}$가 그렇고, $F$가 체이고 $n \ge 0$이면 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]] $F[X_1, \dots, X_n]$이 그렇다.
4. (분수환) $D$가 정수적으로 닫힌 정역이고 $S$가 $0 \notin S$인 $D$의 [[ring-of-fractions|곱셈에 닫힌 집합]]이면, $S^{-1}D$는 정수적으로 닫힌 정역이다.
5. (극대 아이디얼마다) $D$가 [[maximal-condition-on-submodules|극대 조건]]을 가지면, $D$가 정수적으로 닫힌 정역인 것은 정확히 $D$의 모든 [[maximal-and-prime-ideals|극대 아이디얼]] $\mathfrak{m}$에서 $D_{\mathfrak{m}}$이 정수적으로 닫힌 정역일 때이다.
6. (최소다항식) $E$가 체이고 $D$가 $1 \in D$인 $E$의 [[subring|부분환]]이며 정수적으로 닫힌 정역이라 하자. $K = \{ab^{-1} : a, b \in D,\ b \ne 0\}$은 $E$의 부분체이다. $\alpha \in E$가 $D$ 위에서 정수적인 것은 정확히, $\alpha$가 $K$ 위에서 대수적이고 그 $K$ 위의 [[algebraic-element-and-minimal-polynomial|최소다항식]]의 계수가 모두 $D$에 속할 때이다.
7. (체 안의 정수적 폐포) $E$가 체이고 $R$이 $1 \in R$인 $E$의 부분환이면, $E$ 안의 $R$의 정수적 폐포는 정수적으로 닫힌 정역이다. 특히 [[ring-of-integers-of-a-number-field|수체의 정수환]]은 정수적으로 닫힌 정역이다.
8. (닫혀 있지 않은 정역)
   - (i) [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 $\iota(\mathbb{Z})[\sqrt{-3}]$은 정수적으로 닫힌 정역이 아니다.
   - (ii) $F$가 체이면, $F[X]$의 원소 가운데 $1$차 계수가 $0$인 것 전체 $\{f \in F[X] : \operatorname{coef}_1(f) = 0\}$은 $1$을 원소로 갖는 $F[X]$의 부분환이고 정역이지만 정수적으로 닫힌 정역이 아니다.
:::

:::english
Let $D$ be an integral domain, and let the field $\operatorname{Frac} D$ and the injective ring homomorphism $\iota_D : D \to \operatorname{Frac} D$ be as in fields of fractions. Integrality is as in integral elements over a ring.

**Definition.** $D$ is an **integrally closed domain** exactly when every element of $\operatorname{Frac} D$ integral over $\iota_D(D)$ belongs to $\iota_D(D)$, that is, when $\iota_D(D)$ is integrally closed in $\operatorname{Frac} D$.

The following hold.

1. (Viewed in another field) Let $E$ be a field and let $\varphi : D \to E$ be an injective ring homomorphism. Then $K_\varphi = \{\varphi(a)\varphi(b)^{-1} : a, b \in D,\ b \ne 0\}$ is a subfield of $E$, and $D$ is an integrally closed domain exactly when every element of $K_\varphi$ integral over $\varphi(D)$ belongs to $\varphi(D)$. In particular, if one of two isomorphic integral domains is an integrally closed domain, then so is the other.
2. (Fields) A field is an integrally closed domain.
3. (Unique factorization domains and principal ideal domains) Unique factorization domains and principal ideal domains are integrally closed domains. In particular $\mathbb{Z}$ is one, and so is the polynomial ring $F[X_1, \dots, X_n]$ in several variables for a field $F$ and $n \ge 0$.
4. (Rings of fractions) If $D$ is an integrally closed domain and $S$ is a multiplicative subset of $D$ with $0 \notin S$, then $S^{-1}D$ is an integrally closed domain.
5. (At every maximal ideal) If $D$ satisfies the maximal condition, then $D$ is an integrally closed domain exactly when $D_{\mathfrak{m}}$ is an integrally closed domain for every maximal ideal $\mathfrak{m}$ of $D$.
6. (Minimal polynomials) Let $E$ be a field and let $D$ be a subring of $E$ with $1 \in D$ that is an integrally closed domain. Then $K = \{ab^{-1} : a, b \in D,\ b \ne 0\}$ is a subfield of $E$. An element $\alpha \in E$ is integral over $D$ exactly when $\alpha$ is algebraic over $K$ and all coefficients of its minimal polynomial over $K$ belong to $D$.
7. (Integral closures in a field) If $E$ is a field and $R$ is a subring of $E$ with $1 \in R$, then the integral closure of $R$ in $E$ is an integrally closed domain. In particular the ring of integers of a number field is an integrally closed domain.
8. (Domains that are not integrally closed)
   - (i) The subring $\iota(\mathbb{Z})[\sqrt{-3}]$ generated by $\sqrt{-3}$ is not an integrally closed domain.
   - (ii) If $F$ is a field, the set $\{f \in F[X] : \operatorname{coef}_1(f) = 0\}$ of all elements of $F[X]$ whose coefficient of degree $1$ is $0$ is a subring of $F[X]$ containing $1$ and an integral domain, but it is not an integrally closed domain.
:::

## 직관

정수 계수 모닉 다항식의 유리수 근은 정수입니다. 분모가 있는 기약분수를 거듭제곱하면 분모가 더 커지기만 하므로, 정수 계수로 더 낮은 거듭제곱을 더해도 분모를 없앨 수 없기 때문입니다. 이 성질을 정역의 조건으로 삼은 것이 정수적으로 닫힌 정역입니다. $\frac{a}{b}$ 꼴의 원소가 모닉 관계식을 만족하면 그 원소는 이미 $D$ 안에 있습니다.

닫혀 있지 않은 정역에는 빠진 원소가 있습니다. $X$를 빼고 $X^2$과 $X^3$만 남긴 정역에서는 $\frac{X^3}{X^2} = X$가 분수체에 있고 $T^2 - X^2$의 근인데 정역 안에는 없습니다. 이빨 빠진 자의 눈금과 비슷합니다. 양옆의 눈금으로 빠진 눈금이 있어야 할 자리를 알 수 있지만 그 눈금은 자에 없습니다.

(5)는 이 성질을 극대 아이디얼 하나하나에서 확인할 수 있다는 뜻입니다. 분수체의 원소 $z$가 $D$에 드는지는 [[local-global-principle-for-modules|극대 아이디얼마다 확인하기]]로 알 수 있고, $z$가 정수적이라는 성질은 분모를 늘려도 남습니다. (6)은 정수적인지를 알아보는 데 최소다항식 하나만 보면 된다는 뜻입니다.

:::remark[(1)–(8)의 증명]
**1.** [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (2), (6)에 의해 $\psi(\iota_D(a)) = \varphi(a)$인 단사 환 준동형 $\psi : \operatorname{Frac} D \to E$가 있고 그 상은 $E$의 부분체 $K_\varphi$이다. 따라서 $\psi$는 $\operatorname{Frac} D$에서 $K_\varphi$로 가는 환 동형사상이고 $\psi(\iota_D(D)) = \varphi(D)$이다. [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (6)을 $\psi$와 $\psi^{-1}$에 쓰면, $z \in \operatorname{Frac} D$가 $\iota_D(D)$ 위에서 정수적인 것은 정확히 $\psi(z)$가 $\varphi(D)$ 위에서 정수적일 때이다. 마지막 문장은 환 동형사상 $\theta : D \to D'$에 대하여 $E = \operatorname{Frac} D'$, $\varphi = \iota_{D'} \circ \theta$로 둔 것이다.

아래에서 $\operatorname{Frac} D$의 원소 $\iota_D(a)\iota_D(b)^{-1}$을 $\frac{a}{b}$로 쓴다. $0$이 아닌 $z = \frac{a}{b}$가 $\iota_D(D)$ 위에서 정수적이면 $z^n + \sum_{e=0}^{n-1} \iota_D(a_e) z^e = 0$인 $n \ge 1$과 $a_e \in D$가 있고, 양변에 $\iota_D(b)^n$을 곱하면 $\iota_D$가 단사이므로 $D$에서
$$
a^n = -\sum_{e=0}^{n-1} a_e a^e b^{n-e} \in bD \qquad (*)
$$
이다.

**2.** $D$가 체이면 $\iota_D(D) = \operatorname{Frac} D$이다([[field-of-fractions|분수체]]의 (8)).

**3.** $z \ne 0$이 정수적이라 하자. $D$가 유일 인수분해 정역이면, $z = \frac{a}{b}$인 표현 가운데 $b$의 길이가 가장 작은 것을 잡는다(유일 인수분해 정역의 (2), [[well-ordering-principle|정렬 원리]]). $b$가 가역원이 아니면 $p \mid b$인 기약원 $p$가 있고, $(*)$에 의해 $p \mid a^n$이다. $p$는 소원이므로([[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)) $p \mid a$이다. $a = pa'$, $b = pb'$으로 쓰면 $z = \frac{a'}{b'}$이고 $b'$의 길이가 $b$보다 $1$ 작아 모순이다. 따라서 $b$는 가역원이고 $z = \iota_D(ab^{-1})$이다.

$D$가 주 아이디얼 정역이고 $z = \frac{a}{b}$라 하자. [[greatest-common-divisor-in-a-pid|주 아이디얼 정역의 최대공약원]]의 (3)에 의해 $a = da'$, $b = db'$, $d = ax + by$인 $d, a', b', x, y \in D$가 있다. $b \ne 0$이므로 $d \ne 0$이고 $1 = a'x + b'y$이다. $z = \frac{a'}{b'}$이므로 $(*)$에 의해 $a'^n \in b'D$이다. $1 = (a'x + b'y)^n$을 전개하면 $a'^n x^n$ 밖의 항은 모두 $b'$의 배수이므로 $1 \in b'D$이다. 따라서 $b'$은 가역원이고 $z \in \iota_D(D)$이다. $\mathbb{Z}$는 주 아이디얼 정역이고, $F[X_1, \dots, X_n]$은 유일 인수분해 정역이다([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)).

**4.** 분수환의 (6)의 단사 준동형 $\varphi : S^{-1}D \to \operatorname{Frac} D$의 상은 $\{\frac{a}{s} : a \in D,\ s \in S\}$이고, 이것이 $\iota_D(D)$를 포함하므로 $K_\varphi = \operatorname{Frac} D$이다. $z \in \operatorname{Frac} D$가 이 상 위에서 정수적이면, 공통 분모 $s \in S$로 $z^n + \sum_{e=0}^{n-1} \frac{a_e}{s} z^e = 0$이라 쓸 수 있다. $y = \iota_D(s)z$라 하고 $\iota_D(s)^n$을 곱하면
$$
y^n + \sum_{e=0}^{n-1} \iota_D(a_e s^{n-1-e})\, y^e = 0
$$
이므로 $y = \iota_D(c)$인 $c \in D$가 있고 $z = \frac{c}{s}$이다. (1)에 의해 $S^{-1}D$는 정수적으로 닫힌 정역이다.

**5.** 한쪽은 (4)이다. 모든 $D_{\mathfrak{m}}$이 정수적으로 닫힌 정역이고 $z \in \operatorname{Frac} D$가 $\iota_D(D)$ 위에서 정수적이라 하자. $z$는 $D_{\mathfrak{m}}$의 상 $\{\frac{a}{s} : s \in D - \mathfrak{m}\}$ 위에서도 정수적이므로 (1)에 의해 그 상에 속한다. $\mathfrak{m}$이 임의이므로 [[local-global-principle-for-modules|극대 아이디얼마다 확인하기]]의 (5)에 의해 $z \in \iota_D(D)$이다.

**6.** $K$가 부분체라는 것은 (1)을 포함 함수에 쓴 것이다. 최소다항식 $m$의 계수가 모두 $D$에 속하면 $m(\alpha) = 0$이 정수적 관계식이다. 거꾸로 $f \in D[X]$가 차수가 $1$ 이상인 모닉 다항식이고 $f(\alpha) = 0$이라 하자. $\alpha$는 $K$ 위에서 대수적이고 $K[X]$에서 $m \mid f$이다. [[splitting-field|분해체]]의 (10)을 체 $E$와 $f$에 쓰면, 체 $E'$과 단사인 환 준동형 $\tau : E \to E'$이 있어 $f^\tau$가 $E'$에서 분해된다. $m^\tau \mid f^\tau$이므로 분해체의 (3)의 (i)과 (1)의 (i)에 의해 $m^\tau = (X - c_1) \cdots (X - c_k)$이고 모든 $c_j$는 $f^\tau$의 근이다. $f^\tau$는 $\tau(D)$의 원소를 계수로 하는 모닉 다항식이므로 $c_j$는 $E'$ 안의 $\tau(D)$의 정수적 폐포 $C$에 속한다. $C$는 부분환이므로 이 곱의 계수도 모두 $C$에 속한다. 곧 $m$의 계수 $u$마다 $\tau(u)$는 $\tau(D)$ 위에서 정수적이고, $\tau$가 단사이므로 관계식을 되돌리면 $u$는 $D$ 위에서 정수적이다. $u \in K$이므로 (1)에 의해 $u \in D$이다.

**7.** 정수적 폐포 $\widetilde{R}$은 $E$의 부분환이므로 정역이다. $\widetilde{R}$ 위에서 정수적인 $E$의 원소는 $\widetilde{R}$에 속하므로([[integral-closure-in-a-ring|정수적 폐포와 추이성]]의 (3)) (1)을 포함 함수 $\widetilde{R} \to E$에 쓰면 된다. 수체의 정수환은 같은 항목의 (5)에 의해 이런 정수적 폐포이다.

**8.** (i) $\omega = \frac{1 + \sqrt{-3}}{2}$은 $\omega^2 - \omega + 1 = 0$을 만족하고, 이 부분환의 두 원소 $1 + \sqrt{-3}$과 $2$의 몫이다. $-3 \equiv 1 \pmod 4$이므로 [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 (3)의 (i)에 의해 $\omega$는 이 부분환에 속하지 않는다. (1)을 쓴다.

(ii) 이 집합을 $D$라 하자. $\operatorname{coef}_1(fg) = \operatorname{coef}_0(f)\operatorname{coef}_1(g) + \operatorname{coef}_1(f)\operatorname{coef}_0(g)$이므로 $D$는 $F[X]$의 부분환이고, 정역 $F[X]$의 부분환이므로 정역이다. $\varphi$를 $\iota_{F[X]} : F[X] \to \operatorname{Frac} F[X]$를 $D$로 제한한 것이라 하자. $X^2, X^3 \in D$이므로 $z = \iota_{F[X]}(X) = \varphi(X^3)\varphi(X^2)^{-1} \in K_\varphi$이고, $z^2 - \varphi(X^2) = 0$이다. $X \notin D$이므로 $z \notin \varphi(D)$이다. (1)을 쓴다.
:::

## 예시와 반례

:::example[√5 를 붙인 이차 수체의 원소 고르기]
$D = \iota(\mathbb{Z})$, $E = \mathbb{C}$라 하고, 유리수 $a$, $b$에 대하여 $\alpha = a + b\sqrt{5}$라 합시다. $b \ne 0$이면 $\alpha$의 최소다항식은 $X^2 - 2aX + (a^2 - 5b^2)$입니다. (6)에 의해 $\alpha$가 정수적인 것은 $2a$와 $a^2 - 5b^2$이 모두 정수일 때입니다. $a = b = \frac{1}{2}$이면 $2a = 1$, $a^2 - 5b^2 = -1$이므로 정수적이고, $a = b = \frac{1}{3}$이면 $2a = \frac{2}{3}$이므로 정수적이 아닙니다.
:::

:::example[분모를 2 의 거듭제곱으로 늘린 정수의 환]
$S = \{2^n : n \ge 0\}$이면 (3)과 (4)에 의해 $S^{-1}\mathbb{Z}$는 정수적으로 닫힌 정역입니다. $\frac{1}{3}$은 이 환 위에서 정수적이 아닙니다. $\frac{1}{3} = \frac{a}{2^n}$이면 $2^n = 3a$인데 $3$은 $2$의 거듭제곱을 나누지 않습니다.
:::

:::counterexample[닫히지 않은 정역에서 최소다항식의 계수]
$D = \iota(\mathbb{Z})[\sqrt{-3}]$이고 $\alpha = \frac{1 + \sqrt{-3}}{2}$이면, $K$는 $D$의 두 원소의 몫 전체이므로 $\alpha \in K$이고 $\alpha$의 $K$ 위의 최소다항식은 $X - \alpha$입니다. $\alpha$는 $D$ 위에서 정수적이지만 계수 $-\alpha$는 $D$에 속하지 않습니다. (6)에서 $D$가 정수적으로 닫힌 정역이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[정수적으로 닫힌 정역의 부분환]
$F[X]$는 정수적으로 닫힌 정역이지만, 그 부분환인 (8)의 (ii)의 환은 그렇지 않습니다. 이 성질은 $1$을 품는 부분환으로 물려받아지지 않습니다.
:::

## 확인 질문

:::check[ℤ 가 정수적으로 닫힌 정역이라는 것에서 √2 가 유리수가 아님을 얻을 수 있는가?]
그렇습니다. $\sqrt{2}$는 $X^2 - 2$의 근이므로, 유리수라면 정수여야 합니다. 그러나 $1^2 = 1 < 2 < 4 = 2^2$이므로 제곱이 $2$인 정수는 없습니다.
:::

:::check[두 부분환 R₁ 과 R₂ 가 체 E 안에서 정수적으로 닫혀 있으면 교집합도 E 안에서 정수적으로 닫혀 있는가?]
$1$이 두 부분환에 모두 속하면 그렇습니다. $z \in E$가 $R_1 \cap R_2$ 위에서 정수적이면 같은 관계식으로 $R_1$ 위에서도 $R_2$ 위에서도 정수적이므로 $z \in R_1 \cap R_2$입니다.
:::
