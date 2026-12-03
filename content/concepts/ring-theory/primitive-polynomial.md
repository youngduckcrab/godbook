---
title: 원시 다항식
title_en: Primitive Polynomial
aliases: [원시다항식, 원시 다항식의 분해, primitive polynomial]
kind: definition
field: ring-theory
msc: ["13F20", "13F15"]
level: undergrad
summary: 정역 D 위의 다항식 f 가 영다항식이 아니고 D 의 어떤 소원도 f 의 모든 계수를 나누지 않을 때 f 를 원시 다항식이라 한다. 모닉 다항식은 원시이고, D 가 유일 인수분해 정역이면 영이 아닌 모든 다항식은 0 이 아닌 상수와 원시 다항식의 곱으로 쓸 수 있으며, 그 상수와 원시 인수는 가역원 배를 빼면 하나로 정해진다.
requires: [prime-number, divisibility, strong-induction, ring, ring-basic-properties, ring-examples, integral-domain, field, polynomial-ring, degree-of-a-polynomial, divisibility-in-integral-domains, rational-numbers-field, unique-factorization-domain, uniqueness-when-irreducibles-are-prime]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "17.3절 Irreducible Polynomials, Lemma 17.13 과 그 증명 (p.216); 18.2절 Factorization in Integral Domains, 소절 Factorization in D[x] 의 content 와 primitive 의 정의, Example 18.23 (p.232), Lemma 18.25 와 그 증명, Lemma 18.26 의 증명 (p.233); 18.4절 Exercises, 연습문제 12 (p.236)"
    checked: original
    note: "출처(p.232)는 D 가 ufd 일 때 p(x) = a_n x^n + ⋯ + a_0 의 content 를 a_0, …, a_n 의 최대공약원으로 정하고 'gcd(a0, …, an) = 1' 일 때 primitive 라 한다. 출처는 ufd 에서 여러 원소의 최대공약원이 있다는 것과 그것이 연관원을 빼면 하나라는 것을 증명하지 않고(연습문제 18.12 는 두 원소, pid 에서만 묻는다), 영다항식이 원시인지 말하지 않는다. 이 항목은 최대공약원 대신 '어떤 소원도 모든 계수를 나누지 않는다'로 정의하고 영다항식을 뺐으며, content 라는 이름과 기호는 두지 않는다. 정의를 정역 일반에 두었고, (3)의 (i)이 유일 인수분해 정역에서 '모든 계수를 나누는 0 이 아닌 원소는 가역원뿐'이라는 출처의 뜻과 같음을 준다. (4)의 분해는 출처 Lemma 18.25 의 증명(p.233)이 'Let p(x) = cp1(x) … where c and d are the contents' 로, Lemma 18.26 의 증명이 'We can find a1, b1 ∈ D such that af(x) = a1 f1(x)' 로 증명 없이 쓰는 것이다. D = ℤ 에서는 출처 Lemma 17.13 의 증명(p.216)이 정수 계수 d0 + d1x + ⋯ + dnxn 을 계수의 최대공약수 d 와 서로소인 계수 ai 로 di = dai 라 쓰는 것이 (4)와 같은 분해이다. (5)는 Lemma 18.25 의 증명 마지막 문장 'the content of p(x)q(x) must be cd' 가 증명 없이 쓰는 유일성이다. (4)와 (5)의 증명(길이에 대한 강한 귀납)은 이 사이트가 썼다. 예시 '6X² + 10X + 15 와 12X² − 18' 은 출처 Example 18.23 이 ℤ[x] 에서 원시인 다항식과 content 가 2 인 다항식을 하나씩 드는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Judson 18.26 의 'by Gauss’s Lemma' 와 18.29 의 m = s 를 원문으로 확인하고, 정역 위의 가우스 보조정리의 가정을 따졌다."
added: 2026-12-03
---

:::statement
$D$가 [[integral-domain|정역]]이라 하자. 다항식환 $D[X]$, 계수 $\operatorname{coef}_n$, 상수 다항식 $\kappa(c)$와 읽는 약속, 나누어떨어짐 $a \mid b$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$, 최고차계수, 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. 가역원과 $D^{\times}$는 [[field|가역원과 체]]의 것이고, 연관원과 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이며, 유일 인수분해 정역과 원소의 길이는 [[unique-factorization-domain|유일 인수분해 정역]]의 것이다.

**모든 계수를 나눈다.** $c \in D$와 $f \in D[X]$에 대하여, $c$가 $f$의 **모든 계수를 나눈다**는 것은 $0$ 이상인 모든 정수 $n$에서 $D$에서 $c \mid \operatorname{coef}_n(f)$라는 것이다.

**원시 다항식.** $f \in D[X]$가 **원시 다항식**(primitive polynomial)인 것은 정확히 $f$가 영다항식이 아니고, $D$의 어떤 소원도 $f$의 모든 계수를 나누지 않을 때이다. 이 이름은 법 $n$의 원시근, 원시 $n$제곱근, 원시함수의 "원시"와 관계가 없다.

다음이 성립한다. 아래에서 $f, g \in D[X]$이다.

1. (상수로 나누기) $c \in D$, $c \ne 0$이라 하자. $D[X]$에서 $\kappa(c) \mid f$인 것은 정확히 $c$가 $f$의 모든 계수를 나눌 때이다. 이때 $f = \kappa(c) h$인 $h \in D[X]$는 정확히 하나 있고, $0$ 이상인 모든 정수 $n$에서 $\operatorname{coef}_n(f) = c\operatorname{coef}_n(h)$이다.
2. (모닉과 연관원)
   - (i) 모닉 다항식은 원시 다항식이다.
   - (ii) $f$가 원시 다항식이고 $g$가 환 $D[X]$에서 $f$와 연관원이면 $g$는 원시 다항식이다.
   - (iii) $u \in D^{\times}$이면 $\kappa(u)$는 원시 다항식이고, $f$가 원시 다항식이면 $\kappa(u) f$는 원시 다항식이다.
3. (유일 인수분해 정역에서 계수를 나누는 원소) $D$가 유일 인수분해 정역이고 $f$가 원시 다항식이라 하자.
   - (i) $c \in D$, $c \ne 0$이고 $c$가 $f$의 모든 계수를 나누면 $c \in D^{\times}$이다.
   - (ii) $\deg f = 0$이면 $f = \kappa(u)$인 $u \in D^{\times}$가 있고, 따라서 $f$는 $D[X]$의 가역원이다.
4. (원시 다항식으로 쓰기) $D$가 유일 인수분해 정역이고 $f \ne 0$이면, $c \ne 0$인 $c \in D$와 원시 다항식 $f_1 \in D[X]$가 있어 $f = \kappa(c) f_1$이다. 이때 $\deg f_1 = \deg f$이다.
5. (하나뿐) $D$가 유일 인수분해 정역이고, $c, d \in D$가 $0$이 아니며 $f_1, g_1 \in D[X]$가 원시 다항식이고 $\kappa(c) f_1 = \kappa(d) g_1$이라 하자. 그러면 $d = uc$이고 $f_1 = \kappa(u) g_1$인 $u \in D^{\times}$가 있다. 특히 $c$와 $d$는 연관원이고 $f_1$과 $g_1$은 연관원이다.
6. (정수) $D = \mathbb{Z}$([[ring-examples|환의 예]]의 (1))이면, $f \in \mathbb{Z}[X]$가 원시 다항식인 것은 정확히 $f$가 영다항식이 아니고 $f$의 모든 계수를 나누는 [[prime-number|소수]]가 없을 때이다.
:::

:::english
Let $D$ be an integral domain. The polynomial ring $D[X]$, the coefficients $\operatorname{coef}_n$, constant polynomials $\kappa(c)$ with the reading convention, and divisibility $a \mid b$ are as in polynomial rings; the degree $\deg$, leading coefficients and monic polynomials are as in the degree of a polynomial. Units and $D^{\times}$ are as in units and fields, associates and prime elements are as in divisibility in integral domains, and unique factorization domains and the length of an element are as in unique factorization domains.

**Dividing all coefficients.** For $c \in D$ and $f \in D[X]$, we say that $c$ **divides all coefficients** of $f$ if $c \mid \operatorname{coef}_n(f)$ in $D$ for every integer $n \ge 0$.

**Primitive polynomial.** A polynomial $f \in D[X]$ is a **primitive polynomial** if and only if $f$ is not the zero polynomial and no prime element of $D$ divides all coefficients of $f$. This name has nothing to do with the word "primitive" in primitive roots modulo $n$, primitive $n$th roots or primitive functions.

The following hold, where $f, g \in D[X]$.

1. (Dividing by a constant) Let $c \in D$ with $c \ne 0$. In $D[X]$ we have $\kappa(c) \mid f$ if and only if $c$ divides all coefficients of $f$. In that case there is exactly one $h \in D[X]$ with $f = \kappa(c) h$, and $\operatorname{coef}_n(f) = c\operatorname{coef}_n(h)$ for every integer $n \ge 0$.
2. (Monic polynomials and associates)
   - (i) Every monic polynomial is primitive.
   - (ii) If $f$ is primitive and $g$ is an associate of $f$ in the ring $D[X]$, then $g$ is primitive.
   - (iii) If $u \in D^{\times}$, then $\kappa(u)$ is primitive, and if $f$ is primitive then $\kappa(u) f$ is primitive.
3. (Elements dividing the coefficients in a unique factorization domain) Let $D$ be a unique factorization domain and let $f$ be primitive.
   - (i) If $c \in D$, $c \ne 0$, and $c$ divides all coefficients of $f$, then $c \in D^{\times}$.
   - (ii) If $\deg f = 0$, then $f = \kappa(u)$ for some $u \in D^{\times}$; hence $f$ is a unit of $D[X]$.
4. (Writing via a primitive polynomial) If $D$ is a unique factorization domain and $f \ne 0$, then there are $c \in D$ with $c \ne 0$ and a primitive polynomial $f_1 \in D[X]$ such that $f = \kappa(c) f_1$. In this case $\deg f_1 = \deg f$.
5. (Uniqueness) Let $D$ be a unique factorization domain, let $c, d \in D$ be nonzero, let $f_1, g_1 \in D[X]$ be primitive, and suppose $\kappa(c) f_1 = \kappa(d) g_1$. Then there is $u \in D^{\times}$ with $d = uc$ and $f_1 = \kappa(u) g_1$. In particular $c$ and $d$ are associates, and $f_1$ and $g_1$ are associates.
6. (Integers) If $D = \mathbb{Z}$, then $f \in \mathbb{Z}[X]$ is primitive if and only if $f$ is not the zero polynomial and no prime number divides all coefficients of $f$.
:::

## 직관

정수 계수 다항식 $12X^2 - 18$은 모든 계수가 $6$의 배수라서 $6(2X^2 - 3)$으로 묶을 수 있습니다. 묶고 남은 $2X^2 - 3$은 더 이상 공통으로 묶어 낼 소수가 없습니다. 원시 다항식은 이렇게 "계수에서 더 묶어 낼 것이 없는" 다항식입니다. 분수를 기약분수로 줄여 놓은 것과 비슷한데, 분수에서 분자와 분모의 공약수를 없애듯 여기서는 계수 전체의 공통 인수를 없앱니다.

정의는 "모든 계수의 최대공약원이 $1$"이 아니라 "모든 계수를 나누는 소원이 없다"로 했습니다. 일반 정역에는 여러 원소의 최대공약원이 늘 있지는 않기 때문입니다. 유일 인수분해 정역에서는 두 말이 같은 뜻이 됩니다. (3)의 (i)이 모든 계수를 나누는 $0$이 아닌 원소는 가역원뿐이라는 것을 보이기 때문입니다.

(4)와 (5)는 영이 아닌 다항식을 "상수 × 원시 다항식"으로 쓰는 방법이 있고, 그 방법이 가역원 배를 빼면 하나뿐이라는 것입니다. 상수 쪽은 최고차계수의 기약원 분해의 길이가 줄어드는 것을 따라 소원을 하나씩 묶어 내어 얻습니다. 묶어 낼 때마다 길이가 $1$씩 줄어드니 이 과정은 끝납니다.

## 증명

:::idea
(1)은 계수끼리의 등식이다. (3)은 가역원이 아닌 원소는 소원 인수를 가진다는 것에서 나온다. (4)와 (5)는 최고차계수나 상수 $c$의 길이에 대한 강한 귀납법이고, 한 번에 소원 하나를 묶어 내거나 지운다.
:::

:::hint
(4)에서 $f$가 원시가 아니면 어떤 소원 $p$가 모든 계수를 나눕니다. (1)로 $f = \kappa(p) g$로 쓰면 $g$의 최고차계수의 길이는 $f$의 최고차계수의 길이보다 얼마나 작을까요?
:::

:::hint
(5)에서 $c$가 가역원이 아니면 소원 $p \mid c$를 잡으세요. $g_1$이 원시이므로 $p$가 나누지 않는 $g_1$의 계수가 있습니다. 그 계수를 써서 $p \mid d$를 보이세요.
:::

:::proof
증명 전체에서, $D$가 정역이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $D[X]$는 정역이고, [[integral-domain|정역]]의 (1)의 소거법칙을 $D$와 $D[X]$에서 쓴다. [[polynomial-ring|다항식환]]의 (3)의 (i)에 의해 $\kappa$는 환 준동형이므로 $\kappa(a)\kappa(b) = \kappa(ab)$이고 $\kappa(1) = 1$이다. 또 소원 $p$는 가역원이 아니므로, $p \mid a$이고 $a \in D^{\times}$이면 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)에 의해 $a \mid 1$이고, 다항식환의 (6)의 (ii)에 의해 $p \mid 1$이 되어 다시 (3)에 의해 $p \in D^{\times}$이므로 어긋난다. 곧 (가) **소원은 가역원을 나누지 않는다.**

**1.** $f = \kappa(c) h$이면 다항식환의 (3)의 (iii)에 의해 모든 $n$에서 $\operatorname{coef}_n(f) = c\operatorname{coef}_n(h)$이므로 $c$는 $f$의 모든 계수를 나눈다.

거꾸로 $c$가 $f$의 모든 계수를 나눈다고 하자. 각 $n \ge 0$에서 $\operatorname{coef}_n(f) = cb$인 $b \in D$가 있고, $c \ne 0$이므로 소거법칙에 의해 그런 $b$는 하나뿐이다. 이 $b$를 $h_n$이라 하자. $f$는 다항식이므로 $n > N$에서 $\operatorname{coef}_n(f) = 0$인 $N$이 있고, $n > N$이면 $c \cdot 0 = 0$([[ring-basic-properties|환의 기본 성질]]의 (1))과 $b$의 하나뿐임에 의해 $h_n = 0$이다. 따라서 $n$에 $h_n$을 대응시키는 함수 $h$는 $D[X]$의 원소이고 $\operatorname{coef}_n(h) = h_n$이다. 다항식환의 (3)의 (iii)에 의해 모든 $n$에서 $\operatorname{coef}_n(\kappa(c) h) = c h_n = \operatorname{coef}_n(f)$이므로 $f = \kappa(c) h$이고, $D[X]$에서 $\kappa(c) \mid f$이다.

$f = \kappa(c) h = \kappa(c) h'$이면, $\kappa(c) \ne 0$이므로($\kappa$는 단사이고 $\kappa(0) = 0$) $D[X]$의 소거법칙에 의해 $h = h'$이다. 계수의 등식은 첫 문단에서 보였다.

**2.** (i) $f$가 모닉이면 최고차계수가 $1$이므로 $f \ne 0$이다. 소원 $p$가 $f$의 모든 계수를 나눈다면 $p \mid 1$인데 $1 \in D^{\times}$이므로 (가)에 어긋난다.

(ii) $g$가 $f$와 연관원이면 $g = vf$인 $v \in D[X]^{\times}$가 있고, 다항식의 차수의 (7)에 의해 $v = \kappa(u)$인 $u \in D^{\times}$가 있다. $f \ne 0$이므로 정역의 나누어떨어짐과 기약원의 (2)에 의해 $g \ne 0$이다. 소원 $p$가 $g$의 모든 계수를 나눈다고 하자. 다항식환의 (3)의 (iii)에 의해 $\operatorname{coef}_n(g) = u\operatorname{coef}_n(f)$이므로, 다항식환의 (6)의 (iii)에 의해 $p \mid u^{-1}\bigl(u\operatorname{coef}_n(f)\bigr) = \operatorname{coef}_n(f)$이다. 이것이 모든 $n$에서 성립하므로 $f$가 원시라는 것에 어긋난다.

(iii) 다항식의 차수의 (7)에 의해 $\kappa(u)$는 $D[X]$의 가역원이다. 따라서 $\kappa(u) f$는 $f$와 연관원이고, (ii)에 의해 $f$가 원시이면 $\kappa(u) f$는 원시이다. 다항식환의 (4)의 (iii)에 의해 $1 = X^0$이고 이것은 다항식의 차수의 (2)에 의해 모닉이므로 (i)에 의해 원시이고, 앞 문장을 $f = 1$에 쓰면 $\kappa(u) = \kappa(u) \cdot 1$은 원시이다.

**3.** (i) $c \notin D^{\times}$라 하자. [[unique-factorization-domain|유일 인수분해 정역]]의 (3)에 의해 $p \mid c$인 기약원 $p$가 있고, [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 $p$는 소원이다. 모든 $n$에서 $c \mid \operatorname{coef}_n(f)$이므로 다항식환의 (6)의 (ii)에 의해 $p \mid \operatorname{coef}_n(f)$이고, 이것은 $f$가 원시라는 것에 어긋난다. 따라서 $c \in D^{\times}$이다.

(ii) 다항식의 차수의 (2)에 의해 $f = \kappa(c)$이고 $c \ne 0$인 $c \in D$가 있다. $\operatorname{coef}_0(f) = c$이고 $n \ge 1$에서 $\operatorname{coef}_n(f) = 0$이므로 다항식환의 (6)의 (i)에 의해 $c$는 $f$의 모든 계수를 나눈다. (i)에 의해 $c \in D^{\times}$이고, 다항식의 차수의 (7)에 의해 $\kappa(c)$는 $D[X]$의 가역원이다.

**4.** $D$의 $0$이 아닌 원소의 길이는 유일 인수분해 정역의 (2)의 것이다. $0$ 이상인 정수 $m$마다 명제 $S_m$을 "최고차계수의 길이가 $m$인 $D[X]$의 영이 아닌 모든 다항식 $f$는 $c \ne 0$인 $c \in D$와 원시 다항식 $f_1$으로 $f = \kappa(c) f_1$로 쓸 수 있다"로 둔다. [[strong-induction|강한 귀납법]]을 $m = 0$, $r = 0$으로 쓴다. 두 단계에 공통인 논법을 먼저 적는다. $f$가 원시이면 $c = 1$, $f_1 = f$로 두면 $f = \kappa(1) f$이다.

기초 단계: $f$의 최고차계수 $a$의 길이가 $0$이면, 유일 인수분해 정역의 (2)의 (i)에 의해 $a \in D^{\times}$이다. 소원 $p$가 $f$의 모든 계수를 나눈다면 $p \mid a$이므로 (가)에 어긋난다. $f \ne 0$이므로 $f$는 원시이고, 위의 공통 논법으로 $S_0$이 성립한다.

귀납 단계: $k \ge 0$이고 $S_0, \dots, S_k$가 참이라 하자. $f$의 최고차계수 $a$의 길이가 $k + 1$이라 하자. $f$가 원시이면 위와 같다. 원시가 아니면, $f \ne 0$이므로 $f$의 모든 계수를 나누는 소원 $p$가 있다. (1)에 의해 $f = \kappa(p) g$이고 모든 $n$에서 $\operatorname{coef}_n(f) = p\operatorname{coef}_n(g)$인 $g \in D[X]$가 있다. $f \ne 0$이므로 $g \ne 0$이다. 다항식의 차수의 (6)과 (2)에 의해 $\deg f = \deg \kappa(p) + \deg g = \deg g$이고, $g$의 최고차계수를 $a'$이라 하면 $a = pa'$이며 $a' \ne 0$이다. 정역의 나누어떨어짐과 기약원의 (6)에 의해 소원 $p$는 기약원이므로, 유일 인수분해 정역의 (2)의 (iv)에 의해 $a$의 길이는 $a'$의 길이보다 $1$ 크다. 따라서 $a'$의 길이는 $k$이고, $S_k$에 의해 $g = \kappa(c') f_1$이고 $c' \ne 0$인 $c' \in D$와 원시 다항식 $f_1$이 있다. 그러면 $f = \kappa(p)\kappa(c') f_1 = \kappa(pc') f_1$이고, $D$가 정역이므로 $pc' \ne 0$이다. $c = pc'$으로 두면 $S_{k+1}$이 성립한다.

$D$의 $0$이 아닌 모든 원소는 길이를 가지므로 영이 아닌 모든 $f$에서 결론이 성립한다. 끝으로 $f = \kappa(c) f_1$이고 $\kappa(c) \ne 0$은 다항식의 차수의 (2)에 의해 차수가 $0$이므로, 다항식의 차수의 (6)에 의해 $\deg f = 0 + \deg f_1 = \deg f_1$이다.

**5.** $0$ 이상인 정수 $m$마다 명제 $T_m$을 "길이가 $m$인 모든 $c \in D$와, $0$이 아닌 모든 $d \in D$, $\kappa(c) f_1 = \kappa(d) g_1$인 모든 원시 다항식 $f_1, g_1$에 대하여, $d = uc$이고 $f_1 = \kappa(u) g_1$인 $u \in D^{\times}$가 있다"로 둔다. 강한 귀납법을 $m = 0$, $r = 0$으로 쓴다.

기초 단계: $c$의 길이가 $0$이면 유일 인수분해 정역의 (2)의 (i)에 의해 $c \in D^{\times}$이다. $w = c^{-1}d$로 두면 $w \ne 0$이고, $\kappa(c^{-1})$을 양변에 곱하면 $f_1 = \kappa(c^{-1}d) g_1 = \kappa(w) g_1$이다. (1)에 의해 $w$는 $f_1$의 모든 계수를 나누므로, (3)의 (i)에 의해 $w \in D^{\times}$이다. $u = w$로 두면 $uc = d$이고 $f_1 = \kappa(u) g_1$이다.

귀납 단계: $k \ge 0$이고 $T_0, \dots, T_k$가 참이라 하자. $c$의 길이가 $k + 1$이면 $c \notin D^{\times}$이므로(유일 인수분해 정역의 (2)의 (i)), 유일 인수분해 정역의 (3)과 기약원이 모두 소원이면 분해는 유일하다의 (2)에 의해 $p \mid c$인 소원 $p$가 있다. $c = pc'$이라 하면 $c' \ne 0$이고, 정역의 나누어떨어짐과 기약원의 (6)에 의해 $p$는 기약원이므로 유일 인수분해 정역의 (2)의 (iv)에 의해 $c'$의 길이는 $k$이다. 다항식환의 (3)의 (iii)에 의해 모든 $n$에서
$$c\operatorname{coef}_n(f_1) = d\operatorname{coef}_n(g_1)$$
이고, $p \mid c$이므로 다항식환의 (6)의 (iii)에 의해 $p \mid d\operatorname{coef}_n(g_1)$이다. $g_1$은 원시이므로 $p \nmid \operatorname{coef}_l(g_1)$인 $0$ 이상의 정수 $l$이 있고, $n = l$에서의 위 관계와 $p$가 소원이라는 것에 의해 $p \mid d$이다. $d = pd'$이라 하면 $d' \ne 0$이고, $\kappa(p)\bigl(\kappa(c') f_1\bigr) = \kappa(p)\bigl(\kappa(d') g_1\bigr)$에서 $\kappa(p) \ne 0$을 지우면 $\kappa(c') f_1 = \kappa(d') g_1$이다. $T_k$에 의해 $d' = uc'$이고 $f_1 = \kappa(u) g_1$인 $u \in D^{\times}$가 있다. 그러면 $d = pd' = u(pc') = uc$이다.

$D$의 $0$이 아닌 모든 원소는 길이를 가지므로 결론이 성립한다. $u \in D^{\times}$이고 $\kappa(u) \in D[X]^{\times}$이므로(다항식의 차수의 (7)) $c$와 $d$는 연관원이고 $f_1$과 $g_1$은 연관원이다.

**6.** 정역의 나누어떨어짐과 기약원의 (9)에 의해, 환 $\mathbb{Z}$의 나누어떨어짐은 [[divisibility|나누어떨어짐]]의 것과 같고, 정수 $q$가 $\mathbb{Z}$의 소원인 것은 정확히 $q$와 $-q$ 가운데 하나가 소수일 때이다. 소수 $p$는 $\mathbb{Z}$의 소원이므로, $f$가 원시이면 $f$의 모든 계수를 나누는 소수는 없다. 거꾸로 $f \ne 0$이고 $f$의 모든 계수를 나누는 소원 $q$가 있다고 하자. $q$와 $-q$ 가운데 소수인 것을 $p$라 하면 정역의 나누어떨어짐과 기약원의 (9)의 (ii)에 의해 $p$와 $q$는 연관원이므로, 정역의 나누어떨어짐과 기약원의 (4)에 의해 $p$도 $f$의 모든 계수를 나눈다. 따라서 모든 계수를 나누는 소수가 없으면 $f$는 원시이다.
:::

## 예시와 반례

:::example[6X² + 10X + 15 와 12X² − 18]
$D = \mathbb{Z}$에서 $f = 6X^2 + 10X + 15$는 원시입니다. 소수 $p$가 $6$, $10$, $15$를 모두 나눈다면 [[divisibility|나누어떨어짐]]에 의해 $p \mid 15 - 10 = 5$이고, $5$의 양의 약수는 $1$과 $5$뿐이므로 $p = 5$인데 $5 \nmid 6$입니다. (6)에 의해 $f$는 원시입니다. 계수를 둘씩 보면 $6$과 $10$, $6$과 $15$, $10$과 $15$는 모두 $1$보다 큰 공약수를 가지지만 셋을 모두 나누는 소수는 없습니다.

$g = 12X^2 - 18$은 원시가 아닙니다. 소수 $2$가 $12$, $0$, $-18$을 모두 나누기 때문입니다. (4)의 증명을 따르면 $g = 2(6X^2 - 9)$이고, $3$이 $6$, $0$, $-9$를 모두 나누므로 $6X^2 - 9 = 3(2X^2 - 3)$이어서 $g = 6(2X^2 - 3)$입니다. 소수 $p$가 $2$와 $-3$을 나누면 $p \mid 2 \cdot 2 + (-3) = 1$이 되어 어긋나므로 $2X^2 - 3$은 원시입니다. $g = (-6)(-2X^2 + 3)$으로도 쓸 수 있고, (5)는 이렇게 $c$를 가역원 $-1$배 하는 것 말고는 다른 방법이 없다고 말합니다.
:::

:::example[체 위의 원시 다항식]
$D = \mathbb{Q}$([[rational-numbers-field|유리수체]]의 (1)의 체)이면 정역의 나누어떨어짐과 기약원의 (8)에 의해 $\mathbb{Q}$에는 소원이 없으므로, "모든 계수를 나누는 소원이 없다"는 조건은 $\mathbb{Q}[X]$의 모든 다항식이 만족합니다. 그래서 $\mathbb{Q}[X]$의 원시 다항식은 정확히 영이 아닌 다항식입니다. 정의에서 "영다항식이 아니고"를 빼면 체 위에서는 영다항식도 원시가 되어, 원시 다항식이 늘 차수를 갖는다는 것이 체에서만 깨집니다. $\mathbb{Z}[X]$에서는 모든 소수가 영다항식의 모든 계수를 나누므로 이 조건이 없어도 영다항식은 원시가 아닙니다.

같은 다항식이라도 어느 환 위의 다항식으로 보느냐에 따라 원시 여부가 다를 수 있습니다. $3X + 6 \in \mathbb{Z}[X]$는 소수 $3$이 모든 계수를 나누므로 원시가 아니지만, 유리수체의 (4)에 의해 $\mathbb{Q}[X]$의 원소로 보면 영이 아니므로 원시입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}[X]$의 상수 다항식 $\kappa(c)$가 원시 다항식인 것은 언제인가?]
정확히 $c = 1$이거나 $c = -1$일 때입니다. [[field|가역원과 체]]의 (2)의 (i)에 의해 $\mathbb{Z}^{\times} = \{1, -1\}$이므로 (2)의 (iii)에 의해 $\kappa(1)$, $\kappa(-1)$은 원시입니다. 거꾸로 $\kappa(c)$가 원시이면 $\kappa(c) \ne 0$이고 차수가 $0$이므로, $\mathbb{Z}$가 유일 인수분해 정역이라는 것([[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (4))과 (3)의 (ii)에 의해 $c \in \mathbb{Z}^{\times}$입니다.
:::

:::check[$f \in \mathbb{Z}[X]$가 원시 다항식이고 $3f = \kappa(c) f_1$이며 $f_1$이 원시이면 $c$는 무엇인가?]
$c = 3$이거나 $c = -3$입니다. $\kappa(3) f = \kappa(c) f_1$에 (5)를 쓰면 $c = 3u$이고 $f = \kappa(u) f_1$인 $u \in \mathbb{Z}^{\times} = \{1, -1\}$이 있습니다. $u = -1$이면 $f_1 = -f$입니다.
:::
