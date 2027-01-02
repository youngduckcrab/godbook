---
title: 분산 관계와 위상속도와 군속도
title_en: Dispersion Relation, Phase Velocity and Group Velocity
aliases: [분산 관계, 위상속도, 군속도, 분산적 방정식, 파동의 분산, 평면파와 주파수, dispersion relation, phase velocity, group velocity, dispersive equation]
kind: definition
field: partial-differential-equations
msc: ["35L05", "35L15", "35B40"]
level: grad
summary: 계수가 상수인 파동방정식에 지수함수를 넣어 주파수와 진동의 빠르기를 잇는 관계를 얻고, 물결 하나의 속력인 위상속도와 그 관계의 그래디언트인 군속도를 정한다. 질량 항이 있으면 위상속도는 늘 c 보다 크고 군속도는 늘 c 보다 작으며 둘의 곱은 c 의 제곱이라는 것을 보인다.
requires: [wave-equation-in-several-dimensions, standard-inner-product, norm-in-inner-product-space, complex-number, complex-exponential-function, derivative-of-complex-valued-function, trigonometric-addition-formulas, derivative-and-monotonicity]
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "7.6절, 식 (144), (147) (p.95), 식 (153)–(158) (p.100), 전신 방정식과 클라인–고르돈 방정식 (pp.100–101); 11.4절 (p.212, p.214), 식 (769), (770); 11.6절, 식 (792) (p.219)"
    checked: original
    note: "출처는 n = 1 에서 파수 k 로 적으며 그 k 는 여기의 2πξ 이다. 출처는 ω 의 이계도함수가 0 이 아닌 것을 분산적이라 하고, 이 항목은 위상속도가 상수가 아닌 것을 분산적이라 한다. p.101 은 클라인–고르돈 방정식에서 이계도함수를 0 으로 적고 분산적이라 하지만, p.219 의 식 (792)는 같은 이계도함수가 양수라고 적는다. (5)는 뒤의 것과 같다. 전신 방정식에서 근의 실수부를 보는 p.101 의 계산은 μ = 0 인 (3)에 해당한다. 여러 차원의 정의와 (1)–(5)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$는 양의 실수, $a$와 $\mu$는 $0$ 이상인 실수이다. 점 $(x, t)$, $\partial_t$, $\operatorname{lap}$, $\operatorname{grad}$는 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이고, $\langle \cdot, \cdot \rangle$와 $\lVert \cdot \rVert$는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]이다. 이 항목의 방정식은
$$
\begin{aligned}
&\partial_t\partial_tu + 2a\,\partial_tu + \mu u \\
&\quad = c^2\operatorname{lap} u
\end{aligned} \quad (\ast)
$$
이다. 두 번 연속미분가능한 $u : \mathbb{R}^n \times \mathbb{R} \to \mathbb{C}$가 해라는 것은 실수부와 허수부가 모두 $(\ast)$를 만족한다는 뜻이다. $a = \mu = 0$이면 파동방정식이다.

$\xi \in \mathbb{R}^n$이고 $\lambda$가 [[complex-number|복소수]]일 때([[complex-exponential-function|복소 지수함수]]를 쓴다), $e^{2\pi i\langle x, \xi \rangle + \lambda t}$이 $(\ast)$의 해인 것은 정확히
$$
\begin{aligned}
&\lambda^2 + 2a\lambda + \mu \\
&\quad + 4\pi^2c^2\lVert \xi \rVert^2 = 0
\end{aligned} \quad (\ast\ast)
$$
일 때이다.

**분산 관계.** $a = 0$이라 하자. $(\ast\ast)$의 근은 $\lambda = \pm i\omega(\xi)$이다. 여기서
$$
\omega(\xi) = \sqrt{4\pi^2c^2\lVert \xi \rVert^2 + \mu}
$$
이다. 이 함수 $\omega : \mathbb{R}^n \to \mathbb{R}$를, 또는 이 식을 $(\ast)$의 **분산 관계**(dispersion relation)라 한다. 실수값 함수 $\cos(2\pi\langle x, \xi \rangle - \omega(\xi)t)$는 $(\ast)$의 해이다.

**위상속도.** $\xi \ne 0$일 때
$$
v_{\mathrm{ph}}(\xi) = \frac{\omega(\xi)}{2\pi\lVert \xi \rVert}
$$
를 $\xi$의 **위상속도**(phase velocity)라 한다.

**군속도.** $\omega$가 $\xi$에서 미분가능할 때, 곧 $\xi \ne 0$이거나 $\mu > 0$일 때
$$
V_{\mathrm{gr}}(\xi) = \frac{1}{2\pi}\operatorname{grad} \omega(\xi) \in \mathbb{R}^n
$$
을 $\xi$의 **군속도**(group velocity)라 한다. $n = 1$이면 실수로 본다.

**분산적.** $v_{\mathrm{ph}}$가 $\mathbb{R}^n - \{0\}$에서 상수함수가 아닐 때 $(\ast)$가 **분산적**(dispersive)이라 한다.

다음이 성립한다. (1), (2), (4)에서는 $a = 0$이다.

1. (**파동방정식**) $\mu = 0$이면 $\omega(\xi) = 2\pi c\lVert \xi \rVert$이고, 모든 $\xi \ne 0$에서
   $$
   v_{\mathrm{ph}}(\xi) = c, \quad V_{\mathrm{gr}}(\xi) = c\,\frac{\xi}{\lVert \xi \rVert}
   $$
   이다. 파동방정식은 분산적이지 않다. $\omega$는 $\xi = 0$에서 미분가능하지 않다.
2. (**질량 항이 있을 때**) $\mu > 0$이면 $(\ast)$는 분산적이다. 모든 $\xi$에서
   $$
   V_{\mathrm{gr}}(\xi) = \frac{2\pi c^2\xi}{\omega(\xi)}, \quad \lVert V_{\mathrm{gr}}(\xi) \rVert < c
   $$
   이고, 모든 $\xi \ne 0$에서
   $$
   \begin{gathered}
   v_{\mathrm{ph}}(\xi) > c, \\
   v_{\mathrm{ph}}(\xi)\,V_{\mathrm{gr}}(\xi) = c^2\,\frac{\xi}{\lVert \xi \rVert}
   \end{gathered}
   $$
   이다. $\lVert v \rVert < c$인 벡터 $v \in \mathbb{R}^n$마다 $V_{\mathrm{gr}}(\xi) = v$인 $\xi$가 정확히 하나 있고, 그것은
   $$
   \xi = \frac{\sqrt{\mu}\,v}{2\pi c\sqrt{c^2 - \lVert v \rVert^2}}
   $$
   이다.
3. (**감쇠**) $a > 0$이면 $(\ast\ast)$의 모든 근 $\lambda$에서 $-2a \le \operatorname{Re} \lambda \le 0$이다. $\operatorname{Re} \lambda = 0$인 근이 있는 것은 정확히 $\xi = 0$이고 $\mu = 0$일 때이며, 그때 그 근은 $\lambda = 0$이다.
4. (**두 물결의 맥놀이**) $n = 1$이고 $\xi_1 \ne \xi_2$가 실수, $\omega_1 = \omega(\xi_1)$, $\omega_2 = \omega(\xi_2)$이면
   $$
   \begin{aligned}
   &\cos(2\pi\xi_1x - \omega_1t) \\
   &\quad + \cos(2\pi\xi_2x - \omega_2t) \\
   &= 2\cos\Bigl(\pi(\xi_1 + \xi_2)x \\
   &\qquad\quad - \tfrac{\omega_1 + \omega_2}{2}t\Bigr) \\
   &\quad \cdot \cos\Bigl(\pi(\xi_2 - \xi_1)x \\
   &\qquad\quad - \tfrac{\omega_2 - \omega_1}{2}t\Bigr)
   \end{aligned}
   $$
   이다. 마지막 인수는 $x - v_{12}t$만의 함수이고
   $$
   v_{12} = \frac{\omega_2 - \omega_1}{2\pi(\xi_2 - \xi_1)}
   $$
   이다. $\omega$가 $\xi_1$에서 미분가능하면 $\xi_2$가 $\xi_1$로 갈 때 $v_{12}$는 $V_{\mathrm{gr}}(\xi_1)$로 간다.
5. (**한 차원의 오목볼록**) $n = 1$, $a = 0$, $\mu > 0$이면 $\omega$는 무한 번 미분가능하고 모든 $\xi$에서
   $$
   \omega''(\xi) = \frac{4\pi^2c^2\mu}{\omega(\xi)^3} > 0
   $$
   이다. 따라서 $V_{\mathrm{gr}}$는 순증가이다.
:::

:::english
Let $n$ be a natural number, $c > 0$ and $a, \mu \ge 0$. Consider the equation $(\ast)$: $\partial_t\partial_tu + 2a\,\partial_tu + \mu u = c^2\operatorname{lap} u$. A twice continuously differentiable $u : \mathbb{R}^n \times \mathbb{R} \to \mathbb{C}$ is a solution when its real and imaginary parts both satisfy $(\ast)$. For $a = \mu = 0$ this is the wave equation. For $\xi \in \mathbb{R}^n$ and complex $\lambda$, $e^{2\pi i\langle x, \xi \rangle + \lambda t}$ solves $(\ast)$ exactly when $(\ast\ast)$ holds: $\lambda^2 + 2a\lambda + \mu + 4\pi^2c^2\lVert \xi \rVert^2 = 0$.

**Dispersion relation.** Let $a = 0$. The roots of $(\ast\ast)$ are $\pm i\omega(\xi)$ with $\omega(\xi) = \sqrt{4\pi^2c^2\lVert \xi \rVert^2 + \mu}$. This function, or this formula, is the dispersion relation of $(\ast)$. The real function $\cos(2\pi\langle x, \xi \rangle - \omega(\xi)t)$ solves $(\ast)$.

**Phase velocity.** For $\xi \ne 0$ it is $v_{\mathrm{ph}}(\xi) = \omega(\xi)/(2\pi\lVert \xi \rVert)$.

**Group velocity.** Where $\omega$ is differentiable, that is, for $\xi \ne 0$ or $\mu > 0$, it is the vector $V_{\mathrm{gr}}(\xi) = \frac{1}{2\pi}\operatorname{grad} \omega(\xi)$; for $n = 1$ it is regarded as a real number.

**Dispersive.** $(\ast)$ is dispersive when $v_{\mathrm{ph}}$ is not constant on $\mathbb{R}^n - \{0\}$.

In (1), (2), (4) we take $a = 0$.

1. (**Wave equation**) If $\mu = 0$, then $\omega(\xi) = 2\pi c\lVert \xi \rVert$, and $v_{\mathrm{ph}}(\xi) = c$, $V_{\mathrm{gr}}(\xi) = c\xi/\lVert \xi \rVert$ for $\xi \ne 0$. The wave equation is not dispersive, and $\omega$ is not differentiable at $\xi = 0$.
2. (**With a mass term**) If $\mu > 0$, then $(\ast)$ is dispersive. For all $\xi$, $V_{\mathrm{gr}}(\xi) = 2\pi c^2\xi/\omega(\xi)$ and $\lVert V_{\mathrm{gr}}(\xi) \rVert < c$; for all $\xi \ne 0$, $v_{\mathrm{ph}}(\xi) > c$ and $v_{\mathrm{ph}}(\xi)V_{\mathrm{gr}}(\xi) = c^2\xi/\lVert \xi \rVert$. For each vector $v$ with $\lVert v \rVert < c$ there is exactly one $\xi$ with $V_{\mathrm{gr}}(\xi) = v$, namely $\xi = \sqrt{\mu}\,v/(2\pi c\sqrt{c^2 - \lVert v \rVert^2})$.
3. (**Damping**) If $a > 0$, every root $\lambda$ of $(\ast\ast)$ satisfies $-2a \le \operatorname{Re} \lambda \le 0$. A root with $\operatorname{Re} \lambda = 0$ exists exactly when $\xi = 0$ and $\mu = 0$, and then it is $\lambda = 0$.
4. (**Beats of two waves**) Let $n = 1$, $\xi_1 \ne \xi_2$ and $\omega_j = \omega(\xi_j)$. The sum $\cos(2\pi\xi_1x - \omega_1t) + \cos(2\pi\xi_2x - \omega_2t)$ equals $2\cos(\pi(\xi_1 + \xi_2)x - \frac{\omega_1 + \omega_2}{2}t)\cos(\pi(\xi_2 - \xi_1)x - \frac{\omega_2 - \omega_1}{2}t)$. The last factor is a function of $x - v_{12}t$ with $v_{12} = (\omega_2 - \omega_1)/(2\pi(\xi_2 - \xi_1))$. If $\omega$ is differentiable at $\xi_1$, then $v_{12}$ tends to $V_{\mathrm{gr}}(\xi_1)$ as $\xi_2 \to \xi_1$.
5. (**Convexity in one dimension**) If $n = 1$, $a = 0$ and $\mu > 0$, then $\omega$ is infinitely differentiable and $\omega''(\xi) = 4\pi^2c^2\mu/\omega(\xi)^3 > 0$ for all $\xi$. Hence $V_{\mathrm{gr}}$ is strictly increasing.
:::

## 직관

물결 하나 $\cos(2\pi\langle x, \xi \rangle - \omega t)$에서 마루는 속력 $\omega/(2\pi\lVert \xi \rVert)$로 움직입니다. 이것이 위상속도입니다. 파동방정식에서는 어떤 파장이든 이 값이 $c$여서, 한 방향으로 가는 물결들을 겹쳐 만든 모양은 흐트러지지 않고 나아갑니다. 질량 항이 있으면 파장마다 속력이 다르고, 겹쳐 있던 물결들이 서로 앞서거니 뒤서거니 하며 모양이 퍼집니다. 이것이 분산입니다.

물결 하나는 처음도 끝도 없어서 아무 소식도 전하지 못합니다. 소식을 전하려면 물결을 모아 덩어리를 만들어야 합니다. 비슷한 두 물결을 더하면 세기가 커졌다 작아졌다 하는 무늬가 생기고, (4)에 따르면 그 무늬는 마루와 다른 속력으로 움직입니다. 두 물결이 가까워질 때의 무늬의 속도가 군속도입니다. 연못의 물결 덩어리를 눈으로 좇으면 덩어리 안에서 마루가 뒤에서 생겨나 앞으로 사라지는 것을 볼 수 있는데, 마루와 덩어리의 속력이 다르기 때문입니다.

(2)에서 위상속도가 $c$보다 크다는 것에 놀랄 필요는 없습니다. 마루가 움직이는 빠르기일 뿐 무엇이 실려 가는 빠르기가 아닙니다. 덩어리를 싣고 가는 군속도는 $c$보다 작습니다.

음의 $\mu$는 여기서 다루지 않습니다. 그때는 긴 물결에서 $(\ast\ast)$의 근이 실수가 되어 떨지 않고 커지는 해가 생깁니다.

## 증명

:::idea
지수함수를 넣으면 미분이 모두 곱하기가 됩니다. 나머지는 $\omega^2 = 4\pi^2c^2\lVert \xi \rVert^2 + \mu$를 미분하고 견주는 일입니다.
:::

:::hint
군속도의 식은 $\omega^2$을 미분하면 제곱근을 직접 미분하지 않고 얻습니다.
:::

:::proof
**정의의 확인.** $e(x, t) = e^{2\pi i\langle x, \xi \rangle + \lambda t}$이면 $\partial_te = \lambda e$, $\partial_je = 2\pi i\xi_je$이다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)). 따라서 $(\ast)$의 양변의 차는 $(\ast\ast)$의 왼쪽에 $e$를 곱한 것이고 $e$는 $0$이 되지 않는다. $(\ast)$의 계수가 실수이므로 실수부와 허수부도 해이다. $a = 0$이면 $(\ast\ast)$는 $\lambda^2 = -\omega(\xi)^2$이다. $\cos(2\pi\langle x, \xi \rangle - \omega(\xi)t)$는 $\lambda = -i\omega(\xi)$일 때의 실수부이다.

$\xi \ne 0$이거나 $\mu > 0$이면 $\omega(\xi) > 0$이고 그 둘레에서 $\omega$는 양수의 제곱근이므로 미분가능하다. $\omega^2 = 4\pi^2c^2\lVert \xi \rVert^2 + \mu$를 미분하면 $2\omega\operatorname{grad} \omega = 8\pi^2c^2\xi$이므로
$$
V_{\mathrm{gr}}(\xi) = \frac{2\pi c^2\xi}{\omega(\xi)} \quad (\dagger)
$$
이다. $\xi = 0$이고 $\mu = 0$이면 첫째 축을 따라 $\omega(se_1) = 2\pi c|s|$이므로 $0$에서 미분가능하지 않다.

**(1).** $\omega(\xi) = 2\pi c\lVert \xi \rVert$를 정의와 $(\dagger)$에 넣는다.

**(2).** $\omega(\xi) > 2\pi c\lVert \xi \rVert$이므로 $v_{\mathrm{ph}}(\xi) > c$이고 $\lVert V_{\mathrm{gr}}(\xi) \rVert = 2\pi c^2\lVert \xi \rVert/\omega(\xi) < c$이다. 곱의 식은 정의와 $(\dagger)$에서 바로 나온다. $v_{\mathrm{ph}}(\xi)^2 = c^2 + \mu(4\pi^2\lVert \xi \rVert^2)^{-1}$은 $\lVert \xi \rVert$에 따라 다르므로 $(\ast)$는 분산적이다.

$\lVert v \rVert < c$이고 $V_{\mathrm{gr}}(\xi) = v$라 하자. $2\pi c^2\xi = \omega(\xi)v$의 노름을 제곱하면 $4\pi^2c^4\lVert \xi \rVert^2 = (4\pi^2c^2\lVert \xi \rVert^2 + \mu)\lVert v \rVert^2$이므로
$$
4\pi^2c^2\lVert \xi \rVert^2 = \frac{\mu\lVert v \rVert^2}{c^2 - \lVert v \rVert^2}
$$
이고 $\omega(\xi)^2 = \frac{\mu c^2}{c^2 - \lVert v \rVert^2}$이다. 따라서 $\xi = \frac{\omega(\xi)v}{2\pi c^2}$는 진술의 것뿐이다. 거꾸로 진술의 $\xi$에서 $\omega(\xi)^2$을 계산하면 같은 값이 나오고 $(\dagger)$에 의해 $V_{\mathrm{gr}}(\xi) = v$이다.

**(3).** $\kappa = \mu + 4\pi^2c^2\lVert \xi \rVert^2 \ge 0$으로 두면 근은 $\lambda^2 + 2a\lambda + \kappa = 0$의 것이다. $\kappa > a^2$이면 두 근의 실수부는 $-a$이다. $\kappa \le a^2$이면 두 근은 실수 $-a \pm \sqrt{a^2 - \kappa}$이고 $0 \le \sqrt{a^2 - \kappa} \le a$이므로 $-2a$와 $0$ 사이에 있다. 어느 경우에도 실수부가 $0$인 것은 $\sqrt{a^2 - \kappa} = a$, 곧 $\kappa = 0$이고 부호가 $+$일 때뿐이다. 그때 근은 $0$이다.

**(4).** $\cos\alpha + \cos\beta = 2\cos\frac{\alpha + \beta}{2}\cos\frac{\beta - \alpha}{2}$([[trigonometric-addition-formulas|삼각함수의 덧셈정리]])에 $\alpha = 2\pi\xi_1x - \omega_1t$, $\beta = 2\pi\xi_2x - \omega_2t$를 넣는다. 마지막 인수는 $\cos(\pi(\xi_2 - \xi_1)(x - v_{12}t))$이다. $2\pi v_{12}$는 $\omega$의 차분몫이므로 미분가능한 점에서 $\omega'(\xi_1)$로 간다.

**(5).** $4\pi^2c^2\xi^2 + \mu \ge \mu > 0$이므로 $\omega$는 무한 번 미분가능하다. $(\dagger)$에 의해 $\omega\omega' = 4\pi^2c^2\xi$이고, 미분하면 $\omega'^2 + \omega\omega'' = 4\pi^2c^2$이다. 따라서
$$
\begin{aligned}
\omega^3\omega'' &= 4\pi^2c^2\omega^2 - (\omega\omega')^2 \\
&= 4\pi^2c^2(\omega^2 - 4\pi^2c^2\xi^2) \\
&= 4\pi^2c^2\mu
\end{aligned}
$$
이다. $V_{\mathrm{gr}}' = \frac{1}{2\pi}\omega'' > 0$이므로 순증가이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)).
:::

## 예시와 반례

:::example[숫자로 보는 두 속도]
$n = 1$, $c = 1$, $\mu = 1$, $a = 0$이라 합시다.

| $2\pi\xi$ | $\omega$ | 위상속도 | 군속도 |
|---|---|---|---|
| $0.1$ | $1.005$ | $10.05$ | $0.0995$ |
| $1$ | $1.414$ | $1.414$ | $0.707$ |
| $10$ | $10.05$ | $1.005$ | $0.995$ |

긴 물결에서는 마루가 아주 빠르게 움직이지만 덩어리는 거의 제자리에 있습니다. 짧은 물결에서는 두 속도가 모두 $c$에 가까워 파동방정식과 구별하기 어렵습니다.
:::

:::example[비슷한 두 물결]
위의 방정식에서 $2\pi\xi_1 = 1$, $2\pi\xi_2 = 1.1$이면 $\omega_1 = 1.4142$, $\omega_2 = 1.4866$입니다. 마루는 속력 $(\omega_1 + \omega_2)/2.1 = 1.381$쯤으로 가고, 세기의 무늬는 $0.0724/0.1 = 0.724$쯤으로 갑니다. $2\pi\xi = 1$에서의 군속도 $0.707$에 가깝습니다.
:::

:::counterexample[감쇠가 있으면 분산 관계를 그대로 쓸 수 없다]
$a > 0$이고 $\mu = 0$이면 $2\pi c\lVert \xi \rVert > a$일 때 $(\ast\ast)$의 근은 $-a \pm i\sqrt{4\pi^2c^2\lVert \xi \rVert^2 - a^2}$입니다. 물결이 움직이면서 $e^{-at}$으로 줄어듭니다. $0 < 2\pi c\lVert \xi \rVert \le a$이면 근이 음수여서 물결은 움직이지 않고 제자리에서 줄어들기만 합니다. 이 항목의 위상속도와 군속도는 $a = 0$일 때만 정합니다.
:::

:::counterexample[군속도의 크기가 위상속도보다 언제나 작은 것은 아니다]
(2)에서 군속도가 위상속도보다 작은 것은 $(\ast)$의 성질입니다. 다른 방정식에서는 다를 수 있습니다. 막대의 진동을 나타내는 $\partial_t\partial_tu = -\partial_1\partial_1\partial_1\partial_1u$에 $\cos(2\pi\xi x - \omega t)$를 넣으면 $\omega = 4\pi^2\xi^2$이어서, $\xi > 0$에서 $\omega/(2\pi\xi) = 2\pi\xi$이고 $\omega'/(2\pi) = 4\pi\xi$입니다. 덩어리가 마루보다 두 배 빠릅니다.
:::

## 확인 질문

:::check[$n = 2$인 파동방정식에서 $\xi = (3, 4)$의 위상속도와 군속도는 무엇입니까?]
위상속도는 $c$이고 군속도는 벡터 $c\,(\frac{3}{5}, \frac{4}{5})$입니다. 크기는 같습니다. 위상속도는 수로, 군속도는 벡터로 정했다는 것에 주의하세요.
:::

:::check[$\mu > 0$일 때 $\xi = 0$의 물결은 무엇입니까? 군속도는 얼마입니까?]
$\cos(\sqrt{\mu}\,t)$입니다. 공간 전체가 한꺼번에 떨고 마루라고 할 것이 없어 위상속도를 정하지 않습니다. 군속도는 $0$입니다.
:::
