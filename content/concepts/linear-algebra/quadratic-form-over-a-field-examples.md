---
title: 체 위의 이차형식의 예
title_en: Examples of Quadratic Forms over a Field
aliases: [두 변수 이차형식의 예, binary quadratic forms]
kind: proposition
field: linear-algebra
msc: ["11E04", "11E16"]
level: undergrad
summary: 두 변수의 이차형식을 계산한다. x₁x₂ 는 계수가 1 과 −1 인 대각형과 동치이고 체의 모든 원소를 값으로 갖는다. 계수의 합을 첫 계수로 바꾸는 공식을 얻고, 원소가 셋인 체와 유리수체와 실수체에서 두 이차형식이 동치인지를 가린다.
proof: full
requires: [field, characteristic-of-a-ring, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, invertible-matrix-over-a-field, determinant-over-a-field, finite-integral-domain-is-a-field, integers-modulo-n, rational-numbers-field, well-ordering-principle, square-root-exists, sqrt2-is-irrational]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "1.2절 Orthogonal splittings and orthogonal groups, Example 1.30, p.10; 2.2절 Finite Fields, Example 2.7, Lemma 2.9, p.26"
    checked: original
    note: "출처는 x₁x₂ 를 준 2차원 공간을 hyperbolic plane 이라 하고, 2 가 가역이면 (1, 1)이 생성하는 부분공간을 떼어 낼 수 있고 그 직교 여공간은 (1, −1)이 생성한다고 적는다. (1)의 (i)에 c = 1 을 쓴 것과 같은 두 벡터이다. Example 2.7 은 hyperbolic module 이 모든 원소를 값으로 갖는다고 적는다((1)의 (ii)). Lemma 2.9 는 원소의 개수가 홀수인 유한체에서 차원과 행렬식이 두 이차형식이 옮겨지는지를 정한다는 것이고, (3)은 원소가 셋인 체의 2차원에서 그 경우들을 직접 계산한 것이다."
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms 절, Translations 소절, Definition hyperbolic, Lemma represents_of_hyperbolic, blueprint/src/quadratic_forms.tex:173–189"
    checked: original
    note: "출처는 x₁x₂ 와 동치인 이차형식을 hyperbolic 이라 하고, 그것이 모든 원소를 0 이 아닌 벡터에서의 값으로 갖는다고 적는다((1)의 (ii)). 출처의 증명도 (r, 1)에서의 값을 본다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.1절 Classification of quadratic forms over Q in dimension 2, Proposition 6, p.6–7, Corollary 8 과 그 뒤의 본문, p.7, Theorem 9, p.8"
    checked: original
    note: "Proposition 6 은 소수 p 에 대하여 두 계수가 모두 p 인 이차형식과 x₁² + x₂² 이 동치인 것이 p 가 두 제곱수의 합일 때라고 진술한다. (4)의 (iii)은 p = 3 인 경우이고, 출처의 증명은 법 4 로 세고 이 항목은 원소가 셋인 체로 센다. 예시 '계수가 모두 5 인 대각형' 은 p = 5 인 경우이다. Theorem 9 는 행렬식이 제곱인 2차원 이차형식을 모두 가르는 정리로, 반례 '행렬식과 실수의 부호로 가려지지 않는 쌍' 이 그 한 경우이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "7장 Bilinear and quadratic forms, 2절 Diagonalization of quadratic forms, 소절 2.2.1 의 식 (2.1), p.202, 소절 2.2.2, p.204"
    checked: original
    note: "식 (2.1)은 4x₁x₂ = (x₁ + x₂)² − (x₁ − x₂)² 이고, 출처는 이것으로 x₁x₂ 를 y₁² − y₂² 으로 고친다. (1)의 (i)에 c = 1 을 쓴 것이다. p.204 는 같은 일을 행과 열의 연산으로 한다."
  - ref: stein-elementary-number-theory
    loc: "5.7절 Sums of Two Squares, Theorem 5.7.1, p.117, Lemma 5.7.4, p.118; 5.8절 연습문제 5.9, p.122"
    checked: original
    note: "Theorem 5.7.1 은 두 정수의 제곱의 합인 자연수를 가르는 정리이고, 연습문제 5.9 는 두 유리수의 제곱의 합인 자연수가 두 정수의 제곱의 합이기도 함을 보이라고 한다. 둘을 n = 3 에 쓰면 (4)의 (iii)의 첫 문장이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $F^{\times}$는 $F$의 $0$이 아닌 원소 전체이다. 이차형식은 [[quadratic-form-over-a-field|체 위의 이차형식]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이다. 다음이 성립한다.

1. ($x_1x_2$) $x \in F^2$에서의 값이 $x_1x_2$인 이차형식을 $h$라 하자.
   - (i) 모든 $c \in F^{\times}$에서 $h$는 $\mathsf{q}[c, -c]$와 동치이다. 따라서 모든 $c \in F^{\times}$에서 $\mathsf{q}[c, -c]$는 $\mathsf{q}[1, -1]$과 동치이다.
   - (ii) $h$와 $\mathsf{q}[c, -c]$($c \in F^{\times}$)는 비퇴화이고, 이 이차형식들에 대하여 $F$의 모든 원소 $e$는 $0$이 아닌 어떤 벡터에서의 값이다. $e = 0$이어도 그렇다.
2. (계수의 합) $a, b \in F$이고 $a + b \ne 0$이면 $\mathsf{q}[a, b]$는 $\mathsf{q}[a + b, ab(a + b)]$와 동치이다.
3. (원소가 셋인 체) $F = \mathbb{Z}_3$([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3))이라 하고 [[integers-modulo-n|법 3의 정수]] $[a]$를 $a$로 쓰자.
   - (i) $\mathsf{q}[1, 1]$과 $\mathsf{q}[2, 2]$는 동치이다.
   - (ii) $x \in \mathbb{Z}_3^2$이고 $x_1^2 + x_2^2 = 0$이면 $x = 0$이다. 그러나 $\mathsf{q}[1, 2]$는 $(1, 1)$에서의 값이 $0$이다. 따라서 $\mathsf{q}[1, 1]$과 $\mathsf{q}[1, 2]$는 동치가 아니다.
4. (유리수체와 실수체)
   - (i) $\mathsf{q}[1, 1]$과 $\mathsf{q}[1, 2]$는 $\mathbb{Q}$ 위에서 동치가 아니고 $\mathbb{R}$ 위에서는 동치이다.
   - (ii) $\mathsf{q}[1, 1]$과 $\mathsf{q}[-1, -1]$은 $\mathbb{Q}$ 위에서도 $\mathbb{R}$ 위에서도 동치가 아니다. 표준기저에 관한 두 대칭행렬의 행렬식은 모두 $1$이다.
   - (iii) $x_1^2 + x_2^2 = 3$인 유리수 $x_1$, $x_2$는 없다. 따라서 $\mathsf{q}[1, 1]$과 $\mathsf{q}[3, 3]$은 $\mathbb{Q}$ 위에서 동치가 아니다. $\mathbb{R}$ 위에서는 동치이고, 표준기저에 관한 두 대칭행렬의 행렬식은 $1$과 $3^2$이다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$ and let $F^{\times}$ be the set of nonzero elements of $F$. The following hold.

1. ($x_1x_2$) Let $h$ be the quadratic form whose value at $x \in F^2$ is $x_1x_2$.
   - (i) For every $c \in F^{\times}$, $h$ is equivalent to $\mathsf{q}[c, -c]$. Hence $\mathsf{q}[c, -c]$ is equivalent to $\mathsf{q}[1, -1]$ for every $c \in F^{\times}$.
   - (ii) The forms $h$ and $\mathsf{q}[c, -c]$ ($c \in F^{\times}$) are nondegenerate, and for each of them every element $e$ of $F$ is the value at some nonzero vector. This includes $e = 0$.
2. (Sum of the coefficients) If $a, b \in F$ and $a + b \ne 0$, then $\mathsf{q}[a, b]$ is equivalent to $\mathsf{q}[a + b, ab(a + b)]$.
3. (The field with three elements) Let $F = \mathbb{Z}_3$ and write $a$ for the class $[a]$ modulo $3$.
   - (i) $\mathsf{q}[1, 1]$ and $\mathsf{q}[2, 2]$ are equivalent.
   - (ii) If $x \in \mathbb{Z}_3^2$ and $x_1^2 + x_2^2 = 0$, then $x = 0$. However, the value of $\mathsf{q}[1, 2]$ at $(1, 1)$ is $0$. Hence $\mathsf{q}[1, 1]$ and $\mathsf{q}[1, 2]$ are not equivalent.
4. (The rational and the real field)
   - (i) $\mathsf{q}[1, 1]$ and $\mathsf{q}[1, 2]$ are not equivalent over $\mathbb{Q}$, but they are equivalent over $\mathbb{R}$.
   - (ii) $\mathsf{q}[1, 1]$ and $\mathsf{q}[-1, -1]$ are equivalent neither over $\mathbb{Q}$ nor over $\mathbb{R}$. The determinants of their symmetric matrices with respect to the standard basis are both $1$.
   - (iii) There are no rational numbers $x_1$, $x_2$ with $x_1^2 + x_2^2 = 3$. Hence $\mathsf{q}[1, 1]$ and $\mathsf{q}[3, 3]$ are not equivalent over $\mathbb{Q}$. They are equivalent over $\mathbb{R}$, and the determinants of their symmetric matrices with respect to the standard basis are $1$ and $3^2$.
:::

## 직관

두 이차형식이 동치임을 보이려면 변수를 바꾸는 행렬을 하나 내놓으면 됩니다. 동치가 아님을 보이려면 동치인 것끼리는 같아야 하는 것이 다르다고 해야 합니다. 차원이 같을 때 지금까지 가진 도구는 행렬식과 값의 집합입니다.

(4)의 세 쌍은 이 도구들이 저마다 다른 일을 한다는 것을 보여 줍니다. $\mathsf{q}[1, 1]$과 $\mathsf{q}[1, 2]$는 행렬식이 가려냅니다. $\mathsf{q}[1, 1]$과 $\mathsf{q}[-1, -1]$은 행렬식이 같지만 부호가 가려냅니다. $\mathsf{q}[1, 1]$과 $\mathsf{q}[3, 3]$은 행렬식의 비가 $3$의 제곱이고 실수에서도 구별되지 않습니다. 이 둘을 가르는 것은 $3$으로 나눈 나머지입니다.

$x_1x_2$는 가장 다루기 쉬운 이차형식입니다. $x_2 = 1$로 두면 $x_1$이 그대로 값이 되므로 모든 원소가 값으로 나옵니다.

## 증명

:::idea
(1)과 (2)는 변수를 바꾸는 식이나 직교인 기저를 직접 내놓는다. (4)의 (iii)은 분모를 없앤 정수의 등식을 법 $3$으로 보아 (3)의 (ii)에 옮긴다.
:::

:::hint
$x_1^2 + x_2^2 = 3$인 유리수해가 있으면 $a^2 + b^2 = 3d^2$인 정수 $a$, $b$와 자연수 $d$가 있다. 이 등식을 $\mathbb{Z}_3$에서 읽으면 $a$와 $b$에 대해 무엇을 알 수 있는가?
:::

:::proof
**(1)** (i) $S = \begin{pmatrix} c & c \\ 1 & -1 \end{pmatrix}$의 행렬식은 $-2c \ne 0$이므로 $S$는 가역이고([[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)) $T_S$는 동형사상이다([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (2)). $h(Sy) = c(y_1 + y_2)(y_1 - y_2) = cy_1^2 - cy_2^2$이다. 둘째 문장은 이차형식의 동치의 (1)이다.

(ii) $-c^2 \ne 0$이므로 이차형식의 대각화의 (1)의 (ii)에 의해 $\mathsf{q}[c, -c]$는 비퇴화이고, 비퇴화 이차형식의 (2)에 의해 $h$도 비퇴화이다. $h(e, 1) = e$이고 $(e, 1) \ne 0$이다. $\mathsf{q}[c, -c]$의 경우는 이차형식의 동치의 (3)의 (iii)이다.

**(2)** $g = \mathsf{q}[a, b]$이고 $v = (1, 1)$, $w = (b, -a)$라 하자. 두 벡터를 열로 갖는 행렬의 행렬식은 $-a - b \ne 0$이므로 $v, w$는 $F^2$의 기저이다(체 위의 가역행렬의 (2)). $b_g(v, w) = ab - ba = 0$이고 $g(v) = a + b$, $g(w) = ab^2 + ba^2 = ab(a + b)$이다. 이차형식의 대각화의 (2)의 (ii)를 쓴다.

**(3)** 환의 표수의 (4)에 의해 $\mathbb{Z}_3$의 표수는 $3$이므로 $2$가 아니다. (i) (2)에 $a = b = 1$을 쓰면 $a + b = 2 \ne 0$이고 $ab(a + b) = 2$이다. (ii) $\mathbb{Z}_3$에서 $0^2 = 0$, $1^2 = 1$, $2^2 = 4 = 1$이므로 $x_1^2 + x_2^2$은 $0$이 아닌 성분의 개수를 $\mathbb{Z}_3$에서 읽은 것이다. 그 개수는 $0$, $1$, $2$ 가운데 하나이므로 값이 $0$인 것은 두 성분이 모두 $0$일 때뿐이다. $1 \cdot 1 + 2 \cdot 1 = 3 = 0$이다. 이차형식의 동치의 (3)의 (iii)에 의해 두 이차형식은 동치가 아니다.

**(4)** 표준기저에 관한 대칭행렬의 행렬식은 이차형식의 대각화의 (1)의 (i)이다. (i) $\mathbb{Q}$ 위에서 동치이면 비퇴화 이차형식의 (3)의 (i)에 의해 $2 = s^2 \cdot 1$인 유리수 $s$가 있다. [[sqrt2-is-irrational|√2는 무리수이다]]에 의해 그런 $s$는 없다. $\mathbb{R}$에서는 $2 = 1 \cdot (\sqrt{2})^2$([[square-root-exists|제곱근의 존재]]의 (1))이므로 이차형식의 대각화의 (4)의 (ii)에 의해 동치이다.

(ii) 두 체에서 모두 $x_1^2 + x_2^2 \ge 0$이고 $\mathsf{q}[-1, -1]$은 $(1, 0)$에서 $-1$이므로 이차형식의 동치의 (3)의 (ii)에 의해 동치가 아니다.

(iii) $x_1^2 + x_2^2 = 3$인 유리수 $x_1$, $x_2$가 있다고 하자. [[rational-numbers-field|유리수체]]의 (3)에 의해 $dx_1$과 $dx_2$가 정수인 자연수 $d$가 있고, $a = dx_1$, $b = dx_2$로 두면 $a^2 + b^2 = 3d^2$이다. 이런 정수 $a$, $b$가 있는 자연수 $d$ 전체는 공집합이 아니므로 [[well-ordering-principle|정렬 원리]]의 (2)에 의해 가장 작은 것이 있다. 그 $d$와 $a$, $b$를 다시 잡는다. $\mathbb{Z}_3$에서 $[a]^2 + [b]^2 = 0$이므로 (3)의 (ii)에 의해 $[a] = [b] = 0$, 곧 $a = 3a'$, $b = 3b'$인 정수 $a'$, $b'$이 있다. 그러면 $3(a'^2 + b'^2) = d^2$이고 $[d]^2 = 0$이므로 $\mathbb{Z}_3$이 체라는 것에서 $[d] = 0$이다. $d = 3d'$인 자연수 $d'$에 대하여 $a'^2 + b'^2 = 3d'^2$이고 $d' < d$이다. 이것은 $d$를 고른 것과 어긋난다.

$\mathsf{q}[3, 3]$은 $(1, 0)$에서 $3$이고, 방금 보인 대로 $\mathbb{Q}^2$에서 $\mathsf{q}[1, 1]$의 값에는 $3$이 없으므로 이차형식의 동치의 (3)의 (ii)에 의해 동치가 아니다. $\mathbb{R}$에서는 $3 = 1 \cdot (\sqrt{3})^2$이므로 이차형식의 대각화의 (4)의 (ii)에 의해 동치이다.
:::

## 예시와 반례

:::example[계수의 합으로 바꾸기]
$\mathbb{Q}$에서 (2)를 쓰면 $\mathsf{q}[2, 3]$은 $\mathsf{q}[5, 30]$과 동치입니다. 행렬식은 $6$과 $150 = 5^2 \cdot 6$입니다.
:::

:::example[계수가 모두 5 인 대각형]
$\mathsf{q}[1, 1]$과 $\mathsf{q}[5, 5]$는 $\mathbb{Q}$ 위에서 동치입니다. $1^2 + 2^2 = 5$이므로 이차형식의 대각화의 (3)의 (ii)에 $v = (1, 2)$, $e = 5$, $d = 1$을 쓰면 됩니다. (4)의 (iii)과 견주면 $3$과 $5$가 다르게 움직입니다.
:::

:::counterexample[합이 0 인 두 계수]
(2)에서 $a + b = 0$이면 $\mathsf{q}[a + b, ab(a + b)] = \mathsf{q}[0, 0]$입니다. $a \ne 0$이면 $\mathsf{q}[a, -a]$는 (1)에 의해 비퇴화이므로 이것과 동치가 아닙니다.
:::

:::counterexample[행렬식과 실수의 부호로 가려지지 않는 쌍]
$\mathsf{q}[1, 1]$과 $\mathsf{q}[3, 3]$은 $\mathbb{Q}$에서 행렬식의 비가 $3^2$이고 $\mathbb{R}$ 위에서 동치이지만, (4)의 (iii)에 의해 $\mathbb{Q}$ 위에서 동치가 아닙니다. 행렬식의 비가 제곱이고 실수에서 동치라는 것만으로는 $\mathbb{Q}$ 위의 동치를 얻지 못합니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_3$에서 $\mathsf{q}[1, 2]$는 $x_1x_2$와 동치인가?]
동치입니다. $\mathbb{Z}_3$에서 $2 = -1$이므로 $\mathsf{q}[1, 2] = \mathsf{q}[1, -1]$이고 (1)의 (i)을 씁니다.
:::

:::check[$a \ne 0$이고 $b = 0$이면 (2)는 무엇을 말하는가?]
$\mathsf{q}[a, 0]$이 $\mathsf{q}[a, 0]$과 동치라는 말이 되어 새로운 것이 없습니다. $a = 0$이고 $b \ne 0$이면 $\mathsf{q}[0, b]$가 $\mathsf{q}[b, 0]$과 동치라는 말이고, 이것은 계수의 자리를 바꾼 것입니다.
:::
