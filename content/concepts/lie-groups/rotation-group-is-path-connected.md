---
title: 회전군의 경로연결성
title_en: The Rotation Group Is Path-Connected
aliases: [SO(n)의 경로연결성, 직교군의 경로 성분, plane rotation, connectedness of SO(n)]
kind: theorem
field: lie-groups
msc: ["22E15", "15B10"]
level: undergrad
summary: 회전군 SO(n)은 경로연결이다. 한 평면 안에서만 도는 회전을 써서 첫째 열을 표준기저의 첫 벡터로 옮기고, 남은 크기가 하나 작은 회전에 귀납 가정을 쓴다. 직교군 O(n)의 경로 성분은 행렬식이 1 인 것 전체와 −1 인 것 전체의 둘이다.
proof: full
requires: [rotation-group, continuous-path, path-connected-space, path-component, connected-component, standard-inner-product, orthonormal-list, matrix-space-metric, trigonometric-addition-formulas, orthogonal-vectors, orthogonal-matrix, derivatives-of-cosine-and-sine, orthonormal-basis-exists, unit-circle-parametrization, cosine-and-sine, determinant-function-over-a-commutative-ring, continuous-image-of-path-connected, clopen-sets-and-components]
sources:
  - ref: hall-groups-and-representations
    loc: "2장 8절 연습문제 11, p.24–25; 2장 4절 Connectedness, Definition 2.5, p.16, 끝의 표, p.18; 7장 Cumulative exercises 3 d), p.119"
    checked: original
    note: "연습문제 11 은 SO(n) 이 연결임(출처의 뜻은 경로로 이을 수 있다는 것)을 보이라고 하며, 단위벡터를 SO(n) 안의 연속 경로로 e₁ 까지 돌리고 SO(n − 1) 의 원소로 옮겨 귀납하라는 줄거리를 준다. 이 항목의 (2)는 그 줄거리를 따르고 증명은 이 사이트가 썼다. p.18 의 표는 SO(n) 의 성분이 하나, O(n) 의 성분이 둘이라고 적는다. 7장의 문제 3 d)는 SO(n) 의 지수 사상이 전사임을 보이라고 하고 그것이 SO(n) 이 연결이라는 다른 증명이 된다고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이다. $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 [[rotation-group|직교군과 회전군]]의 것이고 $M_{n \times n}(\mathbb{R})$의 부분공간 위상을 준다. 연속 경로는 [[continuous-path|연속 경로]], 경로연결은 [[path-connected-space|경로연결 공간]], 경로 성분은 [[path-component|경로 성분]], 연결 성분은 [[connected-component|연결 성분]]의 것이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 준다.

**평면 회전.** $n \ge 2$이고 $u, v$가 $\mathbb{R}^n$의 [[orthonormal-list|정규직교 열]]이며 $\theta$가 실수라 하자. 모든 $x \in \mathbb{R}^n$에서
$$
\begin{aligned}
&R_{u,v}(\theta)\,x \\
&= x + (\cos \theta - 1)\bigl(\langle x, u \rangle u + \langle x, v \rangle v\bigr) \\
&\quad + \sin \theta \bigl(\langle x, u \rangle v - \langle x, v \rangle u\bigr)
\end{aligned}
$$
인 $n \times n$ 실행렬 $R_{u,v}(\theta)$를 $u$에서 $v$ 쪽으로 $\theta$만큼 도는 **평면 회전**(plane rotation)이라 한다. 오른쪽이 $x$에 대해 선형이므로 이런 행렬은 하나 있고 하나뿐이다.

1. (평면 회전의 성질) $n \ge 2$이고 $u, v$가 정규직교 열이라 하자.
   - (i) $R_{u,v}(\theta)u = \cos \theta\, u + \sin \theta\, v$이고 $R_{u,v}(\theta)v = -\sin \theta\, u + \cos \theta\, v$이다. $x$가 $u$, $v$와 직교하면 $R_{u,v}(\theta)x = x$이다.
   - (ii) $R_{u,v}(0) = I_n$이고 모든 실수 $\theta$, $\varphi$에서 $R_{u,v}(\theta + \varphi) = R_{u,v}(\theta) R_{u,v}(\varphi)$이다.
   - (iii) $R_{u,v}(\theta) \in \operatorname{SO}(n)$이고, $\theta$에서의 값이 $R_{u,v}(\theta)$인 함수 $\mathbb{R} \to \operatorname{SO}(n)$은 연속이다.
   - (iv) $x$, $y$가 $\mathbb{R}^n$의 단위벡터이면, $x, v$가 정규직교 열이고 $R_{x,v}(\theta)x = y$인 $v \in \mathbb{R}^n$와 실수 $\theta$가 있다.
2. (경로연결) $\operatorname{SO}(n)$은 경로연결이고 따라서 연결이다.
3. (직교군) $\operatorname{O}(n)$의 경로 성분은 정확히 $\operatorname{SO}(n)$과 $\operatorname{O}(n) - \operatorname{SO}(n)$의 둘이고, 연결 성분도 이 둘이다. 따라서 $\operatorname{O}(n)$은 연결이 아니다.
:::

:::english
Let $n$ be a natural number. The groups $\operatorname{O}(n)$ and $\operatorname{SO}(n)$ carry the subspace topology of $M_{n \times n}(\mathbb{R})$. Continuous paths, path-connectedness, path components and connected components are those of the corresponding entries. $\mathbb{R}^n$ carries the standard inner product.

**Plane rotations.** Let $n \ge 2$, let $u, v$ be an orthonormal list in $\mathbb{R}^n$ and let $\theta$ be a real number. The $n \times n$ real matrix $R_{u,v}(\theta)$ such that for all $x \in \mathbb{R}^n$
$$
\begin{aligned}
&R_{u,v}(\theta)\,x \\
&= x + (\cos \theta - 1)\bigl(\langle x, u \rangle u + \langle x, v \rangle v\bigr) \\
&\quad + \sin \theta \bigl(\langle x, u \rangle v - \langle x, v \rangle u\bigr)
\end{aligned}
$$
is called the **plane rotation** by $\theta$ from $u$ towards $v$. The right-hand side is linear in $x$, so there is exactly one such matrix.

1. (Properties of plane rotations) Let $n \ge 2$ and let $u, v$ be an orthonormal list.
   - (i) $R_{u,v}(\theta)u = \cos \theta\, u + \sin \theta\, v$ and $R_{u,v}(\theta)v = -\sin \theta\, u + \cos \theta\, v$. If $x$ is orthogonal to $u$ and $v$, then $R_{u,v}(\theta)x = x$.
   - (ii) $R_{u,v}(0) = I_n$, and $R_{u,v}(\theta + \varphi) = R_{u,v}(\theta) R_{u,v}(\varphi)$ for all real $\theta$, $\varphi$.
   - (iii) $R_{u,v}(\theta) \in \operatorname{SO}(n)$, and the function $\mathbb{R} \to \operatorname{SO}(n)$ whose value at $\theta$ is $R_{u,v}(\theta)$ is continuous.
   - (iv) If $x$, $y$ are unit vectors in $\mathbb{R}^n$, there are $v \in \mathbb{R}^n$ and a real number $\theta$ such that $x, v$ is an orthonormal list and $R_{x,v}(\theta)x = y$.
2. (Path-connectedness) $\operatorname{SO}(n)$ is path-connected, hence connected.
3. (The orthogonal group) The path components of $\operatorname{O}(n)$ are exactly the two sets $\operatorname{SO}(n)$ and $\operatorname{O}(n) - \operatorname{SO}(n)$, and these two are also its connected components. Hence $\operatorname{O}(n)$ is not connected.
:::

## 직관

지구본을 아무렇게나 돌려놓은 뒤 처음 자세로 되돌린다고 해 봅시다. 먼저 북극이 다시 위로 오도록 한 방향으로 기울입니다. 그러면 남은 일은 남북 축을 붙잡고 옆으로 돌리는 것뿐입니다. 두 번의 동작 모두 천천히 이어서 할 수 있으므로, 지구본은 끊김 없이 처음 자세로 돌아옵니다.

(2)의 증명이 이 순서입니다. $Q$의 첫째 열이 북극의 지금 자리입니다. (1)의 (iv)는 $e_1$을 그 자리로 보내는 평면 회전을 줍니다. 그것을 거꾸로 돌면 첫째 열이 $e_1$로 돌아옵니다. 각을 $0$에서부터 조금씩 늘리면 연속 경로가 됩니다. $e_1$이 제자리에 오면 나머지는 크기가 $n - 1$인 회전이고, 같은 일을 되풀이합니다.

되풀이할 수 없는 때가 있습니다. $e_1$로 데려가는 평면 회전에는 $e_1$과 직교하는 방향이 하나 필요하므로 $n \ge 2$여야 합니다. $n = 1$이면 돌릴 평면이 없습니다. 대신 $\operatorname{SO}(1)$에는 원소가 하나뿐이라 할 일도 없습니다. 행렬식이 $-1$인 직교행렬은 이렇게 해서 $I_n$까지 갈 수 없습니다. 연속으로 움직이는 동안 행렬식이 $-1$에서 $1$로 뛸 수 없기 때문입니다.

## 증명

:::idea
평면 회전은 벡터를 $u$, $v$ 방향과 나머지로 쪼개면 앞의 두 계수만 돌린다. 이것으로 (1)을 계산한다. (2)는 $n$에 대한 귀납이다. 평면 회전의 연속 경로로 첫째 열을 $e_1$로 만들면 첫째 행도 $e_1$이 되어 크기가 하나 작은 회전행렬이 남는다. (3)은 $\det$의 부호로 두 조각이 모두 열린집합임을 보고, 둘째 조각은 $\operatorname{SO}(n)$에 정해진 행렬을 곱해 얻는다.
:::

:::hint
$R_{u,v}(\theta)$의 행렬식이 $1$이라는 것은 성분을 쓰지 않고도 보일 수 있다. $\theta$를 반으로 나누어 보자.
:::

:::hint
직교행렬의 첫째 열이 $e_1$이면 첫째 행은 무엇인가? $Q^T = Q^{-1}$이다.
:::

:::proof
행렬 공간의 연속은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii)와 (4)의 (i)로 판단한다.

**(1)의 증명.** (i) 정의에 $x = u$, $x = v$를 넣고 $\langle u, u \rangle = \langle v, v \rangle = 1$, $\langle u, v \rangle = 0$을 쓴다. $x$가 $u$, $v$와 직교하면 더하는 두 항이 모두 $0$이다.

(ii) $\sin 0 = 0$, $\cos 0 = 1$이므로 $R_{u,v}(0)x = x$이다. $x \in \mathbb{R}^n$에 대하여 $p = \langle x, u \rangle$, $q = \langle x, v \rangle$, $x' = x - pu - qv$로 두면 $x'$은 $u$, $v$와 직교하고 $x = pu + qv + x'$이다. (i)에 의해
$$
\begin{aligned}
R_{u,v}(\varphi)x &= p_1 u + q_1 v + x', \\
p_1 &= p\cos \varphi - q \sin \varphi, \\
q_1 &= p \sin \varphi + q\cos \varphi
\end{aligned}
$$
이다. 여기에 $R_{u,v}(\theta)$를 곱하면 다시 (i)에 의해 $u$의 계수는
$$
\begin{aligned}
&p_1 \cos \theta - q_1 \sin \theta \\
&= p(\cos \theta \cos \varphi - \sin \theta \sin \varphi) \\
&\quad - q(\cos \theta \sin \varphi + \sin \theta \cos \varphi)
\end{aligned}
$$
이고 $v$의 계수는
$$
\begin{aligned}
&p_1 \sin \theta + q_1 \cos \theta \\
&= p(\sin \theta \cos \varphi + \cos \theta \sin \varphi) \\
&\quad + q(\cos \theta \cos \varphi - \sin \theta \sin \varphi)
\end{aligned}
$$
이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에 의해 이것은 $R_{u,v}(\theta + \varphi)x$의 두 계수이다. $x$가 임의이므로 두 행렬은 같다.

(iii) (ii)의 표기에서 [[orthogonal-vectors|직교]]의 (5)에 의해
$$
\begin{aligned}
&\lVert R_{u,v}(\varphi)x \rVert^2 \\
&= p_1^2 + q_1^2 + \lVert x' \rVert^2 \\
&= p^2 + q^2 + \lVert x' \rVert^2 \\
&= \lVert x \rVert^2
\end{aligned}
$$
이다. 둘째 등호는 $(\cos \varphi)^2 + (\sin \varphi)^2 = 1$에서 나온다. 따라서 [[orthogonal-matrix|직교행렬]]의 (2)에 의해 $R_{u,v}(\varphi)$는 직교행렬이다. $B = R_{u,v}(\theta / 2)$로 두면 $B$는 직교행렬이고 (ii)에 의해 $R_{u,v}(\theta) = BB$이다. 같은 항목의 (5)에 의해 $\det B$는 $1$이거나 $-1$이므로 $\det R_{u,v}(\theta) = (\det B)^2 = 1$이다. $R_{u,v}(\theta)$의 $(j, k)$ 성분은 정의의 식에 $x = e_k$를 넣은 벡터의 $j$번째 값이므로 $\cos \theta$와 $\sin \theta$에 정해진 실수를 곱해 더한 것이다. $\cos$와 $\sin$이 연속이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)) 성분이 모두 연속이다.

(iv) $c = \langle x, y \rangle$, $z = y - cx$로 두면 $\langle z, x \rangle = c - c = 0$이다. $z \ne 0$이면 $s = \lVert z \rVert$, $v = s^{-1} z$로 두고, $z = 0$이면 $s = 0$으로 두고 $v$를 $x, v$가 정규직교 열인 벡터로 잡는다. $n \ge 2$이므로 [[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (2)에 의해 그런 벡터가 있다. 두 경우 모두 $x, v$는 정규직교 열이고 $y = cx + sv$이며 $c^2 + s^2 = \lVert y \rVert^2 = 1$이다. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)과 (4)에 의해 $\exp(i\theta) = c + si$인 실수 $\theta$가 있고, [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $\cos \theta = c$, $\sin \theta = s$이다. (i)에 의해 $R_{x,v}(\theta)x = cx + sv = y$이다.

**(2)의 증명.** "모든 $Q \in \operatorname{SO}(n)$에 대하여 $Q$에서 $I_n$으로 가는 $\operatorname{SO}(n)$의 연속 경로가 있다"를 $n$에 대한 귀납으로 보인다. 그러면 [[continuous-path|연속 경로]]의 (2)와 [[path-connected-space|경로연결 공간]]의 (2), (3)에 의해 (2)가 따른다. $n = 1$이면 $\operatorname{SO}(1) = \{(1)\}$이므로([[rotation-group|직교군과 회전군]]의 (3)) 상수 연속 경로이면 된다.

$n \ge 2$이고 $n - 1$에서 성립한다고 하자. $Q \in \operatorname{SO}(n)$이면 $Qe_1$은 단위벡터이므로 (1)의 (iv)에 의해 $e_1, v$가 정규직교 열이고 $R_{e_1,v}(\theta)e_1 = Qe_1$인 $v$와 $\theta$가 있다. $t \in [0, 1]$에서의 값이 $R_{e_1,v}(-t\theta)Q$인 함수는 (1)의 (ii), (iii)에 의해 $Q$에서 $Q_1 = R_{e_1,v}(-\theta)Q$로 가는 $\operatorname{SO}(n)$의 연속 경로이고
$$
\begin{aligned}
Q_1 e_1 &= R_{e_1,v}(-\theta)R_{e_1,v}(\theta)e_1 \\
&= e_1
\end{aligned}
$$
이다. 곧 $Q_1$의 첫째 열은 $e_1$이다. $Q_1^T e_1 = Q_1^{-1} e_1 = e_1$이므로 $Q_1$의 첫째 행도 $e_1$이다.

$B \in M_{(n-1) \times (n-1)}(\mathbb{R})$에 대하여 첫째 행과 첫째 열이 $e_1$이고 $(j + 1, k + 1)$ 성분이 $b_{j,k}$인 $n \times n$ 행렬을 $\widehat{B}$로 쓰자. 곱의 정의에 의해 $\widehat{B}\widehat{C}$는 $BC$로 만든 것과 같고, $\widehat{B}^T$는 $B^T$로 만든 것과 같으며, [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (i)에 의해 $\det \widehat{B} = \det B$이다. $Q_1 = \widehat{Q'}$인 $Q'$이 있고, $Q_1^T Q_1 = I_n$이고 $\det Q_1 = 1$이므로 $Q'^T Q' = I_{n-1}$이고 $\det Q' = 1$이다. 귀납 가정에 의해 $Q'$에서 $I_{n-1}$로 가는 $\operatorname{SO}(n - 1)$의 연속 경로 $\beta$가 있다. $t$에서의 값이 $\widehat{\beta(t)}$인 함수는 성분마다 연속이고 값이 $\operatorname{SO}(n)$에 들며, $Q_1$에서 $I_n$으로 가는 연속 경로이다. 두 연속 경로를 이으면 된다([[continuous-path|연속 경로]]의 (3)).

**(3)의 증명.** $\operatorname{O}(n)$에서 $\det$는 연속이고 값이 $1$이거나 $-1$이므로, 두 집합 $\operatorname{SO}(n) = \{\det Q > 0\}$과 $\operatorname{O}(n) - \operatorname{SO}(n) = \{\det Q < 0\}$은 $\operatorname{O}(n)$의 열린집합이다. $D = \operatorname{diag}(-1, 1, \dots, 1)$이면 [[rotation-group|직교군과 회전군]]의 (2)에 의해 둘째 집합은 $D$를 왼쪽에 곱하는 연속함수에 의한 $\operatorname{SO}(n)$의 상이다. 따라서 [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (2)에 의해 둘째 집합도 경로연결이다. 두 집합은 공집합이 아니고 만나지 않으며 합집합이 $\operatorname{O}(n)$인 열린 연결 부분집합이므로, [[clopen-sets-and-components|열려 있고 닫혀 있는 집합과 연결 성분]]의 (3)에 의해 $\operatorname{O}(n)$의 연결 성분은 정확히 이 둘이다. $P$가 둘 가운데 하나이고 $x \in P$이면, $x$를 포함하는 경로 성분은 경로연결 부분집합 $P$를 포함하고([[path-component|경로 성분]]의 (5)) 연결 성분 $P$에 포함되므로(같은 항목의 (9)) $P$와 같다. 따라서 경로 성분도 정확히 이 둘이다. 연결 성분이 둘이므로 $\operatorname{O}(n)$은 연결이 아니다([[connected-component|연결 성분]]의 (7)). $\blacksquare$
:::

## 예시와 반례

:::example[축을 차례로 돌리는 회전행렬을 단위행렬까지 데려가기]
$P$를 $Pe_1 = e_2$, $Pe_2 = e_3$, $Pe_3 = e_1$인 $3 \times 3$ 회전행렬이라 합시다. $Pe_1 = e_2 = R_{e_1,e_2}(\pi / 2)e_1$이므로 증명의 $v$는 $e_2$, $\theta$는 $\pi / 2$입니다. $R_{e_1,e_2}(-\pi / 2)$는 $e_1$을 $-e_2$로, $e_2$를 $e_1$로 보내고 $e_3$을 그대로 두므로
$$
\begin{aligned}
Q_1 &= R_{e_1,e_2}(-\tfrac{\pi}{2})P \\
&= \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{pmatrix}
\end{aligned}
$$
입니다. 첫째 행과 첫째 열이 $e_1$이고, 남은 $2 \times 2$ 행렬은 $90°$ 회전입니다. $Q_1 = R_{e_2,e_3}(\pi / 2)$이므로 각을 $0$까지 줄이면 $I_3$에 닿습니다.
:::

:::example[두 좌표의 부호를 함께 바꾸는 행렬]
$\operatorname{diag}(-1, -1, 1) = R_{e_1,e_2}(\pi)$입니다. $t$에서의 값이 $R_{e_1,e_2}((1 - t)\pi)$인 연속 경로가 이것을 $I_3$과 잇습니다. 부호를 하나만 바꾼 $\operatorname{diag}(-1, 1, 1)$은 행렬식이 $-1$이므로 $\operatorname{O}(3)$ 안에서 $I_3$과 이을 수 없습니다.
:::

:::counterexample[직교행렬 사이의 선분이 직교군을 벗어나는 예]
$I_2$와 $-I_2$는 모두 $\operatorname{SO}(2)$의 원소이지만, 둘을 잇는 선분 위의 $(1 - 2t)I_2$는 $0 < t < 1$에서 직교행렬이 아닙니다. $t = 1/2$이면 영행렬입니다. 경로연결이라는 것은 이을 수 있다는 말이지 곧은 선분으로 이을 수 있다는 말이 아닙니다.
:::

## 확인 질문

:::check[$u$와 $v$의 순서를 바꾸면 평면 회전은 어떻게 되는가?]
$R_{v,u}(\theta) = R_{u,v}(-\theta)$입니다. 정의의 식에서 $\cos \theta - 1$이 붙은 항은 $u$, $v$를 바꾸어도 같고 $\sin \theta$가 붙은 항은 부호가 바뀝니다. 도는 방향이 거꾸로가 되는 것입니다.
:::

:::check[$-I_3$과 $\operatorname{diag}(-1, 1, 1)$은 $\operatorname{O}(3)$의 같은 경로 성분에 드는가?]
그렇습니다. 두 행렬 모두 행렬식이 $-1$이므로 (3)에 의해 같은 경로 성분에 듭니다. 실제로 $\operatorname{diag}(-1, 1, 1)R_{e_2,e_3}(t\pi)$가 $t = 0$에서 $\operatorname{diag}(-1, 1, 1)$이고 $t = 1$에서 $-I_3$입니다.
:::
