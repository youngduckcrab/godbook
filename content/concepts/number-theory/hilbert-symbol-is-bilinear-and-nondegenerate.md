---
title: 힐베르트 기호의 쌍선형성과 비퇴화성
title_en: Bilinearity and Nondegeneracy of the Hilbert Symbol
aliases: [힐베르트 기호의 곱셈성, 국소체의 힐베르트 기호는 쌍선형이다, 두 힐베르트 기호의 값을 함께 정하기, bilinearity of the Hilbert symbol, nondegeneracy of the Hilbert symbol]
kind: theorem
field: number-theory
msc: ["11E08", "11S99"]
level: undergrad
summary: 실수체와 p진수체에서 힐베르트 기호는 각 자리에서 곱셈적이고, 제곱이 아닌 수 a 마다 기호가 −1 인 상대가 있다. 따라서 기호가 1 인 상대 전체는 지표가 2 인 부분군이다. 또 한 수 x 가 만족할 두 조건 (x, d₁) = s₁ 과 (x, d₂) = s₂ 가 각각 풀릴 때, 함께 풀리지 않는 것은 정확히 d₁d₂ 가 제곱이고 s₁ 과 s₂ 가 다를 때라는 것을 증명한다. 유리수체에서는 쌍선형이 아니라는 것을 반례로 보인다.
requires: [prime-number, field, group-homomorphism, power-in-a-group, subgroup, left-coset, lagrange-theorem, injective-surjective-bijective, number-of-elements-is-unique, integers-modulo-n, quadratic-residue, square-root-exists, order-properties-of-reals, p-adic-numbers, p-adic-integers, squares-in-p-adic-numbers, squares-in-2-adic-numbers, ternary-form-with-unit-coefficients, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two]
proof: full
sources:
  - ref: hasse-principle-blueprint
    loc: "Local Properties, 마지막 Theorem 과 그 증명, blueprint/src/hilbert_symbol.tex:276–319"
    checked: original
    note: "(1)의 진술과 증명이다. 출처도 실수에서는 부호로, 소수 p 에서는 공식의 각 인수가 곱셈적이라는 것으로 증명한다. 출처의 기호는 0 도 허락하므로 0 인 경우를 따로 말한다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.2 Legendre and Hilbert symbols, 성질 1, p.10"
    checked: original
    note: "출처는 쌍선형이라는 것을 홀수인 소수의 공식에서 나오는 성질로 적는다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "exists_hilbertSym_eq_neg_one_real, HasseMinkowski/HilbertSymbol/Local.lean:146; exists_hilbertSym_eq_neg_one_padic, 같은 파일:436"
    checked: original
    note: "(2)에 해당하는 정리이다. 0 이 아니고 제곱이 아닌 c 에 대하여 기호가 −1 인 x 가 있다는 것을 실수와 p진수에서 따로 진술한다. (3)은 그런 상대를 종류마다 적은 것이다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "exists_hilbertSym_two_prescribed, HasseMinkowski/HilbertSymbol/Local.lean:561–643"
    checked: original
    note: "c₁, c₂, c₁c₂ 가 모두 제곱이 아니면 두 기호의 값을 함께 정할 수 있다는 정리이다. 출처는 네 부호의 짝을 하나씩 다루고 (2)를 세 번 쓴다. (5)는 c₁ 이나 c₂ 가 제곱인 경우와 c₁c₂ 가 제곱인 경우까지 넣어 함께 풀리지 않는 때를 정하고, 증명은 (2)를 d₁d₂ 에 한 번만 쓴다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "hilbertSym_real_mul_left, HasseMinkowski/HilbertSymbol/Real.lean:61; hilbertSym_padic_odd_mul_left, HilbertSymbol/Padic.lean:914; hilbertSym_padic_two_mul_left, HilbertSymbol/Two.lean:1554"
    checked: original
    note: "(1)의 형식 증명이다. 실수에서는 부호로, 홀수인 소수와 2 에서는 공식의 인수가 하나씩 곱셈적이라는 것으로 보인다. 이 항목의 증명과 같은 길이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion algebras and Brauer group, Lemma 7.13, p.86"
    checked: original
    note: "(1)에 해당하는 것을 표수가 2 가 아닌 체의 사원수 대수 (a, b)_F 의 브라우어 군에서의 곱으로 증명한다. 그 값은 부호가 아니라 대수의 류이고, 국소체에서만 부호 하나가 된다(Lemma 7.30, p.93). 반례 '유리수체에서의 (−1, 3), (−1, 7), (−1, 21)' 은 유리수체에서 부호로 읽으면 깨지는 예이다."
  - ref: liu-mcosker-legendre
    loc: "2 Hasse invariant and Jacobi symbol, Lemma 2.1 의 (1-c), p.3"
    checked: original
    note: "(1)의 첫째 등식을 0 이 아닌 정수에 대하여 증명 없이 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$K$는 $\mathbb{R}$이거나, 어떤 [[prime-number|소수]] $p$에 대한 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$이다. $K^{\times}$는 $0$이 아닌 원소의 군이고, $(a, b)_K$와 $\mathsf{N}_K(a)$는 [[hilbert-symbol|힐베르트 기호]]의 것이다. $K^{\times}$의 원소가 제곱이라는 것은 $K$의 어떤 원소의 제곱이라는 뜻이다. $\{1, -1\}$은 곱셈으로 군이다.

**종류의 대표.** $K$에 따라 $K^{\times}$의 유한 부분집합 $R$을 다음과 같이 정한다.

- $K = \mathbb{R}$이면 $R = \{1, -1\}$이다.
- $K = \mathbb{Q}_p$이고 $p$가 홀수이면, 법 $p$의 [[quadratic-residue|이차비잉여]]인 정수 $\varepsilon$을 하나 정하고 $R = \{1, \varepsilon, p, \varepsilon p\}$이다.
- $K = \mathbb{Q}_2$이면 $R = \{1, -1, 5, -5, 2, -2, 10, -10\}$이다.

모든 $x \in K^{\times}$에 대하여 $x = cy^2$인 $y \in K^{\times}$가 있는 $c \in R$이 정확히 하나 있다. 이 $c$를 $x$의 종류라 하자.

다음이 성립한다. 아래에서 $a$, $b$, $c$, $x$는 $K^{\times}$의 원소이다.

1. (쌍선형성) $(a, bc)_K = (a, b)_K (a, c)_K$이고 $(ab, c)_K = (a, c)_K (b, c)_K$이다. 곧 $a$를 고정하면 $x$에 $(a, x)_K$를 대응시키는 함수 $K^{\times} \to \{1, -1\}$은 [[group-homomorphism|군 준동형]]이고, $x$에 $(x, a)_K$를 대응시키는 함수도 그렇다.
2. (비퇴화성) $a$가 제곱인 것은 정확히 모든 $b$에 대하여 $(a, b)_K = 1$일 때이다. 곧 $a$가 제곱이 아니면 $(a, b)_K = -1$인 $b$가 있다.
3. ($-1$을 주는 상대) $a$가 제곱이 아니라 하자. 다음 $b$에서 $(a, b)_K = -1$이다.
   - (i) $K = \mathbb{R}$이면 $b = -1$.
   - (ii) $K = \mathbb{Q}_p$이고 $p$가 홀수일 때, $a$의 종류가 $\varepsilon$이면 $b = p$, $a$의 종류가 $p$나 $\varepsilon p$이면 $b = \varepsilon$.
   - (iii) $K = \mathbb{Q}_2$일 때, $a$의 종류가 $5$이면 $b = 2$. $a$의 종류가 $-1$이나 $-5$이면 $b = -1$. $a$의 종류가 $2$, $-2$, $10$, $-10$ 가운데 하나이면 $b = 5$.
4. (절반) $a$가 제곱이 아니라 하자.
   - (i) $\mathsf{N}_K(a) = \{x \in K^{\times} : (a, x)_K = 1\}$은 $K^{\times}$에서 [[lagrange-theorem|지표]]가 $2$인 [[subgroup|부분군]]이다. $(a, b)_K = -1$인 아무 $b$에 대하여 $\{x \in K^{\times} : (a, x)_K = -1\} = b\,\mathsf{N}_K(a)$이다.
   - (ii) $R$의 원소 $c$ 가운데 $(a, c)_K = 1$인 것과 $(a, c)_K = -1$인 것은 개수가 같다. 그 개수는 $\mathbb{R}$에서 $1$, 홀수인 $p$에 대한 $\mathbb{Q}_p$에서 $2$, $\mathbb{Q}_2$에서 $4$이다.
5. (두 조건) $d_1, d_2 \in K^{\times}$이고 $s_1, s_2 \in \{1, -1\}$이라 하자. $(x, d_1)_K = s_1$인 $x$가 있고, $(x, d_2)_K = s_2$인 $x$가 있다고 하자. 두 조건
   $$
   \begin{gathered}
   (x, d_1)_K = s_1, \\
   (x, d_2)_K = s_2
   \end{gathered}
   $$
   을 함께 만족하는 $x \in K^{\times}$가 없는 것은 정확히 $d_1d_2$가 제곱이고 $s_1 \ne s_2$일 때이다.
:::

:::english
Let $K$ be $\mathbb{R}$ or the field $\mathbb{Q}_p$ for a prime number $p$, and let $K^{\times}$ be the group of nonzero elements. The symbol $(a, b)_K$ and the set $\mathsf{N}_K(a)$ are those of the entry on the Hilbert symbol. An element of $K^{\times}$ is a square if it is the square of an element of $K$. The set $\{1, -1\}$ is a group under multiplication.

**Representatives of types.** Let $R = \{1, -1\}$ if $K = \mathbb{R}$; let $R = \{1, \varepsilon, p, \varepsilon p\}$, where $\varepsilon$ is a fixed integer that is a quadratic nonresidue modulo $p$, if $K = \mathbb{Q}_p$ with $p$ odd; and let $R = \{1, -1, 5, -5, 2, -2, 10, -10\}$ if $K = \mathbb{Q}_2$. For every $x \in K^{\times}$ there is exactly one $c \in R$ such that $x = cy^2$ for some $y \in K^{\times}$. We call it the type of $x$.

The following hold for $a, b, c, x \in K^{\times}$.

1. (Bilinearity) $(a, bc)_K = (a, b)_K (a, c)_K$ and $(ab, c)_K = (a, c)_K (b, c)_K$. That is, for fixed $a$ the function $K^{\times} \to \{1, -1\}$ sending $x$ to $(a, x)_K$ is a group homomorphism, and so is the function sending $x$ to $(x, a)_K$.
2. (Nondegeneracy) $a$ is a square exactly when $(a, b)_K = 1$ for every $b$. That is, if $a$ is not a square, then $(a, b)_K = -1$ for some $b$.
3. (Partners giving $-1$) Suppose $a$ is not a square. Then $(a, b)_K = -1$ for the following $b$.
   - (i) If $K = \mathbb{R}$, $b = -1$.
   - (ii) If $K = \mathbb{Q}_p$ with $p$ odd: $b = p$ if the type of $a$ is $\varepsilon$, and $b = \varepsilon$ if it is $p$ or $\varepsilon p$.
   - (iii) If $K = \mathbb{Q}_2$: $b = 2$ if the type of $a$ is $5$; $b = -1$ if it is $-1$ or $-5$; $b = 5$ if it is one of $2$, $-2$, $10$, $-10$.
4. (One half) Suppose $a$ is not a square.
   - (i) $\mathsf{N}_K(a) = \{x \in K^{\times} : (a, x)_K = 1\}$ is a subgroup of index $2$ in $K^{\times}$. For any $b$ with $(a, b)_K = -1$ we have $\{x \in K^{\times} : (a, x)_K = -1\} = b\,\mathsf{N}_K(a)$.
   - (ii) Among the elements $c$ of $R$, those with $(a, c)_K = 1$ and those with $(a, c)_K = -1$ are equal in number. That number is $1$ for $\mathbb{R}$, $2$ for $\mathbb{Q}_p$ with $p$ odd, and $4$ for $\mathbb{Q}_2$.
5. (Two conditions) Let $d_1, d_2 \in K^{\times}$ and $s_1, s_2 \in \{1, -1\}$. Suppose that some $x$ satisfies $(x, d_1)_K = s_1$ and that some $x$ satisfies $(x, d_2)_K = s_2$. Then there is no $x \in K^{\times}$ satisfying both conditions $(x, d_1)_K = s_1$ and $(x, d_2)_K = s_2$ exactly when $d_1d_2$ is a square and $s_1 \ne s_2$.
:::

## 직관

벡터의 내적은 두 자리에서 각각 선형이어서 쌍선형이라 합니다. 여기서는 더하기 대신 곱하기가 있으므로, "쌍선형"은 각 자리에서 곱을 곱으로 보낸다는 말입니다. 이 성질이 있으면 기호를 계산할 때 두 수를 인수로 나누어 하나씩 처리할 수 있습니다.

[[hilbert-symbol|힐베르트 기호]]의 (4)는 두 기호 가운데 하나가 $1$일 때의 곱셈성이고, 어느 체에서나 참입니다. 남은 것은 $-1$과 $-1$이 만나 $1$이 되는가입니다. $\mathbb{R}$과 $\mathbb{Q}_p$에서 그렇다는 것을 앞의 공식에서 읽어 냅니다. (4)의 (i)로 말하면, $z^2 - ax^2$ 꼴의 값이 되지 못하는 수들이 하나의 덩어리를 이룬다는 뜻입니다.

(2)는 기호가 제곱인지를 빠짐없이 알아본다는 말입니다. $a$가 제곱이 아니면 그것을 드러내는 상대가 반드시 있습니다.

(5)는 한 수 $x$에 두 가지 주문을 할 때 언제 부딪치는지를 말합니다. $d_1$과 $d_2$가 제곱을 곱하는 차이뿐이면 두 기호는 늘 같은 값이므로, 서로 다른 값을 주문하면 들어줄 수 없습니다. 부딪치는 까닭은 그것 하나뿐입니다. $d_1d_2$가 제곱이 아니면 두 기호의 값이 서로 다른 $y$가 있고, 한쪽 주문만 맞춘 수에 그런 $y$를 곱해 나머지 주문까지 맞출 수 있습니다.

## 증명

:::idea
(1)은 실수에서는 부호로, 소수에서는 공식의 인수가 하나씩 곱셈적이라는 것으로 보인다. (2)는 (3)에서 나오고, (3)은 종류마다 공식에 넣어 확인한다. (4)는 $-1$을 주는 $b$를 곱하는 것이 두 집합을 맞바꾼다는 것이다. (5)는 (2)를 $d_1d_2$에 써서 두 기호의 값이 다른 $y$를 얻고, 한 조건을 만족하는 수에 필요하면 $y$를 곱한다.
:::

:::hint
(5)에서 $(y, d_1d_2)_K = -1$이면 $(y, d_1)_K$와 $(y, d_2)_K$는 하나가 $1$이고 하나가 $-1$입니다.
:::

:::proof
"기호의 ($n$)", "홀수의 ($n$)", "둘의 ($n$)"은 차례로 [[hilbert-symbol|힐베르트 기호]], [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]], [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 번호이다. $\{1, -1\}$은 군 $\mathbb{Z}^{\times}$이다([[field|가역원과 체]]의 (2)의 (i)).

**종류.** $K = \mathbb{R}$이면 양수는 제곱이고([[square-root-exists|제곱근의 존재]]) $0$이 아닌 수의 제곱은 양수이므로([[order-properties-of-reals|실수의 순서의 성질]]), 양수의 종류는 $1$, 음수의 종류는 $-1$이다. $p$가 홀수이면 법 $p$의 이차비잉여가 있고([[quadratic-residue|이차잉여]]의 (6)의 (iii)) [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (3)을, $p = 2$이면 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (5)를 쓴다. $x \ne 0$이므로 $y \ne 0$이다. $x = cy^2$이면 기호의 (1)에 의해 모든 $a$에서 $(a, x)_K = (a, c)_K$이다. 또 $x$가 제곱인 것은 정확히 그 종류가 $1$일 때이다.

**(1)의 증명.** 기호의 대칭에 의해 첫째 등식만 보이면 된다.

*실수.* $a > 0$이면 기호의 (7)에 의해 모든 $x$에서 $(a, x)_{\mathbb{R}} = 1$이다. $a < 0$이면 $(a, x)_{\mathbb{R}}$는 $x > 0$일 때 $1$, $x < 0$일 때 $-1$이고, 두 수의 곱은 두 수의 부호가 같을 때 양수, 다를 때 음수이다.

*홀수인 $p$.* $a = p^k u$, $b = p^l v$, $c = p^m w$($k$, $l$, $m$은 정수이고 $u$, $v$, $w$는 $\widehat{\mathbb{Z}}_p$의 가역원)라 하면 $bc = p^{l+m}vw$이다. 홀수의 (2)와 (1)의 (i), [[power-in-a-group|거듭제곱]]의 지수법칙에 의해
$$
\begin{aligned}
&(a, bc)_p \\
&= \lambda_p(-1)^{k(l+m)}\lambda_p(u)^{l+m}\lambda_p(vw)^k \\
&= \lambda_p(-1)^{kl}\lambda_p(u)^{l}\lambda_p(v)^{k} \\
&\quad \cdot \lambda_p(-1)^{km}\lambda_p(u)^{m}\lambda_p(w)^{k} \\
&= (a, b)_p (a, c)_p
\end{aligned}
$$
이다.

*$p = 2$.* 먼저 가역원 $u$, $v$, $w$에서 $(u, vw)_2 = (u, v)_2 (u, w)_2$임을 본다. $\lambda_4(u) = 1$이면 둘의 (2)에 의해 세 기호가 모두 $1$이다. $\lambda_4(u) = -1$이면 둘의 (2)에 의해 모든 가역원 $t$에서 $(u, t)_2 = \lambda_4(t)$이고, $\lambda_4$는 둘의 (1)의 (i)에 의해 곱셈적이다. 이제 $a = 2^k u$, $b = 2^l v$, $c = 2^m w$라 하면 $bc = 2^{l+m}vw$이고, 둘의 (4)에 의해
$$
\begin{aligned}
&(a, bc)_2 \\
&= (u, vw)_2\,\lambda_8(u)^{l+m}\lambda_8(vw)^k \\
&= (u, v)_2\,\lambda_8(u)^l\lambda_8(v)^k \\
&\quad \cdot (u, w)_2\,\lambda_8(u)^m\lambda_8(w)^k \\
&= (a, b)_2 (a, c)_2
\end{aligned}
$$
이다.

**(3)의 증명.** $a$를 그 종류로 바꾸어도 기호가 바뀌지 않는다.

(i) 제곱이 아닌 실수는 음수이므로 기호의 (7)에 의해 $(a, -1)_{\mathbb{R}} = -1$이다.

(ii) $\varepsilon$은 $p$로 나누어떨어지지 않는 정수이고 홀수의 (1)의 (iii)에 의해 $\lambda_p(\varepsilon) = -1$이다. 홀수의 (3)의 (ii)에 의해 $(\varepsilon, p)_p = (p, \varepsilon)_p = -1$이고, 같은 번호에서 $k = 1$, $u = \varepsilon$으로 두면 $(\varepsilon p, \varepsilon)_p = \lambda_p(\varepsilon) = -1$이다.

(iii) $(5, 2)_2 = (2, 5)_2 = \lambda_8(5) = -1$이다. $-1 \equiv -5 \equiv 3 \pmod 4$이므로 둘의 (2)에 의해 $(-1, -1)_2 = (-5, -1)_2 = -1$이다. $a = 2u$이고 $u$가 $1$, $-1$, $5$, $-5$ 가운데 하나이면 둘의 (4)에 의해 $(2u, 5)_2 = (u, 5)_2\,\lambda_8(5)$이고, $\lambda_4(5) = 1$이므로 $(u, 5)_2 = 1$이다. 따라서 값은 $-1$이다.

**(2)의 증명.** $a$가 제곱이면 기호의 (2)의 (i)에 의해 모든 $b$에서 값이 $1$이다. 제곱이 아니면 (3)의 $b$가 있다.

**(4)의 증명.** (i) 등식 $\mathsf{N}_K(a) = \{x : (a, x)_K = 1\}$과 이것이 부분군이라는 것은 기호의 (3)이다. (2)에 의해 $(a, b)_K = -1$인 $b$가 있다. 그런 $b$를 아무것이나 잡자. $x \in K^{\times}$에 대하여 (1)에서 $(a, b^{-1}x)_K = (a, b)_K(a, x)_K = -(a, x)_K$이므로, $(a, x)_K = -1$인 것은 정확히 $b^{-1}x \in \mathsf{N}_K(a)$일 때, 곧 $x \in b\,\mathsf{N}_K(a)$일 때이다. 따라서 [[left-coset|잉여류]]는 $\mathsf{N}_K(a)$와 $b\,\mathsf{N}_K(a)$ 둘뿐이고 서로 다르다. 곧 지표는 $2$이다.

(ii) (i)의 $b$에 대하여, $c \in R$에 $bc$의 종류를 대응시키는 함수를 $f : R \to R$라 하자. $f(c) = f(c')$이면 $bc$와 $bc'$이 같은 원소에 제곱을 곱한 것이므로 $c = c't^2$인 $t \in K^{\times}$가 있고, 종류가 하나뿐이므로 $c = c'$이다. 따라서 $f$는 단사이고, $R$이 유한집합이므로 전단사이다. $(a, f(c))_K = (a, bc)_K = -(a, c)_K$이므로 $f$는 값이 $1$인 것들을 값이 $-1$인 것들로, 값이 $-1$인 것들을 값이 $1$인 것들로 옮긴다. 그래서 두 집합의 원소의 개수는 같고, $R$의 원소가 $2$, $4$, $8$개이므로 차례로 $1$, $2$, $4$이다.

**(5)의 증명.** $d_1d_2 = t^2$이고 $t \in K^{\times}$이면 $d_2 = d_1(t/d_1)^2$이므로 기호의 (1)에 의해 모든 $x$에서 $(x, d_1)_K = (x, d_2)_K$이다. 따라서 $s_1 \ne s_2$이면 두 조건을 함께 만족하는 $x$가 없고, $s_1 = s_2$이면 첫째 조건을 만족하는 $x$가 둘째 조건도 만족한다.

$d_1d_2$가 제곱이 아니라 하자. (2)에 의해 $(y, d_1d_2)_K = -1$인 $y \in K^{\times}$가 있고, (1)에 의해 $(y, d_1)_K (y, d_2)_K = -1$이다. 따라서 두 값 가운데 하나는 $1$이고 하나는 $-1$이다. 두 경우는 번호를 바꾸면 같으므로 $(y, d_1)_K = 1$, $(y, d_2)_K = -1$이라 하자. 가정에 의해 $(x_1, d_1)_K = s_1$인 $x_1$이 있다. $(x_1, d_2)_K = s_2$이면 $x_1$이 두 조건을 만족한다. 아니면 $(x_1, d_2)_K = -s_2$이고, (1)에 의해 $(x_1y, d_1)_K = s_1 \cdot 1 = s_1$, $(x_1y, d_2)_K = (-s_2)(-1) = s_2$이므로 $x_1y$가 두 조건을 만족한다.
:::

## 예시와 반례

:::example[인수로 나누어 계산하기]
$(10, 21)_3$을 구합시다. (1)에 의해 $(10, 21)_3 = (10, 3)_3 (10, 7)_3$입니다. $10$과 $7$은 $3$으로 나누어떨어지지 않으므로 뒤의 것은 $1$이고, $10 \equiv 1 \pmod 3$은 제곱이므로 앞의 것도 $1$입니다. 같은 방법으로 $(10, 21)_7 = (10, 3)_7 (10, 7)_7 = \left(\frac{10}{7}\right)$이고, $10 \equiv 3 \pmod 7$은 제곱이 아니므로 값은 $-1$입니다.
:::

:::example[두 주문을 함께 만족하는 2진수]
$K = \mathbb{Q}_2$에서 $(x, -1)_2 = 1$이고 $(x, 2)_2 = -1$인 $x$를 찾읍시다. $(-1) \cdot 2 = -2$는 제곱이 아니므로 (5)에 의해 있습니다. 가역원 가운데에서 찾으면 $\lambda_4(x) = 1$, $\lambda_8(x) = -1$이어야 하므로 $x = 5$입니다.
:::

:::counterexample[함께 만족할 수 없는 두 주문]
$K = \mathbb{Q}_3$에서 $d_1 = 2$, $d_2 = 5$라 합시다. 둘 다 법 $3$으로 $2$와 합동이어서 제곱이 아니므로, $(x, 2)_3 = 1$인 $x$와 $(x, 5)_3 = -1$인 $x$가 따로따로는 있습니다. 앞의 것은 $x = 1$, 뒤의 것은 $x = 3$이면 됩니다. 그러나 $2 \cdot 5 = 10 \equiv 1 \pmod 3$이 제곱이므로 모든 $x$에서 $(x, 2)_3 = (x, 5)_3$이고, 둘을 함께 만족하는 $x$는 없습니다.
:::

:::counterexample[원소가 p 개인 체에서 −1 을 주지 못하는 기호]
(2)는 $K$가 $\mathbb{R}$이나 $\mathbb{Q}_p$라는 가정을 씁니다. $p$가 홀수인 소수이고 $K$가 [[integers-modulo-n|법 p의 정수]]의 체 $\mathbb{Z}_p$이면, [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (1)에 의해 $ax^2 + by^2 = [1]$이 늘 풀리므로 $K^{\times}$의 모든 $a$, $b$에서 기호가 $1$입니다. $a = [\varepsilon]$은 제곱이 아니지만 $-1$을 주는 상대가 없습니다.
:::

:::counterexample[유리수체에서의 (−1, 3), (−1, 7), (−1, 21)]
$K$가 $\mathbb{Q}$이면 (1)의 등식이 깨집니다. $(-1, 3)_{\mathbb{Q}}$, $(-1, 7)_{\mathbb{Q}}$, $(-1, 21)_{\mathbb{Q}}$는 모두 $-1$입니다. 그러나 $21 = 3 \cdot 7$이므로, 곱을 곱으로 보낸다면 셋째 값은 $(-1) \cdot (-1) = 1$이어야 합니다.

세 값은 $p$진수체에서 구합니다. $-1 \equiv 2 \pmod 3$과 $-1 \equiv 6 \pmod 7$은 제곱이 아니므로 [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (2)에 의해 $(-1, 3)_3$, $(-1, 7)_7$, $(-1, 21)_3$이 모두 $-1$입니다. [[hilbert-symbol|힐베르트 기호]]의 (8)의 (ii)에 의해 유리수체에서 값이 $1$이면 모든 $p$진수체에서도 $1$이므로, 유리수체에서의 세 값은 $1$일 수 없습니다.
:::

## 확인 질문

:::check[(5)에서 $d_1$이 제곱이면 어떤 일이 일어나는가?]
$(x, d_1)_K$가 늘 $1$이므로, 첫째 조건을 만족하는 $x$가 있다는 가정에서 $s_1 = 1$입니다. $d_2$도 제곱이면 같은 까닭으로 $s_2 = 1$이고 아무 $x$나 됩니다. $d_2$가 제곱이 아니면 $d_1d_2$도 제곱이 아니고, 둘째 조건을 만족하는 $x$가 저절로 첫째 조건도 만족합니다. 어느 경우에나 함께 만족하는 $x$가 있습니다.
:::

:::check[$\mathbb{Q}_2$에서 $(-1, c)_2 = 1$인 종류 $c$ 넷은 무엇인가?]
표의 $-1$의 줄에서 $+$인 것은 $1$, $5$, $2$, $10$입니다. (4)의 (ii)가 말한 대로 여덟 가운데 넷입니다. $\mathsf{N}_{\mathbb{Q}_2}(-1)$은 $z^2 + x^2$ 꼴의 $2$진수 가운데 $0$이 아닌 것 전체이고, $1 = 1^2 + 0^2$, $5 = 1^2 + 2^2$, $2 = 1^2 + 1^2$, $10 = 1^2 + 3^2$입니다.
:::
