---
title: 로그 미분의 합의 계수를 고르기
title_en: Choosing Rationally Independent Coefficients in a Sum of Logarithmic Derivatives
aliases: [유리수 위에서 일차독립, 유리수 위에서 일차독립인 계수, linearly independent over the rationals, rationally independent coefficients]
kind: lemma
field: field-theory
msc: ["12H05"]
level: undergrad
summary: 로그 미분에 계수를 곱해 더한 식은 언제나 계수가 유리수 위에서 일차독립인 식으로 바꿔 쓸 수 있다. 새 원소는 원래 원소들의 정수 거듭제곱의 곱이고, 새 계수는 원래 계수가 속한 부분체 안에 남는다.
requires: [derivation-of-a-ring, differential-constants, smallest-subfield-of-characteristic-zero, rational-numbers-field, extension-field, span-and-independence-over-a-field, basis-over-a-field, subfield, characteristic-of-a-ring, rational-integration-examples]
proof: full
sources:
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "3절, Lemma 3.1의 증명, p. 6"
    checked: original
    note: "출처는 'We may further assume that c1 , . . . , cn are Q−linearly independent'라고 쓰고 증명은 Rosenlicht의 논문(Ros68, p. 158)을 보라고 한다. 이 항목은 유리수 위의 기저를 고르고 분모를 없애서 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 증명 순서의 순환 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체와 로그 미분은 [[derivation-of-a-ring|환의 미분]]의 것이고, 정수배 $m \cdot a$는 환의 것이다. 부분체는 [[subfield|부분체]]의 뜻이다. $K$는 [[characteristic-of-a-ring|표수]]가 $0$인 미분체이고, $\theta : \mathbb{Q} \to K$는 [[smallest-subfield-of-characteristic-zero|표수가 0 인 체의 가장 작은 부분체]]의 준동형이다.

**유리수 위에서 일차독립.** $r \ge 0$이고 $c_1, \dots, c_r \in K$라 하자. $c_1, \dots, c_r$이 **유리수 위에서 일차독립**(linearly independent over the rationals)인 것은 정확히, $\sum_{i=1}^{r} m_i \cdot c_i = 0$인 정수 $m_1, \dots, m_r$이 모두 $0$인 것뿐일 때이다. $r = 0$이면 언제나 그렇다.

다음이 성립한다.

1. (같은 말) $c_1, \dots, c_r$이 유리수 위에서 일차독립인 것은 정확히, $K$를 체 $\theta(\mathbb{Q})$ 위의 [[extension-field|벡터공간]]으로 볼 때 열 $c_1, \dots, c_r$이 [[span-and-independence-over-a-field|일차독립]]일 때이다.
2. (계수를 고르기) $r \ge 0$이고 $c_1, \dots, c_r \in K$이며 $u_1, \dots, u_r \in K$가 모두 $0$이 아니라 하자. $0 \le s \le r$인 정수 $s$와 유리수 위에서 일차독립인 $d_1, \dots, d_s \in K$와 정수 $m_{ij}$($1 \le i \le r$, $1 \le j \le s$)가 있어 다음이 성립한다.
   - (i) 모든 $i$에서 $c_i = \sum_{j=1}^{s} m_{ij} \cdot d_j$이다. $c_1, \dots, c_r$을 모두 원소로 갖는 $K$의 부분체는 $d_1, \dots, d_s$도 모두 원소로 갖는다. 특히 모든 $c_i$가 [[differential-constants|상수]]이면 모든 $d_j$가 상수이다.
   - (ii) $w_j = \prod_{i=1}^{r} u_i^{m_{ij}}$로 두면
     $$
     \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} = \sum_{j=1}^{s} d_j\frac{w_j'}{w_j}
     $$
     이다.
:::

:::english
Let $K$ be a differential field of characteristic $0$ and $\theta : \mathbb{Q} \to K$ the homomorphism onto the smallest subfield of $K$.

**Linear independence over the rationals.** Let $r \ge 0$ and $c_1, \dots, c_r \in K$. The elements $c_1, \dots, c_r$ are **linearly independent over the rationals** exactly when the only integers $m_1, \dots, m_r$ with $\sum_{i=1}^{r} m_i \cdot c_i = 0$ are $m_1 = \cdots = m_r = 0$. For $r = 0$ this always holds.

The following hold.

1. (Equivalent form) $c_1, \dots, c_r$ are linearly independent over the rationals exactly when the list $c_1, \dots, c_r$ is linearly independent in $K$ viewed as a vector space over the field $\theta(\mathbb{Q})$.
2. (Choosing the coefficients) Let $r \ge 0$, $c_1, \dots, c_r \in K$, and let $u_1, \dots, u_r \in K$ all be nonzero. There are an integer $s$ with $0 \le s \le r$, elements $d_1, \dots, d_s \in K$ linearly independent over the rationals, and integers $m_{ij}$ ($1 \le i \le r$, $1 \le j \le s$) such that the following hold.
   - (i) $c_i = \sum_{j=1}^{s} m_{ij} \cdot d_j$ for every $i$. Every subfield of $K$ containing all of $c_1, \dots, c_r$ contains all of $d_1, \dots, d_s$. In particular, if all $c_i$ are constants, then all $d_j$ are constants.
   - (ii) With $w_j = \prod_{i=1}^{r} u_i^{m_{ij}}$,
     $$
     \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} = \sum_{j=1}^{s} d_j\frac{w_j'}{w_j}.
     $$
:::

## 직관

$\log 2x + 3\log(x + 1)$과 $\log\bigl(2x(x+1)^3\bigr)$은 같은 식입니다. 계수가 정수이면 로그를 하나로 합칠 수 있기 때문입니다. 계수가 $\sqrt{2}$와 $1$이면 그럴 수 없습니다. 이 항목은 합칠 수 있는 로그를 모두 합치면 계수 사이에 정수 관계가 남지 않는다는 것을 말합니다.

이 준비가 필요한 까닭은 극을 볼 때 드러납니다. $\sum c_i\dfrac{u_i'}{u_i}$의 어떤 점에서의 유수는 $\sum m_i \cdot c_i$ 꼴이고 $m_i$는 $u_i$의 차수입니다. 이 값이 $0$일 때 $m_i$가 모두 $0$이라고 말하려면 계수가 유리수 위에서 일차독립이어야 합니다.

## 증명

:::idea
계수들이 유리수 위에서 생성하는 공간의 기저를 계수들 가운데서 고르고, 공분모로 나누어 모든 계수가 정수 계수의 결합이 되게 한다. 정수 계수는 로그 미분 안으로 거듭제곱이 되어 들어간다.
:::

:::hint
$c_1 = \frac{1}{2}$, $c_2 = \frac{1}{3}$이면 $d_1$을 무엇으로 잡아야 두 계수가 모두 $d_1$의 정수배가 됩니까?
:::

:::proof
$F = \theta(\mathbb{Q})$는 $K$의 부분체이고, 정수 $m$에서 $\theta(m) = m \cdot 1$이다. 확대체의 (1)의 (i)에 의해 $K$는 $F$ 위의 벡터공간이고, $\theta(m)a = m \cdot a$이다.

**1.** $F$ 위에서 일차독립이면 $\sum m_i \cdot c_i = \sum \theta(m_i)c_i = 0$에서 $\theta(m_i) = 0$이고, $\theta$가 단사이므로 $m_i = 0$이다. 거꾸로 $c_1, \dots, c_r$이 유리수 위에서 일차독립이고 $\sum_{i=1}^{r} \theta(q_i)c_i = 0$, $q_i \in \mathbb{Q}$라 하자. $r = 0$이면 보일 것이 없다. $r \ge 1$이면 [[rational-numbers-field|유리수체]]의 (3)에 의해 모든 $Nq_i$가 정수인 자연수 $N$이 있다. $\theta(N)$을 곱하면 $\sum (Nq_i) \cdot c_i = 0$이므로 모든 $Nq_i = 0$이고 $q_i = 0$이다.

**2.** [[basis-over-a-field|체 위의 기저와 좌표]]의 (6)에 의해, 열 $c_1, \dots, c_r$의 부분열 $e_1, \dots, e_s$로서 $F$ 위에서 일차독립이고 같은 부분공간을 생성하는 것이 있다. $0 \le s \le r$이다. 모든 $i$에서 $c_i = \sum_{j=1}^{s} \theta(q_{ij})e_j$인 $q_{ij} \in \mathbb{Q}$가 있다. 유리수체의 (3)에 의해 모든 $Nq_{ij}$가 정수인 자연수 $N$이 있다($s = 0$이면 $N = 1$로 둔다). $m_{ij} = Nq_{ij}$, $d_j = \theta(N)^{-1}e_j$로 두면
$$
c_i = \sum_{j=1}^{s} \theta(m_{ij})d_j = \sum_{j=1}^{s} m_{ij} \cdot d_j
$$
이다. $\sum_{j} n_j \cdot d_j = 0$인 정수 $n_j$가 있으면 $\theta(N)$을 곱해 $\sum_{j} n_j \cdot e_j = 0$이고, (1)에 의해 모든 $n_j = 0$이다. 따라서 $d_1, \dots, d_s$는 유리수 위에서 일차독립이다.

$K_0$이 모든 $c_i$를 원소로 갖는 $K$의 부분체이면 $e_j \in K_0$이고, 표수가 0 인 체의 가장 작은 부분체의 (3)에 의해 $\theta(N)^{-1} \in K_0$이므로 $d_j \in K_0$이다. [[differential-constants|미분 상수]]의 (1)의 (iii)에 의해 $\operatorname{Const}(K)$는 부분체이므로 마지막 말도 성립한다. (i)이 증명되었다.

환의 미분의 (3)에 의해 $\frac{w_j'}{w_j} = \sum_{i=1}^{r} m_{ij} \cdot \frac{u_i'}{u_i}$이다. 따라서
$$
\begin{aligned}
\sum_{j=1}^{s} d_j\frac{w_j'}{w_j} &= \sum_{i=1}^{r}\Bigl(\sum_{j=1}^{s} m_{ij} \cdot d_j\Bigr)\frac{u_i'}{u_i} \\
&= \sum_{i=1}^{r} c_i\frac{u_i'}{u_i}
\end{aligned}
$$
이다. 이것이 (ii)이다.
:::

## 예시와 반례

:::example[분모가 다른 두 계수]
$\mathbb{Q}(z)$에서 $\dfrac{1}{2} \cdot \dfrac{z'}{z} + \dfrac{1}{3} \cdot \dfrac{(z+1)'}{z+1}$을 봅시다. $e_1 = \dfrac{1}{2}$이면 $\dfrac{1}{3} = \dfrac{2}{3}e_1$이므로 공분모는 $3$이고 $d_1 = \dfrac{1}{6}$입니다. $\dfrac{1}{2} = 3d_1$, $\dfrac{1}{3} = 2d_1$이므로 식은 $\dfrac{1}{6} \cdot \dfrac{w'}{w}$, $w = z^3(z+1)^2$입니다. 로그 두 개가 하나로 합쳐졌습니다.
:::

:::example[합칠 수 없는 계수]
$\mathbb{R}(z)$에서 $\dfrac{z'}{z} + \sqrt{2}\,\dfrac{(z+1)'}{z+1}$의 계수 $1$, $\sqrt{2}$는 유리수 위에서 일차독립입니다. $m + n\sqrt{2} = 0$이고 $n \ne 0$이면 $\sqrt{2}$가 유리수가 되기 때문입니다. $d_1 = 1$, $d_2 = \sqrt{2}$, $w_1 = z$, $w_2 = z + 1$로 처음 식 그대로입니다.
:::

:::counterexample[계수가 일차독립이 아니면 극이 지워질 수 있다]
$\mathbb{Q}(z)$에서 $u_1 = z$, $u_2 = z^{-1}$이고 $c_1 = c_2 = 1$이면 $\dfrac{u_1'}{u_1} + \dfrac{u_2'}{u_2} = 0$입니다. 합에는 극이 없지만 $u_1$과 $u_2$는 $0$에서 차수가 $1$, $-1$입니다. (2)를 쓰면 $d_1 = 1$, $w_1 = u_1u_2 = 1$이 되어 이런 상쇄가 미리 정리됩니다.
:::

## 확인 질문

:::check[모든 cᵢ 가 0 이면 (2)의 s 는 얼마인가?]
$s = 0$입니다. 모든 $c_i$가 $0$이면 $c_i$들이 생성하는 공간은 $\{0\}$이고, $0$이 든 열은 $1 \cdot 0 = 0$ 때문에 일차독립이 아니므로 고른 부분열은 빈 열입니다. (ii)의 양변은 모두 $0$입니다.
:::

:::check[c₁, …, c_r 이 이미 유리수 위에서 일차독립이면 식을 바꿀 필요가 있는가?]
없습니다. $s = r$, $d_j = c_j$로 두고 $m_{ij}$는 $i = j$일 때 $1$, 아니면 $0$으로 두면 (2)가 성립하고 $w_j = u_j$입니다.
:::
