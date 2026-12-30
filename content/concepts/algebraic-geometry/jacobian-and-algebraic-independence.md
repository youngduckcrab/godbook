---
title: 야코비 행렬과 대수적 독립
title_en: The Jacobian Matrix and Algebraic Independence
aliases: [야코비 행렬, 야코비 판정법, 야코비안, Jacobian matrix, Jacobian criterion]
kind: theorem
field: algebraic-geometry
msc: ["13N15", "14A10", "12F20"]
level: undergrad
summary: 다항식 여러 개의 편도함수를 늘어놓은 야코비 행렬에서 가장 큰 크기의 소행렬식 하나가 0 이 아니면, 그 다항식들은 대수적으로 독립이다. 아무 체에서나 성립하고, 한 점에서 행이 일차독립인지만 보아도 된다. 체가 무한집합이면 이 다항식들이 정하는 사상의 상은 조밀하다. 표수가 소수이면 역은 거짓이다.
requires: [field, integral-domain, characteristic-of-a-ring, frobenius-map, subfield, extension-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-over-a-field, minors-of-a-matrix, matrices-and-linear-maps-over-a-field, rank-of-transpose-over-a-field, injective-matrices-and-minor-ideals, cauchy-binet-over-a-commutative-ring, well-ordering-principle, finite-sums-in-a-ring, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, finitely-generated-algebra, dimension-and-algebraic-independence, formal-partial-derivatives, zariski-topology, coordinate-ring-of-an-algebraic-set, polynomial-map-between-algebraic-sets, dominant-maps-and-closed-embeddings, algebraically-closed-field, order-of-a-finite-field]
proof: full
sources:
  - ref: beecken-mittmann-saxena-algebraic-independence
    loc: "2.1절의 첫 문단 (p.5), 2.2절, 야코비 행렬의 정의, Theorem 6, Lemma 7 (p.6), 부록 A.2 의 편도함수에 관한 사실 (p.20–21), Lemma 7 의 증명 (p.21)"
    checked: original
    note: "Lemma 7 은 아무 체에서 야코비 행렬의 계수가 초월차수 이하라는 진술이고, 계수가 다항식의 개수와 같은 경우가 (1)이다. 이 항목은 계수 대신 소행렬식 아이디얼로 적는다. 연쇄법칙과 최소 차수를 쓰는 앞부분은 출처와 같다. 표수가 소수일 때 출처는 대수적 폐포에서 계수의 p 제곱근을 잡은 뒤 Lemma 27 로 원래의 체로 돌아오고, 이 항목은 p 제곱 전체의 부분체 위에서 일차독립인 원소로 계수를 나누어 원래의 체 안에서 끝낸다. 표수가 0 이거나 충분히 크면 계수가 초월차수와 같다는 것이 Theorem 6 이다. (4)의 (i)은 변수가 n 개인 다항식들의 초월차수가 n 이하라는 p.5 의 문장에 해당한다. (4)의 (ii)의 보기는 표수가 p 일 때 편도함수가 모두 0 인 다항식은 변수의 p 제곱들의 다항식이라는 p.21 의 사실에 든다. (2)와 (3)은 야코비 행렬을 한 점에서의 일차식과 상의 조밀함에 잇는 것이고, 이 항목이 직접 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $m$, $n$이 자연수이며 $P = k[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $F_1, \dots, F_m \in P$라 하자. 편도함수 $\partial_j$는 [[formal-partial-derivatives|형식적 편도함수]]의 것이고, 대수적으로 독립이라는 말은 [[dimension-and-algebraic-independence|크룰 차원과 대수적 독립]]의 것이다. 소행렬식과 소행렬식 아이디얼 $\mathfrak{d}_m$은 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이다. $m > n$이면 $\mathfrak{d}_m$은 $\{0\}$이다.

**야코비 행렬.** $(i, j)$ 성분이 $\partial_jF_i$인 행렬 $J \in M_{m \times n}(P)$를 $F_1, \dots, F_m$의 **야코비 행렬**(Jacobian matrix)이라 한다. $a \in k^n$에 대하여 $(i, j)$ 성분이 $\partial_jF_i(a)$인 행렬을 $J(a) \in M_{m \times n}(k)$로 쓴다. $k = \mathbb{R}$이면 형식적 편도함수의 (7)의 (iii)에 의해 $J(a)$의 성분은 해석학의 편도함수의 값과 같다. $k^n$에서 $k^m$으로 가는, $a$를 $(F_1(a), \dots, F_m(a))$로 보내는 [[polynomial-map-between-algebraic-sets|다항사상]]을 $\Phi$로 쓴다.

다음이 성립한다.

1. (판정) $\mathfrak{d}_m(J) \ne \{0\}$이면, 곧 $J$의 $m$차 소행렬식 가운데 $0$이 아닌 것이 있으면, $F_1, \dots, F_m$은 $k$ 위에서 대수적으로 독립이다.
2. (한 점에서 보기) $a \in k^n$이라 하자.
   - (i) $v \in k^n$이면 $J(a)v$의 $i$번째 성분은 $F_i(a_1 + v_1T, \dots, a_n + v_nT) \in k[T]$의 $T$의 계수이다.
   - (ii) 다음 셋은 서로 같다. $J(a)$의 행들이 일차독립이다. $v$를 $J(a)v$로 보내는 함수 $k^n \to k^m$이 전사이다. $J(a)$의 $m$차 소행렬식 가운데 $0$이 아닌 것이 있다. $m = n$이면 $J(a)$가 가역이라는 것과도 같다.
   - (iii) (ii)의 조건이 성립하면 $\mathfrak{d}_m(J) \ne \{0\}$이다. 따라서 $F_1, \dots, F_m$은 대수적으로 독립이다. $k$가 무한집합이고 $\mathfrak{d}_m(J) \ne \{0\}$이면, (ii)의 조건이 성립하는 $a \in k^n$이 있다.
3. (조밀한 상) $k$가 무한집합이라 하자. $\Phi$의 [[dominant-maps-and-closed-embeddings|상이 조밀한]] 것은 정확히 $F_1, \dots, F_m$이 $k$ 위에서 대수적으로 독립일 때이다. 따라서 어떤 $a \in k^n$에서 $J(a)$의 행들이 일차독립이면 $\Phi$의 상은 $k^m$에서 조밀하다. [[algebraically-closed-field|대수적으로 닫힌 체]]는 무한집합이므로 이것을 쓸 수 있다.
4. (한계)
   - (i) $m > n$이면 $F_1, \dots, F_m$은 대수적으로 독립이 아니다.
   - (ii) $\operatorname{char} k = p$가 소수이면 (1)의 역은 거짓이다. $m = 1$, $F_1 = X_1^p$이면 $F_1$은 대수적으로 독립이지만 $J$는 영행렬이다.
:::

:::english
Let $k$ be a field, let $m$, $n$ be natural numbers, and let $P = k[X_1, \dots, X_n]$ be a polynomial ring in several variables. Let $F_1, \dots, F_m \in P$. The partial derivatives $\partial_j$ are as in formal partial derivatives, and algebraic independence is as in Krull dimension and algebraic independence. Minors and the ideal of minors $\mathfrak{d}_m$ are as in minors and ideals of minors. If $m > n$, then $\mathfrak{d}_m$ is $\{0\}$.

**The Jacobian matrix.** The matrix $J \in M_{m \times n}(P)$ whose $(i, j)$ entry is $\partial_jF_i$ is called the **Jacobian matrix** of $F_1, \dots, F_m$. For $a \in k^n$, the matrix whose $(i, j)$ entry is $\partial_jF_i(a)$ is written $J(a) \in M_{m \times n}(k)$. If $k = \mathbb{R}$, then by (7)(iii) of formal partial derivatives the entries of $J(a)$ equal the values of the partial derivatives of analysis. The polynomial map from $k^n$ to $k^m$ sending $a$ to $(F_1(a), \dots, F_m(a))$ is written $\Phi$.

The following hold.

1. (Criterion) If $\mathfrak{d}_m(J) \ne \{0\}$, that is, if some minor of $J$ of order $m$ is not $0$, then $F_1, \dots, F_m$ are algebraically independent over $k$.
2. (Looking at one point) Let $a \in k^n$.
   - (i) If $v \in k^n$, the $i$-th entry of $J(a)v$ is the coefficient of $T$ in $F_i(a_1 + v_1T, \dots, a_n + v_nT) \in k[T]$.
   - (ii) The following three are equivalent. The rows of $J(a)$ are linearly independent. The map $k^n \to k^m$ sending $v$ to $J(a)v$ is surjective. Some minor of $J(a)$ of order $m$ is not $0$. If $m = n$, they are also equivalent to $J(a)$ being invertible.
   - (iii) If the condition in (ii) holds, then $\mathfrak{d}_m(J) \ne \{0\}$. Hence $F_1, \dots, F_m$ are algebraically independent. If $k$ is infinite and $\mathfrak{d}_m(J) \ne \{0\}$, then there is $a \in k^n$ for which the condition in (ii) holds.
3. (Dense image) Let $k$ be infinite. The map $\Phi$ is dominant exactly when $F_1, \dots, F_m$ are algebraically independent over $k$. Hence, if the rows of $J(a)$ are linearly independent for some $a \in k^n$, the image of $\Phi$ is dense in $k^m$. An algebraically closed field is infinite, so this applies to it.
4. (Limits)
   - (i) If $m > n$, then $F_1, \dots, F_m$ are not algebraically independent.
   - (ii) If $\operatorname{char} k = p$ is a prime, the converse of (1) is false. If $m = 1$ and $F_1 = X_1^p$, then $F_1$ is algebraically independent, but $J$ is the zero matrix.
:::

## 직관

다항식 $F_1, \dots, F_m$ 사이에 숨은 관계 $h(F_1, \dots, F_m) = 0$이 있는지 알고 싶다고 합시다. 관계식 $h$를 직접 찾기는 어렵습니다. 그런데 관계가 있으면 그것을 미분한 관계도 있습니다. 연쇄법칙으로 미분하면, 야코비 행렬의 행들에 $h$의 편도함수를 곱해 더한 것이 $0$이 됩니다. 이것은 일차식의 관계이므로 행렬식으로 확인할 수 있습니다. 행들 사이에 일차 관계가 없으면 처음의 관계도 없습니다.

한 점 $a$에서 보면 뜻이 더 분명합니다. $J(a)v$는 $a$에서 $v$ 쪽으로 조금 움직일 때 $\Phi$의 값이 처음에 움직이는 방향입니다. 이 방향들이 $k^m$을 모두 채우면, $\Phi$의 상은 한 방정식의 영점 안에 갇혀 있을 수 없습니다. 한 점에서 계산한 일차식의 정보가 상 전체의 크기를 알려 줍니다.

표수가 소수 $p$이면 미분이 놓치는 것이 있습니다. $X^p$의 도함수는 $0$이므로, 움직이는데도 처음 속도가 $0$입니다. 그래서 야코비 행렬이 $0$이라고 해서 관계가 있다고 말할 수는 없습니다. 반대쪽, 곧 야코비 행렬이 충분히 크면 관계가 없다는 쪽은 표수와 상관없이 맞습니다.

## 증명

:::idea
관계식 가운데 차수가 가장 작은 $h$를 잡고 미분합니다. 야코비 행렬의 조건이 $h$의 편도함수를 모두 $0$으로 만듭니다. 표수가 $0$이면 $h$가 상수가 되어 끝나고, 표수가 $p$이면 $h$에서 차수가 더 작은 관계식을 뽑아냅니다.
:::

:::hint
(1)에서 관계식 $h$의 차수를 가장 작게 잡고 $h(F_1, \dots, F_m) = 0$의 양변에 $\partial_j$를 해 보세요.
:::

:::hint
표수가 $p$이고 $h$의 편도함수가 모두 $0$이면 $h$의 지수는 모두 $p$의 배수입니다. 계수가 모두 $p$제곱이면 $h$ 자신이 $p$제곱입니다. 그렇지 않으면 계수를, $p$제곱 전체로 이루어진 부분체 위에서 일차독립인 원소 몇 개로 나타내 보세요.
:::

:::proof
[[formal-partial-derivatives|형식적 편도함수]]를 "편도함수 항목"이라 부르고, $F = (F_1, \dots, F_m)$으로 쓴다. $h \in k[Z_1, \dots, Z_m]$이면 $h(F) = h(F_1, \dots, F_m) \in P$이다. $P$는 정역이다([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)).

**(1)** [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 (2)에서 아이디얼을 $\{0\}$으로 두면, $\mathfrak{d}_m(J) \ne \{0\}$인 것은 정확히 $0$이 아닌 $m$차 소행렬식이 있을 때이다. $\mathfrak{d}_m(J) \ne \{0\}$이고 $F_1, \dots, F_m$이 대수적으로 독립이 아니라고 하자. $h(F) = 0$이고 $h \ne 0$인 $h \in k[Z_1, \dots, Z_m]$이 있다. [[well-ordering-principle|정렬 원리]]에 의해 그런 $h$ 가운데 전체 차수가 가장 작은 것을 잡을 수 있다. $h$가 상수 $c \ne 0$이면 $h(F) = c \ne 0$이므로, $h$는 상수가 아니고 $\operatorname{tdeg} h \ge 1$이다.

*$h$의 편도함수는 모두 $0$이다.* $1 \le j \le n$이라 하자. $h(F) = 0$에 $\partial_j$를 하면 편도함수 항목의 (4)의 (ii)에 의해
$$
\sum_{l=1}^{m} (\partial_lh)(F)\,\partial_jF_l = 0
$$
이다. $l$번째 성분이 $w_l = (\partial_lh)(F)$인 $w \in P^m$에 대하여 이것은 $J^Tw = 0$이라는 말이다. [[cauchy-binet-over-a-commutative-ring|가환환 위의 코시–비네 공식]]의 (5)의 (i)에 의해 $\mathfrak{d}_m(J^T) = \mathfrak{d}_m(J) \ne \{0\}$이다. $J^T$는 정역 $P$ 위의 $n \times m$ 행렬이므로, [[injective-matrices-and-minor-ideals|단사인 행렬과 소행렬식 아이디얼]]의 (6)에 의해 $J^Tw = 0$에서 $w = 0$을 얻는다. 곧 모든 $l$에서 $(\partial_lh)(F) = 0$이다. $\partial_lh \ne 0$이면 편도함수의 정의에 의해 $\operatorname{tdeg} \partial_lh \le \operatorname{tdeg} h - 1$이므로 $h$를 고른 것에 어긋난다. 따라서 모든 $l$에서 $\partial_lh = 0$이다.

*$\operatorname{char} k = 0$일 때.* 편도함수 항목의 (6)의 (i)에 의해 $h$는 상수이다. 이것은 모순이다.

*$\operatorname{char} k = p$가 소수일 때.* $k$는 정역이므로 표수는 $0$이거나 소수이고([[characteristic-of-a-ring|환의 표수]]의 (3)), 이 경우만 남았다. 편도함수 항목의 (6)의 (ii)에 의해 $h$의 받침의 지수 벡터는 모든 성분이 $p$의 배수이다. 그러므로 지수 벡터의 공집합이 아닌 유한집합 $A$와 $0$이 아닌 $c_\alpha \in k$($\alpha \in A$)가 있어
$$
h = \sum_{\alpha \in A} c_\alpha Z^{p\alpha}
$$
이다. $k_0 = \{c^p : c \in k\}$라 하자. [[frobenius-map|프로베니우스 사상]]의 (1)에 의해 $k_0$은 $1$을 원소로 갖고 합, 차, 곱에 닫혀 있으며, $c \ne 0$이면 $(c^p)^{-1} = (c^{-1})^p \in k_0$이다. 곧 $k_0$은 $k$의 [[subfield|부분체]]이다. [[extension-field|확대체]]의 (1)의 (i)로 $k$를 $k_0$ 위의 벡터공간으로 보고, 유한 개의 원소 $c_\alpha$로 이루어진 열이 생성하는 부분공간을 생각하자. [[basis-over-a-field|체 위의 기저와 좌표]]의 (6)에 의해 그 부분공간을 생성하는 일차독립인 열 $e_1, \dots, e_s$가 있다. 따라서 $c_{\alpha,b} \in k$가 있어 모든 $\alpha \in A$에서
$$
c_\alpha = \sum_{b=1}^{s} e_b\,c_{\alpha,b}^{\,p}
$$
이다. $1 \le b \le s$마다 $g_b = \sum_{\alpha \in A} c_{\alpha,b}Z^\alpha$라 하자. $P$의 표수도 $p$이므로(환의 표수의 (5)의 (ii)를 $k$의 원소를 상수 다항식으로 보내는 준동형에 쓴다) $P$에서 프로베니우스 사상의 (1)을 쓰면
$$
\begin{aligned}
h(F) &= \sum_{\alpha \in A} \sum_{b=1}^{s} e_b\,c_{\alpha,b}^{\,p}\,(F^\alpha)^p \\
&= \sum_{b=1}^{s} e_b\,g_b(F)^p
\end{aligned}
$$
이다. 여기서 $F^\alpha = F_1^{\alpha_1} \cdots F_m^{\alpha_m}$이다. 다시 프로베니우스 사상의 (1)에 의해 $g_b(F)^p$의 계수는 $g_b(F)$의 계수의 $p$제곱이거나 $0$이므로 모두 $k_0$에 속한다. $h(F) = 0$이므로 지수 벡터 $\gamma$마다
$$
\sum_{b=1}^{s} \operatorname{coef}_\gamma\bigl(g_b(F)^p\bigr)\,e_b = 0
$$
이고, $e_1, \dots, e_s$가 $k_0$ 위에서 일차독립이므로 모든 $b$에서 $g_b(F)^p$의 계수는 모두 $0$이다. $P$가 정역이므로 $g_b(F) = 0$이다. 한편 $A$의 원소 $\alpha$를 하나 잡으면 $c_\alpha \ne 0$이므로 $c_{\alpha,b} \ne 0$인 $b$가 있고, 그 $b$에서 $g_b \ne 0$이다. $g_b$의 받침은 $A$에 포함되고 $\alpha \in A$이면 $p|\alpha| \le \operatorname{tdeg} h$이므로
$$
p \cdot \operatorname{tdeg} g_b \le \operatorname{tdeg} h
$$
이다. $p \ge 2$이고 $\operatorname{tdeg} h \ge 1$이므로 $\operatorname{tdeg} g_b < \operatorname{tdeg} h$이다. $g_b \ne 0$이고 $g_b(F) = 0$이므로 $h$를 고른 것에 어긋난다.

**(2)** (i) 편도함수 항목의 (4)의 (iv)에 의해 $T$의 계수는 $\sum_{l=1}^{n} v_l\,\partial_lF_i(a)$이고, 이것이 $J(a)v$의 $i$번째 성분이다.

(ii) [[rank-of-transpose-over-a-field|체 위의 전치행렬의 계수]]의 (4)의 (가), (다), (마)이다. (마)의 가역인 $m \times m$ 부분행렬은 [[determinant-over-a-field|체 위의 행렬식]]의 (4)에 의해 행렬식이 $0$이 아닌 $m$차 부분행렬이다. $m = n$이면 $m$차 부분행렬은 $J(a)$ 하나뿐이다.

(iii) $a$를 대입하는 함수 $P \to k$는 $1$을 $1$로 보내는 환 준동형이다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2)). [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해, $J$의 $m$차 소행렬식에 $a$를 대입한 값은 같은 행과 열로 만든 $J(a)$의 소행렬식이다. $J(a)$의 어떤 $m$차 소행렬식이 $0$이 아니면 $J$의 해당하는 소행렬식도 $0$이 아니고, 이것은 $\mathfrak{d}_m(J)$의 원소이다. 나머지는 (1)이다.

$k$가 무한집합이고 $\mathfrak{d}_m(J) \ne \{0\}$이라 하자. 소행렬식 항목의 (2)에 의해 $J$의 $m$차 소행렬식 $D \in P$ 가운데 $0$이 아닌 것이 있다. [[coordinate-ring-of-an-algebraic-set|좌표환]]의 (2)의 (iv)에 의해 $D(a) \ne 0$인 $a \in k^n$이 있고, 이 $a$에서 (ii)의 셋째 조건이 성립한다.

**(3)** $k$가 무한집합이므로 좌표환의 (2)의 (iv)에 의해 $k[k^n]$을 $P$로, $k[k^m]$을 $k[Z_1, \dots, Z_m]$으로 볼 수 있다. [[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]]의 (1)에 의해 $\Phi^*$는 $h$를 $h(F_1, \dots, F_m)$으로 보낸다. 그러므로 $\Phi^*$가 단사인 것은 정확히 $F_1, \dots, F_m$이 대수적으로 독립일 때이다. [[dominant-maps-and-closed-embeddings|상이 조밀한 사상과 닫힌 매장]]의 (2)에 의해 이것은 $\Phi$의 상이 조밀한 것과 같다. 둘째 문장은 여기에 (2)의 (iii)을 쓴 것이다. 대수적으로 닫힌 체가 무한집합이라는 것은 [[algebraically-closed-field|대수적으로 닫힌 체]]의 (4)이다.

**(4)** (i) $P$는 $X_1, \dots, X_n$으로 생성되는 $k$-대수이므로 [[dimension-and-algebraic-independence|크룰 차원과 대수적 독립]]의 (3)에 의해 $\operatorname{kdim} P \le n$이다. 같은 항목의 (2)에 의해 $P$ 안에서 대수적으로 독립인 열의 길이는 $n$ 이하이다.

(ii) $h = \sum_{i=0}^{d} c_iZ_1^i$이고 $c_d \ne 0$이면 $h(X_1^p) = \sum_{i=0}^{d} c_iX_1^{pi}$의 $X_1^{pd}$의 계수는 $c_d \ne 0$이다. 따라서 $X_1^p$은 대수적으로 독립이다. 편도함수 항목의 (1)에 의해 $\partial_1X_1^p = p \cdot X_1^{p-1} = 0$이고 $j \ge 2$이면 $\partial_jX_1^p = 0$이다.
:::

## 예시와 반례

:::example[합과 곱은 대수적으로 독립이다]
$n = m = 2$이고 $F_1 = X_1 + X_2$, $F_2 = X_1X_2$라 합시다. 야코비 행렬의 첫 행은 $(1, 1)$, 둘째 행은 $(X_2, X_1)$이고 행렬식은 $X_1 - X_2$입니다. 이것은 어느 체에서나 $0$이 아니므로 (1)에 의해 $F_1, F_2$는 대수적으로 독립입니다. 점 $(1, 1)$에서는 행렬식이 $0$이지만 $(1, 0)$에서는 $1$입니다. 한 점에서 조건이 맞지 않아도 다른 점에서 맞을 수 있습니다.
:::

:::example[상이 전체는 아니지만 조밀한 사상]
$k$가 무한집합이고 $\Phi : k^2 \to k^2$이 $(x, y)$를 $(x, xy)$로 보낸다고 합시다. 야코비 행렬의 행은 $(1, 0)$과 $(X_2, X_1)$이고 행렬식은 $X_1$입니다. 점 $(1, 0)$에서 가역이므로 (3)에 의해 상은 조밀합니다. 그러나 $(0, 1)$은 상에 없습니다.
:::

:::counterexample[야코비 행렬이 영행렬인데 상은 전체인 사상]
$k$가 표수 $p$인 대수적으로 닫힌 체이고 $m = n = 1$, $F_1 = X_1^p$이라 합시다. 모든 $c \in k$에 대하여 $Y^p - c$가 근을 가지므로 $\Phi$의 상은 $k$ 전체입니다. 그러나 $J$는 영행렬입니다. (4)의 (ii)가 말하는 일이 상에서도 보입니다.
:::

:::counterexample[유한체에서는 독립이어도 상이 조밀하지 않을 수 있다]
$k$가 원소가 $q$개인 유한체이고 $F_1 = X_1^q - X_1$이라 합시다. $F_1$은 상수가 아닌 다항식이므로 대수적으로 독립이고, $\partial_1F_1 = -1$이므로 (2)의 조건도 모든 점에서 성립합니다. 그러나 모든 $a \in k$에서 $a^q = a$이므로([[order-of-a-finite-field|유한체의 원소의 개수]]) 상은 $\{0\}$이고, 한 점 집합은 닫혀 있고 $k$에는 다른 점이 있으므로 조밀하지 않습니다. (3)에서 $k$가 무한집합이라는 가정을 쓰는 까닭입니다.
:::

## 확인 질문

:::check[m = 1 이면 (1)은 무엇을 말하나?]
$F_1$의 편도함수 가운데 $0$이 아닌 것이 있으면 $F_1$이 대수적으로 독립이라는 말입니다. 그런데 상수가 아닌 다항식은 언제나 대수적으로 독립입니다. 그러므로 $m = 1$이면 (1)의 가정은 필요한 것보다 강합니다. $X_1^p$이 그 차이를 보여 줍니다.
:::

:::check[X₁ + X₂ 와 (X₁ + X₂)² 의 야코비 행렬의 행렬식은 왜 0 인가?]
두 다항식 사이에 $F_1^2 - F_2 = 0$이라는 관계가 있으므로 대수적으로 독립이 아닙니다. (1)에 의해 야코비 행렬의 행렬식은 $0$이어야 합니다. 직접 계산해도 둘째 행이 첫 행의 $2(X_1 + X_2)$배입니다.
:::
