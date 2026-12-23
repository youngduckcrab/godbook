---
title: 프로베니우스로 보는 이차 상호법칙
title_en: Quadratic Reciprocity via Frobenius Elements
aliases: [프로베니우스 원소로 하는 이차 상호법칙의 증명, quadratic reciprocity by Frobenius elements, reciprocity in cyclotomic fields]
kind: theorem
field: number-theory
msc: ["11A15", "11R18"]
level: undergrad
summary: "p번째 원분체 안의 이차 수체에 소수 q 의 프로베니우스 원소를 제한해, q 가 법 p 의 이차잉여인지와 q 가 그 이차 수체에서 갈라지는지가 같은 물음임을 보인다. 여기서 이차 상호법칙과 2 의 기호를 정하는 보충 법칙을 함께 얻는다. 앞에서 유한체의 가우스 합으로 증명한 정리의 다른 증명이다."
requires: [splitting-of-primes-in-cyclotomic-fields, quadratic-subfield-of-cyclotomic-field, frobenius-in-subfields, frobenius-element, galois-number-field, splitting-of-primes, cyclotomic-field, quadratic-field, square-of-gauss-sum, legendre-symbol, legendre-symbol-of-minus-one, quadratic-residue, prime-number, splitting-fields-in-complex-numbers]
proof: full
sources:
  - ref: chen-napkin
    loc: "The Frobenius element 장, Application: Quadratic reciprocity 절, alg-NT/frobenius.tex:379–495; 같은 장의 문제 절, (2/p) 문제와 풀이 769–782"
    checked: original
    note: "증명의 줄기가 이 출처의 것이다. 출처는 상호법칙을 (p/q) = (q*/p) 꼴로 바꾸고(428–434행), 두 꼴이 같다는 것은 연습문제로 둔다. 그 꼴은 프로베니우스 원소를 이차 부분체로 제한해 얻는다(460–474행). 출처의 p, q 와 이 항목의 q, p 가 서로 바뀌어 있다. (2)에 해당하는 단계는 p 가 정수환에서 갈라지는 것과 (q*/p) = 1 이 같다는 연습문제이다. (4)는 문제 절의 문제이고, 풀이가 2 에서도 앞의 논법이 그대로 성립한다고 하면서 법 2 의 인수분해로 끝낸다. 이 항목은 그 인수분해 대신 이차 수체에서 2 의 분해를 인용한다."
  - ref: stein-elementary-number-theory
    loc: "4.1절 Statement of the Quadratic Reciprocity Law, Theorem 4.1.7 과 그 둘째 문단 (p.72), 그 뒤의 (5/p) 의 식 (p.73); 4.2절 Example 4.2.4 (pp.74–75); 4.6절 Exercises, 연습문제 4.4 (p.90)"
    checked: original
    note: "(3)과 (4)의 진술이다. 출처의 두 증명은 4.3절의 격자점 세기와 4.4절의 가우스 합이다. p.73 은 (5/p) 를 p 를 5 로 나눈 나머지로 정하고, 확인 질문 '$q$가 $\\iota(\\mathbb{Q})(\\sqrt{5})$에서 갈라지는지는 $q$의 어떤 나머지로 정해지는가?'가 같은 계산을 쓴다. 예시 '$p = 7$과 $q = 11$'의 (7/11) = −1 은 Example 4.2.4 의 법 11 의 표에서도 읽힌다. 연습문제 4.4 는 p ≡ 1 (mod 3) 이면 (−3/p) = 1 임을 묻고, 반례 '(2)에서 $p^*$를 $p$로 바꾼 등식'의 (−3/7) = 1 이 그 한 경우이다."
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises, 연습문제 23 (c), p.204; 9.2.1소절 Quadratic Extensions, p.103"
    checked: original
    note: "13번째 원분체에서 소수의 분해와 법 13 에서의 위수의 관계를 짐작하게 한 뒤, 그 짐작이 이차 상호법칙을 떠올리게 하는지 묻는다. 9.2.1소절은 √5 를 붙인 이차 수체에서 소수가 갈라지는지를 이차 상호법칙으로 p 를 5 로 나눈 나머지에서 읽는다. 확인 질문 '$q$가 $\\iota(\\mathbb{Q})(\\sqrt{5})$에서 갈라지는지는 $q$의 어떤 나머지로 정해지는가?'와 같은 대상이고, 이 항목은 상호법칙을 쓰지 않고 (1)에서 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
르장드르 기호 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]], 이차 수체와 $\sqrt{d}$는 [[quadratic-field|이차 수체]], $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. "갈라진다"와 "관성이다"는 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$의 정수환 $\mathcal{O}_d$에 대한 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 말이다.

$p$는 홀수인 [[prime-number|소수]]이고, [[quadratic-residue|이차잉여]]의 (5)에 의해 $p = 2m + 1$인 자연수 $m$이 하나 정해진다. $p^* = (-1)^m p$는 [[square-of-gauss-sum|가우스 합의 제곱]]에서 같은 기호로 쓴 정수이고, 이 항목은 그 이름만 쓴다. [[quadratic-subfield-of-cyclotomic-field|p 번째 원분체 안의 이차 수체]]의 (1)에 의해 $p^*$는 $1$이 아닌 제곱 인수가 없는 정수이다. $q$는 $p$와 다른 소수이다.

1. (분해로 읽는 기호) $q$가 $\mathcal{O}_{p^*}$에서 갈라지는 것은 정확히 $\left(\frac{q}{p}\right) = 1$일 때이고, 관성인 것은 정확히 $\left(\frac{q}{p}\right) = -1$일 때이다. $q = 2$일 때도 성립한다.
2. (뒤집기) $q$가 홀수이면 $\left(\frac{q}{p}\right) = \left(\frac{p^*}{q}\right)$이다.
3. (이차 상호법칙) $q = 2m' + 1$이고 $m'$이 자연수이면
   $$
   \left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^{m m'}
   $$
   이다.
4. ($2$의 기호) $\left(\frac{2}{p}\right) = 1$인 것은 정확히 $p^* \equiv 1 \pmod 8$일 때, 곧 $p \equiv 1$이거나 $p \equiv 7 \pmod 8$일 때이다. $\left(\frac{2}{p}\right) = -1$인 것은 정확히 $p^* \equiv 5 \pmod 8$일 때, 곧 $p \equiv 3$이거나 $p \equiv 5 \pmod 8$일 때이다.
:::

:::english
Here the Legendre symbol $\left(\frac{a}{p}\right)$, quadratic fields, $\sqrt{d}$ and $\iota(\mathbb{Q})$ are as in the corresponding entries. The words "splits" and "is inert" are those used for the ring of integers $\mathcal{O}_d$ of the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$.

Let $p$ be an odd prime, and let $m$ be the natural number with $p = 2m + 1$. The integer $p^* = (-1)^m p$ is the integer denoted by the same symbol in the entry on the square of a Gauss sum, and only that name is used here. By (1) of the entry on the quadratic subfield of a prime cyclotomic field, $p^*$ is a squarefree integer other than $1$. Let $q$ be a prime different from $p$.

1. (Reading the symbol from splitting) The prime $q$ splits in $\mathcal{O}_{p^*}$ if and only if $\left(\frac{q}{p}\right) = 1$, and is inert if and only if $\left(\frac{q}{p}\right) = -1$. This also holds for $q = 2$.
2. (Inversion) If $q$ is odd, then $\left(\frac{q}{p}\right) = \left(\frac{p^*}{q}\right)$.
3. (Quadratic reciprocity) If $q = 2m' + 1$ with $m'$ a natural number, then
   $$
   \left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^{m m'} .
   $$
4. (The symbol of $2$) We have $\left(\frac{2}{p}\right) = 1$ if and only if $p^* \equiv 1 \pmod 8$, that is, if and only if $p \equiv 1$ or $p \equiv 7 \pmod 8$. We have $\left(\frac{2}{p}\right) = -1$ if and only if $p^* \equiv 5 \pmod 8$, that is, if and only if $p \equiv 3$ or $p \equiv 5 \pmod 8$.
:::

## 직관

이 사이트에는 이차 상호법칙의 증명이 이미 있습니다. [[quadratic-reciprocity|이차 상호법칙]]은 유한체 안의 가우스 합으로 증명했고, [[legendre-symbol-of-two|2의 르장드르 기호]]는 부호를 세어 증명했습니다. 이 항목은 같은 진술의 다른 증명입니다. 두 항목의 정리도, 가우스 합에 관한 정리도 쓰지 않습니다.

새 증명에서 주인공은 원분체의 자기동형 $\sigma_q$ 하나입니다. $\sigma_q$가 $\sqrt{p^*}$를 그대로 두는지를 두 가지로 읽습니다.

- 첫째, $\sigma_q$는 $1$의 $p$제곱근을 $q$제곱하는 사상입니다. 이렇게 보면 $\sqrt{p^*}$를 그대로 두는 것은 $q$가 법 $p$의 이차잉여인 것입니다. 이 답은 $q$를 $p$로 나눈 나머지만 봅니다.
- 둘째, $\sigma_q$는 $q$의 프로베니우스 원소입니다. 이렇게 보면 $\sqrt{p^*}$를 그대로 두는 것은 $q$가 이차 수체 $\iota(\mathbb{Q})(\sqrt{p^*})$에서 갈라지는 것이고, $q$가 홀수이면 $p^*$가 법 $q$의 이차잉여인 것입니다. 이 답은 $p^*$를 $q$로 나눈 나머지만 봅니다.

한 사상에 대한 두 답이 같아야 하므로 $\left(\frac{q}{p}\right) = \left(\frac{p^*}{q}\right)$입니다. 서로 상관없어 보이던 법 $p$의 물음과 법 $q$의 물음이 원분체에서 만납니다.

$q = 2$에서도 첫째 답은 그대로이고, 둘째 답에서 $2$가 갈라지는 조건만 법 $8$의 조건으로 바뀝니다. 그래서 상호법칙과 $2$의 보충 법칙이 한 논법에서 나옵니다. $q \ne p$라는 가정은 $q$가 원분체에서 분기하지 않아 프로베니우스 원소가 정해지는 데 쓰입니다.

## 증명

:::idea
$p$번째 원분체에서 $\operatorname{Frob}_q = \sigma_q$이다. 이 사상이 $\sqrt{p^*}$에 하는 일을 한 번은 $\sigma_q$로, 한 번은 $\operatorname{Frob}_q$로 읽어 견준다. (3)은 (2)에 $-1$의 기호를 넣어 정리한 것이고, (4)는 (1)에 $q = 2$를 넣은 것이다.
:::

:::hint
$\sigma_q(\sqrt{p^*})$는 $\sqrt{p^*}$이거나 $-\sqrt{p^*}$입니다. 부호를 르장드르 기호로 나타내는 정리가 둘 있습니다. 하나는 원분체의 이차 부분체에 관한 것이고, 다른 하나는 이차 부분체를 품은 갈루아 수체의 프로베니우스 원소에 관한 것입니다.
:::

:::proof
$E$가 $p$번째 [[cyclotomic-field|원분체]]라 하자. [[galois-number-field|갈루아 수체]]의 (7)의 (i)에 의해 $E$는 갈루아 수체이고, p 번째 원분체 안의 이차 수체의 (2)에 의해 $\sqrt{p^*} \in E$이다. $q \ne p$이므로 $q \nmid p$이다. [[splitting-of-primes-in-cyclotomic-fields|원분체에서 소수의 분해]]의 (2)에 의해 $q$는 $E$에서 분기하지 않고 [[frobenius-element|프로베니우스 원소]]는 $\operatorname{Frob}_q = \sigma_q$이다. $p \nmid q$이므로 p 번째 원분체 안의 이차 수체의 (3)에 의해
$$
\operatorname{Frob}_q(\sqrt{p^*}) = \iota\!\left(\left(\tfrac{q}{p}\right)\right)\sqrt{p^*} \qquad (*)
$$
이다. $\left(\frac{q}{p}\right)$는 $1$이거나 $-1$이다.

**(1)** $-\sqrt{p^*} \ne \sqrt{p^*}$이므로 $(*)$에 의해 $\operatorname{Frob}_q(\sqrt{p^*}) = \sqrt{p^*}$인 것은 $\left(\frac{q}{p}\right) = 1$인 것과 같고, $\operatorname{Frob}_q(\sqrt{p^*}) = -\sqrt{p^*}$인 것은 $\left(\frac{q}{p}\right) = -1$인 것과 같다. [[frobenius-in-subfields|부분체의 소 아이디얼과 프로베니우스 원소의 제한]]의 (5)의 (i)을 $K = E$, $d = p^*$와 소수 $q$에 쓰면 앞의 것은 $q$가 $\mathcal{O}_{p^*}$에서 갈라지는 것과, 뒤의 것은 관성인 것과 같다.

**(2)** $q$가 홀수이면 그 항목의 (5)의 (ii)에 의해 $\operatorname{Frob}_q(\sqrt{p^*}) = \iota\!\left(\left(\frac{p^*}{q}\right)\right)\sqrt{p^*}$이다. $(*)$와 견주고 $\sqrt{p^*} \ne 0$으로 나누면, $\iota$가 단사이므로 $\left(\frac{q}{p}\right) = \left(\frac{p^*}{q}\right)$이다.

**(3)** 먼저 $\left(\frac{p^*}{q}\right) = (-1)^{mm'}\left(\frac{p}{q}\right)$임을 보인다. $m$이 짝수이면 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (1)에 의해 $p^* = p$이고, $mm'$이 짝수이므로 $(-1)^{mm'} = 1$이다. $m$이 홀수이면 $p^* = -p$이고, 르장드르 기호의 (4)와 −1의 르장드르 기호의 (2)에 의해 $\left(\frac{-p}{q}\right) = \left(\frac{-1}{q}\right)\left(\frac{p}{q}\right) = (-1)^{m'}\left(\frac{p}{q}\right)$이다. $m$이 홀수이면 $mm'$과 $m'$의 홀짝이 같으므로 $(-1)^{m'} = (-1)^{mm'}$이다.

(2)에 의해 $\left(\frac{q}{p}\right) = (-1)^{mm'}\left(\frac{p}{q}\right)$이다. $q \nmid p$이므로 $\left(\frac{p}{q}\right)$는 $1$이거나 $-1$이고 그 제곱은 $1$이다. 양변에 $\left(\frac{p}{q}\right)$를 곱하면 (3)이다.

**(4)** $p$가 홀수이므로 $q = 2$에 (1)을 쓸 수 있다. p 번째 원분체 안의 이차 수체의 (1)에 의해 $p^* \equiv 1 \pmod 4$이므로 $p^* \equiv 1$이거나 $p^* \equiv 5 \pmod 8$이고, 둘이 함께 성립하지는 않는다. 이차 수체의 정수환에서 소수의 분해의 (6)에 의해 앞의 경우 $2$는 $\mathcal{O}_{p^*}$에서 갈라지고 뒤의 경우 관성이다. (1)에 의해 $\left(\frac{2}{p}\right)$는 차례로 $1$과 $-1$이다.

$p \equiv 1 \pmod 4$이면 $p^* = p$이므로 $p^* \equiv 1 \pmod 8$인 것은 $p \equiv 1 \pmod 8$인 것과 같고, $p^* \equiv 5$인 것은 $p \equiv 5$인 것과 같다. $p \equiv 3 \pmod 4$이면 $p^* = -p$이므로 $p^* \equiv 1 \pmod 8$인 것은 $p \equiv 7 \pmod 8$인 것과 같고, $p^* \equiv 5$인 것은 $p \equiv 3$인 것과 같다.
:::

## 예시와 반례

:::example[$p = 7$과 $q = 11$]
$m = 3$이므로 $p^* = -7$입니다. $11 \equiv 4 = 2^2 \pmod 7$이므로 $\left(\frac{11}{7}\right) = 1$이고, (1)에 의해 $11$은 $\iota(\mathbb{Q})(\sqrt{-7})$에서 갈라집니다. (2)는 $\left(\frac{-7}{11}\right) = 1$이라고 말합니다. $-7 \equiv 4 = 2^2 \pmod{11}$이므로 맞습니다.

한편 $m' = 5$이므로 $(-1)^{mm'} = (-1)^{15} = -1$이고, (3)에 의해 $\left(\frac{7}{11}\right) = -1$입니다. $1$부터 $5$까지의 제곱을 $11$로 나눈 나머지는 $1, 4, 9, 5, 3$이고 여기에 $7$은 없습니다.
:::

:::example[$p = 17$과 $p = 19$에서 $2$의 기호]
$p = 17$이면 $p^* = 17 \equiv 1 \pmod 8$이므로 $\left(\frac{2}{17}\right) = 1$이고, $6^2 = 36 \equiv 2 \pmod{17}$입니다. $p = 19$이면 $p^* = -19 \equiv 5 \pmod 8$이므로 $\left(\frac{2}{19}\right) = -1$입니다. 이때 $2$는 $\iota(\mathbb{Q})(\sqrt{-19})$의 정수환에서 관성이고, 법 $19$로 제곱해서 $2$가 되는 정수는 없습니다.
:::

:::counterexample[(2)에서 $p^*$를 $p$로 바꾼 등식]
$p = 3$, $q = 7$이면 $\left(\frac{7}{3}\right) = \left(\frac{1}{3}\right) = 1$입니다. 그런데 $1, 2, 3$의 제곱을 $7$로 나눈 나머지는 $1, 4, 2$이므로 $\left(\frac{3}{7}\right) = -1$입니다. $p^* = -3 \equiv 4 \pmod 7$로 계산하면 $\left(\frac{-3}{7}\right) = 1$이 되어 맞습니다. $7$번째가 아니라 $3$번째 원분체를 쓰는 증명이므로, 그 안에 있는 제곱근은 $\sqrt{3}$이 아니라 $\sqrt{-3}$입니다.
:::

## 확인 질문

:::check[$q$가 $\iota(\mathbb{Q})(\sqrt{5})$에서 갈라지는지는 $q$의 어떤 나머지로 정해지는가?]
$p = 5$이면 $m = 2$이고 $p^* = 5$입니다. (1)에 의해 $5$가 아닌 소수 $q$가 갈라지는 것은 $\left(\frac{q}{5}\right) = 1$일 때, 곧 $q$를 $5$로 나눈 나머지가 $1$이나 $4$일 때입니다. $5$로 나눈 나머지가 $2$나 $3$이면 관성입니다. $q = 2$도 여기에 들어갑니다.
:::

:::check[이 증명은 $q = p$에서 어디가 막히는가?]
$p$는 $p$번째 원분체에서 분기하므로, $p$가 홀수인 소수이면 $p$ 위의 소 아이디얼 $Q$에 대하여 모든 $x$를 법 $Q$로 $p$제곱과 합동인 원소로 보내는 자기동형이 하나로 정해지지 않습니다. 실제로 모든 자기동형이 그런 성질을 갖습니다. $\sigma_p$라는 자기동형도 없습니다. 기호 쪽에서도 $\left(\frac{p}{p}\right) = 0$이어서 부호가 되지 않습니다.
:::
