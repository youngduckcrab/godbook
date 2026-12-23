---
title: 아이디얼 안의 노름이 작은 원소
title_en: Elements of Small Norm in an Ideal
aliases: [민코프스키 상수, 아이디얼의 작은 원소, 매장의 값을 누르는 원소, Minkowski constant, small elements in ideals, Minkowski bound for elements of an ideal]
kind: theorem
field: number-theory
msc: ["11R04", "11R29", "11H06"]
level: undergrad
summary: "수체 K 의 정수환의 영이 아닌 아이디얼 I 에는 노름의 절댓값이 𝖡_K 와 I 의 노름의 곱 이하인 영이 아닌 원소가 있다. 𝖡_K 는 차수와 매장의 유형, 판별식만으로 정해지는 수이다. 실매장과 짝마다의 매장의 값을 정한 비율로 따로 누르는 원소도 있다."
requires: [canonical-embedding, number-field, embeddings-of-a-number-field, signature-of-a-number-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, discriminant-of-a-number-field, norm-of-an-ideal, norm-body, volume-of-norm-body, lattice-in-rn, minkowski-convex-body-theorem, jordan-measurable-set, definition-of-pi, factorial, power-of-a-real-number, finite-product-of-reals, square-root-exists, order-properties-of-reals, modulus-of-complex-number, ideal, quadratic-field, discriminant-of-quadratic-field, class-group-bound]
proof: full
sources:
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The trap box 절, 정의 alg-NT/classgrp.tex:457–467, Lemma [Effect of the mousetrap] :512–519; The Minkowski bound 절, Theorem [Minkowski bound] 과 증명 :536–577; The class group is finite 절, M_K 의 정의 :580–585"
    checked: original
    note: "Theorem 이 (1)이다. 출처는 K 의 원소의 노름을 절댓값 없이 적고, 이 항목은 절댓값을 적는다. 출처의 M_K 가 이 항목의 𝖡_K 이다. 증명의 길은 같다. 출처는 격자의 mesh 가 상자의 부피의 2 의 n제곱분의 1 이 되도록 상자의 크기를 고르고 민코프스키 정리를 쓴다."
  - ref: stein-algebraic-number-theory
    loc: "7.1절 The Class Group, Theorem 7.1.2 와 M_K 의 식 p.78, 그 증명 pp.81–82; 8.1절 The Group of Units, 가역원을 찾는 논법의 집합 S 와 원소 a pp.90–91; 20장 Exercises, 31 pp.205–206"
    checked: original
    note: "출처는 분수 아이디얼 I 의 역에서 노름이 작은 원소를 찾아 류의 대표를 얻는 증명 안에서 이 논법을 쓴다. 볼록집합 S 를 정하지 않고 일반적으로 진행한 뒤, 정리에 적은 상수를 주는 S 를 고르는 일은 'which we leave as an exercise' 라며 남긴다. 연습문제 31 이 그 S 를 주는데, 절댓값의 합이 정하는 볼록체에서 합의 상한이 1 인 것이다. 이 항목도 같은 모양의 볼록체를 쓴다. 8.1절은 곱을 정해 놓은 양수 c_1, …, c_{r+s} 마다 매장의 값의 절댓값이 차례로 c_i 이하인 0 이 아닌 정수환의 원소를 얻는 것으로, (2)와 같은 종류이다. 출처는 구간과 원판의 곱인 집합에 민코프스키 정리를 쓰고, 그때 노름의 상한은 √|d_K|·(2/π)^s 이다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "16장 Computing the Ideal-Class Group in Quadratic Fields, Lemma 95 (iii) 와 그 뒤의 상수 p.91, 식 (5) p.96 과 그 증명의 줄거리 p.97, 식 (8) p.99; 17장 Structure of the Group of Units in a Number Ring, Theorem 104 p.112, 식 (12)–(14) p.113"
    checked: original
    note: "식 (8)이 (1)이고, 출처는 λ 로 적은 상수를 'Minkowski’s constant' 라 부른다. 식 (5)의 증명은 p.97 에 줄거리를 적고 나머지는 다른 책을 가리킨다. 17장의 식 (14)는 정수환에서 매장의 값마다 따로 정한 상한을 만족하는 영이 아닌 원소를 찾는 것으로 (2)와 같은 종류이다. 출처는 이것을 일차식에 관한 민코프스키의 정리(Theorem 104)에서 얻고, 상한들의 곱을 2 와 판별식의 절댓값의 제곱근 가운데 큰 수로 잡는다. 이 항목은 (1)과 같은 볼록체를 늘여서 얻는다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/CanonicalEmbedding/ConvexBody.lean:474–491, exists_ne_zero_mem_ideal_lt, :576–612, exists_ne_zero_mem_ideal_of_norm_le; Mathlib/NumberTheory/NumberField/Discriminant/Basic.lean:200–247, exists_ne_zero_mem_ideal_of_norm_le_mul_sqrt_discr, :249–257, exists_ne_zero_mem_ringOfIntegers_of_norm_le_mul_sqrt_discr"
    checked: original
    note: "Discriminant/Basic.lean 의 두 정리가 (1)과, (1)에서 I 가 정수환인 경우이다. 앞의 것은 분수 아이디얼에 대해 진술한다. 출처도 콤팩트인 볼록집합에 대한 민코프스키 정리를 쓴다. exists_ne_zero_mem_ideal_lt 는 매장의 값마다 상한을 따로 두는 정리로 (2)와 같은 종류이고, 볼록체로 구간과 원판의 곱 convexBodyLT 를 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수는 [[number-field|수체]]의 것이고, 매장의 유형 $(r, s)$와 유형에 맞춘 매장의 열은 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]], $\operatorname{Nm}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], $\Delta_K$는 [[discriminant-of-a-number-field|수체의 판별식]], 아이디얼의 노름 $[\mathcal{O}_K : I]$는 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 것이다. $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], 양수의 열 $\lambda$에 대한 $P_\lambda$는 [[norm-body|절댓값의 합이 정하는 볼록체]], $\pi$는 [[definition-of-pi|원주율]], $n!$은 [[factorial|계승]]의 것이다.

**상수 $\mathsf{B}_K$.** $K$가 차수가 $n$이고 매장의 유형이 $(r, s)$인 수체일 때
$$
\mathsf{B}_K = \Bigl(\frac{4}{\pi}\Bigr)^{s} \frac{n!}{n^n} \sqrt{|\Delta_K|}
$$
로 둔다. 이것은 양수이다. 아래첨자가 정수인 [[class-group-bound|류군의 어림]]의 $B_d$와는 다른 수이다.

다음이 성립한다. 아래에서 $K$는 차수가 $n$이고 매장의 유형이 $(r, s)$인 수체이고, $I$는 $\{0\}$이 아닌 $\mathcal{O}_K$의 아이디얼이다.

1. (노름이 작은 원소) $\alpha \in I$이고 $\alpha \ne 0$이며
   $$
   |\operatorname{Nm}_K(\alpha)| \le \mathsf{B}_K\,[\mathcal{O}_K : I]
   $$
   인 $\alpha$가 있다.
2. (매장의 값을 따로 누르기) $\sigma_1, \dots, \sigma_{r+s}$가 유형에 맞춘 $K$의 매장의 열이라 하자.
   $$
   t^n = n!\,\Bigl(\frac{4}{\pi}\Bigr)^{s} \sqrt{|\Delta_K|}\,[\mathcal{O}_K : I]
   $$
   인 양수 $t$가 정확히 하나 있다. 이 $t$는 $K$와 $I$만으로 정해진다. $\lambda = (\lambda_1, \dots, \lambda_{r+s})$가 양수의 열이고
   $$
   P_\lambda = \lambda_1 \cdots \lambda_r \cdot \lambda_{r+1}^2 \cdots \lambda_{r+s}^2 = 1
   $$
   이면, $\alpha \in I$이고 $\alpha \ne 0$이며 다음을 모두 만족하는 $\alpha$가 있다.
   - (i) 모든 $i \in \{1, \dots, r\}$에서 $|\sigma_i(\alpha)| \le \lambda_i t$이다.
   - (ii) 모든 $j \in \{1, \dots, s\}$에서 $|\sigma_{r+j}(\alpha)| \le \frac{1}{2}\lambda_{r+j} t$이다.
   - (iii) $|\operatorname{Nm}_K(\alpha)| \le \mathsf{B}_K\,[\mathcal{O}_K : I]$이다.

   특히 모든 $k \in \{1, \dots, r + s\}$에서 $|\sigma_k(\alpha)| \le \lambda_k t$이다.
3. (상수의 아래 어림) $\mathsf{B}_K \ge 1$이다.
4. (차수가 $1$이거나 $2$일 때)
   - (i) $K = \iota(\mathbb{Q})$이면 $\mathsf{B}_K = 1$이다.
   - (ii) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, $\Delta_d$를 [[discriminant-of-quadratic-field|이차 수체의 판별식]]이라 할 때 $\mathsf{B}_K$는 $d > 0$이면 $\frac{1}{2}\sqrt{\Delta_d}$이고 $d < 0$이면 $\frac{2}{\pi}\sqrt{|\Delta_d|}$이다.
:::

:::english
Number fields and their degrees are as in the entry on number fields; the signature $(r, s)$ and sequences of embeddings adapted to it, $\operatorname{Nm}_K$, the ring of integers $\mathcal{O}_K$, $\Delta_K$ and the norm $[\mathcal{O}_K : I]$ of an ideal are as in the corresponding entries. The absolute value $|z|$, the number $P_\lambda$ for a sequence $\lambda$ of positive numbers, $\pi$ and $n!$ are as in the entries on the modulus of a complex number, the convex body of a sum of absolute values, pi and factorials.

**The constant $\mathsf{B}_K$.** For a number field $K$ of degree $n$ and signature $(r, s)$ we put
$$
\mathsf{B}_K = \Bigl(\frac{4}{\pi}\Bigr)^{s} \frac{n!}{n^n} \sqrt{|\Delta_K|}.
$$
This is a positive number. It is different from the number $B_d$, with an integer as subscript, of the entry on the class group bound.

The following hold. Here $K$ is a number field of degree $n$ and signature $(r, s)$, and $I$ is an ideal of $\mathcal{O}_K$ other than $\{0\}$.

1. (An element of small norm) There is $\alpha \in I$ with $\alpha \ne 0$ and
   $$
   |\operatorname{Nm}_K(\alpha)| \le \mathsf{B}_K\,[\mathcal{O}_K : I].
   $$
2. (Bounding the values of the embeddings separately) Let $\sigma_1, \dots, \sigma_{r+s}$ be a sequence of embeddings of $K$ adapted to the signature. There is exactly one positive number $t$ with
   $$
   t^n = n!\,\Bigl(\frac{4}{\pi}\Bigr)^{s} \sqrt{|\Delta_K|}\,[\mathcal{O}_K : I].
   $$
   This $t$ is determined by $K$ and $I$ alone. If $\lambda = (\lambda_1, \dots, \lambda_{r+s})$ is a sequence of positive numbers with
   $$
   P_\lambda = \lambda_1 \cdots \lambda_r \cdot \lambda_{r+1}^2 \cdots \lambda_{r+s}^2 = 1,
   $$
   then there is $\alpha \in I$ with $\alpha \ne 0$ satisfying all of the following.
   - (i) $|\sigma_i(\alpha)| \le \lambda_i t$ for every $i \in \{1, \dots, r\}$.
   - (ii) $|\sigma_{r+j}(\alpha)| \le \frac{1}{2}\lambda_{r+j} t$ for every $j \in \{1, \dots, s\}$.
   - (iii) $|\operatorname{Nm}_K(\alpha)| \le \mathsf{B}_K\,[\mathcal{O}_K : I]$.

   In particular, $|\sigma_k(\alpha)| \le \lambda_k t$ for every $k \in \{1, \dots, r + s\}$.
3. (A lower bound for the constant) $\mathsf{B}_K \ge 1$.
4. (Degree $1$ or $2$)
   - (i) If $K = \iota(\mathbb{Q})$, then $\mathsf{B}_K = 1$.
   - (ii) Let $d$ be a squarefree integer other than $1$, let $K$ be the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$, and let $\Delta_d$ be the discriminant of the quadratic field. Then $\mathsf{B}_K$ is $\frac{1}{2}\sqrt{\Delta_d}$ if $d > 0$ and $\frac{2}{\pi}\sqrt{|\Delta_d|}$ if $d < 0$.
:::

## 직관

아이디얼 $I$의 $0$이 아닌 원소는 노름의 절댓값이 $[\mathcal{O}_K : I]$ 이상입니다. 그 아래로는 내려갈 수 없습니다. 이 정리는 반대쪽을 말합니다. $I$에는 노름이 이 최솟값의 $\mathsf{B}_K$배를 넘지 않는 원소가 반드시 있습니다. 배수 $\mathsf{B}_K$는 $I$를 어떻게 잡아도 같습니다.

원소를 하나씩 찾는 대신 넓이를 잽니다. 표준 매장으로 옮기면 $I$는 격자이고, 노름은 좌표의 크기의 곱입니다. $r + s \ge 2$이면 곱이 작은 점들의 집합은 볼록이 아니어서 민코프스키 정리를 쓸 수 없습니다. 대신 좌표의 크기의 합을 누르는 볼록체를 놓습니다. 산술–기하 평균 부등식에 의해 그 안의 점은 곱도 작습니다. 볼록체를 조금씩 키우다가 부피가 여부피의 $2^n$배가 되는 순간에 멈추면 $0$이 아닌 격자의 점이 하나 들어와 있습니다.

(2)는 같은 볼록체를 좌표마다 다른 비율로 늘이거나 줄인 것입니다. 좌표 $n$개의 비율을 모두 곱한 값을 $1$로 맞추면 부피가 그대로이므로 여전히 격자의 점이 들어옵니다. 그래서 $r + s \ge 2$이면 한 매장의 값을 아주 작게 하라고 요구할 수 있습니다. 그 대가로 다른 매장의 값에는 큰 상한을 허락해야 합니다. 노름의 상한은 비율과 상관없이 같습니다.

## 증명

:::idea
(2)를 먼저 보인다. $\mathsf{v}_K(I)$의 여부피와 늘인 볼록체의 부피를 견주면 $t$의 식은 부피가 여부피의 꼭 $2^n$배라는 말이다. 볼록체가 콤팩트이므로 등호여도 $0$이 아닌 격자의 점이 있다. (1)은 비율이 모두 $1$인 경우이다. (3)은 (1)을 정수환에 쓴 것이다.
:::

:::hint
$2^r\bigl(\frac{\pi}{2}\bigr)^{s}\bigl(\frac{4}{\pi}\bigr)^{s}$과 $2^n \cdot 2^{-s}$을 각각 계산해 본다.
:::

:::hint
찾은 격자의 점은 $\mathsf{v}_K(\alpha)$ 꼴이다. 늘인 볼록체의 점의 좌표에 관해 알려진 부등식을 매장의 값의 부등식으로 읽는다.
:::

:::proof
$N = [\mathcal{O}_K : I]$로 쓴다. $\Delta_K \ne 0$이므로(수체의 판별식의 (2)) $\sqrt{|\Delta_K|} > 0$이고 $\mathsf{B}_K > 0$이다.

**(2)** 유형에 맞춘 열 $\sigma_1, \dots, \sigma_{r+s}$가 정하는 [[canonical-embedding|수체의 표준 매장]] $\mathsf{v}_K$를 쓴다. 그 항목의 (4)의 (i)에 의해 $\mathfrak{L} = \mathsf{v}_K(I)$는 $\mathbb{R}^n$의 격자이고 여부피는 $2^{-s}\sqrt{|\Delta_K|}\,N$이다. $n = r + 2s$이므로
$$
2^n \operatorname{covol}(\mathfrak{L}) = 2^{r+s} \sqrt{|\Delta_K|}\,N
$$
이다. 이 양수를 $v$라 하자. [[volume-of-norm-body|절댓값의 합이 정하는 볼록체의 부피]]의 (3)에 의해 $\operatorname{vol}(\mathsf{X}_{r,s}(t)) = v$인 양수 $t$가 정확히 하나 있고, 이 $t$는
$$
\begin{aligned}
t^n &= \frac{n!\,v}{2^r}\Bigl(\frac{2}{\pi}\Bigr)^{s} \\
&= n!\,2^s \Bigl(\frac{2}{\pi}\Bigr)^{s} \sqrt{|\Delta_K|}\,N \\
&= n!\,\Bigl(\frac{4}{\pi}\Bigr)^{s} \sqrt{|\Delta_K|}\,N
\end{aligned}
$$
을 만족한다. $n$제곱이 같은 두 양수는 같으므로([[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (iii)) 이 식을 만족하는 양수 $t$는 하나뿐이다. 식의 오른쪽에는 매장의 열이 나오지 않으므로 $t$는 $K$와 $I$만으로 정해진다.

$P_\lambda = 1$이라 하고 $X = \mathsf{X}^{\lambda}_{r,s}(t)$로 두자. 절댓값의 합이 정하는 볼록체의 (5)의 (i), (ii)에 의해 $X$는 콤팩트이고 볼록이며 원점에 대해 대칭이고 조르당 가측이다. 그 부피의 항목의 (2)에 의해
$$
\begin{aligned}
\operatorname{vol}(X) &= \operatorname{vol}(\mathsf{X}_{r,s}(t)) \\
&= v = 2^n \operatorname{covol}(\mathfrak{L})
\end{aligned}
$$
이다. [[minkowski-convex-body-theorem|민코프스키 볼록체 정리]]의 (2)에 의해 $X$에 $0$이 아닌 $\mathfrak{L}$의 점 $x$가 있다. $x = \mathsf{v}_K(\alpha)$인 $\alpha \in I$를 잡으면 $x \ne 0$이므로 $\alpha \ne 0$이다.

수체의 표준 매장의 (2)에 의해 $|x_i| = |\sigma_i(\alpha)|$, $\lVert z_j(x) \rVert = |\sigma_{r+j}(\alpha)|$이고, $|\operatorname{Nm}_K(\alpha)|$는 $|x_1| \cdots |x_r| \cdot \lVert z_1(x) \rVert^2 \cdots \lVert z_s(x) \rVert^2$이다. 절댓값의 합이 정하는 볼록체의 (5)의 (iii)에 의해 (i)과 (ii)가 성립하고
$$
\begin{aligned}
|\operatorname{Nm}_K(\alpha)| &\le P_\lambda \Bigl(\frac{t}{n}\Bigr)^{n} = \frac{t^n}{n^n} \\
&= \Bigl(\frac{4}{\pi}\Bigr)^{s} \frac{n!}{n^n} \sqrt{|\Delta_K|}\,N \\
&= \mathsf{B}_K N
\end{aligned}
$$
이다. 이것이 (iii)이다. $\frac{1}{2}\lambda_{r+j}t \le \lambda_{r+j}t$이므로 마지막 문장도 성립한다.

**(1)** 유형에 맞춘 매장의 열은 있다(매장의 유형과 판별식의 부호의 (1)의 (ii)). $\lambda$의 항을 모두 $1$로 두면 $P_\lambda = 1$이므로 (2)의 $\alpha$가 조건을 만족한다.

**(3)** (1)을 $I = \mathcal{O}_K$에 쓰면 $\alpha \in \mathcal{O}_K$이고 $\alpha \ne 0$이며 $|\operatorname{Nm}_K(\alpha)| \le \mathsf{B}_K$인 $\alpha$가 있다. $\operatorname{Nm}_K(\alpha)$는 정수이고(수체의 정수환의 (8)의 (i)) $0$이 아니므로(수체의 노름과 대각합의 (3)) $1 \le |\operatorname{Nm}_K(\alpha)| \le \mathsf{B}_K$이다.

**(4)** (i) 유형은 $(1, 0)$이고 $\Delta_K = 1$이므로 $\mathsf{B}_K = \frac{1!}{1^1} = 1$이다.

(ii) $\frac{2!}{2^2} = \frac{1}{2}$이고 $\Delta_K = \Delta_d$이다(수체의 판별식의 (6)). 매장의 유형과 판별식의 부호의 (5)에 의해 $d > 0$이면 $s = 0$이고 $\Delta_d > 0$이며, $d < 0$이면 $s = 1$이다. 뒤의 경우 $\frac{4}{\pi} \cdot \frac{1}{2} = \frac{2}{\pi}$이다.
:::

## 예시와 반례

:::example[주 아이디얼이 아닌 아이디얼에서 찾기]
$K = \iota(\mathbb{Q})(\sqrt{-5})$이고 $I$가 $2$와 $1 + \sqrt{-5}$로 생성된 아이디얼이라 하겠습니다. $I$의 원소는 $a$와 $b$의 홀짝이 같은 정수 $a$, $b$에 대한 $a + b\sqrt{-5}$이고, $[\mathcal{O}_K : I] = 2$입니다. $\Delta_K = -20$이므로 $\mathsf{B}_K = \frac{2}{\pi}\sqrt{20}$은 약 $2.85$이고, (1)은 노름이 약 $5.69$ 이하인 $0$이 아닌 원소가 $I$에 있다고 말합니다. 노름은 $a^2 + 5b^2$이므로 그런 원소는 $2$와 $-2$뿐입니다. $\pm 1$은 노름이 더 작지만 $I$에 들지 않습니다.
:::

:::example[한 매장의 값만 작게 하기]
$K = \iota(\mathbb{Q})(\sqrt{2})$이고 $I = \mathcal{O}_K$라 하겠습니다. $s = 0$이고 $\Delta_K = 8$이므로 $t^2 = 2\sqrt{8} = 4\sqrt{2}$이고 $t$는 약 $2.38$입니다. $\lambda = \bigl(\frac{1}{10}, 10\bigr)$은 곱이 $1$입니다. (2)는 $|\alpha|$가 약 $0.238$ 이하이고 다른 매장의 값의 크기가 약 $23.8$ 이하인 $0$이 아닌 $\alpha \in \mathcal{O}_K$가 있다고 말합니다. $\alpha = 3 - 2\sqrt{2}$가 그런 원소입니다. 두 값은 약 $0.172$와 $5.83$입니다. 노름의 상한은 $\mathsf{B}_K = \sqrt{2}$이므로 이렇게 찾은 원소의 노름은 $1$이거나 $-1$입니다.
:::

:::example[이차 수체의 비둘기집 어림과 견주기]
이차 수체의 [[class-group-bound|류군의 어림]]은 비둘기집 원리로 상수 $B_d$를 얻었습니다. $d > 0$이면 $B_d = \sqrt{d}$입니다. $d \equiv 2, 3 \pmod 4$일 때는 $\Delta_d = 4d$이므로 $\mathsf{B}_K = \sqrt{d}$로 같고, $d \equiv 1 \pmod 4$일 때는 $\mathsf{B}_K = \frac{1}{2}\sqrt{d}$로 절반입니다. $d < 0$일 때는 $\mathsf{B}_K$가 더 작습니다. 예컨대 $d = -5$이면 $B_d = 2\sqrt{5}$는 약 $4.47$이고 $\mathsf{B}_K$는 약 $2.85$입니다.
:::

:::counterexample[비율의 곱이 1 보다 작을 때]
(2)에서 $P_\lambda = 1$이라는 가정을 뺄 수 없습니다. $K = \iota(\mathbb{Q})$이고 $I = \mathcal{O}_K$이면 $t = 1$입니다. $\lambda_1 = \frac{1}{2}$로 두면 (i)은 크기가 $\frac{1}{2}$ 이하인 $0$이 아닌 정수를 찾으라는 말이 되고, 그런 정수는 없습니다.
:::

## 확인 질문

:::check[(1)의 상한을 𝖡_K 보다 작은 상수로 바꾸어도 모든 수체에서 성립할까요?]
차수가 $1$일 때는 줄일 수 없습니다. $\mathsf{B}_K = 1$이고, $I$의 $0$이 아닌 원소는 모두 노름의 절댓값이 $[\mathcal{O}_K : I]$ 이상이기 때문입니다. 수체에 따라서는 더 작은 상수로도 됩니다. $K = \iota(\mathbb{Q})(i)$에서는 $1 < \mathsf{B}_K = \frac{4}{\pi} < 2$입니다. (1)의 $\alpha$의 노름의 절댓값은 $[\mathcal{O}_K : I]$의 배수이고([[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (4)의 (ii)) 그 $2$배보다 작으므로 꼭 $[\mathcal{O}_K : I]$입니다. 곧 상수 $1$로도 됩니다.
:::

:::check[r = 0 이고 s = 1 이면 (2)는 (1)보다 많은 것을 말할까요?]
아닙니다. $P_\lambda = \lambda_1^2 = 1$이고 $\lambda_1$은 양수이므로 $\lambda_1 = 1$뿐입니다. 차수가 $1$일 때도 마찬가지입니다. $r + s \ge 2$이면 하나를 작게, 다른 하나를 크게 잡을 수 있어 비율을 고를 여지가 생깁니다.
:::

:::check[증명에서 볼록체가 콤팩트라는 것은 어디에 쓰였을까요?]
부피가 여부피의 $2^n$배보다 크지 않고 꼭 같을 때도 $0$이 아닌 격자의 점이 있다는 데에 쓰였습니다. 콤팩트가 아니면 이 경우에 점이 없을 수 있습니다. 민코프스키 볼록체 정리의 (3)이 그런 예입니다.
:::
