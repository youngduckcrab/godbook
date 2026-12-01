---
title: 선형사상의 연산자 노름
title_en: Operator Norm of a Linear Map
aliases: [연산자 노름 (선형사상), 선형사상의 노름, operator norm of a linear map]
kind: definition
field: real-analysis
msc: ["47A30", "26B99"]
level: undergrad
summary: "선형사상 T : ℝⁿ → ℝᵐ 의 연산자 노름은 단위벡터 x 에서의 ‖Tx‖ 의 최댓값이고, T 의 행렬의 가장 큰 특잇값과 같다. 이것은 모든 x 에서 ‖Tx‖ ≤ c‖x‖ 인 가장 작은 상수 c 이며, 행렬의 모든 성분의 절댓값과 각 행의 노름 이상이고 프로베니우스 노름 이하이다."
requires: [function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, upper-bound-and-supremum, linear-map, linear-map-examples, linear-maps-form-a-vector-space, standard-basis, matrix, matrix-vector-product, matrix-of-a-linear-map, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, bound-for-matrix-times-vector, largest-singular-value, lipschitz-map, euclidean-metric-on-rn]
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.2절 8.2.1소절 Norms, Definition 8.2.3 과 그 뒤 세 문단 (pp.21–22), Proposition 8.2.4 (pp.22–23); 8.2.2소절 Matrices, Proposition 8.2.7 앞의 어림 (p.26); 8.2.4소절 연습문제 8.2.6 (p.32)"
    checked: original
    note: "출처 Definition 8.2.3(p.21)은 노름 공간 사이의 선형사상 A 에 대해 ‖A‖ = sup{‖Ax‖ : ‖x‖ = 1} 로 정하고 '(possibly ∞)' 라 적은 뒤, ‖Ax‖ ≤ ‖A‖‖x‖ 와 'if one shows ‖Ax‖ ≤ C‖x‖ for all x, then ‖A‖ ≤ C' 를 적고, ‖A‖ = 0 인 것이 정확히 A = 0 일 때라는 것을 'not hard to see' 로 두고 ‖I‖ = 1 은 한 줄로 계산한다(p.22). Proposition 8.2.4(pp.22–23)는 X 가 유한차원이면 ‖A‖ < ∞ 이고 A 가 ‖A‖ 를 상수로 하는 립시츠라는 것을 ℝⁿ 의 경우만 증명한다. 이 항목은 ℝⁿ 에서 ℝᵐ 으로의 선형사상에만 정의하고, sup 이 있다는 것과 그것이 최댓값이라는 것을 따로 보이지 않고 선형대수 3 의 largest-singular-value (2)(3)으로 얻는다. 기호는 출처의 ‖A‖ 대신 ‖T‖_op 를 쓴다(이 사이트에서 ‖·‖ 는 내적이 정하는 노름이다). (5)의 (i)(ii)는 출처 p.26 의 두 어림 ‖A‖ ≤ √(Σ a_{i,j}²), (a_{i,j})² 의 합 = ‖Ae_j‖² 의 합 ≤ n‖A‖² 와 같은 내용을 성분과 열 하나씩으로 적은 것이다. (6)의 (i)(ii)는 출처 연습문제 8.2.6 a), b)(p.32: A x = x a 의 노름은 ‖a‖, B x = b · x 의 노름은 ‖b‖)를 ℝ 대신 ℝ¹ 위에서 진술한 것이고, 출처는 그 연습문제를 Lemma 8.4.1 의 증명(p.46)과 9.2.1소절 Piecewise smooth paths 의 첫 문단(p.71)에서 쓴다. 예시 'ℝ³ 에서 ℝ¹ 로 가는 사상'은 연습문제 8.2.6 b) 의 b = (2, −1, 2) 인 경우이다. 출처의 ℝ¹ 위의 예(p.21: x 를 ax 로 보내는 곱의 노름은 |a|)는 ℝ¹ 과 ℝ 을 같은 것으로 본다."
  - ref: trench-real-analysis
    loc: "6.1 Linear Transformations and Matrices, 소절 The Norm of a Matrix, Definition 6.1.8 과 그 뒤의 존재 증명, trench_real_analysis.tex:26189–26240; 연습문제 6.1.16, 6.1.17, tex:26922–26933"
    checked: original
    note: "출처 Definition 6.1.8(tex:26193)은 m × n 행렬 A 의 노름 ‖A‖ 를 모든 X 에서 |AX| ≤ ‖A‖|X| 인 가장 작은 수로 정하고, 그 뒤에서 슈바르츠 부등식으로 |AX|² ≤ (a_{ij}² 의 합)|X|² 를 얻어 그런 수의 집합이 공집합이 아님을 보인 뒤 하한이 그 집합에 든다는 것으로 존재를 증명한다. 이 항목 (2)의 '가장 작은 상수'가 이 정의와 같은 수이다. 출처 연습문제 6.1.16(tex:26922)은 λ 가 성분의 절댓값의 최대일 때 ‖A‖ ≤ λ√(mn) 을 보이라고 하고, 이 항목 (5)의 (iii)의 둘째 문장은 같은 꼴의 더 약한 어림 ‖T‖_op ≤ mnc 이다. 반례 '모든 성분이 1 인 2 × 2 행렬의 사상'의 행렬에서는 연습문제 6.1.16 의 어림 λ√(mn) = 2 가 등호이다. 연습문제 6.1.17(tex:26930: 0 이 아닌 성분이 있으면 ‖A‖ ≠ 0)은 (5)의 (i)에서 나오고, 확인 질문 '선형사상 $T : \\mathbb{R}^2 \\to \\mathbb{R}^2$의 행렬의 $(1, 2)$ 성분이 $-5$이면 $\\lVert T \\rVert_{\\mathrm{op}}$에 대해 무엇을 말할 수 있는가?'는 그 연습문제와 같은 발상이다. 연습문제 6.2.9 의 (a), (b)(6.2 Continuity and Differentiability of Transformations, tex:27972–27990: M(A) = max{|AX|/|X| : X ≠ 0} 이 있고 ‖A‖ 와 같다)는 이 항목의 (1)과 (2)가 같은 수를 준다는 것과 같은 내용이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(성분·행 어림 상수의 경계, x = 0 에서의 배율 문장). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$m$, $n$은 자연수이다. $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]을 주고, $\lVert \cdot \rVert$와 단위벡터는 그 내적이 정하는 [[norm-in-inner-product-space|노름]]의 것이며, $|\cdot|$은 [[absolute-value|절댓값]]이다. $L(\mathbb{R}^n, \mathbb{R}^m)$은 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 것이고, 영사상 $o$와 항등함수 $i_{\mathbb{R}^n}$은 [[linear-map-examples|선형사상의 예]]의 것이다. $T \in L(\mathbb{R}^n, \mathbb{R}^m)$의 행렬 $[T]$는 [[matrix-of-a-linear-map|선형사상의 행렬]]의 것이고, $[T]$의 $(j, k)$ 성분을 $[T]_{j,k}$로 쓴다. 행렬 $A$의 $\gamma_A$와 집합 $\mathcal{L}_A$는 [[largest-singular-value|가장 큰 특잇값과 행렬의 크기]]의 것이고, $\lVert A \rVert_F$는 [[bound-for-matrix-times-vector|행렬과 벡터의 곱의 어림]]의 프로베니우스 노름이다. 최댓값과 상한은 [[upper-bound-and-supremum|상계와 상한]]의 것이다.

**연산자 노름.** $T \in L(\mathbb{R}^n, \mathbb{R}^m)$이면 실수의 집합

$$
\{\lVert Tx \rVert : x \in \mathbb{R}^n,\ \lVert x \rVert = 1\}
$$

은 최댓값을 갖는다(아래 (1)). 그 최댓값을 $T$의 **연산자 노름**(operator norm)이라 하고 $\lVert T \rVert_{\mathrm{op}}$로 쓴다. [[upper-bound-and-supremum|상계와 상한]]의 (2)에 의해 이것은 위 집합의 상한이기도 하다. 선형사상에는 늘 아래첨자 $\mathrm{op}$을 붙여, 벡터의 노름 $\lVert x \rVert$와 구별한다.

다음이 성립한다. 아래에서 $T \in L(\mathbb{R}^n, \mathbb{R}^m)$이고, $j \in \{1, \dots, m\}$에 대하여 $r_j \in \mathbb{R}^n$은 $[T]$의 $j$번째 행([[matrix|행렬]]의 것. $k$에서의 값이 $[T]_{j,k}$인 $\mathbb{R}^n$의 원소)이다.

1. (가장 큰 특잇값) 위 집합은 $\mathcal{L}_{[T]}$와 같고 최댓값을 가지며, $\lVert T \rVert_{\mathrm{op}} = \gamma_{[T]}$이다. $\lVert Tx_0 \rVert = \lVert T \rVert_{\mathrm{op}}$인 단위벡터 $x_0 \in \mathbb{R}^n$이 있다. 또 $0 \le \lVert T \rVert_{\mathrm{op}}$이다.
2. (어림과 가장 작은 상수) 모든 $x \in \mathbb{R}^n$에서 $\lVert Tx \rVert \le \lVert T \rVert_{\mathrm{op}} \lVert x \rVert$이다. 실수 $c$가 모든 $x \in \mathbb{R}^n$에서 $\lVert Tx \rVert \le c\lVert x \rVert$를 만족하면 $0 \le c$이고 $\lVert T \rVert_{\mathrm{op}} \le c$이다. 또 모든 $x, y \in \mathbb{R}^n$에서 $\lVert Tx - Ty \rVert \le \lVert T \rVert_{\mathrm{op}} \lVert x - y \rVert$이므로, [[euclidean-metric-on-rn|유클리드 거리]]를 준 $\mathbb{R}^n$에서 $\mathbb{R}^m$으로의 사상 $T$는 [[lipschitz-map|립시츠 사상]]의 뜻으로 $\lVert T \rVert_{\mathrm{op}}$-립시츠이고 연속이다.
3. (영사상) $\lVert T \rVert_{\mathrm{op}} = 0$인 것은 정확히 $T = o$일 때이다. $T \ne o$이면 $0 < \lVert T \rVert_{\mathrm{op}}$이다.
4. (노름을 보존하는 사상) 모든 $x \in \mathbb{R}^n$에서 $\lVert Tx \rVert = \lVert x \rVert$이면 $\lVert T \rVert_{\mathrm{op}} = 1$이다. 특히 $\lVert i_{\mathbb{R}^n} \rVert_{\mathrm{op}} = 1$이다.
5. (성분, 열, 행과의 비교)
   - (i) 모든 $j \in \{1, \dots, m\}$와 $k \in \{1, \dots, n\}$에서 $|[T]_{j,k}| \le \lVert Te_k \rVert \le \lVert T \rVert_{\mathrm{op}}$이고, 모든 $j$에서 $\lVert r_j \rVert \le \lVert T \rVert_{\mathrm{op}}$이다.
   - (ii) $\lVert T \rVert_{\mathrm{op}} \le \lVert [T] \rVert_F$이다.
   - (iii) $c$가 실수라 하자. 모든 $j$에서 $\lVert r_j \rVert \le c$이면 $\lVert T \rVert_{\mathrm{op}} \le mc$이다. 모든 $j$, $k$에서 $|[T]_{j,k}| \le c$이면 $\lVert T \rVert_{\mathrm{op}} \le mnc$이다.
6. ($n = 1$과 $m = 1$)
   - (i) $n = 1$이면 $\lVert T \rVert_{\mathrm{op}} = \lVert Te_1 \rVert$이다.
   - (ii) $m = 1$이면 모든 $x \in \mathbb{R}^n$에서 $Tx = \langle r_1, x \rangle e_1$이고 $\lVert T \rVert_{\mathrm{op}} = \lVert r_1 \rVert$이다.
:::

:::english
Let $m$ and $n$ be natural numbers. Give $\mathbb{R}^n$ and $\mathbb{R}^m$ the standard inner product; $\lVert \cdot \rVert$ and unit vectors are those of the norm determined by that inner product, and $|\cdot|$ is the absolute value. $L(\mathbb{R}^n, \mathbb{R}^m)$ is as in the entry on spaces of linear maps, and the zero map $o$ and the identity function $i_{\mathbb{R}^n}$ are as in the entry on examples of linear maps. The matrix $[T]$ of $T \in L(\mathbb{R}^n, \mathbb{R}^m)$ is as in the entry on the matrix of a linear map, and the $(j, k)$ entry of $[T]$ is written $[T]_{j,k}$. For a matrix $A$, $\gamma_A$ and the set $\mathcal{L}_A$ are as in the entry on the largest singular value, and $\lVert A \rVert_F$ is the Frobenius norm. Maxima and suprema are as in the entry on upper bounds and suprema.

**Operator norm.** For $T \in L(\mathbb{R}^n, \mathbb{R}^m)$ the set of reals

$$
\{\lVert Tx \rVert : x \in \mathbb{R}^n,\ \lVert x \rVert = 1\}
$$

has a maximum ((1) below). This maximum is called the **operator norm** of $T$ and is written $\lVert T \rVert_{\mathrm{op}}$. By (2) of the entry on upper bounds and suprema it is also the supremum of the set. Linear maps always carry the subscript $\mathrm{op}$, to distinguish them from the norm $\lVert x \rVert$ of a vector.

The following hold. Below, $T \in L(\mathbb{R}^n, \mathbb{R}^m)$, and for $j \in \{1, \dots, m\}$, $r_j \in \mathbb{R}^n$ is the $j$th row of $[T]$ (the element of $\mathbb{R}^n$ whose value at $k$ is $[T]_{j,k}$).

1. (Largest singular value) The set above equals $\mathcal{L}_{[T]}$ and has a maximum, and $\lVert T \rVert_{\mathrm{op}} = \gamma_{[T]}$. There is a unit vector $x_0 \in \mathbb{R}^n$ with $\lVert Tx_0 \rVert = \lVert T \rVert_{\mathrm{op}}$. Also $0 \le \lVert T \rVert_{\mathrm{op}}$.
2. (Bound and smallest constant) $\lVert Tx \rVert \le \lVert T \rVert_{\mathrm{op}} \lVert x \rVert$ for every $x \in \mathbb{R}^n$. If a real number $c$ satisfies $\lVert Tx \rVert \le c\lVert x \rVert$ for every $x \in \mathbb{R}^n$, then $0 \le c$ and $\lVert T \rVert_{\mathrm{op}} \le c$. Moreover $\lVert Tx - Ty \rVert \le \lVert T \rVert_{\mathrm{op}} \lVert x - y \rVert$ for all $x, y \in \mathbb{R}^n$, so the map $T$ from $\mathbb{R}^n$ to $\mathbb{R}^m$ with the euclidean metrics is $\lVert T \rVert_{\mathrm{op}}$-Lipschitz in the sense of Lipschitz maps, and continuous.
3. (Zero map) $\lVert T \rVert_{\mathrm{op}} = 0$ exactly when $T = o$. If $T \ne o$, then $0 < \lVert T \rVert_{\mathrm{op}}$.
4. (Norm-preserving maps) If $\lVert Tx \rVert = \lVert x \rVert$ for every $x \in \mathbb{R}^n$, then $\lVert T \rVert_{\mathrm{op}} = 1$. In particular $\lVert i_{\mathbb{R}^n} \rVert_{\mathrm{op}} = 1$.
5. (Comparison with entries, columns and rows)
   - (i) For all $j \in \{1, \dots, m\}$ and $k \in \{1, \dots, n\}$, $|[T]_{j,k}| \le \lVert Te_k \rVert \le \lVert T \rVert_{\mathrm{op}}$, and $\lVert r_j \rVert \le \lVert T \rVert_{\mathrm{op}}$ for every $j$.
   - (ii) $\lVert T \rVert_{\mathrm{op}} \le \lVert [T] \rVert_F$.
   - (iii) Let $c$ be a real number. If $\lVert r_j \rVert \le c$ for every $j$, then $\lVert T \rVert_{\mathrm{op}} \le mc$. If $|[T]_{j,k}| \le c$ for all $j$, $k$, then $\lVert T \rVert_{\mathrm{op}} \le mnc$.
6. ($n = 1$ and $m = 1$)
   - (i) If $n = 1$, then $\lVert T \rVert_{\mathrm{op}} = \lVert Te_1 \rVert$.
   - (ii) If $m = 1$, then $Tx = \langle r_1, x \rangle e_1$ for every $x \in \mathbb{R}^n$, and $\lVert T \rVert_{\mathrm{op}} = \lVert r_1 \rVert$.
:::

## 직관

소리를 키우는 증폭기를 떠올려 봅시다. 들어오는 소리의 크기에 따라 나가는 소리가 몇 배로 커지는지는 소리마다 다를 수 있지만, 이 증폭기가 어떤 소리든 "많아야 몇 배까지" 키우는지를 하나의 수로 적을 수 있습니다. 선형사상 $T$에서 들어오는 소리가 벡터 $x$, 나가는 소리가 $Tx$, 크기가 노름이고, "많아야 몇 배"가 연산자 노름입니다. (2)가 이 비유를 그대로 옮긴 것입니다. $\lVert Tx \rVert \le c\lVert x \rVert$가 모든 $x$에서 성립하는 $c$ 가운데 가장 작은 것이 $\lVert T \rVert_{\mathrm{op}}$입니다.

선형이므로 $x$를 $2$배 하면 $Tx$도 $2$배가 되어, $0$이 아닌 $x$에서의 배율 $\lVert Tx \rVert / \lVert x \rVert$는 $x$의 방향에만 달려 있습니다. 그래서 노름이 $1$인 벡터만 보면 충분하고, 정의가 단위벡터 위의 최댓값입니다. 이 최댓값이 있다는 것과 그것이 행렬 $[T]$의 가장 큰 특잇값 $\gamma_{[T]}$라는 것은 선형대수 3 에서 이미 증명되어 있으므로, 이 항목은 그 수에 선형사상 쪽의 이름을 붙이고 해석에서 쓰는 비교를 모읍니다.

(5)는 연산자 노름과 행렬의 성분을 견줍니다. 성분 하나, 열 하나, 행 하나는 모두 연산자 노름 이하이고, 거꾸로 성분이 모두 작으면 연산자 노름도 작습니다. 뒤 항목들이 선형사상의 수렴과 연속을 성분으로 따질 때 이 두 방향을 씁니다. 다만 성분의 절댓값이 모두 $c$ 이하여도 연산자 노름은 $c$보다 클 수 있어서, 둘째 방향에는 $mn$ 같은 배수가 붙습니다(아래 반례).

## 성질의 증명

:::proof
"노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "특잇값 (n)"은 [[largest-singular-value|가장 큰 특잇값과 행렬의 크기]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "절댓값 (n)"은 [[absolute-value|절댓값]]의 번호, "거리 (n)"은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 번호이다. 실수의 계산 (K1)–(K12)는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다.

**준비.** [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해 모든 $x \in \mathbb{R}^n$에서 $Tx = [T]x$이다. 또 $[T]$의 $k$번째 열은 $Te_k$이므로([[matrix-of-a-linear-map|선형사상의 행렬]]의 정의), [[matrix|행렬]]의 열의 정의에 의해 $[T]_{j,k}$는 $Te_k$의 $j$에서의 값 $(Te_k)_j$이다. 노름 (8)에 의해 표준기저의 $e_k$는 단위벡터이다.

**(1).** $Tx = [T]x$이므로 두 집합 $\{\lVert Tx \rVert : \lVert x \rVert = 1\}$과 $\mathcal{L}_{[T]} = \{\lVert [T]x \rVert : \lVert x \rVert = 1\}$은 같은 원소를 가지고, 같은 집합이다. 특잇값 (2)에 의해 이 집합은 최댓값을 갖고 그 최댓값은 $\gamma_{[T]}$이다. 따라서 $\lVert T \rVert_{\mathrm{op}}$이 정해지고 $\lVert T \rVert_{\mathrm{op}} = \gamma_{[T]}$이다. 최댓값은 [[upper-bound-and-supremum|상계와 상한]]의 정의에 의해 그 집합의 원소이므로, 집합의 정의에 의해 $\lVert Tx_0 \rVert = \lVert T \rVert_{\mathrm{op}}$인 단위벡터 $x_0$이 있다. 또 $e_1$이 단위벡터이므로 $\lVert Te_1 \rVert$는 이 집합의 원소이고, 최댓값은 집합의 상계이므로 노름 (1)과 순서 (1)의 (v)에 의해 $0 \le \lVert Te_1 \rVert \le \lVert T \rVert_{\mathrm{op}}$이다.

**(2).** 특잇값 (3)에 의해 모든 $x$에서 $\lVert Tx \rVert = \lVert [T]x \rVert \le \gamma_{[T]} \lVert x \rVert = \lVert T \rVert_{\mathrm{op}} \lVert x \rVert$이다. 실수 $c$가 모든 $x$에서 $\lVert Tx \rVert \le c\lVert x \rVert$를 만족한다고 하자. $x = e_1$에 쓰면 $\lVert Te_1 \rVert \le c \cdot 1 = c$이고((K4)), 노름 (1)에 의해 $0 \le \lVert Te_1 \rVert$이므로 순서 (1)의 (v)에 의해 $0 \le c$이다. 그러면 특잇값 (3)의 둘째 문장에 의해 $\gamma_{[T]} \le c$, 곧 $\lVert T \rVert_{\mathrm{op}} \le c$이다.

$x, y \in \mathbb{R}^n$이면 [[linear-map|선형사상]]의 (T2)에 의해 $Tx - Ty = T(x - y)$이므로, 첫 문장을 $x - y$에 쓰면 $\lVert Tx - Ty \rVert \le \lVert T \rVert_{\mathrm{op}} \lVert x - y \rVert$이다. 거리의 정의 $d(u, v) = \lVert u - v \rVert$로 읽으면 이것은 $d(Tx, Ty) \le \lVert T \rVert_{\mathrm{op}}\, d(x, y)$이고, (1)에 의해 $0 \le \lVert T \rVert_{\mathrm{op}}$이므로 $T$는 [[lipschitz-map|립시츠 사상]]의 정의대로 $\lVert T \rVert_{\mathrm{op}}$-립시츠이다. 그 항목의 (3)에 의해 $T$는 연속이다.

**(3).** $T = o$이면 모든 $x$에서 $Tx = 0_{\mathbb{R}^m}$이고 노름 (1)에 의해 $\lVert Tx \rVert = 0 = 0\lVert x \rVert$이다((K9)). (2)의 둘째 문장을 $c = 0$에 쓰면 $\lVert T \rVert_{\mathrm{op}} \le 0$이고, (1)과 순서 (1)의 (ii)에 의해 $\lVert T \rVert_{\mathrm{op}} = 0$이다. 거꾸로 $\lVert T \rVert_{\mathrm{op}} = 0$이면 (2)에 의해 모든 $x$에서 $\lVert Tx \rVert \le 0\lVert x \rVert = 0$이고, 노름 (1)과 순서 (1)의 (ii)에 의해 $\lVert Tx \rVert = 0$, 곧 $Tx = 0_{\mathbb{R}^m}$이다. 두 함수 $T$와 $o$는 정의역이 같고 모든 점에서 값이 같으므로 [[function|함수]]의 같음에 의해 $T = o$이다. 끝으로 $T \ne o$이면 방금 보인 것에 의해 $\lVert T \rVert_{\mathrm{op}} \ne 0$이고, (1)의 $0 \le \lVert T \rVert_{\mathrm{op}}$와 함께 $0 < \lVert T \rVert_{\mathrm{op}}$이다.

**(4).** 모든 $x$에서 $\lVert Tx \rVert = \lVert x \rVert$이면, 단위벡터 $x$마다 $\lVert Tx \rVert = 1$이므로 정의의 집합의 원소는 모두 $1$이고, $e_1$이 단위벡터이므로 $1$은 그 원소이다. 곧 그 집합은 $\{1\}$이고 최댓값은 $1$이다. 항등함수는 $i_{\mathbb{R}^n} x = x$이므로 이 조건을 만족한다($m = n$).

**(5)의 (i).** 거리 (3)의 (i)을 $Te_k$와 $0_{\mathbb{R}^m}$에 쓰고 거리 (2)의 $d(y, 0_{\mathbb{R}^m}) = \lVert y \rVert$로 읽으면 $|(Te_k)_j - 0| \le \lVert Te_k \rVert$, 곧 준비에 의해 $|[T]_{j,k}| \le \lVert Te_k \rVert$이다. (2)와 $\lVert e_k \rVert = 1$에 의해 $\lVert Te_k \rVert \le \lVert T \rVert_{\mathrm{op}}$이다.

행에 대해서는, [[standard-inner-product|표준내적]]의 (3)에 의해 $([T]r_j)_j = \langle r_j, r_j \rangle$이고 노름 (2)와 [[power-of-a-real-number|거듭제곱]]의 (1)에 의해 이것은 $\lVert r_j \rVert^2 = \lVert r_j \rVert \lVert r_j \rVert$이다. 절댓값 (6), 앞 문단과 같은 거리 (3)의 (i)의 쓰임, (2)를 차례로 쓰면
$$
\begin{aligned}
\lVert r_j \rVert \lVert r_j \rVert &= ([T]r_j)_j \le |([T]r_j)_j| \\
&\le \lVert [T]r_j \rVert = \lVert Tr_j \rVert \\
&\le \lVert T \rVert_{\mathrm{op}} \lVert r_j \rVert
\end{aligned}
$$
이다. $r_j = 0_{\mathbb{R}^n}$이면 노름 (1)에 의해 $\lVert r_j \rVert = 0 \le \lVert T \rVert_{\mathrm{op}}$이다. $r_j \ne 0_{\mathbb{R}^n}$이면 노름 (1)에 의해 $0 < \lVert r_j \rVert$이고, 순서 (6)의 (iv)에 의해 위 부등식에서 $\lVert r_j \rVert \le \lVert T \rVert_{\mathrm{op}}$이다.

**(5)의 (ii).** (1)과 특잇값 (5)에 의해 $\lVert T \rVert_{\mathrm{op}} = \gamma_{[T]} \le \lVert [T] \rVert_F$이다.

**(5)의 (iii).** 모든 $j$에서 $\lVert r_j \rVert \le c$라 하고 $x \in \mathbb{R}^n$이라 하자. 표준내적의 (3)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해, 모든 $j$에서
$$
\begin{aligned}
|(Tx)_j| &= |\langle r_j, x \rangle| \\
&\le \lVert r_j \rVert \lVert x \rVert \le c\lVert x \rVert
\end{aligned}
$$
이다(마지막은 $0 \le \lVert x \rVert$와 순서 (4)의 (iii)). 성분이 모두 $(Tx)_j - 0$이므로, 거리 (3)의 (iii)을 $\mathbb{R}^m$의 두 점 $Tx$, $0_{\mathbb{R}^m}$과 실수 $c\lVert x \rVert$에 쓰면 $d(Tx, 0_{\mathbb{R}^m}) \le m(c\lVert x \rVert)$, 곧 거리 (2)와 (K2)에 의해 $\lVert Tx \rVert \le (mc)\lVert x \rVert$이다. 이것이 모든 $x$에서 성립하므로 (2)의 둘째 문장에 의해 $\lVert T \rVert_{\mathrm{op}} \le mc$이다.

모든 $j$, $k$에서 $|[T]_{j,k}| \le c$라 하자. $r_j$의 $k$에서의 값은 $[T]_{j,k} = [T]_{j,k} - 0$이므로, 거리 (3)의 (iii)을 $\mathbb{R}^n$의 두 점 $r_j$, $0_{\mathbb{R}^n}$에 쓰면 $\lVert r_j \rVert = d(r_j, 0_{\mathbb{R}^n}) \le nc$이다. 이것이 모든 $j$에서 성립하므로 앞 문단을 $nc$에 쓰면 $\lVert T \rVert_{\mathrm{op}} \le m(nc) = mnc$이다((K2)).

**(6)의 (i).** $n = 1$이라 하자. $x \in \mathbb{R}^1$이면 [[standard-basis|표준기저]]의 (3)에 의해 $x = x_1 e_1$이므로, $T$의 선형성 (T-배)에 의해 $Tx = x_1 Te_1$이고 노름 (3)에 의해 $\lVert Tx \rVert = |x_1| \lVert Te_1 \rVert$, $\lVert x \rVert = |x_1| \lVert e_1 \rVert = |x_1|$이다. 따라서 모든 $x$에서 $\lVert Tx \rVert = \lVert Te_1 \rVert \lVert x \rVert$이고((K1)), (2)의 둘째 문장에 의해 $\lVert T \rVert_{\mathrm{op}} \le \lVert Te_1 \rVert$이다. (5)의 (i)을 $k = 1$에 쓰면 $\lVert Te_1 \rVert \le \lVert T \rVert_{\mathrm{op}}$이므로 순서 (1)의 (ii)에 의해 둘은 같다.

**(6)의 (ii).** $m = 1$이라 하자. $x \in \mathbb{R}^n$이면 $Tx \in \mathbb{R}^1$이고, 표준기저의 (3)에 의해 $Tx = (Tx)_1 e_1$이며, 표준내적의 (3)에 의해 $(Tx)_1 = ([T]x)_1 = \langle r_1, x \rangle$이다. 따라서 $Tx = \langle r_1, x \rangle e_1$이고, 노름 (3)과 코시–슈바르츠 부등식의 (2)에 의해 $\lVert Tx \rVert = |\langle r_1, x \rangle| \lVert e_1 \rVert = |\langle r_1, x \rangle| \le \lVert r_1 \rVert \lVert x \rVert$이다. (2)의 둘째 문장에 의해 $\lVert T \rVert_{\mathrm{op}} \le \lVert r_1 \rVert$이고, (5)의 (i)에 의해 $\lVert r_1 \rVert \le \lVert T \rVert_{\mathrm{op}}$이므로 순서 (1)의 (ii)에 의해 둘은 같다.
:::

## 예시와 반례

:::example[ℝ³ 에서 ℝ¹ 로 가는 사상]
$1 \times 3$ 행렬 $A = (2\ \ {-1}\ \ 2)$에 대하여 $T = T_A : \mathbb{R}^3 \to \mathbb{R}^1$로 둡니다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $Tx$의 $1$에서의 값은 $2x_1 - x_2 + 2x_3$, 곧 $Tx = (2x_1 - x_2 + 2x_3)e_1$이고, 같은 항목의 (2)에 의해 $T$는 선형사상이며 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[T] = A$입니다. 그 첫째 행은 $r_1 = (2, -1, 2)$입니다. (6)의 (ii)에 의해 $\lVert T \rVert_{\mathrm{op}} = \lVert r_1 \rVert = \sqrt{4 + 1 + 4} = 3$입니다($3 \cdot 3 = 9$이고 $0 \le 3$이므로 [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 $\sqrt{9} = 3$). 실제로 $x = (2, -1, 2)$이면 $\lVert x \rVert = 3$이고 $Tx = (4 + 1 + 4)e_1 = 9e_1$이므로 $\lVert Tx \rVert = 9 = 3\lVert x \rVert$로 (2)의 부등식이 등호가 됩니다.

성분의 절댓값은 $2$, $1$, $2$이고 모두 $3$ 이하입니다((5)의 (i)). 프로베니우스 노름도 $\sqrt{4 + 1 + 4} = 3$이어서, 행이 하나인 이 경우에는 (5)의 (ii)도 등호입니다.
:::

:::counterexample[모든 성분이 1 인 2 × 2 행렬의 사상]
네 성분이 모두 $1$인 $2 \times 2$ 행렬 $A$에 대하여 $T = T_A : \mathbb{R}^2 \to \mathbb{R}^2$로 두면, 앞 예시와 같은 이유로 $T$는 선형사상이고 $[T] = A$이며 $Tx = (x_1 + x_2, x_1 + x_2)$입니다. 그런데 $x = (1, 1)$이면 $Tx = (2, 2)$이고, [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\lVert Tx \rVert = \sqrt{8} = \sqrt{4}\sqrt{2} = 2\sqrt{2} = 2\lVert x \rVert$이므로, (2)의 $\lVert Tx \rVert \le \lVert T \rVert_{\mathrm{op}} \lVert x \rVert$에서 $2\sqrt{2} \le \lVert T \rVert_{\mathrm{op}}\sqrt{2}$, 곧 $2 \le \lVert T \rVert_{\mathrm{op}}$입니다($0 < \sqrt{2}$, 순서 (6)의 (iv)). 그래서 이 사상에서는 "성분의 절댓값이 모두 $c$ 이하이면 연산자 노름도 $c$ 이하"가 $c = 1$로 성립하지 않습니다.

실제 값은 $2$입니다. 모든 $x$에서 $\langle Tx, Tx \rangle = 2(x_1 + x_2)^2$이고, $2(x_1^2 + x_2^2) - (x_1 + x_2)^2 = (x_1 - x_2)^2 \ge 0$이므로 $\langle Tx, Tx \rangle \le 4\langle x, x \rangle = \langle 2x, 2x \rangle$이고, 노름 (2)와 (3)에 의해 $\lVert Tx \rVert \le \lVert 2x \rVert = 2\lVert x \rVert$입니다. (2)의 둘째 문장에 의해 $\lVert T \rVert_{\mathrm{op}} \le 2$입니다. (5)의 (iii)이 주는 어림은 $mnc = 2 \cdot 2 \cdot 1 = 4$입니다.
:::

## 확인 질문

:::check[선형사상 $T : \mathbb{R}^2 \to \mathbb{R}^2$의 행렬의 $(1, 2)$ 성분이 $-5$이면 $\lVert T \rVert_{\mathrm{op}}$에 대해 무엇을 말할 수 있는가?]
(5)의 (i)에 의해 $|[T]_{1,2}| = 5 \le \lVert T \rVert_{\mathrm{op}}$입니다. 다른 성분이 무엇이든 연산자 노름은 $5$ 이상입니다.
:::

:::check[모든 $x \in \mathbb{R}^2$에서 $\lVert Tx \rVert \le 3\lVert x \rVert$이고 $\lVert Te_2 \rVert = 3$인 선형사상 $T : \mathbb{R}^2 \to \mathbb{R}^4$의 연산자 노름은?]
(2)의 둘째 문장에 의해 $\lVert T \rVert_{\mathrm{op}} \le 3$이고, (5)의 (i)에 의해 $3 = \lVert Te_2 \rVert \le \lVert T \rVert_{\mathrm{op}}$입니다. 순서 (1)의 (ii)에 의해 $\lVert T \rVert_{\mathrm{op}} = 3$입니다.
:::
