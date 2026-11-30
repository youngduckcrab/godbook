---
title: 복소 조르당 표준형의 예
title_en: Examples of Complex Jordan Normal Forms
aliases: [복소 조르당 표준형 예, 실수 위에서 조르당 표준형이 없는 실행렬, examples of complex Jordan forms]
kind: proposition
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 특성다항식이 (X² + 1)² 인 4 × 4 실행렬은 실수 위에서 조르당 표준형을 갖지 않지만 복소수로 옮기면 블록이 J₂(i), J₂(−i) 인 조르당 표준형을 갖고, i 에 계수가 1 인 멱영행렬을 더한 3 × 3 복소 행렬은 블록이 J₂(i), J₁(i) 인 조르당 표준형을 가지며 대각화 가능이 아니다. 기저 바꿈 행렬과 두 중복도를 구한다.
requires: [ring, field, polynomial-ring, evaluation-homomorphism, complex-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, invertible-matrix-over-a-field, eigenvalue-over-a-field, finite-products-in-a-commutative-ring, characteristic-polynomial-over-a-field, eigenvalues-of-complexified-real-matrix, jordan-block-over-a-ring, jordan-chain-over-a-field, complex-jordan-normal-form, split-characteristic-polynomial]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form, 고윳값이 1/2 뿐인 3 × 3 행렬의 예, src/jc/jc4.tex:2143–2176; IV.2 연습문제, src/jc/jc4.tex:4319–4379"
    checked: original
    note: "Hefferon IV.2 연습문제(jc4.tex:4319–4379)는 행렬 (0 −1; 1 0) 의 Jordan form 과 Jordan basis 를 구하게 하고, 답에서 특성다항식 x² + 1 = (x + i)(x − i), Jordan form diag(−i, i), 기저 (−i, 1), (i, 1) 을 적는다. (1)의 A 는 대각선에 그 행렬을 두 번 놓고 오른쪽 위에 I₂ 를 놓은 행렬이고, (1)의 첫 벡터 (i, 1, 0, 0), (−i, 1, 0, 0) 은 그 답의 기저 벡터에 0 을 둘 붙인 것이다. jc4.tex:2143–2176 의 예는 고윳값이 1/2 뿐인 3 × 3 행렬의 세 닮음류의 대표(블록 크기 1, 1, 1 과 2, 1 과 3)를 든다. (2)의 B 의 조르당 행렬은 그 가운데 블록 크기 2, 1 인 꼴을 고윳값 i 로 쓴 것과 같은 꼴이고, 반례 '대각성분은 같아도 블록이 다른 두 3 × 3 행렬'은 그 예가 고윳값이 하나뿐인 3 × 3 행렬을 블록의 크기로 서로 다른 닮음류로 나누는 것과 같은 발상이다. 예시 '(1)의 A 의 오른쪽 위 블록을 영행렬로 바꾼 것'의 A₀ 은 연습문제(jc4.tex:4319–4379)의 행렬 (0 −1; 1 0) 을 대각선에 두 번 놓은 행렬이고, 그 조르당 표준형 diag(i, i, −i, −i) 는 그 답의 diag(−i, i) 의 고윳값을 두 번씩 갖는다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(존재 증명과 실고윳값 판정 증명의 통독, 예의 계산). 독립 검토 없음"
added: 2026-11-30
---

:::statement
복소수 자리에 쓴 실수는 [[complex-field]]의 (3)의 약속대로 읽는다. 행렬과 $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]], 특성다항식과 대수적 중복도는 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]], 고윳값, 고유공간, 대각화 가능은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 조르당 블록과 조르당 행렬은 [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 것이다.

1. (실수 위에서 조르당 표준형이 없는 실행렬) 실행렬
   $$
   A = \begin{pmatrix} 0 & -1 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 0 & 0 & -1 \\ 0 & 0 & 1 & 0 \end{pmatrix}
   $$
   과
   $$
   Q = \begin{pmatrix} i & 0 & -i & 0 \\ 1 & 0 & 1 & 0 \\ 0 & i & 0 & -i \\ 0 & 1 & 0 & 1 \end{pmatrix}
   $$
   에 대하여 다음이 성립한다.
   - (i) $Q$는 가역이고, $M$이 블록이 차례로 $J_2(i)$, $J_2(-i)$인 조르당 행렬이면 $\iota(A) = QMQ^{-1}$이다.
   - (ii) $\det(\iota(A) - XI_4) = (X^2 + 1)^2$이고 $\det(A - XI_4) = (X^2 + 1)^2$이다.
   - (iii) $\iota(A)$의 고윳값은 $i$와 $-i$이고, 둘 다 대수적 중복도가 $2$, 고유공간의 차원이 $1$이다.
   - (iv) $A$는 실고윳값을 갖지 않고, $A$의 특성다항식은 [[split-characteristic-polynomial|완전히 인수분해되지]] 않으며, $A = Q'M'Q'^{-1}$인 가역 실행렬 $Q'$과 실수의 조르당 행렬 $M'$은 없다.
2. (대각화 가능이 아닌 3 × 3 복소 행렬)
   $$
   B = \begin{pmatrix} 1 + i & -1 & 0 \\ 1 & -1 + i & 0 \\ 1 & -1 & i \end{pmatrix}
   $$
   과
   $$
   Q_2 = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 0 & 0 \\ 1 & 0 & 1 \end{pmatrix}
   $$
   에 대하여 다음이 성립한다.
   - (i) $Q_2$는 가역이고, $M_2$가 블록이 차례로 $J_2(i)$, $J_1(i)$인 조르당 행렬이면 $B = Q_2M_2Q_2^{-1}$이다.
   - (ii) $\det(B - XI_3) = (i - X)^3$이다. $B$의 고윳값은 $i$뿐이고, 그 대수적 중복도는 $3$, 고유공간의 차원은 $2$이다.
   - (iii) $B$는 대각화 가능이 아니다.
:::

:::english
Real numbers written in places for complex numbers are read by the convention of item (3) of the entry on the complex field. Matrices and $\iota(A)$ are those of the entry on matrices over a ring; characteristic polynomials and algebraic multiplicities those of the entry on the characteristic polynomial over a field; eigenvalues, eigenspaces and diagonalizability those of the entry on eigenvalues and diagonalization over a field; Jordan blocks and Jordan matrices those of the entry on Jordan blocks and Jordan matrices over a ring.

1. (A real matrix with no Jordan normal form over the reals) For the real matrix
   $$
   A = \begin{pmatrix} 0 & -1 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 0 & 0 & -1 \\ 0 & 0 & 1 & 0 \end{pmatrix}
   $$
   and
   $$
   Q = \begin{pmatrix} i & 0 & -i & 0 \\ 1 & 0 & 1 & 0 \\ 0 & i & 0 & -i \\ 0 & 1 & 0 & 1 \end{pmatrix}
   $$
   the following hold.
   - (i) $Q$ is invertible, and if $M$ is the Jordan matrix with blocks $J_2(i)$, $J_2(-i)$ in this order, then $\iota(A) = QMQ^{-1}$.
   - (ii) $\det(\iota(A) - XI_4) = (X^2 + 1)^2$ and $\det(A - XI_4) = (X^2 + 1)^2$.
   - (iii) The eigenvalues of $\iota(A)$ are $i$ and $-i$, each with algebraic multiplicity $2$ and eigenspace of dimension $1$.
   - (iv) $A$ has no real eigenvalue, the characteristic polynomial of $A$ does not split, and there are no invertible real matrix $Q'$ and real Jordan matrix $M'$ with $A = Q'M'Q'^{-1}$.
2. (A $3 \times 3$ complex matrix that is not diagonalizable) For
   $$
   B = \begin{pmatrix} 1 + i & -1 & 0 \\ 1 & -1 + i & 0 \\ 1 & -1 & i \end{pmatrix}
   $$
   and
   $$
   Q_2 = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 0 & 0 \\ 1 & 0 & 1 \end{pmatrix}
   $$
   the following hold.
   - (i) $Q_2$ is invertible, and if $M_2$ is the Jordan matrix with blocks $J_2(i)$, $J_1(i)$ in this order, then $B = Q_2M_2Q_2^{-1}$.
   - (ii) $\det(B - XI_3) = (i - X)^3$. The only eigenvalue of $B$ is $i$, with algebraic multiplicity $3$ and eigenspace of dimension $2$.
   - (iii) $B$ is not diagonalizable.
:::

## 직관

(1)의 $A$는 회전 행렬 $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$을 대각선에 두 번 놓고 오른쪽 위에 $I_2$를 놓은 행렬입니다. 실수 위에서는 고윳값이 없어 조르당 기저의 첫 벡터를 하나도 잡을 수 없지만, 복소수로 옮기면 $i$와 $-i$가 고윳값이 되고, 오른쪽 위의 $I_2$가 각 고윳값에 길이 $2$인 사슬을 만듭니다.

(2)의 $B$는 $iI_3$에 $N = B - iI_3$을 더한 것입니다. $N$의 모든 행은 $(1, -1, 0)$이어서 $N$의 상은 $(1, 1, 1)$ 하나로 생성되고, $N(1, 1, 1) = 0$이므로 $NN = O$입니다. 그래서 길이 $2$인 사슬 하나와 길이 $1$인 사슬 하나가 생깁니다.

## 증명

:::proof
행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의로 성분마다 계산한다. 아래 두 경우 모두 같은 방법을 쓴다. 열이 사슬을 이루는 것을 [[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 (1)의 (i)과 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)($T_C - \lambda i = T_{C - \lambda I}$)로 확인하고, 일차독립을 직접 보인 뒤 [[basis-extension-over-a-field|체 위의 기저로 늘리기]]의 (3)과 [[dimension-over-a-field|체 위의 차원]]의 (6)으로 기저를 얻는다. 그러면 사슬들의 모임은 조르당 기저이고, 그 이어 붙인 열 $c$를 열로 갖는 행렬 $Q$에 대하여 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (8)에 의해 $Q$는 가역이고 $[T_C]_c = Q^{-1}CQ$이며, 체 위의 조르당 사슬과 조르당 기저의 (5)의 (i)에 의해 $[T_C]_c$는 사슬의 길이로 정한 조르당 행렬 $M$이다. 환 위의 행렬의 곱과 전치의 (3), (4)와 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (1)에 의해 $C = (QQ^{-1})C(QQ^{-1}) = Q(Q^{-1}CQ)Q^{-1} = QMQ^{-1}$이다. 이것을 아래에서 (가)라 부른다.

**(1).** (i) $Q$의 열을 차례로 $b_1 = (i, 1, 0, 0)$, $b_2 = (0, 0, i, 1)$, $b_3 = (-i, 1, 0, 0)$, $b_4 = (0, 0, -i, 1)$이라 하자. 성분마다 계산하면
$$
\begin{aligned}
(\iota(A) - iI_4)b_1 &= 0, \\
(\iota(A) - iI_4)b_2 &= b_1, \\
(\iota(A) + iI_4)b_3 &= 0, \\
(\iota(A) + iI_4)b_4 &= b_3
\end{aligned}
$$
이다. 예컨대 $(\iota(A) - iI_4)b_2$의 값은 차례로 $i$, $1$, $-i \cdot i - 1 = 0$, $i - i = 0$이고, 나머지도 [[complex-field]]의 (5)의 $ii = -1$로 같게 계산한다. $b_1 \ne 0$, $b_3 \ne 0$이므로 $b_1, b_2$는 $i$에 속하는 $T_{\iota(A)}$의 사슬, $b_3, b_4$는 $-i$에 속하는 사슬이다. $\alpha_1 b_1 + \alpha_2 b_2 + \alpha_3 b_3 + \alpha_4 b_4 = (i\alpha_1 - i\alpha_3,\ \alpha_1 + \alpha_3,\ i\alpha_2 - i\alpha_4,\ \alpha_2 + \alpha_4) = 0$이면 첫째 값에서 $\alpha_1 = \alpha_3$(양변에 $-i$를 곱한다), 둘째 값에서 $2\alpha_1 = 0$이므로 $\alpha_1 = \alpha_3 = 0$이고, 같은 방법으로 $\alpha_2 = \alpha_4 = 0$이다. 따라서 $b_1, \dots, b_4$는 $\mathbb{C}^4$의 기저이고, 두 사슬의 모임은 $T_{\iota(A)}$의 조르당 기저이다. (가)를 $C = \iota(A)$에 쓰면 $Q$는 가역이고 $\iota(A) = QMQ^{-1}$이다.

(ii) [[complex-jordan-normal-form|복소 조르당 표준형]]의 (3)의 (i)과 (2)의 (i)에 의해
$$
\begin{aligned}
&\det(\iota(A) - XI_4) \\
&\quad = (i - X)^2(-i - X)^2
\end{aligned}
$$
이다. $(i - X)(-i - X) = X^2 + 1$이므로([[polynomial-ring|다항식환]]의 계산과 $ii = -1$) [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (6)의 (iv)에 의해 이것은 $(X^2 + 1)^2$이다. [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (1)에 의해 $(\det(A - XI_4))^{\iota} = (X^2 + 1)^2$이고, $(X^2 + 1)^2 \in \mathbb{R}[X]$를 $\iota$의 계수 사상으로 옮긴 것도 $(X^2 + 1)^2$이므로([[evaluation-homomorphism|대입 준동형]]의 (3)), 계수 사상이 단사라는 것(같은 항목의 (3)의 (ii))에 의해 $\det(A - XI_4) = (X^2 + 1)^2$이다.

(iii) 복소 조르당 표준형의 (3)의 (ii), (iii), (iv)를 (i)의 꼴에 쓰면 고윳값은 $i$, $-i$이고, 각각 블록의 크기의 합이 $2$, 블록의 개수가 $1$이다.

(iv) 실행렬을 옮긴 복소 행렬의 고윳값의 (3)에 의해 실수 $\lambda$가 $A$의 고윳값이면 $\iota(\lambda)$는 $\iota(A)$의 고윳값이므로 $i$나 $-i$인데, 둘 다 허수부가 $0$이 아니므로([[complex-field]]의 (2)의 (ii)) 그런 $\lambda$는 없다. $\iota(A)$의 고윳값 $i$의 허수부가 $1$이므로 복소 조르당 표준형의 (4)의 (iii)의 (다)가 거짓이고, 따라서 (가)와 (나)도 거짓이다.

**(2).** $N = B - iI_3$의 모든 행은 $(1, -1, 0)$이다. $Q_2$의 열을 $c_1 = (1, 1, 1)$, $c_2 = (1, 0, 0)$, $c_3 = (0, 0, 1)$이라 하면 $Nc_1 = (1 - 1, 1 - 1, 1 - 1) = 0$, $Nc_2 = (1, 1, 1) = c_1$, $Nc_3 = (0, 0, 0)$이다. 따라서 $c_1, c_2$는 $i$에 속하는 $T_B$의 사슬이고 $c_3$은 길이 $1$인 $i$에 속하는 사슬이다. $\alpha_1 c_1 + \alpha_2 c_2 + \alpha_3 c_3 = (\alpha_1 + \alpha_2,\ \alpha_1,\ \alpha_1 + \alpha_3) = 0$이면 $\alpha_1 = 0$, $\alpha_2 = 0$, $\alpha_3 = 0$이므로 $c_1, c_2, c_3$은 $\mathbb{C}^3$의 기저이다. (가)를 $C = B$에 쓰면 (i)이 나온다.

(ii) 복소 조르당 표준형의 (3)의 (i)과 (2)의 (i)에 의해 $\det(B - XI_3) = (i - X)^2 (i - X)^1$이고, 가환환의 유한 곱의 (6)의 (ii)에 의해 이것은 $(i - X)^3$이다. 같은 항목의 (3)의 (ii)–(iv)에 의해 고윳값은 $i$뿐이고, 대수적 중복도는 $2 + 1 = 3$, 고유공간의 차원은 블록의 개수 $2$이다.

(iii) $B$가 대각화 가능이면 체 위의 고윳값과 대각화의 (5)에 의해 $B$의 고유벡터로 된 $\mathbb{C}^3$의 기저가 있다. 그 항은 모두 $i$에 속하는 고유벡터이므로(고윳값이 $i$뿐이다) $2$차원인 고유공간 $\operatorname{Ker}(T_B - i\, i_{\mathbb{C}^3})$에 든다. 길이 $3$인 일차독립인 열이 $2$차원 공간에 들 수 없으므로([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (5)와 체 위의 차원의 (5)의 (i)) 어긋난다. $\blacksquare$
:::

## 예시와 반례

:::example[(1)의 A 의 오른쪽 위 블록을 영행렬로 바꾼 것]
(1)의 $A$에서 $(1, 3)$, $(2, 4)$ 성분을 $0$으로 바꾼 실행렬 $A_0$을 생각합니다. (1)의 $b_1, b_2, b_3, b_4$는 각각 $i$, $i$, $-i$, $-i$에 속하는 $\iota(A_0)$의 고유벡터입니다. 예컨대 $\iota(A_0)b_2 = (0, 0, -1, i) = i\,b_2$이고 $\iota(A_0)b_3 = (-1, -i, 0, 0) = -i\,b_3$입니다. 이 넷은 (1)의 증명에서 본 대로 $\mathbb{C}^4$의 기저이므로, 길이 $1$인 사슬 넷의 모임이 조르당 기저이고 $\iota(A_0)$의 조르당 표준형은 $\operatorname{diag}(i, i, -i, -i)$입니다. [[complex-jordan-normal-form|복소 조르당 표준형]]의 (3)의 (iv)에 의해 $i$의 고유공간의 차원은 $2$이고, 그 (3)의 (i)과 (2)의 (i)에 의해 특성다항식은 $(i - X)^2(-i - X)^2 = (X^2 + 1)^2$으로 $A$의 것과 같습니다. 오른쪽 위 블록이 바꾼 것은 고유공간의 차원, 곧 블록의 개수입니다.
:::

:::counterexample[대각성분은 같아도 블록이 다른 두 3 × 3 행렬]
(2)의 $B$와 $iI_3$은 특성다항식이 모두 $(i - X)^3$입니다. $iI_3$은 블록이 $J_1(i)$ 셋인 조르당 행렬이므로 그 고유공간의 차원은 $3$이고, $B$의 것은 $2$입니다. 그러므로 [[complex-jordan-normal-form|복소 조르당 표준형]]의 (3)의 (iv)에 의해 $B$는 $iI_3$과 닮지 않았습니다. 실제로 $iI_3$과 닮은 행렬은 $Q(iI_3)Q^{-1} = iI_3$뿐입니다.
:::

## 확인 질문

:::check[(2)의 B 에서 N = B − iI₃ 의 상은 무엇이고, 그것이 사슬에 대해 말해 주는 것은?]
$N$의 모든 행이 $(1, -1, 0)$이므로 $Nx = (x_1 - x_2)(1, 1, 1)$이고, 상은 $(1, 1, 1)$이 생성합니다. [[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 (2)의 (i)대로, 사슬의 끝 벡터가 이 상에 들면 원상을 덧붙여 사슬을 늘릴 수 있습니다. $c_1 = (1, 1, 1)$이 상에 들어서 $c_2$를 덧붙였고, $c_3$은 상에 들지 않아 길이 $1$로 남습니다.
:::

:::check[(1)의 ι(A) 에서 −i 에 속하는 사슬을 i 에 속하는 사슬의 켤레로 얻을 수 있는가?]
있습니다. $b_3 = \overline{b_1}$, $b_4 = \overline{b_2}$입니다. [[matrix-over-a-ring|환 위의 행렬]]의 (8)의 (iv)에 의해 $\overline{\iota(A)} = \iota(A)$이므로, $\iota(A)b_2 = b_1 + ib_2$의 양변의 켤레를 취하면 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (6)과 환 위의 행렬의 (8)의 (i)에 의해 $\iota(A)\overline{b_2} = \overline{b_1} + (-i)\overline{b_2}$입니다. $\iota(A)b_1 = ib_1$에서도 같은 방법으로 $\iota(A)\overline{b_1} = (-i)\overline{b_1}$이므로 $\overline{b_1}, \overline{b_2}$는 $-i$에 속하는 사슬입니다. [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (4)는 그 첫 벡터에 대한 같은 사실입니다.
:::
