---
title: 수체의 표준 매장
title_en: Canonical Embedding of a Number Field into Euclidean Space
aliases: [표준 매장, 민코프스키 매장, 정수환이 만드는 격자, 아이디얼이 만드는 격자, canonical embedding, Minkowski embedding, lattice of an ideal]
kind: theorem
field: number-theory
msc: ["11R04", "11R29", "11H06"]
level: undergrad
summary: "차수가 n 인 수체의 원소에 실매장의 값과 나머지 매장의 값의 실수부·허수부를 늘어놓은 ℝⁿ 의 점을 대응시키는 단사인 덧셈군 준동형이 표준 매장이다. 영이 아닌 아이디얼의 상은 격자이고, 그 여부피는 판별식의 절댓값의 제곱근과 아이디얼의 노름을 곱해 2 의 s 제곱으로 나눈 수이다."
requires: [number-field, embeddings-of-a-number-field, signature-of-a-number-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, integral-basis, discriminant-of-a-basis, discriminant-of-a-number-field, norm-of-an-ideal, norm-body, lattice-in-rn, splitting-fields-in-complex-numbers, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, square-root-exists, real-function-space, euclidean-metric-on-rn, finite-product-of-reals, matrix-over-a-ring, matrix-vector-product, determinant, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, ideal, quadratic-field, integral-basis-of-cubic-fields]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "6.1.1 소절 A Determinant, Example 6.1.5 와 그 뒤의 ℤ[√2] 의 계산 pp.70–71; 7.1절 The Class Group, 함수 σ 의 정의와 Lemma 7.1.7 p.80, 그 증명과 Lemma 7.1.8 p.81"
    checked: original
    note: "Lemma 7.1.7 과 7.1.8 이 (4)이다. 출처는 실수부를 모두 적은 뒤 허수부를 모두 적고, 이 항목은 매장마다 실수부와 허수부를 이웃하게 적는다. Lemma 7.1.7 의 증명은 정수 기저의 상을 행으로 하는 행렬에 세 단계의 열 연산을 하고, 이 항목은 행마다의 선형성으로 행 두 개씩 바꾼다. Lemma 7.1.8 은 분수 아이디얼에 대해 진술하고, 부분격자의 지표를 써서 정수환의 경우에서 얻는다. 이 항목은 아이디얼의 ℤ-기저에 (3)을 바로 쓴다. 6.1.1 소절은 모든 매장의 값을 ℂⁿ 에 적는 함수로 ℤ[i] 와 ℤ[√2] 의 정수 기저의 행렬식 −2i 와 −2√2 를 계산한다. 예시 '이차 수체의 정수환 둘'이 같은 두 체를 ℝ² 에서 계산한다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The discriminant of a number field 절, ℤ[√2] 의 격자 alg-NT/classgrp.tex:89–159; The signature of a number field 절, 정의 alg-NT/classgrp.tex:335–357, Example [Example of canonical embedding] :358–381, 정수환의 격자의 보조정리 :385–394, 아이디얼의 격자의 보조정리 :396–409; 장 끝의 문제 :1152–1160"
    checked: original
    note: "출처는 실매장의 값과 복소수인 값을 늘어놓은 함수를 'canonical embedding' 이라 하고, 이어서 복소수마다 실수부와 허수부로 나누어 ℝⁿ 으로 옮긴다. 두 함수를 합성한 것이 이 항목의 𝗏_K 이고 좌표의 차례도 같다. 이름 '표준 매장'은 이것을 옮긴 것이다. 정수환의 격자의 'mesh' 에 관한 보조정리는 (4)의 (ii)이고 증명은 장 끝의 문제로 돌린다. 아이디얼의 격자에 관한 보조정리는 (4)의 (i)이고 증명의 개요만 적는다. 예는 2 의 세제곱근을 붙인 수체로, 이 항목의 예시와 같은 수체이다. 앞의 절은 ℤ[√2] 의 격자를 그려 mesh 가 2√2 임을 계산하고, K 의 점은 ℝ² 에서 조밀하지만 𝒪_K 의 점은 격자를 이룬다고 적는다. 예시 '이차 수체의 정수환 둘'의 앞부분과 반례 'ℚ(√2) 전체의 상'이 같은 체를 다룬다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "16장 Computing the Ideal-Class Group in Quadratic Fields, 함수 ψ 의 정의 p.97, Fact 4, Fact 5 와 증명 pp.98–99"
    checked: original
    note: "ψ 는 좌표의 차례까지 𝗏_K 와 같다. Fact 4 가 (2), Fact 5 의 증명의 앞부분이 (3), Fact 5 가 (4)이다. 출처는 기저의 상을 행으로 하는 행렬에 열 연산을 해서 매장의 값의 행렬로 바꾸고, 격자의 지표가 아이디얼의 노름과 같다는 것과 정수환의 여부피를 따로 보인다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/CanonicalEmbedding/Basic.lean:47, canonicalEmbedding, :219, mixedEmbedding_injective, :454, norm_eq_norm; Mathlib/NumberTheory/NumberField/Discriminant/Basic.lean:189–198, covolume_idealLattice"
    checked: original
    note: "출처의 canonicalEmbedding 은 모든 매장의 값을 늘어놓은 ℂ 값 함수이고, 이 항목의 𝗏_K 에 해당하는 것은 mixedEmbedding 이다. norm_eq_norm 은 (2), covolume_idealLattice 는 분수 아이디얼에 대한 (4)의 (i)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 기저는 [[number-field|수체]]의 것이고, 매장과 켤레를 취한 매장 $\overline{\sigma}$는 [[embeddings-of-a-number-field|수체의 매장]], 실매장, 매장의 유형, 유형에 맞춘 매장의 열은 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]]의 것이다. $\operatorname{Nm}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], $\operatorname{disc}_K$는 [[discriminant-of-a-basis|수체의 원소의 열의 판별식]], $\Delta_K$는 [[discriminant-of-a-number-field|수체의 판별식]], 아이디얼의 노름 $[\mathcal{O}_K : I]$는 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 것이다. 격자와 여부피 $\operatorname{covol}$은 [[lattice-in-rn|ℝⁿ 의 격자와 여부피]], 실수 좌표 $x_i$와 평면 좌표 $z_j(x)$는 [[norm-body|절댓값의 합이 정하는 볼록체]]의 것이다. $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]], $\iota$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]], $\operatorname{Re}$와 $\operatorname{Im}$은 [[complex-number|복소수]], $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

**설정.** $K$는 차수가 $n$이고 매장의 유형이 $(r, s)$인 수체이며, $\sigma_1, \dots, \sigma_{r+s}$는 유형에 맞춘 $K$의 매장의 열이다. 이 열은 하나 정해 둔다. $n = r + 2s$이다.

**정의.** $\alpha \in K$에 대하여 $\mathbb{R}^n$의 점 $\mathsf{v}_K(\alpha)$를 다음과 같이 정한다. $i \in \{1, \dots, r\}$이면 $i$번째 좌표는 $\operatorname{Re} \sigma_i(\alpha)$이고, $j \in \{1, \dots, s\}$이면 $r + 2j - 1$번째 좌표는 $\operatorname{Re} \sigma_{r+j}(\alpha)$, $r + 2j$번째 좌표는 $\operatorname{Im} \sigma_{r+j}(\alpha)$이다. 곧
$$
\begin{aligned}
&\mathsf{v}_K(\alpha) = \bigl( \\
&\quad \operatorname{Re} \sigma_1(\alpha), \dots, \operatorname{Re} \sigma_r(\alpha), \\
&\quad \operatorname{Re} \sigma_{r+1}(\alpha), \operatorname{Im} \sigma_{r+1}(\alpha), \\
&\quad \dots, \\
&\quad \operatorname{Re} \sigma_{r+s}(\alpha), \operatorname{Im} \sigma_{r+s}(\alpha)\bigr)
\end{aligned}
$$
이다. 함수 $\mathsf{v}_K : K \to \mathbb{R}^n$을 (이 매장의 열이 정하는) $K$의 **표준 매장**(canonical embedding)이라 한다. 수체의 매장은 환 준동형 $K \to \mathbb{C}$이고, 표준 매장은 매장들의 값을 좌표로 모은 $\mathbb{R}^n$으로의 함수이다. 표준 매장은 $\operatorname{Emb}(K)$의 원소가 아니다.

다음이 성립한다. 아래에서 $\alpha, \beta \in K$이고 $q \in \mathbb{Q}$이다.

1. (덧셈과 유리수배)
   - (i) $\mathsf{v}_K(\alpha + \beta) = \mathsf{v}_K(\alpha) + \mathsf{v}_K(\beta)$이고 $\mathsf{v}_K(\iota(q)\alpha) = q\,\mathsf{v}_K(\alpha)$이다.
   - (ii) $\mathsf{v}_K$는 단사이다. 특히 $\mathsf{v}_K(\alpha) = 0$인 것은 정확히 $\alpha = 0$일 때이다.
2. (좌표의 크기와 노름) $x = \mathsf{v}_K(\alpha)$라 하자. $i \in \{1, \dots, r\}$이면 $|x_i| = |\sigma_i(\alpha)|$이고, $j \in \{1, \dots, s\}$이면 $\lVert z_j(x) \rVert = |\sigma_{r+j}(\alpha)|$이다. 따라서
   $$
   \begin{aligned}
   &|\operatorname{Nm}_K(\alpha)| = |x_1| \cdots |x_r| \\
   &\quad \cdot \lVert z_1(x) \rVert^2 \cdots \lVert z_s(x) \rVert^2
   \end{aligned}
   $$
   이다. 빈 곱은 $1$이다.
3. (기저의 상) $b_1, \dots, b_n$이 $K$의 $\iota(\mathbb{Q})$ 위의 기저이고, $k$번째 열이 $\mathsf{v}_K(b_k)$인 $n \times n$ 실행렬을 $B$라 하자. 그러면
   $$
   |\det B| = \frac{\sqrt{|\operatorname{disc}_K(b_1, \dots, b_n)|}}{2^s}
   $$
   이고 이 값은 양수이다. $\mathsf{v}_K(b_1), \dots, \mathsf{v}_K(b_n)$은 $\mathbb{R}^n$의 기저이다.
4. (격자)
   - (i) $I$가 $\{0\}$이 아닌 $\mathcal{O}_K$의 아이디얼이면 $\mathsf{v}_K(I)$는 $\mathbb{R}^n$의 격자이고
     $$
     \begin{aligned}
     &\operatorname{covol}(\mathsf{v}_K(I)) \\
     &\quad = \frac{\sqrt{|\Delta_K|}}{2^s}\,[\mathcal{O}_K : I]
     \end{aligned}
     $$
     이다. $\beta_1, \dots, \beta_n$이 $I$의 $\mathbb{Z}$-기저이면 $\mathsf{v}_K(\beta_1), \dots, \mathsf{v}_K(\beta_n)$은 이 격자의 $\mathbb{Z}$-기저이다.
   - (ii) 특히 $\mathsf{v}_K(\mathcal{O}_K)$는 여부피가 $2^{-s}\sqrt{|\Delta_K|}$인 격자이다.
5. (열을 바꾸면) $\sigma'_1, \dots, \sigma'_{r+s}$도 유형에 맞춘 매장의 열이고 $\mathsf{v}'_K$가 이 열이 정하는 표준 매장이라 하자. 그러면 전단사 $\rho : \{1, \dots, r\} \to \{1, \dots, r\}$, $\tau : \{1, \dots, s\} \to \{1, \dots, s\}$와 $1$이나 $-1$인 $\varepsilon_1, \dots, \varepsilon_s$가 있어, 모든 $\alpha \in K$에서 $x = \mathsf{v}_K(\alpha)$, $x' = \mathsf{v}'_K(\alpha)$로 두면 다음이 성립한다: 모든 $i \in \{1, \dots, r\}$에서 $x'_i = x_{\rho(i)}$이고, 모든 $j \in \{1, \dots, s\}$에서 $z_{\tau(j)}(x) = (u, v)$이면 $z_j(x') = (u, \varepsilon_j v)$이다.
6. (차수가 $1$이거나 $2$일 때)
   - (i) $K = \iota(\mathbb{Q})$이면 $\mathsf{v}_K(\iota(q))$는 하나뿐인 좌표가 $q$인 $\mathbb{R}^1$의 점이다.
   - (ii) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$라 하자. 유리수 $a$, $b$에 대하여, $d > 0$이면 $i_K$를 앞에 둔 열이 정하는 표준 매장은 $\iota(a) + \iota(b)\sqrt{d}$를 $(a + b\sqrt{d},\ a - b\sqrt{d})$로 보내고, $d < 0$이면 $i_K$ 하나로 된 열이 정하는 표준 매장은 $\iota(a) + \iota(b)\sqrt{d}$를 $(a,\ b\sqrt{|d|})$로 보낸다.
:::

:::english
Number fields, their degrees and bases are as in the entry on number fields; embeddings and the conjugate embedding $\overline{\sigma}$ are as in the entry on embeddings of a number field; real embeddings, the signature and a sequence of embeddings adapted to the signature are as in the entry on the signature. $\operatorname{Nm}_K$, the ring of integers $\mathcal{O}_K$, $\operatorname{disc}_K$, $\Delta_K$ and the norm $[\mathcal{O}_K : I]$ of an ideal are as in the corresponding entries. Lattices and the covolume $\operatorname{covol}$ are as in the entry on lattices in $\mathbb{R}^n$, and the real coordinates $x_i$ and the plane coordinates $z_j(x)$ are as in the entry on the convex body of a sum of absolute values. $\mathbb{R}^n$, $\iota$, $\operatorname{Re}$, $\operatorname{Im}$ and $|z|$ are as in the corresponding entries.

**Setting.** $K$ is a number field of degree $n$ and signature $(r, s)$, and $\sigma_1, \dots, \sigma_{r+s}$ is a sequence of embeddings of $K$ adapted to the signature. We fix one such sequence. We have $n = r + 2s$.

**Definition.** For $\alpha \in K$ we define a point $\mathsf{v}_K(\alpha)$ of $\mathbb{R}^n$ as follows. For $i \in \{1, \dots, r\}$ the $i$th coordinate is $\operatorname{Re} \sigma_i(\alpha)$, and for $j \in \{1, \dots, s\}$ the coordinates with numbers $r + 2j - 1$ and $r + 2j$ are $\operatorname{Re} \sigma_{r+j}(\alpha)$ and $\operatorname{Im} \sigma_{r+j}(\alpha)$. That is,
$$
\begin{aligned}
&\mathsf{v}_K(\alpha) = \bigl( \\
&\quad \operatorname{Re} \sigma_1(\alpha), \dots, \operatorname{Re} \sigma_r(\alpha), \\
&\quad \operatorname{Re} \sigma_{r+1}(\alpha), \operatorname{Im} \sigma_{r+1}(\alpha), \\
&\quad \dots, \\
&\quad \operatorname{Re} \sigma_{r+s}(\alpha), \operatorname{Im} \sigma_{r+s}(\alpha)\bigr).
\end{aligned}
$$
The function $\mathsf{v}_K : K \to \mathbb{R}^n$ is called the **canonical embedding** of $K$ (determined by this sequence of embeddings). An embedding of a number field is a ring homomorphism $K \to \mathbb{C}$, whereas the canonical embedding is a function into $\mathbb{R}^n$ that collects the values of the embeddings as coordinates. The canonical embedding is not an element of $\operatorname{Emb}(K)$.

The following hold. Here $\alpha, \beta \in K$ and $q \in \mathbb{Q}$.

1. (Addition and rational multiples)
   - (i) $\mathsf{v}_K(\alpha + \beta) = \mathsf{v}_K(\alpha) + \mathsf{v}_K(\beta)$ and $\mathsf{v}_K(\iota(q)\alpha) = q\,\mathsf{v}_K(\alpha)$.
   - (ii) $\mathsf{v}_K$ is injective. In particular, $\mathsf{v}_K(\alpha) = 0$ exactly when $\alpha = 0$.
2. (Size of the coordinates and the norm) Let $x = \mathsf{v}_K(\alpha)$. Then $|x_i| = |\sigma_i(\alpha)|$ for $i \in \{1, \dots, r\}$ and $\lVert z_j(x) \rVert = |\sigma_{r+j}(\alpha)|$ for $j \in \{1, \dots, s\}$. Hence
   $$
   \begin{aligned}
   &|\operatorname{Nm}_K(\alpha)| = |x_1| \cdots |x_r| \\
   &\quad \cdot \lVert z_1(x) \rVert^2 \cdots \lVert z_s(x) \rVert^2.
   \end{aligned}
   $$
   An empty product is $1$.
3. (Image of a basis) Let $b_1, \dots, b_n$ be a basis of $K$ over $\iota(\mathbb{Q})$ and let $B$ be the real $n \times n$ matrix whose $k$th column is $\mathsf{v}_K(b_k)$. Then
   $$
   |\det B| = \frac{\sqrt{|\operatorname{disc}_K(b_1, \dots, b_n)|}}{2^s},
   $$
   and this value is positive. The vectors $\mathsf{v}_K(b_1), \dots, \mathsf{v}_K(b_n)$ form a basis of $\mathbb{R}^n$.
4. (Lattices)
   - (i) If $I$ is an ideal of $\mathcal{O}_K$ other than $\{0\}$, then $\mathsf{v}_K(I)$ is a lattice in $\mathbb{R}^n$ and
     $$
     \begin{aligned}
     &\operatorname{covol}(\mathsf{v}_K(I)) \\
     &\quad = \frac{\sqrt{|\Delta_K|}}{2^s}\,[\mathcal{O}_K : I].
     \end{aligned}
     $$
     If $\beta_1, \dots, \beta_n$ is a $\mathbb{Z}$-basis of $I$, then $\mathsf{v}_K(\beta_1), \dots, \mathsf{v}_K(\beta_n)$ is a $\mathbb{Z}$-basis of this lattice.
   - (ii) In particular, $\mathsf{v}_K(\mathcal{O}_K)$ is a lattice of covolume $2^{-s}\sqrt{|\Delta_K|}$.
5. (Changing the sequence) Let $\sigma'_1, \dots, \sigma'_{r+s}$ also be a sequence of embeddings adapted to the signature, and let $\mathsf{v}'_K$ be the canonical embedding it determines. Then there are bijections $\rho : \{1, \dots, r\} \to \{1, \dots, r\}$ and $\tau : \{1, \dots, s\} \to \{1, \dots, s\}$ and numbers $\varepsilon_1, \dots, \varepsilon_s$, each $1$ or $-1$, such that for every $\alpha \in K$, writing $x = \mathsf{v}_K(\alpha)$ and $x' = \mathsf{v}'_K(\alpha)$, the following holds: $x'_i = x_{\rho(i)}$ for every $i \in \{1, \dots, r\}$, and for every $j \in \{1, \dots, s\}$, if $z_{\tau(j)}(x) = (u, v)$ then $z_j(x') = (u, \varepsilon_j v)$.
6. (Degree $1$ or $2$)
   - (i) If $K = \iota(\mathbb{Q})$, then $\mathsf{v}_K(\iota(q))$ is the point of $\mathbb{R}^1$ whose only coordinate is $q$.
   - (ii) Let $d$ be a squarefree integer other than $1$ and let $K$ be the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$. Let $a$, $b$ be rational numbers. If $d > 0$, the canonical embedding determined by the sequence starting with $i_K$ sends $\iota(a) + \iota(b)\sqrt{d}$ to $(a + b\sqrt{d},\ a - b\sqrt{d})$. If $d < 0$, the canonical embedding determined by the sequence consisting of $i_K$ alone sends $\iota(a) + \iota(b)\sqrt{d}$ to $(a,\ b\sqrt{|d|})$.
:::

## 직관

허이차 수체의 정수환은 평면에 그릴 수 있었습니다. $a + bi$를 점 $(a, b)$로 보면 가우스 정수는 모눈의 꼭짓점들입니다. 실이차 수체의 정수환 $\mathbb{Z}[\sqrt{2}]$는 이렇게 그려지지 않습니다. 수직선에 찍으면 $a + b\sqrt{2}$ 꼴의 점들이 서로 한없이 가까이 모입니다. 매장 하나의 값만으로는 원소의 크기를 가늠할 수 없습니다.

그래서 매장의 값을 모두 적습니다. $a + b\sqrt{2}$에 $(a + b\sqrt{2},\ a - b\sqrt{2})$를 대응시키면 점들이 평면에 고르게 흩어집니다. $0$이 아닌 원소는 두 좌표의 곱이 $0$이 아닌 정수여서, 한 좌표가 아주 작으면 다른 좌표가 큽니다. 실매장이 아닌 매장은 켤레와 짝을 이루고, 짝의 두 값은 서로를 정합니다. 그래서 짝마다 하나만 골라 실수부와 허수부를 적습니다. 좌표의 수는 $r + 2s$이고 이것은 꼭 차수 $n$입니다.

이 그림에서 정수환과 아이디얼은 격자가 됩니다. 격자가 얼마나 성긴지를 재는 여부피는 판별식으로 정해집니다. 판별식은 매장의 값의 행렬식의 제곱이고, 여부피는 그 값을 실수부와 허수부로 바꾸어 적은 행렬의 행렬식의 절댓값입니다. 한 짝을 바꿀 때마다 행렬식의 크기가 절반이 되므로 $2^{-s}$이 나옵니다. 아이디얼 $I$는 정수환보다 $[\mathcal{O}_K : I]$배 성깁니다.

## 증명

:::idea
좌표마다의 식은 매장이 환 준동형이라는 것과 절댓값의 정의에서 바로 나온다. 중심은 (3)이다. 매장의 값의 행렬 $S$에서 켤레인 두 행은 $a + b$와 $a - b$ 꼴이다. 행렬식은 행마다 선형이므로 이 두 행을 $a$와 $b$로 바꾸면 $-2$배만 달라진다. (4)는 아이디얼의 $\mathbb{Z}$-기저에 (3)을 쓴 것이다.
:::

:::hint
$2 \times 2$ 행렬부터 해 본다. 두 행이 $a + b$, $a - b$인 행렬의 행렬식을 행마다의 선형성으로 네 항으로 펼치면 두 항은 $0$이다.
:::

:::hint
(4)에서 $\mathsf{v}_K(I)$는 $\mathbb{Z}$-기저의 상의 정수 계수 일차결합 전체이다. $\mathbb{Z}$-기저의 판별식과 $\Delta_K$의 비는 무엇인가?
:::

:::proof
$i \in \{1, \dots, r\}$이면 $\sigma_i(\alpha)$는 실수인 복소수이므로 $\sigma_i(\alpha) = \iota(\operatorname{Re} \sigma_i(\alpha))$이다.

**(1)** (i) 매장은 덧셈과 곱셈을 지키고 $\iota(q)$를 그대로 둔다(수체의 매장의 (1)의 (i)). 따라서 모든 $k \in \{1, \dots, r + s\}$에서 $\sigma_k(\alpha + \beta) = \sigma_k(\alpha) + \sigma_k(\beta)$이고 $\sigma_k(\iota(q)\alpha) = \iota(q)\sigma_k(\alpha)$이다. 복소수의 합과 $\iota(q)$배는 실수부와 허수부에서 각각 합과 $q$배이므로 좌표마다 등식이 성립한다.

(ii) $\mathsf{v}_K(\alpha) = \mathsf{v}_K(\beta)$라 하자. $r + s \ge 1$이므로 $\sigma_1$이 있고, 두 점의 좌표에서 $\sigma_1(\alpha)$와 $\sigma_1(\beta)$의 실수부와 허수부가 각각 같다($r \ge 1$이면 허수부는 모두 $0$이다). 따라서 $\sigma_1(\alpha) = \sigma_1(\beta)$이고, 매장은 단사이므로 $\alpha = \beta$이다. (i)에서 $q = 0$으로 두면 $\mathsf{v}_K(0) = 0$이므로 뒷문장도 성립한다.

**(2)** $i \le r$이면 [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|x_i| = |\iota(x_i)| = |\sigma_i(\alpha)|$이다. $j \le s$이면 $z_j(x) = (\operatorname{Re} \sigma_{r+j}(\alpha), \operatorname{Im} \sigma_{r+j}(\alpha))$이고, 그 노름과 $|\sigma_{r+j}(\alpha)|$는 둘 다 두 성분의 제곱의 합의 제곱근이다. 매장의 유형과 판별식의 부호의 (4)에 의해 $|\operatorname{Nm}_K(\alpha)|$는 $|\sigma_i(\alpha)|$ ($i \le r$)와 $|\sigma_{r+j}(\alpha)|^2$ ($j \le s$)의 곱이므로 등식을 얻는다.

**(3)** $D = \operatorname{disc}_K(b_1, \dots, b_n)$이라 하자. $K$의 매장을
$$
\begin{aligned}
&\sigma_1, \dots, \sigma_r, \\
&\sigma_{r+1}, \overline{\sigma_{r+1}}, \dots, \sigma_{r+s}, \overline{\sigma_{r+s}}
\end{aligned}
$$
의 차례로 늘어놓는다. 유형에 맞춘 열의 정의에 의해 이것은 $\operatorname{Emb}(K)$의 원소를 겹치지 않게 모두 늘어놓은 길이 $n$인 열이다. 이 차례의 $l$번째 매장의 $b_k$에서의 값을 $(l, k)$ 성분으로 하는 행렬을 $S \in M_{n \times n}(\mathbb{C})$라 하면, 수체의 원소의 열의 판별식의 (1)의 (i)에 의해
$$
\iota(D) = (\det S)^2
$$
이다.

$S$의 행과 $\iota(B)$의 행을 견준다. $\iota(B)$는 $B$를 성분마다 $\iota$로 옮긴 복소 행렬이다. 처음 $r$개의 행은 두 행렬에서 같다. $j \in \{1, \dots, s\}$에 대하여 $\iota(B)$의 $r + 2j - 1$번째 행을 $u_j$, $r + 2j$번째 행을 $v_j$라 하자. $b_k$에서의 값의 실수부와 허수부가 각각 $u_j$와 $v_j$의 $k$번째 값이므로, $S$의 $r + 2j - 1$번째 행은 $u_j + iv_j$이고 $r + 2j$번째 행은 켤레인 $u_j - iv_j$이다. 이 식과 아래의 식에서 $i$는 허수단위이다.

$l \in \{0, \dots, s\}$에 대하여, $j \le l$인 $j$마다 $S$의 두 행 $u_j + iv_j$, $u_j - iv_j$를 차례로 $u_j$, $v_j$로 바꾼 행렬을 $S_l$이라 하자. $S_0 = S$이고 $S_s = \iota(B)$이다. $1 \le l \le s$일 때 $S_{l-1}$과 $S_l$은 $r + 2l - 1$번째 행과 $r + 2l$번째 행에서만 다르다. 다른 행은 $S_l$의 것으로 두고 이 두 행을 차례로 $a$, $b$로 둔 행렬의 행렬식을 $F(a, b)$로 쓰자. [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)에 의해 행렬식은 행마다 선형이고 같은 두 행이 있으면 $0$이며, 그 (2)의 (i)에 의해 $F(v_l, u_l) = -F(u_l, v_l)$이다. 따라서
$$
\begin{aligned}
&\det S_{l-1} \\
&\quad = F(u_l + iv_l,\ u_l - iv_l) \\
&\quad = F(u_l, u_l) - i\,F(u_l, v_l) \\
&\qquad + i\,F(v_l, u_l) + F(v_l, v_l) \\
&\quad = -2i\,F(u_l, v_l) \\
&\quad = -2i\,\det S_l
\end{aligned}
$$
이다. $s$번 되풀이하면 $\det S = (-2i)^s \det \iota(B)$이다. $s = 0$이면 $S = \iota(B)$이고 이 식은 그대로 맞다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해 $\det \iota(B) = \iota(\det B)$이고, 그 (5)에 의해 오른쪽의 $\det B$는 실행렬의 [[determinant|행렬식]]이다. $|-2i| = 2$이므로 복소수의 절댓값의 (3)과 (5)에 의해
$$
|\det S| = 2^s\,|\det B|
$$
이다. 또 $|\det S|^2 = |(\det S)^2| = |\iota(D)| = |D|$이고 $|\det S| \ge 0$이므로 $|\det S| = \sqrt{|D|}$이다. 두 식에서 (3)의 등식을 얻는다. 기저의 판별식은 $0$이 아니므로(수체의 원소의 열의 판별식의 (3)) 이 값은 양수이다.

$\det B \ne 0$이므로 ℝⁿ 의 격자와 여부피의 (1)의 (iii)에 의해 $B$의 열은 격자 $T_B(\mathbb{Z}^n)$의 $\mathbb{Z}$-기저이고, 그 항목의 (1)의 (ii)에 의해 $\mathbb{R}^n$의 기저이다.

**(4)** (i) 정수 기저의 존재의 (5)에 의해 $I$에는 $\mathbb{Z}$-기저가 있고, 그 길이는 $n$이며 $K$의 기저이다. $\beta_1, \dots, \beta_n$이 $I$의 $\mathbb{Z}$-기저라 하고 $k$번째 열이 $\mathsf{v}_K(\beta_k)$인 행렬을 $B$라 하자. $I$는 $m_1, \dots, m_n \in \mathbb{Z}$에 대한 $\iota(m_1)\beta_1 + \cdots + \iota(m_n)\beta_n$ 전체의 집합이므로, (1)에 의해 $\mathsf{v}_K(I)$는
$$
m_1\mathsf{v}_K(\beta_1) + \cdots + m_n\mathsf{v}_K(\beta_n)
$$
전체의 집합, 곧 $T_B(\mathbb{Z}^n)$이다. (3)에 의해 $\det B \ne 0$이므로 ℝⁿ 의 격자와 여부피의 (1)의 (iii)에 의해 $\mathsf{v}_K(I)$는 격자이고, $\mathsf{v}_K(\beta_1), \dots, \mathsf{v}_K(\beta_n)$은 그 $\mathbb{Z}$-기저이며, 여부피는 $|\det B|$이다. 정수환의 아이디얼과 노름의 (1)의 (ii)에 의해 $\beta_1, \dots, \beta_n$의 판별식은 $[\mathcal{O}_K : I]^2\,\Delta_K$이다. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 그 절댓값의 제곱근은 $[\mathcal{O}_K : I]\sqrt{|\Delta_K|}$이므로 (3)에서 여부피의 식을 얻는다.

(ii) (i)에서 $I = \mathcal{O}_K$로 둔다. $[\mathcal{O}_K : \mathcal{O}_K] = 1$이다.

**(5)** $\sigma_1, \dots, \sigma_r$과 $\sigma'_1, \dots, \sigma'_r$은 둘 다 실매장 전체를 겹치지 않게 늘어놓은 것이므로, 모든 $i$에서 $\sigma'_i = \sigma_{\rho(i)}$인 전단사 $\rho$가 있다. $j \in \{1, \dots, s\}$라 하자. $\sigma'_{r+j}$는 실매장이 아니므로 $\sigma_{r+1}, \dots, \sigma_{r+s}$와 그 켤레 가운데 꼭 한 번 나온다. 곧 $\sigma'_{r+j}$가 $\sigma_{r+k}$이거나 $\overline{\sigma_{r+k}}$인 $k$가 정확히 하나 있고, 두 경우 가운데 하나만 성립한다. $\tau(j) = k$로 두고, 앞의 경우 $\varepsilon_j = 1$, 뒤의 경우 $\varepsilon_j = -1$로 둔다. $\tau(j) = \tau(j')$이면 $\sigma'_{r+j}$는 $\sigma'_{r+j'}$이거나 그 켤레이고, 열 $\sigma'$이 유형에 맞춘 것이므로 $j = j'$이다. 따라서 $\tau$는 단사이고, 원소가 $s$개인 집합에서 자기 자신으로의 함수이므로 전단사이다. 켤레를 취하면 실수부는 그대로이고 허수부의 부호만 바뀌므로 좌표의 식을 얻는다.

**(6)** (i) $n = 1$이면 유형은 $(1, 0)$이고 하나뿐인 매장은 $\iota(q)$를 그대로 둔다(수체의 매장의 (1)의 (i)).

(ii) 매장의 유형과 판별식의 부호의 (5)에 의해 유형은 $d > 0$이면 $(2, 0)$, $d < 0$이면 $(0, 1)$이다. 수체의 매장의 (8)에 의해 매장은 $i_K$와, $\iota(a) + \iota(b)\sqrt{d}$를 $\iota(a) - \iota(b)\sqrt{d}$로 보내는 $\sigma_d$이다. $d > 0$이면 두 값은 실수 $a + b\sqrt{d}$와 $a - b\sqrt{d}$를 옮긴 것이다. $d < 0$이면 이차 수체의 (4)에 의해 $\iota(a) + \iota(b)\sqrt{d}$의 실수부는 $a$이고 허수부는 $b\sqrt{-d} = b\sqrt{|d|}$이다.
:::

## 예시와 반례

:::example[이차 수체의 정수환 둘]
$K = \iota(\mathbb{Q})(\sqrt{2})$이면 정수 기저는 $1, \sqrt{2}$이고 유형은 $(2, 0)$입니다. 격자 $\mathsf{v}_K(\mathcal{O}_K)$의 $\mathbb{Z}$-기저는 $(1, 1)$, $(\sqrt{2}, -\sqrt{2})$입니다. 이 둘을 열로 하는 행렬의 행렬식은 $-2\sqrt{2}$이므로 여부피는 $2\sqrt{2}$입니다. $\Delta_K = 8$이고 $\sqrt{8} = 2\sqrt{2}$이니 (4)와 맞습니다.

$K = \iota(\mathbb{Q})(i)$이면 정수 기저는 $1, i$이고 유형은 $(0, 1)$입니다. 격자는 $\mathbb{Z}^2$이고 여부피는 $1$입니다. $\Delta_K = -4$이고 $\frac{1}{2}\sqrt{4} = 1$입니다. $2^s$으로 나누지 않으면 $2$가 되어 맞지 않습니다.
:::

:::example[2 의 세제곱근을 붙인 수체]
$c = \sqrt[3]{2}$이고 $K = \iota(\mathbb{Q})(\iota(c))$라 하겠습니다. [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (3)에 의해 유형은 $(1, 1)$, 정수 기저는 $1$, $c$, $c^2$이고 $\Delta_K = -108$입니다. $\iota(c)$를 $\iota(c)\bigl(-\frac{1}{2} + \frac{\sqrt{3}}{2}i\bigr)$로 보내는 매장을 $\sigma_2$로 고르면 정수 기저의 상을 열로 하는 행렬은
$$
\begin{pmatrix}
1 & c & c^2 \\
1 & -\frac{1}{2}c & -\frac{1}{2}c^2 \\
0 & \frac{\sqrt{3}}{2}c & -\frac{\sqrt{3}}{2}c^2
\end{pmatrix}
$$
입니다. 첫째 열로 전개하면 행렬식은 $\frac{\sqrt{3}}{2}c^3 + \sqrt{3}\,c^3 = 3\sqrt{3}$입니다. (4)의 식으로는 $\frac{1}{2}\sqrt{108} = 3\sqrt{3}$입니다.
:::

:::example[주 아이디얼이 아닌 아이디얼의 격자]
$K = \iota(\mathbb{Q})(\sqrt{-5})$이고 $I = \{\iota(a)\cdot 2 + \iota(b)(1 + \sqrt{-5}) : a, b \in \mathbb{Z}\}$라 하겠습니다. $\sqrt{-5} \cdot 2 = 2(1 + \sqrt{-5}) - 2$이고 $\sqrt{-5}(1 + \sqrt{-5}) = (1 + \sqrt{-5}) - 3 \cdot 2$이므로 $I$는 아이디얼입니다. 노름이 $2$인 원소, 곧 $a^2 + 5b^2 = 2$인 정수 $a$, $b$가 없으므로 주 아이디얼이 아닙니다. $\mathsf{v}_K(I)$의 $\mathbb{Z}$-기저는 $(2, 0)$과 $(1, \sqrt{5})$이고 여부피는 $2\sqrt{5}$입니다. $\Delta_K = -20$이므로 정수환의 여부피는 $\frac{1}{2}\sqrt{20} = \sqrt{5}$입니다. 비 $2$는 $I$의 노름입니다.
:::

:::counterexample[매장 하나의 값만 적은 실이차 수체의 정수환]
$K = \iota(\mathbb{Q})(\sqrt{2})$에서 $i_K$의 값만 적으면 $\mathcal{O}_K$는 실수의 집합 $\{a + b\sqrt{2} : a, b \in \mathbb{Z}\}$가 됩니다. $0 < \sqrt{2} - 1 < \frac{1}{2}$이므로 자연수 $m$에 대한 $(\sqrt{2} - 1)^m$은 모두 이 집합에 들고 서로 다르며 $0$과 $1$ 사이에 있습니다. 격자와 유계집합의 교집합은 유한집합이므로([[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 (3)) 이 집합은 $\mathbb{R}^1$의 격자가 아닙니다.
:::

:::counterexample[ℚ(√2) 전체의 상]
(4)는 아이디얼의 상에 관한 것입니다. $K = \iota(\mathbb{Q})(\sqrt{2})$ 전체의 상 $\mathsf{v}_K(K)$는 자연수 $m$마다 $\mathsf{v}_K\bigl(\iota(\frac{1}{m})\bigr) = \bigl(\frac{1}{m}, \frac{1}{m}\bigr)$을 품습니다. 유계집합 안에 점이 무한히 많으므로 격자가 아닙니다.
:::

## 확인 질문

:::check[실매장이 아닌 매장의 값을 짝의 양쪽에서 모두 적으면 어떻게 될까요?]
좌표가 $r + 4s$개로 늘어납니다. 켤레의 실수부는 같고 허수부는 부호만 다르므로 새 좌표는 앞의 좌표로 정해집니다. $s \ge 1$이면 $\mathcal{O}_K$의 상은 $\mathbb{R}^{r+4s}$보다 차원이 작은 부분공간에 들어 있어 $\mathbb{R}^{r+4s}$의 격자가 될 수 없습니다. 짝마다 하나만 적어야 좌표의 수가 차수와 맞습니다.
:::

:::check[유형에 맞춘 열을 다르게 고르면 아이디얼의 격자의 여부피가 달라질까요?]
달라지지 않습니다. (4)의 식에는 $\Delta_K$, $s$, $[\mathcal{O}_K : I]$만 있고 이 셋은 열과 상관없습니다. (5)로도 볼 수 있습니다. 좌표의 차례와 부호만 바뀌므로 행렬식의 절댓값은 그대로입니다.
:::

:::check[𝗏_K 는 곱셈도 지킬까요?]
$\mathbb{R}^n$에는 곱셈을 정하지 않았으므로 그대로는 물을 수 없습니다. 실수 좌표에서는 $\alpha\beta$의 좌표가 두 좌표의 곱이고, 평면 좌표에서는 두 점을 복소수로 보고 곱한 것입니다. (2)의 노름의 식이 곱셈적인 까닭이 여기에 있습니다.
:::
