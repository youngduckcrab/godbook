---
title: 관측가능성의 예
title_en: Examples of observability
aliases: [위치만 재는 이중 적분기, 합만 재는 두 진동자, 대각계의 관측가능성, observability of the double integrator, two oscillators with summed output, observability of diagonal systems]
kind: proposition
field: control-theory
msc: ["93B07", "93C05"]
level: undergrad
summary: 이중 적분기에서는 출력에 위치가 섞여 있어야 하고, 두 진동자의 변위의 합만 재면 진동수가 다를 때에만 각각을 알 수 있다. 고윳값이 서로 다른 대각행렬의 계에서는 네 부분의 분해를 행렬의 행과 열에서 바로 읽는다.
requires: [observability, observability-gramian, kalman-rank-condition, invertibility-of-vandermonde-matrix, duality-of-controllability-and-observability, orthogonal-complement, kalman-decomposition]
proof: full
sources:
  - ref: nguyen-control-theory-finite-dimensional
    loc: "4절, Theorem 4.1 (p.16)"
    checked: original
    note: "예를 판정하는 데 쓰는 계수 조건의 출처이다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "6.3절, Theorem 6.4 (p.111), 6.4절 (p.111–112), 6.5절, Theorem 6.5의 증명 (p.114)"
    checked: original
    note: "(2)를 고유벡터로 설명할 때 쓰는 판정과, (3)에서 나누는 부분들의 표준형이 나오는 곳이다. 고윳값이 서로 다른 대각계에서 0인 행이나 열이 없는지로 제어가능성과 관측가능성을 판정하는 (3)의 마지막 문장은 Theorem 6.5의 증명 안에도 나온다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
[[observability|관측가능성]], [[observability-gramian|관측가능성 행렬]] $\mathcal{O}(A, C)$와 관측할 수 없는 부분공간 $\mathcal{N}(A, C)$, [[kalman-rank-condition|도달가능한 부분공간]] $\mathcal{R}(A, B)$를 쓴다.

1. (이중 적분기) $c_1$, $c_2$가 실수이고
   $$
   \begin{aligned}
   A &= \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \\
   C &= \begin{pmatrix} c_1 & c_2 \end{pmatrix}
   \end{aligned}
   $$
   이라 하자. $(A, C)$가 관측가능한 것은 정확히 $c_1 \ne 0$일 때이다. $c_1 = 0$이고 $c_2 \ne 0$이면 $\mathcal{N}(A, C)$는 $e_1$의 배수 전체이다.
2. (합만 재는 두 진동자) $\alpha$, $\beta$가 양수이고 $y_1'' = -\alpha^2y_1$, $y_2'' = -\beta^2y_2$라 하자. 상태를 $x = (y_1, y_1', y_2, y_2')$으로, 출력을 $y_1 + y_2$로 둔 계가 관측가능한 것은 정확히 $\alpha \ne \beta$일 때이다. $\alpha = \beta$이면 $\mathcal{N}(A, C) = \{(a, b, -a, -b) : a, b \in \mathbb{R}\}$이다.
3. (고윳값이 서로 다른 대각계) $\lambda_1, \dots, \lambda_n$이 서로 다른 실수이고 $A = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이며 $B$가 $n \times m$, $C$가 $p \times n$ 실행렬이라 하자. $\mathcal{R}(A, B)$는 $B$의 $i$번째 행이 $0$이 아닌 $i$들의 $e_i$로 생성되고, $\mathcal{N}(A, C)$는 $C$의 $i$번째 열이 $0$인 $i$들의 $e_i$로 생성된다. 따라서 $(A, B)$가 제어가능한 것은 정확히 $B$에 $0$인 행이 없을 때이고, $(A, C)$가 관측가능한 것은 정확히 $C$에 $0$인 열이 없을 때이다.
:::

:::english
1. (Double integrator) Let $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ and $C = \begin{pmatrix} c_1 & c_2 \end{pmatrix}$ with real $c_1, c_2$. Then $(A, C)$ is observable exactly when $c_1 \ne 0$. If $c_1 = 0$ and $c_2 \ne 0$, then $\mathcal{N}(A, C)$ is spanned by $e_1$.
2. (Two oscillators, only the sum measured) Let $\alpha, \beta > 0$, $y_1'' = -\alpha^2y_1$, $y_2'' = -\beta^2y_2$. The system with state $(y_1, y_1', y_2, y_2')$ and output $y_1 + y_2$ is observable exactly when $\alpha \ne \beta$. If $\alpha = \beta$, then $\mathcal{N}(A, C)$ consists of the vectors $(a, b, -a, -b)$.
3. (Diagonal systems with distinct eigenvalues) Let $A = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ with distinct real $\lambda_i$, and let $B$, $C$ be real matrices of sizes $n \times m$, $p \times n$. Then $\mathcal{R}(A, B)$ is spanned by the $e_i$ for which the $i$-th row of $B$ is nonzero, and $\mathcal{N}(A, C)$ by the $e_i$ for which the $i$-th column of $C$ is zero. Hence $(A, B)$ is controllable exactly when $B$ has no zero row, and $(A, C)$ is observable exactly when $C$ has no zero column.
:::

## 직관

두 소리굽쇠를 함께 울려 놓고 마이크 하나로 듣는다고 합시다. 두 음의 높이가 다르면 들리는 소리에서 두 음을 갈라 들을 수 있고, 각각이 얼마나 세게 울리는지도 알 수 있습니다. 두 소리굽쇠의 음이 똑같으면 들리는 것은 한 음뿐이고, 어느 쪽이 얼마나 울리는지는 알 수 없습니다. 둘이 정확히 반대로 떨리면 아무 소리도 들리지 않습니다. (2)가 이 이야기입니다.

(1)은 위치와 속도의 차이를 말합니다. 위치를 지켜보면 속도는 저절로 알게 되지만, 속도만 보아서는 출발한 자리를 알 수 없습니다.

(3)에서는 좌표마다 자라는 빠르기가 다르므로, 출력에 조금이라도 섞여 있는 좌표는 모두 가려낼 수 있습니다.

## 증명

:::idea
(1)과 (2)는 관측가능성 행렬의 핵을 바로 계산한다. (3)에서는 $CA^kw = 0$이 방데르몽드 행렬에 대한 식이 되고, 도달가능한 부분공간은 쌍대성으로 얻는다.
:::

:::hint
(2)에서 $CA^2$과 $C$의 관계를 $\alpha$, $\beta$로 적어 보라.
:::

:::proof
"관측 (n)"은 [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 번호이다. 관측 (2)에 의해 $\mathcal{N}(A, C)$는 $0 \le k \le n - 1$에서 $CA^kw = 0$인 $w$ 전체이고, 관측 (3)과 [[observability|관측가능성]]의 (2)에 의해 관측가능한 것은 정확히 이것이 $\{0\}$일 때이다.

**(1)** $CA = \begin{pmatrix} 0 & c_1 \end{pmatrix}$이므로 $w \in \mathcal{N}(A, C)$인 것은 $c_1w_1 + c_2w_2 = 0$이고 $c_1w_2 = 0$인 것이다. $c_1 \ne 0$이면 $w_2 = 0$이고 $w_1 = 0$이다. $c_1 = 0$이면 $w = e_1$이 두 식을 만족하므로 관측가능하지 않고, $c_2 \ne 0$일 때 첫째 식은 $w_2 = 0$이다.

**(2)** $n = 4$이고 $C = \begin{pmatrix} 1 & 0 & 1 & 0 \end{pmatrix}$이며, $A$는 $w$를 $(w_2, -\alpha^2w_1, w_4, -\beta^2w_3)$으로 보낸다. 따라서
$$
\begin{aligned}
Cw &= w_1 + w_3, \\
CAw &= w_2 + w_4, \\
CA^2w &= -\alpha^2w_1 - \beta^2w_3, \\
CA^3w &= -\alpha^2w_2 - \beta^2w_4
\end{aligned}
$$
이다. 네 값이 모두 $0$이면 $w_3 = -w_1$, $w_4 = -w_2$이고 $(\beta^2 - \alpha^2)w_1 = 0$, $(\beta^2 - \alpha^2)w_2 = 0$이다. $\alpha \ne \beta$이면 둘 다 양수이므로 $\alpha^2 \ne \beta^2$이고 $w = 0$이다. $\alpha = \beta$이면 $w = (a, b, -a, -b)$는 모두 네 식을 만족하고, 네 식을 만족하는 것은 이것뿐이다.

**(3)** $c_{j,i}$가 $C$의 성분이면 $CA^kw$의 $j$번째 성분은 $\sum_{i=1}^{n} \lambda_i^kc_{j,i}w_i$이다. 모든 $k \le n - 1$에서 이것이 $0$이라는 것은, $\lambda_1, \dots, \lambda_n$의 방데르몽드 행렬을 $i$번째 성분이 $c_{j,i}w_i$인 벡터에 곱한 것이 $0$이라는 말이다. $\lambda_i$가 서로 다르므로 [[invertibility-of-vandermonde-matrix|방데르몽드 행렬의 가역성]]의 (2)의 (i)에 의해 이것은 모든 $i$에서 $c_{j,i}w_i = 0$이라는 것과 같다. 모든 $j$에서 그렇다는 것은, $C$의 $i$번째 열이 $0$이 아닌 모든 $i$에서 $w_i = 0$이라는 것과 같다. 이것이 $\mathcal{N}(A, C)$에 대한 말이다.

$A^T = A$이므로 [[duality-of-controllability-and-observability|제어가능성과 관측가능성의 쌍대성]]의 (1)을 $(A, B^T)$에 쓰면 $\mathcal{N}(A, B^T) = \mathcal{R}(A, B)^\perp$이다. [[orthogonal-complement|직교 여공간]]의 (5)에 의해 $\mathcal{R}(A, B) = \mathcal{N}(A, B^T)^\perp$이다. $B^T$의 $i$번째 열은 $B$의 $i$번째 행이므로, 앞에서 보인 것에 의해 $\mathcal{N}(A, B^T)$는 $B$의 $i$번째 행이 $0$인 $i$들의 $e_i$로 생성되고, 그 직교 여공간은 나머지 $e_i$로 생성된다. 마지막 문장은 $\mathcal{R}(A, B) = \mathbb{R}^n$일 조건과 $\mathcal{N}(A, C) = \{0\}$일 조건을 읽은 것이다.
:::

## 예시와 반례

:::example[보이지 않는 진동]
(2)에서 $\alpha = \beta = 1$이고 $y_1(0) = 1$, $y_2(0) = -1$이며 처음 속도가 모두 $0$이면 $y_1(t) = \cos t$, $y_2(t) = -\cos t$입니다. 두 진동자는 멈추지 않고 움직이지만 출력은 늘 $0$입니다. 출력을 $y_1 + 2y_2$로 바꾸어도 $(2, 0, -1, 0)$에서 출발하면 역시 $0$입니다. 진동수가 같으면 변위의 일차결합 하나를 어떻게 골라도 관측가능하지 않습니다.
:::

:::example[네 부분을 한눈에 읽기]
(3)에서 $B$의 행과 $C$의 열이 $0$인지에 따라 좌표 $i$는 넷으로 나뉩니다. $B$의 $i$번째 행이 $0$이 아니고 $C$의 $i$번째 열이 $0$이면 닿지만 보이지 않는 좌표이고, 둘 다 $0$이 아니면 닿고 보이는 좌표입니다. $e_i$를 이 차례로 다시 늘어놓으면 [[kalman-decomposition|칼만 분해]]가 됩니다.
:::

:::counterexample[고윳값이 겹치면 (3)은 틀린다]
$A = I_2$이고 $C = \begin{pmatrix} 1 & 1 \end{pmatrix}$이면 $C$에 $0$인 열이 없지만 $CAw = Cw$이므로 $\mathcal{N}(A, C)$는 $(1, -1)$의 배수 전체입니다. 빠르기가 같은 두 좌표는 출력에서 갈라지지 않습니다.
:::

## 확인 질문

:::check[(2)에서 $\alpha$와 $\beta$가 아주 조금 다르면 관측가능성은 실제로 얼마나 쓸모가 있는가?]
판정으로는 관측가능합니다. 그러나 $\beta^2 - \alpha^2$이 작으므로 짧은 시간 동안의 출력에서는 두 진동이 거의 갈라지지 않습니다. $(a, b, -a, -b)$에서 출발하면 출력이 $0$은 아니어도 한동안 매우 작아서, 측정에 오차가 있으면 처음 상태를 정확히 되찾기 어렵습니다.
:::

:::check[(1)에서 위치와 속도의 합 $x_1 + x_2$를 재면 관측가능한가?]
그렇습니다. $c_1 = 1 \ne 0$입니다. 제어가 $0$이면 출력은 $x_1(0) + x_2(0) + tx_2(0)$이므로 기울기에서 $x_2(0)$을, 처음 값에서 $x_1(0)$을 얻습니다.
:::
