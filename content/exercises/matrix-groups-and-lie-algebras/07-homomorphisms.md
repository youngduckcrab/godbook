---
written_by: Claude
status: reviewed
sources:
  - ref: hall-groups-and-representations
    loc: "3장 10절 Exercises, 연습문제 13 (p.51) — 문제 '제곱이 영행렬인 행렬의 지수로 켤레하기'와 관련된 발상(출처는 exp(ad X)(Y) = exp(X) Y exp(−X) 를 일반적으로 보이게 한다)"
  - ref: hall-groups-and-representations
    loc: "4장 5절 Exercises, 연습문제 1 (p.65) — 문제 '하이젠베르크 군의 딸림 표현과 중심'의 3과 관련된 계산(출처는 하이젠베르크 군의 리 대수의 중심을 구하게 한다)"
  - ref: hall-groups-and-representations
    loc: "2장 8절 Exercises, 연습문제 10 (p.24) — 문제 '하이젠베르크 군의 딸림 표현과 중심'의 2와 답이 같다(출처는 하이젠베르크 군의 중심을 구하게 하고, 이 문제는 딸림 표현의 핵으로 구한다)"
  - ref: hall-groups-and-representations
    loc: "3장 10절 Exercises, 연습문제 10 (p.51) — 문제 '𝔰𝔬(3)에서 𝔰𝔲(2)로 가는 동형사상과 군 준동형'과 같은 사실을 쓴다(출처는 두 리 대수가 동형임을 보이게 하고 두 군이 동형이 아님을 덧붙인다)"
added: 2026-12-22
---

:::exercise[두 대각성분의 비를 주는 준동형]
$B = \left\{ \begin{pmatrix} a & b \\ 0 & d \end{pmatrix} : a, b, d \in \mathbb{R},\ ad \ne 0 \right\}$은 닫힌 행렬군이고, $\operatorname{Lie}(B)$는 $2 \times 2$ 위삼각 실행렬 전체이다. $\begin{pmatrix} a & b \\ 0 & d \end{pmatrix}$에서의 값이 $1 \times 1$ 행렬 $(ad^{-1})$인 함수를 $\varphi : B \to GL_1(\mathbb{R})$라 하자.

1. $\varphi$가 연속 준동형임을 보이고 $\operatorname{Lie}(\varphi)$를 구하여라.
2. $\operatorname{Lie}(\operatorname{Ker} \varphi)$를 두 가지 방법으로 구하고, 차원의 식을 확인하여라.
3. $B$에서 $I_2$를 포함하는 경로 성분을 $B_0$이라 하자. $\varphi$를 $B_0$으로 제한한 연속 준동형 $B_0 \to GL_1(\mathbb{R})$의 $\operatorname{Lie}$는 전사이지만, 이 준동형은 전사가 아님을 보여라. [[kernel-and-uniqueness-of-homomorphisms|준동형의 핵, 유일성, 전사]]의 (4)와 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
"핵의 ($n$)"은 [[kernel-and-uniqueness-of-homomorphisms|준동형의 핵, 유일성, 전사]]의 번호이다.

**1.** 위삼각행렬의 곱의 대각성분은 대각성분끼리의 곱이므로

$$
\begin{aligned}
&\varphi\left( \begin{pmatrix} a & b \\ 0 & d \end{pmatrix} \begin{pmatrix} a' & b' \\ 0 & d' \end{pmatrix} \right) \\
&\quad = (aa'(dd')^{-1}) \\
&\quad = (ad^{-1})(a'd'^{-1})
\end{aligned}
$$

이고, 값의 성분이 $a$, $d$의 연속함수이므로 $\varphi$는 연속 준동형이다. $X = \begin{pmatrix} x & y \\ 0 & w \end{pmatrix}$이면 $X^m$은 대각성분이 $x^m$, $w^m$인 위삼각행렬이므로, $\exp(tX)$는 대각성분이 $\exp(tx)$, $\exp(tw)$인 위삼각행렬이다. 따라서

$$
\begin{aligned}
\varphi(\exp(tX)) &= (\exp(tx)\exp(-tw)) \\
&= \exp(t(x - w))
\end{aligned}
$$

이다. 마지막의 $(x - w)$는 $1 \times 1$ 행렬이다. [[derivative-of-a-continuous-homomorphism|연속 준동형이 주는 리 대수 준동형]]의 (1)에 의해 $\operatorname{Lie}(\varphi)X = (x - w)$이다.

**2.** 첫째 방법: 핵의 (1)에 의해 $\operatorname{Lie}(\operatorname{Ker} \varphi) = \operatorname{Ker} \operatorname{Lie}(\varphi)$이고, 이것은 $x = w$인 위삼각행렬 전체이다.

둘째 방법: $\operatorname{Ker} \varphi$는 $a = d$인 $B$의 원소 전체이다. $X \in \operatorname{Lie}(\operatorname{Ker} \varphi)$이면 $X \in \operatorname{Lie}(B)$이고 $\exp(tX)$의 두 대각성분 $\exp(tx)$, $\exp(tw)$가 모든 $t$에서 같으므로 $x = w$이다. 거꾸로 $x = w$이면 두 대각성분이 늘 같으므로 $X \in \operatorname{Lie}(\operatorname{Ker} \varphi)$이다.

$\operatorname{Lie}(\varphi)$는 전사이므로 차원의 식은 $\dim B = 3 = 2 + 1$이다.

**3.** [[identity-component-and-exponentials|단위행렬의 경로 성분과 지수의 곱]]의 (1)에 의해 $B_0$의 원소는 $\operatorname{Lie}(B)$의 원소의 지수 유한 개의 곱이고, 1에서 본 대로 그 대각성분은 양수들의 곱이므로 양수이다. 따라서 $A \in B_0$이면 $\varphi(A)$의 성분은 양수이고 $(-1)$은 값이 아니다. 한편 그 항목의 (4)에 의해 $\operatorname{Lie}(B_0) = \operatorname{Lie}(B)$이므로 제한한 준동형의 $\operatorname{Lie}$는 1의 $\operatorname{Lie}(\varphi)$와 같고(연속 준동형이 주는 리 대수 준동형의 (5)의 (ii)) 전사이다. 핵의 (4)는 도착하는 군이 연결이라고 가정한다. $GL_1(\mathbb{R})$는 [[components-of-real-general-linear-group|실일반선형군의 두 경로 성분]]의 (3)에 의해 연결이 아니다.
:::

:::exercise[제곱이 영행렬인 행렬의 지수로 켤레하기]
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이다.

1. $X, Y \in M_{n \times n}(F)$이고 $X^2 = O$라 하자. $\operatorname{ad}(X)^2Y = -2XYX$이고 $\operatorname{ad}(X)^3Y = O$임을 보이고, [[adjoint-representation-of-lie-algebra|딸림 표현의 미분과 가환성]]의 (2)로 $\exp(X)Y\exp(-X)$를 구하여라. 직접 곱한 것과 견주어라.
2. $\mathfrak{sl}_2(\mathbb{R})$의 기저
   $$
   \begin{gathered}
   E = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \\
   H = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \\
   F_0 = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}
   \end{gathered}
   $$
   을 차례로 놓은 것을 $\mathcal{B}$라 하자. $[\operatorname{ad}(E)]_{\mathcal{B}}$를 구하고, $G = SL_2(\mathbb{R})$일 때 모든 실수 $t$에서 $\operatorname{Ad}_{\mathcal{B}}(\exp(tE))$를 구하여라.
3. $\exp(tE)F_0\exp(-tE)$가 대각행렬이 되는 실수 $t$가 있는가?
:::

:::solution
**1.** $\operatorname{ad}(X)Y = XY - YX$이고 $X^2 = O$이므로

$$
\begin{aligned}
\operatorname{ad}(X)^2Y &= X(XY - YX) \\
&\quad - (XY - YX)X \\
&= -2XYX, \\
\operatorname{ad}(X)^3Y &= -2(X^2YX - XYX^2) \\
&= O
\end{aligned}
$$

이다. $k \ge 3$이면 $\operatorname{ad}(X)^kY = O$이므로, $G = GL_n(F)$에 리 대수의 딸림 표현의 (2)를 쓰면

$$
\begin{aligned}
&\exp(X)Y\exp(-X) \\
&\quad = Y + (XY - YX) \\
&\qquad + \tfrac{1}{2}(-2XYX) \\
&\quad = Y + XY - YX - XYX
\end{aligned}
$$

이다. [[matrix-exponential|행렬 지수]]의 (8)에 의해 $\exp(X) = I_n + X$, $\exp(-X) = I_n - X$이고, $(I_n + X)Y(I_n - X)$를 풀면 같은 식이다.

**2.** 곱을 계산하면 $[E, E] = O$, $[E, H] = -2E$, $[E, F_0] = H$이다. 좌표를 열로 놓으면

$$
[\operatorname{ad}(E)]_{\mathcal{B}} = \begin{pmatrix} 0 & -2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}
$$

이다. 이 행렬을 $N$이라 하면 $N^2$은 $(1, 3)$ 성분만 $-2$이고 나머지가 $0$이며 $N^3 = O$이다. 리 대수의 딸림 표현의 (2)에 의해

$$
\begin{aligned}
&\operatorname{Ad}_{\mathcal{B}}(\exp(tE)) = \exp(tN) \\
&\quad = I_3 + tN + \tfrac{t^2}{2}N^2 \\
&\quad = \begin{pmatrix} 1 & -2t & -t^2 \\ 0 & 1 & t \\ 0 & 0 & 1 \end{pmatrix}
\end{aligned}
$$

이다.

**3.** 없다. 2의 셋째 열에 의해 $\exp(tE)F_0\exp(-tE) = -t^2E + tH + F_0$이고, 이 행렬의 $(2, 1)$ 성분은 $t$에 상관없이 $1$이다.
:::

:::exercise[하이젠베르크 군의 딸림 표현과 중심]
$G = \operatorname{Heis}$이고, 실수 $a$, $b$, $c$에 대하여
$$
\begin{gathered}
A = \begin{pmatrix} 1 & a & b \\ 0 & 1 & c \\ 0 & 0 & 1 \end{pmatrix} \in G, \\
N(a, b, c) = \begin{pmatrix} 0 & a & b \\ 0 & 0 & c \\ 0 & 0 & 0 \end{pmatrix}
\end{gathered}
$$
이라 하자. $\mathcal{B}$는 $\operatorname{Lie}(G)$의 기저 $N(1, 0, 0)$, $N(0, 0, 1)$, $N(0, 1, 0)$이다.

1. $\operatorname{Ad}(A)N(x, z, y)$를 구하고, 행렬 $\operatorname{Ad}_{\mathcal{B}}(A)$를 구하여라.
2. $\operatorname{Ad}_{\mathcal{B}}$의 핵을 구하여라. 이것이 $G$의 중심 $Z(G)$인 까닭은 무엇인가?
3. $\operatorname{Lie}(Z(G))$를 리 괄호로 구하고, 2의 답과 맞는지 확인하여라.
4. $\operatorname{Ad}_{\mathcal{B}}$의 값은 모두 서로 교환하지만 $G$는 아벨군이 아님을 보여라.
:::

:::solution
**1.** $A^{-1} = \begin{pmatrix} 1 & -a & ac - b \\ 0 & 1 & -c \\ 0 & 0 & 1 \end{pmatrix}$이다. 차례로 곱하면

$$
\begin{aligned}
&A\,N(x, z, y) \\
&\quad = \begin{pmatrix} 0 & x & z + ay \\ 0 & 0 & y \\ 0 & 0 & 0 \end{pmatrix}, \\
&A\,N(x, z, y)\,A^{-1} \\
&\quad = N(x,\ z + ay - cx,\ y)
\end{aligned}
$$

이다. 기저 $\mathcal{B}$의 세 행렬은 차례로 $(x, z, y) = (1, 0, 0)$, $(0, 0, 1)$, $(0, 1, 0)$이므로

$$
\operatorname{Ad}_{\mathcal{B}}(A) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -c & a & 1 \end{pmatrix}
$$

이다.

**2.** $\operatorname{Ad}_{\mathcal{B}}(A) = I_3$인 것은 정확히 $a = c = 0$일 때이다. [[lie-algebra-examples|행렬군의 리 대수의 예]]의 (1)에 의해 $G$의 모든 원소는 $\operatorname{Lie}(G)$의 원소의 지수이므로, [[identity-component-and-exponentials|단위행렬의 경로 성분과 지수의 곱]]의 (5)에 의해 $G$는 연결이다. 따라서 [[adjoint-representation|행렬군의 딸림 표현]]의 (4)에 의해 핵은 $Z(G)$이고

$$
Z(G) = \left\{ \begin{pmatrix} 1 & 0 & b \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} : b \in \mathbb{R} \right\}
$$

이다.

**3.** $G$가 연결이므로 [[adjoint-representation-of-lie-algebra|딸림 표현의 미분과 가환성]]의 (5)에 의해 $\operatorname{Lie}(Z(G))$는 $\operatorname{Lie}(G)$의 모든 원소와의 리 괄호가 $O$인 $X$ 전체이다. 행렬군의 리 대수의 예의 (1)에 의해

$$
\begin{aligned}
&[N(a, b, c), N(a', b', c')] \\
&\quad = N(0, ac' - a'c, 0)
\end{aligned}
$$

이다. $N(a, b, c)$가 여기에 든다고 하고 $(a', c') = (0, 1)$과 $(1, 0)$을 넣으면 $a = c = 0$이고, $a = c = 0$이면 리 괄호는 늘 $O$이다. 곧 $\operatorname{Lie}(Z(G)) = \{N(0, b, 0) : b \in \mathbb{R}\}$이다. $N(0, b, 0)^2 = O$이므로 $\exp(tN(0, b, 0)) = I_3 + tN(0, b, 0)$이고, 이것은 2의 $Z(G)$에 든다.

**4.** 1의 꼴의 두 행렬을 곱하면 셋째 행의 앞의 두 성분끼리 더해진다. 덧셈은 순서에 상관없으므로 $\operatorname{Ad}_{\mathcal{B}}$의 값은 서로 교환한다. 그러나 2에 의해 $Z(G) \ne G$이므로 $G$는 아벨군이 아니다. $\operatorname{Ad}_{\mathcal{B}}$가 단사가 아니어서, 값이 교환한다는 것에서 원소가 교환한다는 것을 얻을 수 없다.
:::

:::exercise[원 둘의 곱에서 원으로 가는 준동형]
$T = \{\operatorname{diag}(z, w) : z, w \in \mathbb{T}\}$라 하자. $\operatorname{U}(2)$에 포함되는 $\mathbb{C}$ 위의 닫힌 행렬군이다.

1. $\varphi : T \to \operatorname{U}(1)$이 연속 준동형이면, 모든 $z, w \in \mathbb{T}$에서 $\varphi(\operatorname{diag}(z, w)) = (z^jw^k)$인 정수 $j$, $k$가 정확히 하나씩 있음을 보여라. 거꾸로 정수 $j$, $k$마다 이 식은 연속 준동형을 정함을 보여라. 이것을 $\varphi_{j,k}$로 쓴다.
2. $\operatorname{Lie}(\varphi_{j,k})$와 $\dim \operatorname{Ker} \varphi_{j,k}$를 구하여라. 단사인 연속 준동형 $T \to \operatorname{U}(1)$이 있는가?
3. $\operatorname{Ker} \varphi_{2,-3} = \{\operatorname{diag}(u^3, u^2) : u \in \mathbb{T}\}$임을 보이고, 이 군이 연결임을 보여라. $\operatorname{Ker} \varphi_{2,-2}$도 연결인가?
:::

:::solution
**1.** $z$를 $\varphi(\operatorname{diag}(z, 1))$의 성분으로, $w$를 $\varphi(\operatorname{diag}(1, w))$의 성분으로 보내는 두 함수는 $\mathbb{T}$에서 $\mathbb{T}$로의 연속 준동형이다. [[homomorphisms-from-the-circle|직선과 원에서 원으로의 연속 준동형]]의 (2)에 의해 이것은 각각 $z^j$, $w^k$ 꼴이고 정수 $j$, $k$는 하나씩 정해진다. $\operatorname{diag}(z, w) = \operatorname{diag}(z, 1)\operatorname{diag}(1, w)$이므로 $\varphi(\operatorname{diag}(z, w)) = (z^jw^k)$이다. 거꾸로 이 식은 $\mathbb{C}$의 곱이 교환되므로 곱을 지키고, 정수 지수의 거듭제곱 $\mathbb{T} \to \mathbb{T}$가 같은 (2)에 의해 연속이므로 연속이다.

**2.** $\operatorname{Lie}(T)$는 $\operatorname{diag}(ix, iy)$($x$, $y$는 실수) 전체이다. 이런 행렬의 지수 $\operatorname{diag}(\exp(itx), \exp(ity))$는 $T$에 들고, 거꾸로 $X \in \operatorname{Lie}(T)$이면 $\exp(tX)$가 늘 대각행렬이므로 $X$도 대각행렬이며 $\operatorname{Lie}(T) \subseteq \mathfrak{u}(2)$이므로 대각성분의 실수부가 $0$이다([[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 (4)).

$\varphi_{j,k}(\operatorname{diag}(\exp(itx), \exp(ity))) = (\exp(it(jx + ky)))$이므로

$$
\begin{aligned}
&\operatorname{Lie}(\varphi_{j,k})\operatorname{diag}(ix, iy) \\
&\quad = (i(jx + ky))
\end{aligned}
$$

이다. $j = k = 0$이면 이것은 영사상이고, 아니면 상의 차원이 $1$이다. [[kernel-and-uniqueness-of-homomorphisms|준동형의 핵, 유일성, 전사]]의 (1)에 의해 $\dim \operatorname{Ker} \varphi_{j,k}$는 $j = k = 0$이면 $2$, 아니면 $1$이다. 차원이 $1$ 이상인 핵은 $\{I_2\}$가 아니므로 단사인 연속 준동형 $T \to \operatorname{U}(1)$은 없다.

**3.** $\operatorname{diag}(z, w) \in \operatorname{Ker} \varphi_{2,-3}$은 $z^2 = w^3$이라는 뜻이다. $z = u^3$, $w = u^2$이면 $z^2 = u^6 = w^3$이다. 거꾸로 $z^2 = w^3$이면 $u = zw^{-1} \in \mathbb{T}$에 대하여 $u^2 = z^2w^{-2} = w$이고 $u^3 = u \cdot w = z$이다. 따라서 등식이 성립한다. $u$에서의 값이 $\operatorname{diag}(u^3, u^2)$인 함수는 $\mathbb{T}$에서 나가는 연속함수이다. $\mathbb{T}$는 $\operatorname{U}(1)$과 위상동형이고([[special-unitary-group|유니터리 군과 특수 유니터리 군]]의 (3)) $\operatorname{U}(1)$은 연결이므로([[unitary-groups-are-path-connected|유니터리 군의 경로연결성]]의 (3)) $\mathbb{T}$는 연결이다. [[continuous-image-of-connected|연결공간의 연속 상]]에 의해 그 상은 연결이다.

$\operatorname{Ker} \varphi_{2,-2}$는 연결이 아니다. $z^2 = w^2$은 $z = w$이거나 $z = -w$라는 뜻이다. 이 핵에서 $zw^{-1}$을 주는 연속함수는 값이 $1$과 $-1$뿐이고, $I_2$에서 $1$, $\operatorname{diag}(1, -1)$에서 $-1$이다. 핵이 연결이면 상 $\{1, -1\}$도 연결이어야 하므로 어긋난다.
:::

:::exercise[아벨 닫힌 행렬군에서 거듭제곱하는 준동형]
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $G$는 $F$ 위의 $n \times n$ 닫힌 행렬군이며 아벨군이라 하자. $k$는 자연수이고, $A$에서의 값이 $A^k$인 함수를 $\varphi_k : G \to G$로 쓴다.

1. $\varphi_k$는 연속 준동형이고 $\operatorname{Lie}(\varphi_k)X = kX$임을 보여라. $\operatorname{Ker} \varphi_k$가 이산임을 보여라.
2. $G$가 연결이면 $\varphi_k$는 전사이고, $\exp_G$도 전사임을 보여라.
3. $G = GL_1(\mathbb{R})$일 때 $\varphi_2$와 $\varphi_3$은 전사인가? $\exp_G$는 전사인가?
4. $\operatorname{O}(2)$에서 $A$를 $A^2$으로 보내는 함수는 준동형이 아님을 보여라.
:::

:::solution
"핵의 ($n$)"은 [[kernel-and-uniqueness-of-homomorphisms|준동형의 핵, 유일성, 전사]]의 번호이다.

**1.** $G$가 아벨군이므로 $(AB)^k = A^kB^k$이다. $A^k$은 $A$를 $k$번 곱한 것이므로 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)을 되풀이하면 $\varphi_k$는 연속이다. [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (2)에 의해 $\varphi_k(\exp(tX)) = \exp(tX)^k = \exp(t(kX))$이므로 $\operatorname{Lie}(\varphi_k)X = kX$이다. $k \ne 0$이므로 이것은 단사이고, 핵의 (3)에 의해 $\operatorname{Ker} \varphi_k$는 이산이다.

**2.** $\operatorname{Lie}(\varphi_k)$는 전사이다. $Y = \operatorname{Lie}(\varphi_k)(\tfrac{1}{k}Y)$이기 때문이다. $G$가 연결이면 핵의 (4)에 의해 $\varphi_k$는 전사이다.

$G$가 연결이면 [[identity-component-and-exponentials|단위행렬의 경로 성분과 지수의 곱]]의 (5)에 의해 $A \in G$는 $\exp(X_1) \cdots \exp(X_m)$($X_1, \dots, X_m \in \operatorname{Lie}(G)$) 꼴이다. $G$가 연결이고 아벨군이므로 [[adjoint-representation-of-lie-algebra|딸림 표현의 미분과 가환성]]의 (4)에 의해 $X_1, \dots, X_m$은 서로 교환한다. 행렬 지수의 법칙의 (1)을 되풀이하면 $A = \exp(X_1 + \cdots + X_m)$이고 $X_1 + \cdots + X_m \in \operatorname{Lie}(G)$이다.

**3.** $\varphi_2$는 전사가 아니다. 실수의 제곱은 음수가 아니므로 $(-1)$은 값이 아니다. $\varphi_3$은 전사이다. $x > 0$이면 $c = \exp(\tfrac{1}{3}\ln x)$에 대하여 $c^3 = x$이고 $(-c)^3 = -x$이다. $GL_1(\mathbb{R})$는 연결이 아니므로 2를 쓸 수 없고, 전사인지는 $k$에 따라 다르다. $\exp_G$의 값은 성분이 양수이므로 $\exp_G$는 전사가 아니다.

**4.** $S = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, $W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 $\operatorname{O}(2)$의 원소이고 $S^2 = W^2 = I_2$이다. $SW = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$이므로 $(SW)^2 = -I_2 \ne I_2 = S^2W^2$이다.
:::

:::exercise[SU(2)에서 나가는 연속 준동형의 핵]
$\mathbb{R}^3$을 외적을 리 괄호로 하는 리 대수로 본다.

1. $\mathbb{R}^3$의 아이디얼은 $\{0\}$과 $\mathbb{R}^3$뿐임을 보여라.
2. $H$가 닫힌 행렬군이고 $\varphi : \operatorname{SU}(2) \to H$가 연속 준동형이면, $\varphi$는 자명한 준동형이거나 $\operatorname{Ker} \varphi$가 유한집합임을 보여라.
3. $H$가 다음 가운데 하나이면 연속 준동형 $\operatorname{SU}(2) \to H$는 자명한 것뿐임을 보여라.
   - (가) $\dim H \le 2$인 닫힌 행렬군
   - (나) 아벨군인 닫힌 행렬군
   - (다) $SL_2(\mathbb{R})$
:::

:::solution
"핵의 ($n$)"은 [[kernel-and-uniqueness-of-homomorphisms|준동형의 핵, 유일성, 전사]], "두 리 대수의 ($n$)"은 [[su2-and-so3-lie-algebras|𝔰𝔲(2) 와 𝔰𝔬(3)]], "외적의 ($n$)"은 [[cross-product|외적]]의 번호이다.

**1.** $\mathfrak{a}$가 아이디얼이고 $v \in \mathfrak{a}$, $v \ne 0$이라 하자. 외적의 (5)에 의해 $v \times e_1 = 0$이면 $v$는 $e_1$의 실수배이고 $v \times e_2 = 0$이면 $e_2$의 실수배이므로, $v \ne 0$에서 둘이 함께 성립할 수는 없다. $v \times w \ne 0$인 $w \in \{e_1, e_2\}$를 잡고 $p = v \times w$로 두자. $\mathfrak{a}$가 아이디얼이므로 $p \in \mathfrak{a}$이고 $v \times p \in \mathfrak{a}$이다. 외적의 (3)에 의해 $\langle v, p \rangle = 0$이므로 외적의 (4)에 의해 $\lVert v \times p \rVert = \lVert v \rVert \lVert p \rVert > 0$이다. 다시 외적의 (5)에 의해 $v, p$는 일차독립이고 $\det [v \; p \; (v \times p)] > 0$이므로 $v, p, v \times p$는 $\mathbb{R}^3$의 기저이다. 따라서 $\mathfrak{a} = \mathbb{R}^3$이다.

**2.** 두 리 대수의 (2)에 의해 $\mathfrak{su}(2)$는 $\mathbb{R}^3$과 리 대수로서 동형이므로 $\mathfrak{su}(2)$의 아이디얼도 $\{O\}$와 전체뿐이다. $\operatorname{Ker} \operatorname{Lie}(\varphi)$는 [[lie-algebra|리 대수]]의 (7)의 (ii)에 의해 아이디얼이다.

$\operatorname{Ker} \operatorname{Lie}(\varphi) = \mathfrak{su}(2)$이면 $\operatorname{Lie}(\varphi)$는 자명한 준동형의 $\operatorname{Lie}$와 같다. $\operatorname{SU}(2)$는 [[unitary-groups-are-path-connected|유니터리 군의 경로연결성]]의 (3)에 의해 연결이므로 핵의 (2)에 의해 $\varphi$는 자명하다.

$\operatorname{Ker} \operatorname{Lie}(\varphi) = \{O\}$이면 핵의 (3)에 의해 $\operatorname{Ker} \varphi$는 이산이다. $\operatorname{Ker} \varphi$는 $\operatorname{U}(2)$에 포함되는 닫힌 행렬군이므로 [[compactness-of-matrix-groups|행렬군의 콤팩트성]]의 (2)에 의해 콤팩트이고, [[dimension-of-a-matrix-group|행렬군의 차원과 이산 부분군]]의 (2)에 의해 유한집합이다.

**3.** $\varphi$가 자명하지 않다고 하자. 2의 증명에서 $\operatorname{Lie}(\varphi)$는 단사이다.

(가) $\dim \operatorname{SU}(2) = 3$이므로 $\dim H \ge 3$이어야 한다. 어긋난다.

(나) $H$가 아벨군이면 $\operatorname{Lie}(H)$의 모든 리 괄호가 $O$이다([[adjoint-representation-of-lie-algebra|딸림 표현의 미분과 가환성]]의 (4)). $\operatorname{Lie}(\varphi)$가 단사이고 리 괄호를 지키므로 $\mathfrak{su}(2)$의 모든 리 괄호도 $O$이다. 이것은 두 리 대수의 (1)에 어긋난다.

(다) $\dim \mathfrak{su}(2) = \dim \mathfrak{sl}_2(\mathbb{R}) = 3$이므로 단사인 $\operatorname{Lie}(\varphi)$는 [[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]에 의해 전단사이고, 리 대수의 동형사상이다. 이것은 두 리 대수의 (5)에 어긋난다.
:::

:::exercise[𝔰𝔬(3)에서 𝔰𝔲(2)로 가는 동형사상과 군 준동형]
모든 $v \in \mathbb{R}^3$에서 $L(K_v) = \tfrac{1}{2}\widehat{v}$인 함수를 $L : \mathfrak{so}(3) \to \mathfrak{su}(2)$라 하자. $\mathfrak{so}(3)$의 원소는 저마다 하나뿐인 $v$로 $K_v$ 꼴이 되므로 $L$은 잘 정해진다.

1. $L$은 리 대수의 동형사상이지만, $\operatorname{Lie}(\varphi) = L$인 연속 준동형 $\varphi : \operatorname{SO}(3) \to \operatorname{SU}(2)$는 없음을 보여라.
2. 실수 $c$에 대하여 $X$에서의 값이 $cX$인 함수 $\mathfrak{so}(3) \to \mathfrak{so}(3)$이 리 대수 준동형인 것은 정확히 $c = 0$이거나 $c = 1$일 때임을 보여라.
3. $k$가 $0$ 이상인 정수일 때, $A$를 $A^k$으로 보내는 함수 $\operatorname{SO}(3) \to \operatorname{SO}(3)$이 군 준동형인 $k$를 모두 구하여라.
:::

:::solution
"두 리 대수의 ($n$)"은 [[su2-and-so3-lie-algebras|𝔰𝔲(2) 와 𝔰𝔬(3)]]의 번호이다.

**1.** 두 리 대수의 (3)에 의해 $L$은 리 대수의 동형사상 $\operatorname{Lie}(\Phi_{\mathrm{rot}})$의 역함수이므로 리 대수의 동형사상이다. $\operatorname{Lie}(\varphi) = L$인 $\varphi$가 있다고 하고 $\psi = \varphi \circ \Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SU}(2)$로 두자. [[derivative-of-a-continuous-homomorphism|연속 준동형이 주는 리 대수 준동형]]의 (5)의 (i)에 의해 $\operatorname{Lie}(\psi) = L \circ \operatorname{Lie}(\Phi_{\mathrm{rot}})$은 항등함수이다. $\operatorname{SU}(2)$는 연결이므로 [[kernel-and-uniqueness-of-homomorphisms|준동형의 핵, 유일성, 전사]]의 (2)에 의해 $\psi$는 $\operatorname{SU}(2)$의 항등함수이다. 그런데 [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (3)에 의해 $\Phi_{\mathrm{rot}}(-I_2) = I_3$이므로 $\psi(-I_2) = \varphi(I_3) = I_2$이다. $\psi(-I_2) = -I_2$와 어긋난다.

**2.** 이 함수는 선형이다. 리 괄호를 지킨다는 것은 모든 $X, Y \in \mathfrak{so}(3)$에서 $c[X, Y] = [cX, cY] = c^2[X, Y]$라는 뜻이다. $c = 0$이거나 $c = 1$이면 성립한다. 거꾸로 $X = K_{e_1}$, $Y = K_{e_2}$를 넣으면 두 리 대수의 (1)에 의해 $cK_{e_3} = c^2K_{e_3}$이고 $K_{e_3} \ne O$이므로 $c = c^2$이다.

**3.** $k = 0$이면 모든 값이 $I_3$이고 $k = 1$이면 항등함수이므로 준동형이다. 거꾸로 $A$를 $A^k$으로 보내는 함수가 준동형이라 하자. [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)에 의해 이 함수는 연속이므로 연속 준동형이다. $\exp(tX)^k = \exp(t(kX))$이므로 그 $\operatorname{Lie}$는 $X$를 $kX$로 보내고, 이것은 리 대수 준동형이다. 2에 의해 $k \in \{0, 1\}$이다. 앞 문제 '아벨 닫힌 행렬군에서 거듭제곱하는 준동형'의 1과 견주면, 아벨군에서는 모든 $k$가 되지만 $\operatorname{SO}(3)$에서는 $0$과 $1$뿐이다.
:::
