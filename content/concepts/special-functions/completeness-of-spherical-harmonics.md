---
title: 구면조화함수의 완비성
title_en: Completeness of Spherical Harmonics
aliases: [구면조화함수의 완비성, completeness of spherical harmonics, 구면조화함수 전개, spherical harmonic expansion, 라플라스 급수, Laplace series]
kind: theorem
field: special-functions
msc: ["33C55", "42C10"]
level: undergrad
summary: "단위구면 위의 연속함수는 구면조화함수의 유한 합으로 고르게 근사된다. 구면조화함수로 전개한 부분합은 제곱의 평균의 뜻으로 원래 함수에 수렴하고 파스발 등식이 성립한다. 모든 구면조화함수와 직교하는 연속함수는 영함수뿐이다."
requires: [spherical-mean-and-rotations, orthogonality-of-spherical-harmonics, addition-theorem-for-spherical-harmonics, explicit-spherical-harmonics, funk-hecke-formula, legendre-polynomials, orthogonal-polynomials, polynomial-function, orthogonal-projection, orthonormal-basis, orthonormal-list, norm-in-inner-product-space, inner-product-space, standard-inner-product, euclidean-metric-on-rn, heine-borel-in-rn, continuous-on-compact-is-uniformly-continuous, uniformly-continuous-map, continuous-map, closed-set, uniform-convergence, uniform-limit-of-continuous-maps, limit-of-sequence, geometric-sequence-limit, series-indexed-from-zero, change-of-variables, riemann-integral, real-function-space, square-root-exists, finite-sum-of-reals, power-of-a-real-number, absolute-value, real-number-arithmetic, order-properties-of-reals]
proof: full
sources:
  - ref: frye-efthimiou-spherical-harmonics
    loc: "4.4절 Boundary Value Problems, Theorem 4.27 p.77–79, 식 (4.40)과 (4.41) p.79"
    checked: original
    note: "Theorem 4.27 은 (5)이다. 출처는 영함수가 아니라고 가정하고, 한 점 둘레에서만 양수인 함수를 바이어슈트라스 근사 정리로 다항식에 바꾸어 모순을 얻는다. 이 항목은 핵을 (1 + s)/2 의 거듭제곱으로 직접 적어 고른 근사 (2)를 먼저 증명하고 나머지를 거기서 얻는다. 식 (4.40)은 \"any reasonable function\"의 전개로 적혀 있고, (4.41)이 그 계수이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 출처란을 원문과 다시 대조하고 반복 적분을 진술로 올렸다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\mathbb{S}^2$, $C(\mathbb{S}^2, \mathbb{R})$과 구면 위의 평균 $\mathsf{m}$은 [[spherical-mean-and-rotations|구면 위의 평균과 회전]], $\mathscr{Y}_n$과 $\operatorname{Pol}_N(\mathbb{S}^2)$은 [[orthogonality-of-spherical-harmonics|구면조화함수와 직교성]], 정규직교 기저 $\widehat{\mathsf{Y}}_{n,k}$($-n \le k \le n$)는 [[explicit-spherical-harmonics|구면조화함수의 명시적 기저]]의 (4)의 것이다. $w$에 대한 평균 $\mathsf{m}_w$는 [[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]의 표기이다. $C(\mathbb{S}^2, \mathbb{R})$에는 $f$와 $g$에서의 값이 $\mathsf{m}(fg)$인 내적을 준다. $n$, $N$은 $0$ 이상인 정수이고 $f \in C(\mathbb{S}^2, \mathbb{R})$이다.

**성분과 부분합.** $f$의 $\mathscr{Y}_n$으로의 [[orthogonal-projection|직교사영]]을 $\Pi_nf$로 쓰고
$$
S_Nf = \Pi_0f + \Pi_1f + \cdots + \Pi_Nf
$$
로 둔다. 덧셈 정리의 (6)에 의해 $x \in \mathbb{S}^2$에서
$$
\begin{aligned}
&\Pi_nf(x) = \sum_{k=-n}^{n}\mathsf{m}(f\,\widehat{\mathsf{Y}}_{n,k})\,\widehat{\mathsf{Y}}_{n,k}(x) \\
&\quad = (2n + 1)\,\mathsf{m}_w\bigl(\operatorname{Leg}_n(\langle x, w \rangle)f(w)\bigr)
\end{aligned}
$$
이다. 다음이 성립한다.

1. (가장 좋은 근사) $S_Nf$는 $f$의 $\operatorname{Pol}_N(\mathbb{S}^2)$으로의 직교사영이다. 따라서 모든 $g \in \operatorname{Pol}_N(\mathbb{S}^2)$에서 $\mathsf{m}((f - S_Nf)^2) \le \mathsf{m}((f - g)^2)$이다.
2. (고른 근사) $x \in \mathbb{S}^2$에서
   $$
   \begin{aligned}
   &T_Nf(x) = (N + 1) \\
   &\quad \cdot \mathsf{m}_w\Bigl(\Bigl(\frac{1 + \langle x, w \rangle}{2}\Bigr)^N f(w)\Bigr)
   \end{aligned}
   $$
   로 정하면 $T_Nf \in \operatorname{Pol}_N(\mathbb{S}^2)$이다. 모든 양의 실수 $\varepsilon$에 대하여 자연수 $N_0$이 있어, $N \ge N_0$인 모든 $N$과 모든 $x \in \mathbb{S}^2$에서 $|T_Nf(x) - f(x)| \le \varepsilon$이다.
3. (평균수렴) $\mathsf{m}((f - S_Nf)^2)$은 $N$이 커질 때 증가하지 않고 $0$으로 수렴한다.
4. (파스발 등식)
   $$
   \begin{aligned}
   \mathsf{m}(f^2) &= \sum_{n=0}^{\infty}\mathsf{m}\bigl((\Pi_nf)^2\bigr) \\
   &= \sum_{n=0}^{\infty}\,\sum_{k=-n}^{n}\mathsf{m}(f\,\widehat{\mathsf{Y}}_{n,k})^2
   \end{aligned}
   $$
   이다.
5. (완비성) $0$ 이상인 모든 정수 $n$과 모든 $Y \in \mathscr{Y}_n$에서 $\mathsf{m}(fY) = 0$이면 $f$는 영함수이다.
6. (고르게 수렴하는 전개) 함수의 열 $S_0f, S_1f, S_2f, \dots$가 $\mathbb{S}^2$에서 어떤 함수 $g : \mathbb{S}^2 \to \mathbb{R}$로 고르게 수렴하면([[uniform-convergence|고른 수렴]]) $g = f$이다.
:::

:::english
$\mathbb{S}^2$, $C(\mathbb{S}^2, \mathbb{R})$, the mean $\mathsf{m}$ over the sphere, $\mathscr{Y}_n$, $\operatorname{Pol}_N(\mathbb{S}^2)$, the orthonormal basis $\widehat{\mathsf{Y}}_{n,k}$ ($-n \le k \le n$) and the notation $\mathsf{m}_w$ for a mean in the variable $w$ are as defined earlier. Give $C(\mathbb{S}^2, \mathbb{R})$ the inner product with value $\mathsf{m}(fg)$ at $f$ and $g$. Here $n$, $N$ are nonnegative integers and $f \in C(\mathbb{S}^2, \mathbb{R})$.

Write $\Pi_nf$ for the orthogonal projection of $f$ onto $\mathscr{Y}_n$ and put $S_Nf = \Pi_0f + \Pi_1f + \cdots + \Pi_Nf$. By part (6) of the addition theorem, for $x \in \mathbb{S}^2$,
$$
\begin{aligned}
&\Pi_nf(x) = \sum_{k=-n}^{n}\mathsf{m}(f\,\widehat{\mathsf{Y}}_{n,k})\,\widehat{\mathsf{Y}}_{n,k}(x) \\
&\quad = (2n + 1)\,\mathsf{m}_w\bigl(\operatorname{Leg}_n(\langle x, w \rangle)f(w)\bigr).
\end{aligned}
$$
The following hold.

1. (Best approximation) $S_Nf$ is the orthogonal projection of $f$ onto $\operatorname{Pol}_N(\mathbb{S}^2)$. Hence $\mathsf{m}((f - S_Nf)^2) \le \mathsf{m}((f - g)^2)$ for every $g \in \operatorname{Pol}_N(\mathbb{S}^2)$.
2. (**Uniform approximation**) For $x \in \mathbb{S}^2$ put
   $$
   \begin{aligned}
   &T_Nf(x) = (N + 1) \\
   &\quad \cdot \mathsf{m}_w\Bigl(\Bigl(\frac{1 + \langle x, w \rangle}{2}\Bigr)^N f(w)\Bigr).
   \end{aligned}
   $$
   Then $T_Nf \in \operatorname{Pol}_N(\mathbb{S}^2)$. For every positive real number $\varepsilon$ there is a natural number $N_0$ such that $|T_Nf(x) - f(x)| \le \varepsilon$ for all $N \ge N_0$ and all $x \in \mathbb{S}^2$.
3. (Mean convergence) $\mathsf{m}((f - S_Nf)^2)$ does not increase as $N$ grows, and it converges to $0$.
4. (**Parseval's equality**) $\mathsf{m}(f^2) = \sum_{n=0}^{\infty}\mathsf{m}\bigl((\Pi_nf)^2\bigr) = \sum_{n=0}^{\infty}\,\sum_{k=-n}^{n}\mathsf{m}(f\,\widehat{\mathsf{Y}}_{n,k})^2$.
5. (**Completeness**) If $\mathsf{m}(fY) = 0$ for every nonnegative integer $n$ and every $Y \in \mathscr{Y}_n$, then $f$ is the zero function.
6. (Uniformly convergent expansions) If the sequence of functions $S_0f, S_1f, S_2f, \dots$ converges uniformly on $\mathbb{S}^2$ to some function $g : \mathbb{S}^2 \to \mathbb{R}$, then $g = f$.
:::

## 직관

구면조화함수가 구면 위의 함수를 나누는 조각이라면, 조각을 다 모았을 때 원래 함수가 되어야 합니다. 빠진 조각이 없다는 것이 완비성입니다. 푸리에 급수에서 코사인과 사인이 하는 일과 같습니다.

증명의 중심은 (2)의 평균입니다. $\langle x, w \rangle$은 $w = x$일 때만 $1$이고 다른 점에서는 $1$보다 작습니다. 그래서 $\frac{1 + \langle x, w \rangle}{2}$를 $N$제곱하면 $w = x$ 둘레만 남고 나머지는 빠르게 $0$에 가까워집니다. 앞에 $N + 1$을 곱해 무게의 평균을 $1$로 맞추면, $T_Nf(x)$는 $x$ 바로 둘레에서의 $f$의 평균이 되어 $f(x)$에 가깝습니다.

이 핵은 내적의 $N$차 다항식이므로 결과는 구면 위의 $N$차 이하 다항식입니다. 그렇게 고른 근사를 하나 얻으면, 가장 좋은 근사인 $S_Nf$는 제곱의 평균으로 재었을 때 그보다 나쁠 수 없습니다.

## 증명

:::idea
핵 $(N + 1)\bigl(\frac{1 + s}{2}\bigr)^N$의 평균은 $1$이고, $s$가 $1$에서 떨어진 곳에서는 고르게 $0$으로 간다. $f$의 고른 연속과 합치면 (2)가 나온다. 나머지는 직교사영의 성질이다.
:::

:::hint
$\frac{1}{2}\int_{-1}^1\bigl(\frac{1 + s}{2}\bigr)^N\,ds$를 계산하라.
:::

:::hint
$\lVert x - w \rVert \ge \delta$이면 $\langle x, w \rangle \le 1 - \frac{\delta^2}{2}$이다. $|f(w) - f(x)|$를 $w$가 $x$에 가까울 때와 멀 때로 나누어 어림하라.
:::

:::hint
$0 < r < 1$이면 $(N + 1)r^N \le 1 + r + \cdots + r^N$이다. 이것으로 $(N + 1)r^{2N}$이 $0$으로 감을 보여라.
:::

:::proof
**(1)** $0 \le n \le N$, $-n \le k \le n$인 $\widehat{\mathsf{Y}}_{n,k}$들은 $\operatorname{Pol}_N(\mathbb{S}^2)$의 정규직교 기저이다(명시적 기저의 (4)). $S_Nf$는 이 기저의 원소마다 $\mathsf{m}(f\,\widehat{\mathsf{Y}}_{n,k})$를 곱해 더한 것이므로 [[orthogonal-projection|직교사영]]의 (3)에 의해 $f$의 직교사영이고, 부등식은 같은 항목의 (2)이다.

**(2)** $s \in [-1, 1]$에서 $K_N(s) = (N + 1)\bigl(\frac{1 + s}{2}\bigr)^N$으로 두자. $K_N$은 차수가 $N$인 다항함수의 제한이고 $0$ 이상이다.

먼저 $T_Nf \in \operatorname{Pol}_N(\mathbb{S}^2)$이다. [[orthogonal-polynomials|직교다항식]]의 (3)과 [[legendre-polynomials|르장드르 다항식]]의 (3)에 의해 $K_N = \sum_{n=0}^{N} c_n\operatorname{Leg}_n$인 실수 $c_0, \dots, c_N$이 있고, 평균의 선형성과 덧셈 정리의 (6)에 의해
$$
T_Nf = \sum_{n=0}^{N}\frac{c_n}{2n + 1}\,\Pi_nf
$$
이기 때문이다.

다음으로 구면 위의 평균과 회전의 (6)과 치환 $r = \frac{1 + s}{2}$([[change-of-variables|치환적분]]의 (3))에 의해, 모든 $x \in \mathbb{S}^2$에서
$$
\begin{aligned}
&\mathsf{m}_w\bigl(K_N(\langle x, w \rangle)\bigr) \\
&\quad = \frac{1}{2}\int_{-1}^1 K_N(s)\,ds \\
&\quad = (N + 1)\int_0^1 r^N\,dr = 1
\end{aligned}
$$
이다. 따라서 다음이 성립한다.

(가) $T_Nf(x) - f(x) = \mathsf{m}_w\bigl(K_N(\langle x, w \rangle)(f(w) - f(x))\bigr)$이다.

$\mathbb{S}^2$는 $\mathbb{R}^3$의 유계인 닫힌집합이므로 콤팩트이다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)). 그러므로 $|f| \le M$인 실수 $M$이 있고(같은 항목의 (4)), $f$는 고르게 연속이다([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)). $\varepsilon$을 양의 실수라 하고, $x, w \in \mathbb{S}^2$이고 $\lVert x - w \rVert < \delta$이면 $|f(x) - f(w)| \le \frac{\varepsilon}{2}$인 $0 < \delta \le 1$을 잡는다. $q = 1 - \frac{\delta^2}{4}$로 두면 $0 < q < 1$이다.

$\lVert x - w \rVert \ge \delta$이면 $\lVert x - w \rVert^2 = 2 - 2\langle x, w \rangle$이므로 $0 \le \frac{1 + \langle x, w \rangle}{2} \le q$이고 $K_N(\langle x, w \rangle) \le (N + 1)q^N$이다. 그러므로 $\lVert x - w \rVert$가 $\delta$보다 작든 아니든
$$
\begin{aligned}
&K_N(\langle x, w \rangle)\,|f(w) - f(x)| \\
&\quad \le \frac{\varepsilon}{2}K_N(\langle x, w \rangle) + 2M(N + 1)q^N
\end{aligned}
$$
이다. (가)와 평균의 단조성으로
$$
|T_Nf(x) - f(x)| \le \frac{\varepsilon}{2} + 2M(N + 1)q^N
$$
이고, 오른쪽은 $x$에 의존하지 않는다.

$r = \sqrt{q}$로 두면 $0 < r < 1$이다. $0 \le j \le N$이면 $r^N \le r^j$이므로
$$
\begin{aligned}
(N + 1)r^N &\le \sum_{j=0}^{N} r^j = \frac{1 - r^{N+1}}{1 - r} \\
&\le \frac{1}{1 - r}
\end{aligned}
$$
이다. 따라서 $(N + 1)q^N = (N + 1)r^N \cdot r^N \le \frac{r^N}{1 - r}$이고, 이것은 $0$으로 수렴한다([[geometric-sequence-limit|등비수열의 극한]]의 (1)). 그러므로 $N_0$을 크게 잡으면 $N \ge N_0$에서 $2M(N + 1)q^N \le \frac{\varepsilon}{2}$이다.

**(3)** $\operatorname{Pol}_N(\mathbb{S}^2) \subseteq \operatorname{Pol}_{N+1}(\mathbb{S}^2)$이므로 (1)에 의해 $\mathsf{m}((f - S_{N+1}f)^2) \le \mathsf{m}((f - S_Nf)^2)$이다. $\varepsilon$이 양의 실수이고 $N_0$이 (2)의 것이면, $N \ge N_0$일 때 (1)에 의해
$$
\begin{aligned}
\mathsf{m}((f - S_Nf)^2) &\le \mathsf{m}((f - T_Nf)^2) \\
&\le \varepsilon^2
\end{aligned}
$$
이다.

**(4)** 직교사영의 (5)에 의해 $\mathsf{m}(f^2) = \mathsf{m}((S_Nf)^2) + \mathsf{m}((f - S_Nf)^2)$이다. $\Pi_0f, \dots, \Pi_Nf$는 직교하는 열이므로 [[orthonormal-list|직교하는 열과 정규직교 열]]의 (3)에 의해 $\mathsf{m}((S_Nf)^2) = \sum_{n=0}^{N}\mathsf{m}((\Pi_nf)^2)$이고, 같은 까닭으로 $\mathsf{m}((\Pi_nf)^2) = \sum_{k=-n}^{n}\mathsf{m}(f\,\widehat{\mathsf{Y}}_{n,k})^2$이다. (3)에 의해 부분합이 $\mathsf{m}(f^2)$으로 수렴한다.

**(5)** 가정에서 (4)의 오른쪽이 $0$이므로 $\mathsf{m}(f^2) = 0$이고, 구면 위의 평균과 회전의 (2)에 의해 $f$는 영함수이다.

**(6)** $S_Nf$는 모두 연속이므로 $g$도 연속이다([[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)). 실수 $a$, $b$에서 $(a + b)^2 \le 2a^2 + 2b^2$이므로 모든 $N$에서
$$
\begin{aligned}
\mathsf{m}((f - g)^2) &\le 2\,\mathsf{m}((f - S_Nf)^2) \\
&\quad + 2\,\mathsf{m}((S_Nf - g)^2)
\end{aligned}
$$
이다. 첫 항은 (3)에 의해, 둘째 항은 고른 수렴에 의해 $0$으로 수렴한다. 따라서 $\mathsf{m}((f - g)^2) = 0$이고 $f = g$이다.
:::

## 예시와 반례

:::example[다항식은 유한 합으로 끝난다]
$f(x) = x_1^2$이면 $\Pi_0f = \frac{1}{3}$, $\Pi_2f = x_1^2 - \frac{1}{3}$이고 나머지 성분은 영함수입니다. 파스발 등식은
$$
\frac{1}{5} = \frac{1}{9} + \mathsf{m}\bigl((x_1^2 - \tfrac{1}{3})^2\bigr)
$$
이고, 오른쪽의 평균은 $\frac{1}{5} - \frac{2}{9} + \frac{1}{9} = \frac{4}{45}$이므로 맞습니다.
:::

:::example[처음 두 근사를 비교하기]
$f(x) = x_3$이면 $S_1f = f$입니다. $T_1f$는 $f$와 다릅니다. $T_1f(x) = \mathsf{m}_w((1 + \langle x, w \rangle)w_3) = \frac{1}{3}x_3$이기 때문입니다. $N$이 커지면 (2)에 의해 $T_Nf$는 $x_3$에 가까워지지만, $T_N$은 다항식도 그대로 두지 않을 수 있습니다.
:::

:::counterexample[차수를 하나라도 빼면 완비가 아니다]
(5)에는 모든 차수가 필요합니다. 자연수 $n_0$ 하나를 골라 $\mathscr{Y}_{n_0}$을 빼면, $f(x) = \operatorname{Leg}_{n_0}(x_3)$은 영함수가 아니지만 $n \ne n_0$인 모든 $\mathscr{Y}_n$과 직교합니다. $\mathscr{Y}_0$을 빼면 값이 $1$인 상수함수가 그렇습니다.
:::

## 확인 질문

:::check[짝함수의 전개에는 어떤 차수가 나오는가?]
모든 $x$에서 $f(-x) = f(x)$이면 짝수 차수만 나옵니다. $n$이 홀수이고 $Y \in \mathscr{Y}_n$이면 $fY$는 $x$를 $-x$로 바꿀 때 부호가 바뀌고, 평균은 $-I_3$으로 변수를 바꾸어도 그대로이므로 $\mathsf{m}(fY) = 0$입니다.
:::

:::check[파스발 등식에서 성분의 크기에 대해 무엇을 알 수 있는가?]
급수가 수렴하므로 $n$이 커질 때 $\mathsf{m}((\Pi_nf)^2)$은 $0$으로 수렴합니다. 또 어느 $n$에서도 $\mathsf{m}((\Pi_nf)^2) \le \mathsf{m}(f^2)$이고, 등호는 나머지 성분이 모두 영함수일 때, 곧 $f \in \mathscr{Y}_n$일 때만 성립합니다.
:::
