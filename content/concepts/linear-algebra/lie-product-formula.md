---
title: 리 곱 공식
title_en: The Lie Product Formula
aliases: [리 곱 공식의 오차 어림, 트로터 곱 공식의 행렬판, Lie product formula]
kind: theorem
field: linear-algebra
msc: ["15A16", "22E15"]
level: undergrad
summary: 정사각행렬 X, Y 가 교환하지 않아도 exp(X/m)exp(Y/m) 의 m제곱은 m 이 커질 때 exp(X + Y) 로 수렴한다. X 와 Y 의 노름의 합이 s 이면 그 오차는 s²exp(s)/m 이하이다.
requires: [absolute-value, matrix-over-a-ring, matrix-product-over-a-ring, convergence-in-metric-spaces, archimedean-property, exponential-function, laws-of-exponential-function, matrix-exponential, matrix-space-metric, complex-matrix-exponential-laws, exponential-estimates]
proof: full
sources:
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 4절 Further Properties of the Matrix Exponential, Theorem 3.9 (Lie Product Formula)와 증명 (p.34); 10절 Exercises, Exercise 3 (p.51)"
    checked: original
    note: "출처 Theorem 3.9 는 복소 행렬에 대하여 극한 등식을 진술하고, e^{X/m}e^{Y/m} 의 로그를 잡아 m 배한 것이 X + Y 로 수렴한다는 것과 지수의 연속으로 증명한다. 이 항목은 로그를 쓰지 않고 두 m제곱의 차를 한 인수씩 바꾸는 귀납법으로 어림해, 모든 m 에서 성립하는 오차를 함께 얻는다. 출처 Exercise 3 은 ‖e^{(X+Y)/m} − e^{X/m}e^{Y/m}‖ ≤ C/m² 인 상수 C 가 있음을 보이라 한다. 이 항목의 (1)을 X/m, Y/m 에 쓴 것이 C = s²exp(s) 인 꼴이다. 출처는 이 정리를 무한차원 힐베르트 공간의 비유계 작용소로 넓힌 것이 Trotter product formula 라고 적는다."
  - ref: gorodnik-lie-groups
    loc: "1.2절 Lie algebras, Corollary 1.9 의 (i)과 증명 (p.7)"
    checked: original
    note: "출처는 실행렬에 대하여 같은 극한을 진술하고, 두 지수의 곱의 로그의 이차 어림(Lemma 1.8)에서 얻는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이며 $X, Y \in M_{n \times n}(F)$이다. 행렬과 $M_{n \times n}(F)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것, 노름 $\lVert \cdot \rVert_F$와 거리는 [[matrix-space-metric|행렬 공간의 노름과 거리]], 거듭제곱과 행렬 지수 $\exp$는 [[matrix-exponential|행렬 지수]], 실수의 지수함수 $\exp$는 [[exponential-function|지수함수]], 거리공간에서의 수열의 수렴은 [[convergence-in-metric-spaces|거리공간의 수렴과 해석학 입문의 수렴]]의 것이다. 자연수 $m$에 대하여 $\frac{1}{m}X$를 $X/m$으로 쓴다. $s = \lVert X \rVert_F + \lVert Y \rVert_F$라 하자.

1. (한 번 곱할 때의 오차)
   $$
   \begin{aligned}
   &\lVert \exp(X)\exp(Y) \\
   &\qquad - \exp(X + Y) \rVert_F \\
   &\quad \le s^2\exp(s)
   \end{aligned}
   $$
   이다.
2. (나누어 곱할 때의 오차) 모든 자연수 $m$에서
   $$
   \begin{aligned}
   &\bigl\lVert \bigl(\exp(X/m)\exp(Y/m)\bigr)^m \\
   &\qquad - \exp(X + Y) \bigr\rVert_F \\
   &\quad \le \frac{s^2\exp(s)}{m}
   \end{aligned}
   $$
   이다. $t$가 실수이면 $X$, $Y$를 $tX$, $tY$로 바꾼 왼쪽은 $\frac{1}{m}t^2s^2\exp(|t|s)$ 이하이다.
3. (**리 곱 공식**, Lie product formula) $m$번째 항이 $\bigl(\exp(X/m)\exp(Y/m)\bigr)^m$인 $M_{n \times n}(F)$의 수열은 $\exp(X + Y)$로 수렴한다. 곧
   $$
   \begin{aligned}
   &\lim_{m \to \infty} \bigl(\exp(X/m)\exp(Y/m)\bigr)^m \\
   &\quad = \exp(X + Y)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $n$ be a natural number and let $X, Y \in M_{n \times n}(F)$. Matrices and $M_{n \times n}(F)$ are those of the entry on matrices over a ring, the norm $\lVert \cdot \rVert_F$ and the distance those of the entry on the metric on spaces of matrices, powers and the matrix exponential $\exp$ those of the entry on the matrix exponential, the real function $\exp$ that of the entry on the exponential function, and convergence of sequences in a metric space that of its entry. For a natural number $m$ we write $X/m$ for $\frac{1}{m}X$. Put $s = \lVert X \rVert_F + \lVert Y \rVert_F$.

1. (Error of a single product)
   $$
   \begin{aligned}
   &\lVert \exp(X)\exp(Y) \\
   &\qquad - \exp(X + Y) \rVert_F \\
   &\quad \le s^2\exp(s).
   \end{aligned}
   $$
2. (Error when multiplying in small steps) For every natural number $m$
   $$
   \begin{aligned}
   &\bigl\lVert \bigl(\exp(X/m)\exp(Y/m)\bigr)^m \\
   &\qquad - \exp(X + Y) \bigr\rVert_F \\
   &\quad \le \frac{s^2\exp(s)}{m}.
   \end{aligned}
   $$
   If $t$ is a real number, then the left-hand side with $X$, $Y$ replaced by $tX$, $tY$ is at most $\frac{1}{m}t^2s^2\exp(|t|s)$.
3. (**Lie product formula**) The sequence in $M_{n \times n}(F)$ whose $m$-th term is $\bigl(\exp(X/m)\exp(Y/m)\bigr)^m$ converges to $\exp(X + Y)$. That is,
   $$
   \begin{aligned}
   &\lim_{m \to \infty} \bigl(\exp(X/m)\exp(Y/m)\bigr)^m \\
   &\quad = \exp(X + Y).
   \end{aligned}
   $$
:::

## 직관

앞으로 걸으면서 동시에 몸을 돌리면 둥근 길을 걷게 됩니다. 한 번에 한 가지만 할 수 있는 장난감 로봇이라면, 조금 가고 조금 돌기를 번갈아 하는 것으로 흉내 낼 수 있습니다. 한참 간 다음 한꺼번에 돌면 다른 곳에 서게 되지만, 번갈아 하는 간격을 줄일수록 둥근 길에 가까워집니다. $\exp(X/m)\exp(Y/m)$을 $m$번 되풀이하는 것이 바로 그 일입니다.

$X$와 $Y$가 교환하지 않으면 $\exp(X)\exp(Y)$와 $\exp(X + Y)$는 보통 다릅니다. 그 차는 (1)이 말하듯 크기의 제곱 정도입니다. $X$와 $Y$를 $m$으로 나누면 한 번의 오차는 $\frac{1}{m^2}$ 정도로 줄고, 이런 오차가 $m$번 쌓여도 전체는 $\frac{1}{m}$ 정도입니다. 일차의 오차만 있었다면 $m$번 쌓여 사라지지 않았을 것이므로, 오차가 이차라는 것이 핵심입니다.

## 증명

:::idea
(1)은 $\exp(X)$, $\exp(Y)$, $\exp(X + Y)$를 일차까지 펼치고 나머지를 어림한다. (2)는 $P = \exp(X/m)\exp(Y/m)$과 $Q = \exp((X + Y)/m)$에 대하여 $P^m - Q^m$을 $P - Q$로 어림한다.
:::

:::hint
$P^{k+1} - Q^{k+1} = P(P^k - Q^k) + (P - Q)Q^k$이다.
:::

:::proof
$a = \lVert X \rVert_F$, $b = \lVert Y \rVert_F$라 하자. $s = a + b$이고 $\lVert X + Y \rVert_F \le s$이다. 실수의 지수함수는 순증가하고 $\exp(a)\exp(b) = \exp(s)$이다.

**(1)** $Z$가 $X$, $Y$, $X + Y$ 가운데 하나일 때 $R_Z = \exp(Z) - I_n - Z$라 하자. [[exponential-estimates|행렬 지수의 어림]]의 (3)에 의해
$$
\begin{gathered}
\lVert R_X \rVert_F \le \tfrac{1}{2}a^2\exp(a), \\
\lVert R_Y \rVert_F \le \tfrac{1}{2}b^2\exp(b), \\
\lVert R_{X+Y} \rVert_F \le \tfrac{1}{2}s^2\exp(s)
\end{gathered}
$$
이다. $\exp(X)\exp(Y) = \exp(Y) + X\exp(Y) + R_X\exp(Y)$이고 처음 두 항의 $\exp(Y)$를 $I_n + Y + R_Y$로 바꾸면
$$
\begin{aligned}
&\exp(X)\exp(Y) - \exp(X + Y) \\
&\quad = XY + R_Y + XR_Y \\
&\qquad + R_X\exp(Y) - R_{X+Y}
\end{aligned}
$$
이다. 그 항목의 (2)에 의해 $\lVert R_X\exp(Y) \rVert_F \le \frac{1}{2}a^2\exp(a)\exp(b)$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $1 + a \le \exp(a)$이므로 $\lVert R_Y \rVert_F + \lVert XR_Y \rVert_F \le \frac{1}{2}b^2(1 + a)\exp(b) \le \frac{1}{2}b^2\exp(s)$이다. $1 \le \exp(s)$이므로 전체의 노름은
$$
\begin{aligned}
&\bigl(ab + \tfrac{1}{2}b^2 + \tfrac{1}{2}a^2 + \tfrac{1}{2}s^2\bigr)\exp(s) \\
&\quad = s^2\exp(s)
\end{aligned}
$$
이하이다.

**(2)** $P = \exp(X/m)\exp(Y/m)$, $Q = \exp((X + Y)/m)$, $h = s/m$이라 하자. (1)을 $X/m$, $Y/m$에 쓰면 $\lVert P - Q \rVert_F \le h^2\exp(h)$이다. $C \in M_{n \times n}(F)$이고 $k$가 $0$ 이상인 정수이면, 행렬 지수의 어림의 (2)를 두 번 써서 $\lVert PC \rVert_F \le \exp(h)\lVert C \rVert_F$이고, [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (2)에 의해 $Q^k = \exp(\frac{k}{m}(X + Y))$이므로 $\lVert CQ^k \rVert_F \le \exp(kh)\lVert C \rVert_F$이다.

모든 자연수 $k$에서
$$
\begin{aligned}
&\lVert P^k - Q^k \rVert_F \\
&\quad \le k\exp((k - 1)h)\lVert P - Q \rVert_F
\end{aligned}
$$
임을 귀납법으로 보인다. $k = 1$이면 등호이다. $k$에서 성립하면
$$
\begin{aligned}
&P^{k+1} - Q^{k+1} \\
&\quad = P(P^k - Q^k) + (P - Q)Q^k
\end{aligned}
$$
의 노름은 $\exp(h)k\exp((k - 1)h)\lVert P - Q \rVert_F + \exp(kh)\lVert P - Q \rVert_F = (k + 1)\exp(kh)\lVert P - Q \rVert_F$ 이하이다.

$k = m$으로 두면 $Q^m = \exp(X + Y)$이고
$$
\begin{aligned}
&\lVert P^m - Q^m \rVert_F \\
&\quad \le m\exp((m - 1)h)h^2\exp(h) \\
&\quad = mh^2\exp(mh) = \frac{s^2\exp(s)}{m}
\end{aligned}
$$
이다. $tX$, $tY$의 노름의 합은 $|t|s$이므로 마지막 문장은 $s$를 $|t|s$로 바꾼 것이다.

**(3)** $s^2\exp(s)$는 $m$과 상관없는 수이다. $\varepsilon > 0$이면 [[archimedean-property|아르키메데스 성질]]에 의해 $s^2\exp(s) < \varepsilon m_0$인 자연수 $m_0$이 있고, $m \ge m_0$이면 (2)의 오른쪽은 $\varepsilon$보다 작다.
:::

## 예시와 반례

:::example[두 삼각행렬을 번갈아 곱하기]
$X = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $Y = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$이면 $X^2 = Y^2 = O$이므로 [[matrix-exponential|행렬 지수]]의 (8)에 의해
$$
\begin{aligned}
&\exp(X/m)\exp(Y/m) \\
&\quad = \begin{pmatrix} 1 & \frac{1}{m} \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ \frac{1}{m} & 1 \end{pmatrix} \\
&\quad = \begin{pmatrix} 1 + \frac{1}{m^2} & \frac{1}{m} \\ \frac{1}{m} & 1 \end{pmatrix}
\end{aligned}
$$
입니다. 한편 $Q = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$에 대하여 $X + Y = Q\operatorname{diag}(1, -1)Q^{-1}$이므로 $e = \exp(1)$로 쓰면
$$
\begin{aligned}
&\exp(X + Y) \\
&\quad = \frac{1}{2}\begin{pmatrix} e + e^{-1} & e - e^{-1} \\ e - e^{-1} & e + e^{-1} \end{pmatrix}
\end{aligned}
$$
입니다. (3)은 앞 행렬의 $m$제곱이 이 행렬로 수렴한다는 것이고, $s = 2$이므로 (2)에 의해 그 차의 노름은 $\frac{4\exp(2)}{m}$ 이하입니다.
:::

:::counterexample[나누지 않고 한 번만 곱한 두 지수]
위의 $X$, $Y$에서 $m = 1$이면 $\exp(X)\exp(Y) = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$입니다. $\exp(X + Y)$는 두 대각성분이 서로 같으므로 둘은 다릅니다. (3)의 등식은 극한에서의 말이고, 정해진 $m$에서 두 쪽이 같다는 말이 아닙니다.
:::

## 확인 질문

:::check[$XY = YX$이면 (3)의 수열은 어떤 수열인가?]
모든 항이 $\exp(X + Y)$인 상수 수열입니다. $X/m$과 $Y/m$도 교환하므로 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (1)에 의해 두 지수의 곱이 $\exp((X + Y)/m)$이고, 그 항목의 (2)에 의해 그 $m$제곱이 $\exp(X + Y)$입니다.
:::

:::check[예시의 $X$, $Y$에서 오차의 노름이 $\frac{1}{100}$ 이하가 되려면 $m$이 얼마이면 충분한가?]
$m \ge 6400$이면 충분합니다. [[exponential-estimates|행렬 지수의 어림]]의 (5)에 의해 $\exp(\frac{1}{2}) \le 2$이므로 $\exp(2) \le 2^4 = 16$이고, 오차는 $\frac{4 \cdot 16}{m} = \frac{64}{m}$ 이하입니다. 필요한 가장 작은 $m$을 구한 것은 아닙니다.
:::
