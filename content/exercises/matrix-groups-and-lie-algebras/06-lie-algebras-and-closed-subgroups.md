---
written_by: Claude
status: reviewed
sources:
  - ref: hall-groups-and-representations
    loc: "3장 5.6절 The generalized orthogonal groups (p.38) — 문제 'AᵀSA = S인 행렬의 군의 리 대수'와 같은 발상(출처는 S 가 대각성분이 1 과 −1 인 대각행렬일 때 리 대수를 구한다)"
  - ref: hall-groups-and-representations
    loc: "2장 8절 Exercises, 연습문제 7 (p.24) — 문제 '두 좌표의 곱을 지키는 2 × 2 행렬의 군'과 관련된 발상(출처는 O(1; 1) 의 원소를 네 꼴로 나누게 한다)"
  - ref: hall-groups-and-representations
    loc: "2장 8절 Exercises, 연습문제 1 (p.22) — 문제 '원의 닫힌 부분군'의 3과 관련된 결론(출처는 a 가 무리수일 때 원 위의 점 exp(2πina) 전체가 조밀함을 보이게 한다)"
added: 2026-12-22
---

:::exercise[위삼각행렬이 이루는 군과 리 대수]
$\mathfrak{t}$를 $2 \times 2$ 위삼각 실행렬 전체의 집합, $G$를 그 가운데 가역인 것 전체의 집합이라 하자. $E_{j,k}$는 $(j, k)$ 성분만 $1$이고 나머지가 $0$인 $2 \times 2$ 행렬이다.

1. $\mathfrak{t}$가 $\mathfrak{gl}_2(\mathbb{R})$의 부분 리 대수임을 $E_{1,1}$, $E_{1,2}$, $E_{2,2}$의 리 괄호로 보여라.
2. $\mathfrak{t}$의 두 부분공간 $\operatorname{span}_{\mathbb{R}}(E_{1,2})$와 $\operatorname{span}_{\mathbb{R}}(E_{1,1}, E_{2,2})$는 각각 $\mathfrak{t}$의 아이디얼인가?
3. $G$는 닫힌 행렬군이고 $\operatorname{Lie}(G) = \mathfrak{t}$임을 보여라. $\dim G$는 얼마인가?
:::

:::solution
"리 대수의 ($n$)"은 [[lie-algebra|리 대수]]의 번호이다.

**1.** 곱을 계산하면

$$
\begin{aligned}
[E_{1,1}, E_{1,2}] &= E_{1,2}, \\
[E_{1,1}, E_{2,2}] &= O, \\
[E_{1,2}, E_{2,2}] &= E_{1,2}
\end{aligned}
$$

이고 모두 $\mathfrak{t}$에 든다. 세 행렬이 $\mathfrak{t}$를 생성하므로 리 대수의 (5)의 (iii)에 의해 $\mathfrak{t}$는 부분 리 대수이다.

**2.** 앞의 것은 아이디얼이다. $X = aE_{1,1} + bE_{1,2} + dE_{2,2}$이면 1에 의해 $[X, E_{1,2}] = (a - d)E_{1,2}$이기 때문이다. 뒤의 것은 아이디얼이 아니다. $E_{1,1}$은 여기에 들지만 $[E_{1,2}, E_{1,1}] = -E_{1,2}$는 들지 않는다.

**3.** 위삼각행렬의 곱은 위삼각행렬이고, $\begin{pmatrix} a & b \\ 0 & d \end{pmatrix}$이 가역이면 역행렬은 $\begin{pmatrix} a^{-1} & -b(ad)^{-1} \\ 0 & d^{-1} \end{pmatrix}$이므로 $G$는 $GL_2(\mathbb{R})$의 부분군이다. $\mathfrak{t}$는 $M_{2 \times 2}(\mathbb{R})$의 부분공간이므로 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (6)에 의해 닫힌집합이고, $G = GL_2(\mathbb{R}) \cap \mathfrak{t}$이므로 [[closed-matrix-group|닫힌 행렬군]]의 (1)에 의해 닫힌 행렬군이다.

$X \in \mathfrak{t}$이면 $0$ 이상인 모든 정수 $m$에서 $(tX)^m$이 위삼각행렬이므로, 급수로 정한 $\exp(tX)$의 $(2, 1)$ 성분은 $0$이다. $\exp(tX)$는 가역이므로 $G$에 들고, $X \in \operatorname{Lie}(G)$이다. 거꾸로 $X \in \operatorname{Lie}(G)$이면 모든 $t$에서 $\exp(tX)$의 $(2, 1)$ 성분이 $0$이다. $0$에서 미분하면([[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (6)) $X$의 $(2, 1)$ 성분이 $0$이므로 $X \in \mathfrak{t}$이다. 따라서 $\dim G = \dim \mathfrak{t} = 3$이다.
:::

:::exercise[한 대각성분이 다른 대각성분을 정하는 두 군]
$z \in \mathbb{C}$, $z \ne 0$에 대한 다음 두 집합을 보자.
$$
\begin{aligned}
G &= \{\operatorname{diag}(z, \overline{z}) : z \ne 0\}, \\
H &= \{\operatorname{diag}(z, z^2) : z \ne 0\}
\end{aligned}
$$

1. $G$와 $H$는 $\mathbb{C}$ 위의 닫힌 행렬군임을 보여라.
2. $\operatorname{Lie}(G)$와 $\operatorname{Lie}(H)$를 구하여라. 각각 복소수배에 닫혀 있는가?
3. $G \cap H$를 모두 적고, $\operatorname{Lie}(G \cap H)$를 두 가지 방법으로 구하여라.
:::

:::solution
"법칙의 ($n$)"은 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 번호이고, "군의 리 대수의 ($n$)"은 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]]의 번호이다.

**1.** $\overline{zw} = \overline{z}\,\overline{w}$이고 $(zw)^2 = z^2w^2$이므로 두 집합은 곱과 역행렬에 닫혀 있고 $I_2$를 원소로 갖는다. 곧 $GL_2(\mathbb{C})$의 부분군이다. $G$는 $a_{1,2} = a_{2,1} = 0$, $a_{2,2} - \overline{a_{1,1}} = 0$인 가역행렬 $A$ 전체이고, $H$는 셋째 식을 $a_{2,2} - a_{1,1}^2 = 0$으로 바꾼 것이다. 식의 왼쪽은 모두 $A$에 대해 연속이므로([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii)) 이 조건을 만족하는 행렬 전체는 $M_{2 \times 2}(\mathbb{C})$의 닫힌집합이고, [[closed-matrix-group|닫힌 행렬군]]의 (1)에 의해 두 군은 닫힌 행렬군이다.

**2.** 대각행렬의 거듭제곱은 대각성분을 저마다 거듭제곱한 것이므로

$$
\begin{aligned}
&\exp(t\operatorname{diag}(x, y)) \\
&\quad = \operatorname{diag}(\exp(tx), \exp(ty))
\end{aligned}
$$

이다. $X \in \operatorname{Lie}(G)$이거나 $X \in \operatorname{Lie}(H)$이면 $\exp(tX)$가 늘 대각행렬이므로 $0$에서 미분하여 $X = \operatorname{diag}(x, y)$ 꼴임을 안다.

$G$에 드는 것은 모든 실수 $t$에서 $\exp(ty) = \overline{\exp(tx)}$라는 뜻이다. 법칙의 (3)을 $1 \times 1$ 행렬에 쓰면 오른쪽은 $\exp(t\overline{x})$이고, 법칙의 (7)에 의해 이것은 $y = \overline{x}$와 같다. $H$에 드는 것은 모든 $t$에서 $\exp(ty) = \exp(tx)^2 = \exp(2tx)$라는 뜻이고, 이것은 $y = 2x$와 같다. 따라서

$$
\begin{aligned}
\operatorname{Lie}(G) &= \{\operatorname{diag}(x, \overline{x}) : x \in \mathbb{C}\}, \\
\operatorname{Lie}(H) &= \{\operatorname{diag}(x, 2x) : x \in \mathbb{C}\}
\end{aligned}
$$

이다. $\operatorname{Lie}(H)$는 복소수배에 닫혀 있다. $\operatorname{Lie}(G)$는 그렇지 않다. $I_2 \in \operatorname{Lie}(G)$이지만 $iI_2$는 $\overline{i} = -i \ne i$이므로 들지 않는다.

**3.** $\operatorname{diag}(z, \overline{z}) \in H$인 것은 $\overline{z} = z^2$일 때이다. 절댓값을 취하면 $|z| = |z|^2$이고 $z \ne 0$이므로 $|z| = 1$이며, 양쪽에 $z$를 곱하면 $z^3 = |z|^2 = 1$이다. 거꾸로 $z^3 = 1$이면 $|z| = 1$이고 $z^2 = z^{-1} = \overline{z}$이다. $\omega = \exp(2\pi i/3)$이라 하면 $z^3 = 1$인 $z$는 $1$, $\omega$, $\omega^2$의 셋이고([[roots-of-unity|1 의 n제곱근]]의 (1)과 (2)), $\omega^4 = \omega$이므로

$$
\begin{aligned}
G \cap H = \{&I_2,\ \operatorname{diag}(\omega, \omega^2), \\
&\operatorname{diag}(\omega^2, \omega)\}
\end{aligned}
$$

이다. 첫째 방법: $G \cap H$는 유한군이므로 [[lie-algebra-examples|행렬군의 리 대수의 예]]의 (7)에 의해 $\operatorname{Lie}(G \cap H) = \{O\}$이다. 둘째 방법: 군의 리 대수의 (5)의 (ii)에 의해 $\operatorname{Lie}(G \cap H) = \operatorname{Lie}(G) \cap \operatorname{Lie}(H)$이고, $\overline{x} = 2x$이면 $|x| = 2|x|$이므로 $x = 0$이다.
:::

:::exercise[AᵀSA = S인 행렬의 군의 리 대수]
$n$은 자연수이고 $S \in M_{n \times n}(\mathbb{R})$이다. $S$가 대칭이거나 가역이라고 가정하지 않는다.
$$
\begin{aligned}
G_S = \{&A \in GL_n(\mathbb{R}) \\
&: A^TSA = S\}
\end{aligned}
$$
는 닫힌 행렬군이다.

1. $\operatorname{Lie}(G_S)$는 $X^TS + SX = O$인 $X \in M_{n \times n}(\mathbb{R})$ 전체임을 보여라.
2. $n = 2$이고 $S$가 다음과 같을 때 $\operatorname{Lie}(G_S)$와 $\dim G_S$를 구하여라.
   $$
   \begin{gathered}
   \text{(가)}\ \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \\
   \text{(나)}\ \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \\
   \text{(다)}\ \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}
   \end{gathered}
   $$
3. (나)의 $G_S$의 원소를 모두 적어 2의 답과 견주어라.
:::

:::solution
"법칙의 ($n$)"은 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 번호이다.

**1.** $X \in M_{n \times n}(\mathbb{R})$에 대하여 $\Phi(t) = \exp(tX)^TS\exp(tX)$로 두자. 법칙의 (3)에 의해 $\exp(tX)^T = \exp(tX^T)$이고, 법칙의 (5)의 (ii)와 (6)에 의해

$$
\begin{aligned}
\Phi'(t) &= \exp(tX)^T \\
&\quad \cdot (X^TS + SX)\exp(tX)
\end{aligned}
$$

이다. $X \in \operatorname{Lie}(G_S)$이면 $\Phi$는 값이 $S$인 상수함수이므로 $O = \Phi'(0) = X^TS + SX$이다. 거꾸로 $X^TS + SX = O$이면 모든 $t$에서 $\Phi'(t) = O$이고, 법칙의 (5)의 (iii)에 의해 $\Phi$는 상수함수이다. $\Phi(0) = S$이므로 모든 $t$에서 $\exp(tX) \in G_S$이다.

**2.** $X = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이라 하자.

(가) $X^TS + SX = \begin{pmatrix} 0 & -(a + d) \\ a + d & 0 \end{pmatrix}$이므로 $\operatorname{Lie}(G_S) = \mathfrak{sl}_2(\mathbb{R})$이고 $\dim G_S = 3$이다.

(나) $X^TS + SX = \begin{pmatrix} 2a & b \\ b & 0 \end{pmatrix}$이므로 $a = b = 0$이다. $\operatorname{Lie}(G_S) = \left\{ \begin{pmatrix} 0 & 0 \\ c & d \end{pmatrix} : c, d \in \mathbb{R} \right\}$이고 $\dim G_S = 2$이다.

(다) 조건이 언제나 성립하므로 $\operatorname{Lie}(G_S) = M_{2 \times 2}(\mathbb{R})$이고 $\dim G_S = 4$이다. 실제로 $G_S = GL_2(\mathbb{R})$이다.

**3.** $A = \begin{pmatrix} p & q \\ r & u \end{pmatrix}$이면 $A^TSA = \begin{pmatrix} p^2 & pq \\ pq & q^2 \end{pmatrix}$이다. 이것이 $S$와 같은 것은 정확히 $p^2 = 1$이고 $q = 0$일 때이다. 따라서

$$
\begin{aligned}
G_S = \Bigl\{ &\begin{pmatrix} p & 0 \\ r & u \end{pmatrix} : p \in \{1, -1\}, \\
&\quad r, u \in \mathbb{R},\ u \ne 0 \Bigr\}
\end{aligned}
$$

이다. 자유롭게 움직이는 실수가 $r$와 $u$ 둘이고 $p$는 $1$과 $-1$ 사이를 건너뛸 뿐이다. $\dim G_S = 2$와 맞는다.
:::

:::exercise[두 좌표의 곱을 지키는 2 × 2 행렬의 군]
모든 $x = (x_1, x_2) \in \mathbb{R}^2$에서 $Ax$의 두 좌표의 곱이 $x_1x_2$와 같은 $A \in GL_2(\mathbb{R})$ 전체의 집합을 $G$라 하자.

1. $G$는 $\operatorname{diag}(a, a^{-1})$과 $\begin{pmatrix} 0 & a^{-1} \\ a & 0 \end{pmatrix}$($a$는 $0$이 아닌 실수) 전체이고, 닫힌 행렬군임을 보여라.
2. $\operatorname{Lie}(G)$를 구하고, $G$에서 $I_2$를 포함하는 경로 성분 $G_0$을 구하여라.
3. $G$의 연결 성분은 몇 개인가? $G$는 콤팩트인가?
4. $W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 $\exp_G$의 값인가?
:::

:::solution
"성분의 ($n$)"은 [[identity-component-and-exponentials|단위행렬의 경로 성분과 지수의 곱]]의 번호이다.

**1.** $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면 $Ax$의 두 좌표의 곱은

$$
acx_1^2 + (ad + bc)x_1x_2 + bdx_2^2
$$

이다. 이것이 모든 $x$에서 $x_1x_2$이면, $x = (1, 0)$, $(0, 1)$, $(1, 1)$을 차례로 넣어 $ac = 0$, $bd = 0$, $ad + bc = 1$을 얻는다. 거꾸로 이 세 식이면 조건이 성립한다. $a \ne 0$이면 $c = 0$이고 $ad = 1$이므로 $d \ne 0$, $b = 0$이다. $a = 0$이면 $bc = 1$이므로 $b \ne 0$이고 $d = 0$이다. 이 두 경우가 문제의 두 꼴이고, 두 꼴의 행렬은 모두 세 식을 만족하며 가역이다.

$A, B \in G$이면 $ABx$의 두 좌표의 곱은 $Bx$의 것과 같고 $x$의 것과 같으므로 $AB \in G$이다. $x$ 자리에 $A^{-1}x$를 넣으면 $A^{-1} \in G$이다. 세 식의 양쪽은 $A$에 대해 연속이므로 [[closed-matrix-group|닫힌 행렬군]]의 (1)에 의해 $G$는 닫힌 행렬군이다.

**2.** $X = \begin{pmatrix} x & y \\ z & w \end{pmatrix} \in \operatorname{Lie}(G)$이고 $\exp(tX)$의 성분을 $a(t), b(t), c(t), d(t)$라 하자. $a(0) = d(0) = 1$, $b(0) = c(0) = 0$이므로, 모든 $t$에서 성립하는 세 식 $ac = 0$, $bd = 0$, $ad + bc = 1$을 $0$에서 미분하면 차례로 $z = 0$, $y = 0$, $x + w = 0$이다. 거꾸로 $\exp(t\operatorname{diag}(x, -x)) = \operatorname{diag}(\exp(tx), \exp(-tx)) \in G$이다. 따라서

$$
\operatorname{Lie}(G) = \{\operatorname{diag}(x, -x) : x \in \mathbb{R}\}
$$

이다. 성분의 (1)에 의해 $G_0$은 $\operatorname{diag}(\exp(x), \exp(-x))$ 꼴의 유한 곱 전체이고, 곱은 다시 이 꼴이다. $a > 0$이면 $a = \exp(\ln a)$이므로 $G_0 = \{\operatorname{diag}(a, a^{-1}) : a > 0\}$이다.

**3.** 성분의 (3)에 의해 연결 성분은 $B \in G$에 대한 $BG_0$이다. $a > 0$인 $\operatorname{diag}(a, a^{-1})$을 $-I_2$, $W$, $-W$에 오른쪽에서 곱하면

$$
\begin{gathered}
\begin{pmatrix} -a & 0 \\ 0 & -a^{-1} \end{pmatrix}, \quad \begin{pmatrix} 0 & a^{-1} \\ a & 0 \end{pmatrix}, \\
\begin{pmatrix} 0 & -a^{-1} \\ -a & 0 \end{pmatrix}
\end{gathered}
$$

이다. 1에 의해 $G_0$, $-G_0$, $WG_0$, $-WG_0$은 서로 만나지 않고 합집합이 $G$이다. 따라서 연결 성분은 넷이다. $\operatorname{diag}(a, a^{-1})$의 노름은 $a$ 이상이므로 $G$는 유계가 아니고 [[compactness-of-matrix-groups|행렬군의 콤팩트성]]의 (1)에 의해 콤팩트가 아니다. 성분의 (7)의 역, 곧 "성분이 유한 개이면 콤팩트"는 성립하지 않는다.

**4.** 아니다. 2에 의해 $\operatorname{Lie}(G)$의 원소의 지수는 모두 대각행렬이다.
:::

:::exercise[기울기가 양수인 아핀 변환의 군에서의 지수]
$$
G = \left\{ \begin{pmatrix} a & b \\ 0 & 1 \end{pmatrix} : a, b \in \mathbb{R},\ a > 0 \right\}
$$
이라 하자. 이것은 $GL_2(\mathbb{R})$의 부분군이다.

1. $G$는 닫힌 행렬군이고 $\operatorname{Lie}(G) = \left\{ \begin{pmatrix} x & y \\ 0 & 0 \end{pmatrix} : x, y \in \mathbb{R} \right\}$임을 보여라.
2. $X = \begin{pmatrix} x & y \\ 0 & 0 \end{pmatrix}$일 때 $\exp(X)$를 구하고, $\exp_G$가 전단사임을 보여라.
3. $a \ne 0$인 $\begin{pmatrix} a & b \\ 0 & 1 \end{pmatrix}$ 전체의 군을 $G'$이라 하자. $a < 0$이면 이 행렬은 어떤 실행렬의 지수도 아님을 보여라. $\exp_{G'}$의 값 전체의 집합은 무엇인가?
:::

:::solution
**1.** $a \ge 0$, $a_{2,1} = 0$, $a_{2,2} = 1$인($a$는 $(1, 1)$ 성분) $2 \times 2$ 실행렬 전체는 닫힌집합이고, 그 가운데 가역인 것은 $a > 0$인 것이므로 [[closed-matrix-group|닫힌 행렬군]]의 (1)에 의해 $G$는 닫힌 행렬군이다. $X \in \operatorname{Lie}(G)$이면 $\exp(tX)$의 둘째 행이 늘 $(0, 1)$이므로 $0$에서 미분하여 $X$의 둘째 행이 $(0, 0)$임을 안다. 거꾸로 $X$가 이 꼴이면 2의 계산에서 $\exp(tX)$가 $G$에 든다.

**2.** $X^2 = xX$이므로 모든 자연수 $m$에서 $X^m = x^{m-1}X$이다. $x \ne 0$이면 지수의 급수에서

$$
\begin{aligned}
\exp(X) &= I_2 + \frac{\exp(x) - 1}{x}X \\
&= \begin{pmatrix} \exp(x) & \frac{\exp(x) - 1}{x}y \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$

이고, $x = 0$이면 $X^2 = O$이므로 $\exp(X) = I_2 + X = \begin{pmatrix} 1 & y \\ 0 & 1 \end{pmatrix}$이다. $tX$도 같은 꼴이므로 모든 $t$에서 $\exp(tX) \in G$이고, 1의 남은 부분이 끝난다.

$a > 0$과 $b$가 주어졌다고 하자. $\exp(X) = \begin{pmatrix} a & b \\ 0 & 1 \end{pmatrix}$이면 $x = \ln a$여야 한다. $a = 1$이면 $x = 0$이고 $y = b$이다. $a \ne 1$이면 $x \ne 0$이고 $\exp(x) - 1 = a - 1 \ne 0$이므로 $y = \dfrac{b\ln a}{a - 1}$로 정해진다. 두 경우 모두 이렇게 정한 $x$, $y$는 등식을 만족한다. 따라서 $\exp_G$는 전단사이다.

**3.** [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (4)에 의해 실행렬의 지수의 행렬식은 실수의 지수함수의 값이므로 양수이다. $a < 0$이면 이 행렬의 행렬식 $a$는 음수이므로 실행렬의 지수가 아니다. [[lie-algebra-examples|행렬군의 리 대수의 예]]의 (2)에서 $n = 1$로 두면 $\operatorname{Lie}(G')$은 1의 $\operatorname{Lie}(G)$와 같다. 따라서 $\exp_{G'}$의 값 전체는 2에 의해 $G$이다.
:::

:::exercise[원의 닫힌 부분군]
$\operatorname{U}(1)$의 원소를 $(z)$($z \in \mathbb{T}$)로 쓴다.

1. $G \subseteq \operatorname{U}(1)$이 $\mathbb{C}$ 위의 닫힌 행렬군이면 $G$는 유한집합이거나 $G = \operatorname{U}(1)$임을 보여라.
2. $w \in \mathbb{T}$이고 모든 자연수 $k$에서 $w^k \ne 1$이라 하자. $z \in \mathbb{T}$이고, 모든 $\varepsilon > 0$에 대하여 $|w^k - z| < \varepsilon$인 정수 $k$가 있을 때 $(z) \in K$라 하여 집합 $K$를 정한다. $K$가 닫힌 행렬군임을 보여라.
3. 모든 $z \in \mathbb{T}$와 $\varepsilon > 0$에 대하여 $|w^k - z| < \varepsilon$인 정수 $k$가 있음을 보여라.
4. 1은 $\operatorname{U}(1)$을 $\operatorname{U}(2)$로 바꾸면 틀린다. 예를 들어라.
:::

:::solution
"차원의 ($n$)"은 [[dimension-of-a-matrix-group|행렬군의 차원과 이산 부분군]]의 번호이다.

**1.** 차원의 (3)과 (4)에 의해 $\dim G \le \dim \operatorname{U}(1) = 1$이다. $\dim G = 0$이면 차원의 (1)에 의해 $G$는 이산이고, [[compactness-of-matrix-groups|행렬군의 콤팩트성]]의 (2)에 의해 $G$는 콤팩트이다. 따라서 차원의 (2)에 의해 $G$는 유한집합이다. $\dim G = 1$이면 차원의 (3)에 의해 $G$는 $\operatorname{U}(1)$에서 열린집합이다. $\operatorname{U}(1)$은 [[unitary-groups-are-path-connected|유니터리 군의 경로연결성]]의 (3)에 의해 연결이므로 [[neighborhood-generates-connected-matrix-group|연결 행렬군은 단위행렬의 근방으로 생성된다]]의 (1)과 (2)에 의해 $G = \operatorname{U}(1)$이다.

**2.** $w^0 = 1$이므로 $I_1 \in K$이다. $(z), (z') \in K$이고 $\varepsilon > 0$이라 하자. $|w^k - z| < \tfrac{\varepsilon}{2}$, $|w^l - z'| < \tfrac{\varepsilon}{2}$인 정수 $k$, $l$을 잡으면 $|w^k| = |z'| = 1$이므로

$$
\begin{aligned}
&|w^{k+l} - zz'| \\
&\quad \le |w^k|\,|w^l - z'| + |w^k - z|\,|z'| \\
&\quad < \varepsilon
\end{aligned}
$$

이다. 또 $|w^{-k} - z^{-1}| = |\overline{w^k - z}| < \varepsilon$이다. 따라서 $K$는 $\operatorname{U}(1)$의 부분군이다.

$A = (z) \in GL_1(\mathbb{C})$이고 모든 $\varepsilon > 0$에 대하여 $A$와의 거리가 $\varepsilon$보다 작은 $K$의 원소가 있다고 하자. $\operatorname{U}(1)$은 닫힌집합이므로 $z \in \mathbb{T}$이다. $\varepsilon > 0$이면 $|z' - z| < \tfrac{\varepsilon}{2}$인 $(z') \in K$와 $|w^k - z'| < \tfrac{\varepsilon}{2}$인 정수 $k$가 있으므로 $|w^k - z| < \varepsilon$이다. 곧 $A \in K$이다. [[closed-matrix-group|닫힌 행렬군]]의 (1)의 (다)에 의해 $K$는 닫힌 행렬군이다.

**3.** 모든 정수 $k$에서 $(w^k) \in K$이다. $k < l$이고 $w^k = w^l$이면 $w^{l-k} = 1$이 되어 가정에 어긋나므로, 이 원소들은 서로 다르고 $K$는 유한집합이 아니다. 1에 의해 $K = \operatorname{U}(1)$이고, 이것이 보일 것이다.

**4.** $\{\operatorname{diag}(z, 1) : z \in \mathbb{T}\}$는 $\operatorname{U}(2)$에 포함되는 닫힌 행렬군이다. $a_{1,2} = a_{2,1} = 0$, $a_{2,2} = 1$인 유니터리 행렬 전체이기 때문이다. 이것은 유한집합이 아니고 $-I_2$를 원소로 갖지 않으므로 $\operatorname{U}(2)$도 아니다.
:::

:::exercise[𝔰𝔬(n)과 𝔰𝔲(n)을 리 대수로 갖는 군]
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이다. 닫힌 행렬군 $G$에서 $I_n$을 포함하는 경로 성분을 $G_0$으로 쓴다.

1. $G$와 $H$가 $F$ 위의 $n \times n$ 닫힌 행렬군이면, $\operatorname{Lie}(G) = \operatorname{Lie}(H)$인 것은 정확히 $G_0 = H_0$일 때임을 보여라.
2. $G$가 $\operatorname{O}(n)$에 포함되는 $\mathbb{R}$ 위의 닫힌 행렬군이고 $\operatorname{Lie}(G) = \mathfrak{so}(n)$이면, $G = \operatorname{SO}(n)$이거나 $G = \operatorname{O}(n)$임을 보여라.
3. $\operatorname{U}(n)$에 포함되고 리 대수가 $\mathfrak{su}(n)$인 $\mathbb{C}$ 위의 닫힌 행렬군은 유한 개가 아님을 보여라.
:::

:::solution
"성분의 ($n$)"은 [[identity-component-and-exponentials|단위행렬의 경로 성분과 지수의 곱]]의 번호이고, "고전군의 ($n$)"은 [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 번호이다.

**1.** 성분의 (4)에 의해 $\operatorname{Lie}(G_0) = \operatorname{Lie}(G)$, $\operatorname{Lie}(H_0) = \operatorname{Lie}(H)$이고 $G_0$과 $H_0$은 연결인 닫힌 행렬군이다. $G_0 = H_0$이면 $\operatorname{Lie}(G) = \operatorname{Lie}(H)$이다. 거꾸로 $\operatorname{Lie}(G) = \operatorname{Lie}(H)$이면 $\operatorname{Lie}(G_0) = \operatorname{Lie}(H_0)$이므로 성분의 (6)에 의해 $G_0 = H_0$이다.

**2.** 고전군의 (3)에 의해 $\operatorname{Lie}(\operatorname{SO}(n)) = \mathfrak{so}(n)$이고, $\operatorname{SO}(n)$은 [[rotation-group-is-path-connected|경로연결]]이므로 $\operatorname{SO}(n)_0 = \operatorname{SO}(n)$이다. 1에 의해 $G_0 = \operatorname{SO}(n)$이므로 $\operatorname{SO}(n) \subseteq G \subseteq \operatorname{O}(n)$이다. $G \ne \operatorname{SO}(n)$이면 행렬식이 $-1$인 $A \in G$가 있다. [[rotation-group|직교군과 회전군]]의 (2)의 $D$에 대하여 $A = DQ$인 $Q \in \operatorname{SO}(n)$이 있으므로 $D = AQ^{-1} \in G$이고, 같은 (2)에 의해 $G = \operatorname{O}(n)$이다. $n = 1$이면 $\mathfrak{so}(1) = \{O\}$이고, $\operatorname{O}(1)$의 부분군이 $\{(1)\}$과 $\{(1), (-1)\}$ 둘뿐이라는 말이다.

**3.** 자연수 $k$마다

$$
\begin{aligned}
G_k = \{&A \in \operatorname{U}(n) \\
&: (\det A)^k = 1\}
\end{aligned}
$$

로 두자. $\det$가 곱을 지키므로 $G_k$는 부분군이고, $A$에서의 값이 $(\det A)^k$인 함수가 연속이므로 닫힌 행렬군이다. $\operatorname{SU}(n) \subseteq G_k$이므로 $\mathfrak{su}(n) \subseteq \operatorname{Lie}(G_k)$이다.

거꾸로 $X \in \operatorname{Lie}(G_k)$라 하자. $G_k \subseteq \operatorname{U}(n)$이므로 $X \in \mathfrak{u}(n)$이다. [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (4)에 의해 모든 실수 $t$에서 $1 = (\det \exp(tX))^k = \exp(kt\operatorname{tr} X)$이므로, 그 항목의 (7)을 $1 \times 1$ 행렬에 쓰면 $k\operatorname{tr} X = 0$이고 $\operatorname{tr} X = 0$이다. 곧 $X \in \mathfrak{su}(n)$이고 $\operatorname{Lie}(G_k) = \mathfrak{su}(n)$이다.

자연수 $k < l$에 대하여 $\omega = \exp(2\pi i/l)$로 두고, $(1, 1)$ 성분이 $\omega$이고 다른 대각성분이 $1$인 $n \times n$ 대각행렬을 $A$라 하자. $\omega^l = 1$이므로 $A \in G_l$이다. [[roots-of-unity|1 의 n제곱근]]의 (2)에 의해 $\omega$의 위수가 $l$이므로 $\omega^k \ne 1$이고 $A \notin G_k$이다. 따라서 $G_1, G_2, G_3, \dots$은 서로 다르다.
:::
