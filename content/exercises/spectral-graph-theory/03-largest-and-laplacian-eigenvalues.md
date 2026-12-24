---
written_by: Claude
status: reviewed
sources:
  - ref: nica-spectral-graph-theory
    loc: "8절, Exercise 8.13 (p.51); 10절, Exercise 10.15 (p.68), Theorem 10.16 (p.69)"
added: 2026-12-23
---

:::exercise[한 점에서 만나는 두 삼각형]
$V = \{1, 2, 3, 4, 5\}$이고 $G$의 변은 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $\{1, 4\}$, $\{1, 5\}$, $\{4, 5\}$이다.

1. $\mathrm{M}_{a^G}$의 크기순 고윳값을 모두 구하라.
2. $\lambda^\downarrow_1(G)$를 차수의 평균, 최대 차수, 최대 차수의 제곱근, 변의 개수에 의한 위 어림과 견주어라.
3. $G$가 이분 그래프가 아님을 고윳값으로 확인하라.
4. $\mathrm{L}_{a^G}$의 크기순 고윳값을 모두 구하고 생성나무의 개수를 구하라.
:::

:::solution
$f \in \mathbb{R}^V$를 $(f(1), \dots, f(5))$로 적는다.

**(1)** $(0, 1, -1, 0, 0)$과 $(0, 0, 0, 1, -1)$은 $-1$배, $(0, 1, 1, -1, -1)$은 $1$배가 된다. $(t, 1, 1, 1, 1)$의 상은 $1$에서 $4$, 나머지에서 $t + 1$이므로, $\mu = t + 1$이고 $4 = \mu t$, 곧 $\mu^2 - \mu - 4 = 0$이면 $\mu$배가 된다. 근은 $\frac{1 \pm \sqrt{17}}{2}$이다. 앞의 두 함수는 서로 직교하고 나머지 고윳값은 서로 다르므로 다섯 함수는 서로 직교한다. [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (1)에 의해 크기순 고윳값은
$$
\frac{1 + \sqrt{17}}{2},\ 1,\ -1,\ -1,\ \frac{1 - \sqrt{17}}{2}
$$
이다($4 < \sqrt{17}$이므로 마지막 값은 $-\frac{3}{2}$보다 작다).

**(2)** $\lambda^\downarrow_1(G) \approx 2.562$이다. [[largest-eigenvalue-and-degrees|가장 큰 고윳값과 차수]]의 (1), (3), (5)가 주는 수는 다음과 같다.

| 어림 | 값 |
|---|---|
| 차수의 평균 $\frac{2\lvert E \rvert}{n}$ | $\frac{12}{5} = 2.4$ |
| $\sqrt{\Delta(G)}$ | $2$ |
| $\Delta(G)$ | $4$ |
| $\sqrt{2\lvert E \rvert(1 - \frac{1}{n})}$ | $\sqrt{9.6} \approx 3.098$ |

아래 어림 가운데서는 차수의 평균이, 위 어림 가운데서는 변의 개수에 의한 것이 더 가깝다.

**(3)** 가장 작은 고윳값 $\frac{1 - \sqrt{17}}{2}$은 $-\lambda^\downarrow_1(G) = \frac{-1 - \sqrt{17}}{2}$과 다르다. [[spectral-characterization-of-bipartite-graphs|이분 그래프의 스펙트럼 판정]]의 (2)에서 $k = 1$일 때의 등식이 깨지므로 이분 그래프가 아니다.

**(4)** $(1, 1, 1, 1, 1)$은 $0$배, $(0, 1, 1, -1, -1)$은 $1$배, $(0, 1, -1, 0, 0)$과 $(0, 0, 0, 1, -1)$은 $3$배, $(4, -1, -1, -1, -1)$은 $5$배가 된다. 마지막 것은 $1$에서 $4 \cdot 5 = 20$, 나머지에서 $-1 - 4 = -5$이다. 다섯 함수는 서로 직교하므로 크기순 고윳값은 $0, 1, 3, 3, 5$이고 합 $12$는 $2|E|$와 같다. [[spanning-trees-from-laplacian-eigenvalues|라플라스 고윳값과 생성나무의 개수]]의 (1)에 의해 생성나무의 개수는 $\frac{1 \cdot 3 \cdot 3 \cdot 5}{5} = 9$이다.
:::

:::exercise[잎이 같은 수로 달린 두 점]
$p$가 자연수라 하자. $G$는 꼭짓점이 $u$, $v$, $x_1, \dots, x_p$, $y_1, \dots, y_p$이고, $u$와 $v$를 잇는 변 하나와 $u$와 $x_j$, $v$와 $y_j$를 잇는 변 $2p$개로 된 그래프이다.

1. $\lambda^\downarrow_1(G) = \dfrac{1 + \sqrt{4p + 1}}{2}$임을 보여라.
2. $G$의 크기순 고윳값을 모두 구하라.
3. $\lambda^\downarrow_1(G)$가 정수인 것은 정확히 $p = l(l - 1)$인 정수 $l \ge 2$가 있을 때임을 보여라.
:::

:::solution
$\mathrm{M} = \mathrm{M}_{a^G}$라 하자.

**(1)** $\mu > 0$이고 $\varphi$가 $u$, $v$에서 $\mu$, 나머지에서 $1$이라 하자. $\mathrm{M}\varphi$는 $u$, $v$에서 $p + \mu$, 나머지에서 $\mu$이다. $p + \mu = \mu^2$이면 $\mathrm{M}\varphi = \mu\varphi$이다. $\mu = \frac{1 + \sqrt{4p + 1}}{2}$은 이 등식의 양수인 해이고 $\varphi$의 값은 모두 양수이므로, [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]의 (3)의 (i)에 의해 $\lambda^\downarrow_1(G) = \mu$이다.

**(2)** $\nu = \frac{-1 + \sqrt{4p + 1}}{2}$이라 하면 $\nu > 0$이고 $\nu^2 + \nu = p$이다. $u$에서 $\nu$, $x_j$에서 $1$, $v$에서 $-\nu$, $y_j$에서 $-1$인 함수의 상은 $u$에서 $p - \nu = \nu^2$, $x_j$에서 $\nu$이고 다른 쪽은 부호가 반대이므로 $\nu$배이다.

$(\{u, y_1, \dots, y_p\}, \{v, x_1, \dots, x_p\})$는 $G$의 이분할이므로, [[spectral-characterization-of-bipartite-graphs|이분 그래프의 스펙트럼 판정]]의 (1)에 의해 $-\mu$와 $-\nu$도 고윳값이다. $\mu - \nu = 1$이므로 $\mu$, $\nu$, $-\nu$, $-\mu$는 서로 다르다. 이 넷의 제곱의 합은
$$
\begin{aligned}
2(\mu^2 + \nu^2) &= 2(p + \mu + p - \nu) \\
&= 4p + 2
\end{aligned}
$$
이다. [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 (2)의 (ii)에 의해 모든 고윳값의 제곱의 합은 $2|E| = 2(2p + 1) = 4p + 2$이다. 그러므로 넷은 한 번씩 나오고 나머지 $2p - 2$개는 모두 $0$이다. 큰 것부터 $\mu$, $\nu$, $2p - 2$개의 $0$, $-\nu$, $-\mu$이다.

**(3)** $\lambda^\downarrow_1(G) = \mu$가 정수이면 $l = \mu$로 두어 $p = \mu^2 - \mu = l(l - 1)$이고, $p \ge 1$이고 $\mu > 0$이므로 $l \ge 2$이다. 거꾸로 $p = l(l - 1)$이고 $l \ge 2$이면 $4p + 1 = (2l - 1)^2$이므로 $\mu = \frac{1 + (2l - 1)}{2} = l$이다.
:::

:::exercise[완전그래프에서 여러 변을 지운 그래프의 생성나무]
$n \ge 3$이 정수이고 $V$가 원소가 $n$개인 집합이라 하자.

1. $p$가 $2p \le n$인 자연수이고, $G$가 $V$ 위의 완전그래프에서 서로 만나지 않는 변 $p$개를 지운 그래프이면 $G$의 생성나무의 개수가 $\dfrac{(n - 2)^p\, n^{n-1-p}}{n}$임을 보여라.
2. $p$가 $p \le n - 1$인 자연수이고, $G$가 $V$ 위의 완전그래프에서 한 꼭짓점에 붙은 변 $p$개를 지운 그래프이면 $G$의 생성나무의 개수가 $\dfrac{(n - p - 1)(n - 1)^{p-1}\, n^{n-p-1}}{n}$임을 보여라.
3. $n \ge 4$일 때, 완전그래프에서 변 두 개를 지운 그래프의 생성나무는 두 변이 만나지 않을 때 더 많음을 보이고 그 차이를 구하라.
:::

:::solution
지운 변들로 된 그래프 $(V, F)$를 $H$라 하면 $G = \overline{H}$이다. [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (5)의 (ii)에 의해 $\mathrm{L}_{a^G}$의 크기순 고윳값은 $0$ 하나와, $\mathrm{L}_{a^H}$의 고윳값에서 $0$ 하나를 뺀 나머지 $n - 1$개를 $n$에서 뺀 것이다.

**(1)** $H$의 연결 성분은 변 $p$개와 점 하나로 된 것 $n - 2p$개이다. 같은 항목의 (2)와 (4)에 의해 $\mathrm{L}_{a^H}$의 고윳값은 $2$가 $p$번, $0$이 $p + (n - 2p) = n - p$번이다. 그러므로 $\mathrm{L}_{a^G}$의 고윳값은 $0$ 하나를 빼면 $n - 2$가 $p$번, $n$이 $n - p - 1$번이고, [[spanning-trees-from-laplacian-eigenvalues|라플라스 고윳값과 생성나무의 개수]]의 (2)에서 식이 나온다.

**(2)** $H$의 연결 성분은 한 점과 나머지 $p$개의 점 위의 완전 이분 그래프 하나와 점 하나로 된 것 $n - p - 1$개이다. 완전그래프와 여그래프의 스펙트럼의 (3)의 (ii)에 의해 앞의 것의 라플라스 고윳값은 $0$, $p + 1$과 $p - 1$개의 $1$이다. 그러므로 $\mathrm{L}_{a^H}$의 고윳값은 $p + 1$이 한 번, $1$이 $p - 1$번, $0$이 $n - p$번이고, $\mathrm{L}_{a^G}$의 고윳값은 $0$ 하나를 빼면 $n - p - 1$이 한 번, $n - 1$이 $p - 1$번, $n$이 $n - p - 1$번이다. 앞과 같이 식이 나온다. $p = n - 1$이면 그 꼭짓점에 붙은 변이 없어 $0$개이고, 식의 값도 $0$이다.

**(3)** 만나지 않는 두 변을 지우면 (1)에서 $p = 2$, 만나는 두 변을 지우면 (2)에서 $p = 2$이다. 차이는
$$
\begin{aligned}
&\frac{n^{n-3}}{n} \bigl( (n - 2)^2 \\
&\qquad - (n - 3)(n - 1) \bigr) \\
&\quad = n^{n-4}
\end{aligned}
$$
이다. 괄호 안은 $(n^2 - 4n + 4) - (n^2 - 4n + 3) = 1$이다. $n^{n-4} > 0$이므로 만나지 않을 때 더 많다. $n = 4$이면 $4$개와 $3$개이다.
:::

:::exercise[삼각형이 없는 그래프의 가장 큰 고윳값]
$G = (V, E)$가 그래프이고 $n = |V|$, $\lambda = \lambda^\downarrow_1(G)$라 하자.

1. $G$에 삼각형이 없으면 $\lambda^2 \le |E|$임을 보여라.
2. $p$, $q$가 자연수이고 $G$가 $K_{p,q}$이면 (1)에서 등호임을 보여라.
3. (1)에서, 삼각형이 없는 그래프의 변은 $\dfrac{n^2}{4}$개 이하임을 이끌어내라.
4. $|E| < \lambda^2$이면 삼각형이 있다. 거꾸로, 삼각형이 있으면 $|E| < \lambda^2$인가?
:::

:::solution
**(1)** $\lambda_k = \lambda^\downarrow_k(G)$로 쓰고 $R = \sum_{k=2}^{n} \lambda_k^2$이라 하자. [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 (2)의 (ii)에 의해 $R = 2|E| - \lambda^2$이다. $\lambda^2 > |E|$라고 가정하면 $0 \le R < \lambda^2$이고, [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]의 (1)의 (ii)에 의해 $\lambda \ge 0$이므로 $\sqrt{R} < \lambda$이다. $k \ge 2$이면 $\lambda_k^2 \le R$이므로 $|\lambda_k| \le \sqrt{R}$이다. 삼각형이 없으므로 닫힌 걸음, 지름과 스펙트럼의 (2)의 (iii)에 의해
$$
\begin{aligned}
\lambda^3 &= -\sum_{k=2}^{n} \lambda_k^3 \le \sum_{k=2}^{n} |\lambda_k|\, \lambda_k^2 \\
&\le \sqrt{R} \cdot R < \lambda^3
\end{aligned}
$$
이 되어 모순이다. 그러므로 $\lambda^2 \le |E|$이다.

**(2)** [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (3)의 (i)에 의해 $\lambda = \sqrt{pq}$이고 $|E| = pq$이다.

**(3)** [[largest-eigenvalue-and-degrees|가장 큰 고윳값과 차수]]의 (1)과 이 문제의 (1)에 의해
$$
\frac{4|E|^2}{n^2} \le \lambda^2 \le |E|
$$
이다. $E = \emptyset$이면 분명하고, 아니면 $|E|$로 나누어 $|E| \le \frac{n^2}{4}$이다.

**(4)** 아니다. 꼭짓점이 $1, \dots, 9$이고 변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $\{4, 5\}$, $\{6, 7\}$, $\{8, 9\}$인 그래프에는 삼각형이 있다. 연결 성분의 고윳값을 모으면(완전그래프와 여그래프의 스펙트럼의 (2)와 (4)) $\lambda = 2$이고 $|E| = 6 > 4$이다.
:::

:::exercise[최대 차수에 의한 라플라스 고윳값의 아래 어림]
$G = (V, E)$가 그래프이고 $E \ne \emptyset$이며 $n = |V|$, $\Delta = \Delta(G)$, $\mathrm{L} = \mathrm{L}_{a^G}$라 하자.

1. 변을 지워서 $\lambda^\uparrow_n(\mathrm{L}) \ge \Delta + 1$임을 보여라.
2. $G$가 연결 그래프이면, $\lambda^\uparrow_n(\mathrm{L}) = \Delta + 1$인 것은 정확히 $\Delta = n - 1$일 때임을 보여라.
3. (2)에서 연결 그래프라는 가정을 빼면 거짓이 되는 예를 들어라.
:::

:::solution
$\deg_G(x) = \Delta$인 $x \in V$를 잡는다. $E \ne \emptyset$이므로 $\Delta \ge 1$이다.

**(1)** $x$에 붙은 변만 남긴 생성 부분그래프를 $H$라 하자. $H$의 연결 성분은 $\{x\}$와 $\Gamma_G(x)$ 위의 완전 이분 그래프를 이루는 것 하나와 점 하나로 된 것들이다. [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (3)의 (ii)와 (4)에 의해 $\Delta + 1$은 $\mathrm{L}_{a^H}$의 고윳값이고, [[eigenvalues-under-deletion|변과 꼭짓점을 지울 때의 고윳값]]의 (1)에 의해
$$
\Delta + 1 \le \lambda^\uparrow_n(\mathrm{L}_{a^H}) \le \lambda^\uparrow_n(\mathrm{L})
$$
이다.

**(2)** $\Delta = n - 1$이면 (1)과 [[laplacian-eigenvalues-of-a-graph|라플라스 고윳값과 연결 성분]]의 (2)의 (ii)에 의해 $n \le \lambda^\uparrow_n(\mathrm{L}) \le n$이다.

거꾸로 $\lambda^\uparrow_n(\mathrm{L}) = \Delta + 1$이라 하고 $\Delta < n - 1$이라 가정하자. $x$에서 $\Delta$, $\Gamma_G(x)$에서 $-1$, 나머지에서 $0$인 함수를 $f$라 하면 $\lVert f \rVert^2 = \Delta^2 + \Delta$이고, $x$에 붙은 변만 세어
$$
\begin{aligned}
\langle \mathrm{L}f, f \rangle &= \sum_{\{y, z\} \in E} \bigl(f(y) - f(z)\bigr)^2 \\
&\ge \Delta(\Delta + 1)^2 \\
&= (\Delta + 1) \lVert f \rVert^2
\end{aligned}
$$
이다. [[ordered-eigenvalues|크기순 고윳값]]의 (3)에 의해 반대쪽 부등식도 성립하므로 등호이고, $\mathrm{L}f = (\Delta + 1)f$이다. 그런데 $\Delta < n - 1$이므로 $\{x\} \cup \Gamma_G(x)$ 밖의 점이 있고, $G$가 연결 그래프이므로 그 점과 $x$의 거리는 $2$ 이상이다. $x$에서 그 점으로 가는 가장 짧은 걸음의 둘째 점(길이 $2$의 자리)을 $z$라 하면 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 (1)의 (iii)에 의해 $\operatorname{dist}_G(x, z) = 2$이다. $f(z) = 0$이고 $z$의 이웃 가운데 $\Gamma_G(x)$의 점이 있으며 $x$는 $z$의 이웃이 아니므로
$$
\begin{aligned}
\mathrm{L}f(z) &= -\sum_{y \in \Gamma_G(z)} f(y) \\
&= |\Gamma_G(z) \cap \Gamma_G(x)| \ge 1
\end{aligned}
$$
이다. 이것은 $(\Delta + 1)f(z) = 0$에 어긋난다.

**(3)** 꼭짓점이 $1, 2, 3$이고 변이 $\{1, 2\}$ 하나인 그래프에서는 $\Delta = 1$이고 라플라스 고윳값은 $0, 0, 2$이다. $\lambda^\uparrow_3(\mathrm{L}) = 2 = \Delta + 1$이지만 $n - 1 = 2 \ne \Delta$이다.
:::

:::exercise[완전그래프 두 개를 잇는 변과 둘째로 작은 라플라스 고윳값]
$m \ge 2$가 정수이고 $A = \{x_1, \dots, x_m\}$, $B = \{y_1, \dots, y_m\}$이 서로소인 집합이라 하자. $H$는 $A$의 서로 다른 두 점과 $B$의 서로 다른 두 점을 모두 이은 그래프이고, $G$는 $H$에 $A$의 점과 $B$의 점을 잇는 변 $r$개를 더한 그래프이다($1 \le r \le m^2$). $\lambda = \lambda^\uparrow_2(\mathrm{L}_{a^G})$로 쓴다.

1. $\lambda \le \dfrac{2r}{m}$임을 보여라.
2. $r = m$이고 더한 변이 $\{x_1, y_1\}, \dots, \{x_m, y_m\}$이면 (1)에서 등호임을 보여라.
3. $r = 1$이면
   $$
   \lambda = \frac{m + 2 - \sqrt{(m + 2)^2 - 8}}{2}
   $$
   임을 보여라.
:::

:::solution
**(1)** 꼭짓점은 $2m$개이다. [[laplacian-eigenvalues-of-a-graph|라플라스 고윳값과 연결 성분]]의 (4)의 (iii)에서 $S = A$로 두면 $\lambda m^2 \le 2m \cdot r$이다.

**(2)** 이때 $x_j$를 $(j, 1)$, $y_j$를 $(j, 2)$로 보내는 함수는 $G$에서 $K_m \mathbin{\square} K_2$로의 동형사상이다. $K_m$의 라플라스 고윳값은 $0$과 $m - 1$개의 $m$, $K_2$의 것은 $0$과 $2$이므로([[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (2)) [[cartesian-product-of-graphs|그래프의 데카르트 곱과 스펙트럼]]의 (3)의 (iii)에 의해 $G$의 것은 $0$, $2$와 $m - 1$개씩의 $m$, $m + 2$이다. $m \ge 2$이므로 둘째로 작은 것은 $2 = \frac{2m}{m}$이다.

**(3)** 이름을 바꾸어 더한 변을 $\{x_1, y_1\}$이라 하자. $p(t) = t^2 - (m + 2)t + 2$라 하면 $p(0) = 2 > 0$이고 $p(1) = 1 - m < 0$이므로 $p$의 작은 근 $\mu = \frac{m + 2 - \sqrt{(m+2)^2 - 8}}{2}$은 $0 < \mu < 1$을 만족한다.

$x_1$에서 $1 - \mu$, $x_2, \dots, x_m$에서 $1$, $y_1$에서 $\mu - 1$, $y_2, \dots, y_m$에서 $-1$인 함수를 $f$라 하자. $j \ge 2$이면
$$
\mathrm{L}_{a^G} f(x_j) = 1 - (1 - \mu) = \mu f(x_j)
$$
이다. $x_1$에서는
$$
\begin{aligned}
&\mathrm{L}_{a^G} f(x_1) \\
&= (m - 1)(-\mu) + 2(1 - \mu) \\
&= 2 - (m + 1)\mu
\end{aligned}
$$
이고, $p(\mu) = 0$에서 이것은 $\mu - \mu^2 = \mu(1 - \mu) = \mu f(x_1)$이다. $B$에서는 부호만 반대이다. 그러므로 $\mu$는 $\mathrm{L}_{a^G}$의 고윳값이다.

한편 $\mathrm{L}_{a^H}$의 고윳값은 $0$ 두 개와 $2m - 2$개의 $m$이므로 $\lambda^\uparrow_3(\mathrm{L}_{a^H}) = m$이다. [[eigenvalues-under-deletion|변과 꼭짓점을 지울 때의 고윳값]]의 (1)에 의해 $k \ge 3$이면 $\lambda^\uparrow_k(\mathrm{L}_{a^G}) \ge m > \mu$이다. 또 $\lambda^\uparrow_1(\mathrm{L}_{a^G}) = 0 < \mu$이다. 그러므로 $\mu$는 둘째 고윳값 $\lambda$이다.
:::

:::exercise[가장 큰 고윳값이 2보다 작은 연결 그래프]
$G$가 연결 그래프이고 $\lambda^\downarrow_1(G) < 2$라 하자.

1. $G$에 사이클이 없음을 보여라.
2. $G$의 모든 꼭짓점의 차수가 $3$ 이하임을 보여라.
3. 차수가 $3$인 꼭짓점은 많아야 하나임을 보여라.
4. 연결 그래프가 (1), (2), (3)의 결론을 모두 만족해도 가장 큰 고윳값이 $2$보다 작다고 할 수는 없음을, 꼭짓점이 $0, 1, \dots, 6$이고 변이 $\{0, 1\}$, $\{1, 2\}$, $\{0, 3\}$, $\{3, 4\}$, $\{0, 5\}$, $\{5, 6\}$인 그래프로 보여라.
:::

:::solution
**(1)** $G$에 사이클이 있다고 하자. 그 사이클이 지나는 꼭짓점과 변으로 된 부분그래프 $H$의 모든 꼭짓점의 차수는 $2$이다([[cycle-in-a-graph|그래프의 사이클]]의 (2)). [[largest-eigenvalue-and-degrees|가장 큰 고윳값과 차수]]의 (2)의 (i)에 의해 $\lambda^\downarrow_1(H) = 2$이고, 같은 항목의 (4)에 의해 $\lambda^\downarrow_1(G) \ge 2$가 되어 모순이다.

**(2)** 가장 큰 고윳값과 차수의 (3)에 의해 $\sqrt{\Delta(G)} < 2$, 곧 $\Delta(G) < 4$이다.

**(3)** $u$와 $v$가 차수가 $3$인 서로 다른 꼭짓점이라 하자. $u$에서 $v$로 가는 가장 짧은 걸음을 $w$, 그 길이를 $m \ge 1$이라 하자. $w$는 경로이고, [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 (1)의 (iii)에 의해 $i \ge 2$이면 $w(i)$는 $u$의 이웃이 아니다. 그러므로 $w$가 지나는 점 가운데 $u$의 이웃은 $w(1)$뿐이고, $u$에는 $w$가 지나지 않는 이웃이 둘 있다. 이것을 $a_1$, $a_2$라 하고, 마찬가지로 $v$의 것을 $b_1$, $b_2$라 하자.

$a_i = b_j$이면 $w$에 $v$에서 이 점으로 가는 한 걸음을 이은 것이 길이 $m + 1 \ge 2$인 경로이고 그 끝점이 $u$와 인접하므로, 그래프의 사이클의 (4)의 (ii)에 의해 사이클이 있어 (1)에 어긋난다. 따라서 $a_1, a_2, b_1, b_2$는 서로 다르다.

$w$가 지나는 점과 변, $a_1, a_2, b_1, b_2$와 $\{u, a_i\}$, $\{v, b_j\}$로 된 부분그래프를 $H$라 하고, $w$가 지나는 점에서 $2$, $a_i$와 $b_j$에서 $1$인 함수를 $\varphi$라 하자. $H$에서 이웃의 값의 합은 $u$와 $v$에서 $2 + 1 + 1 = 4$, $w$의 중간 점에서 $2 + 2 = 4$, $a_i$와 $b_j$에서 $2$이므로 모두 $\varphi$의 값의 $2$배이다. $\varphi$의 값은 모두 양수이므로 [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]의 (3)의 (i)에 의해 $\lambda^\downarrow_1(H) = 2$이다. 가장 큰 고윳값과 차수의 (4)에 의해 $\lambda^\downarrow_1(G) \ge 2$가 되어 모순이다.

**(4)** 이 그래프는 연결 그래프이고 사이클이 없으며, 차수가 $3$인 꼭짓점은 $0$ 하나이고 나머지의 차수는 $2$ 이하이다. $0$에서 $3$, $1, 3, 5$에서 $2$, $2, 4, 6$에서 $1$인 함수의 이웃의 값의 합은 $0$에서 $6$, $1, 3, 5$에서 $3 + 1 = 4$, $2, 4, 6$에서 $2$이다. 모두 $2$배이므로 (3)에서와 같이 가장 큰 고윳값은 $2$이다.
:::
