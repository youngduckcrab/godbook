---
title: 프레드홀름 작용소와 프레드홀름 지표
title_en: Fredholm Operators and the Fredholm Index
aliases: [프레드홀름 작용소, 프레드홀름 지표, Fredholm operator, Fredholm index, index of an operator]
kind: definition
field: functional-analysis
msc: ["47A53", "47A55"]
level: grad
summary: 핵이 유한차원이고 상이 닫혀 있으며 상의 여차원이 유한한 유계 작용소를 프레드홀름 작용소라 하고, 핵의 차원에서 상의 여차원을 뺀 정수를 그 지표라 한다. 정의역이 정렬 가분인 바나흐 공간이면 상이 닫혀 있다는 조건은 저절로 성립한다. 공간을 유한차원 조각과 작용소가 가역인 조각으로 나누고, 쌍대작용소의 지표를 구한다.
requires: [normed-space, banach-space, well-orderably-separable-space, space-of-bounded-operators, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, quotient-module, dimension-over-a-field, internal-direct-sum-of-submodules, complemented-subspace, compact-operator, adjoint-between-banach-spaces, hilbert-space, hilbert-space-adjoint, norms-on-finite-dimensional-spaces, rank-nullity-over-a-field, riesz-theory-of-compact-operators, closed-range-theorem, closed-sets-selection-theorem, three-principles-of-banach-spaces, separable-normed-space, orthogonal-decomposition-of-a-hilbert-space]
sources:
  - ref: waterstraat-fredholm-operators
    loc: "Definition 1.2.14 (p.14), Lemma 1.2.15, Example 1.2.16 (p.15), Theorem 1.3.5 (p.19)"
    checked: original
    note: "핵이 유한차원이고 상의 여차원이 유한하다는 정의와 지표, 상이 저절로 닫혀 있다는 것의 근거이다. 출처는 정의역이 부분공간인 닫힌 작용소를 다루고 닫힌 상을 정의에 넣지 않는다. 이 항목은 온 공간에서 정한 유계 작용소만 다루고, 공간에 가정이 없어도 쓸 수 있게 닫힌 상을 정의에 넣는다. Example 1.2.16 은 연속함수를 미분하는 작용소의 지표가 1 이라는 계산이다. Theorem 1.3.5 는 분해작용소가 콤팩트인 닫힌 작용소에서 λ 를 뺀 것이 모두 지표가 0 인 프레드홀름 작용소라는 것으로, (3)과 가까운 진술이다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "ContinuousLinearMap.IsFredholm, IsFredholm.nonempty_fredholmPackage (Analysis/Normed/Operator/Fredholm/Basic.lean:123, 329)"
    checked: original
    note: "닫힌 상을 정의에 넣은 형식 정의와, (5)의 분해에 해당하는 형식 진술이다. 거기서는 위상벡터공간을 다루고, 핵이 보완된다는 조건과 사상이 정의역의 몫과 상을 위상까지 같게 만든다는 조건(strict)도 정의에 넣는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 핵과 상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 영사상 $o$와 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 몫은 벡터공간의 [[quotient-module|몫]], 차원은 [[dimension-over-a-field|체 위의 차원]], 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], 닫힌 여공간은 [[complemented-subspace|보완되는 부분공간]], 콤팩트 작용소는 [[compact-operator|콤팩트 작용소]], 쌍대작용소 $T'$은 [[adjoint-between-banach-spaces|노름공간 사이의 쌍대작용소]]의 것이다. $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이고 $T \in \mathscr{L}(X, Y)$이다.

**프레드홀름 작용소.** $T$가 **프레드홀름 작용소**(Fredholm operator)인 것은 정확히 $\operatorname{Ker} T$가 유한차원이고, $\operatorname{Ran} T$가 $Y$의 닫힌집합이며, $Y/\operatorname{Ran} T$가 유한차원일 때이다. 이때 "$T$는 프레드홀름이다"라고도 한다. $\dim_{\mathbb{K}} (Y/\operatorname{Ran} T)$를 상의 여차원이라 한다.

**프레드홀름 지표.** $T$가 프레드홀름 작용소일 때 정수
$$
\begin{aligned}
&\operatorname{ind}(T) = \dim_{\mathbb{K}} \operatorname{Ker} T \\
&\qquad - \dim_{\mathbb{K}} (Y/\operatorname{Ran} T)
\end{aligned}
$$
를 $T$의 **프레드홀름 지표**(Fredholm index)라 한다. 프레드홀름이 아닌 작용소에는 정의하지 않는다.

다음이 성립한다.

1. (닫힌 상은 저절로) $X$가 정렬 가분인 바나흐 공간이고 $Y$가 바나흐 공간이면, $T$가 프레드홀름인 것은 정확히 $\operatorname{Ker} T$와 $Y/\operatorname{Ran} T$가 유한차원일 때이다.
2. (간단한 경우)
   - (i) $T$가 전단사이고 $T^{-1} \in \mathscr{L}(Y, X)$이면 $T$는 프레드홀름이고 $\operatorname{ind}(T) = 0$이다.
   - (ii) $X$와 $Y$가 유한차원이면 모든 $T$가 프레드홀름이고 $\operatorname{ind}(T) = \dim_{\mathbb{K}} X - \dim_{\mathbb{K}} Y$이다.
   - (iii) 영사상 $o : X \to Y$가 프레드홀름인 것은 정확히 $X$와 $Y$가 유한차원일 때이다.
3. (콤팩트 작용소) $X$가 정렬 가분인 바나흐 공간이고 $K : X \to X$가 콤팩트 작용소이며 $\lambda \in \mathbb{K}$, $\lambda \ne 0$이면, $\lambda i_X - K$는 프레드홀름이고 지표는 $0$이다.
4. (쌍대작용소) $X$와 $Y$가 정렬 가분인 바나흐 공간이면, $T$가 프레드홀름인 것은 정확히 $T'$이 프레드홀름일 때이고, 이때 $\operatorname{ind}(T') = -\operatorname{ind}(T)$이다.
5. (분해) $X$가 정렬 가분인 바나흐 공간이고 $Y$가 바나흐 공간이며 $T$가 프레드홀름이라 하자. $\operatorname{Ker} T$의 닫힌 여공간 $X_0$과, 차원이 $\dim_{\mathbb{K}} (Y/\operatorname{Ran} T)$인 $\operatorname{Ran} T$의 닫힌 여공간 $Y_0$이 있다. 이러한 모든 $X_0$에서 $T$를 제한한 $X_0 \to \operatorname{Ran} T$는 전단사이고 역함수는 유계 작용소이다. 또 $Y$는 정렬 가분이다.
6. (힐베르트 공간) $X$와 $Y$가 [[hilbert-space|힐베르트 공간]]이고 $T^*$가 [[hilbert-space-adjoint|수반작용소]]라 하자. $T$가 프레드홀름인 것은 정확히 $\operatorname{Ran} T$가 닫힌집합이고 $\operatorname{Ker} T$와 $\operatorname{Ker} T^*$가 유한차원일 때이며, 이때
   $$
   \begin{aligned}
   &\operatorname{ind}(T) = \dim_{\mathbb{K}} \operatorname{Ker} T \\
   &\qquad - \dim_{\mathbb{K}} \operatorname{Ker} T^*
   \end{aligned}
   $$
   이다. 정렬 가분을 가정하지 않는다.
7. (가분인 경우) $X$가 가분이면 (1), (3), (5)에서, $X$와 $Y$가 가분이면 (4)에서 정렬 가분이라는 가정을 따로 두지 않아도 된다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, Banach spaces, well-orderable separability, $\mathscr{L}(X, Y)$, kernels and ranges, the zero map $o$ and the identity $i_X$, quotients of vector spaces, dimension, internal direct sums, closed complements, compact operators, and the adjoint $T'$ are as in the corresponding entries. Let $X$ and $Y$ be normed spaces over $\mathbb{K}$ and $T \in \mathscr{L}(X, Y)$.

**Fredholm operators.** $T$ is a **Fredholm operator** if and only if $\operatorname{Ker} T$ is finite-dimensional, $\operatorname{Ran} T$ is closed in $Y$, and $Y/\operatorname{Ran} T$ is finite-dimensional. We then also say that $T$ is Fredholm. We call $\dim_{\mathbb{K}} (Y/\operatorname{Ran} T)$ the codimension of the range.

**The Fredholm index.** If $T$ is a Fredholm operator, the integer
$$
\begin{aligned}
&\operatorname{ind}(T) = \dim_{\mathbb{K}} \operatorname{Ker} T \\
&\qquad - \dim_{\mathbb{K}} (Y/\operatorname{Ran} T)
\end{aligned}
$$
is called the **Fredholm index** of $T$. It is not defined for operators that are not Fredholm.

The following hold.

1. (Closed range is automatic) If $X$ is a well-orderably separable Banach space and $Y$ is a Banach space, then $T$ is Fredholm if and only if $\operatorname{Ker} T$ and $Y/\operatorname{Ran} T$ are finite-dimensional.
2. (Simple cases)
   - (i) If $T$ is bijective and $T^{-1} \in \mathscr{L}(Y, X)$, then $T$ is Fredholm and $\operatorname{ind}(T) = 0$.
   - (ii) If $X$ and $Y$ are finite-dimensional, then every $T$ is Fredholm and $\operatorname{ind}(T) = \dim_{\mathbb{K}} X - \dim_{\mathbb{K}} Y$.
   - (iii) The zero map $o : X \to Y$ is Fredholm if and only if $X$ and $Y$ are finite-dimensional.
3. (Compact operators) If $X$ is a well-orderably separable Banach space, $K : X \to X$ is a compact operator, $\lambda \in \mathbb{K}$, and $\lambda \ne 0$, then $\lambda i_X - K$ is Fredholm and its index is $0$.
4. (Adjoints) If $X$ and $Y$ are well-orderably separable Banach spaces, then $T$ is Fredholm if and only if $T'$ is Fredholm, and then $\operatorname{ind}(T') = -\operatorname{ind}(T)$.
5. (Decomposition) Let $X$ be a well-orderably separable Banach space, $Y$ a Banach space, and $T$ Fredholm. There are a closed complement $X_0$ of $\operatorname{Ker} T$ and a closed complement $Y_0$ of $\operatorname{Ran} T$ whose dimension is $\dim_{\mathbb{K}} (Y/\operatorname{Ran} T)$. For every such $X_0$ the restriction $X_0 \to \operatorname{Ran} T$ of $T$ is a bijection whose inverse is a bounded operator. Moreover, $Y$ is well-orderably separable.
6. (Hilbert spaces) Let $X$ and $Y$ be Hilbert spaces and $T^*$ the Hilbert space adjoint. $T$ is Fredholm if and only if $\operatorname{Ran} T$ is closed and $\operatorname{Ker} T$ and $\operatorname{Ker} T^*$ are finite-dimensional, and then
   $$
   \begin{aligned}
   &\operatorname{ind}(T) = \dim_{\mathbb{K}} \operatorname{Ker} T \\
   &\qquad - \dim_{\mathbb{K}} \operatorname{Ker} T^*.
   \end{aligned}
   $$
   Well-orderable separability is not assumed.
7. (The separable case) If $X$ is separable in (1), (3), (5), and $X$ and $Y$ are separable in (4), the assumption of well-orderable separability need not be made.
:::

## 직관

방정식 $Tx = y$에는 두 가지 흠이 있을 수 있습니다. 해가 여럿일 수 있고, 해가 없는 $y$가 있을 수 있습니다. 앞의 흠은 핵의 차원으로, 뒤의 흠은 상의 여차원으로 셉니다. 프레드홀름 작용소는 두 흠이 모두 유한한 작용소입니다. 유한차원 조각만 떼어 놓으면 가역인 작용소라고 보아도 됩니다. (5)가 그 말입니다.

두 수를 따로 보면 작용소를 조금만 바꾸어도 변할 수 있습니다. $1$차원 공간에서 $0$을 곱하는 사상은 핵도 여차원도 $1$이지만, $0$을 아주 작은 수로 바꾸면 둘 다 $0$이 됩니다. 이 예에서 둘은 함께 줄었고 차이는 그대로입니다. 유한차원에서는 언제나 그렇습니다. (2)의 (ii)에 의해 지표는 작용소와 상관없이 $\dim_{\mathbb{K}} X - \dim_{\mathbb{K}} Y$이기 때문입니다. 그래서 차이를 지표라고 부르고 따로 봅니다.

상이 닫혀 있다는 조건은 보통 군더더기입니다. 정의역이 정렬 가분인 바나흐 공간이면 여차원이 유한한 상은 저절로 닫혀 있습니다. 정의에 넣어 둔 것은 그런 가정이 없는 공간에서도 이 말을 쓰기 위해서입니다.

## 증명

:::idea
(1)은 상의 여차원이 유한하면 상이 닫혀 있다는 것이고, (3)은 리스 이론, (4)는 닫힌 상 정리의 차원 관계이다. (5)는 핵과 상의 여공간을 하나씩 잡고 열린 사상 정리를 쓴다.
:::

:::hint
(4)에서 $\operatorname{Ker} T'$의 차원은 $Y/\operatorname{Ran} T$의 차원이고 $X'/\operatorname{Ran} T'$의 차원은 $\operatorname{Ker} T$의 차원이다.
:::

:::hint
(5)에서 $Y$가 정렬 가분임을 보이려면 $X \times Y_0$에서 $Y$로 가는 연속인 전사를 만들어라.
:::

:::proof
**(1).** 보완되는 부분공간의 (6)의 (ii)에 의해 $Y/\operatorname{Ran} T$가 유한차원이면 $\operatorname{Ran} T$는 닫힌집합이다.

**(2).** (i) 핵은 $\{0_X\}$이고 상은 $Y$이므로 두 차원은 $0$이다. (ii) 유한차원 부분공간은 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (3)에 의해 닫힌집합이고, 유한차원 공간의 부분공간과 몫은 유한차원이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)를 $T$와 몫사상 $Y \to Y/\operatorname{Ran} T$에 쓰면
$$
\begin{aligned}
\operatorname{ind}(T) &= (\dim_{\mathbb{K}} X - \dim_{\mathbb{K}} \operatorname{Ran} T) \\
&\quad - (\dim_{\mathbb{K}} Y - \dim_{\mathbb{K}} \operatorname{Ran} T)
\end{aligned}
$$
이다. (iii) $\operatorname{Ker} o = X$이고 $Y/\operatorname{Ran} o = Y/\{0_Y\}$은 $Y$와 동형이다. $\{0_Y\}$은 닫힌집합이다.

**(3).** [[riesz-theory-of-compact-operators|콤팩트 작용소의 리스 이론]]의 (1), (2), (6)에 의해 핵은 유한차원이고 상은 닫힌집합이며, 상의 여차원은 유한하고 핵의 차원과 같다.

**(4).** [[closed-range-theorem|닫힌 상 정리]]의 (1)에 의해 $\operatorname{Ran} T$가 닫힌집합인 것은 정확히 $\operatorname{Ran} T'$이 닫힌집합일 때이다. 두 상이 닫힌집합이면 같은 정리의 (2)의 (iii)에 의해 $Y/\operatorname{Ran} T$와 $\operatorname{Ker} T'$ 가운데 하나가 유한차원이면 다른 하나도 그렇고 차원이 같으며, $\operatorname{Ker} T$와 $X'/\operatorname{Ran} T'$도 그렇다. 따라서 $T$와 $T'$은 함께 프레드홀름이고
$$
\begin{aligned}
&\operatorname{ind}(T') = \dim_{\mathbb{K}} (Y/\operatorname{Ran} T) \\
&\qquad - \dim_{\mathbb{K}} \operatorname{Ker} T
\end{aligned}
$$
이다.

**(5).** $\operatorname{Ker} T$는 유한차원이므로 보완되는 부분공간의 (3)과 (1)의 (i)에 의해 닫힌 여공간을 갖는다. $\operatorname{Ran} T$는 닫힌집합이고 $Y/\operatorname{Ran} T$가 유한차원이므로 같은 항목의 (4)에 의해 그 차원의 닫힌 여공간 $Y_0$을 갖는다.

$X_0$이 $\operatorname{Ker} T$의 닫힌 여공간이라 하자. $T$를 제한한 $T_0 : X_0 \to \operatorname{Ran} T$는 $X_0 \cap \operatorname{Ker} T = \{0_X\}$이므로 단사이고, $X = \operatorname{Ker} T + X_0$이므로 전사이다. [[closed-sets-selection-theorem|닫힌집합에서 고르는 함수]]의 (4)에 의해 $X_0$은 정렬 가분인 바나흐 공간이고, 바나흐 공간의 (3)의 (i)에 의해 $\operatorname{Ran} T$는 바나흐 공간이다. [[three-principles-of-banach-spaces|세 원리의 정렬 가분 판]]의 (3)에 의해 $T_0^{-1}$은 유계 작용소이다.

$Y_0$은 유한차원이므로 가분이다([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (8)의 (i)). 정렬 가분 공간의 (1)의 (i)과 (4)에 의해 $X \times Y_0$은 정렬 가분이다. $(x, y)$를 $Tx + y$로 보내는 사상 $X \times Y_0 \to Y$는 연속이고 $Y = \operatorname{Ran} T + Y_0$이므로 전사이다. 정렬 가분 공간의 (3)의 (ii)에 의해 $Y$는 정렬 가분이다.

**(6).** 수반작용소의 (4)의 (i)에 의해 $\operatorname{Ker} T^* = (\operatorname{Ran} T)^\perp$이다. $\operatorname{Ran} T$가 닫힌집합이면 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (2)에 의해 $Y$는 $\operatorname{Ran} T$, $\operatorname{Ker} T^*$의 내부 직합이고, 내부 직합의 (5)에 의해 $Y/\operatorname{Ran} T$는 $\operatorname{Ker} T^*$와 동형이다. 따라서 한쪽이 유한차원이면 다른 쪽도 그렇고 차원이 같다.

**(7).** 정렬 가분 공간의 (1)의 (i)에 의해 가분인 공간은 정렬 가분이다.
:::

## 예시와 반례

:::example[한 점에서 $0$인 함수의 공간을 포함시키기]
$X = \{u \in C([0, 1], \mathbb{K}) : u(0) = 0\}$과 $Y = C([0, 1], \mathbb{K})$에 고른 노름을 주고, $T : X \to Y$를 포함이라 합시다. $T$는 단사이고 상은 $u(0) = 0$인 함수 전체로 닫혀 있습니다. 모든 연속함수는 그런 함수와 상수함수의 합으로 한 가지로 적히므로 여차원은 $1$입니다. 따라서 $T$는 프레드홀름이고 $\operatorname{ind}(T) = -1$입니다.
:::

:::example[좌표를 몇 개 잊는 작용소]
$\ell^1(\mathbb{N})$에서 $(x(1), x(2), x(3), \dots)$를 $(x(3), x(4), \dots)$로 보내는 작용소는 전사이고 핵은 $e_1$, $e_2$가 생성하는 $2$차원 공간입니다. 프레드홀름이고 지표는 $2$입니다. 쌍대작용소는 앞에 $0$을 두 개 붙이는 $\ell^\infty(\mathbb{N})$의 작용소로, 단사이고 여차원이 $2$이므로 지표는 $-2$입니다. $\ell^\infty(\mathbb{N})$은 가분이 아니지만 (4)는 쌍대공간에 아무것도 가정하지 않습니다.
:::

:::counterexample[상이 조밀하지만 프레드홀름이 아닌 작용소]
$\ell^2(\mathbb{N})$에서 $n$번째 좌표에 $1/n$을 곱하는 작용소 $A$는 단사이고 상은 조밀합니다. 그러나 상이 공간 전체가 아니므로 닫혀 있지 않습니다. $A$는 프레드홀름이 아닙니다. (1)에 의해 몫 $\ell^2(\mathbb{N})/\operatorname{Ran} A$는 무한차원입니다. 상의 폐포만 보면 흠이 없는 것 같지만 여차원은 상 자체로 셉니다.
:::

:::counterexample[무한차원 공간의 콤팩트 작용소]
$X$가 무한차원이고 정렬 가분인 바나흐 공간이면 콤팩트 작용소 $K : X \to X$는 프레드홀름이 아닙니다. 프레드홀름이면 (5)에 의해 $K$의 제한 $X_0 \to \operatorname{Ran} K$는 역이 유계인 전단사이고 콤팩트 작용소입니다. 그러면 $X_0$의 항등함수가 콤팩트 작용소이므로 $X_0$은 유한차원이고, $\operatorname{Ker} K$도 유한차원이므로 $X$가 유한차원이 됩니다.
:::

## 확인 질문

:::check[$X = \{0_X\}$이면 $T$는 언제 프레드홀름이고 지표는 얼마인가?]
$T$는 영사상이고 상은 $\{0_Y\}$입니다. $Y$가 유한차원일 때 프레드홀름이고 지표는 $-\dim_{\mathbb{K}} Y$입니다. $Y$도 영공간이면 지표는 $0$입니다.
:::

:::check[지표가 $0$이면 $T$는 단사인가?]
아닙니다. $\mathbb{K}^2$의 영사상은 지표가 $0$이지만 단사가 아닙니다. 다만 지표가 $0$이면 핵의 차원과 여차원이 같으므로, 단사인 것과 전사인 것이 같은 말이 됩니다.
:::
