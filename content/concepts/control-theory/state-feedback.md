---
title: 상태 되먹임
title_en: State feedback
aliases: [되먹임 이득, 폐루프, 닫힌 고리, 되먹임 제어, 피드백, state feedback, feedback gain, closed-loop system, open-loop control]
kind: definition
field: control-theory
msc: ["93B52", "93C05"]
level: undergrad
summary: 지금의 상태에 행렬을 곱한 것을 입력으로 쓰면 계의 행렬이 바뀐다. 이 되먹임은 도달가능한 부분공간과 제어할 수 없는 부분의 다항식을 바꾸지 않는다. 관측가능성은 바뀔 수 있다.
requires: [linear-control-system, kalman-rank-condition, controllable-decomposition, invertible-matrix, observability-gramian]
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "3.1.2절, Definition 7과 Remark 28 (p.59)"
    checked: original
    note: "출처는 되먹임으로 안정하게 할 수 있는 계를 정의하면서 이득 행렬과 폐루프의 말을 쓴다. Remark 28은 좌표변환에서 이득이 어떻게 바뀌는지를 적은 것으로, 출처의 변환 행렬은 이 항목의 P의 역행렬이다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "7절, Lemma 7.4와 Lemma 7.5 (p.27)"
    checked: original
    note: "Lemma 7.4 가 (1)이고, Lemma 7.5 의 증명에 (3)의 계산이 나온다. 출처는 도달가능한 부분공간을 AⁱB의 열의 생성으로 적는 방법과, 되먹임을 넣은 식을 비교하는 방법 둘을 짧게 말한다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "7장 머리의 Fact 1–3 (p.122), 7.1절 (p.123), 식 (7.5)와 그 아래의 설명 (p.125)"
    checked: original
    note: "출처의 되먹임은 부호가 반대인 u = −Kx 이다. Fact 1–3 은 상태가 셋인 예에서 도달가능한 부분공간과 제어할 수 없는 고윳값은 되먹임으로 바뀌지 않고 관측가능성은 바뀔 수 있음을 보이는 것으로, (1), (2)와 예시 '관측가능성은 되먹임으로 바뀔 수 있다'에 해당한다. p.125 에서 제어가능한 표준형에 되먹임을 넣어, 제어할 수 없는 부분의 고윳값이 그대로임을 본다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $(A, B)$는 $A$가 $n \times n$, $B$가 $n \times m$인 [[linear-control-system|선형 제어계]]이다. $\mathcal{R}(A, B)$는 [[kalman-rank-condition|칼만의 계수 조건]]의 도달가능한 부분공간이고, $p_M = \det(XI_k - M)$과 $q_{A,B}$는 [[controllable-decomposition|제어가능한 부분의 분해]]의 모닉 다항식이다.

$K$가 $m \times n$ 실행렬이라 하자. 상태가 $x$일 때 입력을
$$
u = Kx + v
$$
로 정하는 것을 **상태 되먹임**(state feedback)이라 하고 $K$를 **되먹임 이득**(feedback gain)이라 한다. $v$는 새 제어이다. 이때의 방정식 $x' = (A + BK)x + Bv$, 곧 선형 제어계 $(A + BK, B)$를 $(A, B)$에 $K$를 넣은 **폐루프**(closed-loop system)라 한다.

다음이 성립한다.

1. (도달가능한 부분공간) $\mathcal{R}(A + BK, B) = \mathcal{R}(A, B)$이다. 따라서 $(A + BK, B)$가 제어가능한 것은 정확히 $(A, B)$가 제어가능할 때이다.
2. (제어할 수 없는 부분) $q_{A+BK,\,B} = q_{A,B}$이다. 따라서 모든 $K$에서 $q_{A,B}$는 $p_{A+BK}$를 나누고, $(A, B)$의 제어할 수 없는 고윳값은 모두 $A + BK$의 특성다항식의 복소수 근이다.
3. (좌표변환) $P$가 [[invertible-matrix|가역]]인 $n \times n$ 행렬이면 $P^{-1}(A + BK)P = P^{-1}AP + (P^{-1}B)(KP)$이다. 곧 $(A, B)$에 $K$를 넣은 폐루프를 좌표변환한 것은 $(P^{-1}AP, P^{-1}B)$에 $KP$를 넣은 폐루프이다.
4. (궤적) $v$가 $[t_0, t_1]$ 위의 제어이고 $x : [t_0, t_1] \to \mathbb{R}^n$이 연속인 곡선이라 하자. $u(t) = Kx(t) + v(t)$로 두면 $u$는 $[t_0, t_1]$ 위의 제어이고, $x$가 $v$에 대한 $(A + BK, B)$의 궤적인 것은 정확히 $x$가 $u$에 대한 $(A, B)$의 궤적일 때이다.
:::

:::english
Let $(A, B)$ be a linear control system with $A$ of size $n \times n$ and $B$ of size $n \times m$, and let $K$ be a real $m \times n$ matrix. Choosing the input as $u = Kx + v$, with a new control $v$, is called **state feedback** with **feedback gain** $K$, and the system $(A + BK, B)$ is the **closed-loop system**.

1. (Reachable subspace) $\mathcal{R}(A + BK, B) = \mathcal{R}(A, B)$. Hence $(A + BK, B)$ is controllable exactly when $(A, B)$ is.
2. (Uncontrollable part) $q_{A+BK,\,B} = q_{A,B}$. Hence $q_{A,B}$ divides $p_{A+BK}$ for every $K$, and all uncontrollable eigenvalues of $(A, B)$ are complex roots of the characteristic polynomial of $A + BK$.
3. (Change of coordinates) $P^{-1}(A + BK)P = P^{-1}AP + (P^{-1}B)(KP)$ for every invertible $P$: in the new coordinates the gain is $KP$.
4. (Trajectories) Let $v$ be a control on $[t_0, t_1]$ and $x$ a continuous curve. Then $u = Kx + v$ is a control, and $x$ is a trajectory of $(A + BK, B)$ for $v$ exactly when it is a trajectory of $(A, B)$ for $u$.
:::

## 직관

샤워할 때 물의 온도를 맞추는 방법은 둘입니다. 손잡이를 어느 시각에 얼마나 돌릴지를 미리 다 정해 두는 방법과, 지금 물이 뜨거우면 찬물 쪽으로, 차가우면 뜨거운 쪽으로 돌리는 방법입니다. 뒤의 것이 되먹임입니다. 미리 짠 계획은 물의 온도가 뜻밖에 바뀌면 소용이 없지만, 되먹임은 바뀐 온도를 보고 다시 맞춥니다.

되먹임을 넣으면 입력이 상태로 정해지므로 방정식은 $x' = (A + BK)x$가 되고, 우리는 $K$를 골라 이 행렬을 바꿀 수 있습니다. 그러나 무엇이든 바꿀 수 있는 것은 아닙니다. 입력은 $B$의 열의 방향으로만 들어오므로, 처음부터 입력이 닿지 않던 부분에는 되먹임도 닿지 않습니다. (1)과 (2)가 이 말입니다.

(4)는 되먹임이 새로운 종류의 입력이 아니라는 말입니다. 폐루프의 궤적을 하나 그려 놓고 그때 들어간 입력을 시각의 함수로 적으면, 그것은 원래 계의 제어입니다.

## 성질의 증명

:::idea
$w$가 도달가능한 부분공간의 원소이면 $(A + BK)w = Aw + B(Kw)$도 그렇다. 되먹임이 더하는 것은 $B$의 열의 일차결합뿐이다.
:::

:::proof
"칼만 (n)"은 [[kalman-rank-condition|칼만의 계수 조건]]의 번호, "분해 (n)"은 [[controllable-decomposition|제어가능한 부분의 분해]]의 번호이다.

**(1)** $\mathcal{R} = \mathcal{R}(A, B)$라 하자. 칼만 (1)의 (ii)에 의해 $\mathcal{R}$은 $A$-불변이고 $B$의 열공간을 포함한다. $w \in \mathcal{R}$이면 $(A + BK)w = Aw + B(Kw) \in \mathcal{R}$이므로 $\mathcal{R}$은 $(A + BK)$-불변이다. 같은 (ii)를 $(A + BK, B)$에 쓰면 $\mathcal{R}(A + BK, B) \subseteq \mathcal{R}$이다. 이것을 $(A + BK, B)$와 이득 $-K$에 쓰면 $(A + BK) + B(-K) = A$이므로 거꾸로의 포함도 얻는다. 칼만 (1)과 (2)에 의해 제어가능한 것은 정확히 도달가능한 부분공간이 $\mathbb{R}^n$일 때이므로 뒤의 문장이 나온다.

**(2)** $r = \dim \mathcal{R}$이라 하자. (1)에 의해 두 계의 $\mathcal{R}$과 $r$은 같다. $r = n$이면 두 다항식은 모두 $1$이다. $r = 0$이면 $B$의 열공간이 $\{0\}$이어서 $B = O$이고 $A + BK = A$이므로 둘은 같다. $1 \le r < n$이면 처음 $r$개의 열이 $\mathcal{R}$의 기저인 가역행렬 $P$를 잡는다. 분해 (1)에 의해
$$
\begin{aligned}
P^{-1}AP &= \begin{pmatrix} A_1 & A_{12} \\ O & A_2 \end{pmatrix}, \\
P^{-1}B &= \begin{pmatrix} B_1 \\ O \end{pmatrix}
\end{aligned}
$$
이다. $P^{-1}BKP$의 아래쪽 $n - r$개의 행은 $0$이므로, $P^{-1}(A + BK)P$의 오른쪽 아래 블록도 $A_2$이다. 분해 (3)에 의해 $q_{A+BK,\,B} = p_{A_2} = q_{A,B}$이다. 분해 (3)에 의해 $q_{A+BK,\,B}$는 $p_{A+BK}$를 나눈다. 제어할 수 없는 고윳값은 $q_{A,B}$의 복소수 근이므로(분해 (4)) $p_{A+BK}$의 복소수 근이다.

**(3)** 행렬의 곱의 분배법칙과 결합법칙이다.

**(4)** $x$는 연속이고 $v$는 조각마다 연속이므로 $u$는 조각마다 연속이다. 유한 개의 점을 뺀 모든 $s$에서
$$
\begin{aligned}
&(A + BK)x(s) + Bv(s) \\
&\quad = Ax(s) + Bu(s)
\end{aligned}
$$
이므로 두 계의 궤적을 정하는 적분식은 같은 식이다.
:::

## 예시와 반례

:::example[수레를 제자리로 돌려놓기]
$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, $K = \begin{pmatrix} k_1 & k_2 \end{pmatrix}$이면
$$
\begin{aligned}
A + BK &= \begin{pmatrix} 0 & 1 \\ k_1 & k_2 \end{pmatrix}, \\
p_{A+BK} &= X^2 - k_2X - k_1
\end{aligned}
$$
입니다. $k_1 = -1$, $k_2 = 0$이면 위치에 비례해 되돌리는 힘만 주는 것이어서 원점에 멈춰 있지 않던 수레는 용수철처럼 끝없이 흔들립니다. $k_2 = -2$로 속도를 줄이는 힘까지 주면 다항식이 $(X + 1)^2$이 되어 원점으로 다가갑니다.
:::

:::counterexample[관측가능성은 되먹임으로 바뀔 수 있다]
같은 $A$, $B$에 출력 행렬 $C = \begin{pmatrix} 1 & 1 \end{pmatrix}$을 둡시다. $CA = \begin{pmatrix} 0 & 1 \end{pmatrix}$이므로 [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (3)에 의해 $(A, C)$는 관측가능합니다. 그런데 $K = \begin{pmatrix} 0 & -1 \end{pmatrix}$이면 $A + BK = \begin{pmatrix} 0 & 1 \\ 0 & -1 \end{pmatrix}$이고 $C(A + BK) = \begin{pmatrix} 0 & 0 \end{pmatrix}$이어서 $(A + BK, C)$는 관측가능하지 않습니다. 이때 $x_1 + x_2$는 움직이지 않습니다.
:::

:::example[닿지 않는 고윳값]
$A = \operatorname{diag}(1, 2)$이고 $B = e_1$이면 $A + BK = \begin{pmatrix} 1 + k_1 & k_2 \\ 0 & 2 \end{pmatrix}$입니다. $k_1$로 첫째 고윳값은 마음대로 옮기지만 $2$는 어떤 $K$로도 없앨 수 없습니다. $q_{A,B} = X - 2$입니다.
:::

## 확인 질문

:::check[입력이 없는 부분, 곧 $B = O$인 계에 되먹임을 넣으면 어떻게 되는가?]
$A + BK = A$이므로 아무것도 바뀌지 않습니다. 이때 $q_{A,B} = p_A$이고 모든 고윳값이 제어할 수 없는 고윳값입니다.
:::

:::check[(4)에서 $u$는 시각만의 함수인데 되먹임이라고 할 수 있는가?]
한 궤적을 따라가며 보면 되먹임과 미리 정한 제어를 가를 수 없습니다. 차이는 처음 상태나 방정식이 바뀔 때 드러납니다. 되먹임 $Kx$는 상태가 달라지면 입력도 달라지지만, 미리 적어 둔 $u(t)$는 그대로입니다.
:::
