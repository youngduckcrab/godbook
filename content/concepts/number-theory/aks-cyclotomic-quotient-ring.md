---
title: 법 n의 정수에 1의 r제곱근을 붙인 환
title_en: The Integers Modulo n with an rth Root of Unity Adjoined
aliases: [원분 몫환, 법 n의 원분환, cyclotomic quotient ring, cyclotomic ring modulo n]
kind: theorem
field: number-theory
msc: ["11T22", "13B25", "11Y11"]
level: undergrad
summary: "소수 r과 2 이상인 정수 n에 대하여 법 n의 다항식환을 1 + X + ⋯ + X^(r−1)로 나눈 몫환을 만들고, X가 정하는 원소를 ζ라 한다. ζ를 ζ의 k제곱으로 보내는 자기동형이 있고, n이 r과 다른 소수 p이면 k = p인 자기동형은 p제곱과 같다. 이 환에서 체로 가는 사상을 써서 원소가 0인지를 판정한다."
requires: [divisibility, prime-number, congruence-modulo-n, residues-modulo-n, euclids-lemma, inverse-modulo-n, integers-modulo-n, group-of-units-modulo-n, finite-set, number-of-elements-is-unique, injective-surjective-bijective, image-of-finite-set, subset-of-finite-set, number-of-functions, order-of-an-element, order-divides-group-order, ring, ring-examples, field, integral-domain, ideal, quotient-ring, ring-homomorphism, homomorphism-through-a-quotient-ring, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, finite-products-in-a-commutative-ring, characteristic-of-a-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, division-algorithm-for-polynomials, factor-theorem-for-polynomials, irreducible-polynomial-and-maximal-ideal, factorization-into-irreducible-polynomials, frobenius-map, binomial-congruence-primality]
proof: full
sources:
  - ref: schoof-four-primality-testing-algorithms
    loc: "2절 A deterministic polynomial time primality test, 첫 문단과 Proof of Theorem 2.1의 앞부분, pp.5–6; Proof of the claim, p.7; Running time analysis, p.8; Remark 2, p.9"
    checked: original
    note: "출처는 1 의 원시 r제곱근 ζ_r 을 붙인 환 Z[ζ_r] 을 (n) 으로 나눈 환에서 계산하고, 소수 p 에서 A = Z[ζ_r]/(p) 라 쓴다. p.8 은 Z[ζ_r]/(n) 이 Z[X]/(Φ_r(X), n) 과, Remark 2(p.9)는 (Z/nZ)[X]/(Φ_r(X)) 와 동형이라고 적는다. 이 사이트는 법 n 의 다항식환의 몫환으로 바로 정의한다. ζ_r 을 ζ_r^k 로 보내는 자기동형을 출처는 증명 없이 쓰고 σ_k 라 쓴다((3)의 θ_k). p 에 해당하는 것이 프로베니우스 자기동형이라는 것((5))도 그렇다. (6)의 (iii)은 출처가 p.7 에서 단사임을 보이는 논법에 들어 있다. 출처는 극대 아이디얼 하나로 나눈 체를 쓰고, 그 체가 1 의 원시 r제곱근으로 생성된다고 적는다(p.6. (6)의 (i), (ii)에 해당한다). 단사의 증명은 a − 1 = f(ζ_r) 의 f 를 원분다항식이 나눈다는 것으로 끝낸다. 이 사이트는 f 의 차수를 r − 2 이하로 잡아 체 안의 근의 개수로 끝낸다. (7)의 ζ + c 가 가역원이라는 것은 출처가 0 ≤ j < r − 1 인 ζ_r + j 에 대해, 원분다항식의 기약 인수의 차수가 2 이상이라는 것으로 보인다."
  - ref: menon-understanding-the-aks-algorithm
    loc: "3.1절 Basic Idea, p.11; 3.3절 Proof of Correctness, pp.13–14, Theorem 3.3.5와 다음 두 문단, p.15"
    checked: original
    note: "출처는 X^r − 1 로 나눈 나머지로 계산한다. (X + a)^n = X^n + a 를 X^r − 1 과 n 을 법으로 견주는 것과, n 의 소인수 p 로 법을 바꾸는 것은 (4)와 같은 일을 X^r − 1 에서 하는 것이다. Theorem 3.3.5 는 r째 원분다항식의 F_p 위의 기약 인수의 차수에 관한 것으로 증명 없이 인용되며, 출처는 거기서 기약 인수 h(X) 의 차수가 1 보다 크다는 것을 얻고 체 F_p[X]/h(X) 에서 계산한다. (6)의 (i)과 (7)에 해당한다."
  - ref: judson-abstract-algebra
    loc: "21.1 Extension Fields, Example 21.2와 Figure 21.3–21.4, p.261"
    checked: original
    note: "출처는 Z_2[x]/⟨x² + x + 1⟩ 이 원소가 넷인 체라는 것을 보이고 덧셈표와 곱셈표를 적으며 (1 + α)² = α 를 계산한다. 예시 '$A_{2,3}$'과 같은 환이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n \ge 2$인 정수 $n$과 [[prime-number|소수]] $r$에 대하여
$$
P = 1 + X + \cdots + X^{r-1} \in \mathbb{Z}_n[X]
$$
이라 하자. 다항식환 $\mathbb{Z}_n[X]$와 부정원 $X$, 상수 다항식을 읽는 약속은 [[polynomial-ring|다항식환]]의 것이다. $P$는 차수가 $r - 1 \ge 1$인 모닉 다항식이다. [[quotient-ring|몫환]]
$$
A_{n,r} = \mathbb{Z}_n[X] / P\,\mathbb{Z}_n[X]
$$
을 생각하고, $X$의 잉여류를 $\zeta$로 쓴다. 정수 $c$는 상수 다항식 $[c]$의 잉여류로 읽고, $f = [a_0] + [a_1] X + \cdots + [a_N] X^N$의 잉여류를
$$
f(\zeta) = a_0 + a_1 \zeta + \cdots + a_N \zeta^N
$$
으로 쓴다. 아래에서 $c$는 정수이고 $k$, $l$은 자연수이다.

1. (원소의 꼴) $A_{n,r}$은 단위원 $1$을 갖는 가환환이다. $f(\zeta) = 0$인 것은 정확히 $\mathbb{Z}_n[X]$에서 $P \mid f$일 때이다. $A_{n,r}$의 모든 원소는 $f = 0$이거나 $\deg f \le r - 2$인 $f \in \mathbb{Z}_n[X]$로 $f(\zeta)$ 꼴로 쓰이고, 그런 $f$는 하나뿐이다. 따라서 $A_{n,r}$은 유한집합이고 $|A_{n,r}| = n^{r-1}$이며 $\operatorname{char} A_{n,r} = n$이다.
2. ($\zeta$) $1 + \zeta + \cdots + \zeta^{r-1} = 0$이고 $\zeta^r = 1$이며 $\zeta$는 가역원이다. $k \equiv l \pmod r$이면 $\zeta^k = \zeta^l$이다. $n$이 소수이면 모든 정수 $c$에서 $(\zeta + c)^n = \zeta^n + c$이다.
3. (자기동형) $r \nmid k$라 하자. $\theta_k(1) = 1$이고 $\theta_k(\zeta) = \zeta^k$인 [[ring-homomorphism|환 준동형]] $\theta_k : A_{n,r} \to A_{n,r}$이 정확히 하나 있다. 모든 $f \in \mathbb{Z}_n[X]$에서 $\theta_k(f(\zeta)) = f(\zeta^k)$이다. $r \nmid k$, $r \nmid l$이면 다음이 성립한다.
   - (i) $k \equiv l \pmod r$이면 $\theta_k = \theta_l$이고, $k \equiv 1 \pmod r$이면 $\theta_k$는 항등함수이다.
   - (ii) $\theta_k \circ \theta_l = \theta_{kl}$이다. $\theta_k$는 환 동형사상이다.
4. (법 줄이기) $m \ge 2$가 $n$의 약수이면, $1$을 $1$로, $\zeta$를 $\zeta$로 보내는 환 준동형 $A_{n,r} \to A_{m,r}$이 정확히 하나 있다. 이 사상은 모든 정수 $c$를 $c$로 보낸다.

(5)–(7)에서 $n = p$는 소수이고 $p \ne r$이다.

5. ($p$제곱) 모든 $a \in A_{p,r}$에서 $\theta_p(a) = a^p$이다. 따라서 $a$를 $a^p$으로 보내는 함수는 단사이다.
6. (체로 가는 사상)
   - (i) 유한집합인 [[field|체]] $K$와, $1$을 $1$로 보내는 전사인 환 준동형 $\pi : A_{p,r} \to K$가 있다.
   - (ii) $K$가 체이고 $\pi : A_{p,r} \to K$가 $1$을 $1$로 보내는 환 준동형이면 $z = \pi(\zeta)$에 대하여 $z^r = 1$이고 $1, z, z^2, \dots, z^{r-1}$은 서로 다르다.
   - (iii) (ii)의 $K$, $\pi$와 $a \in A_{p,r}$에 대하여, $1 \le k \le r - 1$인 모든 $k$에서 $\pi(\theta_k(a)) = 0$이면 $a = 0$이다.
7. (가역원) $p \not\equiv 1 \pmod r$이면 모든 정수 $c$에서 $X + [c] \nmid P$이고 $\zeta + c$는 $A_{p,r}$의 가역원이다.
:::

:::english
For an integer $n \ge 2$ and a prime $r$ let
$$
P = 1 + X + \cdots + X^{r-1} \in \mathbb{Z}_n[X],
$$
a monic polynomial of degree $r - 1 \ge 1$. Consider the quotient ring
$$
A_{n,r} = \mathbb{Z}_n[X] / P\,\mathbb{Z}_n[X]
$$
and write $\zeta$ for the class of $X$. An integer $c$ is read as the class of the constant polynomial $[c]$, and the class of $f = [a_0] + [a_1] X + \cdots + [a_N] X^N$ is written
$$
f(\zeta) = a_0 + a_1 \zeta + \cdots + a_N \zeta^N .
$$
Below, $c$ is an integer and $k$, $l$ are natural numbers.

1. (Form of the elements) $A_{n,r}$ is a commutative ring with identity $1$. We have $f(\zeta) = 0$ if and only if $P \mid f$ in $\mathbb{Z}_n[X]$. Every element of $A_{n,r}$ can be written as $f(\zeta)$ with $f \in \mathbb{Z}_n[X]$ such that $f = 0$ or $\deg f \le r - 2$, and such an $f$ is unique. Hence $A_{n,r}$ is a finite set, $|A_{n,r}| = n^{r-1}$, and $\operatorname{char} A_{n,r} = n$.
2. (The element $\zeta$) $1 + \zeta + \cdots + \zeta^{r-1} = 0$, $\zeta^r = 1$, and $\zeta$ is a unit. If $k \equiv l \pmod r$, then $\zeta^k = \zeta^l$. If $n$ is prime, then $(\zeta + c)^n = \zeta^n + c$ for every integer $c$.
3. (Automorphisms) Let $r \nmid k$. There is exactly one ring homomorphism $\theta_k : A_{n,r} \to A_{n,r}$ with $\theta_k(1) = 1$ and $\theta_k(\zeta) = \zeta^k$. For every $f \in \mathbb{Z}_n[X]$, $\theta_k(f(\zeta)) = f(\zeta^k)$. If $r \nmid k$ and $r \nmid l$, the following hold.
   - (i) If $k \equiv l \pmod r$, then $\theta_k = \theta_l$; if $k \equiv 1 \pmod r$, then $\theta_k$ is the identity function.
   - (ii) $\theta_k \circ \theta_l = \theta_{kl}$. Each $\theta_k$ is a ring isomorphism.
4. (Reducing the modulus) If $m \ge 2$ divides $n$, there is exactly one ring homomorphism $A_{n,r} \to A_{m,r}$ sending $1$ to $1$ and $\zeta$ to $\zeta$. It sends every integer $c$ to $c$.

In (5)–(7), $n = p$ is a prime and $p \ne r$.

5. (The $p$th power) $\theta_p(a) = a^p$ for every $a \in A_{p,r}$. Hence the function sending $a$ to $a^p$ is injective.
6. (Maps to a field)
   - (i) There are a field $K$ that is a finite set and a surjective ring homomorphism $\pi : A_{p,r} \to K$ sending $1$ to $1$.
   - (ii) If $K$ is a field and $\pi : A_{p,r} \to K$ is a ring homomorphism sending $1$ to $1$, then $z = \pi(\zeta)$ satisfies $z^r = 1$, and $1, z, z^2, \dots, z^{r-1}$ are distinct.
   - (iii) Let $K$, $\pi$ be as in (ii) and $a \in A_{p,r}$. If $\pi(\theta_k(a)) = 0$ for every $k$ with $1 \le k \le r - 1$, then $a = 0$.
7. (Units) If $p \not\equiv 1 \pmod r$, then for every integer $c$ we have $X + [c] \nmid P$, and $\zeta + c$ is a unit of $A_{p,r}$.
:::

## 직관

법 $n$의 다항식을 $n$제곱하면 항이 너무 많아집니다. $X^r$이 나올 때마다 $1$로 바꾸면 지수가 $r$보다 작은 항만 남습니다. 이 환은 거기서 한 걸음 더 나아가 $1 + X + \cdots + X^{r-1}$까지 $0$으로 만든 것입니다. $X^r - 1 = (X - 1)P$이므로, $X = 1$이라는 뻔한 경우를 떼어 낸 셈입니다. 그래서 원소는 계수 $r - 1$개로 정해집니다.

$\zeta$는 $1 + \zeta + \cdots + \zeta^{r-1} = 0$이라는 관계로만 정해진 기호이고, $\zeta^k$ ($r \nmid k$)도 같은 관계를 만족합니다. 그래서 $\zeta$와 $\zeta^k$을 구별할 까닭이 없습니다. 거듭제곱 $\zeta, \zeta^2, \dots, \zeta^{r-1}$의 자리를 바꾸어도 모든 계산이 그대로 맞습니다. 그것이 $\theta_k$입니다. $n = p$가 소수이면 그 자리바꿈 가운데 하나인 $\theta_p$가 $p$제곱과 같아집니다. 정수는 $p$제곱해도 그대로이고 합의 $p$제곱은 $p$제곱의 합이기 때문입니다.

$A_{p,r}$은 체가 아닐 수 있습니다. 그래도 체 $K$로 보내는 사상이 있고, 거기서 $\zeta$의 상은 $r$제곱하면 $1$이 되지만 $1$은 아닌 원소입니다. 사상 하나로는 정보를 잃지만, $\theta_k$로 자리를 바꾸어 가며 $r - 1$번 보면 잃는 것이 없습니다. 차수가 $r - 2$ 이하인 다항식은 서로 다른 값 $r - 1$개에서 모두 $0$이 될 수 없다는 것이 (6)의 (iii)입니다. $z$의 거듭제곱들이 서로 다르다는 데 $p \ne r$이 쓰입니다.

## 증명

:::idea
$P$가 모닉이므로 나눗셈 정리로 원소의 꼴이 정해진다. $P(\zeta^k)$는 $P(\zeta)$의 항의 차례를 바꾼 것이어서 $0$이고, 이것이 $\theta_k$를 만든다. $p$가 소수일 때의 성질은 $P(1) = r \ne 0$과 체 안의 근의 개수에서 나온다.
:::

:::hint
$r \nmid k$이면 $j = 1, \dots, r - 1$에서 $kj$를 $r$로 나눈 나머지는 $1, \dots, r - 1$을 다시 늘어놓은 것이다.
:::

:::hint
체에서 $z^r = 1$이고 $z \ne 1$이면 $z$의 위수는 $r$이다.
:::

:::hint
$X + [c]$로 $P$를 나눈 나머지는 $P$에 $[-c]$를 대입한 값이다. 이것이 $0$이면 법 $p$에서 위수가 $r$인 원소가 생긴다.
:::

:::proof
$n \ge 2$이므로 $\mathbb{Z}_n$은 단위원을 갖는 가환환이고([[ring-examples|환의 예]]의 (3)), [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 $P$는 차수가 $r - 1$인 모닉 다항식이다. $J = P\,\mathbb{Z}_n[X]$라 하자.

**(1)** $f(\zeta) = 0$인 것은 $f \in J$인 것이고, 이것은 $P \mid f$라는 말이다. $\deg P \ge 1$이므로 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (4)와 (3)에 의해 $P \nmid 1$이고, 곧 $J$는 진아이디얼이다. 몫환의 (4)에 의해 $A_{n,r}$은 단위원을 갖는 가환환이다. 잉여류를 만드는 사상과 상수 다항식을 만드는 사상, 정수 $c$를 $[c]$로 보내는 사상은 $1$을 $1$로 보내는 환 준동형이므로, 정수를 읽는 약속은 합, 곱, 거듭제곱과 맞고, 진술의 $f(\zeta)$는 실제로 $a_0 + a_1 \zeta + \cdots + a_N \zeta^N$이라는 계산의 값이다.

$f$를 $P$로 나눈 나머지 $g$는 $0$이거나 차수가 $r - 2$ 이하이고 $f(\zeta) = g(\zeta)$이다. 그런 $g$, $h$가 $g(\zeta) = h(\zeta)$이면 $P \mid g - h$이고 $g - h$도 $0$이거나 차수가 $r - 2$ 이하이므로, 나눗셈 정리의 (4)와 (3)에 의해 $g - h = 0$이다. 그런 $g$는 계수의 열 $(\operatorname{coef}_0(g), \dots, \operatorname{coef}_{r-2}(g))$로 정해지고 이 열은 마음대로 줄 수 있다(다항식환의 (5)). 따라서 $A_{n,r}$은 $\mathbb{Z}_n$의 원소의 길이 $r - 1$인 열 전체와 전단사로 대응하고, [[number-of-functions|함수의 개수]]의 (3)에 의해 $|A_{n,r}| = n^{r-1}$이다. 상수 다항식은 $0$이거나 차수가 $0$이고 $0 \le r - 2$이다. 그러므로 $[c]$를 $c$로 보내는 환 준동형 $\mathbb{Z}_n \to A_{n,r}$은 단사이고, [[characteristic-of-a-ring|환의 표수]]의 (4)와 (5)의 (ii)에 의해 $\operatorname{char} A_{n,r} = n$이다.

**(2)** $P(\zeta) = 0$이 첫 등식이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)에 의해 $\zeta^r - 1 = (\zeta - 1)P(\zeta) = 0$이다. $\zeta \cdot \zeta^{r-1} = 1$이므로 $\zeta$는 가역원이다. $k \equiv l \pmod r$이고 $k \le l$이면 $l = k + rq$인 정수 $q \ge 0$이 있어 $\zeta^l = \zeta^k (\zeta^r)^q = \zeta^k$이다. $n$이 소수이면 [[binomial-congruence-primality|일차식의 n제곱으로 소수 판정하기]]의 (1)의 등식에서 양쪽의 잉여류를 견주면 된다.

**(3)** *준동형은 $\zeta$의 상으로 정해진다.* $S$가 단위원을 갖는 가환환이고 $\theta : A_{n,r} \to S$가 $1$을 $1$로 보내는 환 준동형이면, 정수 $c$를 $c \cdot 1$로 보내므로
$$
\begin{aligned}
&\theta(a_0 + \cdots + a_N \zeta^N) \\
&\quad = a_0 \cdot 1 + \cdots + a_N \cdot \theta(\zeta)^N
\end{aligned}
$$
이다. 따라서 $1$을 $1$로 보내고 $\zeta$를 같은 원소로 보내는 두 준동형은 같다. 이것을 (3), (4), (5)에서 "유일성"이라 부른다.

*있다.* [[evaluation-homomorphism|대입 준동형]]의 (6)에 의해 $f$를 $f(\zeta^k)$로 보내는 함수 $\mathbb{Z}_n[X] \to A_{n,r}$은 $1$을 $1$로 보내는 환 준동형이다. 이것이 $P$를 $0$으로 보내는 것을 보인다. $1 \le j \le r - 1$에서 $\sigma(j)$를 $kj$를 $r$로 나눈 나머지라 하자. $r$이 소수이고 $r \nmid k$, $r \nmid j$이므로 [[euclids-lemma|유클리드 보조정리]]에 의해 $r \nmid kj$이고 $1 \le \sigma(j) \le r - 1$이다. $\sigma(j) = \sigma(j')$이면 $r \mid k(j - j')$이므로 $r \mid j - j'$이고, $|j - j'| < r$이므로 $j = j'$이다. 유한집합 $\{1, \dots, r - 1\}$에서 자신으로 가는 단사는 전단사이므로([[image-of-finite-set|유한집합의 상]]의 2, [[subset-of-finite-set|유한집합의 부분집합]]의 2) [[rearranging-finite-sums-in-a-ring|유한 합의 재배열]]의 (2)에 의해
$$
\begin{aligned}
P(\zeta^k) &= 1 + \sum_{j=1}^{r-1} \zeta^{kj} = 1 + \sum_{j=1}^{r-1} \zeta^{\sigma(j)} \\
&= 1 + \sum_{j=1}^{r-1} \zeta^{j} = P(\zeta) = 0
\end{aligned}
$$
이다. 둘째 등호는 (2)에서 나온다. 따라서 $J$의 모든 원소가 $0$으로 가고, [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (1)에 의해 $\theta_k(f(\zeta)) = f(\zeta^k)$인 환 준동형 $\theta_k$가 있다. $f = X$이면 $\theta_k(\zeta) = \zeta^k$이다. 하나뿐이라는 것은 유일성이다.

(i) $k \equiv l$이면 $\zeta^k = \zeta^l$이고, $k \equiv 1$이면 $\zeta^k = \zeta$이다. 유일성을 쓴다. (ii) $r \nmid kl$이고, $\theta_k(\theta_l(\zeta)) = \theta_k(\zeta)^l = \zeta^{kl}$이므로 유일성에 의해 $\theta_k \circ \theta_l = \theta_{kl}$이다. $kl \equiv 1 \pmod r$인 자연수 $l$을 잡으면([[inverse-modulo-n|법 n에 대한 역원]]) $r \nmid l$이고, (i)에 의해 $\theta_k \circ \theta_l$과 $\theta_l \circ \theta_k$가 항등함수이므로 $\theta_k$는 전단사이다.

**(4)** $n\mathbb{Z} \subseteq m\mathbb{Z}$이므로 몫환을 거치는 환 준동형의 (5)에 의해 법 $n$의 $[c]$를 법 $m$의 $[c]$로 보내는 환 준동형 $\chi : \mathbb{Z}_n \to \mathbb{Z}_m$이 있다. 이것을 $A_{m,r}$로 가는 사상과 합성하고 대입 준동형의 (6)을 쓰면, $[c]$를 $c$로, $X$를 $\zeta$로 보내는 환 준동형 $\mathbb{Z}_n[X] \to A_{m,r}$이 있다. 이것은 $P$를 $1 + \zeta + \cdots + \zeta^{r-1} = 0$으로 보내므로 $A_{n,r}$에서 $A_{m,r}$로의 환 준동형을 유도한다. 하나뿐이라는 것은 유일성이다.

이제 $n = p$가 소수이고 $p \ne r$이라 하자.

**(5)** (1)에 의해 $\operatorname{char} A_{p,r} = p$이므로 [[frobenius-map|프로베니우스 사상]]의 (1)에 의해 $a$를 $a^p$으로 보내는 함수는 $1$을 $1$로 보내는 환 준동형이다. 이것은 $\zeta$를 $\zeta^p$으로 보내고 $r \nmid p$이므로, 유일성에 의해 $\theta_p$와 같다. $\theta_p$는 (3)의 (ii)에 의해 단사이다.

**(6)** (i) $\mathbb{Z}_p$는 체이고 $\deg P \ge 1$이므로 [[factorization-into-irreducible-polynomials|기약 다항식으로의 분해]]의 (1)에 의해 $P$를 나누는 모닉 기약 다항식 $Q$가 있다. [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (3)에 의해 $K = \mathbb{Z}_p[X]/Q\,\mathbb{Z}_p[X]$는 체이다. $J \subseteq Q\,\mathbb{Z}_p[X]$이므로 몫환을 거치는 환 준동형의 (5)에 의해 $f + J$를 $f + Q\,\mathbb{Z}_p[X]$로 보내는 전사인 환 준동형 $\pi$가 있고, $\pi(1) = 1$이다. $A_{p,r}$이 유한집합이므로 유한집합의 상의 4에 의해 $K$도 유한집합이다.

(ii) $z^r = \pi(\zeta^r) = 1$이다. 환의 표수의 (5)의 (i)에 의해 $\operatorname{char} K$는 $p$의 약수이고, $K$에서 $1 \ne 0$이므로 $\operatorname{char} K = p$이다. $z = 1$이라면 $0 = \pi(P(\zeta)) = r \cdot 1$이 되어 $p \mid r$이고, $p \ne r$인 두 소수라는 것에 어긋난다. 따라서 $z \ne 1$이다. 군 $K^{\times}$에서 $z$의 위수는 소수 $r$의 약수이고 $1$이 아니므로 $r$이다. [[order-of-an-element|원소의 위수]]의 (3)에 의해 $1, z, \dots, z^{r-1}$은 서로 다르다.

(iii) (1)에 의해 $a = f(\zeta)$이고 $f$는 $0$이거나 차수가 $r - 2$ 이하이다. $\varphi : \mathbb{Z}_p \to K$를 $[c]$를 $\pi(c)$로 보내는 환 준동형이라 하자. $\varphi(1) = 1$이므로 $\mathbb{Z}_p$의 $0$이 아닌 원소, 곧 가역원은 $K$의 가역원으로 간다. 따라서 $\varphi$는 단사이다. $1 \le k \le r - 1$이면 $r \nmid k$이고
$$
0 = \pi(\theta_k(a)) = \pi(f(\zeta^k)) = f^{\varphi}(z^k)
$$
이다. 여기서 $f^{\varphi}$는 $f$의 계수를 $\varphi$로 옮긴 다항식이다(대입 준동형의 (3), (6)). $f \ne 0$이라면 대입 준동형의 (3)의 (i)에 의해 $f^{\varphi} \ne 0$이고 $\deg f^{\varphi} = \deg f \le r - 2$이다. 그런데 (ii)에 의해 $z, z^2, \dots, z^{r-1}$은 서로 다른 근 $r - 1$개이므로 [[factor-theorem-for-polynomials|근의 개수]]의 (4)에 어긋난다. 따라서 $f = 0$이고 $a = 0$이다.

**(7)** $d = [-c] \in \mathbb{Z}_p$라 하자. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (1)에 의해
$$
P = (X + [c])\,q + P(d)
$$
인 $q \in \mathbb{Z}_p[X]$가 있다. $P(d) = 0$이라 하자. $d^r - 1 = (d - 1)P(d) = 0$이므로 $d^r = 1$이고 $d \ne 0$이다. $P(1) = [r] \ne [0]$이므로 $d \ne 1$이다. 따라서 군 $U(p)$에서 $d$의 위수는 $r$이고, [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $r \mid |U(p)| = p - 1$이다. 이것은 $p \not\equiv 1 \pmod r$에 어긋난다. 그러므로 $P(d) \ne 0$이고, 인수 정리의 (2)에 의해 $X + [c] \nmid P$이다. 또 위 식의 잉여류를 견주면 $(\zeta + c)\,q(\zeta) = -P(d)$이고, $P(d)$는 체 $\mathbb{Z}_p$의 $0$이 아닌 원소여서 그 잉여류는 $A_{p,r}$의 가역원이다. 따라서 $\zeta + c$는 가역원이다.
:::

## 예시와 반례

:::example[$A_{2,3}$]
$P = 1 + X + X^2$이고 원소는 $0$, $1$, $\zeta$, $1 + \zeta$의 $4$개입니다. $\zeta^2 = -1 - \zeta = 1 + \zeta$이고, $\theta_2$는 $\zeta$와 $1 + \zeta$를 맞바꿉니다. (5)가 말하는 대로 이것은 제곱과 같습니다. $(1 + \zeta)^2 = 1 + \zeta^2 = \zeta$입니다. $0$이 아닌 원소는 모두 $\zeta$의 거듭제곱이므로 이 환은 체입니다.
:::

:::counterexample[$A_{7,3}$의 영인자]
$7 \equiv 1 \pmod 3$입니다. $A_{7,3}$에서 $(\zeta - 2)(\zeta - 4) = \zeta^2 - 6\zeta + 8 = \zeta^2 + \zeta + 1 = 0$이고 (1)에 의해 두 인수는 $0$이 아닙니다. 그래서 $\zeta - 2$는 가역원이 아니고 $A_{7,3}$은 체가 아닙니다. (7)의 가정 $p \not\equiv 1 \pmod r$을 빼면 결론이 깨집니다. 체로 가는 사상은 여기서 두 개가 보입니다. $\zeta$를 $[2]$로 보내는 것과 $[4]$로 보내는 것이고, 하나만 보면 $\zeta - 2$나 $\zeta - 4$가 $0$으로 보입니다.
:::

:::counterexample[$p = r = 3$일 때]
$A_{3,3}$에서 $\theta_k$는 있지만, $1$을 $1$로 보내는 $\pi : A_{3,3} \to K$에서 $z = 1$입니다. $\mathbb{Z}_3[X]$에서 $1 + X + X^2 = (X - 1)^2$이므로 $(z - 1)^2 = 0$이기 때문입니다. $a = \zeta - 1$은 $0$이 아니지만 $\pi(a) = \pi(\theta_2(a)) = 0$이어서 (6)의 (ii)와 (iii)이 모두 깨집니다.
:::

## 확인 질문

:::check[$r = 2$이면 $A_{n,2}$는 어떤 환인가?]
$P = 1 + X$이므로 $\zeta = -1$이고, 원소는 정수로 모두 쓰입니다. 곧 $A_{n,2}$는 $\mathbb{Z}_n$과 동형이고 원소가 $n^{r-1} = n$개입니다. $2 \nmid k$이면 $\zeta^k = \zeta$이므로 $\theta_k$는 항등함수뿐입니다.
:::

:::check[$A_{5,3}$에서 $\zeta + 1$의 역원은 무엇인가?]
$1 + \zeta = -\zeta^2$이고 $\zeta^3 = 1$이므로 역원은 $-\zeta$입니다. 실제로 $(1 + \zeta)(-\zeta) = -\zeta - \zeta^2 = 1$입니다. 이 등식은 모든 $A_{n,3}$에서 성립합니다.
:::
