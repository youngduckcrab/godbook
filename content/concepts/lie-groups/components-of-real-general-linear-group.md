---
title: 실일반선형군의 두 경로 성분
title_en: The Two Path Components of the Real General Linear Group
aliases: [행렬식이 양수인 행렬의 군, 양의 일반선형군, GL_n^+(R), path components of the real general linear group]
kind: theorem
field: lie-groups
msc: ["22E15", "15A23"]
level: undergrad
summary: 가역인 실행렬의 군은 행렬식이 양수인 것 전체와 음수인 것 전체의 두 경로 성분으로 나뉜다. 행렬식이 양수인 행렬은 극분해로 회전행렬과 양의 정부호 행렬의 곱이 되고, 양의 정부호 행렬은 선분을 따라 단위행렬까지 간다. 실특수선형군은 경로연결이다.
proof: full
requires: [invertible-matrix-over-a-domain, special-linear-group, closed-matrix-group, path-connected-space, path-component, connected-component, normal-subgroup, determinant-over-a-commutative-ring, matrix-space-metric, determinant-over-a-field, left-coset, lagrange-theorem, index-two-subgroup-is-normal, polar-decomposition, positive-definite-matrix, rotation-group, continuous-path, rotation-group-is-path-connected, continuous-image-of-path-connected, clopen-sets-and-components, real-power, determinant-function-over-a-commutative-ring]
sources:
  - ref: hall-groups-and-representations
    loc: "2장 4절 Connectedness, Proposition 2.10과 그 아래의 표, p.18; 2장 8절 연습문제 12–14, p.25"
    checked: original
    note: "출처는 GL(n; ℝ) 의 성분이 행렬식이 양수인 것 전체와 음수인 것 전체의 둘임을 진술하고, 행렬식이 음수인 쪽은 음수인 행렬 하나를 곱해 양수인 쪽으로 옮긴다. 양수인 쪽이 연결이라는 것은 연습문제 14 로 돌린다. 연습문제 12 는 SL(n; ℝ) 의 극분해를, 연습문제 13 은 그것과 SO(n) 의 연결을 써서 SL(n; ℝ) 이 연결임을 보이라고 하며, 대칭행렬을 대각화하는 힌트를 준다. 연습문제 12 의 Note 는 비슷한 논의로 GL(n; ℝ) 의 극분해도 얻는다고 적는다. 이 항목은 GL 쪽을 먼저 보이고 행렬식의 n제곱근으로 나누어 SL 로 옮긴다. 하이젠베르크 군이 연결이라는 것은 p.18 에 바로 알 수 있는 일로 적혀 있다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이다. $GL_n(\mathbb{R})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]], $SL_n(\mathbb{R})$는 [[special-linear-group|특수선형군]], 닫힌 행렬군은 [[closed-matrix-group|닫힌 행렬군]]의 것이고, 행렬의 군에는 $M_{n \times n}(\mathbb{R})$의 부분공간 위상을 준다. 경로연결은 [[path-connected-space|경로연결 공간]], 경로 성분은 [[path-component|경로 성분]], 연결 성분은 [[connected-component|연결 성분]]의 것이다.
$$
\begin{aligned}
GL_n^+(\mathbb{R}) &= \{A \in GL_n(\mathbb{R}) \\
&\qquad : \det A > 0\}, \\
GL_n^-(\mathbb{R}) &= \{A \in GL_n(\mathbb{R}) \\
&\qquad : \det A < 0\}
\end{aligned}
$$
으로 쓴다.

1. (지표 $2$) $GL_n^+(\mathbb{R})$는 닫힌 행렬군이고, $GL_n(\mathbb{R})$의 지표가 $2$인 [[normal-subgroup|정규부분군]]이며, $GL_n(\mathbb{R})$에서 열린집합이다. $D = \operatorname{diag}(-1, 1, \dots, 1)$이라 하면($n = 1$이면 $D = (-1)$) $GL_n^-(\mathbb{R}) = \{DA : A \in GL_n^+(\mathbb{R})\}$이다.
2. (경로연결) $GL_n^+(\mathbb{R})$는 경로연결이다.
3. (두 성분) $GL_n(\mathbb{R})$의 경로 성분은 정확히 $GL_n^+(\mathbb{R})$와 $GL_n^-(\mathbb{R})$의 둘이고, 연결 성분도 이 둘이다. 따라서 $GL_n(\mathbb{R})$는 연결이 아니다.
4. (특수선형군) $SL_n(\mathbb{R})$는 경로연결이고 따라서 연결이다.
:::

:::english
Let $n$ be a natural number. $GL_n(\mathbb{R})$, $SL_n(\mathbb{R})$, closed matrix groups, path-connectedness, path components and connected components are those of the corresponding entries, and groups of matrices carry the subspace topology of $M_{n \times n}(\mathbb{R})$. Write
$$
\begin{aligned}
GL_n^+(\mathbb{R}) &= \{A \in GL_n(\mathbb{R}) \\
&\qquad : \det A > 0\}, \\
GL_n^-(\mathbb{R}) &= \{A \in GL_n(\mathbb{R}) \\
&\qquad : \det A < 0\}.
\end{aligned}
$$

1. (Index $2$) $GL_n^+(\mathbb{R})$ is a closed matrix group, a normal subgroup of $GL_n(\mathbb{R})$ of index $2$, and open in $GL_n(\mathbb{R})$. With $D = \operatorname{diag}(-1, 1, \dots, 1)$ ($D = (-1)$ if $n = 1$), $GL_n^-(\mathbb{R}) = \{DA : A \in GL_n^+(\mathbb{R})\}$.
2. (Path-connectedness) $GL_n^+(\mathbb{R})$ is path-connected.
3. (Two components) The path components of $GL_n(\mathbb{R})$ are exactly $GL_n^+(\mathbb{R})$ and $GL_n^-(\mathbb{R})$, and these two are also its connected components. Hence $GL_n(\mathbb{R})$ is not connected.
4. (Special linear group) $SL_n(\mathbb{R})$ is path-connected, hence connected.
:::

## 직관

고무판에 그린 그림을 생각해 봅시다. 고무판을 돌리고 늘여 만든 그림은 거꾸로 천천히 줄이고 돌리면 처음 그림이 됩니다. 행렬식이 양수인 행렬이 이런 변형입니다. 뒤집어 붙인 그림은 다릅니다. 고무판을 들어 올리지 않고 처음으로 되돌리려면 한순간 판이 납작하게 눌려야 합니다. 행렬식이 $0$이 되는 순간이고, 그때의 행렬은 가역이 아닙니다.

(2)의 증명은 변형을 되돌리는 순서입니다. 극분해 $A = UR$은 먼저 $R$로 늘이고 다음에 $U$로 돌린다는 뜻입니다. 늘이는 정도는 선분 $(1 - t)R + tI_n$을 따라 없앨 수 있습니다. 양의 정부호 행렬 둘을 이은 선분은 모두 양의 정부호이므로 도중에 납작해지지 않습니다. 남은 회전은 회전군 안에서 $I_n$까지 데려갑니다. $\det A > 0$은 극분해의 $U$가 뒤집기가 아니라 회전이라는 것을 보장하는 데 쓰입니다.

(4)는 넓이나 부피의 배율로 나누는 일입니다. $GL_n^+(\mathbb{R})$의 연속 경로를 매 순간 $\det$의 $n$제곱근으로 나누면 배율이 늘 $1$인 연속 경로가 됩니다.

## 증명

:::idea
$\det A > 0$이면 극분해 $A = UR$에서 $U$는 회전행렬이다. $R$을 $I_n$까지 선분으로 줄이고 $U$를 회전군 안에서 $I_n$까지 데려가면 (2)이다. (3)은 두 열린 조각을 $D$로 맞바꾸어 얻는다. (4)는 $A$를 $(\det A)^{-1/n}A$로 보내는 연속함수가 $GL_n^+(\mathbb{R})$를 $SL_n(\mathbb{R})$ 위로 보내는 것에서 나온다.
:::

:::hint
양의 정부호 행렬 $R$과 $I_n$ 사이의 선분 위의 행렬이 양의 정부호임을 이차형식의 값으로 확인해 보자.
:::

:::hint
(4)에서 $\det(cA) = c^n \det A$이다. $c$를 얼마로 잡으면 행렬식이 $1$이 되는가?
:::

:::proof
실행렬에서 두 뜻의 행렬식은 같다([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (5)). $A$에서의 값이 $\det A$인 함수 $M_{n \times n}(\mathbb{R}) \to \mathbb{R}$는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)에 의해 연속이고, [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)에 의해 곱을 보존한다.

**(1)의 증명.** $\det(AB) = \det A \det B$, $\det(A^{-1}) = (\det A)^{-1}$, $\det I_n = 1$이므로 $GL_n^+(\mathbb{R})$는 부분군이다. $\det$의 연속에 의해 $GL_n^+(\mathbb{R})$와 $GL_n^-(\mathbb{R})$는 $GL_n(\mathbb{R})$의 열린집합이고, 둘은 서로의 여집합이므로 닫힌집합이기도 하다. 따라서 $GL_n^+(\mathbb{R})$는 닫힌 행렬군이다. $\det D = -1$이고 $D^2 = I_n$이므로, $\det A > 0$이면 $\det(DA) < 0$이고, $\det B < 0$이면 $B = D(DB)$이고 $\det(DB) > 0$이다. 이것이 마지막 등식이다. $B \in GL_n^-(\mathbb{R})$이면 $D^{-1}B = DB \in GL_n^+(\mathbb{R})$이므로 $B$의 왼쪽 [[left-coset|잉여류]]는 $D$의 왼쪽 잉여류 $GL_n^-(\mathbb{R})$이다. 따라서 왼쪽 잉여류는 $GL_n^+(\mathbb{R})$와 $GL_n^-(\mathbb{R})$의 둘이고 [[lagrange-theorem|지표]]는 $2$이다. [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 정규부분군이다.

**(2)의 증명.** $A \in GL_n^+(\mathbb{R})$라 하자. [[polar-decomposition|극분해]]의 (1)과 (3)에 의해 $A = UR$인 직교행렬 $U$와 양의 정부호 행렬 $R$이 있다. [[positive-definite-matrix|양의 정부호 행렬]]의 (6)의 (i)에 의해 $\det R > 0$이므로 $\det U = \det A\,(\det R)^{-1} > 0$이고, $\det U$는 $1$이거나 $-1$이므로 $\det U = 1$이다. 곧 $U \in \operatorname{SO}(n)$이다([[rotation-group|직교군과 회전군]]).

$t \in [0, 1]$에 대하여 $R_t = (1 - t)R + tI_n$으로 두자. $R_t$는 대칭행렬이고, $x \in \mathbb{R}^n$이 영벡터가 아니면
$$
\begin{aligned}
\langle R_t x, x \rangle &= (1 - t)\langle Rx, x \rangle \\
&\quad + t\langle x, x \rangle > 0
\end{aligned}
$$
이다. $\langle Rx, x \rangle$와 $\langle x, x \rangle$가 양수이고 $1 - t$와 $t$는 $0$ 이상이며 적어도 하나가 양수이기 때문이다. 따라서 $R_t$는 양의 정부호이고 $\det R_t > 0$이다. $t$에서의 값이 $UR_t$인 함수는 연속이고 $\det(UR_t) = \det R_t > 0$이므로 $A$에서 $U$로 가는 $GL_n^+(\mathbb{R})$의 [[continuous-path|연속 경로]]이다. [[rotation-group-is-path-connected|회전군의 경로연결성]]의 (2)에 의해 $U$에서 $I_n$으로 가는 $\operatorname{SO}(n)$의 연속 경로가 있고 $\operatorname{SO}(n) \subseteq GL_n^+(\mathbb{R})$이다. 두 연속 경로를 이은 것을 거꾸로 가면 $I_n$에서 $A$로 가는 연속 경로이다. [[path-connected-space|경로연결 공간]]의 (2)에 의해 $GL_n^+(\mathbb{R})$는 경로연결이다.

**(3)의 증명.** (1)에 의해 $GL_n^-(\mathbb{R})$는 $D$를 왼쪽에 곱하는 연속함수에 의한 $GL_n^+(\mathbb{R})$의 상이므로 [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (2)에 의해 경로연결이다. 두 집합은 $I_n$과 $D$를 각각 원소로 갖고 만나지 않으며 합집합이 $GL_n(\mathbb{R})$인 열린 연결 부분집합이다. 따라서 [[clopen-sets-and-components|열려 있고 닫혀 있는 집합과 연결 성분]]의 (3)에 의해 $GL_n(\mathbb{R})$의 연결 성분은 정확히 이 둘이다. $P$가 둘 가운데 하나이고 $x \in P$이면, $x$를 포함하는 경로 성분은 경로연결 부분집합 $P$를 포함하고([[path-component|경로 성분]]의 (5)) 연결 성분 $P$에 포함되므로(같은 항목의 (9)) $P$이다. 따라서 경로 성분도 정확히 이 둘이다. 연결 성분이 둘이므로 연결이 아니다([[connected-component|연결 성분]]의 (7)).

**(4)의 증명.** 양수 $r$의 $r^{-1/n}$은 [[real-power|양수의 실수 거듭제곱]]의 것이고, 같은 항목의 (4)와 (1)에 의해 $(r^{-1/n})^n = r^{-1}$이다. $A \in GL_n^+(\mathbb{R})$에 대하여 $\rho(A) = (\det A)^{-1/n}A$로 두면 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (iii)에 의해 $\det \rho(A) = (\det A)^{-1}\det A = 1$이다. $\det$가 연속이고 $r$에서의 값이 $r^{-1/n}$인 함수도 연속이므로(양수의 실수 거듭제곱의 (7)의 (ii)) $\rho : GL_n^+(\mathbb{R}) \to SL_n(\mathbb{R})$는 연속이다. $A \in SL_n(\mathbb{R})$이면 $\rho(A) = A$이므로 $\rho$는 전사이다. 따라서 (2)와 [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)에 의해 $SL_n(\mathbb{R})$는 경로연결이고, [[path-connected-space|경로연결 공간]]의 (3)에 의해 연결이다. $\blacksquare$
:::

## 예시와 반례

:::example[대각성분이 모두 음수인 2 × 2 행렬]
$A = \operatorname{diag}(-2, -3)$은 행렬식이 $6$이므로 $GL_2^+(\mathbb{R})$의 원소입니다. 극분해는 $U = -I_2$, $R = \operatorname{diag}(2, 3)$입니다. 먼저 $\operatorname{diag}(-2 + t, -3 + 2t)$를 따라 $-I_2$까지 가고, 다음에 $-I_2$를 각이 $\pi$인 회전으로 보아 각을 $0$까지 줄입니다. 대각행렬인 채로는 $I_2$까지 갈 수 없습니다. 첫째 대각성분이 $-2$에서 $1$로 가는 도중에 $0$이 되기 때문입니다.
:::

:::example[n = 1 인 경우]
$1 \times 1$ 행렬을 그 성분인 수로 보면 $GL_1^+(\mathbb{R})$는 양수 전체, $GL_1^-(\mathbb{R})$는 음수 전체입니다. (3)은 수직선에서 $0$을 빼면 두 조각이 된다는 말이고, (4)는 원소가 하나인 군 $\{(1)\}$이 경로연결이라는 말입니다.
:::

:::counterexample[행렬식이 양수인 두 행렬을 이은 선분이 가역행렬의 군을 벗어나는 예]
$I_2$와 $-I_2$는 행렬식이 모두 $1$이지만 두 행렬의 중점은 영행렬입니다. (2)의 증명에서 선분을 쓸 수 있는 것은 $R$과 $I_n$이 모두 양의 정부호이기 때문입니다.
:::

## 확인 질문

:::check[$n$이 짝수일 때 $A$와 $-A$는 $GL_n(\mathbb{R})$의 같은 경로 성분에 드는가?]
그렇습니다. $\det(-A) = (-1)^n \det A$이므로 $n$이 짝수이면 두 행렬식이 같고 (3)에 의해 같은 경로 성분에 듭니다. $n$이 홀수이면 행렬식의 부호가 달라 서로 다른 경로 성분에 듭니다.
:::

:::check[하이젠베르크 군은 경로연결인가?]
그렇습니다. 대각선 위쪽의 세 수 $a$, $b$, $c$에 $1 - t$를 곱하면 그 군을 벗어나지 않고 $I_3$에 닿습니다. 이 군은 콤팩트가 아니므로, 경로연결이라고 해서 콤팩트인 것은 아닙니다.
:::
