---
title: 양함수 방법이 안 되는 까닭과 되는 조건
title_en: When Explicit Schemes for the Schrödinger Equation Fail or Work
aliases: [슈뢰딩거 방정식의 양함수 방법, 슈뢰딩거 방정식의 오일러 방법, 슈뢰딩거 방정식의 도약법, 실수부와 허수부를 번갈아 고치는 방법, explicit schemes for the Schrödinger equation, leapfrog for the Schrödinger equation, symplectic Euler method]
kind: proposition
field: numerical-analysis
msc: ["65M06", "65M12", "65L20"]
level: grad
summary: "자리만 격자로 바꾼 슈뢰딩거 방정식은 고윳값이 모두 허수축에 있다. 그래서 오일러 방법은 걸음이 아무리 작아도 고윳값이 0 이 아닌 모든 성분을 키우고, 걸음을 자리 간격의 네제곱만큼 줄여야 겨우 유계이다. 도약법, 고전적 4단 룽게–쿠타 방법, 실수부와 허수부를 번갈아 고치는 방법은 걸음이 자리 간격의 제곱쯤이면 유계이며 그 정확한 경계를 구한다. 후진 오일러 방법은 언제나 유계이지만 제곱합을 잃는다."
requires: [absolute-value, order-properties-of-reals, mathematical-induction, real-power, exponential-function, convex-function, complex-field, modulus-of-complex-number, complex-inner-product-space, complex-cauchy-schwarz-inequality, norm-in-inner-product-space, matrix-product, leapfrog-scheme, absolute-stability-region, crank-nicolson-for-the-schrodinger-equation]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Multistep Methods 절의 예, init_value_probl.tex:6717-6784"
    checked: original
    note: "오일러 방법에서는 |1 + hμ| < 1 인 원판이 나온다. 안정 다항식이 −λ² + 1 + 2hμλ 인 방법에서는 크기가 1 인 근이 나오는 hμ 가 허수축의 선분 {ri : −1 ≤ r ≤ 1} 이라고 계산한다. 이 다항식에 hμ = −ikμ 를 넣은 것이 (2)의 근의 방정식과 같다. 출처는 그래서 절대 안정 영역이 비어 있다고 적고, 앞의 예에서 이 방법이 수렴하지 않는 까닭으로 든다. 선분의 끝과 안을 가르는 (2)의 판정과 보존량은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "1.7.1절 Forward-backward discretization, 식 (1.50)–(1.55), p.46–47"
    checked: original
    note: "진동 방정식의 두 일계 방정식 가운데 하나에는 앞의 값을, 다른 하나에는 방금 구한 새 값을 쓰는 방법이 있고, 'symplectic Euler' 를 비롯한 여러 이름을 적는다. (4)는 이것을 슈뢰딩거 방정식의 실수부와 허수부에 쓴 것이다. (4)의 유계의 판정과 보존량의 증명은 이 사이트에서 썼다."
  - ref: mennemann-juengel-pml-and-transparent-boundaries
    loc: "2.2절 Wave packets, p.13"
    checked: original
    note: "고전적 룽게–쿠타 방법을 슈뢰딩거 방정식에 쓰면 조건부로만 안정하고 노름이 정확히 보존되지 않는다는 설명과, 조화진동자에서 걸음 십만 번 뒤의 노름의 어긋남을 잰 계산이 있다. 안정하려면 시간의 걸음이 간격의 제곱의 상수배보다 작아야 한다는 것도 다른 논문에서 인용한다. (3)의 판정은 절대 안정 영역 항목의 계산으로 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\ell$, $J$, $h$, $V$, $k$, $t_m$과 $\mathcal{V}_J$, $\mathcal{V}_J^{\mathbb{C}}$, $\langle \cdot, \cdot \rangle_h$, $\lVert \cdot \rVert_h$, $L_h$는 [[crank-nicolson-for-the-schrodinger-equation|슈뢰딩거 방정식의 크랭크–니컬슨 방법]]의 것이고, $Z^1, \dots, Z^{J-1}$과 $\mu_1, \dots, \mu_{J-1}$은 그 (1)의 (ii)의 고유벡터와 고윳값이다. $\mu_* = \max_n|\mu_n|$이라 하고 $\mu_* > 0$이라 가정한다. 모든 $x$에서 $|V(x)| \le V_0$인 실수 $V_0$이 있다고 하자. 같은 곳에 의해
$$
\frac{1}{h^2} - V_0 \le \mu_* \le \frac{2}{h^2} + V_0
$$
이다. 자리만 격자로 바꾼 방정식 $iy' = L_hy$에 여러 방법을 쓴다. $U^m$은 모두 $\mathcal{V}_J^{\mathbb{C}}$의 원소이다.

1. (**오일러 방법**) $U^{m+1} = U^m - ikL_hU^m$이라 하자.
   - (i) $U^0 = Z^n$이면 $\lVert U^m \rVert_h = (1 + k^2\mu_n^2)^{m/2}$이다. 모든 $U^0$에서
     $$
     \begin{aligned}
     &\lVert U^0 \rVert_h \le \lVert U^m \rVert_h \\
     &\ \le (1 + k^2\mu_*^2)^{m/2}\lVert U^0 \rVert_h
     \end{aligned}
     $$
     이고, $L_hU^0 \ne 0$이면 $k > 0$이 아무리 작아도 $m \to \infty$일 때 $\lVert U^m \rVert_h \to \infty$이다.
   - (ii) $\ell$, $V$와 $T > 0$을 고정하고, $\mathcal{G}$가 $J \ge 2$, $0 < k \le T$이고 $\mu_* > 0$인 순서쌍 $(J, k)$의 집합이라 하자. $\mathcal{G}$의 모든 $(J, k)$와 모든 $U^0$, $t_m \le T$인 모든 $m$에서 $\lVert U^m \rVert_h \le K\lVert U^0 \rVert_h$인 실수 $K$가 있는 것은 정확히, $\mathcal{G}$의 모든 $(J, k)$에서 $k \le Ch^4$인 실수 $C$가 있을 때이다.
2. (**도약법**) $U^0$, $U^1$이 주어지고 $m \ge 1$에서 $U^{m+1} = U^{m-1} - 2ikL_hU^m$이라 하자.
   - (i) $\lVert U^{m+1} \rVert_h^2 + \lVert U^m \rVert_h^2 - 2k\operatorname{Im}\langle L_hU^m, U^{m+1} \rangle_h$는 $m \ge 0$에 따라 변하지 않는다.
   - (ii) $k\mu_* < 1$이면 모든 $m$에서
     $$
     \begin{aligned}
     &\lVert U^m \rVert_h^2 \\
     &\le \frac{1 + k\mu_*}{1 - k\mu_*} \\
     &\quad \cdot \bigl( \lVert U^0 \rVert_h^2 + \lVert U^1 \rVert_h^2 \bigr)
     \end{aligned}
     $$
     이다. $k\mu_* \ge 1$이면 $(\lVert U^m \rVert_h)$가 유계가 아닌 $U^0$, $U^1$이 있다. $k < \dfrac{h^2}{2 + V_0h^2}$이면 $k\mu_* < 1$이다.
3. (**고전적 4단 룽게–쿠타 방법**) $R(z) = 1 + z + \tfrac{1}{2}z^2 + \tfrac{1}{6}z^3 + \tfrac{1}{24}z^4$이고 $U^{m+1} = R(-ikL_h)U^m$이라 하자.
   - (i) 모든 $U^0$과 $m$에서 $\lVert U^m \rVert_h \le \lVert U^0 \rVert_h$인 것은 정확히 $k\mu_* \le 2\sqrt{2}$일 때이다. $k\mu_* > 2\sqrt{2}$이면 $(\lVert U^m \rVert_h)$가 유계가 아닌 $U^0$이 있다.
   - (ii) $k\mu_* \le 2$이면 $\lVert U^m \rVert_h^2 \ge \bigl( 1 - \tfrac{1}{72}(k\mu_*)^6 \bigr)^m\lVert U^0 \rVert_h^2$이다.
4. (**실수부와 허수부를 번갈아 고치기**) $P^0, Q^0 \in \mathcal{V}_J$이고 $m \ge 0$에서
   $$
   \begin{aligned}
   P^{m+1} &= P^m + kL_hQ^m, \\
   Q^{m+1} &= Q^m - kL_hP^{m+1}
   \end{aligned}
   $$
   이라 하자. $U^m = P^m + iQ^m$으로 둔다.
   - (i) $\lVert U^m \rVert_h^2 + k\langle L_hP^m, Q^m \rangle_h$는 $m$에 따라 변하지 않는다.
   - (ii) $k\mu_* < 2$이면 $\lVert U^m \rVert_h^2 \le \dfrac{2 + k\mu_*}{2 - k\mu_*}\lVert U^0 \rVert_h^2$이다. $k\mu_* \ge 2$이면 $(\lVert U^m \rVert_h)$가 유계가 아닌 $P^0$, $Q^0$이 있다.
5. (**후진 오일러 방법**) 모든 $k > 0$에서 $U^{m+1} + ikL_hU^{m+1} = U^m$인 $U^{m+1}$이 정확히 하나 있고 $\lVert U^{m+1} \rVert_h \le \lVert U^m \rVert_h$이다. 등호는 정확히 $L_hU^m = 0$일 때 성립한다. $U^0 = Z^n$이면 $\lVert U^m \rVert_h = (1 + k^2\mu_n^2)^{-m/2}$이다.
:::

:::english
Let $\ell$, $J$, $h$, $V$, $k$, $t_m$, $\mathcal{V}_J$, $\mathcal{V}_J^{\mathbb{C}}$, $\langle \cdot, \cdot \rangle_h$, $\lVert \cdot \rVert_h$ and $L_h$ be as in the entry on the Crank–Nicolson method for the Schrödinger equation, and let $Z^n$, $\mu_n$ be the eigenvectors and eigenvalues in its (1)(ii). Put $\mu_* = \max_n|\mu_n|$ and assume $\mu_* > 0$. Let $V_0$ be a real number with $|V(x)| \le V_0$ for all $x$; then $\frac{1}{h^2} - V_0 \le \mu_* \le \frac{2}{h^2} + V_0$. Several methods are applied to the semi-discrete equation $iy' = L_hy$. All $U^m$ are elements of $\mathcal{V}_J^{\mathbb{C}}$.

1. (**Euler's method**) Let $U^{m+1} = U^m - ikL_hU^m$.
   - (i) If $U^0 = Z^n$, then $\lVert U^m \rVert_h = (1 + k^2\mu_n^2)^{m/2}$. For every $U^0$, $\lVert U^0 \rVert_h \le \lVert U^m \rVert_h \le (1 + k^2\mu_*^2)^{m/2}\lVert U^0 \rVert_h$, and if $L_hU^0 \ne 0$, then $\lVert U^m \rVert_h \to \infty$ as $m \to \infty$, however small $k > 0$ is.
   - (ii) Fix $\ell$, $V$ and $T > 0$, and let $\mathcal{G}$ be a set of pairs $(J, k)$ with $J \ge 2$, $0 < k \le T$ and $\mu_* > 0$. There is a real number $K$ with $\lVert U^m \rVert_h \le K\lVert U^0 \rVert_h$ for all $(J, k) \in \mathcal{G}$, all $U^0$ and all $m$ with $t_m \le T$ if and only if there is a real number $C$ with $k \le Ch^4$ for all $(J, k) \in \mathcal{G}$.
2. (**Leapfrog**) Let $U^0$, $U^1$ be given and $U^{m+1} = U^{m-1} - 2ikL_hU^m$ for $m \ge 1$.
   - (i) $\lVert U^{m+1} \rVert_h^2 + \lVert U^m \rVert_h^2 - 2k\operatorname{Im}\langle L_hU^m, U^{m+1} \rangle_h$ does not depend on $m \ge 0$.
   - (ii) If $k\mu_* < 1$, then $\lVert U^m \rVert_h^2 \le \frac{1 + k\mu_*}{1 - k\mu_*}\bigl( \lVert U^0 \rVert_h^2 + \lVert U^1 \rVert_h^2 \bigr)$ for all $m$. If $k\mu_* \ge 1$, there are $U^0$, $U^1$ for which $(\lVert U^m \rVert_h)$ is unbounded. If $k < \frac{h^2}{2 + V_0h^2}$, then $k\mu_* < 1$.
3. (**The classical Runge–Kutta method**) Let $R(z) = 1 + z + \tfrac{1}{2}z^2 + \tfrac{1}{6}z^3 + \tfrac{1}{24}z^4$ and $U^{m+1} = R(-ikL_h)U^m$.
   - (i) $\lVert U^m \rVert_h \le \lVert U^0 \rVert_h$ for all $U^0$ and $m$ if and only if $k\mu_* \le 2\sqrt{2}$. If $k\mu_* > 2\sqrt{2}$, there is a $U^0$ for which $(\lVert U^m \rVert_h)$ is unbounded.
   - (ii) If $k\mu_* \le 2$, then $\lVert U^m \rVert_h^2 \ge \bigl( 1 - \tfrac{1}{72}(k\mu_*)^6 \bigr)^m\lVert U^0 \rVert_h^2$.
4. (**Updating real and imaginary parts in turn**) Let $P^0, Q^0 \in \mathcal{V}_J$, $P^{m+1} = P^m + kL_hQ^m$ and $Q^{m+1} = Q^m - kL_hP^{m+1}$ for $m \ge 0$, and $U^m = P^m + iQ^m$.
   - (i) $\lVert U^m \rVert_h^2 + k\langle L_hP^m, Q^m \rangle_h$ does not depend on $m$.
   - (ii) If $k\mu_* < 2$, then $\lVert U^m \rVert_h^2 \le \frac{2 + k\mu_*}{2 - k\mu_*}\lVert U^0 \rVert_h^2$. If $k\mu_* \ge 2$, there are $P^0$, $Q^0$ for which $(\lVert U^m \rVert_h)$ is unbounded.
5. (**The backward Euler method**) For every $k > 0$ there is exactly one $U^{m+1}$ with $U^{m+1} + ikL_hU^{m+1} = U^m$, and $\lVert U^{m+1} \rVert_h \le \lVert U^m \rVert_h$ with equality exactly when $L_hU^m = 0$. If $U^0 = Z^n$, then $\lVert U^m \rVert_h = (1 + k^2\mu_n^2)^{-m/2}$.
:::

## 직관

원을 따라 걷는다고 합시다. 매 순간 가야 할 방향은 원의 접선입니다. 접선 방향으로 똑바로 한 걸음을 떼면 발은 반드시 원 바깥에 놓입니다. 걸음이 작으면 조금만 벗어나지만, 안쪽으로 돌아오는 일은 없습니다. 오일러 방법이 이렇게 걷습니다. 슈뢰딩거 방정식의 성분은 고윳값이 $0$인 것만 빼고 모두 원 위를 돌므로 걸음마다 커집니다.

걸음을 줄이면 얼마나 나아질까요? 한 걸음에 늘어나는 비율은 $(k\mu)^2/2$쯤이고 걸음의 수는 $T/k$이므로 모두 $k\mu^2T/2$만큼의 지수로 커집니다. 격자에서 가장 큰 $\mu$는 $2/h^2$쯤입니다. 그래서 $k$가 $h^4$쯤은 되어야 합니다. 자리 간격을 반으로 줄이면 걸음의 수가 $16$배가 된다는 뜻이고, 실제로는 쓸 수 없습니다. [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]은 $k \le h^2/2$이면 되었습니다. 거기서는 성분이 줄어드는 쪽이어서 조금 벗어나도 여유가 있었습니다.

고치는 방법은 여럿입니다. 도약법은 지금의 방향을 보고 한 걸음 전의 자리에서 두 걸음을 뜁니다. 앞뒤가 대칭이어서 바깥으로만 밀리지 않습니다. 룽게–쿠타 방법은 방향을 네 번 재어 원 가까이에 머뭅니다. 번갈아 고치는 방법은 실수부를 먼저 고치고, 고친 실수부를 써서 허수부를 고칩니다. 셋 다 걸음이 $h^2$쯤이면 됩니다.

| 방법 | 유계인 조건 | 제곱합 |
|---|---|---|
| 오일러 | 없음 ($T$까지는 $k \le Ch^4$) | 늘어난다 |
| 도약법 | $k\mu_* < 1$ | 조금 흔들린다 |
| 고전적 4단 룽게–쿠타 | $k\mu_* \le 2\sqrt{2}$ | 조금 준다 |
| 번갈아 고치기 | $k\mu_* < 2$ | 조금 흔들린다 |
| 후진 오일러 | 언제나 | 준다 |
| 크랭크–니컬슨 | 언제나 | 보존된다 |

후진 오일러 방법은 거꾸로 원 안쪽으로 밀립니다. 커지지 않으니 안심이 되지만, 참해에는 없는 감소가 생깁니다. 입자가 저절로 사라지는 계산이 됩니다.

## 증명

:::idea
고유벡터 $Z^n$에서 시작하면 방법마다 수 하나나 $2 \times 2$ 행렬 하나의 거듭제곱 문제가 된다. 유계라는 쪽은 보존되는 이차식을 찾아 모든 초깃값에 한꺼번에 보인다.
:::

:::hint
도약법에서는 $U^{m+1} - U^{m-1} = -2ikL_hU^m$의 양쪽에 $U^{m+1} + U^{m-1}$을 짝지어 실수부를 보라.
:::

:::hint
경계에서는 특성방정식이 중근을 갖는다. 중근 $z$에는 $mz^m$ 꼴의 해가 있다.
:::

:::proof
**$\mu_*$의 범위.** 인용한 (1)의 (ii)에서 $V_- = -V_0$, $V_+ = V_0$으로 둔다. $J \ge 2$이므로 $\cos^2\tfrac{\pi}{2J} \ge \tfrac{1}{2}$이고 $\mu_{J-1} \ge \tfrac{1}{h^2} - V_0$이다. 또 $-V_0 \le \mu_n \le V_0 + \tfrac{2}{h^2}$이다.

아래에서 $U^0 = \sum_na_nZ^n$으로 쓴다. $\{Z^n\}$은 정규직교 기저이므로 $\lVert U^0 \rVert_h^2 = \sum_n|a_n|^2$이다. $L_h$는 기저가 실수 벡터이고 고윳값이 실수이므로 $\langle L_hW, Z \rangle_h = \langle W, L_hZ \rangle_h$이고, $|\langle L_hW, Z \rangle_h| \le \mu_*\lVert W \rVert_h\lVert Z \rVert_h$이다.

**(1).** (i) $U^m = \sum_n(1 - ik\mu_n)^ma_nZ^n$이고 $|1 - ik\mu_n|^2 = 1 + k^2\mu_n^2$이다. $1 \le 1 + k^2\mu_n^2 \le 1 + k^2\mu_*^2$에서 부등식이 나온다. $L_hU^0 \ne 0$이면 $a_n \ne 0$, $\mu_n \ne 0$인 $n$이 있고 $\lVert U^m \rVert_h \ge (1 + k^2\mu_n^2)^{m/2}|a_n| \to \infty$이다.
(ii) $|\mu_n| = \mu_*$인 $Z^n$에서 시작하면 (i)의 둘째 부등식이 등식이 된다. 따라서 $K$가 있다는 것은 $(1 + k^2\mu_*^2)^{m/2} \le K$가 $\mathcal{G}$의 모든 $(J, k)$와 $mk \le T$인 모든 $m$에서 성립한다는 것이다.
$k \le Ch^4$이면 $1 + y \le \exp(y)$와 $h \le \ell$에 의해
$$
\begin{aligned}
&(1 + k^2\mu_*^2)^{m/2} \le \exp\bigl( \tfrac{1}{2}Tk\mu_*^2 \bigr) \\
&\le \exp\Bigl( \tfrac{1}{2}TCh^4\bigl( \tfrac{2}{h^2} + V_0 \bigr)^2 \Bigr) \\
&\le \exp\bigl( \tfrac{1}{2}TC(2 + V_0\ell^2)^2 \bigr)
\end{aligned}
$$
이다. 거꾸로 $K$가 있다고 하자. $K \ge 1$로 보아도 된다. $m$을 $mk \le T$인 가장 큰 정수라 하면 $k \le T$이므로 $m \ge \tfrac{T}{2k}$이다. 따라서 $1 + k^2\mu_*^2 \le K^{2/m} \le K^{4k/T}$이다. $y$에서의 값이 $K^{4y/T}$인 함수는 [[convex-function|볼록]]하고 $0$에서 $1$, $T$에서 $K^4$이므로 $K^{4k/T} \le 1 + \tfrac{k}{T}(K^4 - 1)$이고, $k\mu_*^2 \le \tfrac{K^4 - 1}{T}$이다. $2V_0h^2 \le 1$이면 $\mu_* \ge \tfrac{1}{2h^2}$이므로 $k \le \tfrac{4(K^4 - 1)}{T}h^4$이다. $2V_0h^2 > 1$이면 $k \le T \le 4TV_0^2h^4$이다. 두 상수의 큰 쪽을 $C$로 둔다.

**(2).** (i) $m \ge 1$에서 $U^{m+1} - U^{m-1} = -2ikL_hU^m$과 $U^{m+1} + U^{m-1}$의 내적의 실수부를 잡으면 $\operatorname{Re}(-2ikz) = 2k\operatorname{Im}z$이므로
$$
\begin{aligned}
&\lVert U^{m+1} \rVert_h^2 - \lVert U^{m-1} \rVert_h^2 \\
&= 2k\operatorname{Im}\langle L_hU^m, U^{m+1} \rangle_h \\
&\quad + 2k\operatorname{Im}\langle L_hU^m, U^{m-1} \rangle_h
\end{aligned}
$$
이다. $\langle L_hU^m, U^{m-1} \rangle_h = \langle U^m, L_hU^{m-1} \rangle_h$는 $\langle L_hU^{m-1}, U^m \rangle_h$의 켤레이므로 마지막 항은 $-2k\operatorname{Im}\langle L_hU^{m-1}, U^m \rangle_h$이다. 옮겨 적으면 (i)이다.
(ii) $2k|\langle L_hU^m, U^{m+1} \rangle_h| \le k\mu_*(\lVert U^m \rVert_h^2 + \lVert U^{m+1} \rVert_h^2)$이므로 (i)의 양은 $\lVert U^{m+1} \rVert_h^2 + \lVert U^m \rVert_h^2$의 $1 - k\mu_*$배 이상, $1 + k\mu_*$배 이하이다. $m$에서의 아래 어림과 $0$에서의 위 어림을 이으면 부등식이 나온다.
$|\mu_n| = \mu_*$인 $n$을 잡고 $U^m = z_mZ^n$으로 두면 $z_{m+1} + 2ik\mu_nz_m - z_{m-1} = 0$이다. $k\mu_* > 1$이면 특성방정식 $z^2 + 2ik\mu_nz - 1 = 0$의 두 근은 $-i\bigl( k\mu_n \pm \sqrt{k^2\mu_n^2 - 1} \bigr)$이고 그 가운데 하나의 절댓값은 $k\mu_* + \sqrt{k^2\mu_*^2 - 1} > 1$이다. 그 근 $z$로 $z_m = z^m$을 잡는다. $k\mu_* = 1$이면 $z = -ik\mu_n$이 중근이고 $|z| = 1$이며 $z_m = mz^m$이 점화식을 만족한다. 마지막 말은 $\mu_* \le \tfrac{2}{h^2} + V_0$에서 나온다.

**(3).** $U^m = \sum_nR(-ik\mu_n)^ma_nZ^n$이다. [[absolute-stability-region|절대 안정 영역]]의 (6)의 (ii)에 의해 실수 $y \ne 0$에서
$$
\begin{aligned}
|R(iy)|^2 &= 1 - \frac{y^6}{72} + \frac{y^8}{576} \\
&= 1 - \frac{y^6(8 - y^2)}{576}
\end{aligned}
$$
이고 $y = 0$에서도 그렇다. 이것이 $1$ 이하인 것은 정확히 $y^2 \le 8$일 때이다. 모든 $|k\mu_n|$이 $k\mu_*$ 이하이므로 (i)의 한쪽이 나오고, $k\mu_* > 2\sqrt{2}$이면 $|\mu_n| = \mu_*$인 $Z^n$에서 시작한 값의 노름은 $1$보다 큰 수의 거듭제곱이다. $|y| \le k\mu_*$이면 $|R(iy)|^2 \ge 1 - \tfrac{1}{72}(k\mu_*)^6$이고 $k\mu_* \le 2$이면 오른쪽은 양수이므로 (ii)이다.

**(4).** (i) $P = P^m$, $Q = Q^m$, $P^+ = P^{m+1}$, $Q^+ = Q^{m+1}$이라 하자. $P^+ - P = kL_hQ$와 $P^+ + P$의 내적, $Q^+ - Q = -kL_hP^+$와 $Q^+ + Q$의 내적을 더하면
$$
\begin{aligned}
&\lVert P^+ \rVert_h^2 - \lVert P \rVert_h^2 + \lVert Q^+ \rVert_h^2 - \lVert Q \rVert_h^2 \\
&= k\langle L_hQ, P^+ + P \rangle_h \\
&\quad - k\langle L_hP^+, Q^+ + Q \rangle_h \\
&= k\langle L_hP, Q \rangle_h - k\langle L_hP^+, Q^+ \rangle_h
\end{aligned}
$$
이다. 실수 벡터이므로 $\langle L_hQ, P^+ \rangle_h = \langle L_hP^+, Q \rangle_h$가 지워졌다. 옮겨 적으면 (i)이다.
(ii) $k|\langle L_hP^m, Q^m \rangle_h| \le \tfrac{1}{2}k\mu_*(\lVert P^m \rVert_h^2 + \lVert Q^m \rVert_h^2)$이므로 (i)의 양은 $\lVert U^m \rVert_h^2$의 $1 - \tfrac{1}{2}k\mu_*$배 이상, $1 + \tfrac{1}{2}k\mu_*$배 이하이다. $k\mu_* < 2$이면 부등식이 나온다. $|\mu_n| = \mu_*$인 $n$을 잡고 $\beta = k\mu_n$이라 하자. $P^m = p_mZ^n$, $Q^m = q_mZ^n$으로 두면
$$
\begin{aligned}
p_{m+1} &= p_m + \beta q_m, \\
q_{m+1} &= -\beta p_m + (1 - \beta^2)q_m
\end{aligned}
$$
이다. 이 $2 \times 2$ 행렬은 행렬식이 $1$이고 대각합이 $2 - \beta^2$이다. $|\beta| > 2$이면 대각합이 $-2$보다 작아 두 고윳값은 곱이 $1$인 서로 다른 음수이고, 하나는 절댓값이 $1$보다 크다. 그 고유벡터에서 시작한다. $|\beta| = 2$이면 두 식에서 $p_m + \tfrac{\beta}{2}q_m$은 걸음마다 부호만 바뀐다. $p_0 = 1$, $q_0 = 0$에서 시작하면 $p_m + \tfrac{\beta}{2}q_m = (-1)^m$이고 $p_{m+1} = p_m + 2\bigl( (-1)^m - p_m \bigr) = 2(-1)^m - p_m$이므로 $p_m = (-1)^m(1 - 2m)$이다.

**(5).** 식은 $Z^n$의 계수마다 $(1 + ik\mu_n)b_n = a_n$이고 $|1 + ik\mu_n|^2 = 1 + k^2\mu_n^2 \ge 1$이므로 해가 하나 있고 노름이 늘지 않는다. 등호는 $a_n \ne 0$인 모든 $n$에서 $\mu_n = 0$일 때, 곧 $L_hU^m = 0$일 때이다.
:::

## 예시와 반례

:::example[오일러 방법의 크기]
$\ell = 1$, $V = 0$, $J = 50$이면 $h = 0.02$, $\mu_* \approx 4995$입니다. $t = 0.1$까지 가는 동안 가장 높은 성분이 커지는 배수 $(1 + k^2\mu_*^2)^{m/2}$은 다음과 같습니다.

| $k$ | 걸음 수 | 커지는 배수 |
|---|---|---|
| $h^2/10 = 4 \times 10^{-5}$ | $2500$ | 약 $10^{21}$ |
| $h^2/100 = 4 \times 10^{-6}$ | $25000$ | 약 $150$ |
| $h^4 = 1.6 \times 10^{-7}$ | $625000$ | 약 $1.2$ |

같은 $k = 4 \times 10^{-5}$에서 가장 낮은 성분은 $1.00005$배가 될 뿐입니다. 그래서 처음 천 걸음쯤은 멀쩡해 보입니다. 반올림 오차 $10^{-16}$으로 섞인 높은 성분이 나중에 답 전체를 덮습니다.
:::

:::example[안정한 세 방법의 걸음 수]
$\ell = 1$, $V = 0$일 때 $t = 1$까지 유계인 조건을 지키며 가는 데 필요한 걸음의 수입니다.

| $J$ | 도약법 | 번갈아 고치기 | 4단 룽게–쿠타 |
|---|---|---|---|
| $50$ | $4996$ | $2498$ | $1767$ |
| $100$ | $19996$ | $9998$ | $7070$ |
| $200$ | $79996$ | $39998$ | $28283$ |

룽게–쿠타 방법은 걸음 수가 가장 적지만 한 걸음에 $L_h$를 네 번 곱하므로 일은 오히려 많습니다. [[crank-nicolson-for-the-schrodinger-equation|크랭크–니컬슨 방법]]에는 이런 아래 한계가 없습니다. 정확도가 허락하는 만큼 크게 걸을 수 있고, 대신 걸음마다 연립방정식을 풉니다.
:::

:::example[후진 오일러 방법에서 사라지는 제곱합]
$\ell = 1$, $V = 0$이고 $h$가 아주 작다고 하면 가장 낮은 성분은 $\mu_1 \approx \tfrac{1}{2}\pi^2 \approx 4.93$입니다. $t = 1$에 남는 제곱합 $(1 + k^2\mu_1^2)^{-1/k}$은 $k = 0.1$이면 $0.113$, $k = 0.01$이면 $0.784$, $k = 0.001$이면 $0.976$입니다. 참해에서는 $1$입니다. 걸음을 천 번 나누어도 가장 낮은 성분의 $2\%$가 넘게 사라집니다. 둘째 성분에서는 $\mu$가 네 배이므로 같은 $k = 0.001$에서 $0.677$만 남습니다.
:::

:::counterexample[경계값에서 조금씩 새는 도약법]
$k\mu_* = 1$이고 $|\mu_n| = \mu_*$이면 $U^m = m(-ik\mu_n)^mZ^n$은 도약법의 값입니다. $U^0 = 0$인데도 노름이 $m$으로 커집니다. 지수로 커지는 것은 아니어서 계산에서는 늦게 눈에 띕니다. 조건 $k\mu_* < 1$에서 등호를 뺀 것은 이 때문입니다. 룽게–쿠타 방법의 조건 $k\mu_* \le 2\sqrt{2}$에는 등호가 들어갑니다.
:::

## 확인 질문

:::check[오일러 방법으로 계산하고 걸음마다 $U^m$을 $\lVert U^m \rVert_h$로 나누어 크기를 맞추면 괜찮은가?]
아닙니다. 모든 성분이 같은 배수로 커지는 것이 아니라 $|\mu_n|$이 큰 성분일수록 더 커집니다. 나누고 나면 전체 크기는 맞지만 높은 성분의 비율이 계속 늘어, 마지막에는 $|\mu_n| = \mu_*$인 성분만 남습니다(그 성분이 처음에 $0$이 아니었을 때). 참해에서는 성분의 비율이 변하지 않습니다.
:::

:::check[$V$에 상수 $c$를 더해 도약법의 걸음을 키울 수 있는가?]
어느 정도 됩니다. $V = 0$이면 고윳값은 $0$과 $\tfrac{2}{h^2}$ 사이에 있습니다. $c = -\tfrac{1}{h^2}$을 더하면 $-\tfrac{1}{h^2}$과 $\tfrac{1}{h^2}$ 사이로 옮겨 가 $\mu_*$가 거의 반이 됩니다. 걸음은 약 두 배까지 커집니다. 답에는 나중에 $\exp(ict)$를 곱해 되돌립니다. 다만 낮은 성분의 위상이 이제 빨리 돌므로 위상의 오차는 커집니다.
:::
