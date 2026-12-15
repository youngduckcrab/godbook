---
title: 기약 표현의 차원은 군의 원소의 개수를 나눈다
title_en: The Dimension of an Irreducible Representation Divides the Order of the Group
aliases: [프로베니우스 나눗셈 정리, 차원의 나눗셈, Frobenius divisibility, dimension divides group order]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G 의 기약 표현의 차원 n 은 |G| 를 나눈다. |G|/n 을 류합의 스칼라 λ_C 와 지표의 켤레값의 곱의 합으로 적으면 대수적 정수이고, 유리수인 대수적 정수는 정수이기 때문이다.
requires: [divisibility, finite-set, group, symmetric-group, integers-modulo-n, complex-field, complex-conjugate, complex-finite-sum, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, conjugacy-class, representation-of-a-group, representation-examples, permutation-representation-splits, irreducible-representation, character-of-a-representation, class-function, orthogonality-of-irreducible-characters, algebraic-integer, algebraic-integers-form-a-ring, rational-algebraic-integers, character-values-are-algebraic-integers, central-character-is-integral]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.4 Frobenius divisibility, Theorem 4.16 과 그 증명, p.51–52"
    checked: original
    note: "출처 Theorem 4.16 은 V 가 G 의 기약 표현이면 dim V 가 |G| 를 나눈다고 진술한다. 증명은 켤레류 C_1, …, C_n 과 대표 g_{C_i} 로 λ_i = χ_V(g_{C_i})|C_i|/dim V 를 두고, Σ_i λ_i \\overline{χ_V(g_{C_i})} 가 대수적 정수인 까닭으로 (i) λ_i 가 대수적 정수(Proposition 4.17), (ii) χ_V(g_{C_i}) 가 1 의 거듭제곱근의 합, (iii) 대수적 정수 전체 A 가 환(Proposition 4.12)이라는 것을 들고, 다시 λ_i 의 정의와 χ_V 가 류함수라는 것으로 그 합이 |G|(χ_V, χ_V)/dim V = |G|/dim V 임을 보인 뒤, |G|/dim V 가 유리수이므로 Proposition 4.13 에 의해 정수라고 끝낸다. 이 항목의 (1)이 그 등식이고 (2)의 증명의 길도 같다. λ_i 가 대수적 정수라는 것은 류합의 스칼라 항목의 (4), 켤레값이 대수적 정수라는 것은 지표의 값 항목의 (2), A 가 환이라는 것은 대수적 정수의 합과 곱 항목의 (1), (2), (χ_V, χ_V) = 1 은 기약 지표의 직교 관계의 (1), 켤레류마다 묶는 것은 류함수 항목의 (5)로 인용한다. 출처가 Proposition 4.13 으로 정수임을 얻는 곳은 유리수인 대수적 정수 항목의 (2)로 'n 이 |G| 를 나눈다'까지 한 번에 얻는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.1 What is representation theory?, p.6"
    checked: original
    note: "출처는 책의 첫머리에서 기약 표현의 차원이 군의 원소의 개수를 나눈다는 것을 'Frobenius divisibility theorem' 이라 부르며 소개한다. 별칭 '프로베니우스 나눗셈 정리'는 이 이름과 4.4절의 제목에서 왔다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "15장 Central Characters, Theorem 15.7 과 그 증명, p.71"
    checked: original
    note: "출처 Theorem 15.7 은 기약 표현의 차원 n_i 가 |G| 를 나눈다고 진술한다. 증명은 지표의 직교 관계에서 |G| = Σ_j r_j χ_i(g_j) χ_i(g_j^{-1}) 를 쓰고 n_i 로 나누어 Σ_j λ_{ij} χ_i(g_j^{-1}) = |G|/n_i 를 얻은 뒤, 왼쪽이 대수적 정수(Proposition 15.5 와 Lemma 15.6)이고 오른쪽이 유리수라서 정수라고 한다. 이 항목의 (1)은 χ_i(g_j^{-1}) 대신 켤레값 \\overline{χ_V(a_C)} 로 적은 같은 등식이다(지표의 값 항목의 (2)에 의해 두 수는 같다)."
  - ref: singh-representation-theory-of-finite-groups
    loc: "12.2 Character Table of Some Groups, Example 12.6, p.57; 2장 Representation of a Group, Example 2.16, p.14"
    checked: original
    note: "예시 'S₃ 의 세 기약 표현에서 (1) 확인하기' 의 켤레류의 크기 1, 3, 2 와 세 기약 지표의 값은 출처 Example 12.6 의 S3 지표표와 같은 대상이다. 확인 질문 '차원이 |G| 를 나누는 표현은 기약인가?' 의 S₃ 의 3차원 순열 표현은 Example 2.16(p.14)이 S_n 의 순열 표현을 두 불변 부분공간 ⟨(1, …, 1)⟩ 와 W′ 의 직합으로 적는 것을 n = 3 으로 둔 것과 같은 대상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.8 Character tables, examples, p.40"
    checked: original
    note: "예시 'S₃ 의 세 기약 표현에서 (1) 확인하기' 의 지표값은 출처의 S3 지표표(켤레류 크기 1, 3, 2 와 세 행 1 1 1, 1 −1 1, 2 0 −1)와 같다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. S₃ 의 λ_C 와 |G|/n 재계산, Singh Prop 15.5 원문 대조."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 켤레류 전체의 집합 $\mathcal{K}$와 표시 $a_C$는 [[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (5), (6)의 것이고, 합 $\sum_{C \in \mathcal{K}}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]]의 것이다. 류합의 스칼라 $\lambda_C$는 [[central-character-is-integral|류합의 스칼라는 대수적 정수]]의 것이고, 대수적 정수와 함수 $\iota : \mathbb{Z} \to \mathbb{C}$는 [[algebraic-integer|대수적 정수]], 나누어떨어짐 $b \mid a$는 [[divisibility|나누어떨어짐]]의 것이다.

$(V, \rho)$가 $G$의 기약 표현이고 $n = \dim_{\mathbb{C}} V$라 하자. 그러면 다음이 성립한다.

1. (몫을 적는 식)
   $$
   \frac{\iota(|G|)}{\iota(n)} = \sum_{C \in \mathcal{K}} \lambda_C\, \overline{\chi_V(a_C)}
   $$
   이다. 오른쪽은 $C$에서의 값이 $\lambda_C\, \overline{\chi_V(a)}$($a$는 $C$의 아무 원소)인 함수 $\mathcal{K} \to \mathbb{C}$의 합이다.
2. (나눗셈) $n \mid |G|$이다. 곧 $|G| = nc$인 자연수 $c$가 있고, $\iota(|G|)/\iota(n) = \iota(c)$이다.
:::

:::english
Let $G$ be a finite group with identity $e$. The set $\mathcal{K}$ of conjugacy classes and the notation $a_C$, sums $\sum_{C \in \mathcal{K}}$, representations and their dimensions, irreducible representations, the character $\chi_V$, complex conjugation $\overline{z}$, the scalar $\lambda_C$ of a class sum, algebraic integers with $\iota : \mathbb{Z} \to \mathbb{C}$, and divisibility $b \mid a$ are as in the cited entries.

Let $(V, \rho)$ be an irreducible representation of $G$ and $n = \dim_{\mathbb{C}} V$. Then the following hold.

1. (A formula for the quotient)
   $$
   \frac{\iota(|G|)}{\iota(n)} = \sum_{C \in \mathcal{K}} \lambda_C\, \overline{\chi_V(a_C)},
   $$
   where the right side is the sum of the function $\mathcal{K} \to \mathbb{C}$ whose value at $C$ is $\lambda_C\, \overline{\chi_V(a)}$ for any element $a$ of $C$.
2. (Divisibility) $n \mid |G|$. That is, there is a positive integer $c$ with $|G| = nc$, and $\iota(|G|)/\iota(n) = \iota(c)$.
:::

## 직관

기약 지표의 크기가 $1$이라는 직교 관계 $\langle \chi_V, \chi_V \rangle_G = 1$은, 켤레류마다 묶으면 $|G| = \sum_C |C|\,\chi_V(a_C)\overline{\chi_V(a_C)}$라는 정수와 대수적 정수 사이의 등식입니다. 양쪽을 $n$으로 나누면 왼쪽은 유리수 $|G|/n$이고, 오른쪽의 각 항은 $|C|\chi_V(a_C)/n = \lambda_C$와 $\overline{\chi_V(a_C)}$의 곱이 됩니다. 두 인수가 모두 대수적 정수이므로 오른쪽은 대수적 정수이고((1)), 유리수인 대수적 정수는 정수이므로 $|G|/n$은 정수입니다((2)).

핵심은 $n$으로 나눈 $|C|\chi_V(a_C)/n$이 여전히 대수적 정수라는 것입니다. $\chi_V(a)/n$만으로는 대수적 정수가 아닐 수 있고([[character-values-are-algebraic-integers|지표의 값은 대수적 정수]]의 반례 '차원으로 나눈 값 χ(g)/χ(e)'), 켤레류의 크기 $|C|$를 곱해야 류합의 스칼라가 됩니다.

## 증명

:::idea
기약 지표의 직교 관계 $\langle \chi_V, \chi_V \rangle_G = 1$을 켤레류마다 적고, $|C| \cdot \chi_V(a_C)$를 $\iota(n)\lambda_C$로 바꿔 $\iota(n)$으로 나누면 (1)입니다. (1)의 오른쪽은 대수적 정수의 곱의 합이므로 대수적 정수이고, 유리수인 대수적 정수의 (2)가 (2)를 줍니다.
:::

:::hint
$\lambda_C$의 정의 $\iota(n)\lambda_C = |C| \cdot \chi_V(a)$를 [[class-function|류함수와 그 내적]]의 (5)의 각 항에 넣어 보세요.
:::

:::proof
**1의 증명.** 기약 표현의 정의에 의해 $V \ne \{0_V\}$이므로 $n \ge 1$이고, [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(n) \ne 0$, 또 $|G| \ge 1$이므로 $\iota(|G|) \ne 0$이다. 류함수와 그 내적의 (1)에 의해 $\chi_V$는 류함수이므로 그 (5)와 [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]의 (1)에 의해
$$
\begin{aligned}
1 &= \langle \chi_V, \chi_V \rangle_G \\
&= \frac{1}{|G|} \sum_{C \in \mathcal{K}} |C| \cdot \chi_V(a_C)\,\overline{\chi_V(a_C)}
\end{aligned}
$$
이다. 양쪽에 $\iota(|G|)$를 곱하면 $\iota(|G|) = \sum_{C \in \mathcal{K}} |C| \cdot \chi_V(a_C)\,\overline{\chi_V(a_C)}$이다. 여기서 $|C| \cdot \chi_V(a_C)\,\overline{\chi_V(a_C)}$는 $\bigl(|C| \cdot \chi_V(a_C)\bigr)\overline{\chi_V(a_C)}$이다(정수배는 [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $\iota(|C|)$를 곱하는 것이고 곱셈은 결합적이다).

[[central-character-is-integral|류합의 스칼라는 대수적 정수]]의 (2)의 (i)에 의해 $|C| \cdot \chi_V(a_C) = \iota(n)\lambda_C$이므로
$$
\begin{aligned}
\iota(|G|) &= \sum_{C \in \mathcal{K}} \iota(n)\,\lambda_C\,\overline{\chi_V(a_C)} \\
&= \iota(n) \sum_{C \in \mathcal{K}} \lambda_C\,\overline{\chi_V(a_C)}
\end{aligned}
$$
이다. 둘째 등식은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (6)의 (i)이다(환 $\mathbb{C}$). 양쪽을 $\iota(n)$으로 나누면 (1)이다.

**2의 증명.** $C \in \mathcal{K}$이면 류합의 스칼라는 대수적 정수의 (4)에 의해 $\lambda_C$는 대수적 정수이고, [[character-values-are-algebraic-integers|지표의 값은 대수적 정수]]의 (2)에 의해 $\overline{\chi_V(a_C)}$는 대수적 정수이며, [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (1)에 의해 그 곱도 대수적 정수이다. 같은 항목의 (2)에 의해 대수적 정수 전체의 집합 $\mathcal{O}$는 $\mathbb{C}$의 부분환이고, 특히 덧셈군 $(\mathbb{C}, +)$의 부분군이다. 아벨군 값의 유한집합 위의 합의 (5)의 (ii)에 의해 모든 항이 $\mathcal{O}$에 드는 합은 $\mathcal{O}$에 든다. 따라서 (1)의 오른쪽, 곧 $\iota(|G|)/\iota(n)$은 대수적 정수이다.

$|G|$는 정수이고 $n$은 자연수이므로 [[rational-algebraic-integers|유리수인 대수적 정수]]의 (2)에 의해 $n \mid |G|$이고, $|G| = nc$인 정수 $c$에 대하여 $\iota(|G|)/\iota(n) = \iota(c)$이다. $|G| \ge 1$이고 $n \ge 1$이므로 $c \ge 1$이다($c \le 0$이면 $nc \le 0$이다). $\blacksquare$
:::

## 예시와 반례

:::example[S₃ 의 세 기약 표현에서 (1) 확인하기]
$G = S_3$의 켤레류는 $\{e\}$, 호환 셋의 $A$, $3$-순환치환 둘의 $B$입니다([[conjugacy-class|켤레류]]의 (3), (6)). [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]의 예 'S₃의 세 기약 지표'에 따라 자명한 표현, 부호 표현([[representation-examples|표현의 예]]의 (3)), 합이 $0$인 부분의 $2$차원 표현([[permutation-representation-splits|순열 표현의 상수 부분과 합이 0인 부분]]의 예 'S₃의 합이 0인 부분은 기약 표현이다')은 모두 기약이고, 지표를 $\{e\}$, $A$, $B$ 차례로 적으면 $(1, 1, 1)$, $(1, -1, 1)$, $(2, 0, -1)$입니다.

$\lambda_C = |C|\chi_V(a_C)/n$을 같은 차례로 적으면

- 자명한 표현($n = 1$): $1, 3, 2$이고, (1)의 오른쪽은 $1 \cdot 1 + 3 \cdot 1 + 2 \cdot 1 = 6 = 6/1$입니다.
- 부호 표현($n = 1$): $1, -3, 2$이고, $1 \cdot 1 + (-3)(-1) + 2 \cdot 1 = 6$입니다.
- $2$차원 표현($n = 2$): $2/2 = 1$, $3 \cdot 0/2 = 0$, $2 \cdot (-1)/2 = -1$이고, $1 \cdot 2 + 0 \cdot 0 + (-1)(-1) = 3 = 6/2$입니다.

지표의 값이 모두 실수라 켤레는 값을 바꾸지 않습니다. 세 차원 $1$, $1$, $2$는 모두 $6$을 나눕니다.
:::

:::counterexample[기약이 아닌 표현의 차원]
기약이라는 가정은 빼면 안 됩니다. $G = \mathbb{Z}_2$이고 $V = \mathbb{C}^3$ 위의 자명한 표현([[representation-examples|표현의 예]]의 (1))이면 $\dim_{\mathbb{C}} V = 3$인데 $|G| = 2$이고 $3$은 $2$를 나누지 않습니다. 이 표현은 $\operatorname{span}_{\mathbb{C}}(e_1)$이 $\{0\}$도 전체도 아닌 $G$-불변 부분공간이므로 기약이 아닙니다. 이때 증명이 쓰는 $\langle \chi_V, \chi_V \rangle_G$는 $\tfrac{1}{2}(9 + 9) = 9$이고 $1$이 아닙니다.
:::

## 확인 질문

:::check[차원이 |G| 를 나누는 표현은 기약인가?]
꼭 그렇지는 않습니다. $S_3$의 $\{1, 2, 3\}$ 위의 순열 표현은 $3$차원이고 $3$은 $6$을 나누지만, [[permutation-representation-splits|순열 표현의 상수 부분과 합이 0인 부분]]의 (5)의 (i)에 의해 원소가 둘 이상인 집합 위의 순열 표현은 기약이 아닙니다. (2)는 기약 표현의 차원에 대한 필요조건일 뿐입니다.
:::

:::check[(1)의 합에서 C = {e} 인 항은 무엇인가?]
류합의 스칼라는 대수적 정수의 (2)의 (iii)에 의해 $\lambda_{\{e\}} = 1$이고, 표현의 지표의 (1)에 의해 $\chi_V(e) = \iota(n)$이므로 $\overline{\chi_V(e)} = \iota(n)$입니다. 그래서 그 항은 $\iota(n)$, 곧 차원 자신입니다. $G$가 자명군이면 켤레류는 $\{e\}$뿐이고 $n = 1$이어서 (1)은 $1 = 1$입니다.
:::
