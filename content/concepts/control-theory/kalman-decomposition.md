---
title: 칼만 분해
title_en: Kalman decomposition
aliases: [칼만의 네 부분 분해, 칼만 표준형, 제어가능하고 관측가능한 부분, 숨은 모드, Kalman decomposition, Kalman canonical decomposition, controllable and observable part, hidden modes]
kind: theorem
field: control-theory
msc: ["93B10", "93B05", "93B07"]
level: undergrad
summary: 입력과 출력을 함께 가진 선형계의 상태공간은 입력이 닿는지와 출력에 보이는지에 따라 네 부분으로 나뉜다. 입력과 출력의 관계에는 닿으면서 보이는 부분만 남고, 나머지 세 부분은 그 관계에 나타나지 않는다.
requires: [matrix, kalman-rank-condition, observability-gramian, reachable-set-and-controllability, observability, controllable-decomposition, invertible-matrix, basis, extension-to-a-basis, matrix-exponential, determinant-product-and-transpose-over-a-commutative-ring, duality-of-controllability-and-observability]
proof: full
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "6.4절 (p.111–112), 6.5절, Theorem 6.5와 그 증명 (p.113–114), 7장 머리의 식 (7.2) (p.121)"
    checked: original
    note: "출처의 6.4절은 제어가능한 부분을 떼는 표준형과 관측가능한 부분을 떼는 표준형을 따로 적는다. 두 부분공간을 함께 써서 네 부분으로 나누는 정리는 출처에 없다. 식 (7.2)의 예는 세 고윳값에 제어가능한지와 관측가능한지를 하나씩 붙여 적는다. Theorem 6.5 는 전달함수를 주는 계 가운데 차원이 가장 작은 것이 제어가능하고 관측가능한 계라는 것으로, (4)에서 남는 부분이 (3)의 조건을 만족하는 것과 이어진다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "2절, Lemma 2.4와 Remark 2.7 (p.10)"
    checked: original
    note: "출처의 것은 제어가능한 부분과 나머지로 나누는 분해이고, 이 항목의 (2)에서 앞의 두 블록과 뒤의 두 블록을 하나씩으로 묶은 꼴이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$, $p$는 자연수이고 $A$는 $n \times n$, $B$는 $n \times m$, $C$는 $p \times n$ [[matrix|실행렬]]이다. $\mathcal{R} = \mathcal{R}(A, B)$는 [[kalman-rank-condition|칼만의 계수 조건]]의 도달가능한 부분공간, $\mathcal{N} = \mathcal{N}(A, C)$는 [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 관측할 수 없는 부분공간이다. 제어가능과 관측가능은 [[reachable-set-and-controllability|도달집합과 제어가능성]], [[observability|관측가능성]]의 것이고, $p_M$과 $q_{A,B}$는 [[controllable-decomposition|제어가능한 부분의 분해]]의 모닉 다항식이다. $n_1 + n_2 + n_3 + n_4 = n$인 $0$ 이상의 정수를
$$
\begin{aligned}
n_1 &= \dim(\mathcal{R} \cap \mathcal{N}), \\
n_2 &= \dim \mathcal{R} - n_1, \\
n_3 &= \dim \mathcal{N} - n_1, \\
n_4 &= n - n_1 - n_2 - n_3
\end{aligned}
$$
으로 정한다. $n_4 \ge 0$인 것은 (1)에서 나온다.

[[invertible-matrix|가역]]인 $n \times n$ 행렬 $P$의 열을 앞에서부터 $n_1$, $n_2$, $n_3$, $n_4$개씩 네 묶음으로 나누었을 때, 첫째 묶음이 $\mathcal{R} \cap \mathcal{N}$의 [[basis|기저]], 첫째와 둘째 묶음이 $\mathcal{R}$의 기저, 첫째와 셋째 묶음이 $\mathcal{N}$의 기저이면 $P$를 $(A, B, C)$의 **칼만 분해**(Kalman decomposition)를 주는 행렬이라 한다. 아래에서 $n \times n$ 행렬의 행과 열을 같은 개수씩 나눈다. $n_i = 0$이면 $i$번째 블록행과 $i$번째 블록열은 없는 것이고, 그 블록 $A_{ii}$에 대해서는 $p_{A_{ii}} = 1$로 둔다.

다음이 성립한다.

1. (존재) $n_4 \ge 0$이고, 칼만 분해를 주는 행렬 $P$가 있다.
2. (블록의 꼴) $P$가 칼만 분해를 주면
   $$
   \begin{aligned}
   &P^{-1}AP \\
   &= \begin{pmatrix} A_{11} & A_{12} & A_{13} & A_{14} \\ O & A_{22} & O & A_{24} \\ O & O & A_{33} & A_{34} \\ O & O & O & A_{44} \end{pmatrix}, \\
   &P^{-1}B = \begin{pmatrix} B_1 \\ B_2 \\ O \\ O \end{pmatrix}, \\
   &CP = \begin{pmatrix} O & C_2 & O & C_4 \end{pmatrix}
   \end{aligned}
   $$
   이다.
3. (남는 부분) $n_2 \ge 1$이면 (2)의 블록에 대하여 $(A_{22}, B_2)$는 제어가능하고 $(A_{22}, C_2)$는 관측가능하다.
4. (입력과 출력의 관계) $n_2 \ge 1$이면 $0$ 이상인 모든 정수 $k$에서 $CA^kB = C_2A_{22}^{\,k}B_2$이고, 모든 실수 $t$에서 $C\exp(tA)B = C_2\exp(tA_{22})B_2$이다. $n_2 = 0$이면 모든 $k$에서 $CA^kB = O$이고 모든 $t$에서 $C\exp(tA)B = O$이다.
5. (고윳값의 몫) $p_A = p_{A_{11}}p_{A_{22}}p_{A_{33}}p_{A_{44}}$, $q_{A,B} = p_{A_{33}}p_{A_{44}}$, $q_{A^T, C^T} = p_{A_{11}}p_{A_{33}}$이다. $(A, B)$가 제어가능하고 $(A, C)$가 관측가능한 것은 정확히 $n_2 = n$일 때이다.
:::

:::english
Let $A$, $B$, $C$ be real matrices of sizes $n \times n$, $n \times m$, $p \times n$, with reachable subspace $\mathcal{R}$ and unobservable subspace $\mathcal{N}$. Put $n_1 = \dim(\mathcal{R} \cap \mathcal{N})$, $n_2 = \dim \mathcal{R} - n_1$, $n_3 = \dim \mathcal{N} - n_1$, $n_4 = n - n_1 - n_2 - n_3$. An invertible matrix $P$ whose columns are split into groups of sizes $n_1, n_2, n_3, n_4$ gives a **Kalman decomposition** if the first group is a basis of $\mathcal{R} \cap \mathcal{N}$, the first two groups form a basis of $\mathcal{R}$, and the first and third groups form a basis of $\mathcal{N}$. Blocks of size $0$ are absent, and $p_{A_{ii}} = 1$ for them.

1. (Existence) $n_4 \ge 0$, and such a $P$ exists.
2. (Block form) $P^{-1}AP$, $P^{-1}B$ and $CP$ have the block forms displayed above: $P^{-1}AP$ is block upper triangular with zero $(2,3)$ block, the last two block rows of $P^{-1}B$ vanish, and the first and third block columns of $CP$ vanish.
3. (The remaining part) If $n_2 \ge 1$, then $(A_{22}, B_2)$ is controllable and $(A_{22}, C_2)$ is observable.
4. (Input–output relation) If $n_2 \ge 1$, then $CA^kB = C_2A_{22}^{\,k}B_2$ for all integers $k \ge 0$ and $C\exp(tA)B = C_2\exp(tA_{22})B_2$ for all real $t$. If $n_2 = 0$, these products are zero.
5. (Distribution of eigenvalues) $p_A = p_{A_{11}}p_{A_{22}}p_{A_{33}}p_{A_{44}}$, $q_{A,B} = p_{A_{33}}p_{A_{44}}$ and $q_{A^T, C^T} = p_{A_{11}}p_{A_{33}}$. Moreover $(A, B)$ is controllable and $(A, C)$ is observable exactly when $n_2 = n$.
:::

## 직관

큰 건물에 전등 스위치가 모인 벽과 바깥으로 난 창이 있다고 합시다. 방은 네 종류입니다. 스위치로 켤 수 있고 창으로도 보이는 방, 켤 수는 있지만 창이 없는 방, 창은 있지만 스위치가 이어지지 않은 방, 둘 다 없는 방입니다. 스위치를 눌렀을 때 창에 생기는 변화만 살피는 사람은 첫째 종류의 방만 알 수 있습니다. 나머지 방이 몇 개인지는 이 방법으로 알 길이 없습니다.

칼만 분해는 상태공간을 이렇게 나눕니다. $\mathcal{R}$은 입력이 닿는 상태, $\mathcal{N}$은 출력에 보이지 않는 상태입니다. 둘째 묶음이 닿으면서 보이는 부분이고, (4)는 입력과 출력의 관계가 이 부분만으로 정해진다는 말입니다.

블록이 놓인 자리는 방향을 말해 줍니다. $\mathcal{R}$과 $\mathcal{N}$은 모두 $A$-불변이므로 한 번 들어가면 나오지 않습니다. 그래서 보이지 않는 부분으로 흘러드는 길은 있어도, 그 부분에서 보이는 부분으로 나오는 길은 없습니다.

## 증명

:::idea
$\mathcal{R}$과 $\mathcal{N}$이 $A$-불변이라는 것, $B$의 열이 $\mathcal{R}$에 든다는 것, $C$가 $\mathcal{N}$에서 $0$이라는 것을 알맞은 기저로 읽으면 블록의 꼴이 나온다. 둘째 블록에서 보이지 않는 벡터는 $\mathcal{R}$과 $\mathcal{N}$에 함께 들어서 첫째 묶음의 생성에 속하게 되고, 따라서 $0$이다.
:::

:::hint
$v$가 $\mathcal{N}(A_{22}, C_2)$의 원소일 때, 둘째 블록만 $v$이고 나머지가 $0$인 좌표의 벡터는 $\mathcal{R}$과 $\mathcal{N}$에 드는가?
:::

:::proof
"칼만 (n)"은 [[kalman-rank-condition|칼만의 계수 조건]]의 번호, "관측 (n)"은 [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 번호이다. $\hat{A} = P^{-1}AP$, $\hat{B} = P^{-1}B$, $\hat{C} = CP$로 쓰고, $\mathbb{R}^n$의 벡터를 네 묶음의 좌표로 $(z_1, z_2, z_3, z_4)$라 쓴다.

**(1)** $\mathcal{R} \cap \mathcal{N}$의 기저 $a$를 잡고, [[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)로 $n_2$개의 벡터 $b$를 더해 $\mathcal{R}$의 기저로, $n_3$개의 벡터 $c$를 더해 $\mathcal{N}$의 기저로 늘린다. $a$, $b$, $c$를 이어 붙인 열이 일차독립임을 보이자. 일차결합 $\alpha + \beta + \gamma = 0$에서 $\alpha$, $\beta$, $\gamma$가 각각 $a$, $b$, $c$의 일차결합이면 $\gamma = -(\alpha + \beta) \in \mathcal{R} \cap \mathcal{N}$이므로 $\gamma$는 $a$의 일차결합이다. $a$와 $c$를 이어 붙인 열은 일차독립이므로 $\gamma$를 이루는 $c$의 계수는 모두 $0$이고, 이어서 $\alpha + \beta = 0$에서 나머지 계수도 모두 $0$이다. 그래서 $n_1 + n_2 + n_3 \le n$이고 $n_4 \ge 0$이다. 이 열을 $\mathbb{R}^n$의 기저로 늘려 열로 늘어놓으면 $P$를 얻는다.

**(2)** 칼만 (1)의 (ii)에 의해 $\mathcal{R}$은 $A$-불변이고 $B$의 열을 담는다. 관측 (2)의 (ii)에 의해 $\mathcal{N}$은 $A$-불변이고 $\mathcal{N} \subseteq \operatorname{Ker} C$이다. 따라서 $\mathcal{R} \cap \mathcal{N}$도 $A$-불변이다. $\hat{A}$의 열은 $P$의 열에 $A$를 곱한 것의 좌표이다. 첫째 묶음의 열은 $\mathcal{R} \cap \mathcal{N}$에 남으므로 첫째 블록만, 둘째 묶음의 열은 $\mathcal{R}$에 남으므로 첫째와 둘째 블록만, 셋째 묶음의 열은 $\mathcal{N}$에 남으므로 첫째와 셋째 블록만 $0$이 아닐 수 있다. $B$의 열은 $\mathcal{R}$에 들므로 $\hat{B}$의 셋째와 넷째 블록이 $O$이고, $C$는 $\mathcal{N}$에서 $0$이므로 $\hat{C}$의 첫째와 셋째 블록이 $O$이다.

**$\mathcal{R}$에서의 거듭제곱.** 좌표가 $(z_1, z_2, 0, 0)$인 벡터에 $\hat{A}$를 곱하면 $(A_{11}z_1 + A_{12}z_2, A_{22}z_2, 0, 0)$이다. 되풀이하면 $0$ 이상인 모든 정수 $k$에서 $\hat{A}^k(z_1, z_2, 0, 0)$의 둘째 블록은 $A_{22}^{\,k}z_2$이고 셋째와 넷째 블록은 $0$이다. $\hat{C}$는 첫째 블록을 $0$으로 보내므로
$$
\begin{aligned}
&\hat{C}\hat{A}^k(z_1, z_2, 0, 0) \\
&\quad = C_2A_{22}^{\,k}z_2
\end{aligned}
$$
이다. 이 식을 (*)라 하자. $n_2 = 0$이면 왼쪽은 $0$이다.

**(3)** $n_2 \ge 1$이라 하자. 칼만 (1)과 (3)에 의해 $0 \le k \le n - 1$에서의 $\hat{A}^k\hat{B}$의 열은 $\{P^{-1}w : w \in \mathcal{R}\}$, 곧 $(z_1, z_2, 0, 0)$ 꼴의 벡터 전체를 생성한다. 둘째 블록만 보면 $A_{22}^{\,k}B_2$의 열이 $\mathbb{R}^{n_2}$를 생성한다. $\mathcal{R}(A_{22}, B_2)$는 $B_2$의 열을 담는 $A_{22}$-불변인 부분공간이어서 이 열을 모두 담으므로 $\mathcal{R}(A_{22}, B_2) = \mathbb{R}^{n_2}$이고, $(A_{22}, B_2)$는 제어가능하다.

$v \in \mathcal{N}(A_{22}, C_2)$라 하고 $w = P(0, v, 0, 0)$이라 하자. (*)와 관측 (2)의 (i)에 의해 모든 $k \ge 0$에서 $CA^kw = \hat{C}\hat{A}^k(0, v, 0, 0) = C_2A_{22}^{\,k}v = 0$이므로 $w \in \mathcal{N}$이다. $w \in \mathcal{R}$이기도 하므로 $w \in \mathcal{R} \cap \mathcal{N}$이고 $w$의 좌표는 첫째 블록만 $0$이 아닐 수 있다. 따라서 $v = 0$이다. 관측가능성의 (2)에 의해 $(A_{22}, C_2)$는 관측가능하다.

**(4)** $CA^kB = \hat{C}\hat{A}^k\hat{B}$이고 $\hat{B}$의 열은 $(z_1, z_2, 0, 0)$ 꼴이므로 (*)에서 나온다. [[matrix-exponential|행렬 지수]]의 (4)와 (5)에 의해 $C\exp(tA)B$의 각 성분은 $t^kCA^kB/k!$의 성분의 급수의 합이므로 뒤의 등식도 나온다.

**(5)** $p_A = p_{\hat{A}}$이고 $\hat{A}$는 블록 위삼각행렬이므로 [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (6)과 (8)에 의해 첫째 등식이 성립한다. $r = n_1 + n_2 = \dim \mathcal{R}$이라 하자. $1 \le r < n$이면 $P$의 처음 $r$개의 열이 $\mathcal{R}$의 기저이고 남은 블록은 $\begin{pmatrix} A_{33} & A_{34} \\ O & A_{44} \end{pmatrix}$이므로 $q_{A,B} = p_{A_{33}}p_{A_{44}}$이다. $r = n$이면 $n_3 = n_4 = 0$이고 양쪽이 $1$이며, $r = 0$이면 $n_1 = n_2 = 0$이고 양쪽이 $p_A$이다.

$P$의 열의 묶음을 둘째, 넷째, 첫째, 셋째의 순서로 다시 늘어놓은 행렬을 $P'$이라 하자. $s = n_1 + n_3 = \dim \mathcal{N}$이고 $P'$의 마지막 $s$개의 열은 $\mathcal{N}$의 기저이다. $P'^{-1}AP'$의 오른쪽 아래 $s \times s$ 블록은 $\begin{pmatrix} A_{11} & A_{13} \\ O & A_{33} \end{pmatrix}$이다. $1 \le s < n$이면 [[duality-of-controllability-and-observability|제어가능성과 관측가능성의 쌍대성]]의 (5)에 의해 $q_{A^T, C^T} = p_{A_{11}}p_{A_{33}}$이다. 같은 항목의 (4)에 의해 $q_{A^T, C^T}$는 차수가 $s$인 모닉 다항식이고 $p_A$를 나누므로, $s = 0$이면 $1$, $s = n$이면 $p_A$이고 이때도 등식이 성립한다.

$(A, B)$가 제어가능하고 $(A, C)$가 관측가능하면 $\mathcal{R} = \mathbb{R}^n$, $\mathcal{N} = \{0\}$이므로 $n_2 = n$이다. 거꾸로 $n_2 = n$이면 $n_1 = n_3 = n_4 = 0$이므로 $\dim \mathcal{R} = n$, $\dim \mathcal{N} = 0$이다.
:::

## 예시와 반례

:::example[네 부분이 모두 있는 계]
$A = \operatorname{diag}(1, 2, 3, 4)$이고 $B = e_1 + e_2$이며 $C = \begin{pmatrix} 0 & 1 & 0 & 1 \end{pmatrix}$이라 합시다. 고윳값이 서로 다르므로 $\mathcal{R} = \operatorname{span}(e_1, e_2)$이고 $\mathcal{N} = \operatorname{span}(e_1, e_3)$입니다. $P = I_4$가 이미 칼만 분해를 주고 $n_1 = n_2 = n_3 = n_4 = 1$입니다. $CA^kB = 2^k$이므로 입력과 출력만 보면 $z' = 2z + u$, $y = z$라는 상태 하나짜리 계와 가릴 수 없습니다. 나머지 세 상태는 이 관계에 나타나지 않습니다. 여기서 비교하는 것은 처음 상태가 $0$인 궤적의 출력입니다. 처음 상태가 $e_4$이면 출력에 $\exp(4t)$가 나타납니다.
:::

:::counterexample[닿는 부분과 보이는 부분이 따로 있다고 닿으면서 보이는 부분이 있는 것은 아니다]
$A = O$, $B = e_1$, $C = \begin{pmatrix} 0 & 1 \end{pmatrix}$이고 $n = 2$이면 $\mathcal{R}$과 $\mathcal{N}$이 모두 $e_1$의 배수 전체입니다. $n_1 = 1$, $n_4 = 1$이고 $n_2 = n_3 = 0$입니다. 입력도 $0$이 아니고 출력도 $0$이 아니지만 $CA^kB = O$이므로 입력은 출력에 아무 영향을 주지 않습니다.
:::

:::counterexample[묶음의 생성이 모두 하나로 정해지지는 않는다]
$\mathcal{R} \cap \mathcal{N}$, $\mathcal{R}$, $\mathcal{N}$은 $(A, B, C)$로 정해지지만 둘째 묶음의 생성은 그렇지 않습니다. $A = O$, $B = I_2$, $C = \begin{pmatrix} 0 & 1 \end{pmatrix}$이면 $\mathcal{R} = \mathbb{R}^2$, $\mathcal{N}$은 $e_1$의 배수 전체이고, 둘째 묶음은 $e_2$여도 되고 $e_1 + e_2$여도 됩니다. 정해지는 것은 묶음의 크기 $n_i$입니다.
:::

## 확인 질문

:::check[$P^{-1}AP$의 $(3, 2)$ 블록과 $(2, 3)$ 블록이 모두 $O$인 까닭은 무엇인가?]
둘째 묶음의 벡터는 $\mathcal{R}$에 있으므로 $A$를 곱해도 $\mathcal{R}$에 남아 셋째 묶음의 성분이 생기지 않습니다. 셋째 묶음의 벡터는 $\mathcal{N}$에 있으므로 $A$를 곱해도 $\mathcal{N}$에 남아 둘째 묶음의 성분이 생기지 않습니다. 앞의 것이 $(3, 2)$ 블록이고 뒤의 것이 $(2, 3)$ 블록입니다.
:::

:::check[$(A, B)$가 제어가능하면 네 묶음 가운데 어느 것이 남는가?]
$\mathcal{R} = \mathbb{R}^n$이므로 $n_1 + n_2 = n$이고 셋째와 넷째 묶음이 없습니다. 첫째 묶음은 $\mathcal{N}$의 기저이고, 분해는 관측할 수 없는 부분을 앞에 놓은 분해가 됩니다.
:::
