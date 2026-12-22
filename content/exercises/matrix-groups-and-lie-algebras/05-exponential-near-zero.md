---
written_by: Claude
status: reviewed
sources:
  - ref: gorodnik-lie-groups
    loc: "1절, Corollary 1.9 (ii) (p.7) — 문제 '곱하는 순서를 바꾼 차이의 크기'와 관련된 발상(출처는 두 지수와 그 역행렬을 섞은 곱의 거듭제곱의 극한으로 [A, B] 의 지수를 얻고, 이 문제는 순서만 바꾼 두 곱의 차를 어림한다)"
added: 2026-12-22
---

:::exercise[대각성분이 i인 2 × 2 행렬의 지수]
$X = \begin{pmatrix} i & 1 \\ 0 & i \end{pmatrix}$이라 하자.

1. 모든 실수 $t$에서 $\exp(tX)$를 구하고, 그 행렬식을 $\operatorname{tr}(tX)$로 구한 값과 견주어라.
2. $\exp(tX)$의 성분의 허수부가 모두 $0$인 실수 $t$를 모두 구하여라.
3. $\exp(tX)$가 유니터리 행렬인 실수 $t$를 모두 구하여라.
:::

:::solution
"지수의 ($n$)"은 [[matrix-exponential|행렬 지수]]의 번호이고, "법칙의 ($n$)"은 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 번호이다.

**1.** $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$으로 두면 $X = iI_2 + N$이고 $N^2 = O$이다. $itI_2$는 모든 행렬과 교환하므로 법칙의 (1), 지수의 (6)과 (8)에 의해

$$
\begin{aligned}
\exp(tX) &= \exp(itI_2)\exp(tN) \\
&= \exp(it)(I_2 + tN) \\
&= \exp(it)\begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$

이다. 이 행렬의 행렬식은 $\exp(it)^2 = \exp(2it)$이고, $\operatorname{tr}(tX) = 2it$이므로 법칙의 (4)가 주는 값 $\exp(2it)$와 같다.

**2.** 대각성분은 $\exp(it) = \cos t + i\sin t$이고([[cosine-and-sine|코사인과 사인]]의 (1)) $(1, 2)$ 성분은 $t\exp(it)$이다. 대각성분의 허수부가 $0$인 것은 정확히 $\sin t = 0$일 때이고, 이때 $(1, 2)$ 성분의 허수부 $t\sin t$도 $0$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 구하는 $t$는 $k\pi$($k$는 정수) 전체이다. 그때 $\exp(tX)$의 성분은 $(-1)^k$와 $(-1)^k k\pi$와 $0$이다.

**3.** $|\exp(it)| = 1$이므로 $\lVert \exp(tX) \rVert_F^2 = 1 + t^2 + 1 = 2 + t^2$이다. 유니터리 행렬이면 [[special-unitary-group|유니터리 군과 특수 유니터리 군]]의 (1)에 의해 이 값이 $2$이므로 $t = 0$이다. $t = 0$이면 $\exp(O) = I_2$는 유니터리 행렬이다. 따라서 $t = 0$뿐이다.
:::

:::exercise[작은 회전의 국소 로그]
실수 $\theta$에 대하여 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, $R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$이라 하자.

1. $\lVert R(\theta) - I_2 \rVert_F = 2\sqrt{2}\,\bigl|\sin\tfrac{\theta}{2}\bigr|$임을 보여라.
2. $|\theta| \le \tfrac{1}{11}$이면 $\mathsf{L}_2(R(\theta)) = \theta J$임을 보여라.
3. $\theta = 2\pi + \tfrac{1}{11}$일 때 $\mathsf{L}_2(R(\theta))$를 구하여라. 이것은 $\theta J$와 같은가?
:::

:::solution
"로그의 ($n$)"은 [[local-matrix-logarithm|단위행렬 근처의 국소 로그]]의 번호이다.

**1.** 성분의 제곱을 더하고 [[cosine-and-sine|코사인과 사인]]의 (4)와 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)을 쓰면

$$
\begin{aligned}
&\lVert R(\theta) - I_2 \rVert_F^2 \\
&\quad = 2(\cos\theta - 1)^2 + 2(\sin\theta)^2 \\
&\quad = 4 - 4\cos\theta = 8\bigl(\sin\tfrac{\theta}{2}\bigr)^2
\end{aligned}
$$

이다. 양쪽의 제곱근을 취한다.

**2.** 먼저 모든 $\theta$에서 $R(\theta) = \exp(\theta J)$임을 본다. [[rotation-group|직교군과 회전군]]의 (4)의 (i)에 의해, $\exp(i\theta)$를 $R(\theta)$로 보내는 함수는 $\mathbb{T}$에서 $\operatorname{SO}(2)$로의 군 준동형이다. $\exp(i(\theta + \varphi)) = \exp(i\theta)\exp(i\varphi)$이므로 $R(\theta + \varphi) = R(\theta)R(\varphi)$이다. $\cos$, $\sin$은 연속이므로 $R$은 한 매개변수 부분군이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $R'(0) = J$이고, [[one-parameter-subgroup|한 매개변수 부분군]]의 (2)에 의해 모든 $\theta$에서 $R(\theta) = \exp(\theta J)$이다.

이제 $|\theta| \le \tfrac{1}{11}$이라 하자. $\lVert \theta J \rVert_F = \sqrt{2}\,|\theta| \le \tfrac{\sqrt{2}}{11}$이다. $49 \cdot 2 = 98 < 121$이므로 이 값은 $\tfrac{1}{7}$보다 작다. 로그의 (4)에 의해 $\mathsf{L}_2(R(\theta)) = \mathsf{L}_2(\exp(\theta J)) = \theta J$이다.

**3.** $R(2\pi + \tfrac{1}{11}) = R(\tfrac{1}{11})$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)) 2에 의해 $\mathsf{L}_2(R(\theta)) = \tfrac{1}{11}J$이다. $\theta J$와 같지 않다. 2의 앞부분에 의해 $\theta J$도 지수가 $R(\theta)$인 행렬이지만 노름이 $\tfrac{1}{3}$보다 커서, 로그의 (1)이 고르는 행렬이 아니다.
:::

:::exercise[파스칼 삼각형의 수로 만든 행렬의 로그와 거듭제곱]
$$
P = \begin{pmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$
이고 $B = P - I_4$라 하자.

1. $\lVert B \rVert_F$를 구하여라. 그런데도 [[matrix-logarithm-series|행렬 로그의 급수]]를 $B$에 쓸 수 있는 까닭을 말하고, $\exp(S) = P$인 실행렬 $S$를 하나 구하여라.
2. 1의 $S$에 대하여 $\exp(tS)$를 모든 실수 $t$에서 구하여라.
3. $C^2 = P$인 실행렬 $C$를 하나 적고, $P^{-1}$을 적어라.
:::

:::solution
"지수의 ($n$)"은 [[matrix-exponential|행렬 지수]]의 번호이고, "법칙의 ($n$)"은 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 번호이다.

**1.** $\lVert B \rVert_F^2 = 1 + 1 + 1 + 4 + 9 + 9 = 25$이므로 $\lVert B \rVert_F = 5$이고 행렬 로그의 급수의 가정 (가)는 성립하지 않는다. 그러나

$$
\begin{gathered}
B^2 = \begin{pmatrix} 0 & 0 & 2 & 6 \\ 0 & 0 & 0 & 6 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}, \\
B^3 = \begin{pmatrix} 0 & 0 & 0 & 6 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}
\end{gathered}
$$

이고 $B^4 = O$이므로 가정 (나)가 성립한다. 행렬의 로그 급수의 (1)과 (2)에 의해

$$
\begin{aligned}
S &= B - \tfrac{1}{2}B^2 + \tfrac{1}{3}B^3 \\
&= \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 3 \\ 0 & 0 & 0 & 0 \end{pmatrix}
\end{aligned}
$$

으로 두면 $\exp(S) = P$이다. 예컨대 $(1, 4)$ 성분은 $1 - 3 + 2 = 0$이다.

**2.** $S^2$은 $(1, 3)$ 성분이 $2$, $(2, 4)$ 성분이 $6$이고 나머지가 $0$이다. $S^3$은 $(1, 4)$ 성분만 $6$이고 나머지가 $0$이며 $S^4 = O$이다. 지수의 (8)에 의해

$$
\begin{aligned}
\exp(tS) &= I_4 + tS + \tfrac{t^2}{2}S^2 + \tfrac{t^3}{6}S^3 \\
&= \begin{pmatrix} 1 & t & t^2 & t^3 \\ 0 & 1 & 2t & 3t^2 \\ 0 & 0 & 1 & 3t \\ 0 & 0 & 0 & 1 \end{pmatrix}
\end{aligned}
$$

이다. $t = 1$이면 $P$이다.

**3.** 법칙의 (2)에 의해 $\exp(\tfrac{1}{2}S)^2 = \exp(S) = P$이고 $P^{-1} = \exp(-S)$이다. 따라서

$$
\begin{gathered}
C = \begin{pmatrix} 1 & \frac{1}{2} & \frac{1}{4} & \frac{1}{8} \\ 0 & 1 & 1 & \frac{3}{4} \\ 0 & 0 & 1 & \frac{3}{2} \\ 0 & 0 & 0 & 1 \end{pmatrix}, \\
P^{-1} = \begin{pmatrix} 1 & -1 & 1 & -1 \\ 0 & 1 & -2 & 3 \\ 0 & 0 & 1 & -3 \\ 0 & 0 & 0 & 1 \end{pmatrix}
\end{gathered}
$$

이다.
:::

:::exercise[거듭제곱이 모두 단위행렬 가까이에 있는 행렬]
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이다.

1. $A \in GL_n(F)$이고 모든 자연수 $k$에서 $\lVert A^k - I_n \rVert_F \le \tfrac{1}{12}$이면 $A = I_n$임을 보여라.
2. $G$가 $GL_n(F)$의 부분군이고 모든 $A \in G$에서 $\lVert A - I_n \rVert_F \le \tfrac{1}{12}$이면 $G = \{I_n\}$임을 보여라.
3. 2의 $\tfrac{1}{12}$을 $2$로 바꾸면 결론이 틀린다는 것을 모든 $n$에서 예를 들어 보여라.
:::

:::solution
"로그의 ($n$)"은 [[local-matrix-logarithm|단위행렬 근처의 국소 로그]]의 번호이다.

**1.** $X = \mathsf{L}_n(A)$로 두자. $0$ 이상인 모든 정수 $j$에서

$$
\begin{gathered}
\exp(2^jX) = A^{2^j}, \\
\lVert 2^jX \rVert_F \le \tfrac{1}{6}
\end{gathered}
$$

임을 $j$에 대한 귀납법으로 보인다. $j = 0$이면 로그의 (1)과 (2)에 의해 $\exp(X) = A$이고 $\lVert X \rVert_F \le 2 \cdot \tfrac{1}{12} = \tfrac{1}{6}$이다.

$j$에서 성립한다고 하자. [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (2)에 의해 $\exp(2^{j+1}X) = \exp(2^jX)^2 = A^{2^{j+1}}$이고, $\lVert 2^{j+1}X \rVert_F \le \tfrac{1}{3}$이다. $A^{2^{j+1}}$과 $I_n$의 거리는 $\tfrac{1}{12}$ 이하이므로, 로그의 (1)의 유일성에 의해 $2^{j+1}X = \mathsf{L}_n(A^{2^{j+1}})$이다. 로그의 (2)를 다시 쓰면 $\lVert 2^{j+1}X \rVert_F \le 2 \cdot \tfrac{1}{12} = \tfrac{1}{6}$이다.

따라서 모든 자연수 $j$에서 $2^j\lVert X \rVert_F \le \tfrac{1}{6}$이다. [[bernoulli-inequality|베르누이 부등식]]에 의해 $2^j \ge 1 + j$이므로 $j\lVert X \rVert_F \le \tfrac{1}{6}$이다. $\lVert X \rVert_F > 0$이라면 [[archimedean-property|아르키메데스 성질]]의 (2)에 어긋난다. 따라서 $X = O$이고 $A = \exp(O) = I_n$이다.

**2.** $A \in G$이면 모든 자연수 $k$에서 $A^k \in G$이므로 $\lVert A^k - I_n \rVert_F \le \tfrac{1}{12}$이다. 1에 의해 $A = I_n$이다.

**3.** $D$를 $(1, 1)$ 성분이 $-1$이고 다른 대각성분이 모두 $1$인 $n \times n$ 대각행렬이라 하자($n = 1$이면 $D = (-1)$). $D^2 = I_n$이므로 $\{I_n, D\}$는 $GL_n(F)$의 부분군이고, $\lVert D - I_n \rVert_F = 2$이다. 그러나 $\{I_n, D\} \ne \{I_n\}$이다.
:::

:::exercise[곱하는 순서를 바꾼 차이의 크기]
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $X, Y \in M_{n \times n}(F)$이며 $s = \lVert X \rVert_F + \lVert Y \rVert_F$라 하자. 실수 $t$에 대하여
$$
\begin{aligned}
D(t) &= \exp(tX)\exp(tY) \\
&\quad - \exp(tY)\exp(tX)
\end{aligned}
$$
로 둔다.

1. $|t| \le 1$이면
   $$
   \begin{aligned}
   &\lVert D(t) - t^2(XY - YX) \rVert_F \\
   &\quad \le \tfrac{1}{4}|t|^3 s^3\exp(s)
   \end{aligned}
   $$
   임을 보여라.
2. $m$번째 항이 $m^2 D(\tfrac{1}{m})$인 수열의 극한을 구하여라.
3. $\delta > 0$이고 $0 < t < \delta$인 모든 $t$에서 $\exp(tX)$와 $\exp(tY)$가 교환하면, $\exp(X + Y) = \exp(X)\exp(Y)$임을 보여라.
:::

:::solution
**1.** $a = \lVert X \rVert_F$, $b = \lVert Y \rVert_F$로 두고

$$
\begin{gathered}
U = \exp(tX) - I_n, \quad U_2 = U - tX, \\
V = \exp(tY) - I_n, \quad V_2 = V - tY
\end{gathered}
$$

로 쓰자. $\lVert tX \rVert_F = |t|a \le a$이므로 [[exponential-estimates|행렬 지수의 어림]]의 (3)에 의해

$$
\begin{aligned}
\lVert V \rVert_F &\le |t|b\exp(b), \\
\lVert U_2 \rVert_F &\le \tfrac{1}{2}t^2a^2\exp(a), \\
\lVert V_2 \rVert_F &\le \tfrac{1}{2}t^2b^2\exp(b)
\end{aligned}
$$

이다. $UV - t^2XY = tXV_2 + U_2V$이므로

$$
\begin{aligned}
&\lVert UV - t^2XY \rVert_F \\
&\quad \le \tfrac{1}{2}|t|^3ab^2\exp(b) \\
&\qquad + \tfrac{1}{2}|t|^3a^2b\exp(a)\exp(b) \\
&\quad \le \tfrac{1}{2}|t|^3ab(a + b)\exp(s)
\end{aligned}
$$

이다. $4ab = (a + b)^2 - (a - b)^2 \le s^2$이므로 마지막 값은 $\tfrac{1}{8}|t|^3s^3\exp(s)$ 이하이다. $X$와 $Y$의 자리를 바꾸면 $\lVert VU - t^2YX \rVert_F$도 이 값 이하이다.

$\exp(tX)\exp(tY) = I_n + U + V + UV$이고 $\exp(tY)\exp(tX) = I_n + U + V + VU$이므로 $D(t) = UV - VU$이다. 두 어림을 더하면 1을 얻는다.

**2.** 1에 $t = \tfrac{1}{m}$을 넣고 $m^2$을 곱하면

$$
\begin{aligned}
&\bigl\lVert m^2D(\tfrac{1}{m}) - (XY - YX) \bigr\rVert_F \\
&\quad \le \frac{s^3\exp(s)}{4m}
\end{aligned}
$$

이다. 오른쪽은 $0$으로 수렴하므로 극한은 $XY - YX$이다. $XY = YX$이면 모든 항이 $O$이고 극한도 $O$이다.

**3.** [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 어떤 번호부터는 $\tfrac{1}{m} < \delta$이고 $m^2D(\tfrac{1}{m}) = O$이다. 2에 의해 $XY - YX = O$이고, [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (1)에 의해 $\exp(X + Y) = \exp(X)\exp(Y)$이다.
:::

:::exercise[값이 대칭행렬인 한 매개변수 부분군]
$n$은 자연수이고 $\gamma$는 $GL_n(\mathbb{R})$의 한 매개변수 부분군이며 $X = \gamma'(0)$이라 하자.

1. 모든 실수 $t$에서 $\gamma(t)$가 대칭행렬인 것은 정확히 $X$가 대칭행렬일 때임을 보여라. 이때 모든 $\gamma(t)$가 양의 정부호임을 보여라.
2. $\exp(X)$는 대칭행렬이지만 $X$는 대칭행렬이 아닌 $2 \times 2$ 실행렬 $X$를 하나 찾아라.
3. $\exp(X) = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$인 $2 \times 2$ 대칭행렬 $X$를 하나 구하여라.
:::

:::solution
"법칙의 ($n$)"은 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 번호이다.

**1.** [[one-parameter-subgroup|한 매개변수 부분군]]의 (2)에 의해 모든 $t$에서 $\gamma(t) = \exp(tX)$이다. 법칙의 (3)에 의해 $\gamma(t)^T = \exp(tX^T)$이다. $X^T = X$이면 $\gamma(t)^T = \gamma(t)$이다. 거꾸로 모든 $t$에서 $\exp(tX^T) = \exp(tX)$이면 법칙의 (7)에 의해 $X^T = X$이다.

이제 $X^T = X$라 하고 $C = \gamma(\tfrac{t}{2})$로 두자. $C$는 대칭이고 가역이며 $\gamma(t) = C^2 = C^TC$이다. $x \in \mathbb{R}^n$이고 $x \ne 0$이면 $Cx \ne 0$이므로 $\langle \gamma(t)x, x \rangle = \langle Cx, Cx \rangle > 0$이다. 따라서 $\gamma(t)$는 [[positive-definite-matrix|양의 정부호]]이다.

**2.** $X = \begin{pmatrix} 0 & -\pi \\ \pi & 0 \end{pmatrix}$은 대칭행렬이 아니다. 앞 문제 '작은 회전의 국소 로그'의 2의 풀이 앞부분에 의해 $\exp(X) = \begin{pmatrix} \cos\pi & -\sin\pi \\ \sin\pi & \cos\pi \end{pmatrix} = -I_2$이고 이것은 대칭행렬이다. $-I_2$는 양의 정부호가 아니므로, 1에 의해 이 행렬은 대칭행렬의 지수로는 쓸 수 없다.

**3.** $Q = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$이면 $Q^2 = 2I_2$이므로 $Q^{-1} = \tfrac{1}{2}Q$이고

$$
\begin{aligned}
&Q\begin{pmatrix} p & 0 \\ 0 & q \end{pmatrix}Q^{-1} \\
&\quad = \frac{1}{2}\begin{pmatrix} p + q & p - q \\ p - q & p + q \end{pmatrix}
\end{aligned}
$$

이다. $p = 3$, $q = 1$이면 오른쪽은 $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$이다. 대각행렬의 거듭제곱은 대각성분을 저마다 거듭제곱한 것이므로 $\exp(\operatorname{diag}(\ln 3, 0)) = \operatorname{diag}(3, 1)$이다. [[matrix-exponential|행렬 지수]]의 (7)에 의해

$$
\begin{aligned}
X &= Q\operatorname{diag}(\ln 3, 0)Q^{-1} \\
&= \frac{\ln 3}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}
\end{aligned}
$$

의 지수는 $Q\operatorname{diag}(3, 1)Q^{-1} = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$이고, $X$는 대칭행렬이다.
:::
