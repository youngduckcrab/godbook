---
title: 곱 공식과 이차 상호법칙
title_en: The Product Formula and Quadratic Reciprocity
aliases: [한 곳의 힐베르트 기호는 나머지가 정한다, 유한 개의 힐베르트 기호의 곱, 곱 공식으로 보는 이차 상호법칙, quadratic reciprocity as a product formula]
kind: theorem
field: number-theory
msc: ["11E08", "11A15"]
level: undergrad
summary: 유리수에서 정한 힐베르트 기호 유한 개의 곱이 실수체와 모든 p진수체 가운데 하나를 뺀 나머지에서 모두 1 이면 남은 하나에서도 1 이라는 것을 곱 공식에서 끌어낸다. 그래서 방정식 ax² + by² = z² 은 한 곳을 확인하지 않아도 유리수해가 있는지 판정할 수 있다. 또 a, b 가 −1 이나 소수인 세 꼴에서는 곱 공식이 이차 상호법칙이나 두 보충 법칙과 같은 말이라는 것을 보인다.
requires: [prime-number, finite-set, disjoint-union-count, mathematical-induction, congruence-modulo-n, rational-numbers-field, finite-product-of-reals, legendre-symbol, legendre-symbol-of-minus-one, legendre-symbol-of-two, quadratic-residue, quadratic-reciprocity, p-adic-numbers, p-adic-integers, local-solvability, local-global-for-ternary-diagonal-forms, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, hilbert-product-formula]
proof: full
sources:
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.2 Legendre and Hilbert symbols, Remark 15, p.10"
    checked: original
    note: "(2)를 기호 하나에 쓴 꼴이다. 출처는 'all-but-one of the Hilbert symbols determines the last one' 이라고 적고, 그 논문이 다루는 양의 정부호인 형식에서는 홀수인 소수에서의 기호만 계산해도 충분하다고 말한다. 첫째 확인 질문은 같은 쪽의 Example 14 와 같은 기호를 다룬다. 출처는 이 값을 소인수로 나누어 르장드르 기호로 구한다."
  - ref: hasse-principle-blueprint
    loc: "Global properties of the Hilbert symbol, 첫째 Theorem 의 증명, blueprint/src/hilbert_symbol.tex:348–363; 둘째 Theorem 의 증명, 같은 파일:374–379; Approximation and Existence Theorem, Theorem (thm:existence) 의 증명 안의 마지막 항목, 같은 파일:482–483"
    checked: original
    note: "(4)의 세 짝에서의 값은 첫째 증명이 적는 것이고, 둘째 증명은 곱 공식이 그 값들과 이차 상호법칙에서 나온다고 적는다. (2)의 논법은 존재 정리의 증명에서 한 소수를 뺀 모든 곳에서 두 부호가 같으면 그 소수에서도 같다는 꼴로 쓰인다."
  - ref: liu-mcosker-legendre
    loc: "3 Proof of Theorem 1.1, p.5"
    checked: original
    note: "(1)과 (2)의 쓰임이다. 출처는 기호 여섯의 곱인 하세 불변량에 상호법칙을 써서, 실수와 홀수인 소수에서의 값으로부터 p = 2 에서의 값을 얻는다. 예시 '소수 2 를 빼고 판정하기' 와 같은 발상이다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "finprod_eq_one_of_eq_off, HasseMinkowski/HilbertSymbol/Existence.lean:576; hilbertProd_neg_one_prime, HilbertSymbol/Reciprocity.lean:832; hilbertProd_two_prime, 같은 파일:1035; hilbertProd_prime_prime, 같은 파일:1069"
    checked: original
    note: "첫째는 두 부호의 열이 소수 하나를 빼고 같으면 그 소수에서도 같다는 보조정리로, (2)와 같은 논법이다. 나머지 셋은 (4)의 세 짝에서 곱이 1 이라는 정리이고, 두 보충 법칙과 이차 상호법칙을 쓴다. (5)는 그 방향을 거꾸로도 읽는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$(a, b)_{\mathbb{R}}$와, [[prime-number|소수]] $p$에 대한 $(a, b)_p$는 [[hilbert-symbol|힐베르트 기호]]이다. 부호의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다.

**유한 개의 기호의 곱.** $m \ge 0$이 정수이고 $a_1, \dots, a_m$과 $b_1, \dots, b_m$이 $0$이 아닌 [[rational-numbers-field|유리수]]의 열이라 하자. $K$가 $\mathbb{R}$이거나 어떤 소수 $p$에 대한 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$일 때
$$
h_K = (a_1, b_1)_K \cdots (a_m, b_m)_K
$$
로 쓰고, $K = \mathbb{Q}_p$이면 $h_p$로 줄여 쓴다. $h_K$는 $1$이거나 $-1$이다.

1. (곱의 곱 공식) $h_p = -1$인 소수 $p$는 유한 개이다. $p_1, \dots, p_n$($n \ge 0$)이 서로 다른 소수의 열이고 그런 소수를 모두 항으로 가지면
   $$
   h_{\mathbb{R}} \cdot (h_{p_1} \cdots h_{p_n}) = 1
   $$
   이다.
2. (한 곳은 나머지가 정한다) $\mathbb{R}$와 모든 소수 $p$의 $\mathbb{Q}_p$ 가운데 하나를 $K_0$이라 하자. $K_0$을 뺀 나머지 모든 $K$에서 $h_K = 1$이면 $h_{K_0} = 1$이다. 특히 $0$이 아닌 유리수 $a$, $b$에 대하여, $K_0$을 뺀 나머지 모든 $K$에서 $(a, b)_K = 1$이면 $(a, b)_{K_0} = 1$이다.
3. (한 곳을 뺀 국소–대역 원리) $a$, $b$가 $0$이 아닌 유리수이고 $K_0$이 (2)와 같다고 하자. 방정식 $ax^2 + by^2 = z^2$이 $K_0$을 뺀 나머지 모든 $K$에서 $(0, 0, 0)$이 아닌 해를 가지면, $\mathbb{Q}$에서 $(0, 0, 0)$이 아닌 해를 갖는다. 따라서 $K_0$에서도 그렇다.
4. (세 짝에서의 값) $\ell$과 $\ell'$이 서로 다른 홀수인 소수라 하자. $\left(\frac{a}{\ell}\right)$는 [[legendre-symbol|르장드르 기호]]이다.
   - (i) $\mathbb{R}$와, $2$, $\ell$이 아닌 모든 소수에서 $(-1, \ell)$의 값은 $1$이다. $(-1, \ell)_{\ell} = \left(\frac{-1}{\ell}\right)$이고, $(-1, \ell)_2 = 1$인 것은 정확히 $\ell \equiv 1 \pmod 4$일 때이다.
   - (ii) $\mathbb{R}$와, $2$, $\ell$이 아닌 모든 소수에서 $(2, \ell)$의 값은 $1$이다. $(2, \ell)_{\ell} = \left(\frac{2}{\ell}\right)$이고, $(2, \ell)_2 = 1$인 것은 정확히 $\ell \equiv 1$이거나 $\ell \equiv 7 \pmod 8$일 때이다.
   - (iii) $\mathbb{R}$와, $2$, $\ell$, $\ell'$이 아닌 모든 소수에서 $(\ell, \ell')$의 값은 $1$이다. $(\ell, \ell')_{\ell} = \left(\frac{\ell'}{\ell}\right)$이고 $(\ell, \ell')_{\ell'} = \left(\frac{\ell}{\ell'}\right)$이다. $(\ell, \ell')_2 = -1$인 것은 정확히 $\ell \equiv \ell' \equiv 3 \pmod 4$일 때이다.
5. (세 법칙과 같은 말) (4)의 값들을 넣으면, [[hilbert-product-formula|힐베르트 기호의 곱 공식]]의 (3)의 등식은 세 짝에서 차례로 다음을 뜻한다.
   - (i) $(-1, \ell)$에서: $\left(\frac{-1}{\ell}\right) = 1$인 것은 정확히 $\ell \equiv 1 \pmod 4$일 때이다. 이것은 제1 보충 법칙, 곧 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)이다.
   - (ii) $(2, \ell)$에서: $\left(\frac{2}{\ell}\right) = 1$인 것은 정확히 $\ell \equiv 1$이거나 $\ell \equiv 7 \pmod 8$일 때이다. 이것은 제2 보충 법칙, 곧 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)이다.
   - (iii) $(\ell, \ell')$에서: $\left(\frac{\ell}{\ell'}\right)\left(\frac{\ell'}{\ell}\right) = -1$인 것은 정확히 $\ell \equiv \ell' \equiv 3 \pmod 4$일 때이다. 이것은 [[quadratic-reciprocity|이차 상호법칙]]의 (3)이다.
:::

:::english
The symbols $(a, b)_{\mathbb{R}}$ and $(a, b)_p$ for prime numbers $p$ are Hilbert symbols.

**Products of finitely many symbols.** Let $m \ge 0$ be an integer and let $a_1, \dots, a_m$ and $b_1, \dots, b_m$ be sequences of nonzero rational numbers. When $K$ is $\mathbb{R}$ or $\mathbb{Q}_p$ for some prime $p$, write $h_K = (a_1, b_1)_K \cdots (a_m, b_m)_K$, and write $h_p$ if $K = \mathbb{Q}_p$. The value $h_K$ is $1$ or $-1$.

1. (Product formula for products) There are only finitely many primes $p$ with $h_p = -1$. If $p_1, \dots, p_n$ ($n \ge 0$) is a sequence of distinct primes containing all of them, then $h_{\mathbb{R}} \cdot (h_{p_1} \cdots h_{p_n}) = 1$.
2. (One place is determined by the others) Let $K_0$ be one of $\mathbb{R}$ and the fields $\mathbb{Q}_p$ for all primes $p$. If $h_K = 1$ for every $K$ other than $K_0$, then $h_{K_0} = 1$. In particular, for nonzero rational numbers $a$, $b$, if $(a, b)_K = 1$ for every $K$ other than $K_0$, then $(a, b)_{K_0} = 1$.
3. (Local-global principle with one place omitted) Let $a$, $b$ be nonzero rational numbers and let $K_0$ be as in (2). If the equation $ax^2 + by^2 = z^2$ has a solution other than $(0, 0, 0)$ in every $K$ other than $K_0$, then it has a solution other than $(0, 0, 0)$ in $\mathbb{Q}$, and hence also in $K_0$.
4. (Values for three kinds of pairs) Let $\ell$ and $\ell'$ be distinct odd primes, and let $\left(\frac{a}{\ell}\right)$ be the Legendre symbol.
   - (i) The value of $(-1, \ell)$ is $1$ in $\mathbb{R}$ and at every prime other than $2$ and $\ell$. We have $(-1, \ell)_{\ell} = \left(\frac{-1}{\ell}\right)$, and $(-1, \ell)_2 = 1$ exactly when $\ell \equiv 1 \pmod 4$.
   - (ii) The value of $(2, \ell)$ is $1$ in $\mathbb{R}$ and at every prime other than $2$ and $\ell$. We have $(2, \ell)_{\ell} = \left(\frac{2}{\ell}\right)$, and $(2, \ell)_2 = 1$ exactly when $\ell \equiv 1$ or $\ell \equiv 7 \pmod 8$.
   - (iii) The value of $(\ell, \ell')$ is $1$ in $\mathbb{R}$ and at every prime other than $2$, $\ell$, $\ell'$. We have $(\ell, \ell')_{\ell} = \left(\frac{\ell'}{\ell}\right)$ and $(\ell, \ell')_{\ell'} = \left(\frac{\ell}{\ell'}\right)$, and $(\ell, \ell')_2 = -1$ exactly when $\ell \equiv \ell' \equiv 3 \pmod 4$.
5. (The same as the three laws) With the values of (4), the equality in (3) of the entry on the product formula for the Hilbert symbol means the following for the three kinds of pairs.
   - (i) For $(-1, \ell)$: $\left(\frac{-1}{\ell}\right) = 1$ exactly when $\ell \equiv 1 \pmod 4$. This is the first supplementary law.
   - (ii) For $(2, \ell)$: $\left(\frac{2}{\ell}\right) = 1$ exactly when $\ell \equiv 1$ or $\ell \equiv 7 \pmod 8$. This is the second supplementary law.
   - (iii) For $(\ell, \ell')$: $\left(\frac{\ell}{\ell'}\right)\left(\frac{\ell'}{\ell}\right) = -1$ exactly when $\ell \equiv \ell' \equiv 3 \pmod 4$. This is the law of quadratic reciprocity.
:::

## 직관

곱이 $1$인 부호들은 하나만 빼고 다 알면 나머지 하나를 압니다. 이 단순한 관찰이 힐베르트 기호에서는 계산을 줄여 주는 도구가 됩니다. 소수 $2$에서의 계산이 번거로우면 실수와 홀수인 소수에서만 계산해도 됩니다. 거꾸로 어떤 큰 소수에서의 값을 직접 알기 어려울 때, 다른 모든 곳에서 $1$임을 보여 그 값을 얻을 수도 있습니다. (2)를 기호 하나가 아니라 유한 개의 곱으로 적어 둔 것은, 두 기호의 값이 같다는 조건을 "곱이 $1$이다"로 옮겨 쓸 수 있게 하기 위해서입니다.

(5)는 상호법칙을 다시 보게 합니다. 이차 상호법칙은 두 홀수 소수 사이의 관계인데, 왜 법 $4$가 끼어들고 보충 법칙에는 왜 법 $8$이 나올까요? 곱 공식으로 보면 세 법칙이 모두 "모든 곳의 부호를 곱하면 $1$이다"라는 한 문장입니다. 법 $4$와 법 $8$의 조건은 소수 $2$에서의 부호이고, 곱에 함께 드는 다른 인수들과 같은 자격으로 들어 있습니다.

(5)를 세 법칙의 새 증명으로 읽으면 제자리를 맴돌게 됩니다. (4)의 값을 구하는 데에는 이차 상호법칙도 보충 법칙도 쓰지 않지만, 곱 공식을 증명할 때 세 법칙을 모두 빌렸기 때문입니다. (5)가 말하는 것은 (4)의 값을 알고 있을 때 곱 공식의 등식과 세 법칙이 서로 같은 말이라는 것입니다. 그래서 얻는 것은, 세 법칙이 $-1$과 소수에 관한 서로 다른 세 진술이 아니라 모든 유리수 $a$, $b$에 관한 한 진술의 세 경우라는 이해입니다.

## 증명

:::proof
"곱 공식의 ($k$)"는 [[hilbert-product-formula|힐베르트 기호의 곱 공식]]의 번호, "기호의 ($k$)"는 [[hilbert-symbol|힐베르트 기호]]의 번호이다.

**(1)의 증명.** $h_p = -1$이면 어떤 $i$에서 $(a_i, b_i)_p = -1$이다. $i$마다 그런 소수 전체의 집합은 곱 공식의 (2)에 의해 유한집합이고, 유한집합 $m$개의 합집합은 유한집합이다([[disjoint-union-count|서로소인 합집합의 개수]]의 (3)과 $m$에 대한 [[mathematical-induction|귀납법]]). 이 합집합을 $U$라 하고, 그 원소를 빠짐없이 한 번씩 늘어놓은 열을 $q_1, \dots, q_n$이라 하자. 모든 $i$에서 곱 공식의 (3)을 이 열에 쓸 수 있으므로
$$
(a_i, b_i)_{\mathbb{R}} \cdot \bigl((a_i, b_i)_{q_1} \cdots (a_i, b_i)_{q_n}\bigr) = 1
$$
이다. 이 등식 $m$개를 곱하고 [[finite-product-of-reals|실수의 유한 곱]]의 (3)에 의해 항별로 모으면 $h_{\mathbb{R}} \cdot (h_{q_1} \cdots h_{q_n}) = 1$이다($m$에 대한 귀납법. $m = 0$이면 모든 값이 $1$이다). $h_p = -1$인 소수는 모두 $U$에 들므로 유한 개이고, 곱 공식의 (1)을 $s_p = h_p$에 쓰면 진술의 조건을 만족하는 모든 열에서 같은 등식이 성립한다.

**(2)의 증명.** $K_0 = \mathbb{R}$이면 $h_p = -1$인 소수가 없으므로 (1)을 $n = 0$인 열에 써서 $h_{\mathbb{R}} = 1$을 얻는다. $K_0 = \mathbb{Q}_q$이면 $h_p = -1$일 수 있는 소수는 $q$뿐이므로 (1)을 $q$ 하나로 된 열에 쓰면 $h_{\mathbb{R}} \cdot h_q = 1$이고, $h_{\mathbb{R}} = 1$이므로 $h_q = 1$이다. 마지막 문장은 $m = 1$인 경우이다.

**(3)의 증명.** 가정은 $K_0$을 뺀 모든 $K$에서 $(a, b)_K = 1$이라는 것이다. (2)에 의해 $K_0$에서도 $1$이다. 기호의 (8)의 (i)에 의해 방정식 $ax^2 + by^2 - z^2 = 0$은 모든 곳에서 [[local-solvability|국소에서 풀리고]], [[local-global-for-ternary-diagonal-forms|세 변수 대각형의 국소–대역 원리]]의 (1)에 의해 $\mathbb{Q}$에서 풀린다. 마지막 문장은 국소에서 풀린다는 것의 (1)이다.

**(4)의 증명.** 세 짝에서 모두 둘째 수가 양수이므로 기호의 (7)에 의해 $\mathbb{R}$에서의 값은 $1$이다. $-1$, $2$, $\ell$, $\ell'$에서, 진술이 뺀 소수가 아닌 소수의 지수는 모두 $0$이므로 곱 공식의 (2)에 의해 그 소수에서의 값은 $1$이다. $c$가 $\ell$로 나누어떨어지지 않는 정수이면 [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (3)의 (ii)와 (1)의 (iii)에 의해 $(\ell, c)_{\ell} = \left(\frac{c}{\ell}\right)$이다. $c$에 $-1$, $2$, $\ell'$을 넣고 기호의 (1)로 자리를 바꾸면 $\ell$에서의 세 값을 얻고, $\ell$과 $\ell'$을 바꾸면 $(\ell, \ell')_{\ell'}$을 얻는다. 소수 $2$에서의 값은 [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (2)와 (3)이다. (i)에서는 $-1 \equiv 3 \pmod 4$를 쓴다. 정수의 합동은 $2$진 정수에서 읽어도 같은 말이다([[p-adic-integers|p진 정수환]]의 (4)의 (i)).

**(5)의 증명.** (4)에 의해 (i)과 (ii)에서는 열 $2, \ell$을, (iii)에서는 열 $2, \ell, \ell'$을 쓸 수 있다. (i)에서 곱 공식의 (3)의 등식은 $(-1, \ell)_2 \cdot \left(\frac{-1}{\ell}\right) = 1$, 곧 두 부호가 같다는 것이다. $(-1, \ell)_2 = 1$인 것이 정확히 $\ell \equiv 1 \pmod 4$일 때이므로 진술의 말이 된다. (ii)도 같다. (iii)에서 등식은
$$
(\ell, \ell')_2 \cdot \left(\frac{\ell'}{\ell}\right)\left(\frac{\ell}{\ell'}\right) = 1
$$
이고, 이것은 두 르장드르 기호의 곱이 $(\ell, \ell')_2$와 같다는 말이다.

이것이 이차 상호법칙의 (3)과 같은 말임을 확인한다. $\ell = 2k + 1$, $\ell' = 2k' + 1$이면 이차 상호법칙의 (3)은 두 기호의 곱이 $(-1)^{kk'}$이라고 말한다. $(-1)^{kk'} = -1$인 것은 정확히 $kk'$이 홀수일 때, 곧 $k$와 $k'$이 모두 홀수일 때이고, 그것은 $\ell \equiv \ell' \equiv 3 \pmod 4$라는 말이다.
:::

## 예시와 반례

:::example[소수 2 를 빼고 판정하기]
$5x^2 + 11y^2 = z^2$을 봅시다. 계수가 양수이므로 실수에서 풀립니다. $5$와 $11$이 아닌 홀수인 소수에서는 기호가 $1$입니다. $(5, 11)_5 = \left(\frac{11}{5}\right) = \left(\frac{1}{5}\right) = 1$이고, $5 \equiv 4^2 \pmod{11}$이므로 $(5, 11)_{11} = \left(\frac{5}{11}\right) = 1$입니다. (3)에 의해 소수 $2$에서의 계산을 하지 않고도 유리수해가 있다고 말할 수 있습니다. 실제로 $5 + 11 = 4^2$이므로 $(1, 1, 4)$가 해입니다.
:::

:::counterexample[두 곳에서만 풀리지 않는 방정식]
(3)에서 빼도 되는 곳은 하나입니다. $-x^2 + 3y^2 = z^2$은 $\mathbb{R}$와, $2$와 $3$이 아닌 모든 소수의 $\mathbb{Q}_p$에서 $(0, 0, 0)$이 아닌 해를 갖습니다. $(-1, 3)$의 값이 $1$이기 때문입니다. 그러나 (4)의 (i)에 의해 $(-1, 3)_2 = (-1, 3)_3 = -1$이므로 $\mathbb{Q}_2$와 $\mathbb{Q}_3$에서 풀리지 않고, $\mathbb{Q}$에서도 풀리지 않습니다.
:::

:::example[두 기호의 곱에 쓰기]
$\mathbb{R}$와 모든 소수에서 $(2, 5)$와 $(3, 5)$의 값을 봅시다. 두 기호는 $5$에서 모두 $-1$이므로($2$와 $3$은 법 $5$의 이차비잉여입니다) 그곳에서 곱 $h_5$는 $1$입니다. $(2, 5)_2 = -1$이고 $(3, 5)_2 = 1$이므로 $h_2 = -1$입니다. $2$와 $3$이 아닌 모든 곳에서 $h_K = 1$이므로 (1)에 의해 $h_3 = -1$이어야 합니다. 실제로 $(2, 5)_3 = 1$이고 $(3, 5)_3 = \left(\frac{5}{3}\right) = -1$입니다.
:::

## 확인 질문

:::check[$(21, 33)_3$을 계산하지 않고 구할 수 있는가?]
$21 = 3 \cdot 7$, $33 = 3 \cdot 11$이므로 $-1$이 나올 수 있는 소수는 $2$, $3$, $7$, $11$입니다. $21 \equiv 1 \pmod 4$이므로 $(21, 33)_2 = 1$입니다. $(21, 33)_7 = \left(\frac{33}{7}\right) = \left(\frac{5}{7}\right) = -1$이고 $(21, 33)_{11} = \left(\frac{21}{11}\right) = \left(\frac{10}{11}\right) = -1$입니다. 실수에서의 값은 $1$이므로, 곱이 $1$이 되려면 $(21, 33)_3 = 1$이어야 합니다.
:::

:::check[(1)을 써서 $(5, 13)_{13}$에서 $(5, 13)_5$를 구하면?]
$5 \equiv 1 \pmod 4$이므로 $(5, 13)_2 = 1$입니다. 그래서 $-1$이 나올 수 있는 곳은 $5$와 $13$뿐이고, (1)에 의해 두 값은 같습니다. $13 \equiv 3 \pmod 5$이고 $3$은 법 $5$의 이차비잉여이므로 둘 다 $-1$입니다. 이것은 $5$와 $13$에 관한 [[quadratic-reciprocity|이차 상호법칙]]의 계산과 같습니다.
:::
