---
title: 판별식과 지표
title_en: Discriminant and Index
aliases: [index of a subgroup of the ring of integers, discriminant index formula, 지표, 정수 기저의 판정, criterion for an integral basis]
kind: theorem
field: number-theory
msc: ["11R29", "11R04"]
level: undergrad
summary: "정수환의 원소로 된 기저가 만드는 덧셈 부분군은 정수환에서 지표가 유한하고, 그 기저의 판별식은 지표의 제곱에 수체의 판별식을 곱한 것이다. 그래서 판별식의 절댓값이 제곱 인수가 없는 수이면 정수 기저이고, 아니면 제곱이 판별식을 나누는 소수마다 유한 번의 검사로 정수 기저인지 알 수 있다."
requires: [number-field, ring-of-integers-of-a-number-field, discriminant-of-a-basis, integral-basis, discriminant-of-a-number-field, lagrange-theorem, squarefree-number, splitting-fields-in-complex-numbers, generated-submodule, quotient-group, presentations-of-abelian-groups, order-divides-group-order, cauchy-theorem-for-abelian-groups, division-theorem, order-of-an-element]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "2.3.2절 Number fields, rings of integers, and orders, Example 2.3.18 pp.31–32; 6.2절 Discriminants, Proposition 6.2.6 과 증명 p.73, Example 6.2.7 과 그 뒤의 문단(Proposition 6.2.6 gives an algorithm …) p.73, Example 6.2.8 p.74"
    checked: original
    note: "Proposition 6.2.6 은 정수환 안의 order 의 판별식이 지표의 제곱에 수체의 판별식을 곱한 것이라는 진술로, (2)의 (i)을 부분환인 것에 대해 적은 것이다. 증명은 바꿈 행렬의 행렬식의 절댓값이 지표라는 것을 쓴다. 이 항목은 그것을 (1)에서 증명하고, 부분환이 아닌 덧셈 부분군에도 쓴다. Example 6.2.7 뒤의 문단은 지표가 판별식을 나누는 가장 큰 제곱의 제곱근을 나눈다는 것으로 정수환을 찾는 방법을 적는다. (3), (4)의 쓰임과 같다. Example 6.2.8 은 1, √5 의 지표 2 로, '지표 2 를 찾아내기'와 같은 예이다. Example 6.2.7 은 판별식이 −503 인 삼차 수체에서 ℤ[α] 꼴의 부분환의 지표가 모두 짝수라는 것을 든다. '판별식 −23 과 503'의 뒤의 수와 같다. Example 2.3.18 은 원소 하나가 만드는 부분환의 지표가 2197 인 삼차 수체이다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, Optional: Proof that 𝒪_K is a free ℤ-module 절의 First proof 소절, alg-NT/classgrp.tex:862–950, 그 가운데 exercise :890–895 와 :905–912, 끝의 증명 :920–944"
    checked: original
    note: "exercise 들은 부분군 A 가 정수환에서 지표가 유한하다는 것과 지표를 곱하면 A 에 든다는 것, 판별식의 비의 절댓값이 지표의 제곱이라는 것, 판별식을 곱해도 A 에 든다는 것을 묻는다. (2)의 (i)–(iii)이다. 920–944행은 대각합의 행렬과 크라메르 공식으로 판별식을 곱하면 A 에 든다는 것을 보인다. (2)의 (iii)의 뒷부분을 다른 길로 얻는 것이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/RingTheory/Discriminant.lean:247–251, discr_mul_isIntegral_mem_adjoin 과 그 설명 주석과 증명 (247–288줄)"
    checked: original
    note: "출처는 원시원 하나의 거듭제곱으로 된 기저의 판별식을 정수적인 원소에 곱하면 그 원소가 생성한 부분환에 든다는 것을 크라메르 공식으로 증명한다. (2)의 (iii)의 경우이다. 이 항목은 지표를 써서 얻는다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "7장 Integral Bases, N.B. p.39, Lemma 34 의 증명 pp.40–42"
    checked: original
    note: "출처는 정수 기저가 정확히 판별식의 절댓값이 가장 작은 기저라고 적는다. 지표가 1 인 것과 같은 조건이며, (2)의 (ii)에 해당한다. Lemma 34 의 증명은 정수환의 원소를 기저의 정수 계수 일차결합을 p 로 나눈 꼴로 쓰고 계수가 모두 p 의 배수임을 보인다. (4)와 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 기저는 [[number-field|수체]]의 것이고, 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 열의 판별식 $\operatorname{disc}_K$는 [[discriminant-of-a-basis|수체의 원소의 열의 판별식]]의 것이다. 덧셈 부분군, $\operatorname{span}_{\mathbb{Z}}$, $\mathbb{Z}$-기저, 정수 기저는 [[integral-basis|정수 기저의 존재]], $\Delta_K$는 [[discriminant-of-a-number-field|수체의 판별식]]의 것이다. 부분군 $H$의 지표 $[G : H]$는 [[lagrange-theorem|라그랑주 정리]]의 것이고, 제곱 인수가 없는 수는 [[squarefree-number|제곱 인수가 없는 수]]의 것이다. $\iota$, $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다.

$K$는 차수가 $n$인 수체이다.

1. (바꿈 행렬과 지표) $b_1, \dots, b_n$이 $K$의 기저이고 $G = \operatorname{span}_{\mathbb{Z}}(b_1, \dots, b_n)$이라 하자. $B \in M_{n \times n}(\mathbb{Z})$의 $(j, k)$ 성분을 $\beta_{j,k}$라 하고, $h_k = \sum_{j=1}^{n} \iota(\beta_{j,k})\,b_j$, $H = \operatorname{span}_{\mathbb{Z}}(h_1, \dots, h_n)$으로 두자. $H$는 $G$의 부분군이다.
   - (i) $H$의 $G$에서의 지표가 유한한 것은 정확히 $\det B \ne 0$일 때이고, 정확히 $h_1, \dots, h_n$이 $K$의 기저일 때이다.
   - (ii) $\det B \ne 0$이면 $[G : H] = |\det B|$이고
     $$
     \begin{aligned}
     &\operatorname{disc}_K(h_1, \dots, h_n) \\
     &\quad = [G : H]^2 \\
     &\qquad \cdot \operatorname{disc}_K(b_1, \dots, b_n)
     \end{aligned}
     $$
     이다.
2. (정수환에서의 지표) $a_1, \dots, a_n$이 $K$의 기저이고 모두 $\mathcal{O}_K$에 속한다고 하자. $A = \operatorname{span}_{\mathbb{Z}}(a_1, \dots, a_n)$으로 두면 $A$의 $\mathcal{O}_K$에서의 지표는 유한하다. $m = [\mathcal{O}_K : A]$라 하자.
   - (i) $\operatorname{disc}_K(a_1, \dots, a_n) = m^2 \Delta_K$이다.
   - (ii) $a_1, \dots, a_n$이 정수 기저인 것은 정확히 $m = 1$일 때이다.
   - (iii) $x \in \mathcal{O}_K$이면 $\iota(m)\,x \in A$이다. 따라서 $D = \operatorname{disc}_K(a_1, \dots, a_n)$에 대하여 $\iota(D)\,x \in A$이다.
3. (판별식의 제곱 인수) (2)의 상황에서 $D = \operatorname{disc}_K(a_1, \dots, a_n)$이라 하자. 소수 $p$에 대하여 $p \mid m$이면 $p^2 \mid D$이다. 따라서 $|D|$가 제곱 인수가 없는 수이면 $a_1, \dots, a_n$은 정수 기저이고 $\Delta_K = D$이다.
4. (지표를 나누는 소수의 판정) (2)의 상황에서 $p$가 소수라 하자. $p \mid m$인 것은 정확히, $0 \le c_i < p$이고 모두 $0$은 아닌 정수 $c_1, \dots, c_n$이 있어
   $$
   \iota\Bigl(\frac{1}{p}\Bigr) \sum_{i=1}^{n} \iota(c_i)\,a_i \in \mathcal{O}_K
   $$
   일 때이다.
:::

:::english
Number fields, the ring of integers $\mathcal{O}_K$, the discriminants $\operatorname{disc}_K$ and $\Delta_K$, additive subgroups, $\operatorname{span}_{\mathbb{Z}}$, $\mathbb{Z}$-bases and integral bases are as in the corresponding entries. $[G : H]$ is the index of a subgroup $H$ of $G$.

$K$ is a number field of degree $n$.

1. (Change of basis and index) Let $b_1, \dots, b_n$ be a basis of $K$ and $G = \operatorname{span}_{\mathbb{Z}}(b_1, \dots, b_n)$. Let $B \in M_{n \times n}(\mathbb{Z})$ have $(j, k)$ entry $\beta_{j,k}$, and put $h_k = \sum_{j=1}^{n} \iota(\beta_{j,k})\,b_j$ and $H = \operatorname{span}_{\mathbb{Z}}(h_1, \dots, h_n)$, a subgroup of $G$.
   - (i) The index of $H$ in $G$ is finite exactly when $\det B \ne 0$, and exactly when $h_1, \dots, h_n$ is a basis of $K$.
   - (ii) If $\det B \ne 0$, then $[G : H] = |\det B|$ and
     $$
     \begin{aligned}
     &\operatorname{disc}_K(h_1, \dots, h_n) \\
     &\quad = [G : H]^2 \\
     &\qquad \cdot \operatorname{disc}_K(b_1, \dots, b_n) .
     \end{aligned}
     $$
2. (Index in the ring of integers) Let $a_1, \dots, a_n$ be a basis of $K$ with all terms in $\mathcal{O}_K$, and put $A = \operatorname{span}_{\mathbb{Z}}(a_1, \dots, a_n)$. Then $A$ has finite index in $\mathcal{O}_K$. Let $m = [\mathcal{O}_K : A]$.
   - (i) $\operatorname{disc}_K(a_1, \dots, a_n) = m^2 \Delta_K$.
   - (ii) $a_1, \dots, a_n$ is an integral basis exactly when $m = 1$.
   - (iii) If $x \in \mathcal{O}_K$, then $\iota(m)\,x \in A$. Hence $\iota(D)\,x \in A$ for $D = \operatorname{disc}_K(a_1, \dots, a_n)$.
3. (Square factors of the discriminant) In the situation of (2), let $D = \operatorname{disc}_K(a_1, \dots, a_n)$. If $p$ is a prime with $p \mid m$, then $p^2 \mid D$. Hence if $|D|$ is squarefree, then $a_1, \dots, a_n$ is an integral basis and $\Delta_K = D$.
4. (Primes dividing the index) In the situation of (2), let $p$ be a prime. Then $p \mid m$ exactly when there are integers $c_1, \dots, c_n$, not all zero, with $0 \le c_i < p$ and
   $$
   \iota\Bigl(\frac{1}{p}\Bigr) \sum_{i=1}^{n} \iota(c_i)\,a_i \in \mathcal{O}_K .
   $$
:::

## 직관

정수환의 원소로 된 기저를 하나 찾았는데 그것이 정수 기저인지 어떻게 알 수 있을까요? 기저의 정수 계수 일차결합 전체 $A$는 정수환의 부분군이고, 정수 기저라는 것은 $A$가 정수환 전체라는 뜻입니다. $A$가 정수환보다 작다면 정수환은 $A$를 옮긴 조각 여러 개로 덮입니다. 그 조각의 개수가 지표 $m$입니다. 조각이 $m$개이면 기저는 $m$배만큼 성기고, 성긴 정도의 제곱을 재는 판별식은 $m^2$배가 됩니다.

그래서 판별식만 보고도 많은 것을 알 수 있습니다. 판별식을 나누는 제곱이 $1$뿐이면 $m = 1$일 수밖에 없습니다. 그렇지 않더라도 의심할 소수는 제곱이 판별식을 나누는 것뿐입니다. (4)는 그런 소수 하나를 검사하는 방법입니다. $p$가 지표를 나눈다면, $A$의 원소를 $p$로 나눈 꼴이면서 $A$에는 들지 않는 정수환의 원소가 있고, 계수를 $0$부터 $p - 1$까지로 줄일 수 있습니다. 살펴볼 원소는 $p^n - 1$개뿐입니다.

이 정리는 아이디얼에도 쓸 수 있습니다. $0$이 아닌 아이디얼의 $\mathbb{Z}$-기저는 $K$의 기저이고 정수환의 원소로 되어 있으므로 (2)의 $a_1, \dots, a_n$이 될 수 있습니다.

## 증명

:::idea
(1)은 몫군 $G/H$를 정수 행렬 $B$가 제시하는 아벨군으로 보는 것이다. 그런 군의 원소의 개수가 $|\det B|$라는 것은 이미 있다. (4)는 $p$가 유한 아벨군 $\mathcal{O}_K/A$의 위수를 나누면 위수가 $p$인 원소가 있다는 코시 정리이다.
:::

:::hint
(4)에서 위수가 $p$인 잉여류의 대표 $y$에 대하여 $\iota(p)\,y = \sum_i \iota(e_i)\,a_i$이다. $e_i$를 $p$로 나눈 몫만큼 $a_i$를 빼어 $y$를 바꾼다.
:::

:::proof
**(1)** $h_k \in G$이므로 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (3)의 (i)에 의해 $H \subseteq G$이다. 몫군 $G/H$([[quotient-group|몫군]]의 (6))는 아벨군이고 잉여류 $y_j = b_j + H$($1 \le j \le n$)들로 생성된다. $c \in \mathbb{Z}^n$에 대하여 $\sum_j c_j \cdot y_j = 0$인 것은 정확히 $\sum_j \iota(c_j)\,b_j \in H$일 때이고, 곧 $\sum_j \iota(c_j)\,b_j = \sum_k \iota(r_k)\,h_k$인 정수 $r_k$가 있을 때이다. $b_1, \dots, b_n$이 일차독립이므로 이것은 $c$가 $B$의 열들의 정수 계수 일차결합이라는 것과 같다. 그러므로 [[presentations-of-abelian-groups|정수 행렬이 제시하는 아벨군]]의 (4)에 의해 $G/H \cong \operatorname{Coker} B$이고, (3)에 의해 $G/H$가 유한집합인 것은 정확히 $\det B \ne 0$일 때이며 그때 $|G/H| = |\det B|$이다. 지표의 정의에 의해 지표에 관한 주장이 나온다. 판별식의 (2)의 (i)에 의해 $\operatorname{disc}_K(h_1, \dots, h_n) = (\det B)^2 \operatorname{disc}_K(b_1, \dots, b_n)$이고, 이것이 (ii)의 등식이다. $\operatorname{disc}_K(b_1, \dots, b_n) \ne 0$이므로 판별식의 (3)에 의해 $h_1, \dots, h_n$이 기저인 것은 정확히 $\det B \ne 0$일 때이다.

**(2)** 정수 기저 $w_1, \dots, w_n$을 잡으면 $\mathcal{O}_K = \operatorname{span}_{\mathbb{Z}}(w_1, \dots, w_n)$이고 $w_1, \dots, w_n$은 $K$의 기저이다. $a_k$를 정수 기저로 쓴 계수로 $B$를 만들어 (1)을 쓰면, $a_1, \dots, a_n$이 기저이므로 지표가 유한하고 (i)이 성립한다.

(ii) $m = 1$이면 잉여류가 하나이므로 $A = \mathcal{O}_K$이고, 일차독립인 $a_1, \dots, a_n$은 $\mathcal{O}_K$의 $\mathbb{Z}$-기저이다. 거꾸로 정수 기저이면 $A = \mathcal{O}_K$이고 $m = 1$이다.

(iii) 군 $\mathcal{O}_K/A$는 위수가 $m$인 유한군이므로 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $m \cdot (x + A) = A$, 곧 $\iota(m)\,x \in A$이다. $D = m \cdot (m\Delta_K)$이므로 $\iota(D)\,x = \iota(m\Delta_K)\,\iota(m)\,x \in A$이다.

**(3)** $p \mid m$이면 $p^2 \mid m^2$이고 $m^2 \mid D$이다. $|D|$가 제곱 인수가 없는 수이면 $m$을 나누는 소수가 없으므로 제곱 인수가 없는 수의 (1)의 (iii)에 의해 $m = 1$이다. (2)를 쓴다.

**(4)** $p \mid m$이라 하자. $\mathcal{O}_K/A$는 원소가 $m$개인 유한 아벨군이므로 [[cauchy-theorem-for-abelian-groups|아벨군의 코시 정리]]의 (1)에 의해 위수가 $p$인 원소 $y + A$가 있다. 곧 $y \notin A$이고 $\iota(p)\,y \in A$이다. $\iota(p)\,y = \sum_i \iota(e_i)\,a_i$($e_i \in \mathbb{Z}$)로 쓰고 [[division-theorem|나눗셈 정리]]로 $e_i = pq_i + c_i$, $0 \le c_i < p$라 하자. $y' = y - \sum_i \iota(q_i)\,a_i \in \mathcal{O}_K$에 대하여 $\iota(p)\,y' = \sum_i \iota(c_i)\,a_i$이다. $c_i$가 모두 $0$이면 $y' = 0$이고 $y \in A$가 되어 모순이다. 그러므로 $c_1, \dots, c_n$이 구하는 정수이다.

거꾸로 그런 정수가 있다고 하고 그 원소를 $y' \in \mathcal{O}_K$라 하자. $c_i \ne 0$인 $i$에서 $y'$의 $a_i$의 계수 $\frac{c_i}{p}$는 $0$과 $1$ 사이에 있어 정수가 아니고, 기저에 관한 계수는 하나뿐이므로 $y' \notin A$이다. $\iota(p)\,y' \in A$이므로 [[order-of-an-element|원소의 위수]]의 (2)와 (1)에 의해 $y' + A$의 위수는 $p$의 약수이고 $1$이 아니다. 따라서 위수는 $p$이고, 원소의 위수와 군의 위수의 (1)에 의해 $p \mid m$이다.
:::

## 예시와 반례

:::example[지표 2 를 찾아내기]
$K = \iota(\mathbb{Q})(\sqrt{5})$의 기저 $1, \sqrt{5}$의 판별식은 $20 = 2^2 \cdot 5$이므로, 지표 $m$은 $1$이거나 $2$입니다. (4)를 $p = 2$에 씁시다. 살펴볼 것은 $(c_1, c_2) = (1, 0), (0, 1), (1, 1)$의 세 가지이고, $\iota\bigl(\tfrac{1}{2}\bigr)$과 $\frac{\sqrt{5}}{2}$는 정수환의 원소가 아니지만 $\frac{1 + \sqrt{5}}{2}$는 $X^2 - X - 1$의 근이므로 정수환의 원소입니다. 따라서 $m = 2$이고 $\Delta_K = 5$입니다.
:::

:::example[판별식 −23 과 503]
$c^3 = c + 1$일 때 $1, c, c^2$의 판별식 $-23$은 절댓값이 소수이므로 (3)에 의해 바로 정수 기저입니다. (4)로 소수마다 검사하는 일도, 정수환의 다른 원소를 찾는 일도 필요하지 않습니다. 같은 까닭으로 어떤 수체에서 정수환의 원소로 된 기저의 판별식이 $-503$이면 그 기저는 정수 기저입니다.
:::

:::counterexample[판별식이 제곱으로 나누어떨어져도 정수 기저일 수 있다]
(3)의 역은 성립하지 않습니다. $\iota(\mathbb{Q})(\sqrt{2})$의 기저 $1, \sqrt{2}$의 판별식은 $8 = 2^2 \cdot 2$로 제곱 인수가 있지만 이것은 정수 기저입니다. (3)이 말하는 것은 $m$이 $1$이거나 $2$라는 것까지입니다. $m = 2$라면 $\Delta_K = 2$가 되어야 하지만, $\frac{1}{2}$, $\frac{\sqrt{2}}{2}$, $\frac{1 + \sqrt{2}}{2}$가 모두 정수환의 원소가 아니므로 (4)에 의해 그렇지 않습니다.
:::

:::counterexample[지표로 나눈 원소가 늘 정수환에 드는 것은 아니다]
(4)는 어떤 계수에 대해서만 말합니다. $K = \iota(\mathbb{Q})(\sqrt{5})$, $A = \operatorname{span}_{\mathbb{Z}}(1, \sqrt{5})$에서 $m = 2$이지만 $\iota\bigl(\tfrac{1}{2}\bigr)\sqrt{5}$는 정수환의 원소가 아닙니다. 지표가 $2$라는 것은 $\mathcal{O}_K$의 원소의 두 배가 $A$에 든다는 것이고, $A$의 원소의 반이 모두 $\mathcal{O}_K$에 든다는 것이 아닙니다.
:::

## 확인 질문

:::check[판별식이 −12 인 기저 1, √−3 에서 지표는 얼마일까요?]
$-12 = m^2 \Delta_K$이고 $\iota(\mathbb{Q})(\sqrt{-3})$의 판별식은 $-3$이므로 $m = 2$입니다. $\frac{1 + \sqrt{-3}}{2}$가 $A$에 들지 않는 정수환의 원소입니다. $m = 1$이라면 $\Delta_K$가 $-12$여야 합니다.
:::

:::check[n = 1 이면 이 정리는 무엇을 말할까요?]
$K = \iota(\mathbb{Q})$에서 $a_1 = \iota(q)$($q$는 $0$이 아닌 정수)이면 $A = \iota(q\mathbb{Z})$이고 지표는 $|q|$입니다. $\operatorname{disc}_K(\iota(q)) = q^2$, $\Delta_K = 1$이므로 (2)의 (i)은 $q^2 = |q|^2 \cdot 1$입니다.
:::

:::check[정수환의 원소로 된 기저의 각 항에 자연수 t 를 곱하면 지표는 몇 배가 될까요?]
바꿈 행렬이 $tI_n$이므로 (1)의 $|\det B|$는 $t^n$입니다. 지표는 $t^n$배, 판별식은 $t^{2n}$배가 됩니다.
:::
