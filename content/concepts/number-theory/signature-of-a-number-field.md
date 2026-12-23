---
title: 매장의 유형과 판별식의 부호
title_en: Signature of a Number Field and the Sign of the Discriminant
aliases: [signature, real embedding, complex embedding, Brill's theorem, 실매장, "r + 2s = n"]
kind: theorem
field: number-theory
msc: ["11R04", "11R29", "11R80"]
level: undergrad
summary: "수체의 매장 가운데 상이 실수인 것의 수를 r, 나머지를 켤레끼리 묶은 쌍의 수를 s 라 하면 차수는 r + 2s 이다. 순서쌍 (r, s) 를 매장의 유형이라 하며, 판별식의 부호는 s 가 짝수이면 양, 홀수이면 음이다."
requires: [number-field, embeddings-of-a-number-field, norm-and-trace-in-a-number-field, discriminant-of-a-basis, discriminant-of-a-number-field, splitting-fields-in-complex-numbers, complex-field, modulus-of-complex-number, quadratic-field, disjoint-union-count, determinant-function-over-a-commutative-ring, determinant-over-a-commutative-ring, complex-conjugate, eisenstein-criterion]
proof: full
sources:
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The signature of a number field 절, 실매장과 복소 매장의 정의 alg-NT/classgrp.tex:281–288, definition :290–298, 예 [Basic examples of signatures] :299–316, [Even more signatures] :317–320, ques :321–323, 매장의 번호 매기기 :325–334; More properties of the discriminant 장, Problem [Brill's theorem] alg-NT/discriminant.tex:74–78"
    checked: original
    note: "출처는 실매장의 수 r₁ 과 복소 매장의 쌍의 수 r₂ 의 순서쌍을 signature 라 하고 r₁ + 2r₂ = n 을 적는다. 이 항목의 정의와 (1)의 (i)이다. Problem 은 판별식이 양수인 것이 정확히 r₂ 가 짝수일 때라는 것으로 (3)이며, 힌트와 풀이가 붙어 있지 않다. 예의 이차 수체와 2 의 세제곱근은 (5)와 '2 의 세제곱근과 네제곱근'과 겹친다. [Even more signatures] 는 2 의 99제곱근과 100제곱근을 붙인 수체의 유형으로, 2 의 네제곱근과 같은 발상이다. 번호 매기기는 실매장을 앞에, 켤레인 매장의 짝을 뒤에 놓는 것으로 (1)의 (ii)의 유형에 맞춘 매장의 열과 같은 약속이다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "16장 Computing the Ideal-Class Group in Quadratic Fields, 실매장과 복소 매장의 정의와 그 뒤의 논증 p.90; 17장 Structure of the Group of Units in a Number Ring, 실매장과 복소 매장의 수 r₁, c, r₂ 의 정의 p.105"
    checked: original
    note: "출처는 실매장의 수 r₁ 과 복소 매장의 수 c, 그 반인 r₂ 를 두고 n = r₁ + 2r₂ 라 적는다. (1)의 (i)이다. c 가 짝수라는 것은 16장 p.90 을 가리킨다. p.90 은 매장이 실매장인 것이 원시원의 켤레가 실수인 것과 같으므로 두 수가 최소다항식의 실근과 허근의 개수라는 것을 보이고, 허근이 켤레끼리 짝을 이룬다는 것에서 c 가 짝수임을 얻는다. (2)와 (1)의 (i)이다."
  - ref: stein-algebraic-number-theory
    loc: "7.1절 The Class Group, Lemma 7.1.6 뒤 문단 p.80; 20장 Exercises, 35 (a) p.206"
    checked: original
    note: "p.80 의 문단은 실매장을 σ₁, …, σ_r 로, 복소 매장의 절반을 σ_{r+1}, …, σ_{r+s} 로, 켤레의 짝마다 하나씩 잡아 적는다. 이 항목의 r, s 와 유형에 맞춘 매장의 열이 그것이다. 연습문제 35 (a)는 5번째 원분체에서 r = 0, s = 2 임을 보이라고 한다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Discriminant/Basic.lean:75–92, sign_discr"
    checked: original
    note: "출처는 판별식의 부호가 −1 을 실매장이 아닌 매장의 쌍의 수만큼 곱한 것과 같다고 진술하고, 켤레를 취하면 매장의 값의 행렬의 행이 켤레끼리 바뀐다는 것과 치환의 부호로 증명한다. (3)의 증명은 같은 길이고, 치환의 부호 대신 행을 한 쌍씩 맞바꾼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 원시원, 최소다항식은 [[number-field|수체]]의 것이고, 매장, $\operatorname{Emb}(K)$, 켤레를 취한 매장 $\overline{\sigma}$는 [[embeddings-of-a-number-field|수체의 매장]], $\operatorname{Nm}_K$와 $\operatorname{Tr}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], $\operatorname{disc}_K$는 [[discriminant-of-a-basis|수체의 원소의 열의 판별식]], $\Delta_K$는 [[discriminant-of-a-number-field|수체의 판별식]]의 것이다. $\iota$, $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]], $\iota(\mathbb{R})$와 실수인 복소수는 [[complex-field|복소수체]], $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

**정의.** $K$가 차수가 $n$인 수체라 하자. $\sigma \in \operatorname{Emb}(K)$가 $\sigma(K) \subseteq \iota(\mathbb{R})$를 만족하면 $\sigma$를 $K$의 **실매장**(real embedding)이라 한다. 수체의 매장의 (7)에 의해 $\sigma$가 실매장인 것은 정확히 $\overline{\sigma} = \sigma$일 때이고, 실매장이 아닌 $\sigma$에 대하여 $\overline{\sigma}$도 실매장이 아니며 $\overline{\sigma} \ne \sigma$이다. 실매장의 개수를 $r$이라 하자. 아래 (1)의 (i)에 의해 실매장이 아닌 매장의 개수는 짝수이고, 그 반을 $s$라 하자. 순서쌍 $(r, s)$를 $K$의 **매장의 유형**(signature)이라 한다.

$\operatorname{Emb}(K)$의 원소의 길이 $r + s$인 열 $\sigma_1, \dots, \sigma_{r+s}$가 **유형에 맞춘 매장의 열**인 것은 정확히 $\sigma_1, \dots, \sigma_r$이 서로 다른 실매장 전체이고
$$
\begin{aligned}
&\sigma_{r+1}, \dots, \sigma_{r+s}, \\
&\overline{\sigma_{r+1}}, \dots, \overline{\sigma_{r+s}}
\end{aligned}
$$
가 실매장이 아닌 매장을 겹치지 않게 모두 늘어놓은 것일 때이다.

다음이 성립한다. 아래에서 $K$는 차수가 $n$이고 매장의 유형이 $(r, s)$인 수체이다.

1. (개수와 열)
   - (i) 실매장이 아닌 매장의 개수는 짝수이고 $n = r + 2s$이다. $r + s \ge 1$이다. $n$이 홀수이면 $r \ge 1$이다.
   - (ii) 유형에 맞춘 매장의 열이 있다.
2. (근으로 세기) $\gamma$가 $K$의 원시원이고 $f$가 그 최소다항식이라 하자. $\sigma \in \operatorname{Emb}(K)$가 실매장인 것은 정확히 $\sigma(\gamma)$가 실수인 복소수일 때이다. 따라서 $r$은 $f$의 $\mathbb{C}$ 안의 근 가운데 실수인 복소수인 것의 개수이고, $2s$는 나머지 근의 개수이다.
3. (판별식의 부호) $a_1, \dots, a_n$이 $K$의 기저이면 $(-1)^s \operatorname{disc}_K(a_1, \dots, a_n) > 0$이다. 특히 $\Delta_K$는 $s$가 짝수이면 양수이고 $s$가 홀수이면 음수이다.
4. (노름과 대각합) $\sigma_1, \dots, \sigma_{r+s}$가 유형에 맞춘 매장의 열이고 $\alpha \in K$이면
   $$
   \begin{aligned}
   |\operatorname{Nm}_K(\alpha)| &= \prod_{i=1}^{r} |\sigma_i(\alpha)| \\
   &\quad \cdot \prod_{i=r+1}^{r+s} |\sigma_i(\alpha)|^2, \\
   \operatorname{Tr}_K(\alpha) &= \sum_{i=1}^{r} \operatorname{Re} \sigma_i(\alpha) \\
   &\quad + 2 \sum_{i=r+1}^{r+s} \operatorname{Re} \sigma_i(\alpha)
   \end{aligned}
   $$
   이다. $r = 0$이고 $\alpha \ne 0$이면 $\operatorname{Nm}_K(\alpha) > 0$이다.
5. (이차 수체) $K = \iota(\mathbb{Q})$이면 유형은 $(1, 0)$이다. $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, 유형은 $d > 0$일 때 $(2, 0)$, $d < 0$일 때 $(0, 1)$이다.
6. (매장의 상)
   - (i) $\sigma \in \operatorname{Emb}(K)$이면 $\sigma(K)$의 매장의 유형도 $(r, s)$이다.
   - (ii) 모든 $\sigma \in \operatorname{Emb}(K)$에서 $\sigma(K) = K$이면 $r = 0$이거나 $s = 0$이다.
:::

:::english
Number fields, embeddings, the conjugate embedding $\overline{\sigma}$, norm and trace, and the discriminants $\operatorname{disc}_K$ and $\Delta_K$ are as in the corresponding entries.

**Definition.** Let $K$ be a number field of degree $n$. An embedding $\sigma \in \operatorname{Emb}(K)$ with $\sigma(K) \subseteq \iota(\mathbb{R})$ is called a **real embedding** of $K$. An embedding $\sigma$ is real exactly when $\overline{\sigma} = \sigma$; if $\sigma$ is not real, then neither is $\overline{\sigma}$, and $\overline{\sigma} \ne \sigma$. Let $r$ be the number of real embeddings. By (1)(i) below the number of embeddings that are not real is even; let $s$ be half of it. The pair $(r, s)$ is called the **signature** of $K$.

A sequence $\sigma_1, \dots, \sigma_{r+s}$ of elements of $\operatorname{Emb}(K)$ of length $r + s$ is a **sequence of embeddings adapted to the signature** exactly when $\sigma_1, \dots, \sigma_r$ are all the real embeddings without repetition, and
$$
\begin{aligned}
&\sigma_{r+1}, \dots, \sigma_{r+s}, \\
&\overline{\sigma_{r+1}}, \dots, \overline{\sigma_{r+s}}
\end{aligned}
$$
lists all embeddings that are not real without repetition.

Below, $K$ is a number field of degree $n$ and signature $(r, s)$.

1. (Counting, and sequences)
   - (i) The number of embeddings that are not real is even, and $n = r + 2s$. Also $r + s \ge 1$. If $n$ is odd, then $r \ge 1$.
   - (ii) There is a sequence of embeddings adapted to the signature.
2. (Counting by roots) Let $\gamma$ be a primitive element of $K$ with minimal polynomial $f$. An embedding $\sigma$ is real exactly when $\sigma(\gamma)$ is a real complex number. Hence $r$ is the number of roots of $f$ in $\mathbb{C}$ that are real, and $2s$ is the number of the remaining roots.
3. (Sign of the discriminant) If $a_1, \dots, a_n$ is a basis of $K$, then $(-1)^s \operatorname{disc}_K(a_1, \dots, a_n) > 0$. In particular $\Delta_K$ is positive if $s$ is even and negative if $s$ is odd.
4. (Norm and trace) If $\sigma_1, \dots, \sigma_{r+s}$ is adapted to the signature and $\alpha \in K$, then
   $$
   \begin{aligned}
   |\operatorname{Nm}_K(\alpha)| &= \prod_{i=1}^{r} |\sigma_i(\alpha)| \\
   &\quad \cdot \prod_{i=r+1}^{r+s} |\sigma_i(\alpha)|^2, \\
   \operatorname{Tr}_K(\alpha) &= \sum_{i=1}^{r} \operatorname{Re} \sigma_i(\alpha) \\
   &\quad + 2 \sum_{i=r+1}^{r+s} \operatorname{Re} \sigma_i(\alpha) .
   \end{aligned}
   $$
   If $r = 0$ and $\alpha \ne 0$, then $\operatorname{Nm}_K(\alpha) > 0$.
5. (Quadratic fields) If $K = \iota(\mathbb{Q})$, the signature is $(1, 0)$. If $d \ne 1$ is a squarefree integer and $K = \iota(\mathbb{Q})(\sqrt{d})$, the signature is $(2, 0)$ for $d > 0$ and $(0, 1)$ for $d < 0$.
6. (Images under embeddings)
   - (i) If $\sigma \in \operatorname{Emb}(K)$, then $\sigma(K)$ also has signature $(r, s)$.
   - (ii) If $\sigma(K) = K$ for every $\sigma \in \operatorname{Emb}(K)$, then $r = 0$ or $s = 0$.
:::

## 직관

이차 수체는 두 종류였습니다. $d > 0$이면 실수 안에 들어 있고, $d < 0$이면 그렇지 않습니다. 차수가 커지면 한 수체가 두 성질을 함께 가질 수 있습니다. $\sqrt[3]{2}$를 붙인 체는 실수 안에 있지만, 이 체를 $\mathbb{C}$에 넣는 다른 두 방법은 실수 밖으로 나갑니다. 그래서 수체 하나가 실수인지 묻는 대신 매장마다 묻고 그 수를 셉니다.

실매장이 아닌 매장은 켤레와 짝을 이룹니다. 짝의 두 매장은 원소마다 절댓값이 같은 값을 주므로, 크기에 관한 이야기에서는 둘 가운데 하나만 보면 됩니다. 유형에 맞춘 매장의 열은 실매장을 먼저 늘어놓고 짝마다 하나씩을 뒤에 붙인 것입니다.

판별식의 부호는 짝의 수가 정합니다. 매장의 값으로 만든 행렬에 켤레를 취하면 짝을 이룬 두 행이 바뀝니다. 짝이 $s$개이면 행렬식에는 $(-1)^s$이 곱해집니다. 켤레를 취해도 그대로인 수는 실수이고 부호가 바뀌는 수는 실수의 $i$배이므로, 제곱하면 부호가 갈립니다.

## 증명

:::idea
원시원 $\gamma$의 값 $\sigma(\gamma)$의 허수부의 부호로 매장을 세 무리로 나눈다. 허수부가 양수인 것과 음수인 것은 켤레로 짝지어진다. 판별식은 $(\det S)^2$이고 $\overline{\det S} = (-1)^s \det S$이다.
:::

:::hint
(1)의 (ii)에서는 짝마다 하나를 고르지 않고, 허수부가 양수인 것을 모두 쓴다. (3)에서는 짝을 이룬 두 행을 한 쌍씩 맞바꾼다.
:::

:::proof
정의의 확인: $\sigma$가 실매장이 아니면 $\overline{\overline{\sigma}} = \sigma \ne \overline{\sigma}$이므로 $\overline{\sigma}$도 실매장이 아니다.

**(2)의 첫 문장** 실매장이면 $\sigma(\gamma) \in \iota(\mathbb{R})$이다. 거꾸로 $\sigma(\gamma) \in \iota(\mathbb{R})$이라 하자. $K$의 원소는 $\sum_{k=0}^{n-1} \iota(q_k)\gamma^k$($q_k \in \mathbb{Q}$) 꼴이고 그 $\sigma$의 값 $\sum_k \iota(q_k)\sigma(\gamma)^k$은 $\iota(\mathbb{R})$에 속한다.

**(1)** 원시원 $\gamma$를 하나 잡고, $\operatorname{Emb}(K)$를 $\operatorname{Im} \sigma(\gamma)$가 $0$인 것 전체, 양수인 것 전체 $E^+$, 음수인 것 전체 $E^-$로 나눈다. (2)의 첫 문장에 의해 첫째는 실매장 전체이고 원소가 $r$개이다. $\operatorname{Im} \overline{\sigma}(\gamma) = -\operatorname{Im} \sigma(\gamma)$이므로 $\sigma$에 $\overline{\sigma}$를 대응시키는 함수는 전단사 $E^+ \to E^-$이다. 따라서 $|E^+| = |E^-|$이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1에 의해 실매장이 아닌 매장은 $2|E^+|$개이다. 곧 $s = |E^+|$이고, 수체의 매장의 (2)에 의해 $n = r + 2s$이다. $n \ge 1$이므로 $r + s \ge 1$이고, $r = 0$이면 $n$은 짝수이다. 실매장 전체를 늘어놓은 뒤에 $E^+$의 원소를 늘어놓으면 유형에 맞춘 매장의 열이다.

**(2)** 수체의 매장의 (2)에 의해 $\sigma$에 $\sigma(\gamma)$를 대응시키는 함수는 $\operatorname{Emb}(K)$에서 $f$의 근 전체의 집합으로의 전단사이다. 첫 문장과 (1)의 (i)을 쓴다.

**(3)** 유형에 맞춘 매장의 열 $\sigma_1, \dots, \sigma_{r+s}$를 잡고, $\operatorname{Emb}(K)$의 원소를 $\sigma_1, \dots, \sigma_r$, $\sigma_{r+1}, \overline{\sigma_{r+1}}$, …, $\sigma_{r+s}, \overline{\sigma_{r+s}}$의 차례로 늘어놓는다. 이 차례의 $j$번째 매장의 $a_k$에서의 값을 $(j, k)$ 성분으로 하는 행렬을 $S$라 하자. 성분마다 켤레를 취한 행렬 $\overline{S}$는 $S$에서 짝을 이룬 두 행을 $s$쌍 모두 맞바꾼 것이다. 한 쌍을 맞바꿀 때마다 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (2)의 (i)에 의해 행렬식에 $-1$이 곱해지므로 $\det \overline{S} = (-1)^s \det S$이고, [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해 $\det \overline{S} = \overline{\det S}$이다. $z = \det S$라 하면 판별식의 (1)의 (i)과 (3)에 의해 $\iota(\operatorname{disc}_K(a_1, \dots, a_n)) = z^2 \ne 0$이다.

$s$가 짝수이면 $\overline{z} = z$이므로 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $z = \iota(x)$인 실수 $x \ne 0$이 있고 판별식은 $x^2 > 0$이다. $s$가 홀수이면 $\overline{z} = -z$이므로 같은 (4)에 의해 $z = \iota(y)\,i$인 실수 $y \ne 0$이 있고 판별식은 $-y^2 < 0$이다. 정수 기저는 $K$의 기저이므로 $\Delta_K$에도 쓸 수 있다.

**(4)** 수체의 노름과 대각합의 (1)에 의해 노름과 대각합은 $\operatorname{Emb}(K)$에 걸친 곱과 합이다. 짝을 이룬 두 값의 곱은 $\sigma_i(\alpha)\overline{\sigma_i(\alpha)} = \iota(|\sigma_i(\alpha)|^2)$이고 합은 $\iota(2\operatorname{Re} \sigma_i(\alpha))$이다. $|\cdot|$은 곱을 지키고 $|\iota(x)| = |x|$이므로(복소수의 절댓값의 (3), (5)) 첫 식이 나온다. 실매장의 값은 실수부를 옮긴 것과 같으므로 둘째 식이 나온다. $r = 0$이면 $\iota(\operatorname{Nm}_K(\alpha)) = \prod_i \iota(|\sigma_i(\alpha)|^2)$이고 $\alpha \ne 0$이면 각 인수가 양수를 옮긴 것이다.

**(5)** $K = \iota(\mathbb{Q})$의 매장은 $i_K$ 하나이고 실매장이다. 이차 수체에서 $\sqrt{d}$는 원시원이고 그 최소다항식 $X^2 - \iota(d)$의 근은 $\sqrt{d}$, $-\sqrt{d}$이다. 이차 수체의 정의와 (1)의 (ii)에 의해 $d > 0$이면 둘 다 실수인 복소수이고 $d < 0$이면 둘 다 아니다. (2)를 쓴다.

**(6)** (i) 수체의 매장의 (6)의 (ii)에 의해 $\rho$에 $\rho \circ \sigma$를 대응시키는 함수는 전단사 $\operatorname{Emb}(\sigma(K)) \to \operatorname{Emb}(K)$이고, $\rho(\sigma(K)) = (\rho \circ \sigma)(K)$이므로 실매장은 정확히 실매장으로 간다.

(ii) $r \ge 1$이면 실매장 $\rho$가 있고 $K = \rho(K) \subseteq \iota(\mathbb{R})$이다. 모든 매장 $\sigma$에서 $\sigma(K) = K \subseteq \iota(\mathbb{R})$이므로 매장은 모두 실매장이고 $s = 0$이다.
:::

## 예시와 반례

:::example[2 의 세제곱근과 네제곱근]
$X^3 - 2$의 근은 $\iota(\sqrt[3]{2})$ 하나만 실수이므로 $\iota(\mathbb{Q})(\iota(\sqrt[3]{2}))$의 유형은 $(1, 1)$입니다. $s = 1$이 홀수이므로 판별식은 음수이고, 실제로 거듭제곱 기저의 판별식은 $-108$입니다. $X^4 - 2$의 근은 $\iota(\sqrt[4]{2})$, $-\iota(\sqrt[4]{2})$와 여기에 $i$를 곱한 둘입니다. 이 다항식은 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 기약이므로 $\iota(\sqrt[4]{2})$를 붙인 체의 차수는 $4$이고 유형은 $(2, 1)$입니다. 거듭제곱 기저의 판별식은 $-2048$입니다.
:::

:::example[부호로 유형 알아내기]
$c^3 = c + 1$일 때 $K = \iota(\mathbb{Q})(c)$의 기저 $1, c, c^2$의 판별식은 $-23$입니다. $r + 2s = 3$인 유형은 $(3, 0)$과 $(1, 1)$뿐이고, 판별식이 음수이므로 $s$가 홀수여서 유형은 $(1, 1)$입니다. $X^3 - X - 1$의 실근의 수를 세지 않고도 실근이 꼭 하나라는 것을 알게 됩니다.
:::

:::counterexample[실수로 이루어진 수체라도 실매장이 아닌 매장을 가질 수 있다]
$K = \iota(\mathbb{Q})(\iota(\sqrt[3]{2}))$의 원소는 모두 실수인 복소수입니다. 곧 $i_K$는 실매장입니다. 그러나 $\iota(\sqrt[3]{2})$를 $\omega_3\,\iota(\sqrt[3]{2})$로 보내는 매장은 실매장이 아닙니다. $K$가 $\iota(\mathbb{R})$에 포함되는지는 매장 하나에 대한 물음이고, 유형은 매장 전체에 대한 것입니다. (6)의 (ii)에 의해 이런 $K$에는 $\sigma(K) \ne K$인 매장이 있습니다.
:::

:::counterexample[판별식의 부호만으로는 유형이 정해지지 않는다]
차수가 $4$이면 유형은 $(4, 0)$, $(2, 1)$, $(0, 2)$ 가운데 하나이고, 판별식이 양수인 것이 둘입니다. $X^4 + 1$의 근 $\omega_8$을 붙인 체는 실근이 없으므로 유형이 $(0, 2)$이고 거듭제곱 기저의 판별식은 $256$입니다. $X^4 - 4X^2 + 2$는 소수 $2$에 대한 아이젠슈타인 판정법에 의해 기약이고, 네 근은 $2 + \sqrt{2}$와 $2 - \sqrt{2}$의 양과 음의 제곱근이어서 모두 실수입니다. 그 근을 붙인 체의 유형은 $(4, 0)$이고 거듭제곱 기저의 판별식은 $2048$입니다.
:::

## 확인 질문

:::check[차수가 5 인 수체의 유형으로 가능한 것은 무엇일까요?]
$r + 2s = 5$이므로 $(5, 0)$, $(3, 1)$, $(1, 2)$입니다. 판별식의 부호는 차례로 양, 음, 양입니다. $r$은 늘 홀수이므로 실매장이 적어도 하나 있습니다.
:::

:::check[r = 0 이면 왜 노름이 음수가 되지 않을까요?]
매장이 모두 짝을 이루고, 짝을 이룬 두 값의 곱이 절댓값의 제곱이기 때문입니다. 허이차 수체에서 노름이 $0$ 이상이던 것이 그 경우입니다. 실매장이 하나라도 있으면 $\operatorname{Nm}_K(\alpha) < 0$인 $\alpha$가 있을 수 있습니다. 실이차 수체에서 $1 + \sqrt{2}$의 노름은 $-1$입니다.
:::

:::check[원시원이 아닌 원소의 실수인 값을 세면 r 이 나올까요?]
그렇지 않을 수 있습니다. $K = \iota(\mathbb{Q})(i)$에서 $\alpha = 1$의 매장의 값은 두 매장에서 모두 실수 $1$이지만 $r = 0$입니다. (2)에서 $\gamma$가 원시원이라는 것은 $K$의 모든 원소가 $\gamma$로 쓰인다는 데에 쓰였습니다.
:::
