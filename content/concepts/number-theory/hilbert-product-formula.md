---
title: 힐베르트 기호의 곱 공식
title_en: Product Formula for the Hilbert Symbol
aliases: [힐베르트 상호법칙, 힐베르트 기호의 값의 곱은 1 이다, Hilbert reciprocity, Hilbert reciprocity law, product formula for Hilbert symbols]
kind: theorem
field: number-theory
msc: ["11E08", "11A15"]
level: undergrad
summary: 0 이 아닌 유리수 a, b 를 고정하면 p진수체에서의 힐베르트 기호가 −1 인 소수 p 는 유한 개이고, 그 소수들에서의 값과 실수에서의 값을 모두 곱하면 1 이다. 곧 실수체와 모든 p진수체 가운데 기호가 −1 인 것의 개수는 언제나 짝수이다. 쌍선형성으로 a, b 가 −1 이거나 소수인 경우로 줄인 뒤 이차 상호법칙과 두 보충 법칙으로 증명한다.
requires: [prime-number, finite-set, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, even-and-odd, congruence-modulo-n, rational-numbers-field, exponent-of-a-prime-in-a-rational-number, product-formula-for-absolute-values, finite-product-of-reals, subgroup-criteria, group-homomorphism, homomorphism-kernel-and-image, legendre-symbol, legendre-symbol-of-minus-one, legendre-symbol-of-two, quadratic-reciprocity, p-adic-numbers, p-adic-integers, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, hilbert-symbol-is-bilinear-and-nondegenerate]
proof: full
sources:
  - ref: hasse-principle-blueprint
    loc: "Global properties of the Hilbert symbol, 첫째 Theorem 과 그 증명, blueprint/src/hilbert_symbol.tex:333–365; 둘째 Theorem 과 그 증명, 같은 파일:367–379"
    checked: original
    note: "(2)와 (3)의 진술과 증명의 길이다. 출처도 쌍선형성으로 a, b 가 −1 이거나 소수인 경우로 줄여 기호의 값을 하나씩 적고, 곱이 1 이라는 것은 그 값들과 이차 상호법칙에서 바로 나온다고 적는다. 출처는 소수 전체에 ∞ 를 더한 집합 V 위의 곱으로 진술하고, 이 항목은 실수에서의 값과 유한 개의 소수에서의 값의 곱으로 진술한다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "almost_all_one, HasseMinkowski/HilbertSymbol/Reciprocity.lean:57; hilbertReciprocity_of_generators, 같은 파일:488; hilbertProd_neg_one_neg_one, 같은 파일:814; hilbertProd_neg_one_prime, 같은 파일:832; hilbertProd_prime_self, 같은 파일:884; hilbertProd_two_prime, 같은 파일:1035; hilbertProd_prime_prime, 같은 파일:1069; hilbertReciprocity, 같은 파일:1126"
    checked: original
    note: "(2)와 (3)의 형식 증명이다. (2)는 a, b 의 분자와 분모를 나누지 않는 홀수인 소수에서 값이 1 이라는 것으로 보인다. (3)은 생성원의 짝 (−1, −1), (−1, p), (p, p), (p, q) 로 줄여 하나씩 확인하고, 소수 2 가 든 (2, q) 는 따로 보인다. 반례 '실수를 빠뜨린 곱'의 두 기호는 hilbertProd_neg_one_neg_one 의 것이다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.2 Legendre and Hilbert symbols, Remark 15, p.10"
    checked: original
    note: "출처는 이 정리를 'Artin’s Global Product Formula for Hilbert Symbols' 라 부르고, 하나를 뺀 모든 기호가 마지막 하나를 정한다는 꼴로 증명 없이 적는다."
  - ref: liu-mcosker-legendre
    loc: "2 Hasse invariant and Jacobi symbol, p.3"
    checked: original
    note: "(3)을 'Hilbert’s reciprocity law' 라는 이름으로 증명 없이 적는다. 출처는 실수에서의 값과 모든 소수에서의 값의 곱으로 쓴다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "not_realizable_of_single_neg, HasseMinkowski/HilbertSymbol/Existence.lean:549–564"
    checked: original
    note: "a > 0 이면 기호가 −1 인 소수가 하나뿐일 수 없다는 정리로, (4)의 한 경우이다. 첫째 확인 질문은 같은 사실을 a 와 b 의 부호에 대한 물음으로 바꾼 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a$, $b$는 $0$이 아닌 [[rational-numbers-field|유리수]]이다. $(a, b)_{\mathbb{R}}$와, [[prime-number|소수]] $p$에 대한 $(a, b)_p$는 [[hilbert-symbol|힐베르트 기호]]이다. 유리수에서 $p$의 지수는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 것이다. $1$과 $-1$의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이고, 빈 곱은 $1$이다. 원소의 개수 $|T|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

1. (부호의 곱) 소수 $p$마다 $1$이나 $-1$인 수 $s_p$가 정해져 있고, $s_p = -1$인 소수 $p$ 전체의 집합 $T$가 유한집합이라 하자. $p_1, \dots, p_n$($n \ge 0$)이 서로 다른 소수의 열이고 $T$의 원소를 모두 항으로 가지면
   $$
   s_{p_1} \cdots s_{p_n} = (-1)^{|T|}
   $$
   이다. 곧 이 곱은 그런 열을 어떻게 잡아도 같다.
2. (유한 개의 소수) $(a, b)_p = -1$이면 $p = 2$이거나, $a$에서 $p$의 지수가 $0$이 아니거나, $b$에서 $p$의 지수가 $0$이 아니다. $(a, b)_p = -1$인 소수 $p$ 전체의 집합은 유한집합이다. 나머지 모든 소수에서는 $(a, b)_p = 1$이다.
3. (곱 공식) $p_1, \dots, p_n$($n \ge 0$)이 서로 다른 소수의 열이고 $(a, b)_p = -1$인 소수 $p$를 모두 항으로 가지면
   $$
   (a, b)_{\mathbb{R}} \cdot \bigl((a, b)_{p_1} \cdots (a, b)_{p_n}\bigr) = 1
   $$
   이다. (2)에 의해 그런 열은 언제나 있다. 열에 들지 않은 소수에서는 기호가 모두 $1$이고, 기호가 $1$인 소수가 항으로 더 있어도 된다.
4. ($-1$의 개수) $(a, b)_{\mathbb{R}} = 1$이면 $(a, b)_p = -1$인 소수 $p$는 짝수 개이고, $(a, b)_{\mathbb{R}} = -1$이면 홀수 개이다. 곧 $\mathbb{R}$와 모든 소수 $p$의 $\mathbb{Q}_p$ 가운데 힐베르트 기호가 $-1$인 체의 개수는 짝수이다. $0$개인 경우도 있다.
:::

:::english
Let $a$ and $b$ be nonzero rational numbers. The symbols $(a, b)_{\mathbb{R}}$ and $(a, b)_p$ for prime numbers $p$ are Hilbert symbols, and the exponent of $p$ in a rational number is that of the entry on exponents of primes in rational numbers. Products of sequences of $1$ and $-1$ are finite products of real numbers; the empty product is $1$.

1. (Products of signs) Suppose that a number $s_p$ equal to $1$ or $-1$ is given for each prime $p$ and that the set $T$ of all primes $p$ with $s_p = -1$ is finite. If $p_1, \dots, p_n$ ($n \ge 0$) is a sequence of distinct primes containing every element of $T$, then $s_{p_1} \cdots s_{p_n} = (-1)^{|T|}$. That is, the product is the same for every such sequence.
2. (Finitely many primes) If $(a, b)_p = -1$, then $p = 2$, or the exponent of $p$ in $a$ is not $0$, or the exponent of $p$ in $b$ is not $0$. The set of all primes $p$ with $(a, b)_p = -1$ is finite. For all other primes $(a, b)_p = 1$.
3. (Product formula) If $p_1, \dots, p_n$ ($n \ge 0$) is a sequence of distinct primes containing every prime $p$ with $(a, b)_p = -1$, then $(a, b)_{\mathbb{R}} \cdot \bigl((a, b)_{p_1} \cdots (a, b)_{p_n}\bigr) = 1$. By (2) such a sequence always exists. The symbol is $1$ at every prime not in the sequence, and the sequence may contain further primes at which the symbol is $1$.
4. (Number of $-1$'s) The number of primes $p$ with $(a, b)_p = -1$ is even if $(a, b)_{\mathbb{R}} = 1$ and odd if $(a, b)_{\mathbb{R}} = -1$. That is, among $\mathbb{R}$ and the fields $\mathbb{Q}_p$ for all primes $p$, the number of fields in which the Hilbert symbol is $-1$ is even, possibly $0$.
:::

## 직관

두 유리수 $a$, $b$를 정하면 부호가 줄줄이 나옵니다. $\mathbb{R}$에서 하나, 소수 $2$, $3$, $5$, $7$, …에서 하나씩입니다. 부호마다 서로 다른 체에서 방정식 $ax^2 + by^2 = z^2$이 풀리는지를 따로 물어 얻은 답이므로, 서로 아무 상관이 없어 보입니다. 이 정리는 그렇지 않다고 말합니다. 풀리지 않는 체의 개수는 언제나 짝수입니다.

무한히 많은 부호를 곱하는 것처럼 보이지만, 실제로 곱하는 것은 유한 개입니다. $a$, $b$의 지수가 모두 $0$인 홀수 소수에서는 답이 늘 "풀린다"이기 때문입니다. 그래서 (3)은 무한한 곱을 쓰지 않고, $-1$이 나올 수 있는 소수를 빠짐없이 담은 열로 진술합니다. [[product-formula-for-absolute-values|절댓값의 곱 공식]]과 같은 꼴입니다.

증명에서 정수론이 들어오는 곳은 $a$, $b$가 $-1$이거나 소수인 몇 경우뿐입니다. 서로 다른 홀수 소수 $\ell$, $\ell'$에서는 $\ell$에서의 부호가 "$\ell'$이 법 $\ell$로 제곱인가"이고 $\ell'$에서의 부호가 "$\ell$이 법 $\ell'$로 제곱인가"입니다. 두 답이 언제 같고 언제 다른지를 말하는 것이 [[quadratic-reciprocity|이차 상호법칙]]이고, 다를 때 모자라는 부호 하나를 소수 $2$가 채웁니다.

## 증명

:::idea
$a$, $b$를 이루는 소수와 $2$를 모두 담은 열을 하나 정하고, 그 위의 곱을 $H(x, y)$라 한다. 쌍선형성에 의해 $H$는 두 변수 각각에서 준동형이므로, $x$와 $y$가 $-1$이거나 열의 소수일 때만 $H(x, y) = 1$임을 확인하면 된다. 남은 다섯 경우는 앞의 공식과 이차 상호법칙, 두 보충 법칙으로 계산한다. 마지막으로 (1)을 써서 다른 열로 옮긴다.
:::

:::hint
$(\ell, \ell')$의 경우에 $-1$이 나올 수 있는 소수는 $2$, $\ell$, $\ell'$뿐입니다. 세 값을 적어 보세요.
:::

:::proof
**(1)의 증명.** $1$과 $-1$의 열 $t_1, \dots, t_n$에서 $t_i = -1$인 $i$의 개수가 $r$이면 $t_1 \cdots t_n = (-1)^r$임을 $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 0$이면 두 쪽이 모두 $1$이다. $n$에서 성립하면 $t_1 \cdots t_{n+1} = (t_1 \cdots t_n)\,t_{n+1}$이고([[finite-product-of-reals|실수의 유한 곱]]의 (1)), $t_{n+1} = 1$이면 개수와 곱이 그대로이며 $t_{n+1} = -1$이면 개수가 $1$ 늘고 곱에 $-1$이 곱해진다. 이제 $t_i = s_{p_i}$로 둔다. $p_i$가 서로 다르고 $T$의 원소가 모두 항으로 나오므로, $i$에 $p_i$를 대응시키면 $s_{p_i} = -1$인 $i$ 전체에서 $T$로의 전단사가 된다. 따라서 $r = |T|$이다.

**(2)의 증명.** $p$가 홀수이고 $a$, $b$에서 $p$의 지수가 모두 $0$이면 [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (4)에 의해 $(a, b)_p = 1$이다. 이것이 첫 문장이다. $a$를 기약분수로 쓰면 $a$에서 $p$의 지수가 $0$이 아닌 것은 정확히 $p$가 분자나 분모를 나눌 때이고([[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (2)의 (iii)), 그런 소수 전체의 집합은 유한집합이다([[product-formula-for-absolute-values|절댓값의 곱 공식]]의 (2)). $b$에서도 같다. $2$와, $a$나 $b$에서 지수가 $0$이 아닌 소수를 모두 모은 집합을 $U$라 하자. $U$는 유한집합이고([[disjoint-union-count|서로소인 합집합의 개수]]의 (3)), $(a, b)_p = -1$인 소수는 모두 $U$에 든다.

**(3)의 증명.** (1)을 $s_p = (a, b)_p$에 쓰면, 진술의 조건을 만족하는 열 가운데 하나에서 등식을 보이면 된다. $U$의 원소를 빠짐없이 한 번씩 늘어놓은 열 $p_1, \dots, p_n$을 하나 잡는다. $2$가 이 열의 항이다.

*두 변수의 준동형.* 이 열에 들지 않은 모든 소수에서 지수가 $0$인 유리수 $x \ne 0$ 전체의 집합을 $A$라 하자. 곱의 지수는 지수의 합이고 역수의 지수는 부호를 바꾼 것이므로(유리수에서 소수의 지수의 (3)), [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $A$는 $0$이 아닌 유리수의 곱셈군의 부분군이다. $-1$과 $p_1, \dots, p_n$, 그리고 $a$와 $b$는 $A$의 원소이다. $x, y \in A$에 대하여
$$
\begin{aligned}
&H(x, y) \\
&= (x, y)_{\mathbb{R}} \cdot \bigl((x, y)_{p_1} \cdots (x, y)_{p_n}\bigr)
\end{aligned}
$$
로 둔다. [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]]의 (1)을 $\mathbb{R}$와 $\mathbb{Q}_{p_1}, \dots, \mathbb{Q}_{p_n}$에 쓰고 항별로 곱하면(실수의 유한 곱의 (3)) $H(xx', y) = H(x, y)\,H(x', y)$이다. 또 기호가 대칭이므로 $H(x, y) = H(y, x)$이다. 따라서 $y$를 고정하면 $x$에 $H(x, y)$를 대응시키는 함수 $A \to \{1, -1\}$은 [[group-homomorphism|군 준동형]]이고, $H(x, y) = 1$인 $x$ 전체는 그 [[homomorphism-kernel-and-image|핵]]이어서 $A$의 부분군이다.

*생성원으로 줄이기.* $S = \{-1, p_1, \dots, p_n\}$이라 하자. $x \in A$에서 $p_i$의 지수를 $k_i$라 하면 절댓값의 곱 공식의 (4)에 의해 $x = p_1^{k_1} \cdots p_n^{k_n}$이거나 $x = -p_1^{k_1} \cdots p_n^{k_n}$이다. 그래서 $S$의 원소를 모두 갖는 $A$의 부분군은 $A$뿐이다. 모든 $x, y \in S$에서 $H(x, y) = 1$이라 하자. $y \in S$를 고정하면 핵이 $S$의 원소를 모두 가지므로 모든 $x \in A$에서 $H(x, y) = 1$이다. 이제 $x \in A$를 고정하면 대칭에 의해 $H(y, x) = 1$인 $y$ 전체가 $S$의 원소를 모두 갖는 부분군이므로, 모든 $x, y \in A$에서 $H(x, y) = 1$이다. 특히 $H(a, b) = 1$이다.

*생성원에서의 값.* $x, y \in S$라 하자. $H(x, y) = H(y, x)$이므로 다음 다섯 경우를 보면 된다. $\ell$과 $\ell'$은 열에 있는 서로 다른 홀수인 소수이다. (2)의 첫 문장에 의해, $H(x, y)$의 항 가운데 $2$에서의 값과, $x$나 $y$와 같은 소수에서의 값 말고는 모두 $1$이다. 정수의 합동은 $p$진 정수에서 읽어도 같은 말이다([[p-adic-integers|p진 정수환]]의 (4)의 (i)).

- $(-1, -1)$: [[hilbert-symbol|힐베르트 기호]]의 (7)에 의해 $(-1, -1)_{\mathbb{R}} = -1$이고, $-1 \equiv 3 \pmod 4$이므로 [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (2)에 의해 $(-1, -1)_2 = -1$이다. 곱은 $1$이다.
- $(-1, 2)$와 $(2, 2)$: $-1 \cdot 1^2 + 2 \cdot 1^2 = 1^2$이고 $2 \cdot 1^2 + 2 \cdot 1^2 = 2^2$이므로 유리수체에서의 기호가 $1$이다. 힐베르트 기호의 (8)의 (ii)에 의해 모든 항이 $1$이다.
- $(-1, \ell)$과 $(\ell, \ell)$: 힐베르트 기호의 (6)에 의해 모든 항에서 $(\ell, \ell)$의 값은 $(\ell, -1)$의 값과 같으므로 앞의 것만 보면 된다. $\ell > 0$이므로 $\mathbb{R}$에서의 값은 $1$이다. 소수 $2$에서의 값은 소수 2 의 힐베르트 기호의 (2)에 의해 $\ell \equiv 1 \pmod 4$이면 $1$, $\ell \equiv 3 \pmod 4$이면 $-1$이다. $\ell$에서의 값은 홀수인 소수의 힐베르트 기호의 (3)의 (ii)와 (1)의 (iii)에 의해 $\left(\frac{-1}{\ell}\right)$이고, [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 소수 $2$에서의 값과 같다. 같은 부호 둘의 곱은 $1$이다.
- $(2, \ell)$: $\mathbb{R}$에서의 값은 $1$이다. 소수 $2$에서의 값은 소수 2 의 힐베르트 기호의 (3)에 의해 $\ell$이 법 $8$로 $1$이나 $7$과 합동이면 $1$, $3$이나 $5$와 합동이면 $-1$이다. $\ell$에서의 값은 $\left(\frac{2}{\ell}\right)$이고, [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 소수 $2$에서의 값과 같다. 곱은 $1$이다.
- $(\ell, \ell')$: $\mathbb{R}$에서의 값은 $1$이다. $\ell$에서의 값은 $\left(\frac{\ell'}{\ell}\right)$이고 $\ell'$에서의 값은 $\left(\frac{\ell}{\ell'}\right)$이다. 소수 $2$에서의 값은 $\ell \equiv \ell' \equiv 3 \pmod 4$일 때만 $-1$이다. [[quadratic-reciprocity|이차 상호법칙]]의 (3)에 의해 두 르장드르 기호의 곱도 바로 그때만 $-1$이다. 곱은 $1$이다.

**(4)의 증명.** $(a, b)_p = -1$인 소수 전체의 집합을 $T$라 하면, (1)과 (3)에 의해 $(a, b)_{\mathbb{R}}\,(-1)^{|T|} = 1$이다. 그래서 $(a, b)_{\mathbb{R}} = (-1)^{|T|}$이고, 이 값은 $|T|$가 짝수이면 $1$, 홀수이면 $-1$이다. 둘째 문장은 여기에 $\mathbb{R}$를 함께 센 것이다.
:::

## 예시와 반례

:::example[두 음수 −6 과 −10]
$a = -6$, $b = -10$이라 합시다. (2)에 의해 $-1$이 나올 수 있는 소수는 $2$, $3$, $5$뿐입니다. 둘 다 음수이므로 $(-6, -10)_{\mathbb{R}} = -1$이고, (4)에 의해 $-1$인 소수는 홀수 개여야 합니다. 직접 계산합시다.

- $p = 3$: $-6 = 3 \cdot (-2)$이고 $3 \nmid 10$이므로 값은 $\left(\frac{-10}{3}\right)$입니다. $-10 \equiv 2 \pmod 3$이므로 $-1$입니다.
- $p = 5$: 같은 방법으로 값은 $\left(\frac{-6}{5}\right)$이고, $-6 \equiv 4 = 2^2 \pmod 5$이므로 $1$입니다.
- $p = 2$: $-6 = 2 \cdot (-3)$, $-10 = 2 \cdot (-5)$입니다. $-3 \equiv 1 \pmod 4$이므로 $(-3, -5)_2 = 1$이고, $-3 \equiv 5$, $-5 \equiv 3 \pmod 8$이므로 [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (4)에 의해 값은 $1 \cdot (-1) \cdot (-1) = 1$입니다.

$-1$인 소수는 $3$ 하나이고, 열 $2, 3, 5$에서 곱은 $(-1) \cdot \bigl(1 \cdot (-1) \cdot 1\bigr) = 1$입니다. 열을 $3$ 하나로 줄이거나 $7$을 더해도 곱은 같습니다.
:::

:::counterexample[실수를 빠뜨린 곱]
(3)에서 $(a, b)_{\mathbb{R}}$를 빼고 소수에서의 값만 곱하면 $1$이 아닐 수 있습니다. $a = b = -1$이면 $(-1, -1)_2 = -1$이고 나머지 소수에서는 모두 $1$이므로, 소수에서의 값만 곱하면 $-1$입니다. $\mathbb{R}$에서의 값 $-1$까지 곱해야 $1$이 됩니다.
:::

:::counterexample[소수 3 을 빠뜨린 열]
열이 $-1$인 소수를 모두 담아야 한다는 조건을 뺄 수 없습니다. $a = -1$, $b = 3$이면 $(-1, 3)_{\mathbb{R}} = 1$이고 $(-1, 3)_2 = (-1, 3)_3 = -1$입니다. 소수 $2$ 하나로 된 열에서는 곱이 $1 \cdot (-1) = -1$입니다.
:::

## 확인 질문

:::check[$(a, b)_p = -1$인 소수 $p$가 $7$ 하나뿐이면 $a$와 $b$의 부호는 어떠한가?]
둘 다 음수입니다. $-1$인 소수가 홀수 개이므로 (4)에 의해 $(a, b)_{\mathbb{R}} = -1$이고, [[hilbert-symbol|힐베르트 기호]]의 (7)에 의해 $a < 0$, $b < 0$입니다.
:::

:::check[(3)에서 $n = 0$인 열을 쓸 수 있는 것은 언제인가?]
$(a, b)_p = -1$인 소수가 하나도 없을 때입니다. 그때 등식은 $(a, b)_{\mathbb{R}} \cdot 1 = 1$이므로 실수에서의 값도 저절로 $1$입니다. 예를 들어 $a = 4$, $b = -7$이면 $4$가 제곱이므로 모든 소수에서 기호가 $1$입니다.
:::
