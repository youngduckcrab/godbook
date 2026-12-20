---
title: Fⁿ 의 표준 쌍선형 형식
title_en: The Standard Bilinear Form on Fⁿ
aliases: [표준 쌍선형 형식, standard bilinear form, x · y]
kind: definition
field: information-theory
msc: ["94B05", "15A63"]
level: undergrad
summary: 유한체 F 위의 Fⁿ 에서 x · y = x₁y₁ + … + xₙyₙ 은 F 의 원소이고, 두 자리 모두에서 선형이며 대칭이다. 모든 y 와의 값이 0 인 x 는 0 뿐이지만, x ≠ 0 인데 x · x = 0 일 수 있다. 행렬 H 의 행과의 값이 Hx 의 좌표여서, 행렬의 핵은 행들과의 값이 모두 0 인 단어 전체이다.
requires: [set, function, cartesian-product, ring, field, finite-sums-in-a-ring, integers-modulo-n, hamming-weight, finite-integral-domain-is-a-field, vector-space-over-a-field, basis-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, block-code-and-minimum-distance]
sources:
  - ref: judson-abstract-algebra
    loc: "8.2절 Linear Codes 의 inner product 의 정의와 각주 8, p.99–100; Example 8.19, p.100; 8.6절 Exercise 24(p.112), 25(p.112)"
    checked: original
    note: "출처는 이진 n-튜플 x, y 를 열벡터로 보고 x · y = x₁y₁ + ⋯ + xₙyₙ 을 inner product 라 부르며, 이것을 행 행렬과 열 행렬의 곱 xᵗy 로도 적는다. 각주 8 은 이 장의 나머지에서 이진 n-튜플을 열벡터로 쓴다고 적는다. 이 항목은 같은 식을 아무 유한체 위에서 정의하되 '내적' 대신 '표준 쌍선형 형식' 이라 부른다. 선형대수 강의의 내적은 x ≠ 0 이면 ⟨x, x⟩ > 0 이기를 요구하는데, 이 형식은 (5)처럼 그렇지 않다. 출처는 정의 바로 뒤에 x = (011001)ᵗ, y = (110101)ᵗ 에서 x · y = 0 인 예를 들고, 예시 '두 이진 단어의 표준 쌍선형 형식' 은 그 예와 같은 x, y 를 쓴다. Example 8.19 는 n-튜플 x 의 1 의 개수가 짝수인 것이 정확히 x₁ + ⋯ + xₙ = 0 일 때라고 적고 짝수 패리티 검사를 x · 1 = xᵗ1 = 0 으로 적는다. 예시 '짝수 패리티 검사' 는 같은 계산이다. Exercise 24 는 He_i 가 H 의 i 번째 열임을 보이라고 하고, Exercise 25 는 이 형식으로 dual code 를 정의한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이다. $F^n$, 좌표 $x_i$, 합 $x + y$, 스칼라배 $\alpha x$, 영벡터 $0$, 정수배 $q \cdot x$는 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 것이고, $e_i$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이다. 합의 기호 $\sum$는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, 행렬, 행, 열, 곱 $Hx$, $HG$, 전치 $G^T$는 [[matrix-over-a-ring|환 위의 행렬]]과 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이며, $T_H$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다.

**표준 쌍선형 형식.** $F$가 유한체이고 $n$이 자연수라 하자. $x, y \in F^n$에 대하여 $F$의 원소
$$
x \cdot y = \sum_{i=1}^{n} x_i y_i = x_1 y_1 + \dots + x_n y_n
$$
을 정하고, $(x, y)$에서의 값이 $x \cdot y$인 함수 $F^n \times F^n \to F$를 **$F^n$의 표준 쌍선형 형식**(standard bilinear form on $F^n$)이라 한다. 오른쪽의 곱과 합은 체 $F$의 것이다. 두 자리가 모두 $F^n$의 원소인 $x \cdot y$는 정수 $q$와 $x \in F^n$의 정수배 $q \cdot x$와 다른 것이다.

다음이 성립한다. 아래에서 $F$는 유한체, $n$은 자연수, $x, x', y, y' \in F^n$, $\alpha \in F$이다.

1. (쌍선형이고 대칭이다)
   - (i) $x \cdot y = y \cdot x$이다.
   - (ii) $(x + x') \cdot y = x \cdot y + x' \cdot y$이고 $(\alpha x) \cdot y = \alpha(x \cdot y)$이다.
   - (iii) $x \cdot (y + y') = x \cdot y + x \cdot y'$이고 $x \cdot (\alpha y) = \alpha(x \cdot y)$이다.
   - (iv) $0 \cdot y = 0$이고 $x \cdot 0 = 0$이다. 앞의 $0$은 $F^n$의 영벡터, 뒤의 $0$은 $F$의 $0$이다.
   - (v) $y$를 하나 정하면 $x$에서의 값이 $x \cdot y$인 함수 $F^n \to F$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 뜻에서 선형사상이다($F$는 체 위의 벡터공간의 (3)의 (iv)에 의해 $F$ 위의 벡터공간이다).
2. (표준기저와의 값)
   - (i) $i \in \{1, \dots, n\}$이면 $x \cdot e_i = e_i \cdot x = x_i$이다.
   - (ii) 모든 $y \in F^n$에서 $x \cdot y = 0$이면 $x = 0$이다.
3. (행렬과 열의 곱) $m$이 자연수이고 $H \in M_{m \times n}(F)$의 $j$번째 행이 $\mathbf{r}_j$라 하자.
   - (i) 모든 $j \in \{1, \dots, m\}$에서 $Hx$의 $j$번째 좌표는 $\mathbf{r}_j \cdot x$이다.
   - (ii) $\operatorname{Ker} T_H = \{x \in F^n : \text{모든 } j \in \{1, \dots, m\}\text{에서 } \mathbf{r}_j \cdot x = 0\}$이다.
   - (iii) $k$가 자연수이고 $G \in M_{n \times k}(F)$의 $l$번째 열이 $\mathbf{g}_l$이면, 모든 $l \in \{1, \dots, k\}$에서 $G^T x$의 $l$번째 좌표는 $\mathbf{g}_l \cdot x$이다.
4. (행렬의 곱) $m$, $k$가 자연수이고 $H \in M_{m \times n}(F)$의 $j$번째 행이 $\mathbf{r}_j$, $G \in M_{n \times k}(F)$의 $l$번째 열이 $\mathbf{g}_l$이면, $HG$의 $(j, l)$ 성분은 $\mathbf{r}_j \cdot \mathbf{g}_l$이다. 따라서 $HG$가 영행렬인 것은 정확히 모든 $j$, $l$에서 $\mathbf{r}_j \cdot \mathbf{g}_l = 0$일 때이다.
5. (자기 자신과의 값) $x \ne 0$이면서 $x \cdot x = 0$일 수 있다. 예컨대 $F = \mathbb{Z}_2$이고 $n = 2$이면 $x = ([1], [1])$에서 $x \cdot x = [1] + [1] = [0]$이다.
:::

:::english
Finite fields are as in the entry on block codes. $F^n$, coordinates, sums, scalar multiples, the zero vector, integer multiples $q \cdot x$, $e_i$, the summation sign, matrices, rows, columns, products, transposes and $T_H$ are as in the corresponding entries.

**Standard bilinear form.** Let $F$ be a finite field and $n$ a natural number. For $x, y \in F^n$ put $x \cdot y = \sum_{i=1}^{n} x_i y_i \in F$. The function $F^n \times F^n \to F$ whose value at $(x, y)$ is $x \cdot y$ is called the **standard bilinear form on $F^n$**. It is different from the integer multiple $q \cdot x$ of $x \in F^n$ by an integer $q$.

Below $F$ is a finite field, $n$ a natural number, $x, x', y, y' \in F^n$ and $\alpha \in F$.

1. (Bilinear and symmetric) (i) $x \cdot y = y \cdot x$. (ii) $(x + x') \cdot y = x \cdot y + x' \cdot y$ and $(\alpha x) \cdot y = \alpha(x \cdot y)$. (iii) $x \cdot (y + y') = x \cdot y + x \cdot y'$ and $x \cdot (\alpha y) = \alpha(x \cdot y)$. (iv) $0 \cdot y = 0$ and $x \cdot 0 = 0$. (v) For fixed $y$, the function $F^n \to F$ with value $x \cdot y$ at $x$ is linear.
2. (Values on the standard basis) (i) $x \cdot e_i = e_i \cdot x = x_i$. (ii) If $x \cdot y = 0$ for all $y \in F^n$, then $x = 0$.
3. (Matrix times vector) Let $H \in M_{m \times n}(F)$ have $j$-th row $\mathbf{r}_j$. (i) The $j$-th coordinate of $Hx$ is $\mathbf{r}_j \cdot x$. (ii) $\operatorname{Ker} T_H = \{x \in F^n : \mathbf{r}_j \cdot x = 0 \text{ for all } j\}$. (iii) If $G \in M_{n \times k}(F)$ has $l$-th column $\mathbf{g}_l$, the $l$-th coordinate of $G^T x$ is $\mathbf{g}_l \cdot x$.
4. (Matrix product) If $H \in M_{m \times n}(F)$ has $j$-th row $\mathbf{r}_j$ and $G \in M_{n \times k}(F)$ has $l$-th column $\mathbf{g}_l$, the $(j, l)$ entry of $HG$ is $\mathbf{r}_j \cdot \mathbf{g}_l$. Hence $HG$ is the zero matrix exactly when $\mathbf{r}_j \cdot \mathbf{g}_l = 0$ for all $j$, $l$.
5. (A vector with itself) It can happen that $x \ne 0$ and $x \cdot x = 0$; for example $x = ([1], [1])$ in $\mathbb{Z}_2^2$.
:::

## 직관

$x \cdot y$는 실수의 표준내적 $\langle x, y \rangle$과 같은 식이지만, 곱과 합을 유한체 $F$에서 계산합니다. 그래서 값은 실수가 아니라 $F$의 원소이고, 크기를 잴 수 없습니다. $\mathbb{Z}_2$에서 $x \cdot x$는 $x$의 $0$이 아닌 좌표의 개수의 홀짝일 뿐이어서, 두 좌표가 $1$인 단어는 $0$이 아닌데도 자기 자신과의 값이 $0$입니다((5)). 실수의 표준내적이 갖는 "$\langle x, x \rangle > 0$"이 없으므로 이 강의는 이것을 내적이라 부르지 않습니다.

그래도 쌍선형과 대칭은 그대로이고, 무엇보다 (2)의 (ii)가 성립합니다. 모든 $y$와의 값이 $0$인 $x$는 $0$뿐이라는 것인데, 표준기저 $e_i$와의 값이 좌표 $x_i$이기 때문입니다. 다음 항목의 쌍대 부호에서 차원을 세는 데 이 사실이 쓰입니다.

(3)과 (4)는 행렬의 곱을 이 형식으로 다시 읽은 것입니다. $Hx$의 좌표는 $H$의 행과 $x$의 값이므로, $Hx = 0$은 "$x$가 $H$의 모든 행과의 값이 $0$"이라는 말입니다. 검사 행렬로 부호어를 알아보는 것이 바로 이 계산입니다.

## 증명

:::idea
모두 좌표마다의 계산이다. 좌표의 합과 곱을 체 $F$의 계산 법칙과 유한 합의 성질로 옮긴다.
:::

:::proof
**(1)의 증명.** [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (ii)에 의해 $(x + x')_i = x_i + x'_i$이고 $(\alpha x)_i = \alpha x_i$이다.

(i): 체의 곱셈은 교환법칙을 만족하므로 각 $i$에서 $x_i y_i = y_i x_i$이고, [[finite-sums-in-a-ring|환의 유한 합]]의 (3)에 의해 두 합이 같다.

(ii): 분배법칙에 의해 $(x_i + x'_i) y_i = x_i y_i + x'_i y_i$이므로, 유한 합의 (3)과 (6)의 (i)에 의해 $(x + x') \cdot y = x \cdot y + x' \cdot y$이다. 결합법칙에 의해 $(\alpha x_i) y_i = \alpha(x_i y_i)$이므로, 유한 합의 (3)과 (9)에 의해 $(\alpha x) \cdot y = \sum_{i=1}^{n} \alpha(x_i y_i) = \alpha \sum_{i=1}^{n} x_i y_i$이다.

(iii): (i)과 (ii)에서 따른다.

(iv): (ii)에서 $\alpha = 0$이고 $x$를 아무 원소로 두면 체 위의 벡터공간의 (1)의 (i)에 의해 $0x = 0$이므로 $0 \cdot y = 0(x \cdot y) = 0$이다. 둘째 등식은 (i)에서 따른다.

(v): (ii)가 선형사상의 두 조건이다.

**(2)의 증명.** (i): [[matrix-over-a-ring|환 위의 행렬]]의 정의에 의해 $e_i$의 $i$번째 좌표는 $1$이고 나머지 좌표는 $0$이다. 그래서 $k \ne i$이면 $x_k (e_i)_k = 0$이고 $x_i (e_i)_i = x_i$이므로, 유한 합의 (6)의 (v)에 의해 $x \cdot e_i = x_i$이다. $e_i \cdot x = x_i$는 (1)의 (i)에서 따른다.

(ii): 모든 $i$에서 $x_i = x \cdot e_i = 0$이므로 체 위의 벡터공간의 (3)의 (i)에 의해 $x = 0$이다.

**(3)의 증명.** (i): $H$의 $(j, i)$ 성분을 $h_{j,i}$라 하면 환 위의 행렬의 정의에 의해 $\mathbf{r}_j$의 $i$번째 좌표는 $h_{j,i}$이다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의에 의해 $(Hx)_j = \sum_{i=1}^{n} h_{j,i} x_i = \mathbf{r}_j \cdot x$이다.

(ii): [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (ii)에 의해 $\operatorname{Ker} T_H = \{x \in F^n : Hx = 0\}$이고, 체 위의 벡터공간의 (3)의 (i)에 의해 $Hx = 0$인 것은 정확히 모든 좌표가 $0$일 때이다. 여기에 (i)을 쓴다.

(iii): 환 위의 행렬의 곱과 전치의 (5)의 (ii)에 의해 $G^T$의 $l$번째 행은 $\mathbf{g}_l$이고, (i)을 $G^T$에 쓴다.

**(4)의 증명.** $G$의 $(i, l)$ 성분을 $g_{i,l}$이라 하면 $\mathbf{g}_l$의 $i$번째 좌표는 $g_{i,l}$이다. 행렬의 곱의 정의에 의해 $(HG)_{j,l} = \sum_{i=1}^{n} h_{j,i} g_{i,l} = \mathbf{r}_j \cdot \mathbf{g}_l$이다. 환 위의 행렬의 (2)의 (ii)에 의해 $HG$가 영행렬인 것은 정확히 모든 성분이 $0$일 때이다.

**(5)의 증명.** [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)과 [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $\mathbb{Z}_2$는 유한체이다. $x = ([1], [1])$은 $0$이 아니고, 법 n의 정수의 (2)에 의해 $x \cdot x = [1][1] + [1][1] = [1] + [1] = [2] = [0]$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[두 이진 단어의 표준 쌍선형 형식]
$F = \mathbb{Z}_2$, $n = 6$에서 $x = 011001$, $y = 110101$이면 좌표마다의 곱은 $0, 1, 0, 0, 0, 1$이므로
$$
x \cdot y = 0 + 1 + 0 + 0 + 0 + 1 = 0
$$
입니다. 두 단어 모두 $0$이 아니지만 값은 $0$입니다.
:::

:::example[짝수 패리티 검사]
$F = \mathbb{Z}_2$에서 모든 좌표가 $1$인 단어를 $\mathbf{1} \in F^n$이라 하면 $x \cdot \mathbf{1} = x_1 + \dots + x_n$입니다. [[hamming-weight|해밍 무게]]의 (6)에 의해 $x$의 좌표 가운데 $1$인 것은 $\operatorname{wt}(x)$개이고 나머지는 $0$이므로, 이 합은 $[1]$을 $\operatorname{wt}(x)$번 더한 $[\operatorname{wt}(x)]$입니다. 따라서 $x \cdot \mathbf{1} = 0$인 것은 정확히 $\operatorname{wt}(x)$가 짝수일 때입니다. (3)의 (ii)에 의해 $\mathbf{1}$을 유일한 행으로 갖는 $1 \times n$ 행렬 $H$의 핵은 해밍 무게가 짝수인 단어 전체입니다.
:::

:::counterexample[원소가 셋인 체에서 자기 자신과의 값이 0인 단어]
$F = \mathbb{Z}_3$, $n = 3$에서 $x = 111$이면 $x \cdot x = 1 + 1 + 1 = 3 = 0$입니다. 원소가 둘인 체가 아니어도, $x \ne 0$이면서 $x \cdot x = 0$일 수 있습니다. 실수의 표준내적의 성질 "$x \ne 0$이면 $\langle x, x \rangle > 0$"에 해당하는 것이 이 형식에는 없습니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_5$, $n = 3$에서 $x = 123$, $y = 412$이면 $x \cdot y$는 무엇인가?]
좌표마다의 곱이 $4$, $2$, $6$이므로 합은 $4 + 2 + 6 = 12$이고, $\mathbb{Z}_5$에서 $12 = 2$이므로 $x \cdot y = 2$입니다.
:::

:::check[$F^n$에서 모든 $y$와의 값이 $0$인 $x$를 찾으려면 몇 개의 $y$를 보면 충분한가?]
$n$개면 됩니다. (2)의 (i)에 의해 $x \cdot e_i = x_i$이므로 $e_1, \dots, e_n$과의 값이 모두 $0$이면 $x = 0$입니다.
:::
