---
title: 하우터스 판정
title_en: Hautus Test
aliases: [하우투스 판정, 포포프–벨레비치–하우터스 판정, 고윳값마다의 제어가능성 판정, PBH 판정, Hautus test, Hautus lemma, PBH test, Popov–Belevitch–Hautus test, eigenvector test for controllability]
kind: theorem
field: control-theory
msc: ["93B05", "15A18"]
level: undergrad
summary: 제어가능하지 않은 것은 정확히 계수 행렬의 전치의 고유벡터 가운데 입력 행렬의 전치가 영으로 보내는 것이 있을 때이다. 그래서 고윳값마다 행렬 하나의 계수를 보면 제어가능한지를 알 수 있다. 입력의 개수는 어느 고윳값의 고유공간의 차원보다도 작을 수 없다.
requires: [linear-control-system, reachable-set-and-controllability, matrix-over-a-ring, eigenvalue-over-a-field, rank-nullity-over-a-field, kalman-rank-condition, eigenvalues-of-complexified-real-matrix, rank-of-transpose-over-a-field, complex-matrices-have-eigenvalues]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.1절, Remark 2 (p.11)"
    checked: original
    note: "출처는 다섯 조건이 같다고 적고 증명을 짧게 설명한다. 그 가운데 하나는 상수를 넣은 부등식의 꼴이고 이 항목은 싣지 않는다. 여기의 (iv)⇒(i)의 증명은 출처의 설명대로 제어가능성 행렬의 열과 모두 직교하는 벡터의 공간에서 고유벡터를 찾는 것이고, 그 공간을 복소수 위에서 잡는다. 예시 '복소수 고윳값'의 계는 Example 2 (p.10)의 셋째 문제에 나온다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "3절, Lemma 3.1 (p.13)과 그 증명 (p.14)"
    checked: original
    note: "출처는 계수 조건에서 제어가능성을 얻을 때 제어가능하지 않은 계를 블록 삼각행렬 꼴로 바꾸어 쓴다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "5.4절, Theorem 5.6 (p.100)"
    checked: original
    note: "출처는 한쪽만 증명하고, 나머지는 고윳값이 서로 다른 경우에만 앞의 결과에서 얻는다고 적은 뒤 일반의 증명은 다른 책을 가리킨다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $(A, B)$는 $A$가 $n \times n$, $B$가 $n \times m$인 [[linear-control-system|선형 제어계]]이다. 제어가능하다는 말은 [[reachable-set-and-controllability|도달집합과 제어가능성]]의 것이다. $\iota(A)$, $\iota(B)$는 성분을 복소수로 옮긴 [[matrix-over-a-ring|행렬]]이고, 그 전치는 $\iota(A^T)$, $\iota(B^T)$이다. $\iota(A)$의 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이고, 이것은 $A$의 특성다항식의 복소수 근과 같다. $\lambda \in \mathbb{C}$에 대하여, $\lambda I_n - \iota(A)$의 열과 $\iota(B)$의 열을 차례로 늘어놓은 $n \times (n + m)$ 복소행렬을
$$
\begin{pmatrix} \lambda I_n - \iota(A) & \iota(B) \end{pmatrix}
$$
로 쓰고, 그 계수를 $\mathbb{C}$ 위의 [[rank-nullity-over-a-field|계수]]로 말한다.

1. (하우터스 판정) 다음 넷은 서로 같다.
   - (i) $(A, B)$는 제어가능하다.
   - (ii) 모든 $\lambda \in \mathbb{C}$에서 $\begin{pmatrix} \lambda I_n - \iota(A) & \iota(B) \end{pmatrix}$의 계수는 $n$이다.
   - (iii) $\iota(A)$의 모든 고윳값 $\lambda$에서 $\begin{pmatrix} \lambda I_n - \iota(A) & \iota(B) \end{pmatrix}$의 계수는 $n$이다.
   - (iv) $\eta \in \mathbb{C}^n$과 $\lambda \in \mathbb{C}$가 $\iota(A^T)\eta = \lambda\eta$와 $\iota(B^T)\eta = 0$을 만족하면 $\eta = 0$이다.
2. (고윳값 하나에서) $\lambda \in \mathbb{C}$에서 $\begin{pmatrix} \lambda I_n - \iota(A) & \iota(B) \end{pmatrix}$의 계수가 $n$보다 작은 것은 정확히 $\iota(A^T)\eta = \lambda\eta$이고 $\iota(B^T)\eta = 0$인 $\eta \ne 0$이 $\mathbb{C}^n$에 있을 때이다. 이런 $\lambda$는 $\iota(A)$의 고윳값이다.
3. (필요한 입력의 개수) $(A, B)$가 제어가능하면, 모든 $\lambda \in \mathbb{C}$에서 $\iota(A^T)\eta = \lambda\eta$인 $\eta \in \mathbb{C}^n$ 전체의 공간의 차원은 $m$ 이하이다. 특히 $m = 1$이고 이 차원이 $2$ 이상인 $\lambda$가 있으면, $B$가 무엇이든 $(A, B)$는 제어가능하지 않다.
:::

:::english
Let $(A, B)$ be a linear control system with $A$ of size $n \times n$ and $B$ of size $n \times m$, and let $\iota(A)$, $\iota(B)$ be the same matrices regarded as complex matrices. Ranks below are over $\mathbb{C}$.

1. (Hautus test) The following are equivalent: (i) $(A, B)$ is controllable; (ii) $(\lambda I_n - \iota(A) \ \ \iota(B))$ has rank $n$ for every $\lambda \in \mathbb{C}$; (iii) it has rank $n$ for every eigenvalue $\lambda$ of $\iota(A)$; (iv) if $\eta \in \mathbb{C}^n$ and $\lambda \in \mathbb{C}$ satisfy $\iota(A^T)\eta = \lambda\eta$ and $\iota(B^T)\eta = 0$, then $\eta = 0$.
2. (At one value) For $\lambda \in \mathbb{C}$ the matrix has rank less than $n$ if and only if there is $\eta \ne 0$ in $\mathbb{C}^n$ with $\iota(A^T)\eta = \lambda\eta$ and $\iota(B^T)\eta = 0$. Such a $\lambda$ is an eigenvalue of $\iota(A)$.
3. (Number of inputs needed) If $(A, B)$ is controllable then, for every $\lambda \in \mathbb{C}$, the space of $\eta \in \mathbb{C}^n$ with $\iota(A^T)\eta = \lambda\eta$ has dimension at most $m$. In particular, if $m = 1$ and this dimension is at least $2$ for some $\lambda$, then $(A, B)$ is not controllable, whatever $B$ is.
:::

## 직관

여러 개의 종이 달린 틀을 막대로 두드린다고 합시다. 종마다 제 소리가 있습니다. 막대가 어떤 종에는 끝내 닿지 않으면 그 종의 소리는 우리가 어떻게 할 수 없습니다. 하우터스 판정은 계를 이런 종들로 나누어 놓고, 막대가 닿지 않는 종이 하나라도 있는지를 봅니다.

$\iota(A^T)\eta = \lambda\eta$이면 궤적 $x$를 따라 $\eta$와의 곱 $\eta_1x_1 + \cdots + \eta_nx_n$은 $\lambda$에 맞추어 저절로 변하고, 입력은 $\iota(B^T)\eta$를 거쳐서만 끼어듭니다. $\iota(B^T)\eta = 0$이면 입력이 이 양에 손을 댈 길이 없습니다. 판정의 놀라운 쪽은 반대 방향입니다. 제어가 안 되는 까닭이 있다면 언제나 이런 단순한 까닭이 하나 있다는 것입니다.

계수 조건을 모든 복소수에서 확인할 필요는 없습니다. $\lambda$가 고윳값이 아니면 $\lambda I_n - \iota(A)$만으로 이미 계수가 $n$입니다.

(3)은 같은 소리를 내는 종이 여럿이면 막대도 그만큼 있어야 따로따로 울릴 수 있다는 말입니다.

## 증명

:::idea
제어가능하지 않으면 $\mathcal{K}(A, B)$의 모든 열과 직교하는 벡터가 있다. 그런 복소 벡터 전체는 $\iota(A^T)$로 불변인 부분공간이고 $\{0\}$이 아니므로 그 안에 고유벡터가 있다.
:::

:::hint
$\mathcal{K}(A, B)$의 열과 모두 직교하는 $\eta$에 $A^T$를 곱해도 그런가?
:::

:::proof
$\mathcal{K} = \mathcal{K}(A, B)$는 [[kalman-rank-condition|칼만의 계수 조건]]의 제어가능성 행렬이고, 그 (2)에 의해 (i)은 $\operatorname{rank} \mathcal{K} = n$과 같다. $\iota(A)$의 고윳값이 $A$의 특성다항식의 복소수 근과 같다는 것은 [[eigenvalues-of-complexified-real-matrix|복소수로 옮긴 실행렬의 고윳값]]의 (2)이다.
$$
\mathcal{N}_0 = \{\eta \in \mathbb{C}^n : \iota(\mathcal{K}^T)\eta = 0\}
$$
라 하자. $\iota(\mathcal{K}^T)\eta = 0$은 $0 \le k \le n - 1$에서 $\iota(B^T)\iota(A^T)^k\eta = 0$이라는 것이다.

**준비.** $\operatorname{rank} \mathcal{K} = n$인 것과 $\mathcal{N}_0 = \{0\}$인 것은 같다. $\alpha$, $\beta \in \mathbb{R}^n$이 $\eta \in \mathbb{C}^n$의 성분의 실수부와 허수부로 된 벡터이면, $\mathcal{K}^T$가 실행렬이므로 $\iota(\mathcal{K}^T)\eta = 0$은 $\mathcal{K}^T\alpha = 0$이고 $\mathcal{K}^T\beta = 0$인 것과 같다. 따라서 $\mathcal{N}_0 = \{0\}$은 $\mathcal{K}^T\alpha = 0$인 $\alpha \in \mathbb{R}^n$이 $0$뿐이라는 것과 같고, [[rank-of-transpose-over-a-field|체 위의 전치행렬의 계수]]의 (2)의 (ii)에 의해 $\operatorname{rank} \mathcal{K} = n$과 같다.

**(2)** 행렬 $\begin{pmatrix} \lambda I_n - \iota(A) & \iota(B) \end{pmatrix}$의 전치를 $\eta$에 곱한 것은 $\lambda\eta - \iota(A^T)\eta$와 $\iota(B^T)\eta$를 이어 놓은 것이다. 같은 (2)의 (ii)에 의해 계수가 $n$보다 작은 것은 정확히 이 둘이 모두 $0$인 $\eta \ne 0$이 있을 때이다. 이때 $\lambda$는 $\iota(A^T)$의 고윳값이다. 정사각행렬 $\lambda I_n - \iota(A)$와 그 전치는 계수가 같으므로 $\lambda$는 $\iota(A)$의 고윳값이다.

**(1)** (2)에 의해 (ii)와 (iv)가 같다. (ii)이면 (iii)이다. (iii)이 성립하는데 어떤 $\lambda$에서 계수가 $n$보다 작으면 (2)에 의해 $\lambda$는 고윳값이므로 모순이다. 따라서 (ii), (iii), (iv)는 서로 같다.

(i)⇒(iv). $\iota(A^T)\eta = \lambda\eta$, $\iota(B^T)\eta = 0$이면 모든 $k \ge 0$에서 $\iota(B^T)\iota(A^T)^k\eta = \lambda^k\iota(B^T)\eta = 0$이므로 $\eta \in \mathcal{N}_0$이다. (i)이면 준비에 의해 $\eta = 0$이다.

(iv)⇒(i). (i)이 아니라고 하자. 준비에 의해 $\mathcal{N}_0 \ne \{0\}$이다. $\mathcal{N}_0$은 $\mathbb{C}^n$의 부분공간이다. $\eta \in \mathcal{N}_0$이고 그 실수부와 허수부의 벡터가 $\alpha$, $\beta$이면 $\alpha$, $\beta$는 칼만의 계수 조건의 (1)의 (i)의 조건을 만족하므로 모든 $k \ge 0$에서 $B^T(A^T)^k\alpha = 0$, $B^T(A^T)^k\beta = 0$이다. 따라서 모든 $k \ge 0$에서 $\iota(B^T)\iota(A^T)^k\bigl(\iota(A^T)\eta\bigr) = 0$이고 $\iota(A^T)\eta \in \mathcal{N}_0$이다. $\iota(A^T)$를 곱하는 사상을 $\mathcal{N}_0$으로 제한한 것은 차원이 $1$ 이상인 복소 벡터공간 위의 선형사상이므로, [[complex-matrices-have-eigenvalues|복소행렬의 고윳값]]의 (4)에 의해 고유벡터 $\eta \in \mathcal{N}_0$을 갖는다. $k = 0$에서 $\iota(B^T)\eta = 0$이므로 (iv)가 성립하지 않는다.

**(3)** $\iota(A^T)\eta = \lambda\eta$인 $\eta$ 전체의 공간에서 $\eta$를 $\iota(B^T)\eta \in \mathbb{C}^m$으로 보내는 사상은 (1)의 (iv)에 의해 단사이다. 따라서 [[rank-nullity-over-a-field|체 위의 차원 정리]]에 의해 그 공간의 차원은 $m$ 이하이다.
:::

## 예시와 반례

:::example[대각행렬에서 읽기]
$A = \operatorname{diag}(1, 2)$이고 $B$의 성분이 $b_1$, $b_2$이면 $\iota(A^T)$의 고유벡터는 $e_1$의 배수와 $e_2$의 배수뿐입니다. (iv)는 $b_1 \ne 0$이고 $b_2 \ne 0$이라는 것과 같습니다. $A = I_2$이면 $\mathbb{R}^2$의 모든 벡터가 고유벡터이므로 $(b_2, -b_1)$이나 $b_1 = b_2 = 0$일 때의 $e_1$이 (iv)를 깨뜨리고, 입력이 하나이면 제어가능하지 않습니다. 이것은 (3)과 맞습니다.
:::

:::example[복소수 고윳값]
$A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$이고 $B = \begin{pmatrix} b_1 \\ b_2 \end{pmatrix}$이라 합시다. $\iota(A^T)$의 고윳값은 $-i$와 $i$이고 고유벡터는 차례로 $(1, i)$와 $(1, -i)$의 배수입니다. $b_1 + ib_2 = 0$인 실수는 $b_1 = b_2 = 0$뿐이므로, $B \ne O$이면 언제나 제어가능합니다. 도는 계에서는 어느 한 방향으로만 밀어도 모든 방향으로 갈 수 있습니다.
:::

:::counterexample[실수인 고윳값만 보아서는 안 된다]
$3 \times 3$ 행렬 $A$의 왼쪽 위 $2 \times 2$ 블록이 위의 도는 행렬이고 $(3, 3)$ 성분이 $1$이며 나머지 성분이 $0$이고, $B = e_3$이라 합시다. 실수인 고윳값은 $1$뿐이고 $\lambda = 1$에서 계수는 $3$입니다. 그러나 $\eta = (1, i, 0)$은 $\iota(A^T)\eta = -i\eta$이고 $\iota(B^T)\eta = 0$이므로 제어가능하지 않습니다. 입력은 도는 두 상태에 전혀 닿지 않습니다.
:::

## 확인 질문

:::check[(iv)에서 $A^T$ 대신 $A$의 고유벡터를 쓰면 안 되는가?]
안 됩니다. $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $B = e_2$는 제어가능하지만, $A$의 고유벡터 $e_1$은 $\iota(B^T)e_1 = 0$을 만족합니다. $A^T$의 고유벡터는 $e_2$의 배수이고 $\iota(B^T)e_2 = 1$입니다.
:::

:::check[(3)의 거꾸로도 성립하는가? 곧 고유공간의 차원이 모두 $m$ 이하이면 제어가능한가?]
아닙니다. $B = O$이면 고유공간의 차원이 얼마이든 제어가능하지 않습니다. (3)은 필요한 입력의 개수의 아래쪽 한계만 줍니다.
:::
