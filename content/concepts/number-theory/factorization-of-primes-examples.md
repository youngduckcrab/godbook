---
title: 삼차체에서 소수를 분해한 예
title_en: Factoring Primes in Two Cubic Fields
aliases: [세제곱근 2를 붙인 체에서 소수의 분해, 삼차체의 소수 분해, factoring primes in pure cubic fields, examples of prime decomposition]
kind: proposition
field: number-theory
msc: ["11R16", "11R04"]
level: undergrad
summary: "차수가 3 인 수체에서 소수의 분해는 다섯 꼴 가운데 하나이고, 두 삼차체에서 다섯 꼴이 모두 나타난다. X³ − 2 의 근을 붙인 체에서는 2 와 3 이 한 소 아이디얼의 세제곱이고, X³ − X − 1 의 근을 붙인 체에서는 23 이 분기 지수가 1 과 2 인 두 소 아이디얼로 분해된다."
requires: [number-field, ring-of-integers-of-a-number-field, norm-of-an-ideal, norm-and-trace-in-a-number-field, primes-above-a-rational-prime, dedekind-factorization-theorem, ramified-primes-and-discriminant, integral-basis-of-cubic-fields, splitting-fields-in-complex-numbers, evaluation-homomorphism, irreducible-polynomial, factor-theorem-for-polynomials, prime-number]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "9.2.2소절 The Cube Root of Two, p.103; 20장 Exercises, 연습문제 22 p.204"
    checked: original
    note: "출처는 세제곱근 2 를 붙인 체에서 2 와 5 의 분해를 적고, 갈루아가 아닌 체에서는 fᵢ 가 모두 같지 않을 수 있다는 예로 든다. (2)의 (i)과 (iii)이 같은 분해이고, 5 를 법으로 한 인수분해의 표기만 다르다(출처는 일차 인수를 x + 2 로 쓴다). 연습문제 22 는 같은 체에서 2, 3, 5 를 분해하라는 문제이고, (2)의 (i), (ii), (iii)이 그 답이다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장의 문제 절, alg-NT/dedekind.tex:718–722; Ramification theory 장, Example [Factoring 5 in a Galois/non-Galois extension] alg-NT/ramification.tex:257–267; The Frobenius element 장, Frobenius elements control factorization 절 alg-NT/frobenius.tex:641–677"
    checked: original
    note: "세제곱근 2 를 붙인 체에서 5 의 분해를 구하라는 문제이다. (2)의 (iii)이 그 답이다. ramification.tex 와 frobenius.tex 의 예도 같은 분해를 적는다. frobenius.tex:641–654 의 정리는 분기하지 않는 소수의 분해의 꼴과 최소다항식의 법 p 인수분해의 꼴이 같다고 진술하고, 예시 '근의 개수로 꼴 읽기'가 삼차식에서 이것을 읽는 법이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수는 [[number-field|수체]]의 것이고, 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 것이다. $e_P$, $f_P$, 아래의 소수, "분기한다", "완전히 갈라진다"는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 것이다. $\iota$와 $g^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. $K$가 수체이고 $\gamma \in \mathcal{O}_K$이며 $p$가 [[prime-number|소수]], $r$이 정수일 때 아이디얼
$$
\iota(p)\mathcal{O}_K + (\gamma - \iota(r))\mathcal{O}_K
$$
를 이 항목에서 $P_{p,r}$로 쓴다.

1. (다섯 꼴) $K$가 차수가 $3$인 수체이고 $p$가 소수이면 $\iota(p)\mathcal{O}_K$의 분해는 다음 다섯 꼴 가운데 정확히 하나이다. $P$, $Q$, $R$은 서로 다른 소 아이디얼이다.
   - (가) $PQR$이고 $f_P = f_Q = f_R = 1$이다.
   - (나) $PQ$이고 $f_P = 1$, $f_Q = 2$이다.
   - (다) $P$이고 $f_P = 3$이다.
   - (라) $PQ^2$이고 $f_P = f_Q = 1$이다.
   - (마) $P^3$이고 $f_P = 1$이다.

   $p$가 분기하는 것은 정확히 (라)나 (마)일 때이고, 완전히 갈라지는 것은 정확히 (가)일 때이다.
2. (세제곱근 $2$) 복소수 $\gamma$가 $X^3 - 2$를 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자. $K$에서 분기하는 소수는 $2$와 $3$뿐이고 다음이 성립한다.
   - (i) $\iota(2)\mathcal{O}_K = (\gamma\mathcal{O}_K)^3$이고 꼴은 (마)이다.
   - (ii) $\iota(3)\mathcal{O}_K = \bigl((\gamma + 1)\mathcal{O}_K\bigr)^3$이고 꼴은 (마)이다.
   - (iii) $\iota(5)\mathcal{O}_K = P_{5,3}\,Q$이고 꼴은 (나)이다. 여기서 $Q = \iota(5)\mathcal{O}_K + (\gamma^2 + \iota(3)\gamma + \iota(4))\mathcal{O}_K$이다.
   - (iv) $\iota(7)\mathcal{O}_K$는 소 아이디얼이고 꼴은 (다)이다.
   - (v) $\iota(31)\mathcal{O}_K = P_{31,4}\,P_{31,7}\,P_{31,20}$이고 꼴은 (가)이다.
3. ($X^3 - X - 1$) 복소수 $\gamma$가 $X^3 - X - 1$을 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자. $K$에서 분기하는 소수는 $23$뿐이고 다음이 성립한다.
   - (i) $\iota(2)\mathcal{O}_K$와 $\iota(3)\mathcal{O}_K$는 소 아이디얼이고 꼴은 (다)이다.
   - (ii) $\iota(5)\mathcal{O}_K = P_{5,2}\,Q$이고 꼴은 (나)이다. 여기서 $Q = \iota(5)\mathcal{O}_K + (\gamma^2 + \iota(2)\gamma + \iota(3))\mathcal{O}_K$이다.
   - (iii) $\iota(23)\mathcal{O}_K = P_{23,3}\,(P_{23,10})^2$이고 꼴은 (라)이다.
   - (iv) $\iota(59)\mathcal{O}_K = P_{59,4}\,P_{59,13}\,P_{59,42}$이고 꼴은 (가)이다.
:::

:::english
Number fields, the ring of integers $\mathcal{O}_K$, the numbers $e_P$ and $f_P$, the prime below a prime ideal, ramification, complete splitting, $\iota$ and $g^{\iota}$ are as in the corresponding entries. In this entry, for a number field $K$, $\gamma \in \mathcal{O}_K$, a prime number $p$ and an integer $r$, write $P_{p,r}$ for the ideal
$$
\iota(p)\mathcal{O}_K + (\gamma - \iota(r))\mathcal{O}_K.
$$

1. (Five shapes) If $K$ is a number field of degree $3$ and $p$ is a prime number, the factorization of $\iota(p)\mathcal{O}_K$ has exactly one of the following five shapes, where $P$, $Q$, $R$ are distinct prime ideals.
   - (a) $PQR$ with $f_P = f_Q = f_R = 1$.
   - (b) $PQ$ with $f_P = 1$, $f_Q = 2$.
   - (c) $P$ with $f_P = 3$.
   - (d) $PQ^2$ with $f_P = f_Q = 1$.
   - (e) $P^3$ with $f_P = 1$.

   The prime $p$ ramifies exactly in shapes (d) and (e), and splits completely exactly in shape (a).
2. (Cube root of $2$) Let the complex number $\gamma$ be a root of the polynomial $X^3 - 2$ moved into $\mathbb{C}$ and $K = \iota(\mathbb{Q})(\gamma)$. The primes that ramify in $K$ are $2$ and $3$ only, and the following hold.
   - (i) $\iota(2)\mathcal{O}_K = (\gamma\mathcal{O}_K)^3$, of shape (e).
   - (ii) $\iota(3)\mathcal{O}_K = \bigl((\gamma + 1)\mathcal{O}_K\bigr)^3$, of shape (e).
   - (iii) $\iota(5)\mathcal{O}_K = P_{5,3}\,Q$ with $Q = \iota(5)\mathcal{O}_K + (\gamma^2 + \iota(3)\gamma + \iota(4))\mathcal{O}_K$, of shape (b).
   - (iv) $\iota(7)\mathcal{O}_K$ is a prime ideal, of shape (c).
   - (v) $\iota(31)\mathcal{O}_K = P_{31,4}\,P_{31,7}\,P_{31,20}$, of shape (a).
3. ($X^3 - X - 1$) Let the complex number $\gamma$ be a root of the polynomial $X^3 - X - 1$ moved into $\mathbb{C}$ and $K = \iota(\mathbb{Q})(\gamma)$. The only prime that ramifies in $K$ is $23$, and the following hold.
   - (i) $\iota(2)\mathcal{O}_K$ and $\iota(3)\mathcal{O}_K$ are prime ideals, of shape (c).
   - (ii) $\iota(5)\mathcal{O}_K = P_{5,2}\,Q$ with $Q = \iota(5)\mathcal{O}_K + (\gamma^2 + \iota(2)\gamma + \iota(3))\mathcal{O}_K$, of shape (b).
   - (iii) $\iota(23)\mathcal{O}_K = P_{23,3}\,(P_{23,10})^2$, of shape (d).
   - (iv) $\iota(59)\mathcal{O}_K = P_{59,4}\,P_{59,13}\,P_{59,42}$, of shape (a).
:::

## 직관

앞의 정리들은 소수의 분해를 유한한 계산으로 바꾸어 놓았습니다. 최소다항식 하나를 법 $p$로 인수분해하면 됩니다. 이 항목은 그 계산을 두 삼차식에서 실제로 해 본 것입니다. 삼차식은 근만 찾으면 인수분해가 끝나므로, $0$부터 $p - 1$까지 넣어 보는 것으로 충분합니다.

이차 수체와 견주어 새로운 것은 (나)와 (라)입니다. 한 소수 위에 크기가 다른 조각이 함께 있거나, 되풀이되는 조각과 되풀이되지 않는 조각이 함께 있습니다. 체를 자기 자신으로 옮기는 자기동형은 조각의 크기와 되풀이되는 횟수를 바꾸지 않으므로, 이런 두 조각은 자기동형으로 서로 옮겨지지 않습니다.

어떤 소수가 분기하는지는 판별식만 보면 압니다. 나머지 소수가 (가), (나), (다) 가운데 어느 꼴인지는 소수마다 계산해야 합니다.

## 증명

:::idea
두 체에서 모두 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이므로 모든 소수에 데데킨트의 분해 정리를 쓸 수 있다. 삼차식과 이차식은 근이 없으면 기약이다.
:::

:::hint
$X^3 - 2$를 법 $3$으로 보면 $(X + 1)^3$이다.
:::

:::proof
**(1)** 수체의 정수환에서 소수의 분해의 (4)에 의해 자연수 $e_{P_i} f_{P_i}$의 합이 $3$이다. 자연수의 합으로 $3$을 쓰는 방법은 차례를 무시하면 $1 + 1 + 1$, $1 + 2$, $3$이고, $ef = 1$이면 $(e, f) = (1, 1)$, $ef = 2$이면 $(1, 2)$나 $(2, 1)$, $ef = 3$이면 $(1, 3)$이나 $(3, 1)$이다. 이것이 차례로 (가), (나)와 (라), (다)와 (마)이다. 끝 문장은 두 말의 정의이다.

**(2)와 (3)의 공통 부분** [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (3)과 (2)에 의해 $K$는 차수가 $3$인 수체이고 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이며 $\Delta_K$는 차례로 $-108 = -2^2 \cdot 3^3$과 $-23$이다. $23$은 소수이다. 따라서 [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]의 (4)에 의해 분기하는 소수는 차례로 $2$와 $3$뿐, $23$뿐이다. 모든 소수 $p$에 [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기]]를 쓸 수 있다. $\mathbb{Z}_p$ 위의 차수가 $2$나 $3$인 다항식은 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $\mathbb{Z}_p$에 근이 없으면 기약이다. $\mathbb{Z}_p[X]$에서 정수 계수로 적은 식은 법 $p$로 줄인 것을 뜻한다.

**(2)** $g = X^3 - 2$이다.

(i) $\mathbb{Z}_2[X]$에서 $g = X^3$이므로 $\iota(2)\mathcal{O}_K = P^3$, $P = \iota(2)\mathcal{O}_K + \gamma\mathcal{O}_K$이다. $\iota(2) = \gamma^3 \in \gamma\mathcal{O}_K$이므로 $P = \gamma\mathcal{O}_K$이다.

(ii) $\mathbb{Z}_3[X]$에서 $(X + 1)^3 = X^3 + 1 = X^3 - 2$이므로 $\iota(3)\mathcal{O}_K = P^3$, $P = \iota(3)\mathcal{O}_K + (\gamma + 1)\mathcal{O}_K$이다. $(\gamma + 1)(\gamma^2 - \gamma + 1) = \gamma^3 + 1 = \iota(3)$이므로 $\iota(3) \in (\gamma + 1)\mathcal{O}_K$이고 $P = (\gamma + 1)\mathcal{O}_K$이다.

(iii) $(X - 3)(X^2 + 3X + 4) = X^3 - 5X - 12$이고 이것은 $\mathbb{Z}_5[X]$에서 $X^3 - 2$이다. $X^2 + 3X + 4$의 $0, 1, 2, 3, 4$에서의 값은 $4, 8, 14, 22, 32$이고 어느 것도 $5$의 배수가 아니므로 이 이차식은 기약이다.

(iv) $r = 0, 1, \dots, 6$에서 $r^3$을 $7$로 나눈 나머지는 $0, 1, 1, 6, 1, 6, 6$이고 $2$는 없다. 따라서 $g$는 $\mathbb{Z}_7$ 위에서 기약이다.

(v) $4^3 - 2 = 62 = 31 \cdot 2$, $7^3 - 2 = 341 = 31 \cdot 11$, $20^3 - 2 = 7998 = 31 \cdot 258$이다. 따라서 $[4]$, $[7]$, $[20]$은 $\mathbb{Z}_{31}$에서 $g$의 서로 다른 세 근이고, 최소다항식으로 소수를 분해하기의 (4)의 (ii)와 (iv)에서 주장이 나온다.

**(3)** $g = X^3 - X - 1$이다.

(i) $r = 0, 1$에서 $r^3 - r$은 짝수이고 $r = 0, 1, 2$에서 $r^3 - r$은 $3$의 배수이다. 그러므로 $g(r)$은 $2$로도 $3$으로도 나누어떨어지지 않고, $g$는 $\mathbb{Z}_2$ 위에서도 $\mathbb{Z}_3$ 위에서도 기약이다.

(ii) $(X - 2)(X^2 + 2X + 3) = X^3 - X - 6$이고 이것은 $\mathbb{Z}_5[X]$에서 $g$이다. $X^2 + 2X + 3$의 $0, 1, 2, 3, 4$에서의 값은 $3, 6, 11, 18, 27$이고 어느 것도 $5$의 배수가 아니므로 이 이차식은 기약이다.

(iii) $(X - 3)(X - 10)^2 = X^3 - 23X^2 + 160X - 300$이고 $160 = 23 \cdot 7 - 1$, $300 = 23 \cdot 13 + 1$이므로 이것은 $\mathbb{Z}_{23}[X]$에서 $X^3 - X - 1$이다.

(iv) $4^3 - 4 - 1 = 59$, $13^3 - 13 - 1 = 2183 = 59 \cdot 37$, $42^3 - 42 - 1 = 74045 = 59 \cdot 1255$이고 $59$는 소수이다. (2)의 (v)와 같이 주장이 나온다.
:::

## 예시와 반례

:::example[근의 개수로 꼴 읽기]
두 체에서 분기하지 않는 소수 $p$의 꼴은 $g$가 $\mathbb{Z}_p$에서 갖는 근의 개수로 정해집니다. 근이 셋이면 (가), 하나이면 (나), 없으면 (다)입니다. 근이 정확히 둘일 수는 없습니다. 근 둘을 빼내면 남는 인수도 일차식이어서 셋째 근을 주기 때문입니다. 그것이 앞의 근과 같으면 $p$는 분기합니다.
:::

:::example[17에서의 세제곱근 2]
(2)의 체에서 $17$을 봅시다. $8^3 = 512 = 17 \cdot 30 + 2$이므로 $[8]$은 근입니다. $(X - 8)(X^2 + 8X + 64) = X^3 - 512$이고, 이차 인수는 법 $17$로 $X^2 + 8X + 13 = (X + 4)^2 - 3$입니다. 법 $17$로 제곱은 $0, 1, 4, 9, 16, 8, 2, 15, 13$뿐이고 $3$은 없으므로 이차 인수는 기약이고 꼴은 (나)입니다.
:::

:::counterexample[분기 지수가 모두 같다고 짐작하면]
이차 수체에서는 한 소수 위의 소 아이디얼의 분기 지수가 언제나 같았습니다. (3)의 (iii)은 그렇지 않은 예입니다. $23$ 위의 두 소 아이디얼 가운데 $P_{23,3}$의 분기 지수는 $1$이고 $P_{23,10}$의 분기 지수는 $2$입니다. "$23$이 $K$에서 분기한다"는 말은 $23$ 위의 소 아이디얼 가운데 분기 지수가 $2$ 이상인 것이 있다는 말일 뿐입니다.
:::

:::counterexample[이차 인수의 근을 확인하지 않으면]
$\mathbb{Z}_{31}[X]$에서 $X^3 - 2 = (X - 4)(X^2 + 4X + 16)$입니다. 여기서 멈추고 꼴이 (나)라고 하면 틀립니다. 이차 인수는 $7$과 $20$을 근으로 가져 더 인수분해됩니다. 근을 하나 찾은 뒤에는 남은 이차식에 근이 있는지도 보아야 합니다.
:::

## 확인 질문

:::check[(3)의 체에서 $7$의 꼴은 무엇인가?]
$5^3 - 5 - 1 = 119 = 7 \cdot 17$이므로 $[5]$는 근입니다. $(X - 5)(X^2 + 5X + 24) = X^3 - X - 120$이고 법 $7$로 $-120 \equiv -1$이므로 이차 인수는 $X^2 + 5X + 3$입니다. $0$부터 $6$까지 넣은 값은 $3, 9, 17, 27, 39, 53, 69$이고 $7$의 배수가 없으므로 기약입니다. 꼴은 (나)입니다.
:::

:::check[(2)의 체에서 노름이 $6$인 아이디얼은 몇 개인가?]
하나입니다. 노름이 $6 = 2 \cdot 3$인 아이디얼의 소 아이디얼 분해는 노름의 곱셈성에 의해 노름이 $2$인 소 아이디얼 하나와 노름이 $3$인 소 아이디얼 하나로 이루어집니다. (i)과 (ii)에 의해 그런 소 아이디얼은 $\gamma\mathcal{O}_K$와 $(\gamma + 1)\mathcal{O}_K$ 하나씩뿐이므로 그 곱 $\gamma(\gamma + 1)\mathcal{O}_K$가 전부입니다.
:::
