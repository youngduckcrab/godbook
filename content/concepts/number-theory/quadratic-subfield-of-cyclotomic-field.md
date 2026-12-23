---
title: p 번째 원분체 안의 이차 수체
title_en: The Quadratic Subfield of a Prime Cyclotomic Field
aliases: [원분체의 이차 부분체, quadratic subfield of the cyclotomic field, "ℚ(√p*)"]
kind: theorem
field: number-theory
msc: ["11R18", "11R11"]
level: undergrad
summary: "홀수인 소수 p 의 p번째 원분체에 들어 있는 이차 수체는 정확히 하나이고, p 를 4 로 나눈 나머지가 1 이면 √p, 3 이면 √−p 를 붙인 체이다. 원분체의 자기동형 σ_a 는 이 제곱근에 르장드르 기호 (a/p) 를 곱한다."
requires: [cyclotomic-field, galois-group-of-cyclotomic-field, subfields-of-cyclotomic-field-of-prime-order, discriminant-of-cyclotomic-integers, number-field, primes-above-a-rational-prime, frobenius-in-subfields, quadratic-field, squarefree-integer-for-quadratic-fields, discriminant-of-quadratic-field, splitting-of-primes, square-of-gauss-sum, legendre-symbol, legendre-symbol-of-minus-one, euler-criterion, quadratic-residue, prime-number, automorphism-group-of-extension, cyclotomic-field-examples, roots-of-unity, splitting-fields-in-complex-numbers]
proof: full
sources:
  - ref: chen-napkin
    loc: "The Frobenius element 장, Application: Quadratic reciprocity 절, Step 1: Setup 소절 alg-NT/frobenius.tex:391–426; Ramification theory 장, Example [Primes split before remaining inert] alg-NT/ramification.tex:409–437; Bonus: A Bit on Artin Reciprocity 장 alg-NT/artin.tex:780–789"
    checked: original
    note: "지수가 2 인 부분군이 하나뿐이라는 것은 물음으로(396–398행), 그 부분군이 이차잉여인 n 의 σ_n 으로 이루어진다는 것은 설명 없이(399–400행), q* 의 값은 연습문제로(418–424행) 둔다. 연습문제는 부분체에서 분기하는 소수가 큰 체에서도 분기한다는 것을 쓰라고 한다. (1)–(3)이 이 셋이고, (2)의 증명은 그 연습문제의 길이다. 출처의 q 와 q* 가 이 항목의 p 와 p* 이다. ramification.tex 의 예와 artin.tex 의 그림은 5번째 원분체의 이차 부분체가 √5 를 붙인 체임을 쓰고, 예시 '$p = 3$, $5$, $7$의 이차 부분체'의 p = 5 가 그 경우이다."
  - ref: leinster-galois-theory
    loc: "7.1절, Example 7.1.13 (pp.102–103)"
    checked: original
    note: "소수 p 에서 1 + t + ⋯ + t^{p−1} 의 갈루아 군이 위수 p − 1 인 순환군이라고 적는다. 지수가 2 인 부분군이 하나뿐인 까닭이다."
  - ref: stein-elementary-number-theory
    loc: "4.4절 A Proof of Quadratic Reciprocity Using Gauss Sums, Proposition 4.4.5 (진술 p.82, 증명 pp.84–85)"
    checked: original
    note: "복소수 ζ = e^(2πi/p) 의 가우스 합의 제곱이 (−1)^((p−1)/2) p 라는 명제이다. 가우스 합은 p번째 원분체의 원소이므로 이것으로도 원분체에 p* 의 제곱근이 있음을 알 수 있다. 이 항목은 가우스 합을 쓰지 않고 분기하는 소수로 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p$번째 원분체는 [[cyclotomic-field|원분체]], $\sigma_a$와 $\theta_p$는 [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]], 차수가 $2$인 중간체 $K_2$는 [[subfields-of-cyclotomic-field-of-prime-order|소수 p 의 원분체의 중간체]]의 (2), $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]], $\omega_p$는 [[roots-of-unity|1 의 n제곱근]]의 것이다. $\sqrt{d}$와 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$는 [[quadratic-field|이차 수체]], 제곱 인수가 없는 정수는 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]], $\Delta_d$는 [[discriminant-of-quadratic-field|이차 수체의 판별식]]의 것이다. "분기한다"는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]], 르장드르 기호 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]의 것이다.

$p$는 홀수인 [[prime-number|소수]]이고, [[quadratic-residue|이차잉여]]의 (5)에 의해 $p = 2m + 1$인 자연수 $m$이 하나 정해진다. $\omega = \omega_p$이고 $E = \iota(\mathbb{Q})(\omega)$이다. 정수
$$
p^* = (-1)^m p
$$
는 [[square-of-gauss-sum|가우스 합의 제곱]]에서 같은 기호로 쓴 정수이다. 이 항목은 그 이름만 쓰고 가우스 합에 관한 진술은 쓰지 않는다.

1. ($p^*$) $p \equiv 1 \pmod 4$이면 $p^* = p$이고, $p \equiv 3 \pmod 4$이면 $p^* = -p$이다. $p^*$는 $1$이 아닌 제곱 인수가 없는 정수이고 $p^* \equiv 1 \pmod 4$이며 $\Delta_{p^*} = p^*$이다.
2. (이차 부분체) $K_2 = \iota(\mathbb{Q})(\sqrt{p^*})$이다. $d$가 $1$이 아닌 제곱 인수가 없는 정수일 때 $\sqrt{d} \in E$인 것은 정확히 $d = p^*$일 때이다. $K_2$에서 분기하는 소수는 $p$ 하나이고, $[E : K_2] = m$이다.
3. (자기동형의 작용) $a$가 $p \nmid a$인 정수이면
   $$
   \sigma_a(\sqrt{p^*}) = \iota\!\left(\left(\tfrac{a}{p}\right)\right)\sqrt{p^*}
   $$
   이다. 특히 $\sigma_a \in \operatorname{Aut}(E/K_2)$인 것은 정확히 $a$가 법 $p$의 이차잉여일 때이다.
:::

:::english
Here the $p$th cyclotomic field, $\sigma_a$, $\theta_p$, the intermediate field $K_2$ of degree $2$, $\iota(\mathbb{Q})$, $\omega_p$, $\sqrt{d}$ and quadratic fields, squarefree integers, $\Delta_d$, ramification and the Legendre symbol $\left(\frac{a}{p}\right)$ are as in the corresponding entries.

Let $p$ be an odd prime, and let $m$ be the natural number with $p = 2m + 1$. Let $\omega = \omega_p$ and $E = \iota(\mathbb{Q})(\omega)$. The integer
$$
p^* = (-1)^m p
$$
is the integer denoted by the same symbol in the entry on the square of a Gauss sum. The present entry uses only that name and none of the statements about Gauss sums.

1. (The integer $p^*$) If $p \equiv 1 \pmod 4$, then $p^* = p$; if $p \equiv 3 \pmod 4$, then $p^* = -p$. The integer $p^*$ is squarefree and different from $1$, and $p^* \equiv 1 \pmod 4$ and $\Delta_{p^*} = p^*$.
2. (The quadratic subfield) $K_2 = \iota(\mathbb{Q})(\sqrt{p^*})$. For a squarefree integer $d$ other than $1$, $\sqrt{d} \in E$ if and only if $d = p^*$. The only prime that ramifies in $K_2$ is $p$, and $[E : K_2] = m$.
3. (Action of the automorphisms) If $a$ is an integer with $p \nmid a$, then
   $$
   \sigma_a(\sqrt{p^*}) = \iota\!\left(\left(\tfrac{a}{p}\right)\right)\sqrt{p^*} .
   $$
   In particular, $\sigma_a \in \operatorname{Aut}(E/K_2)$ if and only if $a$ is a quadratic residue modulo $p$.
:::

## 직관

$p$번째 원분체에는 차수가 $2$인 부분체가 하나 들어 있습니다. 갈루아 군이 원소가 짝수 개인 순환군이라 지수가 $2$인 부분군이 하나뿐이기 때문입니다. 그러면 그 체는 어떤 $d$의 $\sqrt{d}$를 붙인 체일까요?

$1$의 거듭제곱근으로 $\sqrt{d}$를 직접 만들어 볼 수도 있지만, 이 항목은 후보를 지워 나갑니다. 부분체에서 분기하는 소수는 큰 체에서도 분기합니다. $E$에서 분기하는 소수는 $p$뿐이므로 $d$에 다른 소수가 끼어들 자리가 없습니다. 남는 것은 $p$와 $-p$와 $-1$인데, $4$로 나눈 나머지가 $1$이 아니면 $2$가 분기하므로 부호까지 정해집니다. 그 부호를 담은 정수가 $p^*$입니다.

(3)은 이 제곱근이 이차잉여를 알아본다는 것입니다. $\sigma_a$는 $\sqrt{p^*}$를 그대로 두거나 부호를 바꾸는데, 그대로 두는 $a$가 정확히 법 $p$의 이차잉여입니다. 르장드르 기호가 체의 자기동형의 부호로 나타난 셈입니다. $K_2$를 고정하는 $\sigma_a$는 $a^m \equiv 1$인 것이고, 이것이 오일러 판정법의 조건입니다.

$p$가 홀수라는 가정은 $K_2$가 있다는 데 쓰입니다. $p = 2$이면 $E = \iota(\mathbb{Q})$여서 이차 부분체가 없습니다.

## 증명

:::idea
$K_2 = \iota(\mathbb{Q})(\sqrt{d})$로 쓰고, $\Delta_d$를 나누는 소수가 $p$뿐이라는 것에서 $d$를 정한다. (3)은 $\operatorname{Aut}(E/K_2)$의 원소가 $a^m \equiv 1 \pmod p$인 $\sigma_a$라는 것과 오일러 판정법이다.
:::

:::hint
$2$는 $K_2$에서 분기하지 않습니다. $d \equiv 2$나 $d \equiv 3 \pmod 4$이면 $\Delta_d$는 무엇인가요?
:::

:::proof
**(1)** [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (2)와 (3)에 의해 $p$를 $4$로 나눈 나머지는 $1$이거나 $3$이고, $p \equiv 1 \pmod 4$이면 $(-1)^m = 1$, $p \equiv 3 \pmod 4$이면 $(-1)^m = -1$이다. 앞의 경우 $p^* = p \equiv 1$이고, 뒤의 경우 $p^* = -p \equiv -3 \equiv 1 \pmod 4$이다. $\ell$이 소수이고 $\ell^2 \mid p^*$이면 $\ell \mid p$이므로 $\ell = p$이고 $p^2 \mid p$가 되어 $p \ge 3$에 어긋난다. 따라서 제곱 인수가 없는 정수의 (1)의 (i)에 의해 $p^*$는 제곱 인수가 없는 정수이고, $|p^*| = p \ne 1$이므로 $1$이 아니다. $\Delta_{p^*} = p^*$는 $\Delta$의 정의이다.

**(2)** $p - 1 = 2m$이므로 차수가 $2$인 중간체 $K_2$가 있고 하나뿐이다. [[number-field|수체]]의 (6)의 (ii)에 의해 $K_2 = \iota(\mathbb{Q})(\sqrt{d})$인 $1$이 아닌 제곱 인수가 없는 정수 $d$가 정확히 하나 있다.

$\ell$이 $\Delta_d$를 나누는 소수라 하자. [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (7)에 의해 $\ell$은 $\mathcal{O}_d$에서 분기하고, 수체의 정수환에서 소수의 분해의 (7)의 (ii)에 의해 $K_2$에서 분기한다. [[frobenius-in-subfields|부분체의 소 아이디얼과 프로베니우스 원소의 제한]]의 (2)에 의해 $\ell$은 $E$에서도 분기하고, [[discriminant-of-cyclotomic-integers|원분다항식의 도함수와 판별식]]의 (3)에 의해 $\ell \mid p$, 곧 $\ell = p$이다. 그러므로 $\Delta_d$를 나누는 소수는 $p$ 말고는 없다.

$p$는 홀수이므로 $2 \nmid \Delta_d$이고, $\Delta_d$의 정의에 의해 $d \equiv 1 \pmod 4$이며 $\Delta_d = d$이다. $d$를 나누는 소수는 $p$ 말고는 없고 $p^2 \nmid d$이므로 $|d|$는 $1$이거나 $p$이다. $d \ne 1$이고 $-1 \not\equiv 1 \pmod 4$이므로 $|d| = p$이다. $p^*$와 $-p^*$ 가운데 $4$로 나눈 나머지가 $1$인 것은 (1)에 의해 $p^*$뿐이므로 $d = p^*$이다. 곧 $K_2 = \iota(\mathbb{Q})(\sqrt{p^*})$이다.

$e$가 $1$이 아닌 제곱 인수가 없는 정수이고 $\sqrt{e} \in E$이면 $\iota(\mathbb{Q})(\sqrt{e})$는 차수가 $2$인 중간체이므로 $K_2$와 같고, 위의 $d$가 하나뿐이므로 $e = p^*$이다. 거꾸로 $\sqrt{p^*} \in K_2 \subseteq E$이다. $\Delta_{p^*} = p^*$를 나누는 소수는 $p$ 하나이므로 $K_2$에서 분기하는 소수는 $p$ 하나이다. $[E : K_2] = m$은 $[E : \iota(\mathbb{Q})] = 2m$과 수체의 (5)의 (i)에서 나온다.

**(3)** $\sigma_a(\sqrt{p^*})^2 = \sigma_a(\iota(p^*)) = \iota(p^*)$이므로 이차 수체의 (1)의 (i)에 의해 $\sigma_a(\sqrt{p^*})$는 $\sqrt{p^*}$이거나 $-\sqrt{p^*}$이고, 이 둘은 다르다. [[automorphism-group-of-extension|확대의 자기동형군]]의 (4)의 (iv)에 의해 $\sigma_a(\sqrt{p^*}) = \sqrt{p^*}$인 것은 $\sigma_a \in \operatorname{Aut}(E/K_2)$인 것과 같다. 소수 p 의 원분체의 중간체의 (2)의 (i)을 $e = 2$, $d = m$에 쓰면 이것은 $[a]^m = [1]$인 것, 곧 $a^m \equiv 1 \pmod p$인 것과 같다. [[euler-criterion|오일러 판정법]]의 (2)에 의해 이것은 $a$가 법 $p$의 이차잉여인 것, 곧 $\left(\frac{a}{p}\right) = 1$인 것과 같다. $p \nmid a$이므로 그렇지 않으면 $\left(\frac{a}{p}\right) = -1$이고 $\sigma_a(\sqrt{p^*}) = -\sqrt{p^*}$이다.
:::

## 예시와 반례

:::example[$p = 3$, $5$, $7$의 이차 부분체]
$p = 3$이면 $m = 1$, $p^* = -3$이고 $[E : K_2] = 1$이므로 $E$ 자신이 $\iota(\mathbb{Q})(\sqrt{-3})$입니다. $p = 5$이면 $m = 2$, $p^* = 5$이고, $p = 7$이면 $m = 3$, $p^* = -7$입니다. 뒤의 둘은 [[cyclotomic-field-examples|원분체의 예]]의 (1)의 (iii)과 (3)의 (ii)에서 $1$의 거듭제곱근의 합으로 직접 찾은 체와 같습니다.
:::

:::example[$p = 7$에서 제곱근의 부호]
$\gamma = \omega + \omega^2 + \omega^4$라 하면 원분체의 예의 (3)의 (ii)에 의해 $(2\gamma + 1)^2 = -7$이므로 $2\gamma + 1$은 $\sqrt{-7}$이거나 $-\sqrt{-7}$입니다. $1, 2, 4$는 법 $7$의 이차잉여이고, $\sigma_2$는 $\gamma$를 $\omega^2 + \omega^4 + \omega^8 = \gamma$로 보냅니다. $\sigma_3$은 $\gamma$를 $\omega^3 + \omega^6 + \omega^5 = -1 - \gamma$로 보내므로 $2\gamma + 1$을 $-(2\gamma + 1)$로 보냅니다. $3$은 법 $7$의 이차비잉여이고, (3)이 말하는 대로입니다.
:::

:::counterexample[$\sqrt{7}$은 $7$번째 원분체에 없다]
$\sqrt{-7}$은 $7$번째 원분체에 있지만 $7 \ne p^*$이므로 (2)에 의해 $\sqrt{7}$은 없습니다. $p$를 $4$로 나눈 나머지가 $3$이면 부호를 빼고 $\sqrt{p}$라고 쓸 수 없습니다.
:::

:::counterexample[$n = 8$이면 이차 부분체가 셋]
$n$이 소수가 아니면 이차 부분체가 하나라는 결론이 깨질 수 있습니다. 원분체의 예의 (2)의 (iii)에 의해 $8$번째 원분체에는 $\sqrt{-1}$, $\sqrt{2}$, $\sqrt{-2}$를 붙인 세 이차 수체가 들어 있습니다. 세 체의 판별식 $-4$, $8$, $-8$을 나누는 소수는 모두 $2$이므로, 분기하는 소수만으로는 셋을 가릴 수 없습니다.
:::

## 확인 질문

:::check[$K_2$가 실수인 복소수로만 이루어지는 것은 언제인가?]
$p^* > 0$일 때, 곧 $p \equiv 1 \pmod 4$일 때입니다. $p \equiv 3 \pmod 4$이면 $\sqrt{p^*} = \iota(\sqrt{p})\,i$는 실수인 복소수가 아닙니다. (3)에서 $a = -1$로 놓아도 같은 답을 얻습니다. $\sigma_{-1}$은 켤레복소수를 취하는 자기동형이고, $\left(\frac{-1}{p}\right) = 1$인 것이 $p \equiv 1 \pmod 4$일 때이기 때문입니다.
:::

:::check[$\sqrt{7}$을 원소로 갖는 원분체가 있는가?]
있습니다. $28$번째 원분체는 $7$번째 원분체와 $4$번째 원분체를 포함하므로 $\sqrt{-7} = \iota(\sqrt{7})\,i$와 $i$를 모두 원소로 갖습니다. 따라서 $\iota(\sqrt{7}) = -i\sqrt{-7}$도 그 원소입니다.
:::
