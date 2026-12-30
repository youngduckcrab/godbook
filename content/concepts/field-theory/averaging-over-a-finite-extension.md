---
title: 유한 확대에서의 평균
title_en: Averaging over a Finite Extension
aliases: [로그 미분의 합을 유한 확대에서 내리기, 켤레의 평균, 노름과 대각합으로 내리기, averaging over conjugates]
kind: theorem
field: field-theory
msc: ["12H05", "12F10"]
level: undergrad
summary: 밑체의 원소가 유한 확대 안에서 밑체의 원소를 계수로 하는 로그 미분의 일차결합과 한 원소의 미분의 합으로 쓰이면, 밑체 안에서도 그렇게 쓰인다. 켤레들의 곱과 켤레들의 합의 평균을 쓰며, 유한 확대에서 상수가 늘어나도 된다.
requires: [derivation-of-a-ring, differential-constants, derivation-on-a-finite-extension, extension-field, ring-homomorphism, product-over-a-finite-set-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, characteristic-of-a-ring, automorphism-group-of-extension, rational-integration-examples]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.3.3.2절, Abel's Theorem, p. 10"
    checked: original
    note: "출처는 함수로 된 미분체의 대수적 확대에서 켤레들의 평균을 취한다. 이 항목은 표수가 0 인 미분체와 그 유한 확대에서 진술하고, 유한 확대를 담는 분해체의 자기동형군으로 평균을 낸다."
  - ref: mathlib4-differential-fields
    loc: "Mathlib/FieldTheory/Differential/Liouville.lean:116–190 (isLiouville_of_finiteDimensional_galois), 192–207 (isLiouville_of_finiteDimensional)"
    checked: original
    note: "갈루아 확대에서 자기동형군에 걸쳐 평균을 내고 일반의 유한 확대를 그 안에 넣는 순서가 같다."
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "3절, Lemma 3.1의 증명, p. 6"
    checked: original
    note: "출처는 이차 확대에서 로그 미분의 일차결합에 대각합을 취해 로그 안의 원소를 노름으로, v 를 대각합으로 바꾼다. 이 항목의 (1)은 같은 계산을 임의의 유한 확대에서 하고, 예시의 제곱근이 든 식을 평균 내기는 이차 확대의 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 증명 순서의 순환 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체, 미분 확대체, 로그 미분은 [[derivation-of-a-ring|환의 미분]]의 것이고 $\operatorname{Const}$는 [[differential-constants|미분 상수]]의 것이다. 유한 확대는 [[extension-field|확대체]]의 것이다.

$K$가 [[characteristic-of-a-ring|표수]]가 $0$인 미분체이고, $K$의 미분 확대체 $L$이 $K$의 유한 확대라 하자. 다음이 성립한다.

1. (평균) 자연수 $N$이 있어 다음이 성립한다. $f \in K$이고 $r \ge 0$, $c_1, \dots, c_r \in K$이며 $u_1, \dots, u_r, v \in L$이고 모든 $u_i \ne 0$이며
   $$
   f = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'
   $$
   이면, $0$이 아닌 $\tilde{u}_1, \dots, \tilde{u}_r \in K$와 $\tilde{v} \in K$가 있어
   $$
   f = \sum_{i=1}^{r} \frac{c_i}{N}\cdot\frac{\tilde{u}_i'}{\tilde{u}_i} + \tilde{v}'
   $$
   이다. $\dfrac{c_i}{N}$은 $(N \cdot 1)^{-1}c_i$이고, $c_i \in \operatorname{Const}(K)$이면 이것도 $\operatorname{Const}(K)$에 속한다.
2. (원시함수) $f \in K$이고 $f = v'$인 $v \in L$이 있으면 $f = \tilde{v}'$인 $\tilde{v} \in K$가 있다.

$\operatorname{Const}(L)$이 $\operatorname{Const}(K)$보다 커도 된다. 계수 $c_i$는 $L$이 아니라 $K$의 원소이다.
:::

:::english
Let $K$ be a differential field of characteristic $0$ and $L$ a differential extension field of $K$ which is a finite extension of $K$. The following hold.

1. (Average) There is a positive integer $N$ with the following property. If $f \in K$, $r \ge 0$, $c_1, \dots, c_r \in K$, $u_1, \dots, u_r, v \in L$ with all $u_i \ne 0$, and
   $$
   f = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v',
   $$
   then there are nonzero $\tilde{u}_1, \dots, \tilde{u}_r \in K$ and $\tilde{v} \in K$ such that
   $$
   f = \sum_{i=1}^{r} \frac{c_i}{N}\cdot\frac{\tilde{u}_i'}{\tilde{u}_i} + \tilde{v}'.
   $$
   Here $\dfrac{c_i}{N}$ is $(N \cdot 1)^{-1}c_i$, and it belongs to $\operatorname{Const}(K)$ whenever $c_i \in \operatorname{Const}(K)$.
2. (Antiderivative) If $f \in K$ and $f = v'$ for some $v \in L$, then $f = \tilde{v}'$ for some $\tilde{v} \in K$.

$\operatorname{Const}(L)$ may be larger than $\operatorname{Const}(K)$. The coefficients $c_i$ are elements of $K$, not merely of $L$.
:::

## 직관

$\sqrt{x}$가 든 식으로 유리함수의 원시함수를 얻었다고 합시다. 미분한 결과에는 $\sqrt{x}$가 없으므로, 식의 $\sqrt{x}$를 모두 $-\sqrt{x}$로 바꾼 식도 원시함수입니다. 두 식의 평균을 내면 $\sqrt{x}$가 사라집니다. 로그 안에 있던 $\sqrt{x}$는 두 켤레의 곱이 되어 사라집니다.

일반의 유한 확대에서도 같습니다. 근들을 서로 바꾸는 자기동형이 미분과 교환하므로, 등식 하나에서 켤레 등식을 여러 개 얻고 모두 더합니다. 더한 뒤의 원소는 자기동형에 고정되므로 밑체에 있습니다.

계수 $c_i$에는 주의할 점이 있습니다. 자기동형이 $c_i$를 움직이면 이 계산이 되지 않습니다. 유한 확대에서 상수가 늘어나는 것은 괜찮지만, 늘어난 상수를 계수로 쓰면 안 됩니다.

## 증명

:::idea
$L$을 $K$ 위의 다항식의 분해체 $E$에 넣고, 등식에 $E$의 자기동형을 모두 써서 더한다.
:::

:::hint
$\sigma$가 $K$의 원소를 고정하고 미분과 교환하면, $f = c\frac{u'}{u} + v'$에 $\sigma$를 쓴 식은 무엇입니까? 그런 식을 모두 더하면 로그 미분들은 어떻게 합쳐집니까?
:::

:::proof
[[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]의 (1)에 의해 $L$의 미분은 $K$의 미분을 늘이는 단 하나의 미분이다. 따라서 같은 항목의 (4)를 쓸 수 있다. $E$와 $G = \operatorname{Aut}(E/K)$가 거기의 것이고 $N = |G|$라 하자. $G$는 유한군이고 $N \ge 1$이다. $N$은 $f$, $c_i$, $u_i$, $v$와 상관없이 정해진다.

**1.** $\sigma \in G$라 하자. $\sigma$는 $K$의 원소를 고정하는 환 준동형이고 미분과 교환하므로, 등식에 $\sigma$를 쓰면
$$
f = \sum_{i=1}^{r} c_i\frac{\sigma(u_i)'}{\sigma(u_i)} + \sigma(v)'
$$
이다. $\sigma$는 단사이므로 $\sigma(u_i) \ne 0$이다. 모든 $\sigma \in G$에 걸쳐 더한다. $\tilde{u}_i = \prod_{\sigma \in G} \sigma(u_i)$, $w = \sum_{\sigma \in G} \sigma(v)$로 두면 환의 미분의 (3)과 (1)에 의해
$$
N \cdot f = \sum_{i=1}^{r} c_i\frac{\tilde{u}_i'}{\tilde{u}_i} + w'
$$
이다.

유한 확대로 늘인 미분의 (4)의 (iii)에 의해 $w \in K$이다. $\tilde{u}_i$는 체의 $0$이 아닌 원소의 곱이므로 $0$이 아니다. $\tau \in G$이면 $\tau(\tilde{u}_i) = \prod_{\sigma \in G} (\tau\sigma)(u_i)$이고, $\sigma$를 $\tau\sigma$로 보내는 함수는 $G$에서 $G$로의 전단사이므로 [[product-over-a-finite-set-in-a-commutative-ring|유한집합에 걸친 곱]]은 바뀌지 않는다. 곧 $\tau(\tilde{u}_i) = \tilde{u}_i$이다. 같은 (iii)에 의해 $\tilde{u}_i \in K$이다.

표수가 $0$이므로 $N \cdot 1$은 $K$의 가역원이고, 미분 상수의 (1)에 의해 $(N \cdot 1)^{-1} \in \operatorname{Const}(K)$이다. 따라서 $\tilde{v} = (N \cdot 1)^{-1}w \in K$이면 $\tilde{v}' = (N \cdot 1)^{-1}w'$이고, 위의 등식에 $(N \cdot 1)^{-1}$을 곱하면 원하는 식이다. $\operatorname{Const}(K)$는 부분체이므로 $c_i$가 상수이면 $\frac{c_i}{N}$도 상수이다.

**2.** (1)에서 $r = 0$인 경우이다.
:::

## 예시와 반례

:::example[제곱근이 든 식을 평균 내기]
$K = \mathbb{Q}(z)$, $w^2 = z$, $L = K(w)$라 합시다. $u = w + 1$의 로그 미분은 $\dfrac{w'}{w + 1} = \dfrac{1}{2w(w + 1)}$이고, 켤레 $-w + 1$의 로그 미분은 $\dfrac{-w'}{1 - w} = \dfrac{1}{2w(w - 1)}$입니다. 둘을 더하면
$$
\frac{1}{2w}\cdot\frac{2w}{w^2 - 1} = \frac{1}{z - 1}
$$
로 $K$의 원소입니다. 켤레의 곱 $\tilde{u} = (1 + w)(1 - w) = 1 - z$의 로그 미분과 같습니다.
:::

:::example[상수가 늘어나는 유한 확대]
$K = \mathbb{R}(z)$, $L = \mathbb{C}(z) = K(i)$이고 상수는 $\mathbb{R}$에서 $\mathbb{C}$로 늘어납니다. $f = \dfrac{2z}{z^2 + 1}$은 $L$에서 $\dfrac{(z - i)'}{z - i} + \dfrac{(z + i)'}{z + i}$입니다. 계수가 $1$로 $K$에 속하므로 (1)을 쓸 수 있습니다. $N = 2$이고, 켤레의 곱은 두 항에서 모두 $z^2 + 1$이어서 $\dfrac{1}{2} \cdot \dfrac{(z^2 + 1)'}{z^2 + 1} + \dfrac{1}{2} \cdot \dfrac{(z^2 + 1)'}{z^2 + 1}$이 됩니다.
:::

:::counterexample[계수가 늘어난 상수일 때]
같은 $K$와 $L$에서 $f = \dfrac{1}{z^2 + 1} \in K$는 $L$에서 $\dfrac{1}{2i} \cdot \dfrac{(z - i)'}{z - i} - \dfrac{1}{2i} \cdot \dfrac{(z + i)'}{z + i}$입니다. 그러나 [[rational-integration-examples|유리함수의 적분의 예]]의 (3)에 의해 $K$에서는 실수 계수로 그렇게 쓸 수 없습니다. 켤레를 취하면 계수 $\dfrac{1}{2i}$의 부호도 바뀌므로 증명의 첫 등식이 성립하지 않습니다.
:::

## 확인 질문

:::check[L = K 이면 정리는 무엇을 말하는가?]
주어진 식이 이미 $K$ 안에 있으므로 새로 말하는 것이 없습니다. 증명에서 $E = K$로 잡을 수 있으면 $N = 1$이고 $\tilde{u}_i = u_i$, $\tilde{v} = v$입니다. $E$를 더 크게 잡아도 $\tilde{u}_i = u_i^N$이고 $\dfrac{1}{N} \cdot \dfrac{(u_i^N)'}{u_i^N} = \dfrac{u_i'}{u_i}$이므로 식의 값은 같습니다.
:::

:::check[uᵢ 가 상수이면 그 항은 어떻게 되는가?]
$\dfrac{u_i'}{u_i} = 0$이므로 처음부터 없어도 되는 항입니다. $\sigma(u_i)' = \sigma(u_i') = 0$이므로 켤레도 상수이고, 곱 $\tilde{u}_i$도 상수여서 평균 낸 식에서도 $0$입니다.
:::
