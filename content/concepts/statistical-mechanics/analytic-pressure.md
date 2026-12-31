---
title: 외부장이 있을 때 압력의 급수
title_en: Analyticity of the Pressure in a Nonzero Field
aliases: [외부장이 있을 때 압력의 해석성, 외부장이 있을 때의 유일성, analyticity of the pressure, uniqueness in a nonzero field]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "82B26"]
level: undergrad
summary: 격자 위의 이징 모형의 압력은 외부장이 양수일 때 외부장의 지수함수의 거듭제곱의 급수로 쓰인다. 따라서 압력은 외부장이 0이 아닌 곳에서 무한 번 미분가능하고, 플러스와 마이너스 경계 조건의 자화가 같으며, 스핀의 기댓값의 극한은 경계 조건에 따라 달라지지 않는다. 갑작스러운 변화가 일어날 수 있는 외부장은 0뿐이다.
requires: [set, function, finite-set, order-properties-of-reals, absolute-value, strong-induction, natural-logarithm, exponential-function, laws-of-exponential-function, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, higher-derivative, limit-of-sequence, limit-of-sum-and-product, limits-preserve-inequalities, cauchy-sequence, cauchy-iff-convergent, geometric-series, power-series, power-series-comparison-lemma, radius-of-convergence, termwise-differentiation-of-power-series, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, complex-factor-theorem, lattice-ising-model, ising-pressure, infinite-volume-spin-correlations, spontaneous-magnetization, magnetization-as-derivative, uniqueness-from-equal-magnetizations, peierls-argument, lee-yang-circle-theorem]
proof: full
sources:
  - ref: borcea-branden-lee-yang-2
    loc: "8절의 첫머리, Theorem 8.1과 Remark 8.1 (p.22)"
    checked: original
    note: "출처는 분배함수의 근의 위치에 대한 정리를 증명하고, 압력의 급수는 다루지 않는다. Remark 8.1은 상전이가 외부장이 0인 곳에서만 일어난다는 것을 Theorem 8.1의 물리적인 뜻으로 적고, (4)가 이에 대응한다. 이 항목의 증명은 근의 위치만 출처의 정리에서 가져오고, 급수의 계수가 수렴한다는 것을 보여 그 뒤의 결론을 얻는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$d$는 자연수, $\beta$는 $0$ 이상인 실수로 고정한다. 압력 $\psi(\beta, h)$는 [[ising-pressure|압력의 존재]], $m^{+}(\beta, h)$와 $m^{-}(\beta, h)$는 [[spontaneous-magnetization|자발 자화]]의 것이다. 경계 조건 $\eta$, $\Lambda_n$, $\langle \cdot \rangle^{\eta}_{\Lambda_n;\beta,h}$와 국소 함수는 [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]과 [[infinite-volume-spin-correlations|무한 격자의 스핀 상관]]의 것이다. 다음이 성립한다.

1. (급수) 모든 자연수 $k$에서 $|c_k| \le 1/k$인 실수의 수열 $(c_k)$가 있어, $h > 0$인 모든 실수 $h$에서
   $$
   \begin{aligned}
   &\psi(\beta, h) \\
   &\quad = d\beta + h - \sum_{k=1}^{\infty} c_k \exp(-2kh)
   \end{aligned}
   $$
   이다. $c_k$는 $d$와 $\beta$에 따라 정해진다. $h < 0$이면 $\psi(\beta, h) = \psi(\beta, -h)$이다.
2. (무한 번 미분가능) $\psi(\beta, \cdot)$는 $(0, \infty)$와 $(-\infty, 0)$에서 [[higher-derivative|무한 번 미분가능]]하다. $h > 0$이면 $h$에서의 미분계수는
   $$
   1 + 2\sum_{k=1}^{\infty} k\,c_k \exp(-2kh)
   $$
   이다.
3. (유일성) $h \ne 0$이면 $m^{+}(\beta, h) = m^{-}(\beta, h)$이고, $h > 0$일 때 이 값은 (2)의 수이다. 모든 국소 함수 $f$에 대하여, $n$마다 $\Lambda_n$의 경계 조건 $\eta_n$을 어떻게 정하더라도 $\langle f \rangle^{\eta_n}_{\Lambda_n;\beta,h}$는 수렴하고 극한은 경계 조건에 따라 달라지지 않는다.
4. (바뀔 수 있는 곳) $\psi(\beta, \cdot)$가 미분가능하지 않은 점이 있으면 그 점은 $0$이다.
:::

:::english
Fix a natural number $d$ and a real number $\beta \ge 0$. $\psi(\beta, h)$ is the pressure of the Ising model on $\mathbb{Z}^d$, and $m^{+}(\beta, h)$, $m^{-}(\beta, h)$ are the magnetizations of the plus and minus states. The following hold.

1. (Series) There is a sequence $(c_k)$ of real numbers with $|c_k| \le 1/k$ for every natural number $k$ such that $\psi(\beta, h) = d\beta + h - \sum_{k=1}^{\infty} c_k\exp(-2kh)$ for every real $h > 0$. The numbers $c_k$ are determined by $d$ and $\beta$. For $h < 0$, $\psi(\beta, h) = \psi(\beta, -h)$.
2. (Infinite differentiability) $\psi(\beta, \cdot)$ is infinitely differentiable on $(0, \infty)$ and on $(-\infty, 0)$. For $h > 0$ its derivative at $h$ is $1 + 2\sum_{k=1}^{\infty} kc_k\exp(-2kh)$.
3. (Uniqueness) If $h \ne 0$, then $m^{+}(\beta, h) = m^{-}(\beta, h)$, and for $h > 0$ this is the number in (2). For every local function $f$, whatever boundary condition $\eta_n$ of $\Lambda_n$ is given for each $n$, $\langle f \rangle^{\eta_n}_{\Lambda_n;\beta,h}$ converges, and the limit does not depend on the boundary conditions.
4. (Where a change can happen) If $\psi(\beta, \cdot)$ is not differentiable at some point, that point is $0$.
:::

## 직관

외부장이 $0$이고 온도가 낮으면 가운데 스핀은 아주 먼 경계의 영향을 기억할 수 있습니다. 외부장이 조금이라도 있으면 그런 일이 없다는 것이 (3)입니다. 외부장은 모든 자리에서 같은 쪽을 밀고, 영역이 커지면 그 미는 힘의 총합이 경계의 힘을 이깁니다. 이 정리는 그것을 압력이 부드럽다는 사실로 보입니다.

$h$가 클 때 급수의 뜻은 분명합니다. $d\beta + h$는 스핀이 모두 $1$일 때의 몫이고, $\exp(-2h)$는 스핀 하나를 뒤집을 때 외부장이 매기는 값입니다. $\exp(-2h)$의 거듭제곱은 뒤집힌 스핀의 개수를 셉니다. 그런데 이런 전개가 $h$가 작은 양수일 때까지, 그것도 모든 온도에서 성립할 까닭은 보이지 않습니다. 그 까닭이 리–양 원 정리입니다. 근이 모두 단위원 위에 있으므로 원 안쪽인 $0 < \exp(-2h) < 1$ 전체에서 급수가 수렴합니다.

## 증명

:::idea
유한한 상자의 분배함수를 $x = \exp(-2h)$의 다항식으로 쓰고 근으로 인수분해한다. 근의 절댓값이 $1$이므로 로그가 계수의 크기가 고르게 눌린 급수가 된다. 상자를 키우면 함숫값이 수렴한다는 것에서 계수가 하나씩 수렴한다는 것을 얻고, 극한에서도 급수가 남는다.
:::

:::hint
$|\zeta| = 1$일 때 $\ln|x - \zeta|$의 $x$에 대한 도함수는 $\operatorname{Re}\dfrac{1}{x - \zeta}$이다. 이것을 $x$의 등비급수로 써 보자.
:::

:::hint
$|c_k| \le 1/k$이고 급수 $\sum_k c_kx^k$의 값만 안다면 $c_1$을 어떻게 어림하는가? $x$로 나누고 $x$를 작게 해 보자.
:::

:::proof
**근 하나의 몫.** $|\zeta| = 1$인 복소수 $\zeta$와 $-1 < x < 1$인 실수 $x$에서 $x \ne \zeta$이고
$$
|x - \zeta|^2 = x^2 - 2x\operatorname{Re}\zeta + 1 > 0
$$
이다. $\ell(x) = \frac{1}{2}\ln|x - \zeta|^2$으로 두면 $\ell(0) = 0$이고
$$
\begin{aligned}
\ell'(x) &= \frac{x - \operatorname{Re}\zeta}{|x - \zeta|^2} \\
&= \operatorname{Re}\frac{1}{x - \zeta}
\end{aligned}
$$
이다. $\zeta\overline{\zeta} = 1$이므로 $1/(x - \zeta) = -\overline{\zeta}/(1 - \overline{\zeta}x)$이다. [[complex-finite-sum|복소수의 유한 합]]의 (9)에 의해 모든 자연수 $K$에서
$$
\begin{aligned}
&\frac{\overline{\zeta}}{1 - \overline{\zeta}x} - \sum_{k=1}^{K} \overline{\zeta}^{\,k}x^{k-1} \\
&\quad = \frac{\overline{\zeta}^{\,K+1}x^K}{1 - \overline{\zeta}x}
\end{aligned}
$$
이고, 오른쪽의 절댓값은 $|x|^K/(1 - |x|)$ 이하이므로 $0$으로 수렴한다. $\operatorname{Re}\overline{\zeta}^{\,k} = \operatorname{Re}\zeta^k$이므로
$$
\ell'(x) = -\sum_{k=1}^{\infty} \operatorname{Re}(\zeta^k)\,x^{k-1}
$$
이다. $|\operatorname{Re}\zeta^k| \le 1$이므로 [[power-series-comparison-lemma|멱급수의 비교 보조정리]]의 (1)에 의해 급수 $-\sum_{k \ge 1} \operatorname{Re}(\zeta^k)x^k/k$는 $(-1, 1)$에서 수렴하고, [[termwise-differentiation-of-power-series|멱급수의 항별 미분]]의 (2)에 의해 그 합의 도함수는 $\ell'$이다. 두 함수는 $0$에서 값이 같고 도함수가 같으므로([[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)) 모든 $x \in (-1, 1)$에서
$$
\ln|x - \zeta| = -\sum_{k=1}^{\infty} \frac{\operatorname{Re}(\zeta^k)}{k}\,x^k
$$
이다.

**유한한 상자.** $N$을 자연수, $E_N$을 압력의 존재 항목의 상자 $B_N$의 변의 집합이라 하자. 방향마다 변이 $(N - 1)N^{d-1}$개이므로 $|E_N| = d(N - 1)N^{d-1}$이다. $h > 0$이라 하고 $x = \exp(-2h)$로 두면 $0 < x < 1$이다. [[lee-yang-circle-theorem|리–양 원 정리]]를 $B_N$과 그 변의 그래프에 상호작용이 모두 $\beta$인 경우로 쓰면, (4)와 (3)에 의해 절댓값이 $1$인 복소수의 열 $\zeta_1, \dots, \zeta_{N^d}$가 있어
$$
\begin{aligned}
&Z^{\mathrm{f}}_{B_N;\beta,h} = \exp\bigl(\beta|E_N| + hN^d\bigr) \\
&\qquad \cdot (x - \zeta_1) \cdots (x - \zeta_{N^d})
\end{aligned}
$$
이다. 열은 $h$와 관계없다. 왼쪽과 지수함수는 양수이므로 근의 곱도 양의 실수이고, 절댓값을 취하면 $|x - \zeta_j|$의 곱과 같다. 로그를 $N^d$로 나누면
$$
\begin{aligned}
\psi_N(\beta, h) &= d\beta\bigl(1 - N^{-1}\bigr) \\
&\quad + h + g_N(x), \\
g_N(x) &= -\sum_{k=1}^{\infty} c^{(N)}_k x^k, \\
c^{(N)}_k &= \frac{1}{kN^d}\sum_{j=1}^{N^d} \operatorname{Re}(\zeta_j^k)
\end{aligned}
$$
이다. $|c^{(N)}_k| \le 1/k$이다. $N$이 $\infty$로 가면 $\psi_N(\beta, h)$는 $\psi(\beta, h)$로 수렴하므로, 모든 $x \in (0, 1)$에서 $g_N(x)$는 $h = -\frac{1}{2}\ln x$일 때의 $\psi(\beta, h) - d\beta - h$로 수렴한다. 이 극한을 $g(x)$라 하자.

**계수의 수렴.** 자연수 $k$마다 $N$번째 항이 $c^{(N)}_k$인 수열이 수렴한다는 것을 $k$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $j < k$인 모든 $j$에서 성립한다고 하자. $0 < x \le \frac{1}{2}$이면
$$
\begin{aligned}
c^{(N)}_k &= y_N(x) - r_N(x), \\
y_N(x) &= -x^{-k}\Bigl(g_N(x) \\
&\qquad + \sum_{j=1}^{k-1} c^{(N)}_jx^j\Bigr), \\
r_N(x) &= \sum_{j=k+1}^{\infty} c^{(N)}_jx^{j-k}
\end{aligned}
$$
이고, $|c^{(N)}_j| \le 1$이므로 [[geometric-series|등비급수]]의 (2)에 의해 $|r_N(x)| \le x/(1 - x) \le 2x$이다. $\varepsilon > 0$이라 하고 $x \le \frac{1}{2}$이면서 $4x \le \varepsilon/2$인 $x > 0$을 하나 고정한다. 귀납 가정에 의해 $N$번째 항이 $y_N(x)$인 수열은 수렴하므로 [[cauchy-iff-convergent|코시 수열과 수렴]]의 (1)에 의해 $N$과 $N'$이 충분히 크면 $|y_N(x) - y_{N'}(x)| \le \varepsilon/2$이고, 그러면 $|c^{(N)}_k - c^{(N')}_k| \le \varepsilon$이다. 따라서 코시 수열이고 수렴한다. 극한을 $c_k$라 하면 $|c_k| \le 1/k$이다.

**(1)의 증명.** $0 < x < 1$이고 $K$가 자연수이면
$$
\begin{aligned}
&\Bigl|g_N(x) + \sum_{k=1}^{K} c^{(N)}_kx^k\Bigr| \\
&\quad \le \sum_{k=K+1}^{\infty} x^k = \frac{x^{K+1}}{1 - x}
\end{aligned}
$$
이다. $N$을 $\infty$로 보내면 $|g(x) + \sum_{k=1}^{K} c_kx^k| \le x^{K+1}/(1 - x)$이고, $K$를 $\infty$로 보내면 $g(x) = -\sum_{k=1}^{\infty} c_kx^k$이다. $x = \exp(-2h)$를 넣으면 등식이 나온다. $c_k$는 $c^{(N)}_k$의 극한이고 $c^{(N)}_k$는 $d$, $\beta$, $N$, $k$로 정해진다. $h < 0$의 등식은 압력의 존재 항목의 (3)이다.

**(2)의 증명.** 중심이 $0$이고 $(-1, 1)$의 모든 점에서 수렴하는 멱급수의 합 $Q$에 대하여 $Q_1(x) = -2xQ'(x)$로 두자. 항별 미분의 (1)과 (2)에 의해 $Q_1$도 그런 멱급수의 합이다. $h > 0$에서의 값이 $Q(\exp(-2h))$인 함수는 [[chain-rule|연쇄 법칙]]의 (2)에 의해 미분가능하고 그 도함수의 값은 $Q_1(\exp(-2h))$이다. 곧 이런 꼴의 함수의 도함수는 다시 이런 꼴이다. 따라서 귀납법으로([[higher-derivative|고계 도함수]]의 (4)) 이런 꼴의 함수는 무한 번 미분가능하다. (1)의 급수 $\sum_k c_kx^k$는 $(-1, 1)$에서 수렴하므로 $\psi(\beta, \cdot)$는 $(0, \infty)$에서 무한 번 미분가능하고, $Q(x) = -\sum_k c_kx^k$이면 $Q_1(x) = 2\sum_k kc_kx^k$이므로 미분계수가 나온다. $(-\infty, 0)$에서는 $\psi(\beta, h) = \psi(\beta, -h)$를 쓴다.

**(3)의 증명.** (2)에 의해 $\psi(\beta, \cdot)$는 $h \ne 0$에서 미분가능하므로 [[magnetization-as-derivative|압력의 미분계수와 자화]]의 (3)에 의해 $m^{+}(\beta, h) = m^{-}(\beta, h)$이고 그 값은 미분계수이다. 나머지는 [[uniqueness-from-equal-magnetizations|자화가 같으면 극한이 하나]]의 (2)이다.

**(4)의 증명.** (2)에서 바로 나온다.
:::

## 예시와 반례

:::example[상호작용이 없을 때]
$\beta = 0$이면 $\psi(0, h) = \ln(2\cosh h) = h + \ln(1 + \exp(-2h))$이고, $x = \exp(-2h)$일 때 $\ln(1 + x) = -\sum_{k \ge 1} (-1)^kx^k/k$이므로 $c_k = (-1)^k/k$입니다. 상자의 다항식은 $(1 + u)^{N^d}$이고 근은 모두 $-1$입니다. $|c_k| \le 1/k$에서 등호가 성립하는 경우입니다.
:::

:::example[$1$차원의 처음 두 계수]
$d = 1$이고 $t = \exp(-2\beta)$, $x = \exp(-2h)$라 합시다. 압력의 공식을 $x$로 쓰면
$$
\begin{aligned}
&\psi(\beta, h) - \beta - h \\
&= \ln\frac{1 + x + \sqrt{(1 - x)^2 + 4t^2x}}{2}
\end{aligned}
$$
이고, $x$로 전개하면 $t^2x + (t^2 - \tfrac{3}{2}t^4)x^2 + \cdots$입니다. 따라서 $c_1 = -t^2$, $c_2 = \tfrac{3}{2}t^4 - t^2$입니다. $t^2x = \exp(-4\beta - 2h)$는 모두 $1$인 배열에서 스핀 하나를 뒤집을 때 이웃 둘과 외부장이 매기는 값입니다.
:::

:::counterexample[외부장이 $0$이면]
$d = 2$이고 $\beta$가 크면 $m^*(\beta) > 0$이고([[peierls-argument|페이얼스 논증]]), 압력은 $h = 0$에서 미분가능하지 않습니다. (1)의 급수는 $h$가 $0$으로 가도 값이 $\psi(\beta, 0)$으로 가지만, (2)의 미분계수는 $0$이 아닌 $m^*(\beta)$로 갑니다. 급수가 $h > 0$ 전체에서 성립한다는 것만으로는 $h = 0$에서의 기울기를 알 수 없습니다.
:::

## 확인 질문

:::check[$h > 0$일 때의 급수의 값을 $h < 0$에 그대로 넣으면 안 되는 까닭은?]
$h < 0$이면 $\exp(-2h) > 1$이고, 이런 곳에서 급수가 수렴한다는 보장이 없습니다. $\beta = 0$이면 실제로 발산합니다. $h < 0$에서는 $\psi(\beta, h) = \psi(\beta, -h)$로 옮겨야 하고, 그 식은 $d\beta - h - \sum_k c_k\exp(2kh)$입니다.
:::

:::check[계수가 수렴한다는 것을 보일 때 $k$가 작은 것부터 차례로 한 까닭은?]
함숫값 $g_N(x)$에는 모든 계수가 섞여 있습니다. $x^k$으로 나누어 $c_k$를 꺼내려면 그보다 낮은 차수의 항을 먼저 빼야 하고, 뺀 뒤에도 수렴하려면 낮은 차수의 계수가 수렴한다는 것을 이미 알아야 합니다. 높은 차수의 항은 $x$를 작게 해서 눌러 버립니다.
:::
