---
title: 단순근 올리기
title_en: Lifting Simple Roots
aliases: [단순근의 올림, 헨젤 보조정리의 단순근 꼴, 단순근, lifting a simple root modulo p, simple root]
kind: corollary
field: number-theory
msc: ["11S05", "12J25"]
level: undergrad
summary: 계수가 p진 정수인 다항식의 근을 법 p 의 계산으로 찾는다. 법 p 로 줄인 다항식의 단순근 하나마다 그것으로 줄어드는 p진 정수 근이 정확히 하나 있다. 법 p 에서 단순근이 차수만큼 있으면 p진수체 안의 근은 그것들이 전부이다. 모닉 다항식의 p진수체 안의 근은 모두 p진 정수이다. 법 pⁿ 에서 근이 없으면 p진 정수 근도 없다.
requires: [prime-number, p-adic-integers, integers-modulo-n, p-adic-numbers, evaluation-homomorphism, formal-derivative, multiple-roots-and-derivative, degree-of-a-polynomial, hensel-lemma, taylor-lemma-for-p-adic-polynomials, factor-theorem-for-polynomials, non-archimedean-absolute-value]
proof: full
sources:
  - ref: aitken-lemmermeyer-hasse
    loc: "부록 A, Proposition 5와 그 뒤의 Remark (p.16); 부록 B, Lemma 14 (p.17), Theorem 5의 증명 (p.18)"
    checked: original
    note: "Proposition 5 가 (2)의 (i)이고 증명은 적혀 있지 않다. 뒤의 Remark 는 법 p 에서 도함수의 값이 0 이 되는 경우를 다루는 더 정밀한 꼴이 있다고만 한다. Lemma 14 는 aT⁴ + bT² + c 의 법 p 의 근이 단순근임을 확인하고 Proposition 5 를 쓴다. Theorem 5 의 증명은 dT² − (av⁴ + bv² + c) 의 법 p 의 근에 같은 방법을 쓴다."
  - ref: semmes-p-adic-numbers
    loc: "p.9, 식 (53)–(58)"
    checked: original
    note: "f(z) 가 p 의 배수이고 f′(z) 의 절댓값이 1 일 때 근을 얻는 부분이 (2)의 (i)의 존재이다. 출처는 도함수의 크기가 1 인 이 경우를 먼저 증명하고 일반적인 가정으로 넓힌다. 이 항목은 거꾸로 일반형에서 끌어낸다."
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises 의 둘째 묶음, 연습문제 5 (p.209)와 14 (p.210)"
    checked: original
    note: "연습문제 5 는 삼차식 x³ − 3x² + 2x + 5 의 근이 모두 5진수체에 있음을 보이라는 것이고 헨젤 보조정리를 쓸 수 있다고 적는다. 연습문제 14 는 X³ − 3X² + 2X + 3 의 3진수체 안의 근을 구하라는 것이다. 두 다항식은 차례로 법 5 와 법 3 에서 서로 다른 단순근을 셋 가지므로 (3)의 경우이다. 예시 '법 7 에서 단순근이 셋인 삼차식'과 '근을 법 49 로 다듬기'가 같은 종류의 계산이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진 정수환 $\widehat{\mathbb{Z}}_p$, 합동, 법 $p$로 줄이는 환 준동형 $\operatorname{red}_1 : \widehat{\mathbb{Z}}_p \to \mathbb{Z}_p$는 [[p-adic-integers|p진 정수환]]의 것이고, $\mathbb{Z}_p$는 [[integers-modulo-n|법 p의 정수]]의 환이다. $|\cdot|_p$는 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$의 $p$진 절댓값이다. 대입한 값과 근은 [[evaluation-homomorphism|대입 준동형]]의 것이고 $f'$는 [[formal-derivative|형식적 도함수]]이다.

**단순근.** $R$이 단위원을 갖는 가환환이고 $u \in R[X]$라 하자. $u$의 근 $c \in R$ 가운데 [[multiple-roots-and-derivative|중근]]이 아닌 것을 $u$의 **단순근**(simple root)이라 한다. 그 항목의 (2)에 의해, $c$가 $u$의 단순근인 것은 정확히 $u(c) = 0$이고 $u'(c) \ne 0$일 때이다.

**법 $p$로 줄인 다항식.** $f \in \widehat{\mathbb{Z}}_p[X]$에 대하여 $f$의 계수를 $\operatorname{red}_1$로 옮긴 $\mathbb{Z}_p[X]$의 다항식을 $\bar f$로 쓴다. $f$의 계수가 모두 정수이면 이것은 [[evaluation-homomorphism|대입 준동형]]의 (10)의 법 $p$로 줄인 다항식이다.

$f \in \widehat{\mathbb{Z}}_p[X]$라 하고 $f$를 $\mathbb{Q}_p[X]$의 원소로도 보자. 다음이 성립한다.

1. (근을 줄이기)
   - (i) 모든 $x \in \widehat{\mathbb{Z}}_p$에서 $\bar f(\operatorname{red}_1(x)) = \operatorname{red}_1(f(x))$이다. 따라서 $z \in \widehat{\mathbb{Z}}_p$가 $f$의 근이면 $\operatorname{red}_1(z)$는 $\bar f$의 근이고, $\bar f$가 $\mathbb{Z}_p$에 근을 갖지 않으면 $f$는 $\widehat{\mathbb{Z}}_p$에 근을 갖지 않는다.
   - (ii) $f$가 $\widehat{\mathbb{Z}}_p$에 근을 가지면, 모든 자연수 $n$에 대하여 $f(b) \equiv 0 \pmod{p^n}$인 정수 $b$가 있다.
2. (단순근 올리기) $c \in \mathbb{Z}_p$가 $\bar f$의 단순근이라 하자.
   - (i) $f(z) = 0$이고 $\operatorname{red}_1(z) = c$인 $z \in \widehat{\mathbb{Z}}_p$가 정확히 하나 있다. 이때 $|f'(z)|_p = 1$이다.
   - (ii) $b \in \widehat{\mathbb{Z}}_p$이고 $\operatorname{red}_1(b) = c$이면 $|z - b|_p = |f(b)|_p$이다. 따라서 자연수 $n$에 대하여 $b \equiv z \pmod{p^n}$인 것은 정확히 $f(b) \equiv 0 \pmod{p^n}$일 때이다.
3. (여러 단순근) $r$이 $0$ 이상인 정수이고 $c_1, \dots, c_r$이 $\bar f$의 서로 다른 단순근이라 하자. (2)의 (i)이 $c_i$에 대하여 정하는 $f$의 근을 $z_i$라 하자.
   - (i) $i \ne j$이면 $|z_i - z_j|_p = 1$이다. 특히 $z_1, \dots, z_r$은 서로 다르다.
   - (ii) $f \ne 0$이고 $\deg f = r$이면 $f$의 $\mathbb{Q}_p$ 안의 근은 정확히 $z_1, \dots, z_r$이다.
4. (모닉 다항식의 근) $f$가 [[degree-of-a-polynomial|모닉]]이고 $x \in \mathbb{Q}_p$가 $f$의 근이면 $x \in \widehat{\mathbb{Z}}_p$이다.
:::

:::english
Let $p$ be a prime number. The ring of $p$-adic integers $\widehat{\mathbb{Z}}_p$, its congruences and the ring homomorphism $\operatorname{red}_1 : \widehat{\mathbb{Z}}_p \to \mathbb{Z}_p$ reducing modulo $p$ are those of the entry on $p$-adic integers, and $\mathbb{Z}_p$ is the ring of integers modulo $p$. The $p$-adic absolute value on the field $\mathbb{Q}_p$ of $p$-adic numbers is $|\cdot|_p$. Values and roots are those defined by evaluation, and $f'$ is the formal derivative.

**Simple roots.** Let $R$ be a commutative ring with identity and let $u \in R[X]$. A root $c \in R$ of $u$ that is not a multiple root is called a **simple root** of $u$. By (2) of the entry on multiple roots, $c$ is a simple root of $u$ exactly when $u(c) = 0$ and $u'(c) \ne 0$.

**The polynomial reduced modulo $p$.** For $f \in \widehat{\mathbb{Z}}_p[X]$, let $\bar f$ be the polynomial in $\mathbb{Z}_p[X]$ obtained by applying $\operatorname{red}_1$ to the coefficients of $f$. If all coefficients of $f$ are integers, this is the polynomial reduced modulo $p$ of (10) of the entry on evaluation.

Let $f \in \widehat{\mathbb{Z}}_p[X]$, regarded also as an element of $\mathbb{Q}_p[X]$. The following hold.

1. (Reducing roots)
   - (i) $\bar f(\operatorname{red}_1(x)) = \operatorname{red}_1(f(x))$ for every $x \in \widehat{\mathbb{Z}}_p$. Hence if $z \in \widehat{\mathbb{Z}}_p$ is a root of $f$, then $\operatorname{red}_1(z)$ is a root of $\bar f$, and if $\bar f$ has no root in $\mathbb{Z}_p$, then $f$ has no root in $\widehat{\mathbb{Z}}_p$.
   - (ii) If $f$ has a root in $\widehat{\mathbb{Z}}_p$, then for every natural number $n$ there is an integer $b$ with $f(b) \equiv 0 \pmod{p^n}$.
2. (Lifting a simple root) Let $c \in \mathbb{Z}_p$ be a simple root of $\bar f$.
   - (i) There is exactly one $z \in \widehat{\mathbb{Z}}_p$ with $f(z) = 0$ and $\operatorname{red}_1(z) = c$. For this $z$ we have $|f'(z)|_p = 1$.
   - (ii) If $b \in \widehat{\mathbb{Z}}_p$ and $\operatorname{red}_1(b) = c$, then $|z - b|_p = |f(b)|_p$. Hence, for a natural number $n$, $b \equiv z \pmod{p^n}$ exactly when $f(b) \equiv 0 \pmod{p^n}$.
3. (Several simple roots) Let $r$ be a nonnegative integer and let $c_1, \dots, c_r$ be distinct simple roots of $\bar f$. Let $z_i$ be the root of $f$ determined by $c_i$ in (2)(i).
   - (i) If $i \ne j$, then $|z_i - z_j|_p = 1$. In particular $z_1, \dots, z_r$ are distinct.
   - (ii) If $f \ne 0$ and $\deg f = r$, then the roots of $f$ in $\mathbb{Q}_p$ are exactly $z_1, \dots, z_r$.
4. (Roots of monic polynomials) If $f$ is monic and $x \in \mathbb{Q}_p$ is a root of $f$, then $x \in \widehat{\mathbb{Z}}_p$.
:::

## 직관

$p$진 정수 근을 찾는 일이 법 $p$의 계산으로 끝나는 경우입니다. $\mathbb{Z}_p$의 원소는 $p$개뿐이므로 $\bar f$의 근은 하나씩 대입해서 찾을 수 있습니다. 그 가운데 도함수의 값이 $0$이 아닌 근은 모두 진짜 $p$진 근의 첫 자리이고, 나머지 자리는 저절로 정해집니다.

도함수의 값이 $0$이 아니라는 조건이 하는 일은 다음과 같습니다. 법 $p^n$에서의 근 $b$를 법 $p^{n+1}$에서의 근으로 고치려고 $b + tp^n$을 대입하면, 이차 어림에 의해 $f(b) + f'(b)tp^n$을 법 $p^{n+1}$로 $0$으로 만드는 $t$를 찾으면 됩니다. $f'(b)$가 $p$로 나누어떨어지지 않으면 그런 $t$가 법 $p$로 꼭 하나 있습니다. 나누어떨어지면 $t$가 $f(b + tp^n)$을 법 $p^{n+1}$로 바꾸지 못하므로, 모든 $t$가 되거나 어떤 $t$도 되지 않습니다.

$\bar f$의 근이 단순근이 아니면 이 항목은 답을 주지 않습니다. 그때는 [[hensel-lemma|헨젤 보조정리]]의 부등식을 $p$의 더 높은 거듭제곱에서 확인해야 합니다. 근이 없다는 것을 보일 때는 (1)을 씁니다. 어떤 $p^n$ 하나를 법으로 해서 근이 없으면 $p$진 정수 근도 없습니다.

## 증명

:::idea
$c$로 줄어드는 $a$를 아무것이나 잡으면 $|f(a)|_p < 1$이고 $|f'(a)|_p = 1$입니다. 헨젤 보조정리의 가정이 성립하고, $a$에서 거리가 $1$보다 작다는 것은 법 $p$로 같다는 말입니다.
:::

:::hint
(4)는 $|x|_p > 1$이라 하고 최고차항의 크기를 다른 항의 크기와 비교합니다.
:::

:::proof
$\operatorname{red}_1$은 $1$을 $1$로 보내는 환 준동형이므로([[p-adic-integers|p진 정수환]]의 (5)의 (ii)) $\bar f$는 [[evaluation-homomorphism|대입 준동형]]의 계수 사상으로 옮긴 다항식이다. $f$의 계수가 정수 $k$이면 $\operatorname{red}_1(k) = [k]_p$이므로 그 항목의 (10)과 일치한다.

**(1)의 증명.** (i) 첫 식은 [[evaluation-homomorphism|대입 준동형]]의 (5)이다. $f(z) = 0$이면 $\bar f(\operatorname{red}_1(z)) = \operatorname{red}_1(0) = [0]_p$이다. (ii) $z$가 근이면 $z \equiv b \pmod{p^n}$인 정수 $b$가 있고([[p-adic-integers|p진 정수환]]의 (5)의 (i)), [[taylor-lemma-for-p-adic-polynomials|다항식의 이차 어림]]의 (2)에 의해 $f(b) \equiv f(z) = 0 \pmod{p^n}$이다.

**(2)의 증명.** $a \in \widehat{\mathbb{Z}}_p$이고 $\operatorname{red}_1(a) = c$라 하자. $\operatorname{red}_1$이 전사이므로 그런 $a$가 있다. (1)의 (i)에 의해 $\operatorname{red}_1(f(a)) = \bar f(c) = [0]_p$이므로 $f(a) \in p\widehat{\mathbb{Z}}_p$이고 $|f(a)|_p < 1$이다. [[formal-derivative|형식적 도함수]]의 (7)에 의해 $\bar f$의 도함수는 $f'$를 법 $p$로 줄인 다항식이므로 $\operatorname{red}_1(f'(a)) = \bar f'(c) \ne [0]_p$이다. [[p-adic-integers|p진 정수환]]의 (5)의 (iv)와 (2)의 (i)에 의해 $|f'(a)|_p = 1$이다. 따라서 $|f(a)|_p < |f'(a)|_p^2$이고 [[hensel-lemma|헨젤 보조정리]]를 쓸 수 있다.

$x \in \widehat{\mathbb{Z}}_p$에 대하여 $|x - a|_p < 1$인 것은 $x \equiv a \pmod{p}$인 것이고, 이것은 정확히 $\operatorname{red}_1(x) = \operatorname{red}_1(a) = c$일 때이다. 그러므로 헨젤 보조정리의 (1)이 (i)의 첫 문장이고, (2)의 (ii)가 둘째 문장이다. $\operatorname{red}_1(b) = c$이면 헨젤 보조정리의 (2)의 (iii)에서 $|z - b|_p = |f(b)|_p$이다. 두 합동은 이 값이 $p^{-n}$ 이하라는 것이므로 (ii)가 나온다.

**(3)의 증명.** (i) $i \ne j$이면 $\operatorname{red}_1(z_i - z_j) = c_i - c_j \ne [0]_p$이므로 $|z_i - z_j|_p = 1$이다. (ii) $\mathbb{Q}_p$는 체이므로 정역이고, $f$는 $\mathbb{Q}_p[X]$의 원소로 보아도 차수가 $r$이다([[degree-of-a-polynomial|다항식의 차수]]의 (8)). [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 $f$의 $\mathbb{Q}_p$ 안의 근은 $r$개 이하인데 $z_1, \dots, z_r$이 서로 다른 근이므로 이것이 전부이다.

**(4)의 증명.** $n = \deg f$라 하자. $n = 0$이면 $f = 1$이고 근이 없다. $n \ge 1$이라 하고 $f = X^n + \sum_{k=0}^{n-1} c_k X^k$, $c_k \in \widehat{\mathbb{Z}}_p$라 쓰자. $x$가 근이고 $|x|_p > 1$이라 가정하자. $0 \le k \le n - 1$이면 $|c_k x^k|_p \le |x|_p^k < |x|_p^n$이므로 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (3)의 (i)에 의해
$$
\Bigl|\sum_{k=0}^{n-1} c_k x^k\Bigr|_p < |x|_p^n
$$
이다. 그런데 $x^n = -\sum_{k=0}^{n-1} c_k x^k$이므로 모순이다. 따라서 $|x|_p \le 1$이다.
:::

## 예시와 반례

:::example[법 7 에서 단순근이 셋인 삼차식]
$p = 7$, $f = X^3 - 8$이라 합시다. 법 $7$에서 세제곱이 $8 \equiv 1$인 것은 $1$, $2$, $4$입니다($1$, $8$, $64$를 $7$로 나눈 나머지가 모두 $1$입니다). $f' = 3X^2$의 값은 $3$, $12$, $48$이고 어느 것도 $7$의 배수가 아닙니다. (3)에 의해 $f$는 $\mathbb{Q}_7$에 꼭 세 근을 갖습니다. $[2]_7$로 줄어드는 근은 정수 $2$이고, 나머지 두 근은 $[1]_7$과 $[4]_7$로 줄어듭니다. 실수의 세제곱근은 하나이지만 $\mathbb{Q}_7$에서 $8$의 세제곱근은 셋입니다.
:::

:::example[근을 법 49 로 다듬기]
위의 $f = X^3 - 8$에서 $[1]_7$로 줄어드는 근 $z$를 법 $49$로 구해 봅시다. $b = 1 + 7t$라 하면
$$
\begin{aligned}
f(b) &\equiv f(1) + f'(1) \cdot 7t \\
&= -7 + 21t \pmod{49}
\end{aligned}
$$
이므로 $3t \equiv 1 \pmod{7}$, 곧 $t \equiv 5 \pmod{7}$입니다. $b = 36$이면 $36^3 - 8 = 46648 = 49 \cdot 952$이고, (2)의 (ii)에 의해 $z \equiv 36 \pmod{49}$입니다.
:::

:::counterexample[중근 [0] 이 올라가지 않는 X² − 2]
$p = 2$, $f = X^2 - 2$이면 $\bar f = X^2$이고 $[0]_2$는 $\bar f$의 중근입니다. $z \in \mathbb{Q}_2$가 $z^2 = 2$를 만족하면 $|z|_2^2 = \dfrac{1}{2}$이어야 하는데, $0$이 아닌 $2$진수의 절댓값은 정수 $k$에 대하여 $2^{-k}$이므로 제곱은 $2^{-2k}$ 꼴입니다. 그런 $z$는 없습니다.
:::

:::counterexample[중근 [1] 이 두 근으로 올라가는 X² − 17]
$p = 2$, $f = X^2 - 17$이면 $\bar f = X^2 + [1]_2 = (X - [1]_2)^2$이고 $[1]_2$은 중근입니다. $|f(1)|_2 = \dfrac{1}{16} < \dfrac{1}{4} = |f'(1)|_2^2$이므로 [[hensel-lemma|헨젤 보조정리]]에 의해 $f$의 근 $z \in \widehat{\mathbb{Z}}_2$가 있습니다. $-z$도 근이고 $z \ne -z$이며, 둘 다 $[1]_2$로 줄어듭니다. 단순근이 아니면 근이 있더라도 하나라는 보장이 없습니다.
:::

:::counterexample[모닉이 아닌 pX − 1]
$f = pX - 1$은 $\widehat{\mathbb{Z}}_p[X]$의 원소이고 $\mathbb{Q}_p$ 안의 근은 $\dfrac{1}{p}$입니다. 이 근은 $p$진 정수가 아닙니다. $\bar f$는 상수 다항식 $-[1]_p$이므로 $\mathbb{Z}_p$에 근이 없고, (1)의 (i)이 말하는 대로 $\widehat{\mathbb{Z}}_p$에는 근이 없습니다.
:::

## 확인 질문

:::check[X² − 3 은 7진 정수 근을 갖는가?]
갖지 않습니다. $0, 1, \dots, 6$의 제곱을 $7$로 나눈 나머지는 $0, 1, 4, 2, 2, 4, 1$이고 $3$이 없습니다. (1)의 (i)에 의해 $\widehat{\mathbb{Z}}_7$에 근이 없습니다. $X^2 - 3$은 모닉이므로 (4)에 의해 $\mathbb{Q}_7$에도 근이 없습니다.
:::

:::check[단순근 c 로 줄어드는 정수 b 에서 f(b) 가 0 이면 근 z 는 무엇인가?]
$z = b$입니다. (2)의 (ii)에서 $|z - b|_p = |f(b)|_p = 0$이기 때문입니다. $f(b) \ne 0$이면 $f(b)$에서 $p$의 지수가 $z$와 $b$가 몇 자리까지 같은지를 정확히 말해 줍니다.
:::
