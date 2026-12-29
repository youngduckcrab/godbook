---
title: 격자의 세타 급수
title_en: Theta Series of a Lattice
aliases: [격자의 세타 급수, 격자의 세타 함수, theta series of a lattice, lattice theta function]
kind: definition
field: number-theory
msc: ["11F27", "11H06", "11H55"]
level: undergrad
summary: "격자의 원소마다 노름의 제곱을 지수에 올려 더한 상반평면 위의 함수가 격자의 세타 급수이다. 급수가 절대합가능하고 정칙함수를 정한다는 것, 짝수 격자이면 그 q-전개의 계수가 길이마다 격자점을 센 수라는 것, 등거리 동치와 직교합과 배율에서 어떻게 바뀌는지를 증명한다."
proof: full
requires: [real-number-arithmetic, even-and-odd, number-of-elements-is-unique, real-function-space, matrix-vector-product, invertible-linear-maps, standard-inner-product, norm-in-inner-product-space, operator-norm, exponential-function, definition-of-pi, complex-number, complex-field, power-of-a-complex-number, modulus-of-complex-number, complex-finite-sum, complex-exponential-function, complex-derivative, complex-series, absolute-convergence-of-complex-series, sum-of-nonnegative-terms-over-a-set, absolutely-summable-complex-function, series-of-holomorphic-functions, upper-half-plane, q-expansion, theta-function, theta-function-on-upper-half-plane, rn-identifications-and-concatenation, lattice-in-rn, gram-matrix-of-a-lattice, integral-and-unimodular-lattices, root-lattices-a-and-d]
sources:
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.4절 Theta Series and Modular Forms, p.7"
    checked: original
    note: "짝수 유니모듈러 격자를 다루는 자리에서, 격자의 세타 급수를 노름의 제곱이 2r 인 원소의 수를 q 의 r 제곱의 계수로 하는 급수로 정한다. 이 항목은 모든 격자에서 격자점 위의 합으로 정하고, 짝수 격자일 때 그 꼴이 된다는 것을 (3)에서 증명한다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Remark 7, p.8"
    checked: original
    note: "격자의 세타 함수를 q 의 (λ·λ)/2 제곱을 모든 격자점 λ 에서 더한 것으로 정하고 ℤ 를 예로 든다. 짝수 격자로 한정하지 않는 것이 이 항목의 정의와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathfrak{L}$은 $\mathbb{R}^n$의 [[lattice-in-rn|격자]]이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 절대합가능과 집합 위의 합은 [[absolutely-summable-complex-function|복소수값 함수의 합]], 함수 $\mathsf{T}$는 [[theta-function|세타 함수]], $\mathbf{\Theta}$는 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]], $q$-전개와 $f(\infty)$는 [[q-expansion|주기함수의 q-전개]]의 것이다. 정수 격자, 짝수 격자, 직교합 $\mathfrak{L}_1 \frown \mathfrak{L}_2$는 [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]]의 것이고 등거리 동치는 [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 것이다. $z \in \mathfrak{H}$에 대하여 $\mathsf{r} = \exp(\pi i z)$, $q = \exp(2\pi i z)$로 쓴다.

**길이마다 센 수.** 실수 $r$에 대하여
$$
a_{\mathfrak{L}}(r) = \bigl|\{x \in \mathfrak{L} : \lVert x \rVert^2 = r\}\bigr|
$$
로 쓴다. 이 집합은 유계이므로 ℝⁿ 의 격자의 (3)에 의해 유한집합이다. $a_{\mathfrak{L}}(0) = 1$이다.

**격자의 세타 급수.** $x$에서의 값이 $\exp(\pi i \lVert x \rVert^2 z)$인 함수는 $\mathfrak{L}$ 위에서 절대합가능하다(아래 (1)).
$$
\vartheta_{\mathfrak{L}}(z) = \sum_{x \in \mathfrak{L}} \exp(\pi i \lVert x \rVert^2 z)
$$
로 정한 함수 $\vartheta_{\mathfrak{L}} : \mathfrak{H} \to \mathbb{C}$를 $\mathfrak{L}$의 **세타 급수**(theta series)라 한다.

다음이 성립한다. $z$는 $\mathfrak{H}$의 점이다.

1. (수렴과 정칙) $z$에 따르지 않는 양의 실수 $c$가 있어, 모든 $z \in \mathfrak{H}$에서 정의의 합은 절대합가능하고
   $$
   |\vartheta_{\mathfrak{L}}(z)| \le \mathsf{T}(c \operatorname{Im} z)^n
   $$
   이다. $\vartheta_{\mathfrak{L}}$은 정칙함수이다.
2. (정수 격자) $\mathfrak{L}$이 정수 격자이면
   $$
   \vartheta_{\mathfrak{L}}(z) = \sum_{m=0}^{\infty} a_{\mathfrak{L}}(m)\,\mathsf{r}^m
   $$
   이고 급수는 절대수렴한다. 또 $\vartheta_{\mathfrak{L}}(z + 2) = \vartheta_{\mathfrak{L}}(z)$이다.
3. (짝수 격자) $\mathfrak{L}$이 짝수 격자이면 $\vartheta_{\mathfrak{L}}(z + 1) = \vartheta_{\mathfrak{L}}(z)$이고, $\vartheta_{\mathfrak{L}}$은 $q$-전개
   $$
   \vartheta_{\mathfrak{L}}(z) = \sum_{m=0}^{\infty} a_{\mathfrak{L}}(2m)\,q^m
   $$
   을 가지며 $\vartheta_{\mathfrak{L}}(\infty) = 1$이다. 두 짝수 격자 $\mathfrak{L}$, $\mathfrak{L}'$에서 $\vartheta_{\mathfrak{L}} = \vartheta_{\mathfrak{L}'}$인 것은 정확히 $0$ 이상인 모든 정수 $m$에서 $a_{\mathfrak{L}}(2m) = a_{\mathfrak{L}'}(2m)$일 때이다. 두 격자의 차원은 달라도 된다.
4. (등거리 동치) $\mathfrak{L}$과 $\mathfrak{L}'$이 등거리 동치이면 모든 실수 $r$에서 $a_{\mathfrak{L}}(r) = a_{\mathfrak{L}'}(r)$이고 $\vartheta_{\mathfrak{L}} = \vartheta_{\mathfrak{L}'}$이다.
5. (직교합과 배율) $\mathfrak{L}_1$과 $\mathfrak{L}_2$가 각각 $\mathbb{R}^m$과 $\mathbb{R}^n$의 격자이고 $t$가 양의 실수이면
   $$
   \begin{aligned}
   \vartheta_{\mathfrak{L}_1 \frown \mathfrak{L}_2}(z) &= \vartheta_{\mathfrak{L}_1}(z)\,\vartheta_{\mathfrak{L}_2}(z), \\
   \vartheta_{t\mathfrak{L}}(z) &= \vartheta_{\mathfrak{L}}(t^2 z), \\
   \vartheta_{\mathbb{Z}^n}(z) &= \mathbf{\Theta}(z)^n
   \end{aligned}
   $$
   이다. $t\mathfrak{L} = \{tx : x \in \mathfrak{L}\}$이다.

기호 $\vartheta$에는 언제나 격자를 첨자로 붙인다. 첨자가 없는 체비쇼프 함수 $\vartheta$와는 다른 함수이다.
:::

:::english
$n$ is a natural number and $\mathfrak{L}$ is a lattice in $\mathbb{R}^n$. The upper half-plane $\mathfrak{H}$, absolute summability and sums over a set, the function $\mathsf{T}$, the function $\mathbf{\Theta}$, $q$-expansions and $f(\infty)$, integral and even lattices, the orthogonal sum $\mathfrak{L}_1 \frown \mathfrak{L}_2$ and isometric lattices are as in the corresponding entries. For $z \in \mathfrak{H}$ write $\mathsf{r} = \exp(\pi i z)$ and $q = \exp(2\pi i z)$.

**Counting by length.** For a real number $r$ write
$$
a_{\mathfrak{L}}(r) = \bigl|\{x \in \mathfrak{L} : \lVert x \rVert^2 = r\}\bigr|.
$$
This set is bounded, hence finite by (3) of the entry on lattices in $\mathbb{R}^n$. We have $a_{\mathfrak{L}}(0) = 1$.

**The theta series of a lattice.** The function with value $\exp(\pi i \lVert x \rVert^2 z)$ at $x$ is absolutely summable on $\mathfrak{L}$ (see (1) below). The function $\vartheta_{\mathfrak{L}} : \mathfrak{H} \to \mathbb{C}$ defined by
$$
\vartheta_{\mathfrak{L}}(z) = \sum_{x \in \mathfrak{L}} \exp(\pi i \lVert x \rVert^2 z)
$$
is called the **theta series** of $\mathfrak{L}$.

The following hold, where $z$ is a point of $\mathfrak{H}$.

1. (Convergence and holomorphy) There is a positive real number $c$, not depending on $z$, such that for every $z \in \mathfrak{H}$ the defining sum is absolutely summable and
   $$
   |\vartheta_{\mathfrak{L}}(z)| \le \mathsf{T}(c \operatorname{Im} z)^n.
   $$
   $\vartheta_{\mathfrak{L}}$ is holomorphic.
2. (Integral lattices) If $\mathfrak{L}$ is integral, then
   $$
   \vartheta_{\mathfrak{L}}(z) = \sum_{m=0}^{\infty} a_{\mathfrak{L}}(m)\,\mathsf{r}^m
   $$
   and the series converges absolutely. Moreover $\vartheta_{\mathfrak{L}}(z + 2) = \vartheta_{\mathfrak{L}}(z)$.
3. (Even lattices) If $\mathfrak{L}$ is even, then $\vartheta_{\mathfrak{L}}(z + 1) = \vartheta_{\mathfrak{L}}(z)$, and $\vartheta_{\mathfrak{L}}$ has the $q$-expansion
   $$
   \vartheta_{\mathfrak{L}}(z) = \sum_{m=0}^{\infty} a_{\mathfrak{L}}(2m)\,q^m
   $$
   with $\vartheta_{\mathfrak{L}}(\infty) = 1$. For two even lattices $\mathfrak{L}$ and $\mathfrak{L}'$, we have $\vartheta_{\mathfrak{L}} = \vartheta_{\mathfrak{L}'}$ if and only if $a_{\mathfrak{L}}(2m) = a_{\mathfrak{L}'}(2m)$ for every integer $m \ge 0$. The dimensions of the two lattices may differ.
4. (Isometric lattices) If $\mathfrak{L}$ and $\mathfrak{L}'$ are isometric, then $a_{\mathfrak{L}}(r) = a_{\mathfrak{L}'}(r)$ for every real number $r$, and $\vartheta_{\mathfrak{L}} = \vartheta_{\mathfrak{L}'}$.
5. (Orthogonal sums and scaling) If $\mathfrak{L}_1$ and $\mathfrak{L}_2$ are lattices in $\mathbb{R}^m$ and $\mathbb{R}^n$ respectively and $t$ is a positive real number, then
   $$
   \begin{aligned}
   \vartheta_{\mathfrak{L}_1 \frown \mathfrak{L}_2}(z) &= \vartheta_{\mathfrak{L}_1}(z)\,\vartheta_{\mathfrak{L}_2}(z), \\
   \vartheta_{t\mathfrak{L}}(z) &= \vartheta_{\mathfrak{L}}(t^2 z), \\
   \vartheta_{\mathbb{Z}^n}(z) &= \mathbf{\Theta}(z)^n,
   \end{aligned}
   $$
   where $t\mathfrak{L} = \{tx : x \in \mathfrak{L}\}$.

The symbol $\vartheta$ always carries a lattice as a subscript. It is different from the Chebyshev function $\vartheta$, which has no subscript.
:::

## 직관

격자에서 원점으로부터의 거리가 정해진 값인 점은 몇 개일까요? 거리의 제곱마다 이 개수를 적어 두면 격자의 지문 같은 표가 생깁니다. 세타 급수는 이 표를 함수 하나로 묶은 것입니다. 짝수 격자에서는 노름의 제곱이 $0, 2, 4, \dots$뿐이므로, 표의 수가 그대로 $q$의 멱급수의 계수가 됩니다.

표를 함수로 바꾸면 개수를 세는 일이 함수의 계산으로 바뀝니다. 두 격자를 직교하게 이어 붙이면 노름의 제곱이 더해지므로 지수함수는 곱해지고, 세타 급수도 곱해집니다. $\mathbb{Z}^n$의 세타 급수가 $\mathbf{\Theta}$의 $n$제곱인 것도 $\mathbb{Z}$를 $n$번 이어 붙인 것이기 때문입니다.

급수가 수렴하는 까닭은 격자가 $\mathbb{Z}^n$을 늘이거나 기울인 것에 지나지 않기 때문입니다. 가역인 선형사상은 벡터의 길이를 일정한 비율보다 더 줄이지 못하므로, $\mathfrak{L}$의 점은 $\mathbb{Z}^n$의 점을 일정한 비율로 줄인 것보다 빽빽하지 않습니다.

## 증명

:::idea
$\mathfrak{L} = T_B(\mathbb{Z}^n)$으로 쓰고 $\lVert Bm \rVert^2 \ge c\lVert m \rVert^2$인 $c > 0$을 찾아 $\mathbb{Z}^n$의 급수와 비교합니다. 나머지는 절대합가능한 합을 조각으로 나누어 다시 더하는 일입니다.
:::

:::hint
$m = B^{-1}(Bm)$에 연산자 노름의 어림을 쓰면 $\lVert Bm \rVert$을 아래에서 누를 수 있습니다.
:::

:::hint
정칙임을 보이려면 $\mathbb{Z}^n$을 $\lVert m \rVert^2$의 값에 따라 유한집합들로 나누고, 한 조각의 합을 급수의 한 항으로 삼으십시오.
:::

:::proof
"합 ($n$)"은 [[absolutely-summable-complex-function]]의 번호이다.

**1의 증명.** [[lattice-in-rn|ℝⁿ 의 격자]]의 (1)에 의해 $\mathfrak{L} = T_B(\mathbb{Z}^n)$인 가역행렬 $B$가 있다. $L = \lVert T_{B^{-1}} \rVert_{\mathrm{op}}$로 두면 $L > 0$이고, [[operator-norm|연산자 노름]]의 (2)에 의해 모든 $m \in \mathbb{Z}^n$에서 $\lVert m \rVert \le L\lVert Bm \rVert$이다. $c = 1/L^2$으로 두면
$$
\lVert Bm \rVert^2 \ge c\,\lVert m \rVert^2 \quad (*)
$$
이다. $c$는 $B$만으로 정했으므로 $z$에 따르지 않는다.

$y = \operatorname{Im} z$라 하자. $r$이 실수이면 $|\exp(\pi i r z)| = \exp(-\pi r y)$이므로, $(*)$에 의해
$$
\begin{aligned}
&|\exp(\pi i \lVert Bm \rVert^2 z)| \\
&\quad = \exp(-\pi \lVert Bm \rVert^2 y) \\
&\quad \le \exp(-\pi c y \lVert m \rVert^2)
\end{aligned}
$$
이다. $\mathbb{Z}^n$을 $\lVert m \rVert^2 = N$인 $m$의 집합으로 나누면 조각의 원소는 $r_n(N)$개이고, [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (6)과 (2)를 점 $icy \in \mathfrak{H}$에 쓰면
$$
\begin{aligned}
&\sum_{N=0}^{\infty} r_n(N)\exp(-\pi c y N) \\
&\quad = \mathbf{\Theta}(icy)^n = \mathsf{T}(cy)^n
\end{aligned}
$$
이다. 모든 항이 $0$ 이상이므로 합 (5)의 (ii)에 의해 $m$에서의 값이 $\exp(-\pi c y \lVert m \rVert^2)$인 함수는 $\mathbb{Z}^n$ 위에서 절대합가능하고 그 합은 $\mathsf{T}(cy)^n$이다. 합 (3)의 (ii)에 의해 $m$에서의 값이 $\exp(\pi i \lVert Bm \rVert^2 z)$인 함수도 절대합가능하고 합의 절댓값은 $\mathsf{T}(cy)^n$ 이하이다. $m$을 $Bm$으로 보내는 함수 $\mathbb{Z}^n \to \mathfrak{L}$은 전단사이므로 합 (4)에 의해 정의의 합도 절대합가능하고 부등식이 성립한다.

(정칙) $N \ge 0$인 정수마다
$$
f_N(z) = \sum_{\lVert m \rVert^2 = N} \exp(\pi i \lVert Bm \rVert^2 z)
$$
로 두자. 유한 합이므로 $f_N$은 정칙함수이고, 위의 어림에 의해 $|f_N(z)| \le r_n(N)\exp(-\pi c N \operatorname{Im} z)$이다. 합 (5)의 (ii)와 (7)의 (iii)에 의해 $\vartheta_{\mathfrak{L}}(z) = \sum_{N=0}^{\infty} f_N(z)$이다. $a \in \mathfrak{H}$이고 $\rho = (\operatorname{Im} a)/2$이면 [[upper-half-plane|상반평면]]의 (4)에 의해 $B(a, \rho) \subseteq \mathfrak{H}$이고 그 위에서 $\operatorname{Im} z \ge \rho$이다. 따라서 이 원판에서 $|f_N(z)| \le r_n(N)\exp(-\pi c N \rho)$이고, 오른쪽을 항으로 하는 급수는 합이 $\mathsf{T}(c\rho)^n$으로 수렴한다. [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 (2)와 (4)에 의해 $\vartheta_{\mathfrak{L}}$은 정칙함수이다.

**2의 증명.** 정수 격자의 원소 $x$에서 $\lVert x \rVert^2$은 $0$ 이상인 정수이다. $\lVert x \rVert^2 = m$인 $x$에서 $\exp(\pi i m z) = \mathsf{r}^m$이므로, $\mathfrak{L}$을 $\lVert x \rVert^2$의 값에 따라 나누어 합 (5)의 (ii)와 (7)의 (iii)을 쓰면 등식과 절대수렴을 얻는다. $z$를 $z + 2$로 바꾸면 $\mathsf{r}$은 $\mathsf{r}\exp(2\pi i) = \mathsf{r}$로 그대로이다.

**3의 증명.** 짝수 격자는 정수 격자이고 $m$이 홀수이면 $a_{\mathfrak{L}}(m) = 0$이므로, (2)와 $\mathsf{r}^2 = q$에서 등식을 얻는다. $z$를 $z + 1$로 바꾸어도 $q$는 그대로이다. $0 < |q| < 1$인 모든 $q$는 어떤 $z \in \mathfrak{H}$에서의 $\exp(2\pi i z)$이고([[q-expansion|주기함수의 q-전개]]의 (1)) 거기서 급수가 수렴하므로, 같은 항목의 (5)에 의해 이 급수가 $\vartheta_{\mathfrak{L}}$의 $q$-전개이다. 상수항은 $a_{\mathfrak{L}}(0) = 1$이다.

두 짝수 격자에서 모든 $a_{\mathfrak{L}}(2m)$과 $a_{\mathfrak{L}'}(2m)$이 같으면 급수가 같으므로 세타 급수가 같다. 거꾸로 세타 급수가 같으면 같은 항목의 (4)에 의해 계수가 같다.

**4의 증명.** 개수가 같다는 것은 [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 (4)의 (v)이다. 같은 (v)의 동형사상 $\varphi : \mathfrak{L} \to \mathfrak{L}'$은 내적을 지키므로 $\lVert \varphi(x) \rVert = \lVert x \rVert$인 전단사이고, 합 (4)에 의해 두 세타 급수의 $z$에서의 값은 같다.

**5의 증명.** $(x, y)$를 $x \frown y$로 보내는 함수 $\mathfrak{L}_1 \times \mathfrak{L}_2 \to \mathfrak{L}_1 \frown \mathfrak{L}_2$는 전단사이고 $\lVert x \frown y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$이다([[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 (i), (iii)). 따라서
$$
\begin{aligned}
&\exp(\pi i \lVert x \frown y \rVert^2 z) \\
&\quad = \exp(\pi i \lVert x \rVert^2 z)\exp(\pi i \lVert y \rVert^2 z)
\end{aligned}
$$
이고, 합 (6)의 (ii)와 (4)에 의해 첫째 등식이 성립한다.

$t\mathfrak{L}$은 ℝⁿ 의 격자의 (4)에 의해 격자이고 $x$를 $tx$로 보내는 함수 $\mathfrak{L} \to t\mathfrak{L}$은 전단사이다. $\lVert tx \rVert^2 z = \lVert x \rVert^2 (t^2 z)$이고 $t^2 z \in \mathfrak{H}$이므로 둘째 등식이 성립한다. $\mathfrak{L} = \mathbb{Z}^n$이면 $a_{\mathfrak{L}}(m) = r_n(m)$이므로, 셋째 등식은 (2)와 상반평면의 세타 함수의 (6)이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}^2$의 처음 몇 항]
$\vartheta_{\mathbb{Z}^2}(z) = \mathbf{\Theta}(z)^2 = 1 + 4\mathsf{r} + 4\mathsf{r}^2 + 4\mathsf{r}^4 + 8\mathsf{r}^5 + \cdots$입니다. 노름의 제곱이 $5$인 점은 $(\pm 1, \pm 2)$와 $(\pm 2, \pm 1)$의 $8$개이고, $3$인 점은 없습니다. $\mathbb{Z}^2$은 짝수 격자가 아니어서 $\mathsf{r}$의 홀수 제곱이 나타납니다.
:::

:::example[$\mathfrak{L}(\mathrm{D}_4)$의 처음 몇 항]
[[root-lattices-a-and-d|근 격자]]의 (3)에 의해 $\mathfrak{L}(\mathrm{D}_4)$는 짝수 격자이고 노름의 제곱이 $2$인 원소는 $24$개입니다. 노름의 제곱이 $4$인 원소는 $\pm 2e_i$의 $8$개와 $(\pm 1, \pm 1, \pm 1, \pm 1)$의 $16$개입니다. 그래서 $\vartheta_{\mathfrak{L}(\mathrm{D}_4)}(z) = 1 + 24q + 24q^2 + \cdots$입니다.
:::

:::counterexample[짝수 격자가 아니면 주기가 $1$이 아닐 수 있다]
$\vartheta_{\mathbb{Z}}(z) = \mathbf{\Theta}(z)$이고 $\vartheta_{\mathbb{Z}}(z + 1) = 1 - 2\mathsf{r} + 2\mathsf{r}^4 - \cdots$입니다. $z = it$에서 $\vartheta_{\mathbb{Z}}(it) > 1$인데 $\vartheta_{\mathbb{Z}}(it + 1) < 1$이므로 두 값은 다릅니다.
:::

## 확인 질문

:::check[$\vartheta_{\mathfrak{L}}(z) = 1 + 4q + 4q^2 + \cdots$인 짝수 격자 $\mathfrak{L}$에서 가장 짧은 $0$이 아닌 원소의 노름은 얼마인가?]
$\sqrt{2}$입니다. $q$의 계수 $4$는 노름의 제곱이 $2$인 원소의 수입니다. 이런 격자로 $\sqrt{2}\,\mathbb{Z}^2$이 있습니다. (5)에 의해 그 세타 급수는 $\mathbf{\Theta}(2z)^2$이고, $\mathbb{Z}^2$의 급수에서 $\mathsf{r}$을 $\mathsf{r}^2 = q$로 바꾼 것입니다.
:::

:::check[$\operatorname{Im} z$가 한없이 커지면 $\vartheta_{\mathfrak{L}}(z)$는 어디로 가는가?]
짝수 격자이면 $\vartheta_{\mathfrak{L}}(\infty) = 1$로 갑니다. $0$이 아닌 원소 $x$가 주는 항의 크기 $\exp(-\pi\lVert x \rVert^2 \operatorname{Im} z)$는 작아지고, $x = 0$이 주는 항 $1$만 남습니다.
:::
