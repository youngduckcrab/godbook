---
title: 폰 노이만 안정성 해석
title_en: Von Neumann Stability Analysis
aliases: [폰 노이만 방법, 푸리에 안정성 해석, 증폭 인자로 안정성 판정하기, von Neumann analysis, Fourier stability analysis, von Neumann condition]
kind: method
field: numerical-analysis
msc: ["65M12", "65M06"]
level: grad
summary: "계수가 상수인 차분법에 사인파 하나를 넣어 한 걸음에 곱해지는 수를 구하고, 그 수의 크기로 안정성을 판정하는 절차이다. 주기격자 위의 한 단계 방법에서는 이 판정이 정확하다는 것을 증명하고, 시각의 간격에 비례하는 여유를 왜 허락하는지 밝힌다."
requires: [theta-scheme-for-the-heat-equation, explicit-scheme-for-the-heat-equation, roots-of-unity, complex-exponential-function, addition-law-of-complex-exponential, orthonormal-basis-of-complex-inner-product-space, norm-in-complex-inner-product-space, standard-complex-inner-product, finite-sums-in-a-ring, maximum-of-finite-set, bernoulli-inequality, laws-of-exponential-function]
sources:
  - ref: dionne-numerical-analysis
    loc: "ℓ² Theory, finite_diff.tex:2065–2158; Stability Analysis with Fourier Transforms (von Neumann's Method), finite_diff.tex:2175–2475"
    checked: original
    note: "출처는 정수 전체의 격자에서 푸리에 급수로 곱하는 수를 구하고, 그 크기가 1 + (상수) × (시각의 간격) 이하이면 안정하다는 것을 쓴다. 거꾸로 안정하면 스펙트럼 반지름이 그 꼴의 수 이하라는 명제(폰 노이만)와, 정규작용소이면 두 조건이 동치라는 명제(Lax)도 있다. (3)의 동치는 뒤의 명제를 주기격자에서 적은 것이다. 양함수 차분법과 크랭크–니컬슨 차분법의 예가 있다. 진술의 틀은 여기서 왔고, 주기격자로 바꾼 진술과 그 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.3.4–3.3.7절 pp.280–284; 3.3.9절 식 (3.65), pp.286–288; Exercise 3.5, pp.292–293"
    checked: original
    note: "파 하나를 넣어 곱하는 수를 구하는 계산을 여러 방법에서 한다. 3.3.9절은 2차원 양함수 차분법의 조건을 주고, 이것은 예시 '여러 차원의 양함수 차분법'과 같은 대상이다. Exercise 3.5 는 u_t = αu_xx + βu 에서 양함수 차분법의 안정성을 묻고, 예시 '처음부터 끝까지: 열이 생기는 항이 있는 양함수 차분법'과 같은 대상이다. 3.3.7절은 도약법이 언제나 불안정하다고 하면서 두 근의 절댓값이 모두 1 보다 크다고 적는데, 두 근의 곱이 −1 이므로 1 보다 큰 것은 하나뿐이다. 반례 '열방정식에서 언제나 불안정한 도약법'은 하나뿐인 것으로 적는다."
  - ref: jakobsen-introduction-to-pdes
    loc: "5.2 The Crank-Nicholson scheme (pp.29–30)"
    checked: original
    note: "출처는 주기 조건을 만족하는 파를 넣어 모든 파에서 곱하는 수의 크기가 1 이하인 것을 폰 노이만 안정이라 하고, 실제 경계 조건을 무시한 것이라고 밝힌다. 이 항목의 주기격자와 같은 설정이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
**기호.** $n$과 $N \ge 2$는 자연수, $h = 2\pi/N$, $k$는 양수이고, $\xi, \eta \in \mathbb{R}^n$에 대하여 $\langle \xi, \eta \rangle$는 표준내적이다. 함수 $U : \mathbb{Z}^n \to \mathbb{C}$가 각 좌표를 $N$만큼 옮겨도 값이 같으면 **주기격자함수**라 한다. 그 전체 $\mathcal{P}_N$은 $Q_N = \{0, 1, \dots, N - 1\}^n$에서의 값으로 정해지는 $N^n$차원 복소 벡터공간이고,
$$
\lVert U \rVert_h = \Bigl( h^n\sum_{l \in Q_N}|U(l)|^2 \Bigr)^{1/2}
$$
로 크기를 잰다. $\nu \in Q_N$에 대하여 $E_\nu(l) = \exp(ih\langle \nu, l \rangle)$로 둔다.

**방법의 꼴.** $S$는 $\mathbb{Z}^n$의 유한 부분집합이고 $b_s$, $c_s$($s \in S$)는 복소수이며 $N$과 $k$에 따라 달라도 된다.
$$
\begin{aligned}
&\sum_{s \in S} b_sU^{m+1}(l + s) \\
&\quad = \sum_{s \in S} c_sU^m(l + s)
\end{aligned}
$$
가 모든 $l \in \mathbb{Z}^n$에서 성립하도록 $U^m \in \mathcal{P}_N$에서 $U^{m+1} \in \mathcal{P}_N$을 구한다. $\xi \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
B(\xi) &= \sum_{s \in S} b_s\exp(i\langle s, \xi \rangle), \\
C(\xi) &= \sum_{s \in S} c_s\exp(i\langle s, \xi \rangle)
\end{aligned}
$$
로 두고, 모든 $\nu \in Q_N$에서 $B(h\nu) \ne 0$이라고 가정한다. $B(\xi) \ne 0$일 때 $g(\xi) = C(\xi)/B(\xi)$를 이 방법의 **증폭 인자**라 한다.

**쓸 수 있는 때.** 방법이 선형이고, 계수가 격자점 $l$과 걸음 $m$에 따라 달라지지 않으며, 격자가 주기적일 때.

**절차.**

1. 열원을 지우고 $U^m(l) = g^m\exp(i\langle l, \xi \rangle)$를 방법의 식에 넣는다.
2. 공통 인수 $g^m\exp(i\langle l, \xi \rangle)$를 지우고 $g = g(\xi)$를 푼다. $2 - \exp(it) - \exp(-it) = 4(\sin\tfrac{t}{2})^2$을 쓰면 식이 짧아진다.
3. 모든 $\xi$에서 $|g(\xi)|$의 가장 큰 값을 구한다.
4. 격자와 무관한 상수 $C_0 \ge 0$이 있어 $|g(\xi)| \le 1 + C_0k$가 되는 $k$와 $h$의 관계를 찾는다. 그 관계가 안정성의 조건이다. 해가 자라지 않는 방정식이면 먼저 $|g(\xi)| \le 1$을 시험한다.

**안 되는 때.** 경계가 있거나 계수가 자리에 따라 변하면 아래의 정리는 아무것도 보장하지 않는다. 그때 이 계산은 시험 삼아 하는 어림이고, 증명은 행렬의 고유벡터나 최대 원리로 따로 한다. 최댓값으로 재는 안정성도 이 방법으로 나오지 않는다. 비선형 방법에는 파 하나를 넣어 공통 인수를 지우는 단계 2가 통하지 않는다.

**정리.** 다음이 성립한다.

1. (파는 파로 간다) $\{E_\nu : \nu \in Q_N\}$은 $\mathcal{P}_N$의 기저이고 서로 직교한다. 모든 $U^0 \in \mathcal{P}_N$에서 $U^1, U^2, \dots$이 정확히 하나씩 정해지고, $U^0 = E_\nu$이면 $U^m = g(h\nu)^mE_\nu$이다.
2. (가장 좋은 상수) $\mu$를 $\nu \in Q_N$에 걸친 $|g(h\nu)|$의 최댓값이라 하면 모든 $m \ge 0$에서 $\lVert U^m \rVert_h \le \mu^m\lVert U^0 \rVert_h$이고, $U^0 \ne 0$이면서 모든 $m$에서 등호가 성립하는 $U^0$이 있다. 따라서 모든 $U^0$에서 $\lVert U^1 \rVert_h \le \lVert U^0 \rVert_h$인 것은 정확히 모든 $\nu \in Q_N$에서 $|g(h\nu)| \le 1$일 때이다. $b_s$, $c_s$가 모두 실수이면 등호가 성립하는 $U^0$을 실숫값으로 고를 수 있다.
3. (격자를 바꾸어도 고르게 안정할 조건) $T$가 양수이고 $\mathcal{G}$가 $0 < k \le T$인 순서쌍 $(N, k)$의 공집합이 아닌 집합이라 하자. 다음 둘은 동치이다.
   - (i) 실수 $K$가 있어, 모든 $(N, k) \in \mathcal{G}$와 모든 $U^0 \in \mathcal{P}_N$과 $mk \le T$인 모든 $m \ge 0$에서 $\lVert U^m \rVert_h \le K\lVert U^0 \rVert_h$이다.
   - (ii) 실수 $C_0 \ge 0$이 있어, 모든 $(N, k) \in \mathcal{G}$와 모든 $\nu \in Q_N$에서 $|g(h\nu)| \le 1 + C_0k$이다.
:::

:::english
**Notation.** Let $n$ and $N \ge 2$ be natural numbers, $h = 2\pi/N$, $k$ a positive number, and for $\xi, \eta \in \mathbb{R}^n$ let $\langle \xi, \eta \rangle$ be the standard inner product. A function $U : \mathbb{Z}^n \to \mathbb{C}$ is a **periodic grid function** if its values are unchanged when any coordinate is shifted by $N$. The set $\mathcal{P}_N$ of all of them is an $N^n$-dimensional complex vector space, each element being determined by its values on $Q_N = \{0, 1, \dots, N - 1\}^n$. We measure size by
$$
\lVert U \rVert_h = \Bigl( h^n\sum_{l \in Q_N}|U(l)|^2 \Bigr)^{1/2}.
$$
For $\nu \in Q_N$ put $E_\nu(l) = \exp(ih\langle \nu, l \rangle)$.

**Form of the scheme.** Let $S$ be a finite subset of $\mathbb{Z}^n$ and $b_s$, $c_s$ ($s \in S$) complex numbers, which may depend on $N$ and $k$. From $U^m \in \mathcal{P}_N$ we find $U^{m+1} \in \mathcal{P}_N$ such that
$$
\begin{aligned}
&\sum_{s \in S} b_sU^{m+1}(l + s) \\
&\quad = \sum_{s \in S} c_sU^m(l + s)
\end{aligned}
$$
for all $l \in \mathbb{Z}^n$. For $\xi \in \mathbb{R}^n$ put
$$
\begin{aligned}
B(\xi) &= \sum_{s \in S} b_s\exp(i\langle s, \xi \rangle), \\
C(\xi) &= \sum_{s \in S} c_s\exp(i\langle s, \xi \rangle)
\end{aligned}
$$
and assume $B(h\nu) \ne 0$ for all $\nu \in Q_N$. Where $B(\xi) \ne 0$, $g(\xi) = C(\xi)/B(\xi)$ is called the **amplification factor** of the scheme.

**When it applies.** The scheme is linear, its coefficients do not depend on the grid point $l$ or the step $m$, and the grid is periodic.

**Procedure.**

1. Drop the source and substitute $U^m(l) = g^m\exp(i\langle l, \xi \rangle)$ into the scheme.
2. Cancel the common factor $g^m\exp(i\langle l, \xi \rangle)$ and solve for $g = g(\xi)$. The identity $2 - \exp(it) - \exp(-it) = 4(\sin\tfrac{t}{2})^2$ shortens the formulas.
3. Find the largest value of $|g(\xi)|$ over all $\xi$.
4. Find the relation between $k$ and $h$ under which $|g(\xi)| \le 1 + C_0k$ for some constant $C_0 \ge 0$ independent of the grid. That relation is the stability condition. If solutions of the equation do not grow, try $|g(\xi)| \le 1$ first.

**When it fails.** If there is a boundary, or the coefficients vary in space, the theorem below guarantees nothing. The computation is then only a trial estimate, and a proof has to come separately from eigenvectors of the matrix or a maximum principle. Nor does the method give stability in the maximum norm. For nonlinear schemes, step 2, cancelling the common factor after inserting a single wave, does not work.

**Theorem.** The following hold.

1. (Waves go to waves) $\{E_\nu : \nu \in Q_N\}$ is a basis of $\mathcal{P}_N$ and its elements are mutually orthogonal. For every $U^0 \in \mathcal{P}_N$ the functions $U^1, U^2, \dots$ are uniquely determined, and if $U^0 = E_\nu$, then $U^m = g(h\nu)^mE_\nu$.
2. (The best constant) Let $\mu$ be the maximum of $|g(h\nu)|$ over $\nu \in Q_N$. Then $\lVert U^m \rVert_h \le \mu^m\lVert U^0 \rVert_h$ for all $m \ge 0$, and there is $U^0 \ne 0$ for which equality holds for all $m$. Hence $\lVert U^1 \rVert_h \le \lVert U^0 \rVert_h$ for all $U^0$ if and only if $|g(h\nu)| \le 1$ for all $\nu \in Q_N$. If all $b_s$, $c_s$ are real, the $U^0$ giving equality can be chosen real-valued.
3. (Uniform stability over grids) Let $T$ be positive and $\mathcal{G}$ a nonempty set of pairs $(N, k)$ with $0 < k \le T$. The following are equivalent.
   - (i) There is a real number $K$ such that $\lVert U^m \rVert_h \le K\lVert U^0 \rVert_h$ for all $(N, k) \in \mathcal{G}$, all $U^0 \in \mathcal{P}_N$ and all $m \ge 0$ with $mk \le T$.
   - (ii) There is a real number $C_0 \ge 0$ such that $|g(h\nu)| \le 1 + C_0k$ for all $(N, k) \in \mathcal{G}$ and all $\nu \in Q_N$.
:::

## 직관

방 안의 소리가 점점 커지는지 알고 싶다면, 높이가 다른 음을 하나씩 틀어 보면 됩니다. 모든 음이 저마다 작아지면 섞인 소리도 작아집니다. 차분법에서 그 "음"이 $E_\nu$입니다. 계수가 자리마다 같으면 음 하나를 넣었을 때 같은 음이 나오고, 바뀌는 것은 곱해지는 수 $g$뿐입니다. 그래서 행렬 전체를 보지 않고 수 하나의 크기만 보아도 됩니다.

$|g| \le 1$이 아니라 $|g| \le 1 + C_0k$를 허락하는 까닭은 걸음의 수에 있습니다. 시각 $T$까지 가는 데 약 $T/k$걸음이 듭니다. 걸음마다 $1 + C_0k$배가 되어도 모두 곱하면 $\exp(C_0T)$ 이하이고, 이것은 격자를 아무리 잘게 해도 그대로입니다. 반대로 걸음마다 $1.01$배가 되면 걸음이 많아질수록 결과가 한없이 커집니다. 방정식의 해 자체가 자라는 경우에는 이 여유가 꼭 필요합니다.

[[theta-scheme-for-the-heat-equation|열방정식의 θ-방법]]에서는 양 끝의 값이 $0$인 격자에서 같은 일을 했습니다. 거기서는 사인 벡터가 우연히 행렬의 고유벡터여서 경계가 있어도 증명이 되었습니다. 경계의 조건이나 계수가 달라지면 사인 벡터가 더는 고유벡터가 아닐 수 있으므로, 위의 "안 되는 때"를 늘 확인해야 합니다.

## 왜 올바른가

**(1)의 증명.** $\mathcal{P}_N$에 내적 $\langle U, V \rangle_h = h^n\sum_{l \in Q_N}U(l)\overline{V(l)}$를 주면 그 노름이 $\lVert \cdot \rVert_h$이다. 이것은 $Q_N$의 원소를 늘어놓아 [[standard-complex-inner-product|표준내적]]에 양수 $h^n$을 곱한 것이다. $\nu, \kappa \in Q_N$이면 [[addition-law-of-complex-exponential|덧셈 법칙]]에 의해
$$
\begin{aligned}
&\langle E_\nu, E_\kappa \rangle_h \\
&\quad = h^n\prod_{a=1}^{n}\sum_{p=0}^{N-1}z_a^p, \\
&z_a = \exp\Bigl( \frac{2\pi i(\nu_a - \kappa_a)}{N} \Bigr)
\end{aligned}
$$
이다. $\nu \ne \kappa$이면 $\nu_a \ne \kappa_a$인 $a$가 있고, $0 < |\nu_a - \kappa_a| < N$이므로 [[roots-of-unity|1의 N제곱근]]의 (1)에 의해 $z_a \ne 1$, $z_a^N = 1$이다. $(z_a - 1)\sum_{p=0}^{N-1}z_a^p = z_a^N - 1 = 0$이므로 그 인수가 $0$이고 내적도 $0$이다. $\nu = \kappa$이면 내적은 $h^nN^n = (2\pi)^n$이다. 따라서 $(2\pi)^{-n/2}E_\nu$들은 길이가 $N^n$인 정규직교 열이고, [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]]의 (1)에 의해 $\mathcal{P}_N$의 정규직교 기저이다.

$E_\nu(l + s) = \exp(i\langle s, h\nu \rangle)E_\nu(l)$이므로, $U^m = \sum_{\nu \in Q_N}\alpha_\nu E_\nu$, $U^{m+1} = \sum_{\nu \in Q_N}\beta_\nu E_\nu$로 적으면 방법의 식은
$$
\begin{aligned}
&\sum_{\nu \in Q_N}B(h\nu)\beta_\nu E_\nu \\
&\quad = \sum_{\nu \in Q_N}C(h\nu)\alpha_\nu E_\nu
\end{aligned}
$$
가 된다. $E_\nu$가 기저이므로 이것은 모든 $\nu$에서 $B(h\nu)\beta_\nu = C(h\nu)\alpha_\nu$라는 것과 같고, $B(h\nu) \ne 0$이므로 $\beta_\nu = g(h\nu)\alpha_\nu$로 정확히 하나 정해진다. $m$에 대한 귀납으로 나머지가 나온다.

**(2)의 증명.** $U^0 = \sum_{\nu \in Q_N}\alpha_\nu E_\nu$이면 (1)과 [[orthonormal-basis-of-complex-inner-product-space|파스발 항등식]](그 항목의 (3))에 의해
$$
\begin{aligned}
\lVert U^m \rVert_h^2 &= (2\pi)^n\sum_{\nu \in Q_N}|g(h\nu)|^{2m}|\alpha_\nu|^2 \\
&\le \mu^{2m}\lVert U^0 \rVert_h^2
\end{aligned}
$$
이다. $|g(h\nu)| = \mu$인 $\nu$를 골라 $U^0 = E_\nu$로 두면 등호가 성립한다. $m = 1$의 경우에서 둘째 문장을 얻는다.

$b_s$, $c_s$가 실수라 하자. 이때 $U^0$이 실숫값이면, $U^1$의 켤레도 같은 방법의 식을 만족하므로 $U^1$은 실숫값이다. 위의 $\nu$에 대하여 $U^0(l) = \operatorname{Re}E_\nu(l)$로 둔다. $U^0(0) = 1$이므로 $U^0 \ne 0$이다. $\overline{E_\nu}$는 각 좌표가 $-\nu_a$와 $N$의 배수만큼 다른 $\nu' \in Q_N$의 $E_{\nu'}$이고, 계수가 실수이므로 $g(h\nu') = \overline{g(h\nu)}$이다. 따라서 $\alpha_\nu \ne 0$이거나 $\alpha_{\nu'} \ne 0$인 성분에 곱해지는 수의 절댓값이 모두 $\mu$이고, 위의 식에서 등호가 성립한다.

**(3)의 증명.** (ii)이면 (2)와 $1 + C_0k \le \exp(C_0k)$([[laws-of-exponential-function|지수함수의 성질]]의 (4))에 의해 $mk \le T$일 때 $\mu^m \le \exp(C_0mk) \le \exp(C_0T)$이므로 $K = \exp(C_0T)$가 (i)을 만족한다.

(i)이라 하자. $K$를 더 큰 수로 바꾸어 $K \ge 1$로 둔다. $(N, k) \in \mathcal{G}$이고 그 격자에서의 $\mu$가 $1$보다 크다고 하자. $mk \le T$인 가장 큰 자연수 $m$을 잡으면 $k \le T$이므로 $m \ge 1$이고, $2m \ge m + 1 > T/k$이다. (2)의 등호와 (i)에 의해 $\mu^m \le K$이다. [[bernoulli-inequality|베르누이 부등식]]에 의해
$$
\Bigl( 1 + \frac{K - 1}{m} \Bigr)^m \ge K \ge \mu^m
$$
이므로
$$
\begin{aligned}
\mu &\le 1 + \frac{K - 1}{m} \\
&\le 1 + \frac{2(K - 1)}{T}k
\end{aligned}
$$
이다. $\mu \le 1$인 격자에서도 이 부등식은 성립한다. $C_0 = 2(K - 1)/T$는 격자와 무관하다.

## 예시와 반례

:::example[처음부터 끝까지: 열이 생기는 항이 있는 양함수 차분법]
$c$가 실수이고 방정식이 $\partial_tu = \partial_1\partial_1u + cu$라 합시다. 시각에는 앞으로 가는 차분, 자리에는 이계 차분을 쓰고 $r = k/h^2$으로 둡니다. 안정한 격자비를 찾습니다.

**쓸 수 있는가.** 선형이고 계수가 상수입니다. 주기격자에서 계산합니다.

**단계 1.** 방법의 식은
$$
\begin{aligned}
&U^{m+1}(l) = U^m(l) \\
&\quad + r\bigl( U^m(l+1) - 2U^m(l) \\
&\qquad\quad + U^m(l-1) \bigr) \\
&\quad + ckU^m(l)
\end{aligned}
$$
입니다. 여기에 $U^m(l) = g^m\exp(il\xi)$를 넣습니다.

**단계 2.** 공통 인수를 지우면
$$
\begin{aligned}
&g(\xi) \\
&= 1 + r\bigl( \exp(i\xi) - 2 + \exp(-i\xi) \bigr) \\
&\quad + ck \\
&= 1 - 4r\Bigl( \sin\frac{\xi}{2} \Bigr)^2 + ck
\end{aligned}
$$
입니다.

**단계 3.** $(\sin\tfrac{\xi}{2})^2$은 $0$부터 $1$까지의 값을 가집니다. 그래서 $g(\xi)$는 $1 - 4r + ck$와 $1 + ck$ 사이에 있습니다.

**단계 4.** $r \le \tfrac{1}{2}$이면 $-1 \le 1 - 4r(\sin\tfrac{\xi}{2})^2 \le 1$이므로 $|g(\xi)| \le 1 + |c|k$입니다. $C_0 = |c|$로 안정합니다. 이번에는 $r > \tfrac{1}{2}$을 고정하고 짝수 $N$만 보겠습니다. $\xi = \pi$는 격자의 진동수이고 $g(\pi) = 1 - 4r + ck$입니다. $k = rh^2$은 $0$으로 가지만 $|1 - 4r| > 1$은 그대로이므로 (3)의 (ii)가 성립하지 않습니다.

**답.** $r \le \tfrac{1}{2}$이면 안정하고, $\tfrac{1}{2}$보다 큰 고정된 격자비로는 안정하지 않습니다. $c > 0$이면 $g(0) = 1 + ck > 1$입니다. 참해 $\exp(ct)$도 자라므로 이것은 결함이 아닙니다.
:::

:::example[여러 차원의 양함수 차분법]
$n$차원 열방정식에서 각 방향의 간격을 $h$로 같게 하고 양함수 차분법을 쓰면 단계 2의 결과는
$$
g(\xi) = 1 - 4r\sum_{a=1}^{n}\Bigl( \sin\frac{\xi_a}{2} \Bigr)^2
$$
입니다. 가장 작은 값은 $1 - 4nr$입니다. 모든 $\xi$에서 $|g(\xi)| \le 1$인 것은 정확히 $r \le \tfrac{1}{2n}$일 때입니다. 곧 한 차원에서는 $\tfrac{1}{2}$, 두 차원에서는 $\tfrac{1}{4}$, 세 차원에서는 $\tfrac{1}{6}$입니다. 차원이 늘면 점도 많아지고 걸음도 짧아집니다.
:::

:::counterexample[열방정식에서 언제나 불안정한 도약법]
시각의 도함수를 가운데 차분으로 바꾸면 더 정확할 것처럼 보입니다.
$$
\begin{aligned}
&U^{m+1}(l) - U^{m-1}(l) \\
&\quad = 2r\bigl( U^m(l+1) - 2U^m(l) \\
&\qquad\quad + U^m(l-1) \bigr)
\end{aligned}
$$
이것을 **도약법**(leapfrog scheme)이라 합니다. 이 방법은 앞의 두 걸음을 쓰므로 위의 정리에 들어가지 않습니다. 그래도 파 하나를 넣는 계산은 할 수 있습니다. $a = 4r(\sin\tfrac{\xi}{2})^2$으로 두면 $g^2 + 2ag - 1 = 0$이고 두 근은 $-a \pm \sqrt{a^2 + 1}$입니다. $a > 0$이면 한 근의 절댓값이 $a + \sqrt{a^2 + 1} > 1$입니다. 두 근의 곱이 $-1$이므로 다른 근의 절댓값은 $1$보다 작습니다. 앞의 근으로 만든 $U^m(l) = g^m\exp(il\xi)$는 이 방법의 식을 만족하면서 한없이 커집니다. $r$이 아무리 작아도 고정되어 있으면 그렇고, $\xi = \pi$에서는 걸음마다 $4r + \sqrt{16r^2 + 1}$배입니다.
:::

:::counterexample[증폭 인자는 통과하고 최댓값은 통과하지 못하는 방법]
크랭크–니컬슨 차분법의 증폭 인자는 $g(\xi) = \dfrac{1 - 2r(\sin\tfrac{\xi}{2})^2}{1 + 2r(\sin\tfrac{\xi}{2})^2}$이고 모든 $r$에서 절댓값이 $1$ 이하입니다. 그런데 $N = 2$인 주기격자에서 $U^0(0) = 1$, $U^0(1) = 0$으로 시작하면 $U^0 = \tfrac{1}{2}(E_0 + E_1)$이므로
$$
U^1(0) = \frac{1}{2}\Bigl( 1 + \frac{1 - 2r}{1 + 2r} \Bigr) = \frac{1}{1 + 2r}
$$
이고 $U^1(1) = \tfrac{2r}{1 + 2r}$입니다. 여기서는 음수가 나오지 않습니다. 격자가 성기기 때문입니다. $N = 4$이고 $r = 3$이면 $(\sin\tfrac{\xi}{2})^2$의 값은 $0, \tfrac{1}{2}, 1, \tfrac{1}{2}$이고 곱해지는 수는 $1, -\tfrac{1}{2}, -\tfrac{5}{7}, -\tfrac{1}{2}$입니다. 한 점에만 $1$을 둔 초깃값에서 그 점의 첫 값은 네 수의 평균 $-\tfrac{5}{28}$입니다. 증폭 인자만 보고 부호가 지켜진다고 말할 수 없습니다.
:::

## 확인 질문

:::check[음함수 차분법을 절차대로 해석하면 조건이 어떻게 되는가?]
식 $U^{m+1}(l) - r\bigl( U^{m+1}(l+1) - 2U^{m+1}(l) + U^{m+1}(l-1) \bigr) = U^m(l)$에 파를 넣으면 $g\bigl( 1 + 4r(\sin\tfrac{\xi}{2})^2 \bigr) = 1$입니다. 분모가 $1$ 이상이므로 모든 $r$에서 $0 < g(\xi) \le 1$입니다. 격자비의 제한이 없습니다.
:::

:::check[걸음마다 $|g| = 1 + \sqrt{k}$인 성분이 격자마다 있다면 (3)의 (ii)를 만족하는가? 간격 $k$는 $0$으로 간다고 하자.]
만족하지 않습니다. $1 + \sqrt{k} \le 1 + C_0k$이려면 $C_0 \ge 1/\sqrt{k}$이어야 하는데, $k$가 작아지면 오른쪽이 한없이 커집니다. 한 걸음에 늘어나는 비율이 $0$으로 가더라도 $k$에 비례하는 빠르기가 아니면 모자랍니다.
:::
