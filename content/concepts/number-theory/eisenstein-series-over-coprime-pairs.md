---
title: 서로소인 쌍 위의 아이젠슈타인 급수
title_en: Eisenstein Series over Coprime Pairs
aliases: [서로소인 쌍 위의 합으로 쓴 아이젠슈타인 급수, Eisenstein series over coprime pairs, sum over coprime pairs]
kind: theorem
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "(0, 0) 이 아닌 정수의 쌍을 최대공약수로 나누면 아이젠슈타인 급수 𝐆ₖ 는 ζ(k) 와, 서로소인 쌍 (c, d) 에 걸친 1/(cz + d)ᵏ 의 합의 곱이 된다. 따라서 4 이상인 짝수 k 에서 정규화한 아이젠슈타인 급수 𝐄ₖ 는 서로소인 쌍 위의 합의 절반이고, c 가 자연수인 서로소인 쌍 위의 합에 1 을 더한 것이다."
requires: [set, function, cartesian-product, injective-surjective-bijective, even-and-odd, integer-cancellation, divisibility, greatest-common-divisor, bezout-identity, riemann-zeta-function, complex-power-of-a-positive-real, complex-number, complex-field, power-of-a-complex-number, upper-half-plane, two-generators-of-sl2z, moebius-action-on-upper-half-plane, weight-k-transformation, absolutely-summable-complex-function, eisenstein-series, q-expansion-of-eisenstein-series]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.3절 The Scalar Product, Proposition 3.12 의 증명, p.15; 3.5절 Obtaining Modular Forms by Averaging, Exercise 3.18 과 그 앞의 글, p.18–19"
    checked: original
    note: "출처는 Proposition 3.12 의 증명 첫머리에서 쌍을 최대공약수로 나누어 G_k = 2ζ(k)E_k 를 얻고, E_k 를 서로소인 쌍 위의 합의 절반으로 적는다. 이 항목의 (1)과 (2)가 그 계산이다. 이어서 출처는 (c, d) 를 아랫줄로 갖는 행렬들로 합을 다시 쓴다. 직관의 마지막 문단처럼 아랫줄마다 행렬 하나를 골라 함수를 평균하는 것이 3.5절의 이야기이고, Exercise 3.18 은 상수함수 1 을 평균해 얻은 서로소인 쌍 위의 합이 2E_k 임을 보이게 한다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/EisensteinSeries/Defs.lean:45 (gammaSet), 123–135 (gammaSetDivGcdEquiv, gammaSetDivGcdSigmaEquiv), 203 (eisensteinSeries); Mathlib/NumberTheory/ModularForms/EisensteinSeries/Basic.lean:45–48 (E); Mathlib/NumberTheory/ModularForms/EisensteinSeries/QExpansion.lean:243–272 (eisSummand_of_gammaSet_eq_divIntMap, tsum_eisSummand_eq_riemannZeta_mul_eisensteinSeries)"
    checked: original
    note: "출처는 서로소인 쌍 위의 합의 절반을 정규화한 아이젠슈타인 급수의 정의로 삼는다. 정수의 쌍 전체 위의 합이 ζ(k) 와 서로소인 쌍 위의 합의 곱이라는 것을 출처도 최대공약수로 나누는 전단사로 증명한다. 출처의 정리도 k ≥ 3 이면 짝수가 아니어도 된다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
아이젠슈타인 급수 $\mathbf{G}_k$는 [[eisenstein-series|아이젠슈타인 급수]], 정규화한 아이젠슈타인 급수 $\mathbf{E}_k$는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 것이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane]], 집합 위의 합과 절대합가능하다는 것은 [[absolutely-summable-complex-function|복소수값 함수의 합]], 최대공약수 $\gcd$와 서로소는 [[greatest-common-divisor|최대공약수]], 리만 제타 함수 $\zeta$는 [[riemann-zeta-function]], 정수 지수의 거듭제곱은 [[power-of-a-complex-number]]의 것이다.

서로소인 두 정수의 순서쌍 전체의 집합을
$$
\begin{aligned}
Q = \{(c, d) \in{} &\mathbb{Z} \times \mathbb{Z} : \\
&\gcd(c, d) = 1\}
\end{aligned}
$$
로 쓴다. $\gcd(0, 0)$은 정하지 않으므로 $(0, 0)$은 $Q$의 원소가 아니다. $c = 0$인 $Q$의 원소는 $(0, 1)$과 $(0, -1)$뿐이고, $d = 0$인 $Q$의 원소는 $(1, 0)$과 $(-1, 0)$뿐이다.

$k$를 $3$ 이상인 정수라 하고 $z \in \mathfrak{H}$라 하자. 다음이 성립한다.

1. (최대공약수로 나누기) $(c, d)$에서의 값이 $(cz + d)^{-k}$인 함수는 $Q$ 위에서 절대합가능하고
   $$
   \mathbf{G}_k(z) = \zeta(k) \sum_{(c, d) \in Q} \frac{1}{(cz + d)^k}
   $$
   이다. $k$가 홀수이면 오른쪽의 합은 $0$이다.
2. (정규화한 급수) $k$가 $4$ 이상인 짝수이면
   $$
   \mathbf{E}_k(z) = \frac{1}{2} \sum_{(c, d) \in Q} \frac{1}{(cz + d)^k}
   $$
   이다.
3. ($c$가 자연수인 쌍) $k$가 $4$ 이상인 짝수이고 $Q_{+} = \{(c, d) \in Q : c \ge 1\}$이면
   $$
   \mathbf{E}_k(z) = 1 + \sum_{(c, d) \in Q_{+}} \frac{1}{(cz + d)^k}
   $$
   이다.
:::

:::english
The Eisenstein series $\mathbf{G}_k$ are those of the entry on Eisenstein series, and the normalized Eisenstein series $\mathbf{E}_k$ those of the entry on their $q$-expansions. The upper half-plane $\mathfrak{H}$ is that of the entry on it, sums over a set and absolute summability are those of the entry on sums of complex-valued functions, the greatest common divisor $\gcd$ and coprimality are those of the entry on greatest common divisors, $\zeta$ is the Riemann zeta function, and powers with integer exponents are those of the entry on powers of a complex number.

Write
$$
\begin{aligned}
Q = \{(c, d) \in{} &\mathbb{Z} \times \mathbb{Z} : \\
&\gcd(c, d) = 1\}
\end{aligned}
$$
for the set of all ordered pairs of coprime integers. Since $\gcd(0, 0)$ is not defined, $(0, 0)$ is not an element of $Q$. The only elements of $Q$ with $c = 0$ are $(0, 1)$ and $(0, -1)$, and the only ones with $d = 0$ are $(1, 0)$ and $(-1, 0)$.

Let $k$ be an integer with $k \ge 3$ and let $z \in \mathfrak{H}$. The following hold.

1. (Dividing by the greatest common divisor) The function whose value at $(c, d)$ is $(cz + d)^{-k}$ is absolutely summable over $Q$ and
   $$
   \mathbf{G}_k(z) = \zeta(k) \sum_{(c, d) \in Q} \frac{1}{(cz + d)^k}.
   $$
   If $k$ is odd, the sum on the right is $0$.
2. (The normalized series) If $k$ is an even integer with $k \ge 4$, then
   $$
   \mathbf{E}_k(z) = \frac{1}{2} \sum_{(c, d) \in Q} \frac{1}{(cz + d)^k}.
   $$
3. (Pairs with $c$ a natural number) If $k$ is an even integer with $k \ge 4$ and $Q_{+} = \{(c, d) \in Q : c \ge 1\}$, then
   $$
   \mathbf{E}_k(z) = 1 + \sum_{(c, d) \in Q_{+}} \frac{1}{(cz + d)^k}.
   $$
:::

## 직관

$(0, 0)$이 아닌 정수의 쌍은 "크기" $g$와 "방향" $(c, d)$로 나눌 수 있습니다. $(6, -4)$는 최대공약수가 $2$이고 $2$로 나누면 서로소인 쌍 $(3, -2)$가 됩니다. 방향이 같은 쌍 $(c, d), (2c, 2d), (3c, 3d), \dots$의 항은 $(cz + d)^{-k}$에 $1, 2^{-k}, 3^{-k}, \dots$를 곱한 것이므로 모두 더하면 $\zeta(k)$배가 됩니다. 이 배수는 방향과 상관없이 같으므로 앞으로 빠져나옵니다.

상수항이 $1$이 되게 나눈 $\mathbf{E}_k$가 서로소인 쌍 위의 합으로 자연스럽게 적히는 까닭도 여기 있습니다. $\frac12$은 $(c, d)$와 $(-c, -d)$가 같은 항을 주기 때문에 붙습니다. (3)에서 $1$은 $(0, 1)$과 $(0, -1)$의 몫이고, $z$가 위로 멀리 갈 때 남는 것이 이 $1$입니다.

이 꼴은 대칭을 군으로 설명해 줍니다. 서로소인 쌍은 $SL_2(\mathbb{Z})$의 원소의 아랫줄이 되는 쌍과 같고([[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 (3)), $(cz + d)^{-k}$은 상수함수 $1$을 아랫줄이 $(c, d)$인 원소로 [[weight-k-transformation|무게 k 의 변환]]을 한 값입니다. 곧 이 합은 상수함수 $1$을 변환한 것들을 아랫줄마다 하나씩 모아 더한 것입니다.

## 증명

:::idea
자연수 $g$와 서로소인 쌍 $(c, d)$에 $(gc, gd)$를 대응시키면 $(0, 0)$이 아닌 쌍 전체로의 전단사가 된다. 이 전단사로 합을 옮기면 두 합의 곱이 된다.
:::

:::hint
$\gcd(gc, gd) = g$는 베주 항등식 $cx + dy = 1$에 $g$를 곱해 보세요.
:::

:::hint
(3)에서는 $Q$를 $c = 0$, $c \ge 1$, $c \le -1$로 나누세요.
:::

:::proof
$P$를 $(0, 0)$이 아닌 정수의 순서쌍 전체라 하자. $c = 0$이나 $d = 0$인 $Q$의 원소에 대한 말은 [[greatest-common-divisor|최대공약수]]의 (iii)과 (iv)에서 나온다. $\gcd(0, d)$는 $d$와 $-d$ 가운데 자연수인 것이기 때문이다.

**(전단사)** $(g, (c, d))$에서의 값이 $(gc, gd)$인 함수 $\Lambda : \mathbb{N} \times Q \to P$가 전단사임을 보인다. $(c, d) \ne (0, 0)$이고 $g \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (1)에 의해 $(gc, gd) \in P$이다.

$(c, d) \in Q$이고 $g$가 자연수이면 $\gcd(gc, gd) = g$이다. $g$는 $gc$와 $gd$의 공약수이고, [[bezout-identity|베주 항등식]]으로 $cx + dy = 1$인 정수 $x$, $y$를 잡으면 $(gc)x + (gd)y = g$이므로 $gc$와 $gd$의 공약수는 모두 $g$를 나누고, $g > 0$이므로 $g$ 이하이기 때문이다. 따라서 $\Lambda(g, (c, d)) = \Lambda(g_1, (c_1, d_1))$이면 두 쌍의 최대공약수가 같아 $g = g_1$이고, 소거 법칙의 (2)에 의해 $c = c_1$, $d = d_1$이다. 곧 $\Lambda$는 단사이다.

$(m, n) \in P$라 하고 $g = \gcd(m, n)$이라 하자. $g$는 자연수이고 $m = gc$, $n = gd$인 정수 $c$, $d$가 있다. $c$와 $d$는 둘 다 $0$은 아니다. 베주 항등식으로 $mx + ny = g$인 정수 $x$, $y$를 잡으면 $g(cx + dy) = g$이므로 소거 법칙의 (2)에 의해 $cx + dy = 1$이다. $c$와 $d$의 공약수는 $1$을 나누므로 $1$ 이하이고, 따라서 $\gcd(c, d) = 1$이다. 곧 $(m, n) = \Lambda(g, (c, d))$이고 $\Lambda$는 전사이다.

**1의 증명.** [[eisenstein-series|아이젠슈타인 급수]]의 (1)에 의해 $(m, n)$에서의 값이 $(mz + n)^{-k}$인 함수는 $P$ 위에서 절대합가능하다. $Q \subseteq P$이므로 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (i)에 의해 $Q$ 위에서도 절대합가능하다. 그 합을 $W$라 하자. 자연수 $g$에 대하여 $g^{-k}$은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (1)에 의해 [[riemann-zeta-function|리만 제타 함수]]의 급수의 $s = k$에서의 $g$번째 항이고, 그 항목의 (1)에 의해 이 급수는 절대수렴하며 합은 $\zeta(k)$이다. 복소수값 함수의 합 항목의 (4)로 $\Lambda$를 써서 합을 옮기고, $(gcz + gd)^{-k} = g^{-k}(cz + d)^{-k}$에 (6)의 (ii)와 (7)의 (i)을 쓰면
$$
\begin{aligned}
\mathbf{G}_k(z) &= \sum_{(g, (c, d)) \in \mathbb{N} \times Q} \frac{1}{g^k} \cdot \frac{1}{(cz + d)^k} \\
&= \Bigl(\sum_{g=1}^{\infty} \frac{1}{g^k}\Bigr) W \\
&= \zeta(k)\,W
\end{aligned}
$$
이다.

$(c, d)$를 $(-c, -d)$로 보내는 함수는 최대공약수가 부호에 따라 바뀌지 않으므로 $Q$에서 $Q$로의 전단사이다. $k$가 홀수이면 $(-cz - d)^{-k} = -(cz + d)^{-k}$이므로 $W = -W$, 곧 $W = 0$이다.

**2의 증명.** $\zeta(k) \ne 0$이고 $\mathbf{E}_k = \frac{1}{2\zeta(k)}\,\mathbf{G}_k$이므로([[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 정의) (1)을 $2\zeta(k)$로 나누면 된다.

**3의 증명.** $Q$는 서로소인 세 집합 $\{(0, 1), (0, -1)\}$, $Q_{+}$, $Q_{-} = \{(c, d) \in Q : c \le -1\}$의 합집합이다. $k$가 짝수이므로 첫째 집합 위의 합은 $1 + (-1)^{-k} = 2$이다. $(c, d)$를 $(-c, -d)$로 보내는 함수는 $Q_{+}$에서 $Q_{-}$로의 전단사이고 두 쌍의 항이 같으므로, $Q_{-}$ 위의 합은 $Q_{+}$ 위의 합과 같다. 복소수값 함수의 합 항목의 (5)의 (i)로 세 합을 더하고 (2)를 쓰면 된다.
:::

## 예시와 반례

:::example[$\mathbf{E}_4(i)$를 서로소인 쌍으로 어림하기]
$\max\{|c|, |d|\} = 1$인 쌍 $8$개는 모두 서로소입니다. $(\pm 1, 0)$과 $(0, \pm 1)$의 항은 $1$씩이고 나머지 네 쌍의 항은 $-\frac14$씩이므로 합은 $3$이고, 그 절반은 $1.5$입니다. $\max\{|c|, |d|\} = 2$인 쌍 가운데 서로소인 것은 $(\pm 1, \pm 2)$와 $(\pm 2, \pm 1)$의 $8$개이고, 그 항의 합은 $-\frac{56}{625}$입니다. 여기까지의 절반은 $1.5 - 0.0448 = 1.4552$이고, $\mathbf{E}_4(i)$의 값은 약 $1.4558$입니다.
:::

:::example[(3)으로 본 $\mathbf{E}_4(2i)$]
$c = 1$인 쌍 $(1, d)$는 모든 정수 $d$에서 서로소입니다. $z = 2i$에서 $(1, 0)$의 항은 $\frac{1}{16}$, $(1, 1)$과 $(1, -1)$의 항은 $(2i + 1)^4 = -7 - 24i$와 $(2i - 1)^4 = -7 + 24i$의 역수이므로 그 합은 $-\frac{14}{625}$입니다. $c = 1$인 쌍을 모두 더하면 약 $0.00091$입니다. $(1, 0)$의 항 하나는 $0.0625$이지만 다른 $d$의 항들이 그것을 거의 지웁니다. $\mathbf{E}_4(2i)$는 약 $1.00084$입니다.
:::

:::counterexample[서로소가 아닌 쌍을 하나 더한 합]
$Q$에 $(2, 0)$을 더한 집합 위의 합의 절반은 $\mathbf{E}_4$가 아닙니다. $\mathbf{E}_4(z)$에 $\frac{1}{32z^4}$을 더한 함수가 되는데, $z^4$과 $(z + 1)^4$은 예컨대 $z = i$에서 $1$과 $-4$로 다르므로 이 함수는 $z$를 $z + 1$로 바꿀 때 값이 달라집니다. $(c, d)$를 $(c, c + d)$로 보내는 함수는 $Q$를 $Q$로 옮기지만, $(2, 0)$은 $(2, 2)$로 보내어 새 집합을 자기 자신으로 옮기지 못합니다.
:::

## 확인 질문

:::check[$(m, n) = (-6, 9)$의 항은 어느 서로소인 쌍의 항의 몇 배인가?]
$\gcd(-6, 9) = 3$이므로 $(-6, 9) = 3 \cdot (-2, 3)$이고, 항은 $(-2, 3)$의 항의 $3^{-k}$배입니다. $k$가 짝수이면 $(2, -3)$의 항의 $3^{-k}$배이기도 합니다.
:::

:::check[$k = 3$에서 (1)은 무엇을 말하는가?]
양쪽이 모두 $0$이라는 것입니다. $\mathbf{G}_3$은 영함수이고 $\zeta(3) \ne 0$이므로 서로소인 쌍 위의 합이 $0$입니다. $(c, d)$와 $(-c, -d)$의 항이 서로 지우는 것으로도 알 수 있습니다. 이때 (2)를 쓸 수 없는 것은 $\mathbf{E}_3$을 정하지 않았기 때문입니다.
:::
