---
title: 수체의 정수환
title_en: Ring of Integers of a Number Field
aliases: [ring of integers, number ring, "𝒪_K", O_K, 수체의 대수적 정수, integrally closed]
kind: definition
field: number-theory
msc: ["11R04"]
level: undergrad
summary: "수체 K 의 원소 가운데 대수적 정수인 것 전체를 K 의 정수환이라 한다. 이것은 정역이고, 유리수 가운데서는 정수만 품으며, K 의 모든 원소는 정수환의 원소를 자연수로 나눈 꼴이다. 정수환의 원소의 노름과 대각합은 정수이고, 정수환의 원소를 계수로 갖는 모닉 다항식의 근은 K 안에서 다시 정수환에 속한다."
requires: [number-field, embeddings-of-a-number-field, norm-and-trace-in-a-number-field, splitting-fields-in-complex-numbers, algebraic-integer, subring, integral-domain, field, product-over-a-finite-set-in-a-commutative-ring, quadratic-field, ring-of-integers-of-quadratic-field, algebraic-integers-form-a-ring, rational-algebraic-integers]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "2.3.2절 Number fields, rings of integers, and orders, Definition 2.3.13 과 그 뒤 문장, Example 2.3.14, Example 2.3.15, Example 2.3.16 p.30; Lemma 2.3.19 p.32; 20장 Exercises, 4 (d) p.201; 3.1절 Dedekind Domains, Proposition 3.1.3 p.42"
    checked: original
    note: "Definition 2.3.13 은 정수환을 정수 계수 모닉 다항식을 만족하는 K 의 원소 전체로 정의하고 환이라고 적는다. 이 항목의 정의, (1)과 같다. Example 2.3.14 는 ℚ 의 정수환이 ℤ 라고 적는다. (2)에 해당한다. Lemma 2.3.19 는 O_K ∩ ℚ = ℤ 와 ℚO_K = K 이고, (2)와 (3)의 (i)에 해당한다. 연습문제 4 (d)는 x⁴ + 54x + 243 의 근 α 에 대하여 α/3 이 대수적 정수인지 묻는다. 분모가 있어 보이는 대수적 정수라는 점에서 '세제곱근을 붙인 체의 뜻밖의 원소'와 같은 발상이다. Example 2.3.16 은 9 의 세제곱근을 붙인 체의 정수환에 그 제곱을 3 으로 나눈 3 의 세제곱근이 든다고 적는다. 역시 '세제곱근을 붙인 체의 뜻밖의 원소'와 같은 발상이다. Example 2.3.15 는 ℚ(√5) 의 정수환으로 (9)의 한 경우이다. Proposition 3.1.3 은 정수환이 정수적으로 닫혀 있다는 것으로 (7)의 (ii)와 같은 내용이다."
  - ref: chen-napkin
    loc: "The ring of integers 장, The ring of integers 절, definition alg-NT/norm-trace.tex:252–257, 이차 수체의 정수환 :274–305, Theorem :319–324, exercise :325–330, Lemma :335–359, Theorem [Algebraic integers are closed under + and ×] :376–380; On monogenic extensions 절, remark :442–464; Algebraic integers 장, Proposition [Rational algebraic integers are rational integers] alg-NT/numfield.tex:143–157; Unique factorization (finally!) 장, Proposition [𝒪_K integrally closed and Noetherian] alg-NT/dedekind.tex:212–231"
    checked: original
    note: "출처는 정수환을 K 의 원소 가운데 대수적 정수 전체로 정의한다. 319–324행의 정리는 K 의 원소 x 마다 nx 가 정수환에 드는 정수 n 이 있다는 것으로 (3)의 (i)과 같고, 증명은 연습으로 남긴다. 442–464행의 remark 는 X³ − X² − 2X − 8 의 근 α 에 대하여 (α + α²)/2 가 정수환에 들지만 1, α, α² 의 정수 계수 일차결합이 아니라고 적는다. '세제곱근을 붙인 체의 뜻밖의 원소'와 같은 발상이다. 274–305행은 이차 수체의 정수환으로 (9)이고, 376–380행은 정수환이 환이라는 (1)이다. 335–359행의 보조정리는 α 가 대수적 정수인 것과 ℤ[α] 가 유한생성인 것이 같다는 것으로 (7)의 (i)과 이어진다. numfield.tex 의 명제는 유리수인 대수적 정수가 정수뿐이라는 것으로 (2)에, dedekind.tex 의 명제의 앞부분은 (7)의 (ii)에 해당한다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "6장 Algebraic Integers and Number Rings, Theorem 21 과 Lemma 22 p.30, number ring 의 정의 p.31, Proposition 23 pp.32–33, Proposition 26 (i) p.34, Lemma 28 과 그 뒤 문단 p.36; 7장 Integral Bases, Theorem 31 의 증명 p.37; 11장 An Abstract Characterization of Ideal Theory in a Number Ring, Proposition 63 과 증명 pp.62–63"
    checked: original
    note: "출처는 수체의 대수적 정수 전체를 number ring 이라 부른다. Proposition 26 의 (i)은 정수환의 원소의 노름과 대각합이 정수라는 것으로 (8)의 (i)과 같다. Lemma 28 은 분모를 없애는 진술이고, 그 뒤 문단은 원시원을 대수적 정수로 잡을 수 있다고 적고, p.37 은 그런 원시원의 거듭제곱이 정수로 된 K 의 기저라고 적는다. (3)에 해당한다. 최소다항식이 정수 계수인 것으로 대수적 정수를 정의하고 모닉 정수 계수 다항식의 근이면 된다는 것을 Lemma 22 로 보인다. (4)와 같은 내용이다. Proposition 23 은 이차 수체의 정수환으로 (9)이다. Proposition 63 의 증명은 정수환이 정수적으로 닫혀 있다는 것을 유한생성과 행렬의 특성다항식으로 보인다. (7)의 (i), (ii)와 같은 길이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Basic.lean:108 (RingOfIntegers), :205 (mapRingEquiv), :322 (not_isField)"
    checked: original
    note: "정수환을 ℤ 의 K 안의 정수적 폐포로 정의하고, 체의 동형이 정수환의 동형을 준다는 것과 정수환이 체가 아니라는 것을 형식화한 파일이다. (6)과 (2)의 끝 문장에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 원시원, 최소다항식은 [[number-field|수체]]의 것이고, 매장과 $\operatorname{Emb}(K)$, $i_K$는 [[embeddings-of-a-number-field|수체의 매장]], $\operatorname{Nm}_K$, $\operatorname{Tr}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 것이다. $\iota(\mathbb{Q})$와 $g^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]], 대수적 정수, $\iota(\mathbb{Z})$를 주는 함수 $\iota : \mathbb{Z} \to \mathbb{C}$, 정수 계수 일차결합은 [[algebraic-integer|대수적 정수]]의 것이다. 부분환은 [[subring|부분환]], 정역은 [[integral-domain|영인자와 정역]], 체는 [[field|가역원과 체]]의 것이고, 유한집합 위의 곱은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다.

**정의.** $K$가 수체라 하자. $K$의 원소 가운데 대수적 정수인 것 전체의 집합
$$
\mathcal{O}_K = \{\alpha \in K : \alpha \text{는 대수적 정수}\}
$$
을 $K$의 **정수환**(ring of integers)이라 한다.

다음이 성립한다. 아래에서 $K$는 차수가 $n$인 수체이다.

1. (정역) $\mathcal{O}_K$는 $1$을 포함하는 $\mathbb{C}$의 부분환이고 $K$의 부분환이다. 따라서 $\mathcal{O}_K$는 단위원 $1$을 갖는 가환환이고 정역이다.
2. (유리수인 원소) $\mathcal{O}_K \cap \iota(\mathbb{Q}) = \iota(\mathbb{Z})$이다. 곧 유리수 $q$에 대하여 $\iota(q) \in \mathcal{O}_K$인 것은 정확히 $q$가 정수일 때이다. 특히 $K = \iota(\mathbb{Q})$이면 $\mathcal{O}_K = \iota(\mathbb{Z})$이다. 어느 수체에서나 $\mathcal{O}_K$는 체가 아니다.
3. (분모를 없애기)
   - (i) $\alpha \in K$마다 $\iota(c)\,\alpha \in \mathcal{O}_K$인 자연수 $c$가 있다. $s$가 $0$ 이상인 정수이고 $\alpha_1, \dots, \alpha_s$가 $K$의 원소의 열이면, 모든 $j$에서 $\iota(c)\,\alpha_j \in \mathcal{O}_K$인 자연수 $c$가 있다.
   - (ii) $\mathcal{O}_K$의 원소로 이루어진 $K$의 $\iota(\mathbb{Q})$ 위의 기저가 있고, $\mathcal{O}_K$에 속하는 $K$의 원시원이 있다.
4. (최소다항식으로 판정) $\alpha \in K$의 최소다항식을 $h$라 하자. $\alpha \in \mathcal{O}_K$인 것은 정확히 $h$의 계수가 모두 $\iota(\mathbb{Z})$에 속할 때이다.
5. (부분체) $M$이 $\mathbb{C}$의 부분체이고 $M \subseteq K$이면 $\mathcal{O}_M = \mathcal{O}_K \cap M$이다.
6. (매장) $\sigma \in \operatorname{Emb}(K)$이면 $\sigma(\mathcal{O}_K) = \mathcal{O}_{\sigma(K)}$이다. $\alpha \in K$에 대하여 $\alpha \in \mathcal{O}_K$인 것은 정확히 $\sigma(\alpha)$가 대수적 정수일 때이다. 특히 $\sigma(K) = K$이면 $\sigma(\mathcal{O}_K) = \mathcal{O}_K$이다.
7. (정수환에 속하는지 알아보기) $z \in K$라 하자.
   - (i) 자연수 $N$과 $K$의 원소 $w_1, \dots, w_N$이 있어 적어도 하나는 $0$이 아니고, 모든 $k \in \{1, \dots, N\}$에서 $z w_k$가 $w_1, \dots, w_N$의 정수 계수 일차결합이면 $z \in \mathcal{O}_K$이다.
   - (ii) $f(z) = 0$이고 차수가 $1$ 이상인 모닉 다항식 $f \in \mathcal{O}_K[X]$가 있으면 $z \in \mathcal{O}_K$이다.
8. (노름과 대각합) $\alpha \in \mathcal{O}_K$라 하자.
   - (i) $\operatorname{Nm}_K(\alpha)$와 $\operatorname{Tr}_K(\alpha)$는 정수이다.
   - (ii) $\beta = \prod_{\sigma \in \operatorname{Emb}(K) - \{i_K\}} \sigma(\alpha)$로 두면 $\beta \in \mathcal{O}_K$이고 $\alpha\beta = \iota(\operatorname{Nm}_K(\alpha))$이다.
9. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면 $\mathcal{O}_K$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]] $\mathcal{O}_d$와 같은 집합이다.
:::

:::english
Number fields, embeddings, norms and traces are as in the preceding entries of this unit; algebraic integers and integer linear combinations are as in the entry on algebraic integers.

**Definition.** Let $K$ be a number field. The set
$$
\begin{aligned}
\mathcal{O}_K = \{&\alpha \in K : \\
&\alpha \text{ is an algebraic integer}\}
\end{aligned}
$$
is called the **ring of integers** of $K$.

Let $K$ be a number field of degree $n$.

1. (Integral domain) $\mathcal{O}_K$ is a subring of $\mathbb{C}$ and of $K$ containing $1$. Hence $\mathcal{O}_K$ is a commutative ring with identity $1$ and an integral domain.
2. (Rational elements) $\mathcal{O}_K \cap \iota(\mathbb{Q}) = \iota(\mathbb{Z})$; that is, for a rational number $q$, $\iota(q) \in \mathcal{O}_K$ exactly when $q$ is an integer. In particular $\mathcal{O}_K = \iota(\mathbb{Z})$ if $K = \iota(\mathbb{Q})$. For no number field is $\mathcal{O}_K$ a field.
3. (Clearing denominators)
   - (i) For every $\alpha \in K$ there is a natural number $c$ with $\iota(c)\,\alpha \in \mathcal{O}_K$. If $s \ge 0$ is an integer and $\alpha_1, \dots, \alpha_s$ is a sequence of elements of $K$, there is a natural number $c$ with $\iota(c)\,\alpha_j \in \mathcal{O}_K$ for all $j$.
   - (ii) $K$ has a basis over $\iota(\mathbb{Q})$ consisting of elements of $\mathcal{O}_K$, and a primitive element belonging to $\mathcal{O}_K$.
4. (Criterion by the minimal polynomial) Let $h$ be the minimal polynomial of $\alpha \in K$. Then $\alpha \in \mathcal{O}_K$ exactly when all coefficients of $h$ belong to $\iota(\mathbb{Z})$.
5. (Subfields) If $M$ is a subfield of $\mathbb{C}$ with $M \subseteq K$, then $\mathcal{O}_M = \mathcal{O}_K \cap M$.
6. (Embeddings) If $\sigma \in \operatorname{Emb}(K)$, then $\sigma(\mathcal{O}_K) = \mathcal{O}_{\sigma(K)}$. For $\alpha \in K$, $\alpha \in \mathcal{O}_K$ exactly when $\sigma(\alpha)$ is an algebraic integer. In particular $\sigma(\mathcal{O}_K) = \mathcal{O}_K$ if $\sigma(K) = K$.
7. (Recognizing elements of the ring of integers) Let $z \in K$.
   - (i) If there are a natural number $N$ and elements $w_1, \dots, w_N$ of $K$, not all $0$, such that $z w_k$ is an integer linear combination of $w_1, \dots, w_N$ for every $k \in \{1, \dots, N\}$, then $z \in \mathcal{O}_K$.
   - (ii) If there is a monic polynomial $f \in \mathcal{O}_K[X]$ of degree at least $1$ with $f(z) = 0$, then $z \in \mathcal{O}_K$.
8. (Norm and trace) Let $\alpha \in \mathcal{O}_K$.
   - (i) $\operatorname{Nm}_K(\alpha)$ and $\operatorname{Tr}_K(\alpha)$ are integers.
   - (ii) If $\beta = \prod_{\sigma \in \operatorname{Emb}(K) - \{i_K\}} \sigma(\alpha)$, then $\beta \in \mathcal{O}_K$ and $\alpha\beta = \iota(\operatorname{Nm}_K(\alpha))$.
9. (Quadratic fields) If $d \ne 1$ is a squarefree integer and $K$ is the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$, then $\mathcal{O}_K$ is the same set as the ring of integers $\mathcal{O}_d$ of the entry on quadratic fields.
:::

## 직관

유리수체 안에 정수가 있듯이 수체 $K$ 안에도 "정수"의 구실을 하는 수들이 있습니다. $K$의 원소를 유리수 계수로 적었을 때 계수가 정수인 것을 정수라 하고 싶지만, 그 뜻은 기저를 어떻게 잡느냐에 따라 달라집니다. 대수적 정수라는 조건은 기저를 쓰지 않으므로 그런 문제가 없습니다.

이렇게 정한 $\mathcal{O}_K$는 정수와 닮은 점이 많습니다. 더하고 빼고 곱해도 그 안에 머물고, 유리수 가운데서는 정수만 들어 있습니다. $K$의 모든 원소는 $\mathcal{O}_K$의 원소를 자연수로 나눈 꼴입니다.

(7)의 (ii)는 같은 과정을 되풀이해도 새로운 것이 나오지 않는다고 말합니다. 정수 대신 $\mathcal{O}_K$의 원소를 계수로 허락해도, $K$ 안에서 모닉 다항식의 근으로 얻는 수는 이미 $\mathcal{O}_K$에 있습니다.

## 증명

:::idea
대부분은 대수적 정수에 관한 앞 강의의 사실을 $K$ 안에서 읽은 것이다. (7)의 (ii)는 $z$와 $f$의 계수들의 거듭제곱의 곱을 유한 개만 모아 (7)의 (i)의 열을 만든다. (8)의 (ii)에서 $\beta$는 매장의 값의 곱이라 $K$ 밖에 있을 것 같지만, $\alpha \ne 0$이면 $\iota(\operatorname{Nm}_K(\alpha))\alpha^{-1}$과 같으므로 $K$에 있다.
:::

:::hint
(2)의 끝 문장은 $\iota(2)$의 역원을 본다. (7)의 (ii)에서는 계수 $a_l$마다 정수 계수 모닉 다항식을 하나 잡아 $a_l$의 높은 거듭제곱을 낮은 거듭제곱으로 바꾼다.
:::

:::proof
대수적 정수 전체의 집합을 이 증명에서 $\mathcal{I}$로 쓴다. $\mathcal{O}_K = \mathcal{I} \cap K$이다.

**(1)** [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (2)에 의해 $\mathcal{I}$는 $1$을 포함하는 $\mathbb{C}$의 부분환이고 $K$도 그렇다. 부분환의 (3)의 (iv), (iii)에 의해 $\mathcal{O}_K$는 $\mathbb{C}$와 $K$의 부분환이고 $1 \in \mathcal{O}_K$이다. 체 $\mathbb{C}$의 부분환이 $1$을 포함하므로 가역원과 체의 (6)에 의해 정역이다.

**(2)** $\iota(\mathbb{Q}) \subseteq K$이므로 $\mathcal{O}_K \cap \iota(\mathbb{Q}) = \mathcal{I} \cap \iota(\mathbb{Q})$이고, [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 의해 이것은 $\iota(\mathbb{Z})$이다. $\iota(2) \in \mathcal{O}_K$는 $0$이 아니다. $\mathcal{O}_K$에 그 역원이 있다면 $\mathbb{C}$에서의 역원 $\iota\bigl(\tfrac{1}{2}\bigr)$과 같아야 하는데, $\tfrac{1}{2}$은 정수가 아니므로 $\iota\bigl(\tfrac{1}{2}\bigr) \notin \mathcal{O}_K$이다. 따라서 $\mathcal{O}_K$는 체가 아니다.

**(3)** (i) 수체의 (1)에 의해 $\alpha$는 $\iota(\mathbb{Q})$ 위에서 대수적이므로 수체의 (3)에 의해 $\iota(c)\alpha \in \mathcal{I}$인 자연수 $c$가 있고, $\iota(c)\alpha \in K$이다. 열에 대해서는 $s$에 대한 귀납으로 보인다. $s = 0$이면 $c = 1$이다. 처음 $s - 1$개에 $c'$, $\alpha_s$에 $c''$이 통하면 $c = c'c''$은 $s$개 모두에 통한다. $\iota(c)\alpha_j$가 $\mathcal{O}_K$의 두 원소의 곱이기 때문이다.

(ii) 수체의 (4)의 (ii)에 의해 $\mathcal{O}_K$에 속하는 원시원 $\gamma$가 있고, 같은 (4)의 (i)에 의해 $1, \gamma, \dots, \gamma^{n-1}$은 $K$의 기저이다. (1)에 의해 이 원소들은 $\mathcal{O}_K$에 속한다.

**(4)** $\alpha \in \mathcal{O}_K$이면 수체의 노름과 대각합의 (6)의 (ii)에 의해 $h$의 계수는 $\iota(\mathbb{Z})$에 속한다. 거꾸로 $h$의 계수가 모두 $\iota(\mathbb{Z})$에 속하면 $h = g^{\iota}$인 모닉 $g \in \mathbb{Z}[X]$가 있고 $g^{\iota}(\alpha) = 0$이므로 $\alpha$는 대수적 정수이다.

**(5)** 수체의 (5)의 (i)에 의해 $M$은 수체이고, $\mathcal{O}_M = \mathcal{I} \cap M = \mathcal{I} \cap K \cap M$이다.

**(6)** $\alpha \in \mathcal{O}_K$이면 수체의 노름과 대각합의 (6)의 (i)에 의해 $\sigma(\alpha) \in \mathcal{I}$이다. 거꾸로 $\sigma(\alpha) \in \mathcal{I}$이면 $g^{\iota}(\sigma(\alpha)) = 0$인 모닉 $g \in \mathbb{Z}[X]$가 있다. 수체의 매장의 (1)의 (ii)에 의해 $\sigma(g^{\iota}(\alpha)) = 0$이고 $\sigma$는 단사이므로 $g^{\iota}(\alpha) = 0$, 곧 $\alpha \in \mathcal{O}_K$이다. 수체의 매장의 (6)의 (i)에 의해 $\sigma(K)$는 수체이고 그 원소는 모두 $\sigma(\alpha)$($\alpha \in K$) 꼴이므로 $\mathcal{O}_{\sigma(K)} = \sigma(\mathcal{O}_K)$이다.

**(7)** (i) 대수적 정수의 (4)의 (ii)에 의해 $z \in \mathcal{I}$이고, $z \in K$이다.

(ii) $f = X^N + a_{N-1}X^{N-1} + \cdots + a_0$이라 하자($N \ge 1$, $a_l \in \mathcal{O}_K$). $0 \le l \le N - 1$마다 $g_l^{\iota}(a_l) = 0$인 모닉 $g_l \in \mathbb{Z}[X]$를 잡고 $e_l = \deg g_l$이라 하자. 대수적 정수의 (2)의 (i)에 의해 $e_l \ge 1$이고 $a_l^{e_l}$은 $1, a_l, \dots, a_l^{e_l - 1}$의 정수 계수 일차결합이다. $0 \le i_l < e_l$이고 $0 \le j < N$인 정수의 모든 선택에 대한 원소
$$
a_0^{i_0} a_1^{i_1} \cdots a_{N-1}^{i_{N-1}} z^j
$$
를 유한 열 $w$로 늘어놓자. 지수를 모두 $0$으로 하면 $1$이므로 $w$에는 $0$이 아닌 항이 있다.

먼저 $u = a_0^{i_0} \cdots a_{N-1}^{i_{N-1}} z^j$가 $w$의 항이고 $0 \le l \le N - 1$이면 $a_l u$가 $w$의 정수 계수 일차결합임을 보자. $i_l + 1 < e_l$이면 $a_l u$는 $w$의 항이다. $i_l + 1 = e_l$이면 $a_l^{e_l}$을 $1, \dots, a_l^{e_l - 1}$의 정수 계수 일차결합으로 바꾸면 된다.

이제 $w$의 항 $u = a_0^{i_0} \cdots a_{N-1}^{i_{N-1}} z^j$에 대하여 $zu$를 보자. $j + 1 < N$이면 $zu$는 $w$의 항이다. $j = N - 1$이면 $f(z) = 0$에서
$$
zu = -\sum_{l=0}^{N-1} a_l \cdot a_0^{i_0} \cdots a_{N-1}^{i_{N-1}} z^l
$$
이고, 오른쪽의 각 항은 앞에서 보인 대로 $w$의 정수 계수 일차결합이므로 대수적 정수의 (4)의 (i)에 의해 $zu$도 그렇다. (i)에 의해 $z \in \mathcal{O}_K$이다.

**(8)** (i) 수체의 노름과 대각합의 (6)의 (i)이다.

(ii) 가환환 값의 유한집합 위의 곱의 (6)의 (iii)과 수체의 노름과 대각합의 (1)에 의해 $\beta \cdot i_K(\alpha) = \iota(\operatorname{Nm}_K(\alpha))$, 곧 $\alpha\beta = \iota(\operatorname{Nm}_K(\alpha))$이다. 수체의 노름과 대각합의 (6)의 (i)에 의해 $\sigma(\alpha)$는 모두 $\mathcal{I}$에 속하므로 $\beta \in \mathcal{I}$이다. $\alpha \ne 0$이면 $\beta = \iota(\operatorname{Nm}_K(\alpha))\alpha^{-1} \in K$이다. $\alpha = 0$이면 $\beta$는 $n \ge 2$일 때 $0$이고 $n = 1$일 때 빈 곱 $1$이므로 역시 $K$에 속한다.

**(9)** 두 집합의 정의가 같다.
:::

## 예시와 반례

:::example[세제곱근을 붙인 체의 뜻밖의 원소]
$a$를 $a^3 = 10$인 양의 실수를 옮긴 복소수라 하고 $K = \iota(\mathbb{Q})(a)$라 합시다. 정수 계수로 쓴 $\iota(x) + \iota(y)a + \iota(z)a^2$은 모두 $\mathcal{O}_K$에 속합니다. 그런데 계수에 분모가 있는
$$
\theta = \tfrac{1 + a + a^2}{3}
$$
도 $\mathcal{O}_K$에 속합니다. $u = 1 + a + a^2$이라 하면 $(a - 1)u = a^3 - 1 = 9$이므로 $a = 1 + 9u^{-1}$, 곧 $a = 1 + 3\theta^{-1}$입니다. $a^3 = 10$에 넣고 $\theta^3$을 곱하면 $(\theta + 3)^3 = 10\theta^3$이고, 정리하면
$$
\theta^3 - \theta^2 - 3\theta - 3 = 0
$$
입니다. 이처럼 $\mathcal{O}_K$는 원시원의 거듭제곱의 정수 계수 일차결합 전체보다 클 수 있습니다. 여기서 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수를 뜻합니다.
:::

:::example[계수가 대수적 정수인 이차방정식]
$K = \iota(\mathbb{Q})(\sqrt{2}, \sqrt{5})$의 원소 $z = \frac{\sqrt{2} + \sqrt{10}}{2}$를 봅시다. 여기서 $\sqrt{10} = \sqrt{2}\sqrt{5}$입니다. $z^2 - \sqrt{2}\,z$를 셈하면
$$
\begin{aligned}
z(z - \sqrt{2}) &= \tfrac{\sqrt{10} + \sqrt{2}}{2} \cdot \tfrac{\sqrt{10} - \sqrt{2}}{2} \\
&= \tfrac{10 - 2}{4} = 2
\end{aligned}
$$
이므로 $z$는 $X^2 - \sqrt{2}X - 2 \in \mathcal{O}_K[X]$의 근입니다. (7)의 (ii)에 의해 $z \in \mathcal{O}_K$입니다. 정수 계수 다항식을 따로 찾지 않아도 됩니다.
:::

:::counterexample[정수 계수 다항식의 근이지만 정수환에 속하지 않는 수]
$K = \iota(\mathbb{Q})(\sqrt{2})$에서 $z = \frac{\sqrt{2}}{2}$는 정수 계수 다항식 $2X^2 - 1$의 근입니다. 그러나 최소다항식은 $X^2 - \frac{1}{2}$이고 상수항이 정수가 아니므로 (4)에 의해 $z \notin \mathcal{O}_K$입니다. 정의에서 다항식이 모닉이어야 한다는 조건을 빼면, (3)에서 본 것처럼 분모를 곱한 다항식을 쓸 수 있어서 $K$의 모든 원소가 조건을 만족하게 됩니다.
:::

## 확인 질문

:::check[차수가 2 이상인 수체에서 𝒪_K 의 원소는 모두 원시원일까요?]
아닙니다. $\iota(\mathbb{Z}) \subseteq \mathcal{O}_K$이고, 차수가 $2$ 이상이면 $\iota(\mathbb{Z})$의 원소는 원시원이 아닙니다. (3)의 (ii)는 $\mathcal{O}_K$ 안에 원시원이 적어도 하나 있다는 뜻입니다.
:::

:::check[α 의 노름이 정수이면 α 는 정수환에 속할까요?]
꼭 그렇지는 않습니다. $K = \iota(\mathbb{Q})(\sqrt{2})$에서 $\alpha = \frac{(3 + \sqrt{2})^2}{7} = \frac{11 + 6\sqrt{2}}{7}$을 봅시다. $3 + \sqrt{2}$의 노름이 $9 - 2 = 7$이므로 $\alpha$의 노름은 $\frac{7^2}{7^2} = 1$입니다. 그러나 대각합이 $\frac{22}{7}$이므로 (8)의 (i)에 의해 $\alpha \notin \mathcal{O}_K$입니다.
:::
