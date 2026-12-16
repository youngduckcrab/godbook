---
title: 법 p 에서 Xⁿ − 1 은 제곱 인수를 갖지 않는다
title_en: Xⁿ − 1 Has No Square Factor Modulo p
aliases: [법 p 에서의 Xⁿ − 1, X 에 Xᵐ 대입하기, 법 p 의 프로베니우스와 다항식, X^n - 1 is squarefree mod p, expansion of a polynomial]
kind: theorem
field: field-theory
msc: ["12E05", "11T06"]
level: undergrad
summary: 다항식 f 의 X 에 Xᵐ 을 대입한 f(Xᵐ) 을 정하고, 그것이 환 준동형이며 값과 계수 사상과 맞물린다는 것을 보인다. 소수 p 에 대하여 ℤₚ[X] 의 모든 다항식 k 는 kᵖ = k(Xᵖ) 를 만족하고, p 가 자연수 n 을 나누지 않으면 ℤₚ[X] 에서 차수가 1 이상인 다항식의 제곱은 Xⁿ − 1 을 나누지 않는다. 증명은 근을 붙이지 않고 형식적 도함수로 한다.
requires: [prime-number, function-composition, power-in-a-group, ring, ring-examples, ring-homomorphism, integers-modulo-n, field, finite-integral-domain-is-a-field, characteristic-of-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, formal-derivative, frobenius-map]
proof: full
sources:
  - ref: mathlib4-cyclotomic
    loc: "Mathlib/RingTheory/RootsOfUnity/Minpoly.lean 의 separable_minpoly_mod (Minpoly.lean:63–70), squarefree_minpoly_mod (73–75), minpoly_dvd_pow_mod (91–100, 그 안의 hfrob 95–97), minpoly_eq_pow 의 증명 안의 hfree (150–152)"
    checked: original
    note: "형식 증명 라이브러리는 원분다항식의 기약성을 증명하는 길에서, p ∤ n 이면 법 p 로 줄인 최소다항식이 X^n − 1 을 나누므로 분리 가능하다는 것(separable_minpoly_mod, 63–70)을 separable_X_pow_sub_C 를 a = 1 에 쓴 것(n 이 ZMod p 에서 0 이 아니고 a ≠ 0 이면 X^n − C a 가 분리 가능)과 Separable.of_dvd 로 얻고, 그로부터 제곱 인수가 없다는 것(squarefree_minpoly_mod, 73–75)을 얻는다. (3)은 이 두 줄을 최소다항식 대신 X^n − 1 자신에 대해 진술한 것이고, minpoly_eq_pow 의 증명 안의 hfree(150–152)는 'Squarefree (X ^ n - 1 : (ZMod p)[X])' 를 separable_X_pow_sub_C 로 얻는데 이것이 (3)과 같은 진술이다. 증명은 이 사이트가 형식적 도함수로 직접 썼다. minpoly_dvd_pow_mod 의 증명 안의 hfrob(95–97)은 법 p 로 줄인 Q 에 대하여 Q^p 가 expand p Q 와 같다는 것을 ZMod.expand_card 로 얻는데, 이것이 (2)이고, expand p Q 를 법 p 로 줄이는 것과 줄인 뒤 expand 하는 것이 같다는 map_expand 가 (1)의 (iv)이다. 그 라이브러리의 expand p f 가 이 항목의 f(X^p) 이다."
  - ref: judson-abstract-algebra
    loc: "22.1절 Structure of a Finite Field, Lemma 22.5 와 그 증명 (p.279); 17.5절 Exercises, 연습문제 25 (p.221–222); 22.2절 Polynomial Codes, Example 22.17 (p.284); 22.4절 Exercises, 연습문제 7 (p.289)과 부록 B 의 그 힌트 (p.334)"
    checked: original
    note: "Lemma 22.5(p.279)는 체 F 위의 f 가 분리 가능인 것이 f 와 f′ 가 서로소인 것과 같다고 진술하고, 증명의 둘째 부분은 f(x) = (x − α)^k g(x), k > 1 이면 f′(x) = k(x − α)^{k−1} g(x) + (x − α)^k g′(x) 라서 f 와 f′ 가 공통 인수를 갖는다고 적는다. (3)의 증명은 x − α 대신 차수가 1 이상인 아무 다항식 q 로 같은 계산을 하고, 공통 인수 q 가 f′ = (n·1)X^{n−1} 을 나눈다는 것에서 모순을 끌어낸다. 연습문제 17.25(p.221–222)는 형식적 도함수와 곱의 법칙((d))을 묻고 (e)에서 일차식으로 인수분해되는 f 가 거듭된 인수를 갖지 않는 것이 f 와 f′ 가 서로소인 것과 같음을 묻는다. Example 22.17(p.284)의 ℤ₂[x] 에서의 x⁷ − 1 = (1 + x)(1 + x + x³)(1 + x² + x³) 과 연습문제 22.7(p.289)의 x⁵ − 1, x⁹ − 1 의 인수분해(부록 B 의 힌트 p.334: x⁵ − 1 = (x + 1)(x⁴ + x³ + x² + x + 1), x⁹ − 1 = (x + 1)(x² + x + 1)(x⁶ + x³ + 1))는 모두 p = 2 가 n 을 나누지 않는 경우이고, 인수가 서로 달라 (3)과 맞는다."
  - ref: leinster-galois-theory
    loc: "2.3절, Examples 2.3.23 의 ii (p.32); 7.2절, Example 7.2.4 (p.106); 10.2절, Example 10.2.2 (p.147)"
    checked: original
    note: "출처는 'In C, there are p different pth roots of unity. But in a field of characteristic p, there is only one: 1 itself' 라고 적는다. 반례 'p 가 n 을 나누면 제곱 인수가 생긴다'의 ℤ₃[X] 에서의 X³ − 1 = (X − 1)³ 은 이 현상을 다항식의 인수로 본 것이다. Example 10.2.2(p.147)도 같은 예를 들어 'if char K = p then U_p(K) is trivial and ω = 1' 이라 적는다. Example 7.2.4(p.106)는 표수 p 인 체에서 t^p − u = t^p − α^p = (t − α)^p 를 프로베니우스 사상이 준동형이라는 것으로 얻는데, 같은 반례가 (2)로 (X − [1])³ = X³ − [1] 을 얻는 것과 같은 계산이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(데데킨트 길의 기약성 증명 통독, Φ_1·Φ_2·n = 4 경계, 앞 강의 네 줄의 word-diff)"
updated: 2026-12-16
---

:::statement
$R$, $S$가 단위원을 갖는 가환환이라 하자. 다항식환 $R[X]$, 계수 $\operatorname{coef}_n$, 상수 다항식 $\kappa(c)$와 읽는 약속, 부정원 $X$, 나누어떨어짐 $g \mid f$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 대입한 값 $f(r)$와 계수를 옮긴 다항식 $f^{\varphi}$는 [[evaluation-homomorphism|대입 준동형]]의 것이다. 거듭제곱 $a^k$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 환 준동형은 [[ring-homomorphism|환 준동형]]의 것이며, 환 $\mathbb{Z}_p$는 [[ring-examples|환의 예]]의 것이다.

**$X$에 $X^m$을 대입하기.** $m$이 $0$ 이상인 정수이고 $f \in R[X]$라 하자. 대입 준동형의 (6)을 $S = R[X]$, $\varphi = \kappa$, $s = X^m$에 쓴 원소 $f^{\kappa}(X^m) \in R[X]$를 $f(X^m)$으로 쓰고, $f$의 $X$에 $X^m$을 **대입한 다항식**이라 한다.

다음이 성립한다.

1. ($X^m$ 대입) $m$이 $0$ 이상인 정수이고 $f \in R[X]$라 하자.
   - (i) $N$이 $0$ 이상인 정수이고 $n > N$인 모든 $n$에서 $\operatorname{coef}_n(f) = 0$이면 $f(X^m) = \sum_{k=0}^{N} \operatorname{coef}_k(f)\, X^{mk}$이다.
   - (ii) $f$에 $f(X^m)$을 대응시키는 함수 $R[X] \to R[X]$는 $1$을 $1$로 보내는 환 준동형이고, 상수 다항식을 그대로 두며 $X$를 $X^m$으로 보낸다.
   - (iii) 모든 $r \in R$에서 $f(X^m)(r) = f(r^m)$이다.
   - (iv) $\varphi : R \to S$가 $1$을 $1$로 보내는 환 준동형이면 $\bigl(f(X^m)\bigr)^{\varphi} = f^{\varphi}(X^m)$이다. 오른쪽은 $f^{\varphi} \in S[X]$의 $X$에 $X^m$을 대입한 다항식이다.
2. (법 $p$의 프로베니우스) $p$가 [[prime-number|소수]]이면 모든 $k \in \mathbb{Z}_p[X]$에서 $\mathbb{Z}_p[X]$에서 $k^p = k(X^p)$이다.
3. (제곱 인수가 없다) $p$가 소수이고 $n$이 자연수이며 $p \nmid n$이라 하자. 그러면 $\mathbb{Z}_p[X]$에서 $q^2 \mid X^n - 1$인 $q \in \mathbb{Z}_p[X]$로서 영다항식이 아니고 $\deg q \ge 1$인 것은 없다.
:::

:::english
Let $R$, $S$ be commutative rings with unity. The polynomial ring $R[X]$, coefficients $\operatorname{coef}_n$, constants $\kappa(c)$ and the reading convention, the indeterminate $X$, and divisibility $g \mid f$ are those of the entry on polynomial rings; $\deg$ is that of the entry on degrees; values $f(r)$ and transported polynomials $f^{\varphi}$ are those of the entry on evaluation homomorphisms. Powers $a^k$ are those of the entry on finite products in a commutative ring, ring homomorphisms are as in their entry, and the ring $\mathbb{Z}_p$ is that of the examples of rings.

**Substituting $X^m$ for $X$.** Let $m$ be an integer with $m \ge 0$ and $f \in R[X]$. The element $f^{\kappa}(X^m) \in R[X]$, obtained from item (6) of the entry on evaluation homomorphisms with $S = R[X]$, $\varphi = \kappa$ and $s = X^m$, is written $f(X^m)$ and called the polynomial obtained by **substituting $X^m$ for $X$** in $f$.

The following hold.

1. (Substituting $X^m$) Let $m$ be an integer with $m \ge 0$ and $f \in R[X]$.
   - (i) If $N \ge 0$ is an integer and $\operatorname{coef}_n(f) = 0$ for all $n > N$, then $f(X^m) = \sum_{k=0}^{N} \operatorname{coef}_k(f)\, X^{mk}$.
   - (ii) The function $R[X] \to R[X]$ sending $f$ to $f(X^m)$ is a ring homomorphism sending $1$ to $1$; it fixes constant polynomials and sends $X$ to $X^m$.
   - (iii) For every $r \in R$, $f(X^m)(r) = f(r^m)$.
   - (iv) If $\varphi : R \to S$ is a ring homomorphism sending $1$ to $1$, then $\bigl(f(X^m)\bigr)^{\varphi} = f^{\varphi}(X^m)$, where the right side is the polynomial obtained by substituting $X^m$ for $X$ in $f^{\varphi} \in S[X]$.
2. (Frobenius modulo $p$) If $p$ is a prime, then $k^p = k(X^p)$ in $\mathbb{Z}_p[X]$ for every $k \in \mathbb{Z}_p[X]$.
3. (No square factor) Let $p$ be a prime and $n$ a natural number with $p \nmid n$. Then there is no nonzero $q \in \mathbb{Z}_p[X]$ with $\deg q \ge 1$ and $q^2 \mid X^n - 1$ in $\mathbb{Z}_p[X]$.
:::

## 직관

$\mathbb{C}$에서 $X^n - 1$의 근은 $n$개의 서로 다른 $1$의 $n$제곱근이므로 $X^n - 1$은 같은 일차식을 두 번 품지 않습니다. 계수를 법 $p$로 줄여도 같은 일이 일어나는지가 (3)의 물음입니다. $\mathbb{Z}_p[X]$에서는 근을 다 갖춘 체가 손에 없으므로, 근 대신 인수로 묻습니다. "$q^2$이 $X^n - 1$을 나누는 $q$가 있는가?"

답은 형식적 도함수가 줍니다. $q^2$이 $f$를 나누면 곱의 법칙에 의해 $q$는 $f'$도 나눕니다. $f = X^n - 1$이면 $f' = (n \cdot 1)X^{n-1}$인데, $p \nmid n$이면 $n \cdot 1$이 $\mathbb{Z}_p$에서 $0$이 아니어서 역원을 가지므로 $q$는 $X^{n-1}$을 나눕니다. 그런데 $X^{n-1}$과 $X^n - 1$을 함께 나누는 다항식은 $X \cdot X^{n-1} - (X^n - 1) = 1$도 나누므로 상수뿐입니다. $p \mid n$이면 $f' = 0$이 되어 이 논법이 무너지고, 실제로 제곱 인수가 생깁니다(아래 반례).

(2)는 법 $p$에서만 일어나는 계산입니다. $\mathbb{Z}_p[X]$에서 $p$제곱하는 것은 환 준동형이고 계수는 $p$제곱해도 그대로이므로, $p$제곱은 계수를 두고 $X$만 $X^p$로 바꾸는 것과 같습니다.

## 증명

:::idea
(1)은 대입 준동형이 상수와 $X$의 상으로 정해진다는 것에서 나온다. (2)는 프로베니우스 사상과 $X$에 $X^p$를 대입하는 사상이 상수와 $X$에서 같다는 것이다. (3)은 $q^2 \mid f$이면 $q \mid f'$라는 곱의 법칙의 결과와 $f' = (n \cdot 1)X^{n-1}$에서 나온다.
:::

:::hint
(3)에서 $f = q^2 g$로 두고 곱의 법칙으로 $f'$를 계산해 $q$가 $f'$를 나눔을 보인 뒤, $X^n - f$를 생각해 보라.
:::

:::proof
**1의 증명.** (ii) [[evaluation-homomorphism|대입 준동형]]의 (6)을 $S = R[X]$, $\varphi = \kappa$, $s = X^m$에 쓰면, $f$에 $f^{\kappa}(X^m) = f(X^m)$을 대응시키는 함수는 $1$을 $1$로 보내는 환 준동형이고 상수 다항식 $c$를 $\kappa(c)$, 곧 상수 다항식 $c$로, $X$를 $X^m$으로 보낸다. [[polynomial-ring|다항식환]]의 (3)의 (i)에 의해 $\kappa$는 $1$을 $1$로 보내는 환 준동형이므로 이 쓰임이 맞다.

(i) 대입 준동형의 (6)의 마지막 문장에 의해 $f(X^m) = \sum_{k=0}^{N} \kappa(\operatorname{coef}_k(f))\,(X^m)^k$이고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (6)의 (iii)에 의해 $(X^m)^k = X^{mk}$이다. 다항식환의 (3)의 (iv)의 읽는 약속으로 $\kappa(\operatorname{coef}_k(f))$를 $\operatorname{coef}_k(f)$로 쓴다.

(iii) $r$에서의 대입 준동형 $R[X] \to R$(대입 준동형의 (2))와 (ii)의 준동형을 합성한 함수 $\theta$, 곧 $f$에 $f(X^m)(r)$을 대응시키는 함수는 [[ring-homomorphism|환 준동형]]의 (6)의 (i)에 의해 환 준동형이고 $1$을 $1$로 보낸다. 대입 준동형의 (1)에 의해 상수 다항식 $c$에서 $\theta(c) = c(r) = c$이고 $\theta(X) = X^m(r) = r^m$이다. 한편 $r^m$에서의 대입 준동형 $\theta'$, 곧 $f$에 $f(r^m)$을 대응시키는 함수도 $1$을 $1$로 보내는 환 준동형이고, 대입 준동형의 (1)에 의해 $\theta'(c) = c$, $\theta'(X) = r^m$이다. 대입 준동형의 (7)에 의해 $\theta = \theta'$이다.

(iv) 두 함수 $R[X] \to S[X]$를 견준다. 첫째 $\theta$는 (ii)의 준동형 뒤에 $\varphi$의 계수 사상을 합성한 것, 곧 $f$에 $\bigl(f(X^m)\bigr)^{\varphi}$를 대응시키는 함수이다. 둘째 $\theta'$은 $\varphi$의 계수 사상 뒤에 (ii)를 $S$에 쓴 준동형 $S[X] \to S[X]$를 합성한 것, 곧 $f$에 $f^{\varphi}(X^m)$을 대응시키는 함수이다. 대입 준동형의 (3)에 의해 계수 사상은 $1$을 $1$로 보내는 환 준동형이고 상수 다항식 $c$를 상수 다항식 $\varphi(c)$로, $X$를 $X$로 보내므로, 환 준동형의 (6)의 (i)에 의해 $\theta$와 $\theta'$은 $1$을 $1$로 보내는 환 준동형이다. 상수 다항식 $c$에서 $\theta(c) = c^{\varphi} = \varphi(c)$이고 $\theta'(c) = \varphi(c)(X^m) = \varphi(c)$이다. $X$에서 $\theta(X) = (X^m)^{\varphi}$인데, 계수 사상은 $X$를 $X$로 보내는 환 준동형이므로 가환환의 유한 곱의 (9)에 의해 이것은 $X^m$이고, $\theta'(X) = X(X^m) = X^m$이다. 대입 준동형의 (7)에 의해 $\theta = \theta'$이다.

**2의 증명.** [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_p$는 체이고, [[characteristic-of-a-ring|환의 표수]]의 (4)에 의해 $\operatorname{char} \mathbb{Z}_p = p$이다. 다항식환의 (3)의 (i)에 의해 $\kappa : \mathbb{Z}_p \to \mathbb{Z}_p[X]$는 $1$을 $1$로 보내는 단사인 환 준동형이므로, 환의 표수의 (5)의 (ii)에 의해 $\operatorname{char} \mathbb{Z}_p[X] = p$이다. [[frobenius-map|프로베니우스 사상]]의 (1)을 환 $\mathbb{Z}_p[X]$와 $q = p$에 쓰면, $k$에 $k^p$를 대응시키는 함수 $\theta : \mathbb{Z}_p[X] \to \mathbb{Z}_p[X]$는 $1$을 $1$로 보내는 환 준동형이다. (1)의 (ii)에 의해 $k$에 $k(X^p)$를 대응시키는 함수 $\theta'$도 $1$을 $1$로 보내는 환 준동형이다.

상수 다항식 $c = \kappa(c)$에서, 가환환의 유한 곱의 (9)에 의해 $\theta(\kappa(c)) = \kappa(c)^p = \kappa(c^p)$이고, 프로베니우스 사상의 (5)를 $q = p$에 쓰면 $\mathbb{Z}_p$에서 $c^p = c$이므로 $\theta(c) = c$이다. (1)의 (ii)에 의해 $\theta'(c) = c$이다. 또 $\theta(X) = X^p = \theta'(X)$이다. 대입 준동형의 (7)을 $S = \mathbb{Z}_p[X]$에 쓰면 $\theta = \theta'$이다.

**3의 증명.** $f = X^n - 1 \in \mathbb{Z}_p[X]$로 두고, 영다항식이 아니고 $\deg q \ge 1$인 $q$와 $g \in \mathbb{Z}_p[X]$가 있어 $f = q^2 g$라고 하자.

[[formal-derivative|형식적 도함수]]의 (3)과 (4)에 의해 $f' = (q^2)'g + q^2 g'$이고 $(q^2)' = 2 \cdot (q q') = q q' + q q'$이다(정수배 $2 \cdot a = a + a$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것). 따라서 $f' = q\,(q'g + q'g + q g')$이고 $q \mid f'$이다.

한편 형식적 도함수의 (2)에 의해 $(X^n)' = n \cdot X^{n-1}$이고, 그 (1)에 의해 상수 다항식 $1$의 형식적 도함수는 $0$이므로, 그 (2)에 의해 $f' = n \cdot X^{n-1}$이다. 환의 표수의 (1)을 환 $\mathbb{Z}_p[X]$에 쓰면 $n \cdot X^{n-1} = (n \cdot 1)\,X^{n-1}$이고, [[ring-homomorphism|환 준동형]]의 (1)에 의해 $n \cdot 1 = n \cdot \kappa([1]) = \kappa(n \cdot [1])$이다. $\operatorname{char} \mathbb{Z}_p = p$이고 $p \nmid n$이므로 환의 표수의 (1)에 의해 $\mathbb{Z}_p$에서 $n \cdot [1] \ne 0$이다. $\mathbb{Z}_p$는 체이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (7)에 의해 상수 다항식 $u = \kappa(n \cdot [1])$은 $\mathbb{Z}_p[X]$의 가역원이고, $uv = 1$인 $v \in \mathbb{Z}_p[X]$가 있다. 그러면 $X^{n-1} = v\,(u X^{n-1}) = v f'$이므로 다항식환의 (6)의 (iii)에 의해 $q \mid X^{n-1}$이고, 다시 그 (6)의 (iii)과 가환환의 유한 곱의 (6)의 (i)에 의해 $q \mid X^{n-1} X = X^n$이다($n \ge 1$이므로 $X^{n-1}$이 정해진다).

$f = q\,(qg)$이므로 $q \mid f$이고, 다항식환의 (6)의 (iii)에 의해 $q \mid X^n - f = 1$이다. 곧 $q w = 1$인 $w \in \mathbb{Z}_p[X]$가 있어 $q$는 $\mathbb{Z}_p[X]$의 가역원이다. 다항식의 차수의 (7)에 의해 $q$는 영이 아닌 상수 다항식이고, 그 (2)에 의해 $\deg q = 0$이다. 이것은 $\deg q \ge 1$에 모순이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 7 에서 X³ − 1 의 세 일차 인수]
$p = 7$, $n = 3$이면 $7 \nmid 3$입니다. $\mathbb{Z}_7$에서 $[2]^3 = [8] = [1]$이고 $[4]^3 = [64] = [1]$이므로 $[1]$, $[2]$, $[4]$는 $X^3 - 1$의 근이고, 실제로
$$
\begin{aligned}
&(X - [1])(X - [2])(X - [4]) \\
&\quad = X^3 - [7]X^2 + [14]X - [8] \\
&\quad = X^3 - [1]
\end{aligned}
$$
입니다. 세 일차식은 서로 달라서, $X^3 - 1$은 같은 일차식을 두 번 품지 않습니다. (3)은 일차식뿐 아니라 차수가 $1$ 이상인 어떤 다항식도 두 번 품지 않는다고 말합니다.
:::

:::example[법 3 에서 세제곱은 X 를 X³ 으로 바꾼다]
$p = 3$이고 $k = X^2 + X + [2] \in \mathbb{Z}_3[X]$라 합시다. (2)에 의해
$$
\begin{aligned}
k^3 &= k(X^3) \\
&= X^6 + X^3 + [2]
\end{aligned}
$$
입니다. 직접 전개해도 같습니다. 정수 계수의 $(X^2 + X + 2)^3$은 $X^6 + 3X^5 + 9X^4 + 13X^3 + 18X^2 + 12X + 8$이고, 이것을 법 $3$으로 줄이면([[evaluation-homomorphism|대입 준동형]]의 (10)) $3$, $9$, $18$, $12$는 $[0]$이 되고 $[13] = [1]$, $[8] = [2]$이므로 $X^6 + X^3 + [2]$가 남습니다.
:::

:::counterexample[p 가 n 을 나누면 제곱 인수가 생긴다]
$p \nmid n$이라는 가정은 빠질 수 없습니다. $p = 3$, $n = 3$이면 (2)를 $k = X - [1]$에 써서
$$
(X - [1])^3 = X^3 - [1]
$$
을 얻습니다. 그래서 $q = X - [1]$은 차수가 $1$이고 $q^2 \mid X^3 - [1]$입니다. 이때 형식적 도함수는 $(X^3 - [1])' = 3 \cdot X^2 = 0$이어서, 증명에서 $q$가 $X^{n-1}$을 나눈다고 끌어내는 단계가 성립하지 않습니다.
:::

## 역사와 맥락

이 항목의 쓰임은 원분다항식이 유리수 위에서 기약이라는 것을 증명하는 데 있습니다. 형식 증명 라이브러리 mathlib 의 증명은 원분다항식의 인수를 법 $p$로 줄여 견주는데, 줄인 뒤에도 $X^n - 1$의 인수가 겹치지 않는다는 것(3)이 모순을 낳는 곳이고, $p$제곱을 $X$에 $X^p$를 대입하는 것으로 바꾸어 쓰는 것(2)이 그 앞 단계입니다. 그 라이브러리는 (3)을 "분리 가능"(separable)이라는 말로 진술하지만, 이 사이트는 그 말을 쓰지 않고 인수로 진술합니다.

## 확인 질문

:::check[$\mathbb{Z}_2[X]$에서 $X^2 - 1$은 제곱 인수를 갖는가? (3)과 어긋나는가?]
$\mathbb{Z}_2$에서 $[-1] = [1]$, $[2] = [0]$이므로 $(X + [1])^2 = X^2 + [2]X + [1] = X^2 - [1]$입니다. 그래서 $q = X + [1]$은 차수가 $1$이고 $q^2 \mid X^2 - 1$입니다. 이때 $p = 2$가 $n = 2$를 나누므로 (3)의 가정이 성립하지 않고, 어긋나지 않습니다.
:::

:::check[$\mathbb{Z}[X]$에서 $f = X^2 + 1$이면 $f(X^3)$과 $f(X^3)(2)$는 무엇인가?]
(1)의 (i)에 의해 $f(X^3) = 1 + X^6$, 곧 $X^6 + 1$입니다. (1)의 (iii)에 의해 $f(X^3)(2) = f(2^3) = 8^2 + 1 = 65$이고, $2^6 + 1 = 65$로 직접 넣어도 같습니다.
:::
