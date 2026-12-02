---
title: 연산자 노름의 예
title_en: Examples of Operator Norms
aliases: [대각행렬의 연산자 노름, 직교행렬의 연산자 노름, 가역 판정의 경계, examples of operator norms, operator norm of a diagonal matrix]
kind: proposition
field: real-analysis
msc: ["47A30", "15A60"]
level: undergrad
summary: 대각행렬의 사상의 연산자 노름은 대각성분의 절댓값 가운데 가장 큰 것이고, 직교행렬의 사상의 연산자 노름은 1 이며, x 를 ⟨b, x⟩a 로 보내는 사상의 연산자 노름은 ‖a‖‖b‖ 이다. 또 모든 가역 선형사상 A 에는 A 와의 거리가 정확히 1/‖A⁻¹‖ 인 가역이 아닌 선형사상이 있어서, 가까운 사상이 가역이라는 판정의 문턱은 더 넓힐 수 없다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, vector-space-basic-properties, linear-map, standard-basis, matrix, matrix-vector-product, matrix-product, matrix-of-a-linear-map, transpose, eigenvalue-and-eigenvector, diagonalizable, orthogonal-matrix, self-adjoint-map, inner-product-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, largest-singular-value, operator-norm, operator-norm-properties, invertible-linear-maps]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.2절 8.2.1소절 Norms, Definition 8.2.3 뒤의 예 (pp.21–22); 8.2.4소절 연습문제 8.2.5, 8.2.6 (p.32), 8.2.16 (p.33)"
    checked: original
    note: "(1)은 출처 연습문제 8.2.5 a)(p.32: 대각성분이 1, 2 인 대각행렬의 연산자 노름을 구하라)를 일반의 대각행렬로 한 것이고, 예시 '대각성분이 3, −5, 1 인 대각행렬'은 그 연습문제와 같은 발상이다. 출처 연습문제 8.2.5 b)(p.32)의 행렬 (0 1; −1 0) 은 직교행렬이므로, 그 연습문제가 묻는 노름 1 은 (2)로 얻는다. 확인 질문 '$\\mathbb{R}^3$에서 $x = (x_1, x_2, x_3)$을 $(x_2, x_3, x_1)$로 보내는 선형사상의 연산자 노름은?'은 노름을 보존하는 사상의 연산자 노름을 묻는다는 점에서 연습문제 8.2.5 b)와 같은 발상이다. (3)은 출처 연습문제 8.2.6 a), b)(p.32: x 를 xa 로 보내는 사상과 x 를 b · x 로 보내는 사상의 노름)의 두 경우를 하나로 합친 꼴이다. (4)는 출처 연습문제 8.2.16 a)(p.33: 모든 가역 A 에 대해 ‖A − B‖ = 1/‖A⁻¹‖ 이고 B 가 가역이 아닌 B 를 찾아라)와 같은 진술이다. 출처의 힌트는 x₁ 을 x₁ · x_j = 0 (j ≥ 2) 인 기저로 늘려 (A − B)x_j = 0 이 되게 하라는 것이고, 이 항목은 그 대신 (3)의 꼴의 사상으로 B 를 만든다. 반례 '경계에서 가역이 아닌 사상'은 그 연습문제의 한 경우이다. 출처 p.22 의 예(x + y, 2x 로 보내는 사상의 노름 √(3 + √5))는 단위벡터를 매개변수로 써서 최댓값을 구하는데, 이 항목의 계산은 선형대수 3 의 largest-singular-value 의 고윳값과 (3)의 어림으로 한다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(평균값 부등식의 φ(b) = φ(a) 경우를 출처 원문과 대조, 뒤 단원이 쓸 진술 경로 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$m$, $n$은 자연수이다. $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 주고, 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$과 행렬 $[T]$는 [[operator-norm|선형사상의 연산자 노름]]의 것이다. $[T]$는 식으로 나타낸 행렬이지만, 그 $(j, k)$ 성분은 괄호를 더 치지 않고 $[T]_{j,k}$로 쓴다. $|\cdot|$은 [[absolute-value|절댓값]]이고, 대각행렬 $\operatorname{diag}(d_1, \dots, d_n)$은 [[diagonalizable|대각화 가능]]의 것이고, 직교행렬은 [[orthogonal-matrix|직교행렬]]의 것이며, $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 사상이다. 가역 선형사상과 $A^{-1}$은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이다.

1. (대각행렬) $d_1, \dots, d_n$이 실수이고 $T = T_{\operatorname{diag}(d_1, \dots, d_n)}$이면 모든 $k$에서 $[T]_{k,k} = d_k$이고, $\lVert T \rVert_{\mathrm{op}}$은 집합 $\{|d_1|, \dots, |d_n|\}$의 최댓값이다. 특히 실수 $\alpha$에 대하여 $x$에서의 값이 $\alpha x$인 사상의 연산자 노름은 $|\alpha|$이다.
2. (직교행렬) $Q$가 $n \times n$ 직교행렬이면 모든 $x \in \mathbb{R}^n$에서 $\lVert Qx \rVert = \lVert x \rVert$이고 $\lVert T_Q \rVert_{\mathrm{op}} = 1$이다.
3. (내적으로 정한 사상) $a \in \mathbb{R}^m$, $b \in \mathbb{R}^n$이면 $x$에서의 값이 $\langle b, x \rangle a$인 함수 $T : \mathbb{R}^n \to \mathbb{R}^m$은 선형사상이고 $\lVert T \rVert_{\mathrm{op}} = \lVert a \rVert \lVert b \rVert$이다.
4. (가역 판정의 경계) $A \in L(\mathbb{R}^n, \mathbb{R}^n)$이 가역이면, 가역이 아닌 $B \in L(\mathbb{R}^n, \mathbb{R}^n)$으로서 $\lVert A - B \rVert_{\mathrm{op}} = 1/\lVert A^{-1} \rVert_{\mathrm{op}}$인 것이 있다. 따라서 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (3)의 가정 $\lVert A - B \rVert_{\mathrm{op}} < 1/\lVert A^{-1} \rVert_{\mathrm{op}}$을 $\lVert A - B \rVert_{\mathrm{op}} \le 1/\lVert A^{-1} \rVert_{\mathrm{op}}$으로 바꾸면 결론이 성립하지 않는 $A$와 $B$가 있다.
:::

:::english
Let $m$ and $n$ be natural numbers. Give $\mathbb{R}^n$ and $\mathbb{R}^m$ the standard inner product and its norm $\lVert \cdot \rVert$; the operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ and the matrix $[T]$ are as in the entry on the operator norm of a linear map. Although $[T]$ is a matrix given by an expression, its $(j, k)$ entry is written $[T]_{j,k}$ without further parentheses. The diagonal matrix $\operatorname{diag}(d_1, \dots, d_n)$ is as in the entry on diagonalizability, orthogonal matrices are as in the entry on orthogonal matrices, and $T_A$ is the map of (2) of the entry on matrix-vector products. Invertible linear maps and $A^{-1}$ are as in the entry on the set of invertible linear maps.

1. (Diagonal matrices) If $d_1, \dots, d_n$ are real numbers and $T = T_{\operatorname{diag}(d_1, \dots, d_n)}$, then $[T]_{k,k} = d_k$ for every $k$, and $\lVert T \rVert_{\mathrm{op}}$ is the maximum of the set $\{|d_1|, \dots, |d_n|\}$. In particular, for a real number $\alpha$, the map whose value at $x$ is $\alpha x$ has operator norm $|\alpha|$.
2. (Orthogonal matrices) If $Q$ is an $n \times n$ orthogonal matrix, then $\lVert Qx \rVert = \lVert x \rVert$ for every $x \in \mathbb{R}^n$ and $\lVert T_Q \rVert_{\mathrm{op}} = 1$.
3. (Maps defined by an inner product) If $a \in \mathbb{R}^m$ and $b \in \mathbb{R}^n$, then the function $T : \mathbb{R}^n \to \mathbb{R}^m$ whose value at $x$ is $\langle b, x \rangle a$ is a linear map and $\lVert T \rVert_{\mathrm{op}} = \lVert a \rVert \lVert b \rVert$.
4. (The threshold of the invertibility criterion) If $A \in L(\mathbb{R}^n, \mathbb{R}^n)$ is invertible, then there is a non-invertible $B \in L(\mathbb{R}^n, \mathbb{R}^n)$ with $\lVert A - B \rVert_{\mathrm{op}} = 1/\lVert A^{-1} \rVert_{\mathrm{op}}$. Hence if the hypothesis $\lVert A - B \rVert_{\mathrm{op}} < 1/\lVert A^{-1} \rVert_{\mathrm{op}}$ of (3) of the entry on the set of invertible linear maps is replaced by $\lVert A - B \rVert_{\mathrm{op}} \le 1/\lVert A^{-1} \rVert_{\mathrm{op}}$, there are $A$ and $B$ for which the conclusion fails.
:::

## 직관

연산자 노름을 정의만으로 구하려면 단위벡터 전체에서 $\lVert Tx \rVert$의 최댓값을 찾아야 해서 번거롭습니다. 이 항목은 바로 계산되는 경우를 모읍니다. 대각행렬은 각 좌표축 방향을 따로 늘리므로, 가장 많이 늘리는 축의 배율이 연산자 노름입니다((1)). 직교행렬은 길이를 바꾸지 않습니다((2)). $x$를 $\langle b, x \rangle a$로 보내는 사상은 $x$의 $b$ 방향의 성분만 재어 $a$ 방향으로 내보내므로, $x$가 $b$와 같은 방향일 때 가장 크게 늘어납니다((3)).

(4)는 가역 판정의 문턱이 정확하다는 것입니다. 찰흙 덩이로 비유하면, 물체를 가장 많이 줄이는 방향 하나를 찾아 그 방향만 납작하게 눌러 버리면 가역이 아닌 사상이 되는데, 그렇게 바꾸는 데 드는 크기가 정확히 $1/\lVert A^{-1} \rVert_{\mathrm{op}}$입니다. 여기서 "가장 많이 줄이는 방향"이 $A^{-1}$이 가장 크게 늘리는 단위벡터 $y_0$를 $A^{-1}$로 옮긴 방향 $u$이고, "누르는 것"이 $x$를 $\langle u, x \rangle Au$로 보내는 (3)의 꼴의 사상을 빼서 $u$를 $0$으로 보내는 것입니다.

## 증명

:::idea
(1)과 (2)는 [[largest-singular-value|가장 큰 특잇값과 행렬의 크기]]의 대칭행렬과 직교행렬의 경우이다. (3)은 코시–슈바르츠 부등식과 $x = b$의 값이다. (4)는 $A^{-1}$이 가장 크게 늘리는 단위벡터로 방향 $u$를 정하고, $A$에서 $u$ 방향의 성분만 남기는 사상을 빼서 $u$를 $0$으로 보내게 한다.
:::

:::hint
대각행렬은 대칭이고, 그 고윳값은 대각성분입니다.
:::

:::hint
(4)에서 $\lVert A^{-1}y_0 \rVert = \lVert A^{-1} \rVert_{\mathrm{op}}$인 단위벡터 $y_0$로 $u = \lVert A^{-1} \rVert_{\mathrm{op}}^{-1} A^{-1}y_0$을 두고, $x$를 $Ax - \langle u, x \rangle Au$로 보내는 사상을 봅니다.
:::

:::proof
"연산자 노름 (n)"은 [[operator-norm|선형사상의 연산자 노름]]의 번호, "특잇값 (n)"은 [[largest-singular-value|가장 큰 특잇값과 행렬의 크기]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 벡터의 계산은 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)로 한다.

**(1).** $D = \operatorname{diag}(d_1, \dots, d_n)$이라 하자. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[T] = D$이고, [[diagonalizable|대각화 가능]]의 (1)에 의해 $[T]_{k,k} = d_k$이다. $D$의 $(j, k)$ 성분은 $j \ne k$이면 $0$이므로, [[transpose|전치행렬]]의 정의에 의해 $D^T$의 $(j, k)$ 성분 $d_{k,j}$는 $D$의 $(j, k)$ 성분과 같고([[matrix|행렬]]의 (2)), $D^T = D$, 곧 $D$는 [[self-adjoint-map|대칭행렬]]이다. 연산자 노름 (1)에 의해 $\lVert T \rVert_{\mathrm{op}} = \gamma_D$이다. 특잇값 (8)의 (ii)에 의해 $|\mu| = \gamma_D$인 $D$의 [[eigenvalue-and-eigenvector|고윳값]] $\mu$가 있고, 대각화 가능의 (4)에 의해 $\mu = d_{k_0}$인 $k_0$이 있다. 또 대각화 가능의 (4)에 의해 모든 $d_k$는 $D$의 고윳값이므로 특잇값 (6)에 의해 $|d_k| \le \gamma_D$이다. 따라서 $\gamma_D$는 집합 $\{|d_1|, \dots, |d_n|\}$의 원소이고 상계이므로, [[upper-bound-and-supremum|상계와 상한]]의 정의에 의해 그 최댓값이다. 끝 문장은 모든 $d_k$를 $\alpha$로 둔 것이다. 대각화 가능의 (2)에 의해 $\operatorname{diag}(\alpha, \dots, \alpha)x$의 $k$번째 값은 $\alpha x_k$이므로 이 사상은 $x$를 $\alpha x$로 보내고, 그 최댓값은 $\max\{|\alpha|\} = |\alpha|$이다.

**(2).** 특잇값 (8)의 (i)에 의해 $\mathcal{L}_Q = \{1\}$이고 $\gamma_Q = 1$이므로 연산자 노름 (1)에 의해 $\lVert T_Q \rVert_{\mathrm{op}} = 1$이다. [[orthogonal-matrix|직교행렬]]의 (2)의 (아)에 의해 모든 $x$에서 $\lVert Qx \rVert = \lVert x \rVert$이다.

**(3).** 선형성: [[inner-product-space|내적과 내적공간]]의 (1)(둘째 자리에 대한 선형성)에 의해 모든 $x$, $y$와 실수 $\alpha$, $\beta$에서 $\langle b, \alpha x + \beta y \rangle = \alpha\langle b, x \rangle + \beta\langle b, y \rangle$이고, 벡터공간의 분배 법칙과 결합 법칙에 의해 $\langle b, \alpha x + \beta y \rangle a = \alpha(\langle b, x \rangle a) + \beta(\langle b, y \rangle a)$이다. [[linear-map|선형사상]]의 (T3)에 의해 $T$는 선형사상이다.

노름: 노름 (3)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $\lVert Tx \rVert = |\langle b, x \rangle| \lVert a \rVert \le (\lVert a \rVert\lVert b \rVert)\lVert x \rVert$이므로((K1), (K2), 순서 (4)의 (iii)), 연산자 노름 (2)의 둘째 문장에 의해 $\lVert T \rVert_{\mathrm{op}} \le \lVert a \rVert \lVert b \rVert$이다. $b = 0_{\mathbb{R}^n}$이면 노름 (1)에 의해 오른쪽은 $0$이고 연산자 노름 (1)의 $0 \le \lVert T \rVert_{\mathrm{op}}$과 함께 둘은 같다. $b \ne 0_{\mathbb{R}^n}$이면 노름 (2)에 의해 $Tb = \langle b, b \rangle a = \lVert b \rVert^2 a$이므로, 연산자 노름 (2)에 의해
$$
\begin{aligned}
\lVert b \rVert \lVert b \rVert \lVert a \rVert &= \lVert Tb \rVert \\
&\le \lVert T \rVert_{\mathrm{op}} \lVert b \rVert
\end{aligned}
$$
이다. 노름 (1)에 의해 $0 < \lVert b \rVert$이므로 순서 (6)의 (iv)에 의해 $\lVert a \rVert\lVert b \rVert \le \lVert T \rVert_{\mathrm{op}}$이고, 순서 (1)의 (ii)에 의해 $\lVert T \rVert_{\mathrm{op}} = \lVert a \rVert \lVert b \rVert$이다.

**(4).** $\mu = \lVert A^{-1} \rVert_{\mathrm{op}}$로 두면 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (2)에 의해 $0 < \mu$이다. 연산자 노름 (1)을 $A^{-1}$에 쓰면 $\lVert A^{-1}y_0 \rVert = \mu$인 단위벡터 $y_0$이 있다. $u = \mu^{-1}A^{-1}y_0$으로 두면 노름 (3)에 의해 $\lVert u \rVert = \mu^{-1}\mu = 1$이고, 선형성과 $A(A^{-1}y_0) = y_0$에 의해 $Au = \mu^{-1}y_0$이며 $\lVert Au \rVert = \mu^{-1}$이다.

$R : \mathbb{R}^n \to \mathbb{R}^n$을 $x$에서의 값이 $\langle u, x \rangle (Au)$인 사상으로 두면, (3)을 $a = Au$, $b = u$에 쓰면 $R$은 선형사상이고 $\lVert R \rVert_{\mathrm{op}} = \lVert Au \rVert \lVert u \rVert = \mu^{-1}$이다. $B = A - R$로 두면 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (1)에 의해 $Bu = Au - \langle u, u \rangle Au = Au - 1 \cdot Au = 0_{\mathbb{R}^n}$이다(노름 (4)에 의해 $\langle u, u \rangle = 1$). $u \ne 0_{\mathbb{R}^n}$이므로(노름 (4)) 가역 선형사상의 (1)의 (다)가 성립하지 않고, $B$는 가역이 아니다. 끝으로 벡터공간의 계산으로 $A - B = A - (A - R) = R$이므로 $\lVert A - B \rVert_{\mathrm{op}} = \mu^{-1}$이다.

둘째 문장: 이 $A$와 $B$는 $\lVert A - B \rVert_{\mathrm{op}} \le 1/\lVert A^{-1} \rVert_{\mathrm{op}}$을 만족하지만 $B$는 가역이 아니다.
:::

## 예시와 반례

:::example[대각성분이 3, −5, 1 인 대각행렬]
$T = T_{\operatorname{diag}(3, -5, 1)} : \mathbb{R}^3 \to \mathbb{R}^3$이면 $Tx = (3x_1, -5x_2, x_3)$이고, (1)에 의해 $\lVert T \rVert_{\mathrm{op}} = \max\{3, 5, 1\} = 5$입니다. 실제로 $\lVert Tx \rVert^2 = 9x_1^2 + 25x_2^2 + x_3^2 \le 25\lVert x \rVert^2$이고, [[standard-basis|표준기저]]의 $e_2$에서 $Te_2 = -5e_2$입니다. 대각행렬에서는 (1)에 의해 성분의 절댓값의 최댓값이 늘 연산자 노름과 같고, 프로베니우스 노름 $\sqrt{9 + 25 + 1} = \sqrt{35}$는 $5$보다 큽니다.
:::

:::example[내적으로 정한 ℝ³ 위의 사상]
$a = (1, 2, 2)$, $b = (0, 3, 4)$이면 $\lVert a \rVert = 3$, $\lVert b \rVert = 5$이므로 (3)에 의해 $x$를 $\langle b, x \rangle a = (3x_2 + 4x_3)(1, 2, 2)$로 보내는 사상의 연산자 노름은 $15$입니다. $x = b$에서 $\langle b, b \rangle = 25$이고 그 값은 $25a$, 노름은 $75 = 15 \cdot 5$이어서 연산자 노름의 (2)의 부등식이 등호입니다. 이 사상의 행렬의 $(j, k)$ 성분은 $a_jb_k$이고, 성분의 절댓값의 최댓값은 $2 \cdot 4 = 8$로 연산자 노름보다 작습니다.
:::

:::counterexample[경계에서 가역이 아닌 사상]
$A = T_{\operatorname{diag}(1, 3)}$은 가역이고 $A^{-1} = T_{\operatorname{diag}(1, 1/3)}$이므로([[diagonalizable|대각화 가능]]의 (3)에 의해 두 대각행렬의 곱은 $I_2$이고, [[matrix-product|행렬의 곱]]의 (1)에 의해 두 사상의 합성은 $T_{I_2}$, 곧 항등함수) (1)에 의해 $\lVert A^{-1} \rVert_{\mathrm{op}} = \max\{1, \tfrac{1}{3}\} = 1$입니다. $B = T_{\operatorname{diag}(0, 3)}$이면 [[matrix-vector-product|행렬과 벡터의 곱]]의 (4)에 의해 $A - B = T_{\operatorname{diag}(1, 0)}$이고 그 연산자 노름은 $1 = 1/\lVert A^{-1} \rVert_{\mathrm{op}}$인데, $Be_1 = 0_{\mathbb{R}^2}$이므로 $B$는 가역이 아닙니다. 그래서 이 두 사상에서는 "$\lVert A - B \rVert_{\mathrm{op}} \le 1/\lVert A^{-1} \rVert_{\mathrm{op}}$이면 $B$가 가역"이 성립하지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{R}^2$에서 $x$를 $(x_1 + x_2)(1, -1)$로 보내는 사상의 연산자 노름은?]
$x_1 + x_2 = \langle (1, 1), x \rangle$이므로 (3)을 $a = (1, -1)$, $b = (1, 1)$에 쓰면 연산자 노름은 $\sqrt{2} \cdot \sqrt{2} = 2$입니다.
:::

:::check[$\mathbb{R}^3$에서 $x = (x_1, x_2, x_3)$을 $(x_2, x_3, x_1)$로 보내는 선형사상의 연산자 노름은?]
$\lVert (x_2, x_3, x_1) \rVert^2 = x_2^2 + x_3^2 + x_1^2 = \lVert x \rVert^2$이므로 모든 $x$에서 노름이 보존되고, [[operator-norm|연산자 노름]]의 (4)에 의해 연산자 노름은 $1$입니다.
:::
