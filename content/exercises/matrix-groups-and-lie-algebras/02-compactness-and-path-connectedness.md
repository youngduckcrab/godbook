---
written_by: Claude
status: reviewed
sources:
  - ref: hall-groups-and-representations
    loc: "2장 8절 Exercises, 연습문제 7 (p.24) — 문제 '세 군의 콤팩트성 판정'의 군 L 과 관련된 발상(출처는 O(1; 1) 의 원소를 cosh, sinh 로 나타내게 한다)"
added: 2026-12-22
---

:::exercise[세 군의 콤팩트성 판정]
다음 세 집합이 $GL_3(\mathbb{R})$, $GL_2(\mathbb{R})$, $GL_2(\mathbb{C})$의 부분군임을 보이고, 각각 콤팩트인지 판정하여라.

1. $K = \{A \in \operatorname{O}(3) : Ae_3 = e_3 \text{ 이거나 } Ae_3 = -e_3\}$
2. $a > 0$이고 $a^2 - b^2 = 1$인 실수 $a$, $b$에 대한 $\begin{pmatrix} a & b \\ b & a \end{pmatrix}$ 전체의 집합 $L$
3. $E = \{\operatorname{diag}(z, w) : z, w \in \mathbb{T},\ z^2 = w^3\}$
:::

:::solution
"콤팩트성의 ($n$)"은 [[compactness-of-matrix-groups|행렬군의 콤팩트성]]의 번호이고, "노름과 거리의 ($n$)"은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 번호이다.

**1.** *부분군.* $I_3 \in K$이다. $A, B \in K$이고 $Ae_3 = \alpha e_3$, $Be_3 = \beta e_3$ ($\alpha, \beta \in \{1, -1\}$)이면 $ABe_3 = \alpha\beta e_3$이고 $A^{-1}e_3 = \alpha e_3$이다. $\operatorname{O}(3)$이 군이므로 $AB, A^{-1} \in K$이다.

*콤팩트.* $A \in \operatorname{O}(3)$이면 $Ae_3$은 $A$의 셋째 열이고 단위벡터이다([[orthogonal-matrix|직교행렬]]의 (2)). 따라서 $A \in K$인 것은 정확히 $a_{1,3} = a_{2,3} = 0$일 때이다. $a_{1,3} = a_{2,3} = 0$인 $3 \times 3$ 실행렬 전체는 $\mathbb{R}$ 위의 부분공간이므로 노름과 거리의 (6)에 의해 닫힌집합이고, $\operatorname{O}(3)$은 [[rotation-group|직교군과 회전군]]의 (1)에 의해 $M_{3 \times 3}(\mathbb{R})$에서 닫힌집합이다. 두 닫힌집합의 교집합 $K$는 닫힌집합이므로 닫힌 행렬군이고, 콤팩트성의 (2)에 의해 콤팩트이다.

**2.** *부분군.* $L$의 원소의 행렬식은 $a^2 - b^2 = 1$이다. $I_2 \in L$이고, $a$, $b$로 정한 원소와 $a'$, $b'$으로 정한 원소의 곱은

$$
\begin{pmatrix} aa' + bb' & ab' + ba' \\ ab' + ba' & aa' + bb' \end{pmatrix}
$$

이다. 이 행렬의 행렬식은 $1$이다. $a > 0$이고 $a^2 = 1 + b^2 > b^2$이므로 $|b| < a$이고, 마찬가지로 $|b'| < a'$이다. 따라서 $|bb'| < aa'$이고 $aa' + bb' > 0$이다. 역행렬은 $\begin{pmatrix} a & -b \\ -b & a \end{pmatrix}$이고 $L$에 든다.

*콤팩트가 아니다.* 실수 $b$마다 $a = \sqrt{1 + b^2}$으로 두면 $\begin{pmatrix} a & b \\ b & a \end{pmatrix} \in L$이고, 노름과 거리의 (3)의 (i)에 의해 그 노름은 $|b|$ 이상이다. $b$는 아무 실수여도 되므로 $L$은 유계가 아니고, 콤팩트성의 (1)에 의해 콤팩트가 아니다.

**3.** *부분군.* $1^2 = 1^3$이므로 $I_2 \in E$이다. $z^2 = w^3$이고 $z'^2 = w'^3$이면 $(zz')^2 = (ww')^3$이고 $(z^{-1})^2 = (w^{-1})^3$이다. $\mathbb{T}$가 군이므로 $E$는 $GL_2(\mathbb{C})$의 부분군이다.

*콤팩트.* 대각행렬 $\operatorname{diag}(z, w)$가 유니터리인 것은 정확히 $\overline{z}z = \overline{w}w = 1$, 곧 $z, w \in \mathbb{T}$일 때이다. 따라서

$$
\begin{aligned}
E = \{A \in \operatorname{U}(2) :\ &a_{1,2} = a_{2,1} = 0, \\
&a_{1,1}^2 - a_{2,2}^3 = 0\}
\end{aligned}
$$

이다. $A$에서의 값이 $a_{1,2}$, $a_{2,1}$, $a_{1,1}^2 - a_{2,2}^3$인 세 함수 $M_{2 \times 2}(\mathbb{C}) \to \mathbb{C}$는 노름과 거리의 (3)의 (ii)와 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)에 의해 연속이고, $\{0\}$은 $\mathbb{C}$의 닫힌집합이다. [[continuity-criteria|연속의 판정]]의 (1)과 [[special-unitary-group|유니터리 군과 특수 유니터리 군]]의 (1)에 의해 $E$는 닫힌집합 넷의 교집합이므로 $M_{2 \times 2}(\mathbb{C})$에서 닫힌집합이다. 따라서 $E$는 $\operatorname{U}(2)$에 포함되는 닫힌 행렬군이고, 콤팩트성의 (2)에 의해 콤팩트이다.
:::

:::exercise[콤팩트인 행렬군의 원소의 실고윳값]
$n$이 자연수이고 $G$가 $GL_n(\mathbb{R})$의 콤팩트인 부분군이라 하자.

1. $A \in G$이고 실수 $\lambda$가 $A$의 고윳값이면 $\lambda = 1$이거나 $\lambda = -1$임을 보여라.
2. $\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$을 원소로 갖는 $GL_2(\mathbb{R})$의 콤팩트인 부분군은 없음을 보여라. 이 행렬의 행렬식은 $1$이다.
3. $GL_2(\mathbb{R})$의 부분군 가운데, 모든 원소의 실고윳값이 $1$뿐이지만 콤팩트가 아닌 것을 하나 찾아라.
:::

:::solution
**1.** [[compactness-of-matrix-groups|행렬군의 콤팩트성]]의 (1)에 의해 모든 $B \in G$에서 $\lVert B \rVert_F \le M$인 실수 $M$이 있다. $Ax = \lambda x$이고 $x \ne 0$인 $x \in \mathbb{R}^n$을 하나 잡는다. $k$가 자연수이면 $A^k \in G$이고 $A^k x = \lambda^k x$이므로, [[bound-for-matrix-times-vector|행렬과 벡터의 곱의 어림]]의 (2)에 의해

$$
\begin{aligned}
|\lambda|^k \lVert x \rVert &= \lVert A^k x \rVert \\
&\le \lVert A^k \rVert_F \lVert x \rVert \le M \lVert x \rVert
\end{aligned}
$$

이고 $|\lambda|^k \le M$이다. $|\lambda| > 1$이라면 $h = |\lambda| - 1 > 0$이고, [[bernoulli-inequality|베르누이 부등식]]에 의해 모든 자연수 $k$에서 $1 + kh \le |\lambda|^k \le M$이다. 이것은 $M < kh$인 자연수 $k$가 있다는 [[archimedean-property|아르키메데스 성질]]의 (2)에 어긋난다. 따라서 $|\lambda| \le 1$이다.

$A$는 가역이므로 $\lambda x = Ax \ne 0$이고 $\lambda \ne 0$이다. $A^{-1} \in G$이고 $A^{-1}x = \lambda^{-1}x$이므로, 방금 보인 것을 $A^{-1}$에 쓰면 $|\lambda|^{-1} \le 1$이다. 따라서 $|\lambda| = 1$이고 $\lambda \in \{1, -1\}$이다.

**2.** $c = \tfrac{1 + \sqrt{5}}{2}$로 두면 $c^2 = c + 1$이고 $c^3 = c^2 + c = 2c + 1$이다. 따라서 $x = (c, 1)$에 대하여

$$
\begin{aligned}
\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} x &= (2c + 1,\ c + 1) \\
&= (c^3, c^2) = c^2 x
\end{aligned}
$$

이다. $c > 1$이므로 $c^2 > 1$이 이 행렬의 고윳값이고, 1에 의해 이 행렬은 $GL_2(\mathbb{R})$의 어떤 콤팩트인 부분군에도 들지 않는다. 행렬식이 $1$이므로 행렬군의 콤팩트성의 (5)만으로는 이것을 알 수 없다.

**3.** $N = \left\{ \begin{pmatrix} 1 & b \\ 0 & 1 \end{pmatrix} : b \in \mathbb{R} \right\}$으로 둔다. $b$와 $b'$으로 정한 두 원소의 곱은 $b + b'$으로, 역행렬은 $-b$로 정한 원소이므로 $N$은 $GL_2(\mathbb{R})$의 부분군이다. 실수 $\lambda$와 영벡터가 아닌 $(x_1, x_2)$가 $(x_1 + bx_2, x_2) = \lambda(x_1, x_2)$를 만족한다고 하자. $x_2 \ne 0$이면 둘째 값에서 $\lambda = 1$이고, $x_2 = 0$이면 $x_1 \ne 0$이고 첫째 값에서 $\lambda = 1$이다. 그러나 $b$로 정한 원소의 노름은 $|b|$ 이상이므로 $N$은 유계가 아니고 콤팩트가 아니다.
:::

:::exercise[행렬식을 1로 둔 채 이어 가는 연속 경로]
$A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$이라 하자.

1. $t \in [0, 1]$에서의 값이 $P(t) = \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ t & 1 \end{pmatrix}$인 함수 $P$는 $I_2$에서 $A$로 가는 $SL_2(\mathbb{R})$의 연속 경로임을 보여라.
2. $t \in [0, 1]$에서의 값이 $(1 - t)I_2 + tA$인 연속 경로는 $SL_2(\mathbb{R})$의 연속 경로인가? $GL_2^+(\mathbb{R})$의 연속 경로인가?
3. $t \in [0, 1]$에서의 값이 $(1 - t)I_2 - tA$인 연속 경로는 $GL_2(\mathbb{R})$를 벗어남을 보여라.
4. $I_2$에서 $-A$로 가는 $SL_2(\mathbb{R})$의 연속 경로를 식으로 하나 적어라.
:::

:::solution
성분이 $t$의 다항함수나 $\cos$, $\sin$으로 된 행렬값 함수가 연속이라는 것은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii)로, 값마다 곱한 함수가 연속이라는 것은 그 항목의 (4)의 (i)로 안다. 값이 모두 부분집합 $S$에 드는 연속 경로는 $S$의 연속 경로이다([[continuous-path|연속 경로]]의 (5)).

**1.** 곱하면 $P(t) = \begin{pmatrix} 1 + t^2 & t \\ t & 1 \end{pmatrix}$이고, $\det P(t) = (1 + t^2) - t^2 = 1$이다. $P$는 연속이고 $P(0) = I_2$, $P(1) = A$이다.

**2.** 행렬식은

$$
\begin{aligned}
&\det \begin{pmatrix} 1 + t & t \\ t & 1 \end{pmatrix} \\
&\quad = 1 + t - t^2 = 1 + t(1 - t)
\end{aligned}
$$

이다. $0 < t < 1$이면 이 값은 $1$보다 크므로 $SL_2(\mathbb{R})$의 연속 경로가 아니다. 모든 $t \in [0, 1]$에서 값이 $1$ 이상이므로 $GL_2^+(\mathbb{R})$의 연속 경로이기는 하다.

**3.** 행렬식은

$$
\begin{aligned}
&\det \begin{pmatrix} 1 - 3t & -t \\ -t & 1 - 2t \end{pmatrix} \\
&\quad = (1 - 3t)(1 - 2t) - t^2 \\
&\quad = 5t^2 - 5t + 1
\end{aligned}
$$

이다. $t_1 = \tfrac{5 - \sqrt{5}}{10}$이면 $0 < t_1 < 1$이고 $t_1(1 - t_1) = \tfrac{(5 - \sqrt{5})(5 + \sqrt{5})}{100} = \tfrac{1}{5}$이므로, $t_1$에서의 행렬식은 $1 - 5 \cdot \tfrac{1}{5} = 0$이다. 따라서 $t_1$에서의 값은 가역행렬이 아니다.

**4.** $C(t) = \begin{pmatrix} \cos \pi t & -\sin \pi t \\ \sin \pi t & \cos \pi t \end{pmatrix}$로 두면 [[rotation-group|직교군과 회전군]]의 (4)의 (i)에 의해 $C(t) \in \operatorname{SO}(2) \subseteq SL_2(\mathbb{R})$이고, $C(0) = I_2$, $C(1) = -I_2$이다. $t$에서의 값이

$$
C(t)P(t)
$$

인 함수는 연속이고, $SL_2(\mathbb{R})$가 군이므로 값이 모두 $SL_2(\mathbb{R})$에 든다. $C(0)P(0) = I_2$이고 $C(1)P(1) = -A$이다. 이런 연속 경로가 있다는 것 자체는 [[components-of-real-general-linear-group|실일반선형군의 두 경로 성분]]의 (4)가 말해 준다.
:::

:::exercise[e₃ 방향의 직선을 제자리에 두는 회전의 군]
$K_0 = \{A \in \operatorname{SO}(3) : Ae_3 = e_3 \text{ 이거나 } Ae_3 = -e_3\}$이라 하자. $\operatorname{SO}(3)$의 부분군이다.

1. $B \in \operatorname{O}(2)$에서의 값이
   $$
   f(B) = \begin{pmatrix} B & 0 \\ 0 & \det B \end{pmatrix}
   $$
   인 함수 $f : \operatorname{O}(2) \to K_0$이 군의 동형사상이면서 위상동형사상임을 보여라.
2. $K_0$의 경로 성분은 몇 개인가? 각각을 $Ae_3$의 값으로 나타내어라.
3. $\operatorname{diag}(1, -1, -1)$은 $K_0$의 원소이다. $I_3$에서 이 행렬로 가는 $\operatorname{SO}(3)$의 연속 경로를 평면 회전으로 하나 적고, 그것이 $K_0$ 안에 있는 $t \in [0, 1]$을 모두 구하여라.
:::

:::solution
"회전군의 경로연결성의 ($n$)"은 [[rotation-group-is-path-connected|회전군의 경로연결성]]의 번호이고, "블록의 ($n$)"은 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 번호이다.

**1.** *값이 $K_0$에 든다.* $B \in \operatorname{O}(2)$이고 $\delta = \det B$이면 $\delta \in \{1, -1\}$이다. 블록의 (1)의 (iii)에 의해 $f(B)^T f(B)$는 블록이 $B^T B = I_2$와 $\delta^2 = 1$인 블록 대각행렬, 곧 $I_3$이고, 블록의 (4)에 의해 $\det f(B) = \delta \cdot \delta = 1$이다. $f(B)e_3 = \delta e_3$이므로 $f(B) \in K_0$이다.

*준동형이고 단사이다.* 블록의 (1)의 (iii)과 $\det(BB') = \det B \det B'$에 의해 $f(BB') = f(B)f(B')$이다. $B$는 $f(B)$의 왼쪽 위 블록이므로 $f$는 단사이다.

*전사이다.* $A \in K_0$이고 $Ae_3 = \delta e_3$ ($\delta \in \{1, -1\}$)이라 하자. $A^T e_3 = A^{-1}e_3 = \delta e_3$이므로, $A$의 셋째 열과 셋째 행은 모두 $(0, 0, \delta)$이다. 따라서 $2 \times 2$ 행렬 $B$가 있어 $A = \begin{pmatrix} B & 0 \\ 0 & \delta \end{pmatrix}$이다. $A^T A = I_3$의 왼쪽 위 블록에서 $B^T B = I_2$이고, $1 = \det A = \delta \det B$이므로 $\det B = \delta$이다. 곧 $A = f(B)$이다.

*위상동형사상이다.* $f(B)$의 성분은 $0$이거나 $B$의 성분이거나 $\det B$이고, $f(B)$에 $B$를 대응시키는 역함수의 성분은 $f(B)$의 성분이다. [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii)와 (4)의 (i)에 의해 두 함수는 모두 연속이다.

**2.** 회전군의 경로연결성의 (3)에 의해 $\operatorname{O}(2)$의 경로 성분은 $\operatorname{SO}(2)$와 $\operatorname{O}(2) - \operatorname{SO}(2)$의 둘이다. [[path-component|경로 성분]]의 (10)에 의해 위상동형사상은 경로 성분을 경로 성분으로 보내므로, $K_0$의 경로 성분은 정확히 둘이고 $f(B)e_3 = (\det B)e_3$이므로

$$
\begin{aligned}
&\{A \in K_0 : Ae_3 = e_3\}, \\
&\{A \in K_0 : Ae_3 = -e_3\}
\end{aligned}
$$

이다.

**3.** $\operatorname{diag}(1, -1, -1) = f(\operatorname{diag}(1, -1))$은 $K_0$의 둘째 경로 성분에 든다. 회전군의 경로연결성의 평면 회전으로 $\gamma(t) = R_{e_2, e_3}(\pi t)$를 둔다. 회전군의 경로연결성의 (1)의 (iii)에 의해 $\gamma$는 $\operatorname{SO}(3)$의 연속 경로이고, (1)의 (i)에 의해

$$
\begin{aligned}
\gamma(t)e_1 &= e_1, \\
\gamma(t)e_2 &= \cos \pi t\, e_2 + \sin \pi t\, e_3, \\
\gamma(t)e_3 &= -\sin \pi t\, e_2 + \cos \pi t\, e_3
\end{aligned}
$$

이다. 따라서 $\gamma(0) = I_3$이고 $\gamma(1) = \operatorname{diag}(1, -1, -1)$이다. $\gamma(t) \in K_0$이면 $\sin \pi t = 0$이어야 하고, $0 \le t \le 1$에서 이것은 $t = 0$이거나 $t = 1$일 때뿐이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)). 두 끝에서는 $\gamma(t) \in K_0$이므로 구하는 $t$는 $0$과 $1$이다.

2에 의해 $K_0$ 안에서만 움직여서는 이 두 행렬을 이을 수 없다. $\operatorname{SO}(3)$ 안에서는 두 행렬이 이어진다.
:::

:::exercise[O(n)에서 {1, −1}로 가는 연속 준동형]
$n$이 자연수이고, 곱셈군 $\{1, -1\}$에 이산위상을 준다고 하자.

1. $\det : \operatorname{O}(n) \to \{1, -1\}$은 연속인 군 준동형임을 보여라.
2. $f : \operatorname{O}(n) \to \{1, -1\}$이 연속인 군 준동형이면 모든 $Q \in \operatorname{SO}(n)$에서 $f(Q) = 1$임을 보여라.
3. $\operatorname{O}(n)$에서 $\{1, -1\}$로 가는 연속인 군 준동형은 상수함수 $1$과 $\det$ 둘뿐임을 보여라.
:::

:::solution
**1.** $Q \in \operatorname{O}(n)$이면 $\det Q$는 $1$이거나 $-1$이고([[orthogonal-matrix|직교행렬]]의 (5)), $\det(QQ') = \det Q \det Q'$이므로 $\det$는 준동형이다. $\det : M_{n \times n}(\mathbb{R}) \to \mathbb{R}$가 연속이므로([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)) $\operatorname{O}(n)$에서 $\det Q > 0$인 부분과 $\det Q < 0$인 부분은 모두 $\operatorname{O}(n)$에서 열린집합이다. 따라서 $\{1, -1\}$의 네 부분집합의 역상은 모두 열린집합이고 $\det$는 연속이다.

**2.** [[rotation-group-is-path-connected|회전군의 경로연결성]]의 (2)에 의해 $\operatorname{SO}(n)$은 연결이다. $f$를 $\operatorname{SO}(n)$으로 제한한 함수는 이산공간으로 가는 연속함수이므로 [[continuous-image-of-connected|연결공간의 연속 상]]의 (3)의 (i)에 의해 상수이다. $f(I_n) = 1$이므로 그 값은 $1$이다.

**3.** 상수함수 $1$은 연속인 준동형이고, $\det$도 1에 의해 그렇다. $D = \operatorname{diag}(-1, 1, \dots, 1)$에서 $\det D = -1$이므로 둘은 서로 다르다.

$f$가 연속인 군 준동형이라 하자. [[rotation-group|직교군과 회전군]]의 (2)에 의해 $\operatorname{O}(n) - \operatorname{SO}(n)$의 원소는 $Q \in \operatorname{SO}(n)$에 대한 $DQ$이고, 2에 의해

$$
f(DQ) = f(D)f(Q) = f(D)
$$

이다. $f(D) = 1$이면 $f$는 $\operatorname{O}(n)$ 전체에서 $1$이다. $f(D) = -1$이면 $f$는 $\operatorname{SO}(n)$에서 $1$, 그 밖에서 $-1$이므로 $f = \det$이다. $n = 1$이면 $\operatorname{O}(1) = \{(1), (-1)\}$이고 $D = (-1)$이어서 이 논법이 그대로 성립한다.
:::

:::exercise[GLₙ(ℝ)에서 단위행렬의 근방이 생성하는 부분군]
$n$이 자연수이고 $\varepsilon > 0$이 실수라 하자. $GL_n(\mathbb{R})$에서 $W_\varepsilon = \{A \in GL_n(\mathbb{R}) : \lVert A - I_n \rVert_F < \varepsilon\}$으로 쓴다.

1. $X \in M_{n \times n}(\mathbb{R})$이고 $\lVert X \rVert_F < 1$이면 $\det(I_n + X) > 0$임을 보여라.
2. $\varepsilon \le 1$이면 $\langle W_\varepsilon \rangle = GL_n^+(\mathbb{R})$임을 보여라.
3. $\varepsilon > 1$이면 $\langle W_\varepsilon \rangle = GL_n(\mathbb{R})$임을 보여라.
:::

:::solution
"생성의 ($n$)"은 [[neighborhood-generates-connected-matrix-group|연결 행렬군은 단위행렬의 근방으로 생성된다]]의 번호이고, "두 성분의 ($n$)"은 [[components-of-real-general-linear-group|실일반선형군의 두 경로 성분]]의 번호이다.

**1.** $t \in [0, 1]$이고 $(I_n + tX)x = 0$이라 하자. $x = -tXx$이므로 [[bound-for-matrix-times-vector|행렬과 벡터의 곱의 어림]]의 (2)에 의해

$$
\begin{aligned}
\lVert x \rVert &= t \lVert Xx \rVert \\
&\le \lVert X \rVert_F \lVert x \rVert
\end{aligned}
$$

이고, $\lVert X \rVert_F < 1$이므로 $\lVert x \rVert = 0$, 곧 $x = 0$이다. 따라서 $I_n + tX$는 가역이다([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)). $t$에서의 값이 $I_n + tX$인 함수는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)에 의해 연속이므로, $I_n$에서 $I_n + X$로 가는 $GL_n(\mathbb{R})$의 연속 경로이다. 두 성분의 (3)에 의해 $GL_n^+(\mathbb{R})$는 $GL_n(\mathbb{R})$의 경로 성분이고 $I_n$을 원소로 가지므로 $I_n + X \in GL_n^+(\mathbb{R})$이다.

**2.** $A \in W_\varepsilon$이면 $X = A - I_n$에 1을 써서 $A \in GL_n^+(\mathbb{R})$이다. 곧 $W_\varepsilon \subseteq GL_n^+(\mathbb{R})$이고, $W_\varepsilon$은 군 $GL_n^+(\mathbb{R})$에서 만든 같은 이름의 집합과 같다. $GL_n^+(\mathbb{R})$는 두 성분의 (2)에 의해 경로연결이고 따라서 연결이므로([[path-connected-space|경로연결 공간]]의 (3)), 생성의 (3)을 $G = GL_n^+(\mathbb{R})$와 $S = W_\varepsilon$에 쓰면 $\langle W_\varepsilon \rangle = GL_n^+(\mathbb{R})$이다. 어느 군에서 만들어도 $\langle W_\varepsilon \rangle$은 같은 집합이다([[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (5)).

**3.** $H = \langle W_\varepsilon \rangle$로 둔다. $W_1 \subseteq W_\varepsilon$이므로 2에 의해 $GL_n^+(\mathbb{R}) = \langle W_1 \rangle \subseteq H$이다(부분집합으로 생성한 부분군의 (4)). $r = \tfrac{1 + \varepsilon}{2}$로 두면 $1 < r < \varepsilon$이고, $C = \operatorname{diag}(1 - r, 1, \dots, 1)$은

$$
\begin{aligned}
\lVert C - I_n \rVert_F &= r < \varepsilon, \\
\det C &= 1 - r < 0
\end{aligned}
$$

이므로 $C \in W_\varepsilon \subseteq H$이다. $A \in GL_n(\mathbb{R})$이고 $\det A < 0$이면 $\det(AC^{-1}) > 0$이므로 $AC^{-1} \in GL_n^+(\mathbb{R}) \subseteq H$이고 $A = (AC^{-1})C \in H$이다. 따라서 $H = GL_n(\mathbb{R})$이다.

$GL_n(\mathbb{R})$는 연결이 아니어서 생성의 (3)을 바로 쓸 수 없다. 그래서 $\varepsilon$이 작으면 생성되는 부분군이 전체보다 작다.
:::
