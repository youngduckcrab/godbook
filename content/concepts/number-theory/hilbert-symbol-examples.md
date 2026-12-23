---
title: 힐베르트 기호 계산하기
title_en: Computing Hilbert Symbols
aliases: [힐베르트 기호의 예, 힐베르트 기호의 계산, 힐베르트 기호가 −1 인 곳, examples of Hilbert symbols]
kind: proposition
field: number-theory
msc: ["11E08", "11D09"]
level: undergrad
summary: 유리수 a, b 의 여러 짝에서 힐베르트 기호가 −1 인 체를 모두 구한다. 음수와 분모가 있는 유리수, −1 이 네 곳에서 나오는 짝을 다루고, 모든 곳에서 1 인 짝에서는 유리수해가 있다는 결론을 실제 해로 확인한다. 판정은 유한 번의 계산으로 끝나고 곱 공식으로 검산할 수 있다.
requires: [prime-number, congruence-modulo-n, rational-numbers-field, quadratic-residue, legendre-symbol, legendre-symbol-of-minus-one, exponent-of-a-prime-in-a-rational-number, p-adic-numbers, p-adic-integers, local-solvability, local-global-for-ternary-diagonal-forms, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, hilbert-symbol-is-bilinear-and-nondegenerate, hilbert-product-formula, product-formula-and-quadratic-reciprocity]
proof: full
sources:
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.2 Legendre and Hilbert symbols, Example 14, p.10"
    checked: original
    note: "출처는 (21, 33)₃ 을 소인수로 나누어 르장드르 기호로 계산한다. 이 항목의 계산도 같은 발상이고, 한 짝마다 −1 이 나오는 체를 모두 구한다."
  - ref: hasse-principle-blueprint
    loc: "Global properties of the Hilbert symbol, 첫째 Theorem 의 증명, blueprint/src/hilbert_symbol.tex:348–363"
    checked: original
    note: "(1)의 (−1, −1)의 값이다. 이어지는 350–363줄이 a, b 가 −1 이거나 소수인 짝의 값을 모두 적으므로 (1)의 (ii)–(v)는 그 식에 수를 넣은 것이다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "no_zmod4_sol, HasseMinkowski/HilbertSymbol/Two.lean:46–48; hilbertSym_two_five, 같은 파일:617; hilbertProd_neg_one_neg_one, HilbertSymbol/Reciprocity.lean:814"
    checked: original
    note: "예시 'a 와 b 가 같은 12 의 기호' 의 p = 2 에서의 값은 (3, 3)₂ 이고, no_zmod4_sol 이 같은 방정식 z² = 3x² + 3y² 을 법 4 로 줄인다. (1)의 (iii)의 (2, 5)₂ = −1 은 hilbertSym_two_five 이고, (i)의 두 값은 hilbertProd_neg_one_neg_one 의 것이다."
  - ref: liu-mcosker-legendre
    loc: "4 Examples, Example 4.1, Example 4.2, p.7"
    checked: original
    note: "출처는 3x² + 5y² − 2z² = 0 과 3x² − 5y² + z² = 0 이 풀리는지를 르장드르의 정리로 판정한다. 앞의 것은 풀리고 뒤의 것은 풀리지 않는다. (2)와 (3)도 두 변수의 계수와 z² 으로 된 같은 종류의 물음이고, 이 항목은 힐베르트 기호로 판정한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$(a, b)_{\mathbb{R}}$와, [[prime-number|소수]] $p$에 대한 $(a, b)_p$는 [[hilbert-symbol|힐베르트 기호]]이다. $\mathbb{R}$와 모든 소수 $p$의 $\mathbb{Q}_p$를 통틀어 "모든 곳"이라 하자.

1. ($-1$이 나오는 곳) 다음 짝 $(a, b)$에서 힐베르트 기호가 $-1$인 체는 적힌 것뿐이고, 나머지 모든 곳에서는 $1$이다.
   - (i) $(-1, -1)$: $\mathbb{R}$와 $\mathbb{Q}_2$.
   - (ii) $(-1, 3)$: $\mathbb{Q}_2$와 $\mathbb{Q}_3$.
   - (iii) $(2, 5)$: $\mathbb{Q}_2$와 $\mathbb{Q}_5$.
   - (iv) $(3, 5)$: $\mathbb{Q}_3$과 $\mathbb{Q}_5$.
   - (v) $(3, 7)$: $\mathbb{Q}_2$와 $\mathbb{Q}_7$.
   - (vi) $\bigl(-\frac{3}{4}, \frac{5}{7}\bigr)$: $\mathbb{Q}_3$과 $\mathbb{Q}_5$.
   - (vii) $(-1, 231)$: $\mathbb{Q}_2$, $\mathbb{Q}_3$, $\mathbb{Q}_7$, $\mathbb{Q}_{11}$.
2. (풀리지 않는 방정식) (1)의 짝 $(a, b)$마다 방정식 $ax^2 + by^2 = z^2$의 유리수해는 $(0, 0, 0)$뿐이다.
3. (모든 곳에서 $1$인 짝) $(13, 17)$의 힐베르트 기호는 모든 곳에서 $1$이다. 따라서 $13x^2 + 17y^2 = z^2$은 $(0, 0, 0)$이 아닌 유리수해를 갖고, $(1, 2, 9)$가 그런 해이다.
:::

:::english
The symbols $(a, b)_{\mathbb{R}}$ and $(a, b)_p$ for prime numbers $p$ are Hilbert symbols. By "everywhere" we mean in $\mathbb{R}$ and in $\mathbb{Q}_p$ for every prime $p$.

1. (Where the value is $-1$) For the following pairs $(a, b)$ the Hilbert symbol is $-1$ in the listed fields only, and it is $1$ in all the others.
   - (i) $(-1, -1)$: $\mathbb{R}$ and $\mathbb{Q}_2$.
   - (ii) $(-1, 3)$: $\mathbb{Q}_2$ and $\mathbb{Q}_3$.
   - (iii) $(2, 5)$: $\mathbb{Q}_2$ and $\mathbb{Q}_5$.
   - (iv) $(3, 5)$: $\mathbb{Q}_3$ and $\mathbb{Q}_5$.
   - (v) $(3, 7)$: $\mathbb{Q}_2$ and $\mathbb{Q}_7$.
   - (vi) $\bigl(-\frac{3}{4}, \frac{5}{7}\bigr)$: $\mathbb{Q}_3$ and $\mathbb{Q}_5$.
   - (vii) $(-1, 231)$: $\mathbb{Q}_2$, $\mathbb{Q}_3$, $\mathbb{Q}_7$, $\mathbb{Q}_{11}$.
2. (Equations without solutions) For each pair $(a, b)$ in (1), the only rational solution of $ax^2 + by^2 = z^2$ is $(0, 0, 0)$.
3. (A pair with value $1$ everywhere) The Hilbert symbol of $(13, 17)$ is $1$ everywhere. Hence $13x^2 + 17y^2 = z^2$ has a rational solution other than $(0, 0, 0)$, and $(1, 2, 9)$ is such a solution.
:::

## 직관

계산의 차례는 늘 같습니다. 먼저 제곱 인수를 떼어 두 수를 작은 정수로 바꿉니다. 분모가 있으면 분모의 제곱을 곱해 없앱니다. 그러면 $-1$이 나올 수 있는 곳은 $\mathbb{R}$, $\mathbb{Q}_2$, 그리고 두 정수를 나누는 홀수인 소수뿐입니다. 실수에서는 부호를, 홀수인 소수에서는 르장드르 기호를, $2$에서는 법 $4$와 법 $8$의 나머지를 봅니다.

곱 공식은 검산에 씁니다. $-1$이 나온 곳이 홀수 개이면 어딘가 틀린 것입니다. 거꾸로 한 곳의 계산을 아껴도 됩니다. (vii)처럼 $-1$이 네 곳에서 나올 수도 있으므로, "두 곳"이 아니라 "짝수 개"인지를 봅니다.

## 증명

:::proof
"홀수의 ($n$)", "둘의 ($n$)", "기호의 ($n$)", "곱 공식의 ($n$)"은 차례로 [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]], [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]], [[hilbert-symbol|힐베르트 기호]], [[hilbert-product-formula|힐베르트 기호의 곱 공식]]의 번호이다. $p$가 홀수인 소수이고 $c$, $d$가 $p$로 나누어떨어지지 않는 정수이면 홀수의 (3)의 (ii)와 (1)의 (iii)에 의해
$$
(pc, d)_p = \left(\frac{d}{p}\right)
$$
이다. 이것을 (★)이라 하자. 기호의 (1)에 의해 두 수의 자리를 바꾸어도 된다. 정수의 합동은 $p$진 정수에서 읽어도 같은 말이다([[p-adic-integers|p진 정수환]]의 (4)의 (i)). 법 $3$의 이차비잉여는 $2$와 합동인 수이고, 법 $5$의 이차비잉여는 $2$, $3$과 합동인 수, 법 $7$의 이차비잉여는 $3$, $5$, $6$과 합동인 수이다. $0$이 아닌 나머지의 제곱을 모두 적으면 차례로 $1$ / $1, 4$ / $1, 2, 4$이기 때문이다.

**(1)의 증명.** 곱 공식의 (2)에 의해 $\mathbb{R}$, $\mathbb{Q}_2$와, $a$나 $b$에서 지수가 $0$이 아닌 소수만 보면 된다. 실수에서의 값은 기호의 (7)에 의해 두 수가 모두 음수인 (i)에서만 $-1$이다.

(i) $-1 \equiv 3 \pmod 4$이므로 둘의 (2)에 의해 $(-1, -1)_2 = -1$이다.

(ii) [[product-formula-and-quadratic-reciprocity|곱 공식과 이차 상호법칙]]의 (4)의 (i)에 의해, $3 \equiv 3 \pmod 4$이므로 $(-1, 3)_2 = -1$이고 $(-1, 3)_3 = \left(\frac{-1}{3}\right) = -1$이다.

(iii) $5 \equiv 5 \pmod 8$이므로 둘의 (3)에 의해 $(2, 5)_2 = -1$이고, (★)에 의해 $(2, 5)_5 = \left(\frac{2}{5}\right) = -1$이다.

(iv) $5 \equiv 1 \pmod 4$이므로 둘의 (2)에 의해 $(3, 5)_2 = 1$이다. (★)에 의해 $(3, 5)_3 = \left(\frac{5}{3}\right) = -1$, $(3, 5)_5 = \left(\frac{3}{5}\right) = -1$이다.

(v) $3 \equiv 7 \equiv 3 \pmod 4$이므로 둘의 (2)에 의해 $(3, 7)_2 = -1$이다. $7 \equiv 1 \pmod 3$이므로 $(3, 7)_3 = \left(\frac{7}{3}\right) = 1$이고, $(3, 7)_7 = \left(\frac{3}{7}\right) = -1$이다.

(vi) $-\frac{3}{4} \cdot 2^2 = -3$이고 $\frac{5}{7} \cdot 7^2 = 35$이므로 기호의 (1)에 의해 모든 곳에서 $(-3, 35)$의 값과 같다. $-3 \equiv 1 \pmod 4$이므로 둘의 (2)에 의해 $(-3, 35)_2 = 1$이다. (★)에 의해 다음을 얻는다.
$$
\begin{aligned}
(-3, 35)_3 &= \left(\frac{35}{3}\right) = \left(\frac{2}{3}\right) = -1, \\
(-3, 35)_5 &= \left(\frac{-3}{5}\right) = \left(\frac{2}{5}\right) = -1, \\
(-3, 35)_7 &= \left(\frac{-3}{7}\right) = \left(\frac{4}{7}\right) = 1.
\end{aligned}
$$

(vii) $231 = 3 \cdot 7 \cdot 11$이고 $231 = 4 \cdot 57 + 3$이므로 둘의 (2)에 의해 $(-1, 231)_2 = -1$이다. $p$가 $3$, $7$, $11$ 가운데 하나이면 (★)에 의해 $(-1, 231)_p = \left(\frac{-1}{p}\right)$이고, 세 소수가 모두 법 $4$로 $3$과 합동이므로 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 값은 $-1$이다.

**(2)의 증명.** (1)에 의해 $(a, b)_K = -1$인 $K$가 있으므로, 기호의 (8)의 (ii)에 의해 $(a, b)_{\mathbb{Q}} \ne 1$, 곧 $(a, b)_{\mathbb{Q}} = -1$이다.

**(3)의 증명.** 두 수가 양수이므로 실수에서의 값은 $1$이다. $13 \equiv 1 \pmod 4$이므로 둘의 (2)에 의해 $(13, 17)_2 = 1$이다. $17 \equiv 2^2 \pmod{13}$이고 $13 \equiv 8^2 \pmod{17}$이므로 (★)에 의해 $(13, 17)_{13} = (13, 17)_{17} = 1$이다. 나머지 소수에서는 곱 공식의 (2)에 의해 $1$이다. 기호의 (8)의 (i)에 의해 $13x^2 + 17y^2 - z^2 = 0$은 모든 곳에서 [[local-solvability|국소에서 풀리므로]] [[local-global-for-ternary-diagonal-forms|세 변수 대각형의 국소–대역 원리]]의 (1)에 의해 $(0, 0, 0)$이 아닌 유리수해가 있다. 실제로 $13 \cdot 1^2 + 17 \cdot 2^2 = 13 + 68 = 81 = 9^2$이다.
:::

## 예시와 반례

:::example[a 와 b 가 같은 12 의 기호]
$(12, 12)$의 값을 구합시다. $12 = 2^2 \cdot 3$이므로 $(3, 3)$의 값과 같고, [[hilbert-symbol|힐베르트 기호]]의 (6)에 의해 $(3, -1)$의 값과 같습니다. (1)의 (ii)에 의해 $\mathbb{Q}_2$와 $\mathbb{Q}_3$에서 $-1$이고 나머지 모든 곳에서 $1$입니다. 그래서 $12x^2 + 12y^2 = z^2$의 유리수해는 $(0, 0, 0)$뿐입니다.
:::

:::example[부호를 바꾼 (2, −5)]
(iii)에서 $5$를 $-5$로 바꾸면 $(2, -5)$입니다. $(2, -5)_{\mathbb{R}} = 1$이고, $-5 \equiv 3 \pmod 8$이므로 $(2, -5)_2 = -1$, $(2, -5)_5 = \left(\frac{2}{5}\right) = -1$입니다. $-1$이 나오는 곳은 그대로 $\mathbb{Q}_2$와 $\mathbb{Q}_5$입니다. 쌍선형성으로 보면 $(2, -5)$의 값은 $(2, 5)$의 값에 $(2, -1)$의 값을 곱한 것이고, $2 - 1 = 1$이므로 $(2, -1)$의 값은 모든 곳에서 $1$입니다.
:::

:::counterexample[실수와 홀수인 소수 하나에서 1 인 (3, 7)]
실수에서 풀리고 계수를 나누는 어떤 소수에서 풀린다고 해서 유리수해가 있는 것은 아닙니다. $3x^2 + 7y^2 = z^2$은 $\mathbb{R}$와 $\mathbb{Q}_3$에서 $(0, 0, 0)$이 아닌 해를 갖지만, (1)의 (v)에 의해 $\mathbb{Q}_7$에서 풀리지 않으므로 $\mathbb{Q}$에서도 풀리지 않습니다.
:::

## 확인 질문

:::check[$(-3, -5)$의 힐베르트 기호가 $-1$인 곳은 어디인가?]
$\mathbb{R}$와 $\mathbb{Q}_5$입니다. 둘 다 음수이므로 실수에서 $-1$입니다. $-3 \equiv 1 \pmod 4$이므로 $(-3, -5)_2 = 1$이고, $(-3, -5)_3 = \left(\frac{-5}{3}\right) = \left(\frac{1}{3}\right) = 1$, $(-3, -5)_5 = \left(\frac{-3}{5}\right) = \left(\frac{2}{5}\right) = -1$입니다. $-1$이 나온 곳이 두 곳이므로 [[hilbert-product-formula|힐베르트 기호의 곱 공식]]의 (4)와 맞습니다.
:::

:::check[$(5, -7)$에서 소수 $5$의 값이 $-1$이면 나머지는 어떻게 정해지는가?]
$-1$이 나올 수 있는 곳은 $2$, $5$, $7$입니다. $5 > 0$이므로 실수에서는 $1$이고, $5 \equiv 1 \pmod 4$이므로 $(5, -7)_2 = 1$입니다. [[product-formula-and-quadratic-reciprocity|곱 공식과 이차 상호법칙]]의 (1)에 의해 $(5, -7)_7 = -1$이어야 합니다. 직접 계산해도 $\left(\frac{5}{7}\right) = -1$입니다.
:::
