---
title: 선형 음함수 정리
title_en: Linear Implicit Function Theorem
aliases: [음함수 정리의 선형판, 선형 연립방정식을 일부 변수에 대해 풀기, linear version of the implicit function theorem]
kind: theorem
field: real-analysis
msc: ["15A06", "26B10"]
level: undergrad
summary: "선형사상 A : ℝⁿ⁺ᵐ → ℝᵐ 을 앞 n 개 성분에 작용하는 부분 A_x 와 뒤 m 개 성분에 작용하는 부분 A_y 로 나누면 A(x ⌢ y) = A_x x + A_y y 이다. A_y 가 가역이면 A(x ⌢ y) = 0 인 y 는 x 마다 하나뿐이고 y = −A_y⁻¹A_x x 이다. h ⌢ k 를 h ⌢ A(h ⌢ k) 로 보내는 선형사상은 정확히 A_y 가 가역일 때 가역이다."
requires: [function, injective-surjective-bijective, inverse-function, real-number-arithmetic, vector-space, vector-space-basic-properties, linear-map, linear-map-examples, linear-maps-form-a-vector-space, composition-of-linear-maps, isomorphism, standard-basis, matrix, matrix-vector-product, matrix-of-a-linear-map, rn-identifications-and-concatenation, invertible-linear-maps]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.5절 Inverse and implicit function theorems, 8.5.1소절 Implicit function theorem, 표기 문단과 Proposition 8.5.5, 그 뒤 문단 (p.55); Theorem 8.5.6 의 증명 (p.56); 8.5.1소절 둘째 문단 (p.54)"
    checked: original
    note: "출처는 (x, y) ∈ ℝⁿ⁺ᵐ 을 좌표 (x₁, …, xₙ, y₁, …, yₘ) 로 쓰고 A ∈ L(ℝⁿ⁺ᵐ, ℝᵐ) 을 블록 [A_x A_y] 로 적어 A(x, y) = A_x x + A_y y, A_x ∈ L(ℝⁿ, ℝᵐ), A_y ∈ L(ℝᵐ) 이라 한다(p.55). 이 사이트는 ℝⁿ⁺ᵐ 의 원소를 순서쌍으로 보지 않으므로 이어 붙인 벡터 x ⌢ y 로 쓰고, A_x 와 A_y 를 h ⌢ 0, 0 ⌢ k 에서의 값으로 정의한 뒤 (1)에서 그 식과 열의 관계를 증명한다. 출처 Proposition 8.5.5(p.55)는 A_y 가 가역이고 B = −(A_y)⁻¹A_x 이면 0 = A(x, Bx) 이고 y = Bx 가 A(x, y) = 0 인 유일한 y 라는 것으로 (2)와 같은 진술이다. 출처는 증명을 'immediate' 라 하여 A_x x + A_y y = 0 을 풀어 y = Bx 를 얻는다고 적는다. 그 뒤 문단은 'complete the basis' 라 하여 (x, y) 를 (x, A_x x + A_y y) 로 보내는 연산자가 가역이고 B 를 그 역에서 읽을 수 있다고 적는다. (3)의 Â 가 그 연산자이다. 출처 Theorem 8.5.6 의 증명(p.56)은 같은 꼴의 도함수가 (h, k) 를 (h, A_x h + A_y k) 로 보낸다는 것을 구하고 'If (h, A_x h + A_y k) = (0, 0), then h = 0, and so A_y k = 0. As A_y is one-to-one, k = 0' 으로 단사이므로 가역이라고 보이는데, 이것이 (3)의 'A_y 가 가역이면 Â 가 가역' 방향이다. 이 항목은 그 방향을 Â 의 역을 식으로 적어 보인다. 거꾸로 'Â 가 가역이면 A_y 가 가역' 방향과 (4)는 출처 8.5절에 명제로 없다(검색어 'A y', 'not invertible', 'complete the basis', 'block matrix', 'singular' 로 책 전체를 찾고, 연습문제 8.5.1–8.5.11 을 읽었다). 반례 '뒤 두 열이 비례하는 2 × 3 행렬'에서 해가 없는 x 가 있는 것은 출처 8.5.1소절 둘째 문단(p.54)의 'there is generally no solution when f(x, y) does not actually depend on y' 와 같은 현상을, y 에 의존하지만 A_y 가 가역이 아닌 선형사상에서 보인 것이다. 확인 질문 '$n = m = 1$이고 $[A]$가 성분이 $a$, $b$인 $1 \\times 2$ 행렬일 때, $A(x \\frown y) = 0_{\\mathbb{R}^1}$을 $y$에 대해 풀 수 있는 조건과 그 답은?'의 조건 b ≠ 0 은 출처 p.55 의 'If n = m = 1, the condition is ∂f/∂y(p, q) ≠ 0' 을 선형사상에서 본 것과 같다. 확인 질문 '예시의 $A$로 만든 $\\widehat{A}$에 대하여 $\\widehat{A}z$가 $\\mathbb{R}^3$의 $e_1$인 $z$는?'은 출처 p.55 의 'the map B can be read off from the inverse' 를 예시의 A 에서 해 본 것과 같은 발상이다."
  - ref: trench-real-analysis
    loc: "6.4 The Implicit Function Theorem, 절 첫머리의 선형 연립방정식 (6.4.1), (6.4.2), trench_real_analysis.tex:29895–29945; 정리 6.4.1 앞 문단, tex:30042–30048; 연습문제 6.4.1, 6.4.3, tex:30867–30901, 30912–30932"
    checked: original
    note: "출처는 6.4절 첫머리(tex:29895–29945)에서 m 개의 식과 m + n 개의 미지수의 선형 연립방정식을 AX + BU = 0 으로 쓰고, 정사각행렬 B 가 nonsingular 이면 U = −B⁻¹AX 로 U 가 X 의 함수로 정해진다고 적는다. 출처의 A 는 X 의 계수행렬, B 는 U 의 계수행렬로 이 항목의 [A_x], [A_y] 에 해당한다(이 항목의 B 와 글자가 다르다). tex:30042–30048 은 그 선형 변환에서 F_X = A, F_U = B 라 적는다. 연습문제 6.4.1 의 (a), (b), (d)(tex:30867–30901)는 선형 연립방정식을 U 에 대해 푸는 문제이고, 예시 '미지수 하나로 나머지 둘을 푸는 연립방정식'은 같은 종류의 물음이다. 반례 '뒤 두 열이 비례하는 2 × 3 행렬'은 출처 연습문제 6.4.3 의 (c)(tex:30912–30932: F_U 가 singular 이고 F = 0 이 U 를 X 의 함수로 정하지 않는 예를 들라)를 선형사상에서 본 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Lebl 8.5.1소절 원문 대조, 예의 행렬식 재계산). 자기 검토에서 A_y 가 가역이 아닐 때 거짓이던 직관 문장 1건과 설명 문장 5건, 메모 2건을 고쳤다."
added: 2026-12-02
---

:::statement
$m$, $n$은 자연수이다. 선형사상은 [[linear-map]]의 것이고, $L(\mathbb{R}^n, \mathbb{R}^m)$과 그 덧셈, 스칼라배는 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 것이며, 합성은 [[composition-of-linear-maps|선형사상의 합성]]의 것이다. $L(\mathbb{R}^m, \mathbb{R}^m)$의 원소의 가역과 역 $T^{-1}$은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이고, $\mathbb{R}^{n+m}$에서 $\mathbb{R}^{n+m}$으로의 선형사상에도 같은 정의를 쓴다. 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 것이고, 선형사상의 행렬 $[T]$와 그 열은 [[matrix-of-a-linear-map|선형사상의 행렬]]의 것이다. 아래에서 $A \in L(\mathbb{R}^{n+m}, \mathbb{R}^m)$이다.

**두 부분.** $h \in \mathbb{R}^n$에서의 값이 $A(h \frown 0_{\mathbb{R}^m})$인 함수를 $A_x : \mathbb{R}^n \to \mathbb{R}^m$으로, $k \in \mathbb{R}^m$에서의 값이 $A(0_{\mathbb{R}^n} \frown k)$인 함수를 $A_y : \mathbb{R}^m \to \mathbb{R}^m$으로 쓴다. 아래첨자 $x$, $y$는 두 함수의 이름표이고 변수가 아니다.

1. (나누기) $A_x \in L(\mathbb{R}^n, \mathbb{R}^m)$이고 $A_y \in L(\mathbb{R}^m, \mathbb{R}^m)$이며, 모든 $h \in \mathbb{R}^n$, $k \in \mathbb{R}^m$에서 $A(h \frown k) = A_x h + A_y k$이다. $j \in \{1, \dots, n\}$이면 $[A_x]$의 $j$번째 열은 $[A]$의 $j$번째 열이고, $j \in \{1, \dots, m\}$이면 $[A_y]$의 $j$번째 열은 $[A]$의 $n + j$번째 열이다.
2. (풀기) $A_y$가 가역이라 하고 $B = (-1)(A_y^{-1} \circ A_x)$로 두자. 그러면 $B \in L(\mathbb{R}^n, \mathbb{R}^m)$이고, $x \in \mathbb{R}^n$과 $y \in \mathbb{R}^m$에 대하여 $A(x \frown y) = 0_{\mathbb{R}^m}$인 것은 정확히 $y = Bx$일 때이다. 따라서 모든 $x \in \mathbb{R}^n$에서 $A(x \frown Bx) = 0_{\mathbb{R}^m}$이고, $A(x \frown y) = 0_{\mathbb{R}^m}$인 $y \in \mathbb{R}^m$은 $x$마다 정확히 하나이다.
3. (이어 붙여 정사각으로) $\mathbb{R}^{n+m}$의 모든 원소는 $h \in \mathbb{R}^n$, $k \in \mathbb{R}^m$에 대하여 $h \frown k$의 꼴로 하나뿐이므로, $h \frown k$에서의 값이 $h \frown A(h \frown k)$인 함수 $\widehat{A} : \mathbb{R}^{n+m} \to \mathbb{R}^{n+m}$이 있다. $\widehat{A} \in L(\mathbb{R}^{n+m}, \mathbb{R}^{n+m})$이고, 모든 $h$, $k$에서 $\widehat{A}(h \frown k) = h \frown (A_x h + A_y k)$이다. $\widehat{A}$가 가역인 것은 정확히 $A_y$가 가역일 때이다. 이때 모든 $u \in \mathbb{R}^n$, $v \in \mathbb{R}^m$에서
   $$
   \begin{aligned}
   &\widehat{A}^{-1}(u \frown v) \\
   &\quad = u \frown A_y^{-1}(v - A_x u)
   \end{aligned}
   $$
   이다.
4. ($A_y$가 가역이 아닐 때) $A_y$가 가역이 아니면 $k \ne 0_{\mathbb{R}^m}$이고 $A(0_{\mathbb{R}^n} \frown k) = 0_{\mathbb{R}^m}$인 $k \in \mathbb{R}^m$이 있다. 따라서 $x = 0_{\mathbb{R}^n}$에서 $A(x \frown y) = 0_{\mathbb{R}^m}$을 만족하는 $y$는 $0_{\mathbb{R}^m}$과 $k$의 둘 이상이고, (2)의 마지막 결론은 성립하지 않는다.
:::

:::english
Let $m$ and $n$ be natural numbers. Linear maps, the space $L(\mathbb{R}^n, \mathbb{R}^m)$ with its addition and scalar multiplication, and composition are as in the respective entries. Invertibility of an element of $L(\mathbb{R}^m, \mathbb{R}^m)$ and its inverse $T^{-1}$ are as in the entry on invertible linear maps, and the same definition is used for linear maps from $\mathbb{R}^{n+m}$ to $\mathbb{R}^{n+m}$. The concatenation $x \frown y$ is that of (4) in the entry on $\mathbb{R}^1$, $\mathbb{R}^2$ and concatenation, and the matrix $[T]$ of a linear map and its columns are as in the entry on the matrix of a linear map. Below, $A \in L(\mathbb{R}^{n+m}, \mathbb{R}^m)$.

**The two parts.** Write $A_x : \mathbb{R}^n \to \mathbb{R}^m$ for the function whose value at $h \in \mathbb{R}^n$ is $A(h \frown 0_{\mathbb{R}^m})$, and $A_y : \mathbb{R}^m \to \mathbb{R}^m$ for the function whose value at $k \in \mathbb{R}^m$ is $A(0_{\mathbb{R}^n} \frown k)$. The subscripts $x$, $y$ are labels of the two functions, not variables.

1. (Splitting) $A_x \in L(\mathbb{R}^n, \mathbb{R}^m)$ and $A_y \in L(\mathbb{R}^m, \mathbb{R}^m)$, and $A(h \frown k) = A_x h + A_y k$ for all $h \in \mathbb{R}^n$, $k \in \mathbb{R}^m$. For $j \in \{1, \dots, n\}$ the $j$th column of $[A_x]$ is the $j$th column of $[A]$, and for $j \in \{1, \dots, m\}$ the $j$th column of $[A_y]$ is the $(n + j)$th column of $[A]$.
2. (Solving) Suppose $A_y$ is invertible and put $B = (-1)(A_y^{-1} \circ A_x)$. Then $B \in L(\mathbb{R}^n, \mathbb{R}^m)$, and for $x \in \mathbb{R}^n$ and $y \in \mathbb{R}^m$ we have $A(x \frown y) = 0_{\mathbb{R}^m}$ exactly when $y = Bx$. Hence $A(x \frown Bx) = 0_{\mathbb{R}^m}$ for all $x \in \mathbb{R}^n$, and for each $x$ there is exactly one $y \in \mathbb{R}^m$ with $A(x \frown y) = 0_{\mathbb{R}^m}$.
3. (Completing to a square map) Every element of $\mathbb{R}^{n+m}$ is of the form $h \frown k$ with $h \in \mathbb{R}^n$, $k \in \mathbb{R}^m$ in exactly one way, so there is a function $\widehat{A} : \mathbb{R}^{n+m} \to \mathbb{R}^{n+m}$ whose value at $h \frown k$ is $h \frown A(h \frown k)$. Then $\widehat{A} \in L(\mathbb{R}^{n+m}, \mathbb{R}^{n+m})$ and $\widehat{A}(h \frown k) = h \frown (A_x h + A_y k)$ for all $h$, $k$. The map $\widehat{A}$ is invertible exactly when $A_y$ is invertible. In that case, for all $u \in \mathbb{R}^n$ and $v \in \mathbb{R}^m$,
   $$
   \begin{aligned}
   &\widehat{A}^{-1}(u \frown v) \\
   &\quad = u \frown A_y^{-1}(v - A_x u).
   \end{aligned}
   $$
4. (When $A_y$ is not invertible) If $A_y$ is not invertible, there is $k \in \mathbb{R}^m$ with $k \ne 0_{\mathbb{R}^m}$ and $A(0_{\mathbb{R}^n} \frown k) = 0_{\mathbb{R}^m}$. Hence at $x = 0_{\mathbb{R}^n}$ at least two vectors $y$, namely $0_{\mathbb{R}^m}$ and $k$, satisfy $A(x \frown y) = 0_{\mathbb{R}^m}$, and the last conclusion of (2) fails.
:::

## 직관

미지수가 $n + m$개이고 식이 $m$개인 선형 연립방정식을 생각해 봅시다. 앞의 $n$개 미지수 $x$를 마음대로 정한 뒤 남은 $m$개 미지수 $y$를 $m$개의 식으로 맞출 수 있을까요? 식을 $A_x x + A_y y = 0$으로 나눠 쓰면 이것은 정사각 연립방정식 $A_y y = -A_x x$이고, $A_y$가 가역이면 $x$마다 답이 정확히 하나 있습니다. 비유하자면 $x$는 손님이 고르는 주문이고 $y$는 주방이 맞춰 내는 요리입니다. 주문마다 요리가 하나로 정해지려면 주방의 조리법 $A_y$가 되돌릴 수 있어야 합니다.

(3)의 $\widehat{A}$는 이 풀이를 정사각 사상 하나의 가역성으로 바꿔 말합니다. $\widehat{A}$는 입력의 앞부분 $h$를 그대로 적어 두고 뒤에 식의 값 $A(h \frown k)$를 붙입니다. 출력의 앞부분이 $h$를 그대로 돌려주므로, 되돌릴 때 모르는 것은 $k$뿐이고 그것은 $A_y$를 되돌려 얻습니다. 거꾸로 $A_y$가 어떤 $k \ne 0_{\mathbb{R}^m}$을 $0_{\mathbb{R}^m}$으로 보내면 $\widehat{A}$도 $0_{\mathbb{R}^n} \frown k$를 $0_{\mathbb{R}^{n+m}}$으로 보내므로 되돌릴 수 없습니다.

$A_y$가 가역인지는 $[A]$의 뒤 $m$개 열로 이루어진 $m \times m$ 행렬만 보면 됩니다((1)). $A_y$가 가역이면 앞 $n$개 열은 답이 있는지와 하나뿐인지에 영향을 주지 않고 답의 값만 바꿉니다. $A_y$가 가역이 아니면 답이 있는지가 앞 열에 따라 달라질 수 있습니다. 앞 $n$개 열이 모두 영벡터이면 $y = 0_{\mathbb{R}^m}$이 모든 $x$에서 답이지만, 아래 반례에서는 답이 없는 $x$가 있습니다.

## 증명

:::idea
(1)은 $h \frown k = (h \frown 0_{\mathbb{R}^m}) + (0_{\mathbb{R}^n} \frown k)$와 $A$의 선형성이다. (2)는 $A_x x + A_y y = 0_{\mathbb{R}^m}$의 양변에 $A_y^{-1}$을 쓰는 것이다. (3)은 역을 식으로 적어 두 합성이 항등함수임을 확인하고, 거꾸로는 (4)의 $k$로 $\widehat{A}$가 단사가 아님을 보인다.
:::

:::hint
이어 붙이기는 성분마다의 덧셈과 스칼라배를 지킵니다. 이것으로 $h \frown k$를 앞부분만 있는 벡터와 뒷부분만 있는 벡터의 합으로 나눌 수 있습니다.
:::

:::hint
$\widehat{A}(h \frown k)$의 앞부분은 $h$입니다. $\widehat{A}(h \frown k) = u \frown v$를 $h$, $k$에 대해 풀어 보십시오.
:::

:::proof
"이어 붙이기 (i)" 등은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 번호이고, "가역 (n)"은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 번호, (B$n$)은 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 번호이다. 선형사상 $T$는 $T(0) = 0$을 만족한다([[linear-map]]의 정의에서 $T(0 \cdot 0) = 0 \cdot T(0)$과 (B3)).

**(1).** $h, h' \in \mathbb{R}^n$이고 $\alpha$가 실수이면 이어 붙이기 (ii)와 (B4)에 의해
$$
\begin{aligned}
&(h \frown 0_{\mathbb{R}^m}) + (h' \frown 0_{\mathbb{R}^m}) \\
&\quad = (h + h') \frown 0_{\mathbb{R}^m}, \\
&\alpha(h \frown 0_{\mathbb{R}^m}) = (\alpha h) \frown 0_{\mathbb{R}^m}
\end{aligned}
$$
이다. 따라서 $h$에서의 값이 $h \frown 0_{\mathbb{R}^m}$인 함수 $\mathbb{R}^n \to \mathbb{R}^{n+m}$은 선형사상이고, $A_x$는 이 사상과 $A$의 합성이므로 [[composition-of-linear-maps|선형사상의 합성]]의 (1)에 의해 선형사상이다. 같은 이유로 $k$에서의 값이 $0_{\mathbb{R}^n} \frown k$인 함수가 선형사상이고 $A_y$도 선형사상이다.

$h \in \mathbb{R}^n$, $k \in \mathbb{R}^m$이면 $h + 0_{\mathbb{R}^n} = h$이고 $0_{\mathbb{R}^m} + k = k$이므로, 이어 붙이기 (ii)에 의해 $(h \frown 0_{\mathbb{R}^m}) + (0_{\mathbb{R}^n} \frown k) = h \frown k$이다. $A$가 선형이므로
$$
\begin{aligned}
&A(h \frown k) \\
&\quad = A(h \frown 0_{\mathbb{R}^m}) + A(0_{\mathbb{R}^n} \frown k) \\
&\quad = A_x h + A_y k
\end{aligned}
$$
이다.

열에 관해서는 [[matrix-of-a-linear-map|선형사상의 행렬]]에 의해 선형사상 $T$의 행렬의 $j$번째 열은 $Te_j$이다. $j \in \{1, \dots, n\}$이면 이어 붙이기 (iv)에 의해 $\mathbb{R}^n$의 $e_j$와 $0_{\mathbb{R}^m}$을 이어 붙인 벡터는 $\mathbb{R}^{n+m}$의 $e_j$이므로 $A_x e_j = Ae_j$이고, 이것은 $[A]$의 $j$번째 열이다. $j \in \{1, \dots, m\}$이면 같은 (iv)에 의해 $0_{\mathbb{R}^n} \frown e_j$는 $\mathbb{R}^{n+m}$의 $e_{n+j}$이므로 $A_y e_j = Ae_{n+j}$이고, 이것은 $[A]$의 $n + j$번째 열이다.

**(2).** $A_y$가 가역이므로 $A_y^{-1} \in L(\mathbb{R}^m, \mathbb{R}^m)$이고 $A_y \circ A_y^{-1}$과 $A_y^{-1} \circ A_y$는 $\mathbb{R}^m$ 위의 항등함수이다(가역 선형사상의 정의). [[composition-of-linear-maps|선형사상의 합성]]의 (1)과 [[linear-maps-form-a-vector-space|선형사상의 공간]]에 의해 $B \in L(\mathbb{R}^n, \mathbb{R}^m)$이고, 모든 $x$에서 $Bx = (-1)A_y^{-1}(A_x x)$이다.

$x \in \mathbb{R}^n$, $y \in \mathbb{R}^m$이고 $A(x \frown y) = 0_{\mathbb{R}^m}$이라 하자. (1)에 의해 $A_x x + A_y y = 0_{\mathbb{R}^m}$이므로 (B2)의 덧셈 역원의 유일성에 의해 $A_y y = -(A_x x) = (-1)(A_x x)$이다((B5)). 양변에 $A_y^{-1}$을 쓰면 $A_y^{-1}$의 선형성에 의해
$$
\begin{aligned}
y &= A_y^{-1}(A_y y) \\
&= (-1)A_y^{-1}(A_x x) = Bx
\end{aligned}
$$
이다. 거꾸로 $y = Bx$이면 $A_y y = (-1)A_y(A_y^{-1}(A_x x)) = (-1)(A_x x)$이므로, (1)과 (B5)에 의해 $A(x \frown y) = A_x x + (-(A_x x)) = 0_{\mathbb{R}^m}$이다. 앞의 "거꾸로"에 $y = Bx$를 넣으면 $A(x \frown Bx) = 0_{\mathbb{R}^m}$이고, 앞의 방향에 의해 그런 $y$는 $Bx$ 하나뿐이다.

**(4).** $A_y \in L(\mathbb{R}^m, \mathbb{R}^m)$이 가역이 아니므로 가역 (1)의 (가)와 (다)가 서로 같다는 것에 의해 $k \ne 0_{\mathbb{R}^m}$이고 $A_y k = 0_{\mathbb{R}^m}$인 $k \in \mathbb{R}^m$이 있다. (1)에 의해 $A(0_{\mathbb{R}^n} \frown k) = A_x 0_{\mathbb{R}^n} + A_y k = 0_{\mathbb{R}^m} + 0_{\mathbb{R}^m} = 0_{\mathbb{R}^m}$이다. 또 $A(0_{\mathbb{R}^n} \frown 0_{\mathbb{R}^m}) = A(0_{\mathbb{R}^{n+m}}) = 0_{\mathbb{R}^m}$이다(이어 붙이기 (ii)). $k \ne 0_{\mathbb{R}^m}$이므로 $y = 0_{\mathbb{R}^m}$과 $y = k$는 서로 다른 두 해이다.

**(3).** 이어 붙이기 (i)에 의해 $\mathbb{R}^{n+m}$의 모든 원소 $z$에 대하여 $z = h \frown k$인 $(h, k) \in \mathbb{R}^n \times \mathbb{R}^m$이 정확히 하나 있으므로 $\widehat{A}$는 함수로 잘 정해진다. (1)에 의해 $\widehat{A}(h \frown k) = h \frown (A_x h + A_y k)$이다.

*선형.* $z = h \frown k$, $z' = h' \frown k'$이고 $\alpha$가 실수라 하자. 이어 붙이기 (ii)에 의해 $z + z' = (h + h') \frown (k + k')$이고 $\alpha z = (\alpha h) \frown (\alpha k)$이므로, $A$의 선형성과 다시 (ii)에 의해
$$
\begin{aligned}
\widehat{A}(z + z') &= (h + h') \frown (Az + Az') \\
&= (h \frown Az) + (h' \frown Az') \\
&= \widehat{A}z + \widehat{A}z'
\end{aligned}
$$
이고, $\widehat{A}(\alpha z) = (\alpha h) \frown (\alpha Az) = \alpha(h \frown Az) = \alpha\widehat{A}z$이다.

*$A_y$가 가역이면 $\widehat{A}$가 가역이다.* 이어 붙이기 (i)에 의해 $u \frown v$에서의 값이 $u \frown A_y^{-1}(v - A_x u)$인 함수 $M : \mathbb{R}^{n+m} \to \mathbb{R}^{n+m}$이 있다. $u \in \mathbb{R}^n$, $v \in \mathbb{R}^m$이고 $k = A_y^{-1}(v - A_x u)$라 하면 $A_y k = v - A_x u$이므로
$$
\begin{aligned}
&\widehat{A}(M(u \frown v)) \\
&\quad = u \frown (A_x u + A_y k) \\
&\quad = u \frown (A_x u + v - A_x u) \\
&\quad = u \frown v
\end{aligned}
$$
이다. 거꾸로 $h \in \mathbb{R}^n$, $k \in \mathbb{R}^m$이면 $\widehat{A}(h \frown k) = h \frown (A_x h + A_y k)$이므로
$$
\begin{aligned}
&M(\widehat{A}(h \frown k)) \\
&\quad = h \frown A_y^{-1}(A_x h + A_y k - A_x h) \\
&\quad = h \frown A_y^{-1}(A_y k) = h \frown k
\end{aligned}
$$
이다. 곧 $\widehat{A} \circ M$과 $M \circ \widehat{A}$가 $\mathbb{R}^{n+m}$ 위의 항등함수이므로, [[isomorphism|동형사상]]의 (1)에 의해 $\widehat{A}$는 전단사이고 $M = \widehat{A}^{-1}$이다. $\widehat{A}$는 선형사상이므로 가역이고, 역의 식은 $M$의 식이다.

*$\widehat{A}$가 가역이면 $A_y$가 가역이다.* 대우를 보인다. $A_y$가 가역이 아니면 (4)의 증명의 $k$에 대하여 $A_y k = 0_{\mathbb{R}^m}$이므로
$$
\begin{aligned}
&\widehat{A}(0_{\mathbb{R}^n} \frown k) \\
&\quad = 0_{\mathbb{R}^n} \frown (A_x 0_{\mathbb{R}^n} + A_y k) \\
&\quad = 0_{\mathbb{R}^n} \frown 0_{\mathbb{R}^m}
\end{aligned}
$$
이고, 이것은 이어 붙이기 (ii)에 의해 $0_{\mathbb{R}^{n+m}}$이다. 이어 붙이기 (i)의 유일성과 $k \ne 0_{\mathbb{R}^m}$에 의해 $0_{\mathbb{R}^n} \frown k \ne 0_{\mathbb{R}^n} \frown 0_{\mathbb{R}^m} = 0_{\mathbb{R}^{n+m}}$이다. 따라서 가역 (1)의 (다)가 성립하지 않으므로 $\widehat{A}$는 가역이 아니다.
:::

## 예시와 반례

:::example[미지수 하나로 나머지 둘을 푸는 연립방정식]
$n = 1$, $m = 2$로 두고, 행렬이
$$
[A] = \begin{pmatrix} 1 & 2 & 1 \\ 3 & 1 & 1 \end{pmatrix}
$$
인 $A \in L(\mathbb{R}^3, \mathbb{R}^2)$를 생각합니다. $x \in \mathbb{R}^1$, $y \in \mathbb{R}^2$이면 $x \frown y = (x_1, y_1, y_2)$이고, [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)과 [[matrix-vector-product|행렬과 벡터의 곱]]에 의해 $A(x \frown y) = (x_1 + 2y_1 + y_2,\ 3x_1 + y_1 + y_2)$입니다. (1)에 의해 $[A_x]$는 첫째 열 하나로 된 $2 \times 1$ 행렬이고, $[A_y]$의 두 열은 $(2, 1)$, $(1, 1)$입니다.

$A_y k = (2k_1 + k_2,\ k_1 + k_2) = 0_{\mathbb{R}^2}$이면 첫째 성분에서 둘째 성분을 빼서 $k_1 = 0$이고, 그러면 $k_2 = 0$입니다. 따라서 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $A_y$는 가역이고, (2)에 의해 $A(x \frown y) = 0_{\mathbb{R}^2}$인 $y$는 $x$마다 하나뿐이며 그것이 $Bx$입니다. 연립방정식 $2y_1 + y_2 = -x_1$, $y_1 + y_2 = -3x_1$을 풀면 $y_1 = 2x_1$, $y_2 = -5x_1$이므로 $Bx = (2x_1, -5x_1)$이고, $[B]$는 성분이 $2$, $-5$인 $2 \times 1$ 행렬입니다. 검산하면 $(x_1, 2x_1, -5x_1)$에서 $x_1 + 4x_1 - 5x_1 = 0$, $3x_1 + 2x_1 - 5x_1 = 0$입니다. 해 전체는 원점을 지나는 직선 하나입니다.
:::

:::counterexample[뒤 두 열이 비례하는 2 × 3 행렬]
$n = 1$, $m = 2$이고
$$
[A] = \begin{pmatrix} 1 & 2 & 4 \\ 1 & 1 & 2 \end{pmatrix}
$$
라 합시다. 그러면 $A(x \frown y) = (x_1 + 2y_1 + 4y_2,\ x_1 + y_1 + 2y_2)$이고, $[A_y]$의 두 열 $(2, 1)$과 $(4, 2)$는 둘째가 첫째의 $2$배입니다. $k = (-2, 1)$이면 $A_y k = (-4 + 4,\ -2 + 2) = 0_{\mathbb{R}^2}$이므로 $A_y$는 가역이 아닙니다.

$A(x \frown y) = 0_{\mathbb{R}^2}$이면 첫째 성분에서 둘째 성분을 빼서 $y_1 + 2y_2 = 0$이고, 이것을 둘째 성분에 넣으면 $x_1 = 0$입니다. 따라서 $x_1 \ne 0$이면 $A(x \frown y) = 0_{\mathbb{R}^2}$인 $y$가 하나도 없고, $x_1 = 0$이면 실수 $s$마다 $y = (-2s, s)$가 해이므로 해가 하나로 정해지지 않습니다. 이 행렬에서는 답이 있다는 것과 하나뿐이라는 것이 모두 깨집니다.
:::

## 확인 질문

:::check[$n = m = 1$이고 $[A]$가 성분이 $a$, $b$인 $1 \times 2$ 행렬일 때, $A(x \frown y) = 0_{\mathbb{R}^1}$을 $y$에 대해 풀 수 있는 조건과 그 답은?]
$A(x \frown y)$의 $1$에서의 값은 $ax_1 + by_1$이고, $A_y k = bk_1 e_1$입니다. $b \ne 0$이면 $bk_1 = 0$에서 $k_1 = 0$이므로 $A_y$는 가역이고, (2)에 의해 $y$는 $x$마다 하나뿐이며 $ax_1 + by_1 = 0$에서 $y_1 = -ab^{-1}x_1$입니다. $b = 0$이면 $A_y e_1 = 0_{\mathbb{R}^1}$이므로 $A_y$는 가역이 아니고, (4)의 경우입니다. 실제로 $x = 0_{\mathbb{R}^1}$이면 $a \cdot 0 + 0 \cdot y_1 = 0$이므로 모든 $y$가 해이고, $a \ne 0$이고 $x_1 \ne 0$이면 $ax_1 + 0 \cdot y_1 = ax_1 \ne 0$이므로 해가 없습니다.
:::

:::check[예시의 $A$로 만든 $\widehat{A}$에 대하여 $\widehat{A}z$가 $\mathbb{R}^3$의 $e_1$인 $z$는?]
[[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (iv)에 의해 $\mathbb{R}^3$의 $e_1$은 $\mathbb{R}^1$의 $e_1$과 $0_{\mathbb{R}^2}$를 이어 붙인 것입니다. (3)의 역의 식에 $u = e_1$, $v = 0_{\mathbb{R}^2}$를 넣으면 $A_y^{-1}(0_{\mathbb{R}^2} - A_x e_1) = (-1)A_y^{-1}(A_x e_1) = Be_1 = (2, -5)$이므로 $z = (1, 2, -5)$입니다. 검산하면 $\widehat{A}(1, 2, -5)$의 앞부분은 $1$이고 뒷부분은 $A(1, 2, -5) = (1 + 4 - 5,\ 3 + 2 - 5) = (0, 0)$입니다.
:::
