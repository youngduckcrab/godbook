---
title: 차이집합의 승수와 소수 승수 정리
title_en: Multipliers and the First Multiplier Theorem
aliases: [차이집합의 승수, 첫째 승수 정리, 홀의 승수 정리, multiplier of a difference set, numerical multiplier, First Multiplier Theorem]
kind: theorem
field: combinatorics
msc: ["05B10"]
level: undergrad
summary: 차이집합에 수를 곱한 것이 원래 집합을 옮긴 것이 될 때 그 수를 승수라 한다. 승수는 곱하기와 역에 대하여 닫혀 있다. n = k − λ를 나누고 v를 나누지 않으며 λ보다 큰 소수는 언제나 승수라는 것을 합성곱으로 증명한다.
proof: full
requires: [set, subset, finite-set, number-of-elements-is-unique, injective-surjective-bijective, even-and-odd, prime-number, well-ordering-principle, congruence-modulo-n, congruence-arithmetic, greatest-common-divisor, bezout-identity, fermats-little-theorem, inverse-modulo-n, group-of-units-modulo-n, integers-modulo-n, matrix-over-a-ring, indicator-function, group, number-groups, power-in-a-group, laws-of-exponents, order-divides-group-order, sum-over-a-finite-set-in-an-abelian-group, function-space-on-a-finite-set, parseval-and-convolution-on-finite-abelian-group, difference-set, development-of-a-difference-set, difference-set-convolution]
sources:
  - ref: kolsch-abelian-difference-sets
    loc: "1절, 승수의 정의와 Theorem 1, p.2. Theorem 13 의 증명, p.8; Lemma 15 의 증명, p.9"
    checked: original
    note: "승수의 정의와 (4)의 진술이다. 출처는 정리를 증명 없이 적고, 이 이름(First Multiplier Theorem)을 쓴다. 증명은 차이집합과 합성곱 항목의 등식으로 한 것이다. (1)에서 승수의 거듭제곱이 승수라는 것은 Lemma 15 의 증명이, (2)에서 여집합의 승수가 같다는 것은 Theorem 13 의 증명이 근거를 적지 않고 쓴다. (37, 9, 2)를 묻는 확인 질문의 승수 7 은 p.2 의 예와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 유한 [[group|아벨군]]이고 $D$가 $G$의 $(v, k, \lambda)$ [[difference-set|차이집합]]이며 $n = k - \lambda$라 하자. $mD$, $D + g$, $-D$, $G - D$도 차이집합의 것이다.

**승수.** 정수 $m$이 $\gcd(m, v) = 1$이고 $mD = D + g$인 $g \in G$가 있을 때, $m$을 $D$의 **승수**(multiplier)라 한다.

다음이 성립한다.

1. (승수의 곱) $1$은 승수이다. $m$과 $m'$이 승수이면 $mm'$도 승수이다. 따라서 $m$이 승수이면 $0$ 이상인 모든 정수 $i$에서 $m^i$은 승수이다. $m$이 승수이고 정수 $m'$이 $m' \equiv m \pmod v$이거나 $mm' \equiv 1 \pmod v$이면 $m'$도 승수이다.
2. (같은 승수를 갖는 집합) $a \in G$이면 $D$, $D + a$, $-D$, $G - D$의 승수는 모두 같다.
3. (블록을 옮기기) $\gcd(m, v) = 1$인 정수 $m$이 승수인 것은 정확히, $x$에 $m \cdot x$를 대응시키는 $G$의 전단사가 $D$의 [[development-of-a-difference-set|전개]]의 블록을 모두 블록으로 옮길 때이다.
4. (**소수 승수 정리**) $p$가 [[prime-number|소수]]이고 $p \mid n$, $p \nmid v$, $p > \lambda$이면 $p$는 $D$의 승수이다.
:::

:::english
Let $G$ be a finite abelian group written additively, $D$ a $(v, k, \lambda)$ difference set in $G$, and $n = k - \lambda$.

**Multiplier.** An integer $m$ with $\gcd(m, v) = 1$ is called a **multiplier** of $D$ if there is $g \in G$ with $mD = D + g$.

The following hold.

1. (Products of multipliers) The integer $1$ is a multiplier. If $m$ and $m'$ are multipliers, then so is $mm'$. Hence, if $m$ is a multiplier, then $m^i$ is a multiplier for every integer $i \ge 0$. If $m$ is a multiplier and $m'$ is an integer with $m' \equiv m \pmod v$ or $mm' \equiv 1 \pmod v$, then $m'$ is also a multiplier.
2. (Sets with the same multipliers) If $a \in G$, then $D$, $D + a$, $-D$ and $G - D$ have the same multipliers.
3. (Moving blocks) An integer $m$ with $\gcd(m, v) = 1$ is a multiplier if and only if the bijection of $G$ sending $x$ to $m \cdot x$ maps every block of the development of $D$ to a block.
4. (**First Multiplier Theorem**) If $p$ is a prime with $p \mid n$, $p \nmid v$ and $p > \lambda$, then $p$ is a multiplier of $D$.
:::

## 직관

벽지에 같은 무늬가 옮겨 가며 찍혀 있습니다. 벽지를 어떤 규칙으로 잡아 늘여 점들을 다시 섞었는데, 결과가 처음 벽지의 무늬를 옆으로 민 것과 똑같다면 놀랄 일입니다. 차이집합에 $m$을 곱하는 것이 이런 섞기이고, 결과가 옆으로 민 것일 때 $m$이 승수입니다. $\gcd(m, v) = 1$이면 $mD$가 같은 매개변수의 차이집합이라는 것까지는 언제나 성립합니다. 그것이 $D$를 옮긴 것이라는 말은 훨씬 강합니다.

(4)는 조건에 맞는 소수가 있기만 하면 매개변수만 보고 승수를 찾아 줍니다. $D$가 어떤 집합인지 몰라도 됩니다. 그래서 아직 찾지 못한 차이집합에 대해서도 "있다면 이 수를 곱해도 옮긴 것이 된다"고 말할 수 있고, 이것으로 찾을 곳을 줄입니다.

증명에서 $H(x)$는 $pD$의 원소에서 $D$의 원소를 뺀 차가 $x$인 횟수입니다. $pD$가 $D + g$라면 $H$는 $g$에서만 $k$이고 다른 곳에서는 $\lambda$여야 합니다. 이것을 거꾸로 밝혀 갑니다. 세 가정은 저마다 다음 자리에서 쓰입니다.

- $p \mid n$: $H$의 값이 모두 $\lambda$와 $p$를 법으로 합동임을 얻을 때 쓴다.
- $p \nmid v$: $pD$가 다시 차이집합이고 그 지시함수가 $\chi_D^{\ast p}$와 합동임을 얻을 때 쓴다.
- $p > \lambda$: $H - \lambda$의 값이 $p$의 배수이면서 $-\lambda$ 이상이므로 음수일 수 없다는 데에 쓴다. 쓰이는 곳은 이 한 곳이다.

## 증명

:::idea
$F = \chi_{pD} \ast \chi_{-D} - \lambda\chi_G$의 값이 $p$의 배수이고 $0$ 이상임을 보인다. $F$를 뒤집은 것과 합성곱하면 $n^2 e_0$이므로 $F$가 $0$이 아닌 점은 하나뿐이다.
:::

:::hint
$\chi_D^{\ast p} \ast \chi_{-D}$를 $\chi_D^{\ast (p-1)} \ast (\chi_D \ast \chi_{-D})$로 묶어 보세요.
:::

:::hint
값이 모두 $0$ 이상인 함수 $F$가 서로 다른 두 점 $a$, $b$에서 $0$이 아니면 $F \ast F^{-}$의 $a - b$에서의 값은 어떻게 됩니까?
:::

:::hint
$\chi_{pD} \ast \chi_{-D} = n e_g + \lambda\chi_G$를 얻었으면 양쪽에 $\chi_D$를 합성곱하세요.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다. 배수의 계산은 [[laws-of-exponents|지수법칙]]의 (6)이다. $\gcd(m, v) = 1$이면 $x$에 $m \cdot x$를 대응시키는 함수 $\mu_m$은 $G$에서 $G$로의 전단사 준동형이다. 이것은 $am + bv = 1$인 정수 $a$, $b$([[bezout-identity|베주 항등식]])와 $v \cdot x = 0$([[order-divides-group-order|원소의 위수와 군의 위수]]의 (2))에서 $x = a \cdot (m \cdot x)$이고, 유한집합에서 자신으로 가는 단사는 전단사이기 때문이다.

**(1)의 증명.** $1D = D = D + 0$이다. $mD = D + g$이고 $m'D = D + g'$이면
$$
\begin{aligned}
(mm')D &= m'(D + g) \\
&= m'D + m' \cdot g \\
&= D + (g' + m' \cdot g)
\end{aligned}
$$
이고, [[group-of-units-modulo-n|법 n의 단원군]]의 (1), (2)에 의해 $\gcd(mm', v) = 1$이다. 거듭제곱은 이것을 되풀이한 것이다. $m' \equiv m \pmod v$이면 같은 항목의 (1)에 의해 $\gcd(m', v) = 1$이고, $v \cdot x = 0$이므로 모든 $x$에서 $m' \cdot x = m \cdot x$이다. 따라서 $m'D = mD$이다. $mm' \equiv 1 \pmod v$라 하자. $m'$과 $v$의 공약수는 $mm' - 1$과 $mm'$을 나누므로 $1$을 나누고, $\gcd(m', v) = 1$이다. $(m'm)D = D$이고 $mD = D + g$이므로 $D = m'(D + g) = m'D + m' \cdot g$이다. 곧 $m'D = D + (-(m' \cdot g))$이다.

**(2)의 증명.** $mD = D + g$라 하자. $m(D + a) = mD + m \cdot a = (D + a) + (g + m \cdot a - a)$이다. $m(-D) = -(mD) = -D + (-g)$이다. $\mu_m$이 전단사이므로 $m(G - D) = G - mD = G - (D + g) = (G - D) + g$이다. 따라서 $D$의 승수는 나머지 셋의 승수이다. $D = (D + a) + (-a) = -(-D) = G - (G - D)$이므로 거꾸로도 성립한다. $-D$, $D + a$, $G - D$가 차이집합인 것은 차이집합의 (3), (4)이다.

**(3)의 증명.** $\mu_m$은 블록 $D + h$를 $m(D + h) = mD + m \cdot h$로 옮긴다. $mD = D + g$이면 이것은 블록 $D + (g + m \cdot h)$이다. 거꾸로 $\mu_m$이 블록을 블록으로 옮기면 블록 $D = D + 0$의 상 $mD$는 어떤 $D + g$이다.

**(4)의 증명.** $\gcd(p, v) = 1$이다. [[difference-set-convolution|차이집합과 합성곱]]의 번호를 "합성곱 (1)"처럼 적는다. 합성곱의 교환법칙과 결합법칙은 [[parseval-and-convolution-on-finite-abelian-group|유한 아벨군 위의 파스발 등식과 합성곱]]의 (3)이다. 값이 정수인 두 함수의 모든 점에서의 값이 $p$를 법으로 합동이면 두 함수가 합동이라고 하고 $\equiv$로 쓴다. 합동인 두 함수에 값이 정수인 같은 함수를 합성곱한 것은 합동이다([[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]).
$$
\begin{aligned}
H &= \chi_{pD} \ast \chi_{-D}, \\
F &= H - \lambda\chi_G
\end{aligned}
$$
라 하자. $H$의 값은 $0$ 이상의 정수이다.

*$F$의 값은 $p$의 배수이다.* 합성곱 (4)에 의해 $\chi_{pD} \equiv \chi_D^{\ast p}$이다. $p \ge 2$이므로 $\chi_D^{\ast p} = \chi_D^{\ast (p-1)} \ast \chi_D$이고, 합성곱 (2), (3)과 (1)의 (i)에 의해
$$
\begin{aligned}
H &\equiv \chi_D^{\ast (p-1)} \ast (\chi_D \ast \chi_{-D}) \\
&= \chi_D^{\ast (p-1)} \ast (n e_0 + \lambda\chi_G) \\
&= n\,\chi_D^{\ast (p-1)} + \lambda k^{p-1}\chi_G
\end{aligned}
$$
이다. $p \mid n$이므로 첫 항은 $0$과 합동이고, $k = n + \lambda \equiv \lambda \pmod p$이므로 [[fermats-little-theorem|페르마의 소정리]]의 2에 의해 $\lambda k^{p-1} \equiv \lambda^p \equiv \lambda \pmod p$이다. 따라서 $H \equiv \lambda\chi_G$이다.

*$F$의 값은 $0$ 이상이다.* $H \ge 0$이므로 $F$의 값은 $-\lambda$ 이상이고, $\lambda < p$이므로 $-p$보다 크다. $-p$보다 큰 $p$의 배수는 $0$ 이상이다.

*$F$의 값의 합은 $n$이다.* 파스발 등식과 합성곱의 (3)에 의해 $H$의 값의 합은 $|pD|\,|-D| = k^2$이다. 차이집합의 (2)에 의해 $k^2 = n + \lambda v$이므로 $F$의 값의 합은 $k^2 - \lambda v = n$이다.

*$F \ast F^{-} = n^2 e_0$이다.* 차이집합의 (5)에 의해 $pD$도 $(v, k, \lambda)$ 차이집합이다. 합성곱 (1)의 (iii)에 의해 $H^{-} = \chi_{-pD} \ast \chi_D$이므로, 합성곱 (2)를 $D$와 $pD$에 쓰면
$$
\begin{aligned}
&H \ast H^{-} \\
&\quad = (n e_0 + \lambda\chi_G) \ast (n e_0 + \lambda\chi_G) \\
&\quad = n^2 e_0 + (2n\lambda + \lambda^2 v)\chi_G
\end{aligned}
$$
이다. 한편 $H = F + \lambda\chi_G$, $H^{-} = F^{-} + \lambda\chi_G$이고 $F$와 $F^{-}$의 값의 합은 $n$이므로
$$
H \ast H^{-} = F \ast F^{-} + (2n\lambda + \lambda^2 v)\chi_G
$$
이다. 두 식을 견주면 된다.

*$F = n e_g$인 $g$가 있다.* $F$의 값의 합이 $n \ge 1$이므로 $F(g) \ne 0$인 $g$가 있다. $h \ne g$이고 $F(h) \ne 0$이라 하자. $F$의 값은 $0$ 이상이므로
$$
\begin{aligned}
&(F \ast F^{-})(g - h) \\
&\quad = \sum_{y \in G} F(y)\,F(y - (g - h)) \\
&\quad \ge F(g)\,F(h) > 0
\end{aligned}
$$
이다. $g - h \ne 0$이므로 $F \ast F^{-} = n^2 e_0$에 어긋난다. 따라서 $F$는 $g$에서만 $0$이 아니고 그 값은 $n$이다.

*마무리.* $\chi_{pD} \ast \chi_{-D} = n e_g + \lambda\chi_G$의 양쪽에 $\chi_D$를 합성곱하자. 왼쪽은 합성곱 (2)와 (1)의 (i)에 의해
$$
\chi_{pD} \ast (n e_0 + \lambda\chi_G) = n\chi_{pD} + \lambda k\chi_G
$$
이고, 오른쪽은 (1)의 (i), (ii)에 의해 $n\chi_{D + g} + \lambda k\chi_G$이다. $n \ne 0$이므로 $\chi_{pD} = \chi_{D + g}$이고, [[indicator-function|지시함수]]의 (2)에 의해 $pD = D + g$이다.
:::

## 예시와 반례

:::example[ℤ₇의 차이집합]
$\mathbb{Z}_7$의 $D = \{0, 1, 3\}$은 $(7, 3, 1)$ 차이집합이고 $n = 2$입니다. $p = 2$는 $2 \mid 2$, $2 \nmid 7$, $2 > 1$을 만족하므로 (4)에 의해 승수입니다. 실제로 $2D = \{0, 2, 6\}$이고 $D + 6 = \{6, 0, 2\}$입니다. (1)에 의해 $4$와 $8$도 승수입니다. $4D = \{0, 4, 5\} = D + 4$입니다.
:::

:::counterexample[$p \mid n$을 빼면]
같은 $D = \{0, 1, 3\}$에서 $p = 3$은 $3 \nmid 7$, $3 > 1$을 만족하지만 $n = 2$를 나누지 않습니다. $3D = \{0, 3, 2\}$입니다. $D$를 옮긴 집합 가운데 $0$을 담은 것은 $D$, $D + 6 = \{6, 0, 2\}$, $D + 4 = \{4, 5, 0\}$뿐이고 $\{0, 2, 3\}$은 여기에 없습니다. 따라서 $3$은 승수가 아닙니다. $3D$는 $(7, 3, 1)$ 차이집합이지만 $D$를 옮긴 것이 아닙니다.
:::

:::example[(4)의 가정이 맞지 않는 승수]
$\mathbb{Z}_{15}$의 $D = \{0, 1, 2, 4, 5, 8, 10\}$은 $(15, 7, 3)$ 차이집합입니다. $n = 4$이고 $p = 2$는 $4$를 나누며 $15$를 나누지 않지만 $2 > 3$이 아닙니다. (4)는 이 경우에 아무것도 말하지 않습니다. 그런데 직접 계산하면
$$
2D = \{0, 2, 4, 8, 10, 1, 5\} = D
$$
이므로 $2$는 승수입니다. (4)의 조건은 승수가 되기 위한 충분조건입니다.
:::

:::example[$p$가 $v$를 나누면 물을 수 없는 것]
$\mathbb{Z}_4^2$([[matrix-over-a-ring|환 위의 행렬]]의 (1)의 덧셈군)이나 $\mathbb{Z}_2^4$의 $(16, 6, 2)$ 차이집합에서는 $n = 4$의 소인수가 $2$뿐이고 $2 \mid 16$입니다. $\gcd(2, 16) \ne 1$이므로 $2$는 정의에서부터 승수가 아닙니다. $\mathbb{Z}_2^4$에서는 $2D = \{0\}$이어서 원소의 개수부터 다릅니다. $\gcd(m, 16) = 1$인 $m$은 홀수이고, $\mathbb{Z}_2^4$에서는 그런 $m$에 대하여 $mD = D$이므로 홀수는 모두 승수입니다.
:::

## 확인 질문

:::check[$(v, k, \lambda)$ 차이집합이 $(37, 9, 2)$이면 (4)가 알려 주는 승수는 무엇입니까?]
$n = 7$이므로 $p = 7$입니다. $7 \nmid 37$이고 $7 > 2$이므로 $7$은 승수이고, (1)에 의해 $7^2 = 49 \equiv 12$, $7^3 \equiv 10 \pmod{37}$과 합동인 정수도 승수입니다.
:::

:::check[$(v, k, 1)$ 차이집합에서 (4)의 가정 $p > \lambda$는 언제 성립합니까?]
소수는 $1$보다 크므로 언제나 성립합니다. $p \mid n$이면 $p \nmid v$도 저절로 성립합니다. $v = k^2 - n = (n + 1)^2 - n = n(n + 1) + 1$을 $n$의 소인수로 나눈 나머지는 $1$이기 때문입니다. 따라서 $\lambda = 1$이면 $n$의 소인수가 모두 승수입니다.
:::
