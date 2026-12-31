---
title: 하이만의 보조정리
title_en: Heymann's lemma
aliases: [헤이만의 보조정리, 입력을 하나로 줄이기, Heymann lemma, reduction to a single input, cyclic input]
kind: lemma
field: control-theory
msc: ["93B52", "93B05"]
level: undergrad
summary: 입력이 여럿인 제어가능한 계에 알맞은 되먹임을 넣으면, 입력 가운데 정해 둔 한 방향만 써도 제어가능한 계가 된다. 되먹임이 나머지 입력을 미리 써서 상태가 모든 방향으로 섞이게 한다.
requires: [reachable-set-and-controllability, linear-control-system, standard-basis, basis, kalman-rank-condition, rank-of-a-matrix, linear-map-determined-by-basis, state-feedback]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "3.1.2절, Lemma 4와 증명 (p.60–61)"
    checked: original
    note: "증명은 출처의 것을 따른다. 출처의 진술은 By ≠ 0인 y가 하나 있다는 꼴이지만 증명은 이런 y를 아무것이나 잡고 시작하므로, 이 항목은 모든 y에 대한 말로 적었다. 단계마다 쓸 입력을 고를 때 출처는 있다고만 하고, 이 항목은 유한 개의 후보에서 처음 것을 고른다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "7절, Theorem 7.1의 증명 (p.27–28)"
    checked: original
    note: "출처는 극배치 정리의 증명 안에서 같은 구성을 쓴다. Bv ≠ 0인 v에서 시작해 앞의 벡터에 A를 곱한 것과의 차가 B의 열공간에 드는 일차독립인 벡터를 되도록 길게 잇고, 그 길이가 n임을 보인다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $(A, B)$는 $A$가 $n \times n$, $B$가 $n \times m$인 [[reachable-set-and-controllability|제어가능]]한 [[linear-control-system|선형 제어계]]이다. $e_1, \dots, e_m$은 $\mathbb{R}^m$의 [[standard-basis|표준기저]]이다. $\mathbb{R}^n$의 벡터를 $n \times 1$ 행렬로도 본다.

1. ($0$이 아닌 입력) $Be_i \ne 0$인 $i$가 있다.
2. (이어지는 기저) $v \in \mathbb{R}^m$이고 $Bv \ne 0$이라 하자. 그러면 $\mathbb{R}^n$의 [[basis|기저]] $x_1, \dots, x_n$과 $1 \le k \le n - 1$에서 정해진 $u_k \in \{0, e_1, \dots, e_m\}$이 있어
   $$
   \begin{aligned}
   x_1 &= Bv, \\
   x_{k+1} &= Ax_k + Bu_k
   \end{aligned}
   $$
   이다($1 \le k \le n - 1$).
3. (하이만의 보조정리) $v \in \mathbb{R}^m$이고 $Bv \ne 0$이면, 입력이 하나인 선형 제어계 $(A + BK, Bv)$가 제어가능한 $m \times n$ 행렬 $K$가 있다. (2)의 기저에 대하여 $k \le n - 1$에서 $Kx_k = u_k$이고 $Kx_n = 0$인 $K$가 그렇다.
:::

:::english
Let $(A, B)$ be a controllable linear control system with $A$ of size $n \times n$ and $B$ of size $n \times m$.

1. (A nonzero input direction) $Be_i \ne 0$ for some $i$.
2. (A chained basis) Let $v \in \mathbb{R}^m$ with $Bv \ne 0$. There are a basis $x_1, \dots, x_n$ of $\mathbb{R}^n$ and vectors $u_1, \dots, u_{n-1} \in \{0, e_1, \dots, e_m\}$ with $x_1 = Bv$ and $x_{k+1} = Ax_k + Bu_k$ for $1 \le k \le n - 1$.
3. (Heymann's lemma) If $Bv \ne 0$, there is a real $m \times n$ matrix $K$ such that the single-input system $(A + BK, Bv)$ is controllable. The matrix $K$ determined by $Kx_k = u_k$ for $k \le n - 1$ and $Kx_n = 0$ has this property.
:::

## 직관

여러 사람이 각자 끈을 하나씩 잡고 큰 인형을 움직인다고 합시다. 한 사람만 남기고 모두 손을 놓으면 인형의 많은 부분이 움직이지 않습니다. 그런데 나머지 사람이 떠나기 전에 자기 끈을 인형의 다른 부분에 묶어 두면, 남은 한 사람이 끈 하나를 당길 때 움직임이 묶인 곳을 따라 다른 부분으로 퍼집니다. 되먹임 $K$가 이 묶음이고, 남은 사람이 $v$의 방향입니다.

(2)는 어디에 묶을지를 찾는 방법입니다. $x_1 = Bv$에서 시작해 $A$로 한 번 옮깁니다. 새 방향이 나오면 그대로 두고, 나오지 않으면 입력 하나를 더해 새 방향이 나오게 합니다. 제어가능한 계에서는 $n$개의 방향을 다 모을 때까지 언제나 이렇게 할 수 있습니다.

이 보조정리 덕분에 입력이 여럿인 계의 문제를 입력이 하나인 계의 문제로 바꿀 수 있습니다.

## 증명

:::idea
$x_1, \dots, x_k$를 모았는데 어떤 후보로도 새 방향이 나오지 않으면, $x_1, \dots, x_k$의 생성은 $A$-불변이고 $B$의 열을 모두 담는다. 제어가능한 계에서 그런 부분공간은 $\mathbb{R}^n$뿐이다.
:::

:::hint
$Ax_k + Bu$가 $u = 0$에서도 $u = e_j$에서도 $\operatorname{span}(x_1, \dots, x_k)$에 들면 $Be_j$는 어디에 드는가?
:::

:::proof
"칼만 (n)"은 [[kalman-rank-condition|칼만의 계수 조건]]의 번호이다. 제어가능하므로 $\mathcal{R}(A, B) = \mathbb{R}^n$이고, 칼만 (1)의 (ii)에 의해 $B$의 열공간을 포함하는 $A$-불변인 부분공간은 $\mathbb{R}^n$뿐이다. 이것을 (*)라 하자.

**(1)** 모든 $i$에서 $Be_i = 0$이면 $B = O$이고, $\{0\}$이 $B$의 열공간을 포함하는 $A$-불변인 부분공간이므로 (*)에 의해 $\mathbb{R}^n = \{0\}$이다. $n \ge 1$이므로 모순이다.

**(2)** $x_1 = Bv$는 $0$이 아니므로 길이 $1$인 열 $x_1$은 일차독립이다. $1 \le k < n$이고, 일차독립인 $x_1, \dots, x_k$와 $u_1, \dots, u_{k-1}$이 $1 \le i \le k - 1$에서 $x_{i+1} = Ax_i + Bu_i$가 되게 정해졌다고 하자. $V_k = \operatorname{span}(x_1, \dots, x_k)$라 하자. $\{0, e_1, \dots, e_m\}$의 어떤 $u$에서 $Ax_k + Bu \notin V_k$임을 보이자.

그렇지 않다고 하자. $u = 0$에서 $Ax_k \in V_k$이고, $u = e_j$에서 $Be_j = (Ax_k + Be_j) - Ax_k \in V_k$이다. 그래서 $V_k$는 $B$의 열공간을 포함한다. $i \le k - 1$이면 $Ax_i = x_{i+1} - Bu_i \in V_k$이므로 $V_k$는 $A$-불변이다. (*)에 의해 $V_k = \mathbb{R}^n$인데 $\dim V_k = k < n$이므로 모순이다.

따라서 목록 $0, e_1, \dots, e_m$에서 $Ax_k + Bu \notin V_k$인 처음의 $u$를 $u_k$로 두고 $x_{k+1} = Ax_k + Bu_k$로 둔다. $x_{k+1} \notin V_k$이므로 $x_1, \dots, x_{k+1}$은 일차독립이다. $n - 1$번 되풀이하면 일차독립인 $n$개의 벡터를 얻고, [[rank-of-a-matrix|행렬의 계수]]의 (2)와 (3)에 의해 이것은 $\mathbb{R}^n$의 기저이다.

**(3)** [[linear-map-determined-by-basis|기저에서 정한 선형사상]]의 (2)에 의해 $k \le n - 1$에서 $x_k$를 $u_k$로, $x_n$을 $0$으로 보내는 선형사상 $\mathbb{R}^n \to \mathbb{R}^m$이 정확히 하나 있고, $K$를 그 행렬이라 하자. $1 \le k \le n - 1$이면
$$
\begin{aligned}
(A + BK)x_k &= Ax_k + Bu_k \\
&= x_{k+1}
\end{aligned}
$$
이다. 따라서 $0 \le j \le n - 1$에서 $(A + BK)^jBv = x_{j+1}$이고, $\mathcal{K}(A + BK, Bv)$의 열은 차례로 $x_1, \dots, x_n$이다. 이 열은 일차독립이므로 계수가 $n$이고, 칼만 (2)에 의해 $(A + BK, Bv)$는 제어가능하다.
:::

## 예시와 반례

:::example[되먹임이 꼭 필요한 경우]
$A = I_2$, $B = I_2$이면 두 입력으로는 제어가능하지만, 어떤 $v$에서도 $(I_2, v)$는 $v$의 배수 밖으로 나가지 못합니다. $v = e_1$로 (2)를 따라가면 $x_1 = e_1$입니다. $u = 0$에서는 $e_1$, $u = e_1$에서는 $2e_1$이 나와 새 방향이 없고, $u = e_2$에서 $x_2 = e_1 + e_2$를 얻습니다. $Ke_1 = e_2$이고 $K(e_1 + e_2) = 0$이므로
$$
\begin{aligned}
K &= \begin{pmatrix} 0 & 0 \\ 1 & -1 \end{pmatrix}, \\
A + BK &= \begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}
\end{aligned}
$$
입니다. $(A + BK)e_1 = (1, 1)$이므로 첫째 입력만으로 제어가능합니다.
:::

:::counterexample[제어가능하다는 가정을 빼면]
$A = I_2$이고 $B = e_1$($m = 1$)이면 $v = 1$에서 $Bv = e_1 \ne 0$이지만, 어떤 $K$를 넣어도 도달가능한 부분공간은 [[state-feedback|상태 되먹임]]의 (1)에 의해 그대로 $e_1$의 배수 전체입니다. 되먹임은 닿지 않던 방향을 새로 만들지 못합니다.
:::

## 확인 질문

:::check[$n = 1$이면 (3)은 무엇을 말하는가?]
$x_1 = Bv \ne 0$ 하나로 기저가 되고 $u_k$는 없습니다. $K = O$로 충분합니다. 상태가 하나이면 $0$이 아닌 입력 하나로 이미 제어가능합니다.
:::

:::check[(2)에서 $u_k$의 후보를 $\mathbb{R}^m$ 전체가 아니라 $m + 1$개로 좁혀도 되는 까닭은 무엇인가?]
후보 $0$과 $e_1, \dots, e_m$에서 모두 새 방향이 나오지 않으면, $Ax_k$와 $B$의 모든 열이 $V_k$에 들고 그러면 모든 $u \in \mathbb{R}^m$에서 $Ax_k + Bu \in V_k$입니다. 그러므로 어떤 $u$로든 새 방향을 얻을 수 있다면 이 $m + 1$개 가운데 하나로도 얻습니다.
:::
