---
title: 쌍대 부호
title_en: Dual Code
aliases: [쌍대 부호의 차원, 자기 쌍대 부호, dual code, self-dual code, C^⊥]
kind: theorem
proof: full
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 선형 부호 C 의 쌍대 부호 C^⊥ 는 C 의 모든 부호어와의 표준 쌍선형 형식의 값이 0 인 단어 전체이다. C^⊥ 는 선형 부호이고 C 의 차원이 k 이면 그 차원은 n − k 이며, (C^⊥)^⊥ = C 이다. C 와 C^⊥ 가 0 이 아닌 부호어를 함께 가질 수도 있다.
requires: [set, subset, set-operations, field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, rank-of-transpose-over-a-field, block-code-and-minimum-distance, linear-code, generator-matrix, standard-bilinear-form-on-fn]
sources:
  - ref: judson-abstract-algebra
    loc: "8.6절 Exercise 25, p.112; 8.2절 Example 8.20, p.100"
    checked: original
    note: "출처 Exercise 25 는 이진 (n, k)-선형 부호 C 의 dual 또는 orthogonal code 를 C^⊥ = {x ∈ ℤ₂ⁿ : x · y = 0 for all y ∈ C} 로 정의하고, (a) 주어진 행렬로 정한 선형 부호의 C^⊥ 를 구하고, (b) C^⊥ 가 (n, n − k)-선형 부호임을 보이고, (c) C 와 C^⊥ 의 standard generator matrix 와 parity-check matrix 를 구하고 일반적으로 어떻게 되는지 추측해 증명하라고 한다. 이 항목은 이것을 아무 유한체 위로 넓혀 (1), (3)으로 진술하고 증명한다. 이름은 '쌍대 부호' 만 쓴다. (3)의 증명은 생성 행렬 G 로 C^⊥ 를 T_{Gᵀ} 의 핵으로 적고, 체 위의 행렬과 전치의 계수의 (2)의 (ii)를 쓴다. (4)의 (C^⊥)^⊥ = C 와 (6)의 자기 쌍대 부호는 출처 8장에 없고, 8.6절의 연습문제 1–26 을 처음부터 읽었고, 검색어 'dual', 'orthogonal', '⊥', 'self-dual' 로 8장 전체를 찾았을 때 나온 것은 Exercise 25 뿐이었다. 예시 '부호어가 넷인 이진 선형 부호의 쌍대 부호' 의 C 는 Example 8.20 의 행렬 H 의 null space 이고, 그 예시의 C^⊥ 는 H 의 세 행이 생성하는 부호이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
선형 부호, 그 차원, 이진 선형 부호는 [[linear-code|선형 부호]]의 것이고, 생성 행렬은 [[generator-matrix|생성 행렬]]의 것이며, $x \cdot y$는 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 것이다. 생성 $\operatorname{span}_F$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것, $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것, 전치 $G^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것, $\operatorname{Ker}$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다.

**쌍대 부호.** $F$가 유한체, $n$이 자연수이고 $C$가 $F$ 위의 길이 $n$인 선형 부호라 하자.
$$
\begin{aligned}
C^{\perp} = \{x \in F^n :{} & \text{모든 } c \in C\text{에서} \\
& x \cdot c = 0\}
\end{aligned}
$$
을 $C$의 **쌍대 부호**(dual code)라 한다. $C^{\perp} = C$인 선형 부호 $C$를 **자기 쌍대 부호**(self-dual code)라 한다.

다음이 성립한다. 아래에서 $F$는 유한체, $n$은 자연수, $C$와 $D$는 $F$ 위의 길이 $n$인 선형 부호이고 $k = \dim_F C$이다.

1. (선형 부호이다) $C^{\perp}$는 $F$ 위의 길이 $n$인 선형 부호이다.
2. (생성하는 열로 판정하기)
   - (i) $r$이 자연수이고 $C = \operatorname{span}_F(v_1, \dots, v_r)$이면 $C^{\perp} = \{x \in F^n : \text{모든 } l \in \{1, \dots, r\}\text{에서 } x \cdot v_l = 0\}$이다.
   - (ii) $k \ge 1$이고 $G$가 $C$의 생성 행렬이면 $C^{\perp} = \operatorname{Ker} T_{G^T} = \{x \in F^n : G^T x = 0\}$이다.
   - (iii) $\{0\}^{\perp} = F^n$이고 $(F^n)^{\perp} = \{0\}$이다.
3. (차원) $C^{\perp}$의 차원은 $n - k$이다. 따라서 $|C^{\perp}| = q^{n-k}$이고 $|C| \cdot |C^{\perp}| = q^n$이다. 여기서 $q = |F|$이다.
4. (두 번 취하기) $(C^{\perp})^{\perp} = C$이다.
5. (포함을 뒤집는다) $C \subseteq D$이면 $D^{\perp} \subseteq C^{\perp}$이다. $C^{\perp} = D^{\perp}$이면 $C = D$이다.
6. (자기 쌍대 부호의 길이) $C$가 자기 쌍대 부호이면 $n = 2k$이다. 또 $C \subseteq C^{\perp}$이고 $n = 2k$이면 $C$는 자기 쌍대 부호이다.
:::

:::english
Linear codes, their dimension, generator matrices and $x \cdot y$ are as in the corresponding entries.

**Dual code.** Let $F$ be a finite field, $n$ a natural number and $C$ a linear code of length $n$ over $F$. The set $C^{\perp} = \{x \in F^n : x \cdot c = 0 \text{ for all } c \in C\}$ is called the **dual code** of $C$. A linear code with $C^{\perp} = C$ is called **self-dual**.

Below $C$, $D$ are linear codes of length $n$ over a finite field $F$ and $k = \dim_F C$.

1. (It is a linear code) $C^{\perp}$ is a linear code of length $n$ over $F$.
2. (Testing against spanning sequences) (i) If $C = \operatorname{span}_F(v_1, \dots, v_r)$, then $C^{\perp} = \{x : x \cdot v_l = 0 \text{ for all } l\}$. (ii) If $k \ge 1$ and $G$ is a generator matrix of $C$, then $C^{\perp} = \operatorname{Ker} T_{G^T}$. (iii) $\{0\}^{\perp} = F^n$ and $(F^n)^{\perp} = \{0\}$.
3. (Dimension) $C^{\perp}$ has dimension $n - k$; hence $|C^{\perp}| = q^{n-k}$ and $|C| \cdot |C^{\perp}| = q^n$, where $q = |F|$.
4. (Taking it twice) $(C^{\perp})^{\perp} = C$.
5. (Reverses inclusion) If $C \subseteq D$ then $D^{\perp} \subseteq C^{\perp}$. If $C^{\perp} = D^{\perp}$ then $C = D$.
6. (Length of a self-dual code) If $C$ is self-dual then $n = 2k$. Conversely, if $C \subseteq C^{\perp}$ and $n = 2k$, then $C$ is self-dual.
:::

## 직관

쌍대 부호는 "$C$의 모든 부호어와의 값이 $0$인 단어"의 모임입니다. 그런 조건을 모든 부호어에 대해 확인할 필요는 없고, $C$를 생성하는 단어 몇 개에 대해서만 확인하면 됩니다((2)). 생성 행렬 $G$의 열이 바로 그런 단어이므로, $C^{\perp}$는 $G^T x = 0$이라는 일차연립방정식의 해 전체입니다. 미지수는 $n$개, 식은 일차독립인 $k$개이므로 해 공간의 차원은 $n - k$입니다((3)).

실수의 직교 여공간과 닮았지만 다른 점이 있습니다. 표준 쌍선형 형식에서는 $x \ne 0$인데 $x \cdot x = 0$일 수 있으므로, $C$와 $C^{\perp}$가 $0$이 아닌 부호어를 함께 가질 수 있고, 아예 $C = C^{\perp}$일 수도 있습니다(자기 쌍대 부호). 그래도 차원은 늘 $k + (n - k) = n$으로 맞고, 두 번 취하면 처음으로 돌아옵니다((4)). 이 두 사실은 차원의 셈과 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 (2)의 (ii)에서 나오며, 크기의 양수성은 쓰지 않습니다.

## 증명

:::idea
(2)의 (i)은 쌍선형성이다. (3)은 $C^{\perp}$를 $T_{G^T}$의 핵으로 적고 전치의 계수를 쓴다. (4)는 $C \subseteq (C^{\perp})^{\perp}$와 두 쪽의 차원이 같다는 것으로 한다.
:::

:::proof
**(2)의 (i).** $x \in C^{\perp}$이면 각 $v_l \in C$이므로 $x \cdot v_l = 0$이다. 거꾸로 모든 $l$에서 $x \cdot v_l = 0$이라 하자. [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 (1)의 (i), (v)에 의해 $c$에서의 값이 $x \cdot c = c \cdot x$인 함수 $F^n \to F$는 선형사상이다. $c \in C$이면 $c = \sum_{l=1}^{r} \alpha_l v_l$인 스칼라 $\alpha_l$이 있고, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $x \cdot c = \sum_{l=1}^{r} \alpha_l (x \cdot v_l) = 0$이다. 따라서 $x \in C^{\perp}$이다.

**(2)의 (ii).** $G$의 $l$번째 열을 $\mathbf{g}_l$이라 하면 생성 행렬의 정의에 의해 $C = \operatorname{span}_F(\mathbf{g}_1, \dots, \mathbf{g}_k)$이다. (i)에 의해 $x \in C^{\perp}$인 것은 정확히 모든 $l$에서 $x \cdot \mathbf{g}_l = 0$일 때이고, 표준 쌍선형 형식의 (1)의 (i)과 (3)의 (iii)에 의해 이것은 $G^T x$의 모든 좌표가 $0$이라는 것, 곧 $G^T x = 0$이라는 것이다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (ii)에 의해 이것은 $x \in \operatorname{Ker} T_{G^T}$와 같다.

**(2)의 (iii).** 표준 쌍선형 형식의 (1)의 (iv)에 의해 모든 $x$에서 $x \cdot 0 = 0$이므로 $\{0\}^{\perp} = F^n$이다. $x \in (F^n)^{\perp}$이면 모든 $y \in F^n$에서 $x \cdot y = 0$이므로 표준 쌍선형 형식의 (2)의 (ii)에 의해 $x = 0$이다. 거꾸로 $0 \in (F^n)^{\perp}$이다.

**(1).** $k = 0$이면 [[linear-code|선형 부호]]의 (1)의 (ii)에 의해 $C = \{0\}$이고, (2)의 (iii)과 선형 부호의 (4)에 의해 $C^{\perp} = F^n$은 선형 부호이다. $k \ge 1$이면 [[generator-matrix|생성 행렬]]의 (3)에 의해 생성 행렬 $G \in M_{n \times k}(F)$가 있고, $G^T \in M_{k \times n}(F)$이므로 (2)의 (ii)와 선형 부호의 (2)의 (i)에 의해 $C^{\perp}$는 선형 부호이다.

**(3).** $k = 0$이면 $C^{\perp} = F^n$의 차원은 $n = n - 0$이다. $k \ge 1$이면 생성 행렬 $G$에 대하여 생성 행렬의 (1)에 의해 $\operatorname{rank} G = k$이다. [[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (2)의 (ii)를 $A = G$($m$을 $n$으로, $n$을 $k$로 둔 것)에 쓰면 $\operatorname{nullity} T_{G^T} + k = n$이다. (2)의 (ii)에 의해 $\dim_F C^{\perp} = \operatorname{nullity} T_{G^T} = n - k$이다. $|C^{\perp}| = q^{n-k}$와 $|C| = q^k$는 선형 부호의 (1)의 (iii)이다.

**(4).** $c \in C$이고 $x \in C^{\perp}$이면 표준 쌍선형 형식의 (1)의 (i)에 의해 $c \cdot x = x \cdot c = 0$이므로 $c \in (C^{\perp})^{\perp}$이다. 따라서 $C \subseteq (C^{\perp})^{\perp}$이다. (3)을 두 번 쓰면 $(C^{\perp})^{\perp}$의 차원은 $n - (n - k) = k$로 $C$의 차원과 같다. 둘 다 $F^n$의 부분공간이므로 [[basis-extension-over-a-field|체 위의 기저 늘리기]]의 (5)에 의해 $C = (C^{\perp})^{\perp}$이다.

**(5).** $x \in D^{\perp}$이고 $c \in C$이면 $c \in D$이므로 $x \cdot c = 0$이고, $x \in C^{\perp}$이다. $C^{\perp} = D^{\perp}$이면 (4)에 의해 $C = (C^{\perp})^{\perp} = (D^{\perp})^{\perp} = D$이다.

**(6).** $C = C^{\perp}$이면 (3)에 의해 $k = n - k$이므로 $n = 2k$이다. 거꾸로 $C \subseteq C^{\perp}$이고 $n = 2k$이면 (3)에 의해 $C^{\perp}$의 차원은 $n - k = k$로 $C$의 것과 같고, 체 위의 기저 늘리기의 (5)에 의해 $C = C^{\perp}$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[부호어가 넷인 이진 선형 부호의 쌍대 부호]
$F = \mathbb{Z}_2$, $n = 5$에서 $C = \{00000, 01011, 10101, 11110\}$은 $01011$과 $10101$이 생성하는 차원 $2$인 선형 부호입니다. (2)의 (i)에 의해 $C^{\perp}$는
$$
\begin{aligned}
x_2 + x_4 + x_5 &= 0, \\
x_1 + x_3 + x_5 &= 0
\end{aligned}
$$
를 만족하는 $x$ 전체이고, (3)에 의해 차원은 $5 - 2 = 3$, 부호어는 $8$개입니다:
$$
\begin{aligned}
C^{\perp} = \{&00000, 00111, 01010, 01101, \\
&10011, 10100, 11001, 11110\}.
\end{aligned}
$$
$|C| \cdot |C^{\perp}| = 4 \cdot 8 = 32 = 2^5$입니다.
:::

:::example[원소가 셋인 체 위의 자기 쌍대 부호]
$F = \mathbb{Z}_3$, $n = 4$에서 $g_1 = 1011$, $g_2 = 0112$가 생성하는 차원 $2$인 선형 부호 $C$를 봅시다.
$$
\begin{aligned}
g_1 \cdot g_1 &= 1 + 0 + 1 + 1 = 3 = 0, \\
g_2 \cdot g_2 &= 0 + 1 + 1 + 4 = 6 = 0, \\
g_1 \cdot g_2 &= 0 + 0 + 1 + 2 = 3 = 0
\end{aligned}
$$
이므로 (2)의 (i)에 의해 $g_1, g_2 \in C^{\perp}$이고, $C^{\perp}$는 부분공간이므로 $C \subseteq C^{\perp}$입니다. $n = 4 = 2 \cdot 2$이므로 (6)에 의해 $C$는 자기 쌍대 부호입니다.
:::

:::counterexample[0이 아닌 부호어를 쌍대 부호와 함께 갖는 이진 선형 부호]
첫 예시의 $C$와 $C^{\perp}$는 둘 다 $11110$을 가집니다. 실수의 직교 여공간 $W^{\perp}$에서는 늘 $W \cap W^{\perp} = \{0\}$이지만, 쌍대 부호에서는 $C \cap C^{\perp}$가 $\{0\}$이 아닐 수 있습니다. $11110 \cdot 11110 = 1 + 1 + 1 + 1 + 0 = 0$이기 때문입니다. 이 예에서 $C \cap C^{\perp} = \{00000, 11110\}$입니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_5$ 위의 길이 $7$인 선형 부호 $C$의 부호어가 $125$개이면 $C^{\perp}$의 부호어는 몇 개인가?]
$125 = 5^3$이므로 $C$의 차원은 $3$이고, (3)에 의해 $C^{\perp}$의 차원은 $4$, 부호어는 $5^4 = 625$개입니다.
:::

:::check[길이가 홀수인 자기 쌍대 부호가 있는가?]
없습니다. (6)에 의해 자기 쌍대 부호의 길이는 $2k$로 짝수입니다.
:::
