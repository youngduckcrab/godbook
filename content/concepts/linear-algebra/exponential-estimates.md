---
title: 행렬 지수의 어림
title_en: Estimates for the Matrix Exponential
aliases: [행렬 급수의 노름, 행렬 지수의 연속, 행렬 지수와 부분합의 차, estimates for the matrix exponential]
kind: lemma
field: linear-algebra
msc: ["15A16", "15A60"]
level: undergrad
summary: 프로베니우스 노름으로 exp(X) 와 I, I + X, I + X + X²/2 의 차를 노름 a 에 관한 a·exp(a), a²exp(a)/2, a³exp(a)/6 으로 어림하고, 노름이 M 이하인 X, Y 에 대하여 exp(X) 와 exp(Y) 의 차를 exp(M) 과 X − Y 의 노름의 곱으로 어림한다.
requires: [absolute-value, modulus-of-complex-number, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, series-indexed-from-zero, complex-series, absolute-convergence-of-complex-series, factorial-from-zero, exponential-function, exponential-power-series, laws-of-exponential-function, matrix-exponential, matrix-space-metric, complex-matrix-exponential-laws]
proof: full
sources:
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 1절 The Matrix Exponential, Proposition 3.1 과 증명 (p.27–28), Proposition 3.3 의 6 (p.28); 2절 Computing the Exponential of a Matrix, 2.1소절의 예, 2.2소절 (p.30)"
    checked: original
    note: "출처는 연산자 노름(‖Ax‖/‖x‖ 의 상한)을 쓴다. Proposition 3.1 의 증명은 ‖X^m‖ ≤ ‖X‖^m 으로 절대수렴을 보이고, 부분합이 유계인 집합 위에서 고르게 수렴한다는 것으로 e^X 의 연속을 얻는다. 이 항목은 프로베니우스 노름을 쓰고, 연속은 두 값의 차의 어림 (4)에서 얻는다. 출처 Proposition 3.3 의 6 은 ‖e^X‖ ≤ e^{‖X‖} 이다. 프로베니우스 노름에서는 이 부등식이 반례 '지수의 노름이 노름의 지수보다 큰 예'에서처럼 깨지므로, 이 항목의 (2)는 exp(X) 에 다른 행렬을 곱한 것의 노름을 어림한다. 예시 '이차식으로 어림한 회전' 의 행렬은 2.1소절의 예 (0 −a; a 0) 에서 a = 1/10 인 것이다. 확인 질문 'N² = O인 n × n 행렬 N에서 (3)의 p = 2인 부등식의 왼쪽은 얼마인가?' 는 2.2소절이 멱영행렬에서 급수가 유한 번에 끝난다고 하는 것과 겹친다."
  - ref: gorodnik-lie-groups
    loc: "1.1절 Lie groups and one-parameter groups (p.4)"
    checked: original
    note: "출처는 이 항목과 같은 프로베니우스 노름을 쓰고, 실수 t 에 대하여 σ_A(t) = I + tA + O(t²) 라고 적는다. 이 항목의 (3)에서 p = 2 인 어림이 상수를 밝힌 꼴이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$, $q$, $r$은 자연수이다. 행렬과 $M_{q \times r}(F)$, 영행렬 $O$, 단위행렬 $I_n$은 [[matrix-over-a-ring|환 위의 행렬]]의 것, $GL_n(F)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이다. 노름 $\lVert \cdot \rVert_F$와 거리는 [[matrix-space-metric|행렬 공간의 노름과 거리]], 거듭제곱과 행렬 지수 $\exp$는 [[matrix-exponential|행렬 지수]], 계승 $m!$은 [[factorial-from-zero|0부터의 계승]], 실수의 지수함수 $\exp$는 [[exponential-function|지수함수]]의 것이다. $0$부터 번호가 붙은 실수 항의 급수와 그 합은 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]], 복소수 항의 급수와 그 합은 [[complex-series|복소 급수]]의 것이다. 실수 $c$의 $0$제곱은 $1$이다.

**행렬의 급수.** $0$ 이상인 정수 $m$마다 $D_m \in M_{q \times r}(F)$가 정해져 있다고 하자. 모든 $j$, $k$에서 $m$에서의 값이 $(D_m)_{j,k}$인 급수가 수렴할 때 행렬의 급수 $\sum_{m=0}^{\infty} D_m$이 **수렴한다**고 하고, 그 합을 $(j, k)$ 성분으로 하는 행렬도 $\sum_{m=0}^{\infty} D_m$으로 쓴다. 따라서 $X \in M_{n \times n}(F)$이면 $\exp(X) = \sum_{m=0}^{\infty} \frac{1}{m!}X^m$이다.

다음이 성립한다. $X, Y \in M_{n \times n}(F)$이고 $a = \lVert X \rVert_F$이다.

1. (급수의 노름) $0$ 이상인 모든 정수 $m$에서 $\lVert D_m \rVert_F \le d_m$인 실수 $d_m$이 있고 $d_m$의 급수가 수렴하면, $\sum_{m=0}^{\infty} D_m$은 수렴하고
   $$
   \Bigl\lVert \sum_{m=0}^{\infty} D_m \Bigr\rVert_F \le \sum_{m=0}^{\infty} d_m
   $$
   이다.
2. (지수를 곱한 행렬) $C \in M_{n \times r}(F)$이고 $C' \in M_{q \times n}(F)$이면
   $$
   \begin{aligned}
   \lVert \exp(X)C \rVert_F &\le \exp(a)\lVert C \rVert_F, \\
   \lVert C'\exp(X) \rVert_F &\le \exp(a)\lVert C' \rVert_F
   \end{aligned}
   $$
   이다.
3. (부분합과의 차) $\lVert \exp(X) - I_n \rVert_F \le \exp(a) - 1$이고, 모든 자연수 $p$에서
   $$
   \begin{aligned}
   &\Bigl\lVert \exp(X) - \sum_{m=0}^{p-1} \frac{1}{m!}X^m \Bigr\rVert_F \\
   &\quad \le \frac{a^p}{p!}\exp(a)
   \end{aligned}
   $$
   이다. 특히 $p = 1, 2, 3$이면
   $$
   \begin{gathered}
   \lVert \exp(X) - I_n \rVert_F \le a\exp(a), \\
   \begin{aligned}
   &\lVert \exp(X) - I_n - X \rVert_F \\
   &\quad \le \tfrac{1}{2}a^2\exp(a),
   \end{aligned} \\
   \begin{aligned}
   &\lVert \exp(X) - I_n - X - \tfrac{1}{2}X^2 \rVert_F \\
   &\quad \le \tfrac{1}{6}a^3\exp(a)
   \end{aligned}
   \end{gathered}
   $$
   이다.
4. (두 값의 차) $M$이 실수이고 $\lVert X \rVert_F \le M$, $\lVert Y \rVert_F \le M$이라 하자.
   - (i) 모든 자연수 $m$에서 $\lVert X^m - Y^m \rVert_F \le mM^{m-1}\lVert X - Y \rVert_F$이다.
   - (ii) $\lVert \exp(X) - \exp(Y) \rVert_F \le \exp(M)\lVert X - Y \rVert_F$이다.
   - (iii) 항등사상과의 차는
     $$
     \begin{aligned}
     &\lVert (\exp(X) - X) \\
     &\qquad - (\exp(Y) - Y) \rVert_F \\
     &\quad \le (\exp(M) - 1) \\
     &\qquad\quad \cdot \lVert X - Y \rVert_F
     \end{aligned}
     $$
     이다.

   특히 $X$에서의 값이 $\exp(X)$인 함수 $M_{n \times n}(F) \to GL_n(F)$는 연속이다.
5. (작은 행렬) $x$가 실수이고 $0 \le x < 1$이면 $\exp(x) \le \frac{1}{1 - x}$이다. 따라서 $\lVert X \rVert_F \le \frac{1}{3}$이고 $\lVert Y \rVert_F \le \frac{1}{3}$이면
   $$
   \begin{aligned}
   &\lVert (\exp(X) - X) \\
   &\qquad - (\exp(Y) - Y) \rVert_F \\
   &\quad \le \tfrac{1}{2}\lVert X - Y \rVert_F
   \end{aligned}
   $$
   이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$, $q$, $r$ be natural numbers. Matrices and $M_{q \times r}(F)$, the zero matrix $O$ and the identity matrix $I_n$ are those of the entry on matrices over a ring, and $GL_n(F)$ is that of the entry on invertible matrices over an integral domain. The norm $\lVert \cdot \rVert_F$ and the distance are those of the entry on the metric on spaces of matrices, powers and the matrix exponential $\exp$ those of the entry on the matrix exponential, the factorial $m!$ that of the entry on factorials from zero, and the real function $\exp$ that of the entry on the exponential function. Series of real terms indexed from $0$ and their sums are those of the entry on sequences indexed from zero, and series of complex terms and their sums those of the entry on complex series. The zeroth power of a real number $c$ is $1$.

**Series of matrices.** Suppose that $D_m \in M_{q \times r}(F)$ is given for every integer $m \ge 0$. When for all $j$, $k$ the series with value $(D_m)_{j,k}$ at $m$ converges, we say that the series of matrices $\sum_{m=0}^{\infty} D_m$ **converges**, and we also write $\sum_{m=0}^{\infty} D_m$ for the matrix whose $(j, k)$ entry is that sum. Thus $\exp(X) = \sum_{m=0}^{\infty} \frac{1}{m!}X^m$ for $X \in M_{n \times n}(F)$.

The following hold. Here $X, Y \in M_{n \times n}(F)$ and $a = \lVert X \rVert_F$.

1. (Norm of a series) If for every integer $m \ge 0$ there is a real number $d_m$ with $\lVert D_m \rVert_F \le d_m$ and the series of the $d_m$ converges, then $\sum_{m=0}^{\infty} D_m$ converges and
   $$
   \Bigl\lVert \sum_{m=0}^{\infty} D_m \Bigr\rVert_F \le \sum_{m=0}^{\infty} d_m.
   $$
2. (A matrix multiplied by an exponential) If $C \in M_{n \times r}(F)$ and $C' \in M_{q \times n}(F)$, then
   $$
   \begin{aligned}
   \lVert \exp(X)C \rVert_F &\le \exp(a)\lVert C \rVert_F, \\
   \lVert C'\exp(X) \rVert_F &\le \exp(a)\lVert C' \rVert_F.
   \end{aligned}
   $$
3. (Difference from a partial sum) We have $\lVert \exp(X) - I_n \rVert_F \le \exp(a) - 1$, and for every natural number $p$
   $$
   \begin{aligned}
   &\Bigl\lVert \exp(X) - \sum_{m=0}^{p-1} \frac{1}{m!}X^m \Bigr\rVert_F \\
   &\quad \le \frac{a^p}{p!}\exp(a).
   \end{aligned}
   $$
   In particular, for $p = 1, 2, 3$,
   $$
   \begin{gathered}
   \lVert \exp(X) - I_n \rVert_F \le a\exp(a), \\
   \begin{aligned}
   &\lVert \exp(X) - I_n - X \rVert_F \\
   &\quad \le \tfrac{1}{2}a^2\exp(a),
   \end{aligned} \\
   \begin{aligned}
   &\lVert \exp(X) - I_n - X - \tfrac{1}{2}X^2 \rVert_F \\
   &\quad \le \tfrac{1}{6}a^3\exp(a).
   \end{aligned}
   \end{gathered}
   $$
4. (Difference of two values) Let $M$ be a real number with $\lVert X \rVert_F \le M$ and $\lVert Y \rVert_F \le M$.
   - (i) For every natural number $m$ we have $\lVert X^m - Y^m \rVert_F \le mM^{m-1}\lVert X - Y \rVert_F$.
   - (ii) $\lVert \exp(X) - \exp(Y) \rVert_F \le \exp(M)\lVert X - Y \rVert_F$.
   - (iii) The difference from the identity map satisfies
     $$
     \begin{aligned}
     &\lVert (\exp(X) - X) \\
     &\qquad - (\exp(Y) - Y) \rVert_F \\
     &\quad \le (\exp(M) - 1) \\
     &\qquad\quad \cdot \lVert X - Y \rVert_F.
     \end{aligned}
     $$

   In particular, the function $M_{n \times n}(F) \to GL_n(F)$ with value $\exp(X)$ at $X$ is continuous.
5. (Small matrices) If $x$ is a real number with $0 \le x < 1$, then $\exp(x) \le \frac{1}{1 - x}$. Hence if $\lVert X \rVert_F \le \frac{1}{3}$ and $\lVert Y \rVert_F \le \frac{1}{3}$, then
   $$
   \begin{aligned}
   &\lVert (\exp(X) - X) \\
   &\qquad - (\exp(Y) - Y) \rVert_F \\
   &\quad \le \tfrac{1}{2}\lVert X - Y \rVert_F.
   \end{aligned}
   $$
:::

## 직관

행렬 지수는 끝없이 이어지는 합입니다. 물건값을 천 원 단위까지만 더하고 나머지 우수리는 다 합쳐도 얼마를 넘지 않는다고 말하는 것처럼, 앞의 몇 항만 계산하고 나머지 전체의 크기에 한도를 매길 수 있으면 실제로 쓸모가 있습니다. (3)이 그 한도입니다. $X$가 작으면 $I_n$과의 차는 $a$ 정도, $I_n + X$와의 차는 $a^2$의 절반 정도, $I_n + X + \frac{1}{2}X^2$과의 차는 $a^3$의 $6$분의 $1$ 정도입니다.

모든 어림은 행렬의 부등식을 수의 급수로 넘기는 한 가지 방법에서 나옵니다. $\lVert X^m \rVert_F \le a^m$이므로 행렬의 급수의 나머지는 수의 급수 $\sum a^m/m!$의 나머지를 넘지 못합니다. $m = 0$인 항만은 조심해야 합니다. $X^0 = I_n$의 노름은 $\sqrt{n}$이어서 $n \ge 2$이면 $a^0 = 1$보다 크기 때문입니다. 그래서 (2)는 $\exp(X)$ 자신의 노름이 아니라 $\exp(X)C$의 노름을 말하고, (3)은 $m = 0$인 항을 빼고 시작합니다.

(4)의 (iii)은 $\exp$에서 $X$를 뺀 나머지가 $X$를 조금 바꿀 때 얼마나 바뀌는지를 말합니다. $M$이 작으면 $\exp(M) - 1$도 작으므로, 원점 근처에서 $\exp$는 $X$에 $I_n$을 더하는 것과 조금만 다르게 움직입니다. (5)는 그 비율이 절반 이하가 되는 범위를 하나 정해 둔 것입니다.

## 증명

:::idea
(1)은 부분합의 노름을 삼각부등식으로 어림하고, 부분합과 합의 차가 성분마다 얼마든지 작아진다는 것을 쓴다. (2)–(4)는 각각의 급수에 (1)을 쓰고 $\exp(a) = \sum a^m/m!$과 비교한다. (4)의 (i)은 $X^{m+1} - Y^{m+1}$을 두 조각으로 나누는 귀납법이다.
:::

:::hint
(3)에서는 $(l + p)! \ge p!\,l!$을 쓴다.
:::

:::hint
(4)의 (i)에서는 $X^{m+1} - Y^{m+1} = X^m(X - Y) + (X^m - Y^m)Y$를 쓴다.
:::

:::proof
노름의 성질은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (1)과 (2)의 것이고, 그 (2)에 의해 모든 자연수 $m$에서 $\lVert X^m \rVert_F \le a^m$이다. [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 모든 실수 $x$에서 $\exp(x) = \sum_{m=0}^{\infty} x^m/m!$이다.

**(1)** $\sigma = \sum_{m=0}^{\infty} d_m$이라 하자. 모든 $j$, $k$에서 $|(D_m)_{j,k}| \le \lVert D_m \rVert_F \le d_m$이다. $F = \mathbb{R}$이면 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (10)의 (iii)과 (11), $F = \mathbb{C}$이면 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)과 (2)에 의해 $(D_m)_{j,k}$의 급수는 수렴한다. 합의 행렬을 $S$라 하고, $0$ 이상인 정수 $K$에 대하여 $S_K = \sum_{m=0}^{K} D_m$이라 하자. 삼각부등식과 0부터 번호가 붙은 수열의 합의 (10)의 (ii)에 의해 $\lVert S_K \rVert_F \le \sum_{m=0}^{K} d_m \le \sigma$이다($0 \le \lVert D_m \rVert_F \le d_m$이다).

$\varepsilon > 0$이라 하자. $qr$개의 성분마다 부분합이 합으로 수렴하므로, 모든 $j$, $k$에서 $|(S - S_K)_{j,k}| \le \varepsilon/(qr)$인 $K$가 있다. 그러면 노름은 성분의 절댓값의 합 이하이므로 $\lVert S - S_K \rVert_F \le \varepsilon$이고 $\lVert S \rVert_F \le \varepsilon + \sigma$이다. $\varepsilon$은 임의의 양수이므로 $\lVert S \rVert_F \le \sigma$이다.

**(2)** [[matrix-exponential|행렬 지수]]의 (4)에 의해 $\exp(X)C = \sum_{m=0}^{\infty} \frac{1}{m!}X^mC$이다. $m \ge 1$이면 $\lVert X^mC \rVert_F \le a^m\lVert C \rVert_F$이고, $m = 0$이면 $X^0C = C$이므로 같은 부등식이 등호로 성립한다. (1)을 $d_m = \frac{a^m}{m!}\lVert C \rVert_F$로 쓰면 첫 부등식을 얻는다. $C'X^m$에 대해서도 같다.

**(3)** $p$가 자연수라 하자. $m < p$이면 $D_m = O$, $m \ge p$이면 $D_m = \frac{1}{m!}X^m$으로 두면 왼쪽 노름 안의 행렬은 $\sum_{m=0}^{\infty} D_m$이다. $m < p$이면 $d_m = 0$, $m \ge p$이면 $d_m = a^m/m!$으로 두자. $m \ge p \ge 1$이므로 $\lVert D_m \rVert_F \le d_m$이고, (1)에 의해 왼쪽은 $\sum_{m=0}^{\infty} d_m$ 이하이다.

$p = 1$이면 이 합은 $\exp(a) - 1$이다. 이것이 첫 부등식이다.

$0$ 이상인 모든 정수 $l$에서 $(l + p)! \ge p!\,l!$이다. $p = 0$이면 등호이고, $p$에서 성립하면 $(l + p + 1)! = (l + p + 1)(l + p)! \ge (p + 1)p!\,l!$이다. 따라서 $l \ge 0$에서 $d_{l+p} \le \frac{a^p}{p!}\cdot\frac{a^l}{l!}$이고, 처음 $p$개의 항이 $0$이므로 $\sum_{m=0}^{\infty} d_m \le \frac{a^p}{p!}\exp(a)$이다. $p = 1, 2, 3$을 넣으면 마지막 세 부등식이다.

**(4)** (i) $m = 1$이면 두 쪽이 같다($M^0 = 1$). $m$에서 성립한다고 하자.
$$
\begin{aligned}
&X^{m+1} - Y^{m+1} \\
&\quad = X^m(X - Y) + (X^m - Y^m)Y
\end{aligned}
$$
이므로 노름은 $M^m\lVert X - Y \rVert_F + mM^{m-1}\lVert X - Y \rVert_F M = (m + 1)M^m\lVert X - Y \rVert_F$ 이하이다.

(ii)와 (iii) $m = 0$인 항은 $X^0 - Y^0 = O$이다. $m \ge 1$이면 $\frac{m}{m!} = \frac{1}{(m-1)!}$이므로 (i)에 의해
$$
\begin{aligned}
&\Bigl\lVert \frac{1}{m!}(X^m - Y^m) \Bigr\rVert_F \\
&\quad \le \frac{M^{m-1}}{(m-1)!}\lVert X - Y \rVert_F
\end{aligned}
$$
이다. $\exp(X) - \exp(Y)$는 $m \ge 1$인 항의 합이므로, (1)에 의해 그 노름은 $\sum_{m=1}^{\infty} \frac{M^{m-1}}{(m-1)!} = \exp(M)$과 $\lVert X - Y \rVert_F$의 곱 이하이다. $(\exp(X) - X) - (\exp(Y) - Y)$는 $m \ge 2$인 항의 합이고 $\sum_{m=2}^{\infty} \frac{M^{m-1}}{(m-1)!} = \exp(M) - 1$이므로 (iii)도 얻는다.

연속을 보자. [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (2)에 의해 $\exp(X)$는 가역이므로 $\exp$는 $GL_n(F)$로 가는 함수이다. $X$를 고정하고 $M = \lVert X \rVert_F + 1$이라 하면, $\lVert Y - X \rVert_F \le 1$인 모든 $Y$에서 (ii)를 쓸 수 있다. 따라서 $\varepsilon > 0$에 대하여 $\delta = \min\{1, \varepsilon\exp(-M)\}$으로 두면 $\lVert Y - X \rVert_F < \delta$일 때 $\lVert \exp(Y) - \exp(X) \rVert_F < \varepsilon$이다.

**(5)** 첫 문장은 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)이다. $x = \frac{1}{3}$이면 $\exp(\frac{1}{3}) - 1 \le \frac{3}{2} - 1 = \frac{1}{2}$이므로 (4)의 (iii)을 $M = \frac{1}{3}$로 쓴다.
:::

## 예시와 반례

:::example[이차식으로 어림한 회전]
$X = \begin{pmatrix} 0 & -\frac{1}{10} \\ \frac{1}{10} & 0 \end{pmatrix}$이면 $X^2 = -\frac{1}{100}I_2$이므로
$$
\begin{aligned}
&I_2 + X + \tfrac{1}{2}X^2 \\
&\quad = \begin{pmatrix} 0.995 & -0.1 \\ 0.1 & 0.995 \end{pmatrix}
\end{aligned}
$$
입니다. $a = \lVert X \rVert_F = \frac{\sqrt{2}}{10} < 0.15$이므로 (3)과 (5)에 의해 이 행렬과 $\exp(X)$의 차의 노름은
$$
\frac{(0.15)^3}{6}\cdot\frac{1}{1 - 0.15} < 0.0007
$$
보다 작습니다. 네 성분 모두 $\exp(X)$의 성분과의 차가 $0.0007$보다 작습니다.
:::

:::counterexample[지수의 노름이 노름의 지수보다 큰 예]
$\lVert \exp(X) \rVert_F \le \exp(\lVert X \rVert_F)$라고 쓰면 틀립니다. $n = 2$, $X = O$이면 왼쪽은 $\lVert I_2 \rVert_F = \sqrt{2}$이고 오른쪽은 $1$입니다. (2)에 $C = I_n$을 넣어 얻는 부등식은 $\lVert \exp(X) \rVert_F \le \sqrt{n}\exp(\lVert X \rVert_F)$입니다.
:::

:::counterexample[원점에서 멀리 있는 두 행렬]
(5)에서 $\frac{1}{3}$ 이하라는 가정을 빼면 결론이 깨질 수 있습니다. $n = 1$, $X = (2)$, $Y = (0)$이면 왼쪽은 $\exp(2) - 2 - 1$입니다. $\exp(2) \ge 1 + 2 + 2 = 5$이므로 이것은 $2$ 이상이고, 오른쪽은 $1$입니다.
:::

## 확인 질문

:::check[$n = 1$이고 $X = (x)$, $x \ge 0$이면 (3)의 첫 부등식은 무엇인가?]
두 쪽이 모두 $\exp(x) - 1$인 등식입니다. 따라서 첫 부등식의 오른쪽을 $a$만의 식으로 더 줄일 수는 없습니다. $x < 0$이면 왼쪽은 $1 - \exp(x)$이고 오른쪽은 $\exp(-x) - 1$이어서 등호가 성립하지 않습니다.
:::

:::check[$N^2 = O$인 $n \times n$ 행렬 $N$에서 (3)의 $p = 2$인 부등식의 왼쪽은 얼마인가?]
$0$입니다. [[matrix-exponential|행렬 지수]]의 (8)에 의해 $\exp(N) = I_n + N$이기 때문입니다. 오른쪽은 $N \ne O$이면 양수이므로, 이 어림은 늘 참값에 가까운 것은 아닙니다.
:::
