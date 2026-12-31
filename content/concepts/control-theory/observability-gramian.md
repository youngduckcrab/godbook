---
title: 관측가능성 그람 행렬과 계수 조건
title_en: Observability Gramian and the rank condition
aliases: [관측가능성 그라미안, 관측가능성 행렬, 칼만의 관측가능성 판정, 처음 상태의 복원, observability Gramian, observability matrix, Kalman rank condition for observability, reconstruction of the initial state]
kind: theorem
field: control-theory
msc: ["93B07", "15A63"]
level: undergrad
summary: 출력에 나타나지 않는 상태는 그람 행렬의 핵이고, 출력 행렬에 계의 행렬을 거듭 곱해 쌓은 행렬의 핵이기도 하다. 그래서 관측가능한지는 시간의 길이에 상관없이 계수 하나로 판정되고, 관측가능하면 출력의 적분에서 처음 상태를 계산해 낼 수 있다.
requires: [matrix, observability, transpose, positive-definite-matrix, matrix-valued-functions, kernel-and-range, kalman-rank-condition, rank-of-a-matrix, linear-control-system, controllability-gramian, standard-inner-product, complex-matrix-exponential-laws]
proof: full
sources:
  - ref: nguyen-control-theory-finite-dimensional
    loc: "4절, p.15 끝의 그람 행렬의 정의, Theorem 4.1과 증명 (p.16–17), Remark 4.2 (p.17)"
    checked: original
    note: "출처는 관측가능, 어떤 시간에 그람 행렬이 가역, 모든 시간에 가역, 계수가 n인 것이 서로 같다는 것을 해석함수의 성질과 케일리–해밀턴 정리로 직접 증명한다. 이 항목은 전치한 쌍에 제어가능성의 결과를 써서 증명하고, 관측가능하지 않은 경우의 핵까지 적는다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "6.1절, Theorem 6.1 (p.108), 6.2절, 식 (6.3), Theorem 6.2, 식 (6.4) (p.108–109)"
    checked: original
    note: "출처는 출력을 거듭 미분한 값에서 처음 상태를 구하는 것으로 계수 조건을 얻고, 행렬이 시각에 따라 변하는 계에서 그람 행렬의 가역과 관측가능이 같다는 것을 보인다. (4)의 복원 공식은 출처의 식 (6.4)를 상수 행렬의 경우로 옮긴 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $p$는 자연수이고 $A$는 $n \times n$, $C$는 $p \times n$ [[matrix|행렬]]이다. $\mathcal{N}_T$와 관측가능은 [[observability|관측가능성]]의 것이고, $A^T$는 [[transpose|전치행렬]], 양의 준정부호와 양의 정부호는 [[positive-definite-matrix|양의 정부호 행렬]]의 것, 행렬값 함수의 적분은 [[matrix-valued-functions|행렬값 함수]]의 것이다. 행렬 $M$에 대하여 $\operatorname{Ker} M$은 $Mw = 0$인 $w$ 전체의 집합, 곧 사상 $T_M$의 [[kernel-and-range|핵]]이다. $T$는 양수이다.

**그람 행렬과 관측가능성 행렬.** $n \times n$ 행렬
$$
M_T = \int_0^T \exp(tA^T)C^TC\exp(tA)\,dt
$$
를 $(A, C)$의 시간 $T$의 **관측가능성 그람 행렬**(observability Gramian)이라 한다. $C$의 행, $CA$의 행, …, $CA^{n-1}$의 행을 위에서부터 차례로 쌓은 $np \times n$ 행렬
$$
\mathcal{O}(A, C) = \begin{pmatrix} C \\ CA \\ \vdots \\ CA^{n-1} \end{pmatrix}
$$
을 $(A, C)$의 **관측가능성 행렬**(observability matrix)이라 한다.

다음이 성립한다.

1. (출력의 크기) $M_T$는 대칭이고 양의 준정부호이며, 모든 $x_0 \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &\langle M_Tx_0, x_0 \rangle \\
   &\quad = \int_0^T \lVert C\exp(tA)x_0 \rVert^2\,dt
   \end{aligned}
   $$
   이다. 오른쪽은 제어가 $0$일 때 $x_0$에서 출발한 궤적의 출력의 크기의 제곱을 적분한 것이다.
2. (관측할 수 없는 부분공간) $\mathcal{N}_T = \operatorname{Ker} M_T = \operatorname{Ker} \mathcal{O}(A, C)$이다. 따라서 $\mathcal{N}_T$는 $T$에 무관하다. 이것을 $(A, C)$의 **관측할 수 없는 부분공간**(unobservable subspace)이라 하고 $\mathcal{N}$ 또는 $\mathcal{N}(A, C)$로 쓴다.
   - (i) $w \in \mathcal{N}$이면 $0$ 이상인 모든 정수 $k$에서 $CA^kw = 0$이고, 모든 실수 $t$에서 $C\exp(tA)w = 0$이다. 거꾸로 모든 $t \ge 0$에서 $C\exp(tA)w = 0$이면 $w \in \mathcal{N}$이다.
   - (ii) $\mathcal{N}$은 $A$-불변이고 $\mathcal{N} \subseteq \operatorname{Ker} C$이다. $E$가 $A$-불변인 부분공간이고 $E \subseteq \operatorname{Ker} C$이면 $E \subseteq \mathcal{N}$이다. $A$-불변은 [[kalman-rank-condition|칼만의 계수 조건]]의 말이다.
3. (판정) 다음 넷은 서로 같다. (i) $(A, C)$는 관측가능하다. (ii) $(A, C)$는 모든 양수 $T$에서 시간 $T$에 관측가능하다. (iii) $M_T$는 양의 정부호이다. (iv) $\mathcal{O}(A, C)$의 [[rank-of-a-matrix|계수]]는 $n$이다. (iii)은 양수 $T$ 하나에서 성립하면 모든 양수 $T$에서 성립한다.
4. (처음 상태의 복원) $(A, C)$가 관측가능하고 $B$가 $n \times m$ 행렬($m$은 자연수)이며 $u$가 $[0, T]$ 위의 제어라 하자. $y$가 $u$와 $x_0$에 대한 [[linear-control-system|선형 제어계]] $(A, B)$의 궤적의 출력이고, $h$가 $u$와 처음 상태 $0$에 대한 궤적의 출력이면
   $$
   \begin{aligned}
   &x_0 = M_T^{-1} \int_0^T \exp(tA^T) \\
   &\qquad\quad \cdot C^T\bigl(y(t) - h(t)\bigr)\,dt
   \end{aligned}
   $$
   이다.
:::

:::english
Let $A$ be a real $n \times n$ matrix, $C$ a real $p \times n$ matrix and $T > 0$. The **observability Gramian** in time $T$ is $M_T = \int_0^T \exp(tA^T)C^TC\exp(tA)\,dt$, and the **observability matrix** $\mathcal{O}(A, C)$ is the $np \times n$ matrix obtained by stacking $C, CA, \dots, CA^{n-1}$.

1. (Size of the output) $M_T$ is symmetric and positive semidefinite, and $\langle M_Tx_0, x_0 \rangle = \int_0^T \lVert C\exp(tA)x_0 \rVert^2\,dt$ for every $x_0$.
2. (Unobservable subspace) $\mathcal{N}_T = \operatorname{Ker} M_T = \operatorname{Ker} \mathcal{O}(A, C)$, so $\mathcal{N}_T$ does not depend on $T$; it is called the **unobservable subspace** $\mathcal{N} = \mathcal{N}(A, C)$.
   - (i) If $w \in \mathcal{N}$ then $CA^kw = 0$ for all integers $k \ge 0$ and $C\exp(tA)w = 0$ for all real $t$. Conversely, if $C\exp(tA)w = 0$ for all $t \ge 0$ then $w \in \mathcal{N}$.
   - (ii) $\mathcal{N}$ is $A$-invariant and contained in $\operatorname{Ker} C$, and it contains every $A$-invariant subspace that is contained in $\operatorname{Ker} C$.
3. (Criterion) The following are equivalent: (i) $(A, C)$ is observable; (ii) $(A, C)$ is observable in time $T$ for every $T > 0$; (iii) $M_T$ is positive definite; (iv) $\mathcal{O}(A, C)$ has rank $n$. If (iii) holds for one $T > 0$, it holds for all.
4. (Reconstruction of the initial state) Let $(A, C)$ be observable, let $B$ be a real $n \times m$ matrix and $u$ a control on $[0, T]$. If $y$ is the output for $u$ and the initial state $x_0$, and $h$ the output for $u$ and the initial state $0$, then $x_0 = M_T^{-1}\int_0^T \exp(tA^T)C^T(y(t) - h(t))\,dt$.
:::

## 직관

벽 너머에서 나는 소리만 듣고 어느 악기가 연주되는지를 맞힌다고 합시다. 소리가 아주 작은 악기는 맞히기 어렵고, 소리가 전혀 새어 나오지 않는 악기는 맞힐 수 없습니다. 그람 행렬은 처음 상태마다 바깥으로 새어 나온 소리의 양을 잰 표입니다. (1)의 $\langle M_Tx_0, x_0 \rangle$이 그 양이고, 이것이 $0$인 처음 상태가 출력에 나타나지 않는 상태입니다.

같은 상태를 $\mathcal{O}(A, C)$로도 찾을 수 있습니다. 입력이 없을 때 출력 $C\exp(tA)x_0$을 $t = 0$에서 거듭 미분하면 $Cx_0$, $CAx_0$, $CA^2x_0$, …이 나옵니다. 출력이 늘 $0$이면 이 값도 모두 $0$입니다. $n$번째부터의 거듭제곱은 앞의 것들의 일차결합이어서 새 소식을 주지 않으므로 $n$개만 쌓으면 됩니다.

(4)는 맞히는 방법까지 알려 줍니다. 아는 입력이 보탠 몫 $h$를 출력에서 빼고, 남은 출력에 $\exp(tA^T)C^T$를 곱해 적분한 뒤 $M_T^{-1}$을 곱하면 처음 상태가 됩니다. 출력을 미분할 필요가 없습니다.

## 증명

:::idea
$M_T$는 $(A^T, C^T)$를 입력이 있는 계로 볼 때의 제어가능성 그람 행렬이다. 그래서 앞에서 제어가능성에 대해 증명한 것을 $(A^T, C^T)$에 그대로 쓰면 된다. 도달가능한 부분공간과 직교하는 벡터가 바로 관측할 수 없는 상태이다.
:::

:::hint
$(A^T, C^T)$의 제어가능성 행렬 $\mathcal{K}(A^T, C^T)$를 전치하면 무엇이 되는가?
:::

:::proof
"그람 (n)"은 [[controllability-gramian|제어가능성 그람 행렬]]의 번호, "칼만 (n)"은 [[kalman-rank-condition|칼만의 계수 조건]]의 번호이다. 선형 제어계 $(A^T, C^T)$를 생각하자. 이 계의 상태는 $\mathbb{R}^n$에, 제어의 값은 $\mathbb{R}^p$에 든다. $(A^T)^T = A$, $(C^T)^T = C$이므로 이 계의 시간 $T$의 제어가능성 그람 행렬은 정의에 의해 $M_T$이다.

**(1)** 그람 (1)을 $(A^T, C^T)$에 쓴 것이다. 제어가 $0$인 궤적은 $\exp(tA)x_0$이므로 그 출력은 $C\exp(tA)x_0$이다.

**(2)** 그람 (1)을 $(A^T, C^T)$에 쓰면, $w \in \mathbb{R}^n$에 대하여 $M_Tw = 0$인 것, 모든 $t \in [0, T]$에서 $C\exp(tA)w = 0$인 것, $w$가 $(A^T, C^T)$의 시간 $T$의 도달집합의 모든 원소와 직교하는 것이 서로 같다. 둘째 조건은 $w \in \mathcal{N}_T$이다. 칼만 (1)에 의해 이 도달집합은 $\mathcal{R}(A^T, C^T)$이고, 칼만 (1)의 (i)에 의해 셋째 조건은 $0 \le k \le n - 1$인 모든 정수 $k$에서 $CA^kw = 0$인 것, 곧 $\mathcal{O}(A, C)w = 0$인 것과 같다. 따라서 $\mathcal{N}_T = \operatorname{Ker} M_T = \operatorname{Ker} \mathcal{O}(A, C)$이고, 마지막 것은 $T$에 무관하다.

(i) $w \in \mathcal{N}$이면 칼만 (1)의 (i)에 의해 $0$ 이상인 모든 정수 $k$에서 $CA^kw = 0$이다. 또 칼만 (1)의 (iii)을 $(A^T, C^T)$에 쓰면, 모든 실수 $t$와 $\zeta \in \mathbb{R}^p$에서 $\exp(tA^T)C^T\zeta \in \mathcal{R}(A^T, C^T)$이다. 여기서 $C^T\zeta \in \mathcal{R}(A^T, C^T)$인 것은 칼만 (1)의 (ii)이다. 그래서 $\langle C\exp(tA)w, \zeta \rangle = \langle w, \exp(tA^T)C^T\zeta \rangle = 0$이다([[standard-inner-product|표준내적]]의 (4), [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (3)). $\zeta$로 $C\exp(tA)w$ 자신을 넣으면 $C\exp(tA)w = 0$이다. 거꾸로 모든 $t \ge 0$에서 $C\exp(tA)w = 0$이면 $w \in \mathcal{N}_1 = \mathcal{N}$이다.

(ii) $w \in \mathcal{N}$이면 (i)에 의해 $Cw = 0$이고, 모든 $k \ge 0$에서 $CA^k(Aw) = CA^{k+1}w = 0$이므로 $Aw \in \mathcal{N}$이다. $E$가 $A$-불변인 부분공간이고 $E \subseteq \operatorname{Ker} C$라 하자. $w \in E$이면 모든 $k \ge 0$에서 $A^kw \in E$이므로 $CA^kw = 0$이고, 따라서 $w \in \operatorname{Ker} \mathcal{O}(A, C) = \mathcal{N}$이다.

**(3)** 관측가능성의 (2)에 의해 $(A, C)$가 시간 $T$에 관측가능한 것은 정확히 $\mathcal{N}_T = \{0\}$일 때이고, 이것은 (2)에 의해 $T$에 무관한 조건 $\mathcal{N} = \{0\}$이다. 따라서 (i)과 (ii)가 같다. $M_T$는 양의 준정부호이므로 양의 정부호인 것은 정확히 $\langle M_Tw, w \rangle = 0$인 $w$가 $0$뿐일 때이고, 양의 정부호 행렬의 (5)의 (ii)에 의해 이것은 $\operatorname{Ker} M_T = \{0\}$과 같다. 그래서 양수 $T$ 하나에서의 (iii)이 (i)과 같다. [[rank-of-a-matrix|행렬의 계수]]의 (4)에 의해 $\mathcal{O}(A, C)$의 계수가 $n$인 것은 정확히 $\operatorname{Ker} \mathcal{O}(A, C) = \{0\}$일 때이므로 (iv)도 (i)과 같다.

**(4)** 선형 제어계의 (1)에 의해 $y(t) - h(t) = C\exp(tA)x_0$이다. 따라서
$$
\begin{aligned}
&\int_0^T \exp(tA^T)C^T\bigl(y(t) - h(t)\bigr)\,dt \\
&= \int_0^T \exp(tA^T)C^TC\exp(tA)x_0\,dt \\
&= M_Tx_0
\end{aligned}
$$
이다. 마지막 등식은 행렬값 함수의 (7)의 (iii)을 $n \times 1$ 행렬 $x_0$에 쓴 것이다. (3)에 의해 $M_T$는 양의 정부호이고, 양의 정부호 행렬의 (5)의 (iii)에 의해 가역이므로 $M_T^{-1}$을 곱하면 된다.
:::

## 예시와 반례

:::example[위치에서 속도를 되찾기]
$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $C = \begin{pmatrix} 1 & 0 \end{pmatrix}$이면 $\mathcal{O}(A, C) = I_2$이므로 관측가능합니다. $C\exp(tA) = \begin{pmatrix} 1 & t \end{pmatrix}$이므로
$$
M_T = \begin{pmatrix} T & T^2/2 \\ T^2/2 & T^3/3 \end{pmatrix}
$$
이고 $\det M_T = T^4/12 > 0$입니다. 제어가 $0$이고 $T = 1$이면 (4)는
$$
\begin{aligned}
x_{0,1} &= \int_0^1 (4 - 6t)\,y(t)\,dt, \\
x_{0,2} &= \int_0^1 (12t - 6)\,y(t)\,dt
\end{aligned}
$$
가 됩니다. $y(t) = a + bt$를 넣으면 첫째 적분은 $a$, 둘째 적분은 $b$입니다. 속도가 출력의 미분이 아니라 적분으로 나옵니다.
:::

:::counterexample[행의 개수가 많아도 계수가 모자랄 수 있다]
$A = I_2$이고 $C = \begin{pmatrix} 1 & 1 \end{pmatrix}$이면 $CA = C$이므로 $\mathcal{O}(A, C)$의 두 행이 같고 계수는 $1$입니다. 두 상태가 똑같이 자라므로 합만 보아서는 각각을 알 수 없고, $\mathcal{N}$은 $(1, -1)$의 배수 전체입니다. $A = \operatorname{diag}(1, 2)$로 바꾸면 $\mathcal{O}(A, C) = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$의 계수가 $2$이어서 관측가능합니다. 자라는 빠르기가 다르면 합에서도 둘을 가려낼 수 있습니다.
:::

:::example[짧은 시간과 긴 시간]
$n = p = 1$이고 $A = (a)$, $C = (1)$이면 $M_T = \int_0^T \exp(2at)\,dt$입니다. 이 값은 모든 양수 $T$에서 양수이므로 아무리 짧은 시간에도 관측가능합니다. 그러나 $T$가 작으면 $M_T$도 작아서, (4)에서 $M_T^{-1}$을 곱할 때 출력의 작은 측정 오차가 크게 불어납니다.
:::

## 확인 질문

:::check[$\operatorname{Ker} C$ 자체는 왜 관측할 수 없는 부분공간이 아닌가?]
$\operatorname{Ker} C$의 원소는 처음 순간의 출력이 $0$일 뿐이고, 움직이면서 $\operatorname{Ker} C$를 벗어나면 출력에 나타납니다. (2)의 (ii)에 의해 $\mathcal{N}$은 $\operatorname{Ker} C$에 들어 있는 $A$-불변인 부분공간 가운데 가장 큰 것입니다. 위의 첫째 예에서 $\operatorname{Ker} C$는 $e_2$의 배수 전체이지만 $\mathcal{N} = \{0\}$입니다.
:::

:::check[(4)에서 $M_T^{-1}$을 곱하지 않고 $\int_0^T C\exp(tA)x_0\,dt$만으로 $x_0$을 구할 수 있는가?]
일반적으로는 안 됩니다. 이 적분은 $\mathbb{R}^p$의 원소이므로 $p < n$이면 $x_0$을 정할 만큼의 수가 없습니다. $\exp(tA^T)C^T$를 곱한 뒤 적분하면 $\mathbb{R}^n$의 원소가 되고, 시각마다 다른 무게를 두어 출력의 변화를 읽게 됩니다.
:::
