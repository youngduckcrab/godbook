---
written_by: Claude
status: reviewed
sources:
  - ref: sandoval-romero-measure-and-integration
    loc: "7.4 Exercises, Exercise 7.9 (p.216), Exercise 7.11 (p.217) — 문제 '지수를 키울 때의 ℓᵖ 노름'과 같은 발상(L¹ 과 L^∞ 에 함께 드는 함수가 Lᵖ 에 든다는 것, 유한 측도공간에서 p 가 커질 때 Lᵖ 노름의 극한이 L^∞ 노름이라는 것)"
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Exercise 3.7 (iii), (iv) (p.63) — 문제 '수렴하는 수열의 공간 위의 유계 범함수'와 이어지는 내용(수렴하는 수열을 극한으로 보내는 범함수가 ℓ¹ 의 원소와의 짝짓기로 쓰이지 않는다는 것)"
added: 2026-12-23
---

:::exercise[수열 하나가 주는 범함수들]
자연수 $n$에 대하여 $y(n) = \dfrac{1}{\sqrt{n(n+1)}}$로 $y \in \mathbb{K}^{\mathbb{N}}$을 정한다.

1. $1 \le q \le \infty$ 가운데 $y \in \ell^q(\mathbb{N})$인 것을 모두 구하라.
2. $\varphi_y(x) = \sum_{n \in \mathbb{N}} x(n)\, y(n)$의 작용소 노름을 $\ell^1(\mathbb{N})$ 위에서와 $\ell^2(\mathbb{N})$ 위에서 각각 구하라.
3. $\ell^\infty(\mathbb{N})$의 원소 $x$로서 $n$에서의 값이 $x(n)\, y(n)$인 함수가 절대합가능하지 않은 것을 하나 찾아라.
:::

:::solution
**1.** $0 < y(n) \le y(1) = \frac{1}{\sqrt{2}}$이므로 $y \in \ell^\infty(\mathbb{N})$이다. $n^2 \le n(n+1) \le (n+1)^2$이므로 실수 $q \ge 1$에 대하여
$$
\frac{1}{(n+1)^q} \le y(n)^q \le \frac{1}{n^q}
$$
이다. $q > 1$이면 [[p-series|p-급수]]의 (1)에 의해 $n^{-q}$의 합이 유한하므로 $y \in \ell^q(\mathbb{N})$이다. $q = 1$이면 $\sum_{n=1}^{N} y(n) \ge \sum_{n=2}^{N+1} \frac{1}{n}$이고 오른쪽은 [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 $N$이 커질 때 위로 유계가 아니므로 $y \notin \ell^1(\mathbb{N})$이다. 답은 $1 < q \le \infty$이다.

**2.** [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (1)에 의해 노름은 켤레 지수로 잰 $y$의 노름이다. $\ell^1(\mathbb{N})$ 위에서는 $\lVert y \rVert_{\ell^\infty} = \dfrac{1}{\sqrt{2}}$이다. $\ell^2(\mathbb{N})$ 위에서는
$$
\begin{aligned}
\sum_{n=1}^{N} y(n)^2 &= \sum_{n=1}^{N} \Bigl(\frac{1}{n} - \frac{1}{n+1}\Bigr) \\
&= 1 - \frac{1}{N+1}
\end{aligned}
$$
이므로([[telescoping-sum|망원 합]]) $\lVert y \rVert_{\ell^2}^2 = 1$이고 노름은 $1$이다.

**3.** 모든 값이 $1$인 $x \in \ell^\infty(\mathbb{N})$에서 그 함수는 $y$ 자신이고, 1번에 의해 $\sum_{n \in \mathbb{N}} |y(n)| = \infty$이다.
:::

:::exercise[지수를 키울 때의 ℓᵖ 노름]
$I$가 집합이고 $x \in \ell^1(I)$라 하자.

1. $p > 1$인 실수 $p$에서 $\lVert x \rVert_{\ell^p}^p \le \lVert x \rVert_{\ell^\infty}^{p-1}\, \lVert x \rVert_{\ell^1}$임을 보여라.
2. $n$번째 항이 $\lVert x \rVert_{\ell^n}$인 수열이 $\lVert x \rVert_{\ell^\infty}$로 수렴함을 보여라.
:::

:::solution
[[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (5)에 의해 $x$는 모든 $1 \le p \le \infty$에서 $\ell^p(I)$에 든다.

**1.** 모든 $s \in I$에서 $|x(s)| \le \lVert x \rVert_{\ell^\infty}$이므로 같은 항목의 (1)에 의해
$$
\begin{aligned}
|x(s)|^p &= |x(s)|^{p-1}\, |x(s)| \\
&\le \lVert x \rVert_{\ell^\infty}^{p-1}\, |x(s)|
\end{aligned}
$$
이다. $s$에 대하여 더하면([[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (3), (4)) 부등식이 나온다.

**2.** $x = 0$이면 모든 항이 $0$이다. $x \ne 0$이라 하고 $A = \lVert x \rVert_{\ell^\infty} > 0$, $c = A^{-1} \lVert x \rVert_{\ell^1} > 0$으로 두자. $n \ge 2$이면 1번에서 $\lVert x \rVert_{\ell^n}^n \le A^{n-1} \cdot cA = c A^n$이고, 아래쪽은 집합 위의 ℓᵖ 공간의 (5)로 누르면
$$
A \le \lVert x \rVert_{\ell^n} \le c^{1/n} A
$$
이다. $c^{1/n} = \sqrt[n]{c}$는 [[limits-of-nth-roots|n제곱근의 극한]]의 (1)에 의해 $1$로 수렴한다. 따라서 [[squeeze-lemma|조임 정리]]의 (2)에 의해 $\lVert x \rVert_{\ell^n}$은 $A$로 수렴한다.
:::

:::exercise[무게가 빠르게 줄어드는 밀기]
$1 \le p \le \infty$이고 $X = \ell^p(\mathbb{N})$이라 하자. $a(n) = 2^{-n}$으로 두고 $T = \mathsf{S}_{+} \mathsf{M}_a \in \mathscr{L}(X)$라 하자. 곧 $(Tx)(1) = 0$이고 $(Tx)(n+1) = 2^{-n} x(n)$이다.

1. 정수 $k \ge 0$에 대하여 $\lVert T^k \rVert_{\mathrm{op}}$를 구하고 $\lVert T \rVert_{\mathrm{op}}^k$와 비교하라.
2. $T$에 고윳값이 없음을 보여라.
:::

:::solution
**1.** $b_k(n) = 2^{-kn - k(k-1)/2}$로 두자. 모든 $x \in X$에서
$$
\begin{aligned}
(T^k x)(n) &= 0 \quad (n \le k), \\
(T^k x)(n + k) &= b_k(n)\, x(n)
\end{aligned}
$$
임을 $k$에 대한 귀납으로 보인다. $k = 0$이면 $b_0(n) = 1$이므로 옳다. $k$에서 성립한다고 하고 $T^{k+1} = T\, T^k$를 쓴다. $(T^{k+1} x)(1) = 0$이고, $2 \le n \le k + 1$이면 $(T^{k+1} x)(n) = 2^{-(n-1)} (T^k x)(n-1) = 0$이다. 또
$$
\begin{aligned}
&(T^{k+1} x)(n + k + 1) \\
&\quad = 2^{-(n+k)}\, (T^k x)(n + k) \\
&\quad = 2^{-(n+k)}\, b_k(n)\, x(n)
\end{aligned}
$$
이고 $n + k + kn + \frac{k(k-1)}{2} = (k+1)n + \frac{(k+1)k}{2}$이므로 계수는 $b_{k+1}(n)$이다.

[[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (8)을 $n$을 $n + k$로 보내는 단사에 쓰면 $\lVert T^k x \rVert_{\ell^p} = \lVert b_k x \rVert_{\ell^p}$이다. [[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 (1)의 (i)에 의해 $\mathsf{M}_{b_k}$의 작용소 노름은 $\lVert b_k \rVert_{\ell^\infty} = b_k(1)$이므로
$$
\lVert T^k \rVert_{\mathrm{op}} = b_k(1) = 2^{-k(k+1)/2}
$$
이다. $k = 1$이면 $\lVert T \rVert_{\mathrm{op}} = \frac{1}{2}$이고 $\lVert T \rVert_{\mathrm{op}}^k = 2^{-k}$이다. $k = 0, 1$이면 둘이 같고, $k \ge 2$이면 $\frac{k(k+1)}{2} > k$이므로 $\lVert T^k \rVert_{\mathrm{op}}$가 더 작다.

**2.** $\lambda \in \mathbb{K}$이고 $x \in X$가 $Tx = \lambda x$를 만족한다고 하자. $x = 0$임을 보이면 된다.

$\lambda = 0$이면 모든 $n$에서 $2^{-n} x(n) = (Tx)(n+1) = 0$이므로 $x = 0$이다. $\lambda \ne 0$이면 $\lambda x(1) = (Tx)(1) = 0$에서 $x(1) = 0$이고, $x(n) = 0$이면 $\lambda x(n+1) = 2^{-n} x(n) = 0$에서 $x(n+1) = 0$이다. 귀납에 의해 $x = 0$이다.
:::

:::exercise[좌표의 크기를 누른 집합]
$\ell^2(\mathbb{N})$에서 $Q = \{x : \text{모든 } n \text{에서 } |x(n)| \le 2^{-n}\}$이라 하자.

1. $\sup\{\lVert x \rVert_{\ell^2} : x \in Q\}$를 구하라.
2. $Q$가 닫힌집합이고 완전유계임을 보여라.
3. $Q$의 내부가 공집합이고 $Q$의 원소의 일차결합 전체는 $\ell^2(\mathbb{N})$에서 조밀함을 보여라.
:::

:::solution
**1.** $x \in Q$이면 $\lVert x \rVert_{\ell^2}^2 \le \sum_{n=1}^{\infty} 4^{-n} = \frac{1}{3}$이고 $x(n) = 2^{-n}$인 $x \in Q$에서 등호이다. 상한은 $\frac{1}{\sqrt{3}}$이다.

**2.** (닫힌집합) $x \in \ell^2(\mathbb{N})$이고 $x \notin Q$이면 $|x(n)| > 2^{-n}$인 $n$이 있다. $r = |x(n)| - 2^{-n}$으로 두자. $y \in Q$이면 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (4)의 (i)에 의해
$$
\begin{aligned}
\lVert x - y \rVert_{\ell^2} &\ge |x(n) - y(n)| \\
&\ge |x(n)| - |y(n)| \ge r
\end{aligned}
$$
이다. 곧 $B(x, r)$는 $Q$와 만나지 않으므로 $Q$의 여집합은 열린집합이다.

(완전유계) $\varepsilon > 0$이라 하자. $2^{-N} < \frac{\varepsilon}{2}$인 자연수 $N$을 잡고, $n > N$이면 $x(n) = 0$인 $x \in \ell^2(\mathbb{N})$ 전체의 부분공간을 $W$라 하자. [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수]]의 (2)에 의해 $W$는 $e_1, \dots, e_N$으로 생성되므로 유한차원이다. $Q \cap W$는 1번에 의해 유계이므로, [[compact-unit-ball-and-finite-dimension|단위 공이 콤팩트인 노름공간]]의 (3)을 $W$에 쓰면((a)이면 (e)) 유한집합 $F \subseteq W$가 있어 $Q \cap W$의 모든 점이 $F$의 어떤 점과 $\frac{\varepsilon}{2}$보다 가깝다.

$x \in Q$라 하고 $x$를 $E = \{1, \dots, N\}$으로 자른 $x_E$를 보자. $x_E \in Q \cap W$이고
$$
\begin{aligned}
\lVert x - x_E \rVert_{\ell^2}^2 &\le \sum_{n=N+1}^{\infty} 4^{-n} \\
&= \frac{4^{-N}}{3} < \Bigl(\frac{\varepsilon}{2}\Bigr)^2
\end{aligned}
$$
이다. $\lVert x_E - z \rVert_{\ell^2} < \frac{\varepsilon}{2}$인 $z \in F$를 잡으면 $\lVert x - z \rVert_{\ell^2} < \varepsilon$이다. 따라서 $Q$는 [[totally-bounded|완전유계]]이다.

**3.** $\ell^2(\mathbb{N})$은 무한차원이다. 유한차원이 아닌 $\mathrm{c}_{00}(\mathbb{N})$을 부분공간으로 갖기 때문이다(유한 개의 점 밖에서 0 인 함수의 (1), (2)). 그러므로 단위 공이 콤팩트인 노름공간의 (4)에 의해 완전유계인 $Q$의 내부는 공집합이다.

모든 $n$에서 $2^{-n} e_n \in Q$이므로 $Q$의 원소의 일차결합 전체는 모든 $e_n$을 포함하고, 따라서 $\mathrm{c}_{00}(\mathbb{N})$을 포함한다. $\mathrm{c}_{00}(\mathbb{N})$은 유한 개의 점 밖에서 0 인 함수의 (4)에 의해 $\ell^2(\mathbb{N})$에서 조밀하다.
:::

:::exercise[좌표마다의 수렴에 노름의 수렴을 더하면]
$I$가 집합이고 $(x_n)$이 $\ell^1(I)$의 수열, $x \in \ell^1(I)$라 하자.

1. 모든 $s \in I$에서 $(x_n(s))$가 $x(s)$로 수렴하고 $(\lVert x_n \rVert_{\ell^1})$이 $\lVert x \rVert_{\ell^1}$로 수렴하면, $(x_n)$이 $\ell^1(I)$에서 $x$로 수렴함을 보여라.
2. $\ell^1(I)$를 $\mathrm{c}_0(\mathbb{N})$으로, 노름을 $\lVert \cdot \rVert_{\ell^\infty}$로 바꾸면 같은 말이 틀림을 보여라.
:::

:::solution
**1.** $\varepsilon > 0$이라 하자. [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수]]의 (4)의 (ii)에 의해 $\sum_{s \in I - F} |x(s)| < \varepsilon$인 유한집합 $F \subseteq I$가 있다. $I$를 $F$와 $I - F$로 나누면(같은 항목의 (3)의 (ii))
$$
\begin{aligned}
&\sum_{s \in I - F} |x_n(s)| \\
&\quad = \lVert x_n \rVert_{\ell^1} - \sum_{s \in F} |x_n(s)|
\end{aligned}
$$
이다. $F$가 유한집합이므로 오른쪽은 $n$이 커질 때 $\lVert x \rVert_{\ell^1} - \sum_{s \in F} |x(s)| = \sum_{s \in I - F} |x(s)|$로 수렴하고, 이 극한은 $\varepsilon$보다 작다. $\sum_{s \in F} |x_n(s) - x(s)|$는 $0$으로 수렴한다. 그러므로 자연수 $M$이 있어 $n \ge M$이면 두 합 $\sum_{s \in I - F} |x_n(s)|$와 $\sum_{s \in F} |x_n(s) - x(s)|$가 모두 $\varepsilon$보다 작다. 이때
$$
\begin{aligned}
\lVert x_n - x \rVert_{\ell^1} \le{} &\sum_{s \in F} |x_n(s) - x(s)| \\
&+ \sum_{s \in I - F} |x_n(s)| \\
&+ \sum_{s \in I - F} |x(s)| < 3\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 임의이므로 $(x_n)$은 $x$로 수렴한다.

**2.** $x_n = e_1 + e_{n+1}$, $x = e_1$로 두자. 좌표 $s$를 고정하면 $n \ge s$일 때 $e_{n+1}(s) = 0$이므로 $x_n(s) = x(s)$이고, 모든 $n$에서 $\lVert x_n \rVert_{\ell^\infty} = 1 = \lVert x \rVert_{\ell^\infty}$이다. 그러나 모든 $n$에서 $\lVert x_n - x \rVert_{\ell^\infty} = \lVert e_{n+1} \rVert_{\ell^\infty} = 1$이므로 $(x_n)$은 $x$로 수렴하지 않는다.

1번의 증명은 전체의 노름에서 $F$ 위의 몫을 빼면 나머지가 남는다는 것을 썼다. 최댓값으로 재는 노름에서는 $F$ 위의 값만으로 노름이 다 차도 나머지가 작아지지 않는다.
:::

:::exercise[항등함수와 오른쪽 밀기의 합]
$X = \ell^2(\mathbb{N})$이고 $T = i_X + \mathsf{S}_{+}$라 하자.

1. $\lVert T \rVert_{\mathrm{op}} = 2$임을 보여라.
2. $T$가 단사이지만 아래에서 어림되지 않음을 보여라.
3. $c$가 $|c| < 1$인 스칼라이면 $i_X + c\,\mathsf{S}_{+}$는 상수 $1 - |c|$로 아래에서 어림됨을 보여라.
:::

:::solution
[[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 (6)의 (i)에 의해 $\lVert \mathsf{S}_{+} x \rVert_{\ell^2} = \lVert x \rVert_{\ell^2}$이다. $\omega \in \{1, -1\}$이고 $N$이 자연수일 때
$$
x_N = \frac{1}{\sqrt{N}} \sum_{n=1}^{N} \omega^n e_n
$$
으로 두면 $\lVert x_N \rVert_{\ell^2} = 1$이다. $\sqrt{N}\, Tx_N$의 좌표는 $1$번째가 $\omega$, $2 \le n \le N$에서 $\omega^n + \omega^{n-1} = \omega^{n-1}(\omega + 1)$, $N + 1$번째가 $\omega^N$이고 나머지는 $0$이다. 따라서
$$
\lVert Tx_N \rVert_{\ell^2}^2 = \frac{2 + (N - 1)(\omega + 1)^2}{N}
$$
이다.

**1.** $\lVert Tx \rVert_{\ell^2} \le \lVert x \rVert_{\ell^2} + \lVert \mathsf{S}_{+} x \rVert_{\ell^2} = 2 \lVert x \rVert_{\ell^2}$이므로 노름은 $2$ 이하이다. $\omega = 1$이면 $\lVert Tx_N \rVert_{\ell^2}^2 = 4 - \frac{2}{N}$이고 이 수는 $4$에 얼마든지 가까우므로 노름은 $2$이다.

**2.** $Tx = 0$이면 $\mathsf{S}_{+} x = -x$이다. 같은 항목의 (7)에 의해 $\mathsf{S}_{+}$에는 고윳값이 없으므로 $x = 0$이다. 곧 $T$는 단사이다. $\omega = -1$이면 $\lVert Tx_N \rVert_{\ell^2}^2 = \frac{2}{N}$이고 이 수는 얼마든지 작아지므로, [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 (2)에 의해 $T$는 아래에서 어림되지 않는다.

**3.** [[normed-space|노름공간]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
\lVert x + c\,\mathsf{S}_{+} x \rVert_{\ell^2} &\ge \lVert x \rVert_{\ell^2} - |c|\, \lVert \mathsf{S}_{+} x \rVert_{\ell^2} \\
&= (1 - |c|)\, \lVert x \rVert_{\ell^2}
\end{aligned}
$$
이고 $1 - |c| > 0$이다.
:::

:::exercise[수렴하는 수열의 공간 위의 유계 범함수]
수렴하는 $\mathbb{K}$의 수열 전체의 집합 $C$에 노름 $\lVert \cdot \rVert_{\ell^\infty}$를 주고, $x \in C$의 극한을 $L(x)$로 쓴다.

1. $\varphi \in \mathscr{L}(C, \mathbb{K})$이면 모든 $x \in C$에서
   $$
   \varphi(x) = \beta\, L(x) + \sum_{n \in \mathbb{N}} x(n)\, y(n)
   $$
   인 $\beta \in \mathbb{K}$와 $y \in \ell^1(\mathbb{N})$이 있음을 보여라.
2. 1번의 꼴인 $\varphi$는 유계이고 $\lVert \varphi \rVert_{\mathrm{op}} = |\beta| + \lVert y \rVert_{\ell^1}$임을 보여라.
3. $\varphi(x) = L(x) - x(1)$의 작용소 노름을 구하고, $\lVert x \rVert_{\ell^\infty} = 1$이고 $|\varphi(x)| = \lVert \varphi \rVert_{\mathrm{op}}$인 $x \in C$를 찾아라.
:::

:::solution
모든 값이 $1$인 수열을 $\mathbf{1} \in C$로 쓴다. $\mathrm{c}_0(\mathbb{N})$은 $0$으로 수렴하는 수열 전체이므로([[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (6)) $C$의 부분공간이고, $x \in C$이면 $x - L(x)\mathbf{1} \in \mathrm{c}_0(\mathbb{N})$이다.

**1.** $\varphi$를 $\mathrm{c}_0(\mathbb{N})$으로 제한한 것은 유계 범함수이므로 [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (4)에 의해, 모든 $z \in \mathrm{c}_0(\mathbb{N})$에서 $\varphi(z) = \sum_{n \in \mathbb{N}} z(n)\, y(n)$인 $y \in \ell^1(\mathbb{N})$이 있다. $\beta = \varphi(\mathbf{1}) - \sum_{n \in \mathbb{N}} y(n)$으로 두면
$$
\begin{aligned}
\varphi(x) &= L(x)\, \varphi(\mathbf{1}) + \varphi\bigl(x - L(x)\mathbf{1}\bigr) \\
&= L(x)\, \varphi(\mathbf{1}) \\
&\quad + \sum_{n \in \mathbb{N}} (x(n) - L(x))\, y(n) \\
&= \beta\, L(x) + \sum_{n \in \mathbb{N}} x(n)\, y(n)
\end{aligned}
$$
이다.

**2.** $|L(x)| \le \lVert x \rVert_{\ell^\infty}$이므로 $|\varphi(x)| \le \bigl(|\beta| + \lVert y \rVert_{\ell^1}\bigr) \lVert x \rVert_{\ell^\infty}$이다. 따라서 $\varphi$는 유계이고 노름은 $|\beta| + \lVert y \rVert_{\ell^1}$ 이하이다.

거꾸로 $\varepsilon > 0$이라 하자. $\sum_{n > N} |y(n)| < \varepsilon$인 자연수 $N$이 있다([[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수]]의 (4)의 (ii)). $\alpha \in \mathbb{K}$에 대하여 $\alpha \ne 0$이면 $\sigma(\alpha) = |\alpha|^{-1}\, \overline{\alpha}$, $\alpha = 0$이면 $\sigma(\alpha) = 0$으로 두면 $|\sigma(\alpha)| \le 1$이고 $\sigma(\alpha)\, \alpha = |\alpha|$이다. $n \le N$이면 $x(n) = \sigma(y(n))$, $n > N$이면 $x(n) = \sigma(\beta)$로 $x \in C$를 정하면 $\lVert x \rVert_{\ell^\infty} \le 1$이고 $L(x) = \sigma(\beta)$이다. 그러므로
$$
\begin{aligned}
|\varphi(x)| &= \Bigl| |\beta| + \sum_{n \le N} |y(n)| \\
&\qquad + \sigma(\beta) \sum_{n > N} y(n) \Bigr| \\
&\ge |\beta| + \sum_{n \le N} |y(n)| - \varepsilon \\
&\ge |\beta| + \lVert y \rVert_{\ell^1} - 2\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 임의이므로 노름은 $|\beta| + \lVert y \rVert_{\ell^1}$ 이상이다.

**3.** $\beta = 1$이고 $y = -e_1$인 경우이므로 노름은 $1 + 1 = 2$이다. $x(1) = -1$이고 $n \ge 2$에서 $x(n) = 1$인 수열은 $L(x) = 1$이므로 $\varphi(x) = 1 - (-1) = 2$이다.
:::
