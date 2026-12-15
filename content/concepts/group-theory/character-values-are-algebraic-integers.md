---
title: 지표의 값은 대수적 정수
title_en: Character Values Are Algebraic Integers
aliases: [지표의 정수성, 지표의 값의 정수성, character values are algebraic integers, integrality of character values]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 표현의 지표는 모든 원소에서 대수적 정수인 값을 갖고, 그 켤레도 대수적 정수이다. 따라서 지표의 값이 유리수를 옮긴 수이면 그 유리수는 정수이다.
requires: [group, number-groups, symmetric-group, complex-field, complex-conjugate, roots-of-unity, order-of-an-element, representation-of-a-group, representation-examples, permutation-representation, direct-sum-of-representations, permutation-representation-splits, character-of-a-representation, class-function, character-of-inverse, algebraic-integer, algebraic-integers-form-a-ring, rational-algebraic-integers]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "15장 Central Characters, Lemma 15.6 과 그 증명, p.71; 9장 Character Theory, Proposition 9.6 (2)와 그 증명, p.43–44"
    checked: original
    note: "Lemma 15.6 은 모든 s ∈ G 와 표현의 지표 χ 에서 χ(s) 가 대수적 정수라고 진술한다. 증명은 ρ(s) 의 행렬을 대각행렬로 만드는 기저를 잡고(출처의 Corollary 5.4 와 Proposition 9.6 의 증명을 가리킨다), 대각성분이 X^d − 1 의 근이므로 대수적 정수이며 대수적 정수의 합이 대수적 정수라는 것으로 끝낸다. (1)의 증명의 길도 같다. 대각 기저와 대각성분이 1 의 거듭제곱근이라는 것은 역원에서의 지표 항목의 (2)의 (i)로, 대수적 정수의 합은 대수적 정수의 합과 곱 항목의 (3)으로 인용한다. 출처는 ρ(s) 의 위수가 'less than or equal to d' 라고 적는다. 이 항목은 위수를 쓰지 않고 ρ(s)^d = i_V 에서 대각성분이 μ_d 의 원소라는 것을 쓴다. 출처는 차원이 0 인 표현을 따로 다루지 않는다. Proposition 9.6 (2)(p.44)는 χ(t^{−1}) 가 χ(t) 의 켤레라고 진술하고, 증명에서 ρ(t) 를 대각화해 대각성분이 1 의 d제곱근이라는 것을 쓴다. (2)의 등식이 이것이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside’s pq Theorem, 장 첫머리, p.73"
    checked: original
    note: "출처는 16장 첫머리에서 앞 장의 결과로 'the values of characters χ_i(t) are algebraic integers' 를 다시 적는다. (1)이 그 사실이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.4 Frobenius divisibility, Theorem 4.16 의 증명의 (ii), p.52; 3.4 Duals and tensor products of representations, p.36"
    checked: original
    note: "출처는 χ_V(g_{C_i}) 가 1 의 거듭제곱근들의 합이라고 적고, 그 까닭으로 χ_V(g_{C_i}) 가 ρ(g_{C_i}) 의 행렬의 고윳값의 합이고 g_{C_i}^{|G|} = e 이므로 고윳값이 1 의 거듭제곱근이라는 것을 든다. 이 항목은 고윳값의 합 대신 대각 기저에서의 대각합으로 같은 것을 쓴다(역원에서의 지표 항목의 (2)의 (i)). 출처는 같은 증명에서 Σ λ_i χ_V(g_{C_i}) 의 켤레 막대를 χ_V 위에 둔다(PDF 그림으로 확인했다). (2)가 그 켤레가 대수적 정수라는 것이다. 3.4절(p.36)은 χ_V(g) 가 g 의 고윳값 λ_i 의 합이고 ρ(g)^{|G|} = Id 이므로 고윳값이 1 의 거듭제곱근이라 적고, 그로써 χ_V(g^{−1}) = Σ λ_i^{−1} 이 χ_V(g) 의 켤레라는 것을 얻는다. (2)의 등식과 같은 계산이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.5 Burnside’s Theorem, Theorem 4.21 의 증명, p.53"
    checked: original
    note: "출처는 ρ_V(g) 의 고윳값 ε_1, …, ε_n 이 1 의 거듭제곱근이므로 χ_V(g) 가 대수적 정수라고 적는다. (1)과 같은 사실이다. 바로 앞의 Lemma 4.22(p.53)는 1 의 거듭제곱근 n 개의 평균이 대수적 정수이면 그 근들이 모두 같거나 합이 0 이라고 진술한다. 반례 '차원으로 나눈 값 χ(g)/χ(e)' 의 수 −1/2 는 1 의 세제곱근 ω_3, ω_3^2 의 평균이고, 같은 꼴의 수가 대수적 정수가 아닌 경우이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.8 Character tables, examples, S3 의 지표표, p.40"
    checked: original
    note: "반례 '차원으로 나눈 값 χ(g)/χ(e)' 의 S3 의 2차원 표현과 그 지표의 값 2, −1 은 출처의 S3 지표표의 C2 행과 같은 대상이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "12.2 Character Table of Some Groups, Example 12.6, p.57"
    checked: original
    note: "반례 '차원으로 나눈 값 χ(g)/χ(e)' 의 S3 의 2차원 표현의 지표의 값 2, −1 은 출처 Example 12.6 의 표의 χ3 행(n3 = 2, b = −1)과 같다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. S₃ 의 λ_C 와 |G|/n 재계산, Singh Prop 15.5 원문 대조."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]]의 것이다. 대수적 정수와 함수 $\iota : \mathbb{Z} \to \mathbb{C}$는 [[algebraic-integer|대수적 정수]]의 것이고, 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 함수 $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 것이다.

다음이 성립한다. $(V, \rho)$는 $G$의 표현이고 $g \in G$이다.

1. (지표의 값) $\chi_V(g)$는 대수적 정수이다.
2. (켤레) $\overline{\chi_V(g)} = \chi_V(g^{-1})$이고, 이 수는 대수적 정수이다.
3. (유리수인 값) 유리수 $q$에 대하여 $\chi_V(g) = \iota(q)$이면 $q$는 정수이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Representations and their dimensions, and the character $\chi_V$, are as in the cited entries; algebraic integers and $\iota : \mathbb{Z} \to \mathbb{C}$, complex conjugation $\overline{z}$, and $\iota : \mathbb{R} \to \mathbb{C}$ are as in the cited entries.

The following hold, where $(V, \rho)$ is a representation of $G$ and $g \in G$.

1. (Character values) $\chi_V(g)$ is an algebraic integer.
2. (Conjugates) $\overline{\chi_V(g)} = \chi_V(g^{-1})$, and this number is an algebraic integer.
3. (Rational values) If $q$ is a rational number with $\chi_V(g) = \iota(q)$, then $q$ is an integer.
:::

## 직관

지표의 값 $\chi_V(g)$는 $\rho(g)$를 대각행렬로 만드는 기저에서 대각성분을 더한 것이고, 대각성분은 모두 $1$ 의 거듭제곱근입니다([[character-of-inverse|역원에서의 지표]]의 (2)). $1$ 의 거듭제곱근은 $X^m - 1$ 같은 모닉 정수 계수 다항식의 근이므로 대수적 정수이고, 대수적 정수를 더해도 대수적 정수입니다. 그래서 지표의 값은 정수와 닮은 수입니다.

정수와 닮았다는 말은 유리수에서 가장 분명합니다. 대수적 정수인 유리수는 정수뿐이므로([[rational-algebraic-integers|유리수인 대수적 정수]]), 지표의 값이 유리수라면 $\tfrac{1}{2}$ 같은 분수일 수 없고 정수여야 합니다((3)). 유리수를 옮긴 수가 아닌 값은 이 판정의 대상이 아니고, 아래 예시처럼 실수가 아닌 값도 나옵니다.

## 증명

:::idea
역원에서의 지표의 (2)가 지표의 값을 $1$ 의 거듭제곱근의 합으로 적어 줍니다. 각 항은 대수적 정수이고 대수적 정수의 합은 대수적 정수입니다. (2)는 (1)을 $g^{-1}$에 쓴 것이고, (3)은 (1)과 유리수인 대수적 정수의 판정을 합친 것입니다.
:::

:::hint
$\mu_m$의 원소가 대수적 정수라는 것은 [[algebraic-integer|대수적 정수]]의 (5)의 (ii)입니다.
:::

:::hint
차원이 $0$인 표현에서는 지표의 값이 $0$입니다. 이 경우를 따로 봅니다.
:::

:::proof
$n = \dim_{\mathbb{C}} V$로 두고 $m = \operatorname{ord}(g)$라 하자. $G$가 유한군이므로 $m$은 자연수이다([[order-of-an-element|원소의 위수]]).

**1의 증명.** $n = 0$이면 [[character-of-inverse|역원에서의 지표]]의 (2)의 (i)에 의해 $\chi_V(g) = 0$이고, [[algebraic-integer|대수적 정수]]의 (5)의 (i)에 의해 $0$은 대수적 정수이다. $n \ge 1$이면 역원에서의 지표의 (2)의 (i)에 의해 $\mu_m$의 원소 $\lambda_1, \dots, \lambda_n$으로서 $\chi_V(g) = \sum_{k=1}^{n} \lambda_k$인 것이 있다. 대수적 정수의 (5)의 (ii)에 의해 모든 $\lambda_k$는 대수적 정수이고, [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (3)에 의해 그 합 $\chi_V(g)$는 대수적 정수이다.

**2의 증명.** 역원에서의 지표의 (1)에 의해 $\overline{\chi_V(g)} = \chi_V(g^{-1})$이다. $g^{-1} \in G$이므로 (1)을 $g^{-1}$에 쓰면 $\chi_V(g^{-1})$은 대수적 정수이다.

**3의 증명.** $\chi_V(g) = \iota(q)$이면 (1)에 의해 $\iota(q)$는 대수적 정수이고, [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 의해 $q$는 정수이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ₇의 3차원 표현에서 실수가 아닌 값]
$\omega = \omega_7$로 두고, [[representation-examples|표현의 예]]의 (4)의 $\mathbb{Z}_7$의 $1$차원 표현 $\rho_k([j]) = \omega^{jk}\,i_{\mathbb{C}^1}$에서 $k = 1, 2, 4$인 셋의 직합 $(V, \rho)$를 둡니다([[direct-sum-of-representations|표현의 직합]]의 (1)). [[character-of-a-representation|표현의 지표]]의 (4)의 (ii)와 (5)의 (iii)에 의해
$$
\beta = \chi_V([1]) = \omega + \omega^2 + \omega^4
$$
입니다. 이 수가 대수적 정수라는 것을 모닉 다항식으로 직접 확인할 수 있습니다. $\omega^7 = 1$이므로 $\beta^2 = \omega^2 + \omega^4 + \omega^8 + 2(\omega^3 + \omega^5 + \omega^6) = \beta + 2\gamma$이고, 여기서 $\gamma = \omega^3 + \omega^5 + \omega^6$입니다. [[roots-of-unity|1 의 거듭제곱근]]의 (6)에 의해 $1 + \beta + \gamma = \sum_{k=0}^{6} \omega^k = 0$이므로 $\gamma = -1 - \beta$이고
$$
\beta^2 = \beta - 2 - 2\beta = -\beta - 2
$$
입니다. 곧 $\beta$는 모닉 정수 계수 다항식 $X^2 + X + 2$의 근이고 (1)과 맞습니다. $\gamma$는 $\chi_V([6]) = \chi_V([1]^{-1})$이고, (2)에 의해 $\gamma = \overline{\beta}$입니다.
:::

:::counterexample[차원으로 나눈 값 χ(g)/χ(e)]
$S_3$의 $\{1, 2, 3\}$ 위의 순열 표현에서 합이 $0$인 부분 $V = \{(a, b, c) \in \mathbb{C}^3 : a + b + c = 0\}$은 $G$-불변 부분공간입니다([[permutation-representation-splits|순열 표현의 상수 부분과 합이 0인 부분]]의 (2)). 기저 $e_1 - e_2$, $e_2 - e_3$에서 $(1\ 2\ 3)$은 $e_1 - e_2$를 $e_2 - e_3$으로, $e_2 - e_3$을 $e_3 - e_1 = -(e_1 - e_2) - (e_2 - e_3)$으로 보내므로([[permutation-representation|순열 표현과 정칙 표현]]의 (6)) 행렬이 $\begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$이고, 표현의 지표의 (6)에 의해 $\chi_V((1\ 2\ 3)) = -1$입니다. 표현의 지표의 (1)에 의해 $\chi_V(e) = 2$입니다.

(1)에 의해 두 값은 대수적 정수이지만, 몫 $\chi_V((1\ 2\ 3)) / \chi_V(e) = \iota(-1)/\iota(2)$는 [[rational-algebraic-integers|유리수인 대수적 정수]]의 (2)에 의해 대수적 정수가 아닙니다($2$는 $-1$을 나누지 않습니다). 대수적 정수끼리의 몫은 대수적 정수가 아닐 수 있습니다.
:::

## 확인 질문

:::check[모든 값이 ι(1)/ι(2) 인 함수 G → ℂ 는 어떤 표현의 지표일 수 있는가?]
없습니다. 이 함수의 값은 유리수 $\tfrac{1}{2}$을 옮긴 수 $\iota(\tfrac{1}{2})$이고([[complex-field|복소수체]]의 (2)의 (i)), $\tfrac{1}{2}$은 정수가 아니므로 (3)에 의해 어떤 표현의 지표의 값도 될 수 없습니다. 이 함수는 상수함수이므로 류함수이기는 합니다([[class-function|류함수와 그 내적]]의 (1)).
:::

:::check[원소 g 가 g² = e 를 만족할 때, (3)과 역원에서의 지표의 (4)의 (ii)는 어떻게 다른가?]
역원에서의 지표의 (4)의 (ii)는 $g^2 = e$이면 $\chi_V(g)$가 어떤 정수 $q$의 $\iota(q)$라는 것을 처음부터 알려 줍니다. (3)은 $\chi_V(g)$가 유리수를 옮긴 수라는 것을 알 때 그 유리수가 정수라는 것이고, 원소의 위수에 대한 가정이 없습니다. $g^2 = e$인 경우에는 역원에서의 지표의 (4)의 (ii)가 더 많은 것을 말합니다.
:::
