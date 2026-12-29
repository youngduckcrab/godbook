---
title: 정수적 폐포와 추이성
title_en: Integral Closure and Transitivity
aliases: [정수적 폐포, 정수적으로 닫힘, integral closure, integrally closed, transitivity of integrality]
kind: theorem
field: ring-theory
msc: ["13B22"]
level: undergrad
summary: 가환환 B 의 원소 가운데 부분환 R 위에서 정수적인 것 전체는 R 을 포함하는 부분환이다. 정수적 확대의 정수적 확대는 정수적이고, 그래서 이렇게 얻은 부분환을 다시 넓혀도 새 원소가 생기지 않는다.
requires: [subring, algebraic-integers-form-a-ring, ring-of-integers-of-a-number-field, integral-element-over-a-ring]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Finite and integral ring extensions, Lemma 00GN, algebra.tex:7524–7546; Lemma 00GO, algebra.tex:7548–7561; Definition 00GP, algebra.tex:7575–7583; lemma-integral-permanence(태그 02JM), algebra.tex:7716–7727; Lemma 0308, algebra.tex:7729–7739"
    checked: original
    note: "(1)은 Lemma 00GO, (2)는 00GN 이고, 정수적 폐포와 정수적으로 닫혀 있다는 말은 Definition 00GP 의 것이다. (2)의 증명은 출처와 같이 관계식의 계수 유한 개를 붙인 유한 확대를 쓴다. (2)의 (ii)에서 B 가 C 의 정수적 확대라는 것은 02JM 의 (1)이다. (3)은 Lemma 0308 에서 두 확대를 같은 환 안에 둔 경우와 견줄 수 있고, 출처는 그 증명을 'Omitted' 라고 적는다. (4)는 정의에서 바로 보였다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 작은 환에서 정리를 전수로 셈하고, 출처 메모의 절 이름과 줄을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
가환환의 확대, 정수적이라는 말, 정수적 확대는 [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 뜻이다. 부분환은 [[subring|부분환]]의 뜻이다. $R \subseteq B$가 가환환의 확대라 하자.

**정의.** $R$ 위에서 정수적인 $B$의 원소 전체의 집합을 $B$ 안의 $R$의 **정수적 폐포**(integral closure of $R$ in $B$)라 한다. 이 집합이 $R$과 같을 때 $R$은 **$B$ 안에서 정수적으로 닫혀 있다**(integrally closed in $B$)고 한다.

다음이 성립한다. $B$ 안의 $R$의 정수적 폐포를 $\widetilde{R}$로 쓴다.

1. (부분환) $\widetilde{R}$은 $R$을 포함하는 $B$의 부분환이다. 따라서 $b, c \in B$가 $R$ 위에서 정수적이면 $b + c$, $b - c$, $bc$도 $R$ 위에서 정수적이다.
2. (추이성) $C$가 $1 \in C$인 부분환으로 $R \subseteq C \subseteq B$라 하자.
   - (i) $C$가 $R$의 정수적 확대이고 $b \in B$가 $C$ 위에서 정수적이면, $b$는 $R$ 위에서 정수적이다.
   - (ii) $B$가 $R$의 정수적 확대인 것은 정확히 $C$가 $R$의 정수적 확대이고 $B$가 $C$의 정수적 확대일 때이다.
3. (폐포의 폐포) $\widetilde{R}$은 $B$ 안에서 정수적으로 닫혀 있다.
4. (사이의 환) $C$가 $1 \in C$인 부분환으로 $R \subseteq C \subseteq B$이면, $C$ 안의 $R$의 정수적 폐포는 $\widetilde{R} \cap C$이다.
5. (수의 환) $\mathbb{C}$ 안의 $\iota(\mathbb{Z})$의 정수적 폐포는 대수적 정수 전체의 환([[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]])이고, $K$가 수체이면 $K$ 안의 $\iota(\mathbb{Z})$의 정수적 폐포는 [[ring-of-integers-of-a-number-field|수체의 정수환]] $\mathcal{O}_K$이다.
:::

:::english
Extensions of commutative rings, integral elements and integral extensions are as in integral elements over a ring. Subrings are as in subrings. Let $R \subseteq B$ be an extension of commutative rings.

**Definition.** The set of all elements of $B$ integral over $R$ is called the **integral closure of $R$ in $B$**. If this set equals $R$, then $R$ is said to be **integrally closed in $B$**.

The following hold. We write $\widetilde{R}$ for the integral closure of $R$ in $B$.

1. (Subring) $\widetilde{R}$ is a subring of $B$ containing $R$. Hence if $b, c \in B$ are integral over $R$, then so are $b + c$, $b - c$ and $bc$.
2. (Transitivity) Let $C$ be a subring with $1 \in C$ and $R \subseteq C \subseteq B$.
   - (i) If $C$ is an integral extension of $R$ and $b \in B$ is integral over $C$, then $b$ is integral over $R$.
   - (ii) $B$ is an integral extension of $R$ exactly when $C$ is an integral extension of $R$ and $B$ is an integral extension of $C$.
3. (Closure of the closure) $\widetilde{R}$ is integrally closed in $B$.
4. (Intermediate rings) If $C$ is a subring with $1 \in C$ and $R \subseteq C \subseteq B$, then the integral closure of $R$ in $C$ is $\widetilde{R} \cap C$.
5. (Rings of numbers) The integral closure of $\iota(\mathbb{Z})$ in $\mathbb{C}$ is the ring of all algebraic integers, and if $K$ is a number field, the integral closure of $\iota(\mathbb{Z})$ in $K$ is the ring of integers $\mathcal{O}_K$.
:::

## 직관

$B$라는 큰 환 안에서 $R$에 정수적인 원소를 모두 모으면 무엇이 될까요? 모은 것이 다시 환이라는 것이 (1)입니다. 합이나 곱의 모닉 관계식을 직접 쓰려면 계산이 길지만, 두 원소를 함께 담은 유한 확대 $R[b, c]$ 안에 합과 곱이 모두 들어 있으므로 계산할 필요가 없습니다.

(2)의 어려움은 $b$의 관계식의 계수가 $R$이 아니라 $C$에 있다는 데 있습니다. 관계식 하나에는 계수가 유한 개만 나옵니다. 그 유한 개를 $R$에 붙인 작은 환은 $R$의 유한 확대이고, $b$는 이미 그 작은 환 위에서 정수적입니다. 큰 $C$ 전체를 다룰 필요가 없습니다.

(3)은 모으는 일을 한 번 하면 끝난다는 뜻입니다. 사다리로 담을 넘는 일에 비유하면, 담을 넘은 자리에 다시 사다리를 놓아도 더 갈 곳이 없습니다.

## 증명

:::idea
정수적이라는 것을 "유한생성 $R$-가군인 부분환에 든다"로 바꾼다. 유한 개의 원소만 관련되는 물음이므로 언제나 유한 확대 안에서 답할 수 있다.
:::

:::hint
(2) $b$의 $C$ 위의 정수적 관계식의 계수를 $c_0, \dots, c_{D-1}$이라 하고 $R[c_0, \dots, c_{D-1}]$을 보세요.
:::

:::proof
**1.** [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (5)의 (i)에 의해 $R \subseteq \widetilde{R}$이다. $b, c \in \widetilde{R}$이면 같은 항목의 (3)의 (ii)에 의해 $R[b, c]$는 $R$의 정수적 확대이고, $b - c$와 $bc$, $b + c$는 여기에 속한다. 따라서 $\widetilde{R}$은 부분환이다([[subring|부분환]]의 (2)).

**2.** (i) $b^D + \sum_{e=0}^{D-1} c_e b^e = 0$, $c_e \in C$, $D \ge 1$이라 하자. $C_1 = R[c_0, \dots, c_{D-1}]$은 환 위에서 정수적인 원소의 (3)의 (ii)에 의해 $R$의 유한 확대이다. $b$는 $C_1$ 위에서 정수적이므로 $C_1[b]$는 $C_1$의 유한 확대이고, 같은 항목의 (3)의 (iv)에 의해 $R$의 유한 확대이다. 따라서 (3)의 (i)에 의해 $b$는 $R$ 위에서 정수적이다.

(ii) $B$가 $R$의 정수적 확대이면 $C$의 원소는 $R$ 위에서 정수적이고, $B$의 원소는 같은 항목의 (6)에 의해 $C$ 위에서도 정수적이다. 거꾸로는 (i)이다.

**3.** $b \in B$가 $\widetilde{R}$ 위에서 정수적이면, $\widetilde{R}$이 $R$의 정수적 확대이므로 (2)의 (i)에 의해 $b \in \widetilde{R}$이다.

**4.** $b \in C$가 $R$ 위에서 정수적이라는 조건은 $C$에서 보나 $B$에서 보나 같은 식이다.

**5.** 앞은 환 위에서 정수적인 원소의 (5)의 (iii)이고, 뒤는 (4)를 $C = K$에 쓴 것이다.
:::

## 예시와 반례

:::example[√2 와 i 의 합의 관계식]
$\mathbb{C}$에서 $u^2 = 2$이고 $b = u + i$라 합시다. (1)에 의해 $b$는 $\iota(\mathbb{Z})$ 위에서 정수적입니다. 식을 직접 구하면 $b^2 = 2 - 1 + 2ui = 1 + 2ui$이고 $(b^2 - 1)^2 = 4 \cdot 2 \cdot (-1) = -8$이므로 $b^4 - 2b^2 + 9 = 0$입니다.
:::

:::example[계수가 정수가 아닌 관계식에서 출발하기]
$C = \mathbb{Z}[i]$ 위에서 $b^2 - (1 + i)b + i = 0$인 복소수 $b$를 생각합시다. $C$는 $\iota(\mathbb{Z})$의 정수적 확대이므로 (2)에 의해 $b$는 $\iota(\mathbb{Z})$ 위에서도 정수적입니다. 이 경우 왼쪽은 $(b - 1)(b - i)$이므로 $b$는 $1$이거나 $i$이고, 실제로 $X - 1$과 $X^2 + 1$의 근입니다.
:::

:::counterexample[추이성에서 아래 확대가 정수적이 아닌 경우]
$R = \iota(\mathbb{Z})$, $C = B = \mathbb{C}$라 합시다. $\frac{1}{2}$은 $C$의 원소이므로 $C$ 위에서 정수적이지만 $R$ 위에서는 정수적이 아닙니다. (2)의 (i)에서 $C$가 $R$의 정수적 확대라는 가정을 뺄 수 없습니다.
:::

:::counterexample[닫혀 있다는 말은 큰 환에 따라 달라진다]
$\iota(\mathbb{Z})$는 $\iota(\mathbb{Z})$ 자신 안에서 정수적으로 닫혀 있습니다. 그러나 $\mathbb{Z}[i]$ 안에서는 그렇지 않습니다. $i$는 $X^2 + 1$의 근이고 $\iota(\mathbb{Z})$에 속하지 않기 때문입니다.
:::

## 확인 질문

:::check[E 가 체이고 F 가 그 부분체일 때 E 안의 F 의 정수적 폐포는 무엇인가?]
환 위에서 정수적인 원소의 (5)의 (ii)에 의해 $F$ 위에서 대수적인 $E$의 원소 전체입니다. (1)은 그것이 부분환임을 말하고, 대수적인 원소의 역원도 대수적이므로 이 경우에는 부분체이기도 합니다.
:::

:::check[b 와 c 가 R 위에서 정수적일 때 X² + bX + c 의 B 안의 근은 R 위에서 정수적인가?]
그렇습니다. $b, c \in \widetilde{R}$이므로 이 근은 $\widetilde{R}$ 위에서 정수적이고, (3)에 의해 $\widetilde{R}$에 속합니다.
:::
