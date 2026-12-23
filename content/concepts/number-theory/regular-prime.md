---
title: 정칙 소수
title_en: Regular Primes
aliases: [정규 소수, 쿰머의 정칙 소수, 비정칙 소수, regular prime, irregular prime, Kummer regular prime]
kind: definition
field: number-theory
msc: ["11R18", "11R29"]
level: undergrad
summary: "홀수인 소수 p 가 정칙 소수라는 것은 p 번째 원분체의 류수가 p 로 나누어떨어지지 않는다는 것이다. 이것은 p제곱이 주 아이디얼인 아이디얼이 스스로 주 아이디얼이라는 것과 같고, 그때 쌍마다 서로소인 원소들의 곱이 p제곱이면 각 원소는 가역원과 p제곱의 곱이다. 3, 5, 7, 11 은 정칙 소수이다."
requires: [roots-of-unity, cyclotomic-field, ring-of-integers-of-a-number-field, units-of-a-number-field, class-group-of-a-number-field, ideal, product-of-finitely-many-ideals, comaximal-ideals, order-of-an-element, prime-number, cauchy-theorem, factorization-into-prime-ideals, divisibility-in-integral-domains, class-numbers-of-small-cyclotomic-fields, class-group-of-q-sqrt-minus-5, units-of-prime-cyclotomic-fields, ring-of-integers-of-cyclotomic-field]
proof: full
sources:
  - ref: best-et-al-flt-regular-primes
    loc: "1절 Introduction 의 Theorem 1 바로 뒤 문단 pp.36:1–36:2; 3절 About the proof of case I, is_regular_number 와 is_regular_prime pp.36:5–36:6; 5절 Future work p.36:7"
    checked: original
    note: "p.36:1 이 'regular means that p does not divide the class number of the cyclotomic field Q(ζ_p)' 라고 정한다. 이 항목의 정의와 같다. 출처는 소수 2 에도 이 말을 쓰고(p.36:5), 이 항목은 홀수인 소수에만 쓴다. 직관에 적은 100 보다 작은 정칙이 아닌 소수, 정칙 소수의 비율에 대한 예상, 정칙 소수가 무한히 많다는 증명이 없다는 것은 p.36:2 의 말이다. p.36:7 은 베르누이 수의 분자로 하는 다른 정의를 말하고, 두 정의가 동치라는 것의 증명은 앞으로 할 일로 남긴다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "1장 Motivation for Algebraic Number Theory: Fermat's Last Theorem p.6; 12장 Ideal-Class Group and the Class Number, Definitions p.66, 류수 1 과 유일 인수분해의 동치 p.69, Corollary 73 p.70"
    checked: original
    note: "p.6 은 소수 p 번째 원분체의 정수환이 유일 인수분해 정역인 p 를 묻고, 답이 19 이하인 모든 p 이며 다른 것은 없다고 증명 없이 적는다. p = 23 에서 유일 인수분해 정역이 아니라는 것은 쿰머가 증명했다고 적는다. 직관의 23 이야기는 이 말과 Best 외의 p.36:2 를 함께 읽은 것이다. p.66 이 류수의 정의이다. Corollary 73 은 홀수인 소수 p 에서 p 번째 원분체의 류수가 1 인 것이 정확히 p 가 19 이하일 때라는 것을 증명 없이 적는다. (3)이 드는 3, 5, 7, 11 이 이 범위에 든다. (3)의 첫 문장은 류수가 1 이면 정칙이라는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\omega_p$는 [[roots-of-unity|1 의 n제곱근]], $p$번째 원분체 $\iota(\mathbb{Q})(\omega_p)$는 [[cyclotomic-field|원분체]], 정수환 $\mathcal{O}_E$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 가역원군 $\mathcal{O}_E^{\times}$는 [[units-of-a-number-field|수체의 정수환의 가역원]]의 것이다. 류군 $\operatorname{Cl}_E$와 류수 $|\operatorname{Cl}_E|$는 [[class-group-of-a-number-field|수체의 아이디얼 류군]]의 것이고, 주 아이디얼은 [[ideal|아이디얼]], 아이디얼의 거듭제곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]], 두 아이디얼이 서로소라는 것과 아이디얼의 열이 쌍마다 서로소라는 것은 [[comaximal-ideals|서로소인 아이디얼]]의 것이다. 원소의 위수는 [[order-of-an-element|원소의 위수]]의 것이다.

**정의.** $p$가 홀수인 [[prime-number|소수]]이고 $E = \iota(\mathbb{Q})(\omega_p)$라 하자. $p$가 **정칙 소수**(regular prime)인 것은 정확히 $p \nmid |\operatorname{Cl}_E|$일 때이다. "정칙 소수"는 한 덩어리의 이름이다.

다음이 성립한다. 아래에서 $p$는 홀수인 소수이고 $E = \iota(\mathbb{Q})(\omega_p)$이다.

1. ($p$제곱이 주 아이디얼인 아이디얼) 다음 세 조건은 서로 동치이다.
   - (가) $p$는 정칙 소수이다.
   - (나) $J$가 $\{0\}$이 아닌 $\mathcal{O}_E$의 아이디얼이고 $J^p$이 주 아이디얼이면 $J$는 주 아이디얼이다.
   - (다) $\operatorname{Cl}_E$에는 위수가 $p$인 원소가 없다.
2. (곱이 $p$제곱인 원소들) $p$가 정칙 소수라 하자. $r$이 자연수이고 $\alpha_1, \dots, \alpha_r$이 $0$이 아닌 $\mathcal{O}_E$의 원소의 열이며 아이디얼의 열 $\alpha_1\mathcal{O}_E, \dots, \alpha_r\mathcal{O}_E$가 쌍마다 서로소라 하자. $v \in \mathcal{O}_E^{\times}$와 $\gamma \in \mathcal{O}_E$가 있어
   $$
   \alpha_1 \cdots \alpha_r = v\gamma^p
   $$
   이면, 모든 $i$에서 $\alpha_i = u_i\beta_i^{\,p}$인 $u_i \in \mathcal{O}_E^{\times}$와 $\beta_i \in \mathcal{O}_E$가 있다.
3. (류수가 $1$일 때) $|\operatorname{Cl}_E| = 1$이면 $p$는 정칙 소수이다. 특히 $3$, $5$, $7$, $11$은 정칙 소수이다.
:::

:::english
The numbers $\omega_p$, cyclotomic fields, rings of integers, unit groups, the class group $\operatorname{Cl}_E$ and the class number $|\operatorname{Cl}_E|$, powers of ideals, coprime and pairwise coprime ideals, and orders of elements are as in the corresponding entries.

**Definition.** Let $p$ be an odd prime and $E = \iota(\mathbb{Q})(\omega_p)$. The prime $p$ is a **regular prime** exactly when $p \nmid |\operatorname{Cl}_E|$. The phrase "regular prime" is used as a single name.

The following hold. Below $p$ is an odd prime and $E = \iota(\mathbb{Q})(\omega_p)$.

1. (Ideals whose $p$th power is principal) The following three conditions are equivalent.
   - (a) $p$ is a regular prime.
   - (b) If $J$ is a nonzero ideal of $\mathcal{O}_E$ and $J^p$ is principal, then $J$ is principal.
   - (c) $\operatorname{Cl}_E$ has no element of order $p$.
2. (Elements whose product is a $p$th power) Let $p$ be a regular prime. Let $r$ be a positive integer and let $\alpha_1, \dots, \alpha_r$ be a sequence of nonzero elements of $\mathcal{O}_E$ such that the ideals $\alpha_1\mathcal{O}_E, \dots, \alpha_r\mathcal{O}_E$ are pairwise coprime. If
   $$
   \alpha_1 \cdots \alpha_r = v\gamma^p
   $$
   for some $v \in \mathcal{O}_E^{\times}$ and $\gamma \in \mathcal{O}_E$, then for every $i$ there are $u_i \in \mathcal{O}_E^{\times}$ and $\beta_i \in \mathcal{O}_E$ with $\alpha_i = u_i\beta_i^{\,p}$.
3. (Class number one) If $|\operatorname{Cl}_E| = 1$, then $p$ is a regular prime. In particular $3$, $5$, $7$, and $11$ are regular primes.
:::

## 직관

정수에서는 서로소인 두 수의 곱이 $p$제곱이면 두 수가 저마다 부호를 빼고 $p$제곱입니다. 원분체의 정수환에서도 이 말을 쓰고 싶지만, 원소의 유일 인수분해가 깨질 수 있어 그대로는 쓸 수 없습니다.

아이디얼로 옮기면 절반은 살아납니다. 아이디얼은 언제나 유일하게 분해되므로, 쌍마다 서로소인 아이디얼들의 곱이 어떤 아이디얼의 $p$제곱이면 저마다 $p$제곱입니다. 그러나 $\alpha\mathcal{O}_E = J^p$에서 멈춥니다. $J$가 주 아이디얼 $\beta\mathcal{O}_E$라야 $\alpha$가 가역원과 $\beta^p$의 곱이라고 말할 수 있습니다.

여기서 류군이 답을 줍니다. $J^p$이 주 아이디얼이라는 것은 류 $[J]$를 $p$제곱하면 항등원이라는 뜻입니다. 류군에 위수가 $p$인 원소가 없으면 $[J]$가 이미 항등원입니다. 정칙 소수는 바로 이 마지막 걸음이 되는 소수입니다. 유일 인수분해가 모두 되살아나기를 바라는 것이 아니라 $p$제곱에 관한 말 하나만 되살아나기를 바라는 것이므로, 류수가 $1$이라는 조건보다 약합니다.

어떤 소수가 정칙 소수인지에 대해 이 항목이 증명하는 것은 $3$, $5$, $7$, $11$이 정칙 소수라는 것뿐입니다. 출처 Best 외는 $100$보다 작은 소수 가운데 정칙이 아닌 것이 $37$, $59$, $67$뿐이라고 적습니다. 또 그 논문이 나온 2023년에 정칙 소수가 무한히 많다는 증명은 없었고, 소수의 약 $60\%$가 정칙일 것으로 예상한다고 적습니다. 출처 Wright 에 따르면 $23$번째 원분체의 정수환은 유일 인수분해 정역이 아닙니다. 두 출처를 함께 읽으면 $23$은 류수가 $1$이 아닌 정칙 소수입니다. 이 문단에서 출처의 말로 적은 것은 이 사이트가 증명하지 않고, 쓰지도 않습니다.

## 증명

:::idea
(1)은 유한 아벨군 $\operatorname{Cl}_E$의 이야기이다. 코시 정리에 의해 $p$가 군의 원소의 개수를 나누는 것은 위수가 $p$인 원소가 있다는 것과 같다. (2)는 아이디얼의 유일 인수분해로 $J^p$ 꼴을 얻은 다음 (1)을 쓴다.
:::

:::hint
$[J]^p = [J^p]$이다. $J^p$이 주 아이디얼이면 $[J]$의 위수는 얼마일 수 있을까?
:::

:::hint
$\alpha\mathcal{O}_E = \beta^p\mathcal{O}_E$이면 $\alpha$와 $\beta^p$은 어떤 관계일까?
:::

:::proof
$c = |\operatorname{Cl}_E|$라 하자.

**(1)** (가)이면 (나)이다. $p \nmid c$이고 $p$가 소수이므로 $p$와 $c$의 양의 공약수는 $1$뿐이다. 곧 $p$와 $c$는 서로소이다. 따라서 (나)는 수체의 아이디얼 류군의 (6)을 $k = p$에 쓴 것이다.

(나)이면 (다)이다. 위수가 $p$인 $\operatorname{Cl}_E$의 원소가 있다고 하고, 그것을 $[J]$로 쓰자. $J$는 $\{0\}$이 아닌 아이디얼이다. 수체의 아이디얼 류군의 (4)에 의해 $[J^p] = [J]^p$은 항등원이므로, 그 항목의 (2)에 의해 $J^p$은 주 아이디얼이다. (나)에 의해 $J$가 주 아이디얼이고 $[J]$는 항등원이다. 항등원의 위수는 $1$이므로 모순이다.

(다)이면 (가)이다. $p \mid c$이면 [[cauchy-theorem|코시 정리]]의 (1)에 의해 유한군 $\operatorname{Cl}_E$에 위수가 $p$인 원소가 있다. (다)이면 그런 원소가 없으므로 $p \nmid c$이다.

**(2)** $\alpha_1, \dots, \alpha_r$이 모두 $0$이 아니고 $\mathcal{O}_E$는 정역이므로 $\gamma \ne 0$이다. $I_i = \alpha_i\mathcal{O}_E$로 두자. $v$가 가역원이므로 $v\gamma^p\mathcal{O}_E = \gamma^p\mathcal{O}_E$이고, 아이디얼의 유한 곱과 거듭제곱의 (7)과 (8)의 (iv)에 의해
$$
\begin{aligned}
I_1 \cdots I_r &= (\alpha_1 \cdots \alpha_r)\mathcal{O}_E \\
&= (\gamma\mathcal{O}_E)^p
\end{aligned}
$$
이다. $I_1, \dots, I_r$은 쌍마다 서로소이므로 [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (6)에 의해 모든 $i$에서 $I_i = J_i^{\,p}$인 아이디얼 $J_i$가 있다. $I_i \ne \{0\}$이므로 $J_i \ne \{0\}$이다. $J_i^{\,p} = \alpha_i\mathcal{O}_E$는 주 아이디얼이므로 (1)의 (나)에 의해 $J_i = \beta_i\mathcal{O}_E$인 $\beta_i \in \mathcal{O}_E$가 있다. 따라서
$$
\alpha_i\mathcal{O}_E = (\beta_i\mathcal{O}_E)^p = \beta_i^{\,p}\mathcal{O}_E
$$
이고, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)에 의해 $\alpha_i$와 $\beta_i^{\,p}$은 연관원이다. 곧 $\alpha_i = u_i\beta_i^{\,p}$인 $u_i \in \mathcal{O}_E^{\times}$가 있다.

**(3)** $p \ge 3$이므로 $p \nmid 1$이고 첫 문장이 성립한다. $p$가 $3$, $5$, $7$, $11$이면 차례로 [[class-numbers-of-small-cyclotomic-fields|작은 원분체의 류수]]의 (1), (2), (3), (4)의 (iv)에 의해 $|\operatorname{Cl}_E| = 1$이다.
:::

## 예시와 반례

:::example[p 가 3 일 때 (2)를 손으로 확인하기]
$p = 3$이고 $\omega = \omega_3$이라 합시다. $\alpha_1 = 3 + \omega$와 $\alpha_2 = 2 - \omega$는 서로 켤레복소수이고 $\alpha_1\alpha_2 = 7$입니다. 두 원소의 합 $5$와 곱 $7$이 아이디얼 $\alpha_1\mathcal{O}_E + \alpha_2\mathcal{O}_E$에 속하고 $3 \cdot 5 - 2 \cdot 7 = 1$이므로, 두 주 아이디얼은 서로소입니다. 이제 $\alpha_1^3 = 19 + 18\omega$와 $\alpha_2^3 = 1 - 18\omega$를 봅시다. 둘의 곱은 $7^3 = 343$이고 두 주 아이디얼은 서로소입니다. 곱이 세제곱이고, 인수도 저마다 세제곱입니다. $\alpha_1^3$에 가역원 $\omega$를 곱하면 $-18 + \omega$이고, $\alpha_2^3$에 $\omega^2$을 곱하면 $-19 - \omega$입니다. 이 둘도 곱이 $343$이지만 겉모습에서 세제곱을 알아보기는 더 어렵습니다. (2)의 $u_i$는 이런 가역원입니다.
:::

:::counterexample[서로소가 아닌 두 원소 λ 와 λ²]
(2)에서 쌍마다 서로소라는 가정을 빼면 결론이 성립하지 않을 수 있습니다. $p = 3$이고 $\lambda = 1 - \omega_3$이라 합시다. $\lambda \cdot \lambda^2 = \lambda^3$은 세제곱입니다. 그러나 $\lambda = u\beta^3$이면 노름을 비교해 $3 = |\operatorname{Nm}_E(\beta)|^3$이어야 하는데, 세제곱이 $3$인 자연수는 없습니다.
:::

:::counterexample[류수가 지수로 나누어떨어지는 이차 수체]
(1)의 (나)와 같은 말은 다른 수체와 다른 지수에서 거짓일 수 있습니다. [[class-group-of-q-sqrt-minus-5|√−5 를 붙인 정수환의 류군]]에서 $K = \iota(\mathbb{Q})(\sqrt{-5})$의 류수는 $2$이고, 아이디얼 $P = \iota(2)\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$의 제곱은 주 아이디얼 $\iota(2)\mathcal{O}_K$이지만 $P$는 주 아이디얼이 아닙니다. 지수 $2$가 류수를 나누기 때문입니다. 정칙 소수는 $p$번째 원분체와 지수 $p$에서 이런 일이 없는 소수입니다.
:::

## 확인 질문

:::check[류수가 12 인 원분체가 있다면 어떤 홀수인 소수 p 가 문제가 될까요?]
$12$의 홀수인 소인수는 $3$뿐입니다. 그러나 정의는 $p$번째 원분체의 류수를 같은 $p$로 나누는 것이므로, $p \ne 3$인 $p$번째 원분체의 류수가 $12$라면 $p$는 정칙 소수입니다. $3$번째 원분체의 류수는 $1$이므로 $3$도 문제가 되지 않습니다.
:::

:::check[p 가 정칙 소수이고 J 의 p제곱의 제곱이 주 아이디얼이면 J 는 주 아이디얼일까요?]
그렇다고 말할 수 없습니다. $(J^2)^p$이 주 아이디얼이므로 (1)의 (나)에 의해 $J^2$은 주 아이디얼입니다. $J$까지 가려면 류군에 위수가 $2$인 원소가 없어야 하는데, 정칙 소수라는 가정은 $2$에 대해 아무것도 말하지 않습니다.
:::

:::check[(2)에서 α 들 앞에 가역원이 붙는 것을 피할 수 있을까요?]
없습니다. $\omega = \omega_p$라 합시다. $r = 1$이고 $\alpha_1 = \omega$, $v = \omega$, $\gamma = 1$이면 가정이 성립하지만 $\omega$는 $\mathcal{O}_E$의 원소의 $p$제곱이 아닙니다. [[units-of-prime-cyclotomic-fields|p 번째 원분체의 가역원]]의 (4)의 (i)에 의해 $p$제곱은 법 $p$로 정수와 같은데, [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]의 (6)의 (ii)에 의해 $\omega$는 어떤 정수와도 법 $p$로 같지 않기 때문입니다. 아이디얼은 연관원을 구별하지 않으므로 아이디얼로 얻은 결론에는 가역원만큼의 차이가 남습니다.
:::
